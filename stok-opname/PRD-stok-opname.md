# PRD — STOK-OPNAME

Modul mandiri `stok-opname/` (dipindah dari `public/stok-opname/`).

## Fungsi

STOK OPNAME — stock admin, SO, pastry-bakpau.

## Aturan

- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `stok-opname/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.
