# PRD — TIME-KAMERA

Modul mandiri `time-kamera/` (dipindah dari `public/time-kamera/`).

## Fungsi

TIME KAMERA — kamera + riwayat foto.

## Aturan

- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `time-kamera/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.
