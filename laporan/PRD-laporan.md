# PRD — LAPORAN

Modul mandiri `laporan/` (dipindah dari `public/laporan/`).

## Fungsi

LAPORAN — ringkasan laporan.

## Aturan

- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `laporan/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.

## Data (Supabase)

- Utama: tabel `public.laporan_reports` (jalankan `laporan/setup.sql`).
- Cache di perangkat: `localStorage` `mylove_reports_v1`.
- Buka halaman: cache dulu -> tarik dari Supabase -> render ulang.
- Simpan/hapus: langsung ke HP lalu disinkron; kalau gagal muncul toast "tersimpan di HP, gagal sync".

