// Supabase Edge Function: kirim push ke semua HP yang berlangganan.
//
// Deploy (butuh akun Supabase):
//   supabase functions deploy kirim-push --no-verify-jwt
//
// Secrets yang harus di-set (Dashboard -> Edge Functions -> Secrets):
//   VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT
// (SUPABASE_URL & SUPABASE_ANON_KEY sudah tersedia otomatis.)
import webpush from 'npm:web-push@3.6.7';

const SB = Deno.env.get('SUPABASE_URL') || '';
const ANON = Deno.env.get('SUPABASE_ANON_KEY') || '';
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Allow-Headers': '*',
};
const json = (d: unknown, s = 200) =>
  new Response(JSON.stringify(d), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  try {
    const body = await req.json().catch(() => ({}));
    const { p_id, p_pin, judul, isi, url } = body;
    if (!judul) return json({ success: false, error: 'judul kosong' }, 400);

    // Hanya admin yang boleh mengirim.
    const cek = await fetch(SB + '/rest/v1/rpc/cek_admin', {
      method: 'POST',
      headers: { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id, p_pin }),
    }).then((r) => r.json()).catch(() => false);
    if (cek !== true) return json({ success: false, error: 'Bukan admin' }, 403);

    webpush.setVapidDetails(
      Deno.env.get('VAPID_SUBJECT') || 'mailto:admin@mylove.local',
      Deno.env.get('VAPID_PUBLIC_KEY') || '',
      Deno.env.get('VAPID_PRIVATE_KEY') || ''
    );

    const subs = await fetch(SB + '/rest/v1/push_subscriptions?select=*', {
      headers: { apikey: ANON, Authorization: 'Bearer ' + ANON },
    }).then((r) => r.json());

    const payload = JSON.stringify({ title: judul, body: isi || '', url: url || './index.html' });
    let ok = 0;
    let mati = 0;
    for (const s of subs || []) {
      try {
        await webpush.sendNotification(
          { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          payload,
          { TTL: 86400, urgency: 'high' }
        );
        ok++;
      } catch (e) {
        if (e.statusCode === 404 || e.statusCode === 410) {
          mati++;
          await fetch(SB + '/rest/v1/push_subscriptions?endpoint=eq.' + encodeURIComponent(s.endpoint), {
            method: 'DELETE',
            headers: { apikey: ANON, Authorization: 'Bearer ' + ANON },
          });
        }
      }
    }
    return json({ success: true, data: { terkirim: ok, dibersihkan: mati, total: (subs || []).length } });
  } catch (e) {
    return json({ success: false, error: e instanceof Error ? e.message : 'error' }, 500);
  }
});
