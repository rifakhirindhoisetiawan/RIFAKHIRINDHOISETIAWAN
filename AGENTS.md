# AGENTS.md

## Alur kerja

- Setiap perubahan final: langsung `git add -A`, commit kecil dengan pesan
  yang jelas, lalu `git push origin main`. Jangan menunggu perintah
  "push github" dari user.
- Kalau push ditolak karena remote sudah bergerak: `git pull --rebase origin main`
  lalu push lagi.
- Jangan pernah commit rahasia (`.env`, API key, PIN/ID admin, token).
  Nilai rahasia hanya diberikan lewat chat, bukan ke file di repo.
- Naikkan `VERSI_APP` di `index.html` setiap ada perubahan, supaya versi
  yang termuat di HP gampang dicek (tampil di bawah grid menu).

## Struktur

- Satu folder per menu di root (`minus/`, `task/`, `qty/`, `laporan/`,
  `profil/`, dst.), masing-masing punya `PRD-<menu>.md` dan `README-<menu>.md`.
- Daftar menu portal ada di `src/js/menus.js` (dipakai `index.html` dan
  halaman PROFIL).
- `floating-nav.js` dipakai semua halaman; kalau diubah, naikkan `?v=N`
  di SEMUA tag script.
- Aset bersama di `assets/images/`; tema di `public/mori-style.css`
  (shim) → `src/css/mori-style.css`.

## Gaya

- Tema: putih `#ffffff` untuk bg/surface (semua menu & tabel admin),
  teks `#1a1917`.
- Garis: 1px `rgba(26,25,23,.14)`; bingkai tabel 1.5px `rgba(26,25,23,.3)`;
  radius 10px. Font Inter.
- Halaman admin/tabel mengikuti pola STORAGE (`storage/storage.html`).

## Database

- Supabase: skema lewat `setup.sql` di folder modul masing-masing.
- Data rahasia: tabel dikunci RLS (tanpa policy) dan diakses lewat fungsi
  `SECURITY DEFINER` (contoh: `profil/setup.sql`).
