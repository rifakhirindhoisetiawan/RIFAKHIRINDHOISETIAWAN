# Folder KOPI

Dokumentasi khusus menu **KOPI**. Modul ini mandiri dan sudah dipindahkan
dari `public/kopi/` ke root `kopi/` (pola seperti `grid/`).

| File | Isi |
|---|---|
| `kopi.html` | Halaman utama menu kopi. |
| `komentar.html` | Daftar komentar (tabel `Menu | Komentar | Aksi`). |
| `supabase.js` | Shim → `../src/js/supabase.js`. |
| `image-index.jpg` | Thumbnail menu di `index.html`. |
| `admin/index.html` | Admin `ja_di_menus`. |
| `categories/` | 10 halaman kategori. |
| `pages/` | 78 halaman `item-<slug>.html`. |
| `css/comment-notes.css` | Tabel komentar di pop-up catatan. |
| `image-kopi/` | Foto per menu (satu folder per slug). |
| `PRD-kopi.md` | Spesifikasi final UI & fitur. |
| `README-kopi.md` | File ini. |

## Relokasi (selesai)

- `public/kopi/` → `kopi/`.
- Semua relative path internal dikurangi satu level:
  - file root `kopi/`: `../../src/` → `../src/`, `../../manifest.json` →
    `../manifest.json`, `../../assets/` → `../assets/`.
  - `pages/`, `categories/`, `admin/`: `../../../src/` → `../../src/`,
    `../../../manifest.json` → `../../manifest.json`.
- Referensi eksternal di-update: `index.html`, `README.md`,
  `index/PRD-index.md`, `public/note/`, `public/stok-opname/`.

## Tipografi

Semua font teks sudah disamakan dengan `index.html`: **Inter** di seluruh
halaman (body, label menu, judul, tabel, komentar). Tidak ada lagi
`var(--mori-mono)` / JetBrains Mono untuk teks.

## Sumber kanonis

`src/js/` dan `src/css/` tetap jadi sumber kanonis. `supabase.js` di folder
ini hanya shim re-export — jangan diedit langsung.

## Alur kerja

- Detail UI final ada di `PRD-kopi.md`.
- Setiap perubahan selesai langsung di-commit + push ke `origin/main`.
