# PRD — Menu Kopi (`kopi/kopi.html`)

Spesifikasi final UI & fitur modul **KOPI**. Detail teknik ada di
`README-kopi.md`. Modul ini sudah dipindahkan dari `public/kopi/` ke `kopi/`
(pola seperti `grid/`).

## Tipografi

- **Seluruh teks** pakai **Inter** (sama seperti `index.html`): body, label menu,
  judul, tabel, komentar, dan semua elemen. Font mono (`--mori-mono`, JetBrains)
  **tidak dipakai lagi** untuk teks di modul kopi.
- Stack: `Inter, Segoe UI, system-ui, -apple-system, sans-serif`.
- Setiap halaman punya aturan global `input,textarea,select,button{font-family:inherit}`
  di awal `<style>` — supaya placeholder seperti "Cari menu" ikut Inter
  (input tidak mewarisi font dari body secara default).

## Bar Header Atas (Search & Tombol Aksi)

- Kotak pencarian (`.search-box`): tinggi **46px**, bingkai **1.5px**
  `rgba(26,25,23,0.3) !important`, radius **10px**, latar `--mori-surface`
  (#f7f3e9).
- Tombol Pin Mode & Cek Komentar (`.pin-mode-btn`): **46×46px**, bingkai
  **1.5px** `rgba(26,25,23,0.3)`, radius **10px**, latar `--mori-surface`,
  ikon 20×20px, efek `:active` geser 2px.
- Struktur `.search-row` sejajar horizontal, gap 10px.

## Frame Tabel Menu (sama persis dengan index — jangan diubah)

- Frame `.menu-frame`: bingkai **1.5px** `rgba(26,25,23,0.3)`, radius **10px**,
  latar `--mori-bg`, `overflow:hidden`, **tanpa strip header krem**.
- Grid `.menu-list`: 4 kolom `repeat(4, 1fr)`, gap `16px 10px`
  (≥768px `22px 14px`), `width:100%`, `align-content:start`.
- Padding dalam frame: **14px**.
- Tile `.icon-tile`: `max-width:100px`, `aspect-ratio:9/16`, radius **8px**,
  `margin-bottom:10px`, shimmer `#f2eee2`/`#e8e2d2`, foto
  `saturate(0.55) contrast(1.02)`.
- Label `.item span`: 9px, weight 700, uppercase, `letter-spacing:1px`,
  `line-height:1.3`, clamp 2 baris, `word-break:break-word`.
- Media ≤360px: tile `85px`, label 8px + `letter-spacing:0.6px`.
- `.phone` sudah padding `12px 18px 40px` → `.menu-wrap` **tanpa** padding
  kiri-kanan.

## Admin (`kopi/admin/index.html`)

- `.menu-tabel`: `width:100%`, `box-sizing:border-box`, bingkai 1.5px +
  radius 10px, latar `--mori-bg`, **tanpa padding** (tabel flush ke bingkai,
  strip judul krem menyatu penuh — ala `.table-wrap` Admin Plano).
- Baris cari: latar `--mori-surface`, tanpa garis bawah.

## Tombol Edit di Tiap Menu (grid KOPI)

- Tiap kartu menu (kecuali ADMIN) punya tombol pensil `.tile-edit-btn`
  28×28px di pojok kanan atas foto: bingkai 1.5px, radius 8px, latar putih.
- Ketuk = form edit langsung di sheet KOPI (`openEditSheet`): nama, PLU
  12OZ/16OZ/HOT, catatan, dan bahan per bagian (HOT, P12, P16, 12OZ, 16OZ,
  HOT 16OZ) sebagai textarea satu baris per item (maks. 10).
- Simpan langsung `update` ke `ja_di_menus` by `id` — tidak perlu buka
  admin (halaman berat + harus cari barisnya dulu). Foto/cls/cat tidak
  diubah dari sini (tetap diatur dari admin).
- Tap tombol ditangkap capture phase (`touchstart`/`mousedown`/`click`)
  supaya tidak membuka detail dan tidak memicu semat long-press.
  Tap foto tetap membuka halaman item seperti biasa.
- Tombol pensil yang sama juga ada **di dalam halaman item**
  (`kopi/pages/item-*.html`, header di samping tombol komentar):
  membuka modal edit yang sama (`#emModal`), simpan `PATCH` REST ke
  `ja_di_menus` by `MENU_ID`, lalu halaman di-render ulang dari data
  tersimpan + cache halaman & cache grid ikut diperbarui.

## Halaman Item & Catatan

- `kopi/pages/item-*.html` (78 halaman): judul + tabel PLU dalam satu kartu
  `.side` — bingkai `1.5px rgba(26,25,23,.3)`, radius `10px`, latar `#fffbf2`.
- Pop-up **Catat/Komentar**: tabel `No | Catatan | Aksi` + baris tulis krem,
  tombol krem radius 8px. CSS bersama `kopi/css/comment-notes.css`.
- `kopi/komentar.html`: daftar komentar jadi satu tabel
  `Menu | Komentar | Aksi` bergaya Admin Stok Opname.

## Path (penting setelah pindah ke root)

- Semua impor kanonis: `../src/js/...` (dulu `../../src/js/...`).
- Manifest: `../manifest.json`.
- Foto admin: `../assets/images/daily-task/1.jpg`.
- Supabase sudah dipisah: shim kanonis **`supabase.js` (root)**. `index.html`
  pakai `./supabase.js`; modul `public/*` pakai `../../supabase.js`.
  `kopi/supabase.js` tetap ada sebagai shim kompatibel.
- Di `index.html`: `kopi/kopi.html`, `kopi/image-index.jpg`.
- `resolveLink()` di `kopi.html` sudah disesuaikan: link internal (`pages/`,
  `image-kopi/`, `*.html`) langsung relatif dari `kopi/` tanpa `../`; hanya
  `assets/images/` dan `modul/` yang pakai `../`. Ini yang bikin sebagian menu
  error setelah pindah folder.
- **Data Supabase `ja_di_menus.link` sudah dibersihkan (28 Nov 2026):** 17 baris
  punya link lama/`-premix`/`-12oz`/`-ice`/`-hot` yang filenya nggak ada →
  404 saat menu diklik. Semua diubah ke `pages/item-<slug>.html` sesuai
  `slugify(nama)`. Sekarang 0 link rusak dari 71 baris. Kalau nambah menu baru,
  link HARUS pakai pola `pages/item-<slug>.html` yang filenya benar-benar ada.

## Alur kerja

- Setiap perubahan final dicatat di sini.
- Setiap perubahan selesai langsung di-commit + push ke `origin/main`.
