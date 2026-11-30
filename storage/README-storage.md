# Folder STORAGE

Dokumentasi khusus menu **STORAGE**.

| File | Isi |
|---|---|
| `storage.html` | Halaman upload + daftar file. |
| `supabase.js` | Shim → `../supabase.js` (root) → `src/js/supabase.js`. |
| `PRD-storage.md` | Spesifikasi final & keputusan. |
| `README-storage.md` | File ini. |

## Cara kerja singkat

1. Klik **Upload file** → pilih satu atau banyak file (foto/PDF/Excel/Word).
2. File langsung di-upload ke bucket public `note-foto`, folder `storage/`.
3. Daftar otomatis di-refresh dari Storage API (tanpa tabel database).
4. Siapa pun bisa klik **Buka** (preview) atau **Simpan** (download).

## Alasan pakai Supabase Storage, bukan Google Drive

Upload dari browser ke Drive butuh OAuth / service account / Apps Script
(backend), dan rawan CORS. Supabase Storage sudah tersedia, bisa diakses
dengan kunci publishable, dan URL-nya publik — jadi paling mudah untuk
"bisa dilihat semua orang".

## Alur kerja

- Detail UI ada di `PRD-storage.md`.
- Setiap perubahan selesai langsung di-commit + push ke `origin/main`.
