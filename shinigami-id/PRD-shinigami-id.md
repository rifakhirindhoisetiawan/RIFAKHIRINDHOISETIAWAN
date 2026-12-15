# PRD — Menu SHINIGAMI ID (`shinigami-id/shinigami-id.html`)

Baca manga dari **API Shinigami** (`shinigami-api/`) atau dari file/ZIP di HP.

## API

- Base URL API bisa diubah di kolom paling atas (default
  `http://localhost:3000`), disimpan di `localStorage` (`komik_api_v1`).
- Endpoint yang dipakai:
  - `GET /api/manga/popular?page=` → manga populer
  - `GET /api/manga/latest?page=` → update terbaru
  - `GET /api/manga/search?q=&page=` → cari judul
  - `GET /api/manga/:id` → detail (judul, author, status, genre, deskripsi)
  - `GET /api/manga/:id/chapters` → daftar chapter
  - `GET /api/manga/chapter/:id/pages` → halaman gambar

## UI

- Search bar (gaya seragam `CARI`) di atas, lalu toolbar chip:
  **POPULER / TERBARU**, tombol file (buka gambar/ZIP dari HP), dan tombol
  **⚙** yang membuka/menutup baris API + tombol SET (disembunyikan supaya
  tidak ramai).
- Grid cover 3 kolom (rasio 2:3, cover fade-in saat termuat), tombol
  **LAGI** untuk halaman berikutnya.
- Tap manga → detail: cover, judul, status/author/genre, deskripsi, kolom
  cari chapter, daftar chapter (tanggal upload).
- Tap chapter → pembaca: semua halaman ditumpuk, badge nomor halaman,
  gambar gagal ditandai merah.
- Tombol **FILE** (ikon dokumen): pilih banyak gambar atau ZIP/CBZ chapter
  dari HP (ZIP dibuka manual: central directory + `DecompressionStream`
  deflate-raw; tanpa library). Isi non-gambar diabaikan, urutan alami.

## Hosting API

- Utama: **Supabase Edge Function** `shinigami`
  (`supabase/functions/shinigami/index.ts`) →
  `https://<ref>.supabase.co/functions/v1/shinigami`. Sudah jadi default
  untuk halaman https.
- Cadangan: tunnel https / Render (`render.yaml`), dicoba otomatis kalau URL
  utama gagal; URL yang berhasil disimpan ke `localStorage`.
- Dari server lokal (http://IP:port), API otomatis diarahkan ke host yang
  sama port 3000.

## Catatan

- API harus jalan / di-deploy dulu; dari HP `localhost` tidak bisa dipakai
  (pakai URL hasil deploy, mis. Render/Railway).
- Cover & halaman diambil dari CDN `assets.shngm.id`.
- Tema Mori (krem), font Inter, nav bawah melayang ikut terpasang.
