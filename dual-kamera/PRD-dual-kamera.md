# PRD — DUAL-KAMERA

Modul mandiri `dual-kamera/` (dipindah dari `public/dual-kamera/`).

## Fungsi

Dual Kamera — dua kamera sekaligus.

## Aturan

- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `dual-kamera/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.
