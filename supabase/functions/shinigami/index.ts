// Supabase Edge Function: proxy REST untuk sumber manga Shinigami.
// Bentuk respons dibuat sama dengan shinigami-api/ (Node) supaya menu
// SHINIGAMI ID bisa langsung pakai tanpa ubah apa pun.
//
// Deploy (butuh akun Supabase kamu):
//   supabase functions deploy shinigami --no-verify-jwt
// atau lewat Dashboard -> Edge Functions -> New function -> nama "shinigami",
// tempel file ini, matikan "Enforce JWT verification", Deploy.
//
// URL jadi: https://<project-ref>.supabase.co/functions/v1/shinigami

const BASE = "https://api.shngm.io";
const WEB = "https://app.shinigami.asia";
const CDN = "https://storage.shngm.id";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

function acak(n: number): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let out = "";
  for (let i = 0; i < n; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  return out;
}

function headerHulu(): Record<string, string> {
  return {
    Accept: "application/json",
    DNT: "1",
    Origin: WEB,
    "Sec-GPC": "1",
    "X-Requested-With": acak(Math.floor(Math.random() * 20) + 1),
  };
}

async function hulu(path: string): Promise<any> {
  const r = await fetch(BASE + path, { headers: headerHulu() });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`Shinigami ${r.status}${j?.message ? " - " + j.message : ""}`);
  return j;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

function statusManga(kode: number): string {
  return kode === 1 ? "Ongoing" : kode === 2 ? "Completed" : "Unknown";
}

function namaTaxonomy(items: any[] | undefined): string {
  return items ? items.map((x) => x.name).join(", ") : "";
}

async function daftarManga(params: URLSearchParams): Promise<Response> {
  const q = params.get("q");
  const sort = params.get("sort");
  const page = params.get("page") || "1";
  const qs = new URLSearchParams({ page, page_size: "30" });
  if (sort) qs.set("sort", sort);
  if (q) qs.set("q", q);

  const resp = await hulu("/v1/manga/list?" + qs.toString());
  const list = resp?.data || [];
  const meta = resp?.meta || {};
  return json({
    success: true,
    data: {
      mangas: list.map((it: any) => ({
        title: it.title || "Unknown",
        thumbnail: it.cover_image_url || it.cover_portrait_url || "",
        url: it.manga_id || "",
        mangaUrl: `${WEB}/series/${it.manga_id}`,
      })),
      hasNextPage: (meta.page || 1) < (meta.total_page || 1),
    },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });

  const url = new URL(req.url);
  // Buang prefix /functions/v1/shinigami -> sisa path API.
  const p = url.pathname.replace(/^.*?\/shinigami/, "").replace(/\/+$/, "") || "/";
  const params = url.searchParams;

  try {
    if (p === "/" || p === "/api/health") {
      return json({ success: true, message: "Shinigami API (Supabase) is running" });
    }
    if (p === "/api/manga/popular") {
      params.set("sort", "popularity");
      return await daftarManga(params);
    }
    if (p === "/api/manga/latest") {
      params.set("sort", "latest");
      return await daftarManga(params);
    }
    if (p === "/api/manga/search") {
      return await daftarManga(params);
    }

    let m = p.match(/^\/api\/manga\/chapter\/([^/]+)\/pages$/);
    if (m) {
      const resp = await hulu(`/v1/chapter/detail/${encodeURIComponent(m[1])}`);
      let pages: string[] = [];
      let base = "";
      let path = "";
      if (resp?.data?.chapter) {
        const c = resp.data;
        base = c.base_url || c.base_url_low || "";
        path = c.chapter.path || "";
        pages = c.chapter.data || [];
      } else if (resp?.page_list?.chapter_page) {
        const pl = resp.page_list.chapter_page;
        base = CDN;
        path = pl.path || "";
        pages = pl.pages || [];
      } else if (resp?.pages) {
        pages = resp.pages;
        base = resp.base_url || CDN;
        path = resp.path || "";
      }
      return json({ success: true, data: pages.map((x, i) => ({ index: i, imageUrl: `${base}${path}${x}` })) });
    }

    m = p.match(/^\/api\/manga\/([^/]+)\/chapters$/);
    if (m) {
      const id = encodeURIComponent(m[1]);
      const resp = await hulu(`/v1/chapter/${id}/list?page_size=3000`);
      const list: any[] = Array.isArray(resp) ? resp : resp?.chapter_list || resp?.data || [];
      return json({
        success: true,
        data: list.map((it: any) => {
          const num = String(it.chapter_number ?? it.name ?? it.number ?? "").replace(".0", "");
          const judul = it.chapter_title || it.title || "";
          const cid = it.chapter_id || it.id || "";
          return {
            name: (judul ? `Chapter ${num} - ${judul}` : `Chapter ${num}`).trim(),
            dateUpload: it.release_date ? new Date(it.release_date).getTime() : 0,
            url: cid,
            chapterUrl: `${WEB}/series/${id}/${cid}`,
          };
        }),
      });
    }

    m = p.match(/^\/api\/manga\/([^/]+)$/);
    if (m) {
      const resp = await hulu(`/v1/manga/detail/${encodeURIComponent(m[1])}`);
      const d = resp?.data || {};
      const tax = d.taxonomy || {};
      return json({
        success: true,
        data: {
          title: d.title || "Unknown",
          author: namaTaxonomy(tax.Author) || "Unknown",
          artist: namaTaxonomy(tax.Artist) || "Unknown",
          status: statusManga(d.status),
          description: d.description || "",
          genre: [namaTaxonomy(tax.Genre), namaTaxonomy(tax.Format)].filter(Boolean).join(", "),
          thumbnail: d.cover_image_url || d.cover_portrait_url || "",
        },
      });
    }

    return json({ success: false, error: "Route not found", path: p }, 404);
  } catch (e) {
    return json({ success: false, error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
