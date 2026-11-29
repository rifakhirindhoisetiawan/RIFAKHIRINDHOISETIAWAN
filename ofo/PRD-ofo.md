# PRD — OFO

Modul mandiri `ofo/` (dipindah dari `public/ofo/`).

## Fungsi

OFO — modul OFO + admin.

## Aturan

- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `ofo/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.
