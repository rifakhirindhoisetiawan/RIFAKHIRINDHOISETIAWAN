# PRD — MUSNAH

Modul mandiri `musnah/` (dipindah dari `public/musnah/`).

## Fungsi

MUSNAH — admin item musnah + halaman user.

## Aturan

- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `musnah/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.
