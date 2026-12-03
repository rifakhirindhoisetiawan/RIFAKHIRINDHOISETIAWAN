# PRD — NOTE

Modul mandiri `note/` (dipindah dari `public/note/`).

## Fungsi

NOTE — catatan/PLU produk.

## Aturan

- **Seluruh font teks pakai Inter, weight 700** (sama seperti font catatan):
  semua `var(--mori-mono)`/JetBrains diubah ke
  `Inter, Segoe UI, system-ui, -apple-system, sans-serif`, semua `font-weight`
  diseragamkan **700** (tidak ada 600/800), plus aturan global
  `input,textarea,select,button{font-family:inherit}` di setiap halaman.
- File utama tetap di folder ini; entri menu di `index.html` sudah pakai `note/...`.
- Supabase: tiap modul punya `supabase.js` lokal → `../supabase.js` (root) → `src/js/supabase.js`.
- Aset bersama: `../assets/images/`, tema `../public/mori-style.css`, manifest `../manifest.json`.
- `note-view.html`: aksi per baris **langsung 2 tombol** — ✎ edit & × hapus.
  Menu titik 3 (⋮) sudah dihapus total (HTML + JS), karena cuma 2 aksi.
- **Hapus menu & hapus catatan tanpa login/password** — konfirmasi pakai
  **modal Mori** (`.cf-bg`/`.cf-card`, tombol Batal krem & Hapus merah,
  tutup dengan Esc / klik luar). Native `confirm()` sudah diganti di
  `note-admin.html` dan `note-view.html`. Jangan dikembalikan.
- `note-admin.html`: **klik 2× pada baris menu** (kecuali baris ADMIN) langsung
  buka `note-view.html?id=<id>`. Klik pada tombol/input nggak memicu ini.
- `note-admin.html`: tiap baris punya **3 tombol langsung** — ↑ upload/ganti
  foto, ✎ edit, × hapus (merah). **Menu ⋮ sengaja dihapus total** (HTML + JS)
  karena cuma 2 aksi selain hapus — titik 3 nggak perlu. Tombol **+** tambah
  menu ada di pojok kanan atas header. Baris ADMIN cuma punya ↑ (tidak bisa
  diedit/dihapus).
- Setiap perubahan final dicatat di sini, lalu di-commit + push ke `origin/main`.
