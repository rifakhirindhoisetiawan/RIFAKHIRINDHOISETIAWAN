# Folder SHINIGAMI ID

| File | Isi |
|---|---|
| `shinigami-id.html` | Menu baca manga: daftar/populer/terbaru/cari, detail chapter, pembaca, buka file/ZIP dari HP. |
| `PRD-shinigami-id.md` | Spesifikasi final. |
| `README-shinigami-id.md` | File ini. |

## Cara pakai

1. Jalankan API Shinigami (`shinigami-api/`): `npm install`, `npm run build`,
   `npm start` → `http://localhost:3000` (atau deploy ke hosting).
2. Buka menu **SHINIGAMI ID** → tekan tombol **⚙** → isi URL API (mis.
   `http://localhost:3000` di PC, atau URL deploy) → **SET**.

### Deploy API ke Supabase (Edge Function)

Kode: `supabase/functions/shinigami/index.ts` (proxy ke `api.shngm.io` dengan
bentuk respons sama seperti `shinigami-api/`).

1. Via CLI: `supabase functions deploy shinigami --no-verify-jwt`
2. Atau Dashboard Supabase → **Edge Functions** → **New function** → nama
   `shinigami` → tempel isi file → matikan *Enforce JWT verification* →
   **Deploy**.
3. URL: `https://<project-ref>.supabase.co/functions/v1/shinigami` — untuk
   project ini sudah jadi default di `shinigami-id.html`, jadi menu langsung
   nyambung ke Supabase (tanpa laptop, tanpa tempel URL).
4. Kalau belum di-deploy, app otomatis mencoba URL cadangan (tunnel).

### Deploy API online (Render, gratis)

1. Buka [render.com](https://render.com) → daftar/masuk pakai akun GitHub.
2. **New → Blueprint** → pilih repo ini (`RIFAKHIRINDHOISETIAWAN`).
   Render membaca `render.yaml` di root (service `shinigami-api`,
   rootDir `shinigami-api`, build `npm install && npm run build`,
   start `npm start`) → klik **Apply**.
   (Kalau tidak lewat Blueprint: **New → Web Service**, Root Directory
   `shinigami-api`, Build Command `npm install && npm run build`,
   Start Command `npm start`, Plan Free.)
3. Tunggu build selesai → salin URL, mis.
   `https://shinigami-api-xxxx.onrender.com`.
4. Di menu **SHINIGAMI ID** → tombol **⚙** → tempel URL itu → **SET**.

Catatan: paket gratis Render tidur kalau menganggur → permintaan pertama bisa
lambat ±1 menit, lalu normal lagi. HTTPS dari Render, jadi aman dipanggil
dari PWA GitHub Pages (beda dengan server lokal `http://`).

### Dari HP (satu Wi-Fi, tanpa deploy)

Jalankan `start-lan.bat` di laptop, lalu di HP buka:

- `http://IP-LAPTOP:8000/shinigami-id/shinigami-id.html`
- Isi API: `http://IP-LAPTOP:3000` (tombol ⚙)

IP laptop tertera di jendela `start-lan.bat` (bagian IPv4). Laptop harus tetap
menyala selama HP memakai menu ini.
3. Cari judul atau lihat **POPULER / TERBARU** → tap manga → tap chapter.
4. Atau tekan tombol **FILE** untuk membaca gambar/ZIP dari HP langsung
   (nggak butuh API).

→ Detail ada di `PRD-shinigami-id.md`.
