# PRD — Menu MIHON (`mihon/index.html`)

Menu pembaca manga ala **Mihon** + kode sumber Mihon asli disimpan di folder ini.

## Isi folder

- `index.html` — halaman menu (pembaca dari URL gambar).
- Folder-folder lain (`app/`, `core/`, `data/`, `source-api/`, `i18n/`, …) =
  salinan repo [mihonapp/mihon](https://github.com/mihonapp/mihon) (Kotlin /
  Android, lisensi Apache-2.0). Ini **source asli**, bukan bagian yang jalan
  di web app ini.

## Pembaca (`index.html`)

- Textarea **URL GAMBAR**: satu URL per baris, urutan = urutan halaman.
- Tombol **BACA** → render semua gambar penuh lebar, bertumpuk ke bawah.
- Tombol **BERSIHKAN** → kosongkan daftar.
- Tombol **‹ SEBELUM / BERIKUT ›** → lompat antarhalaman.
- Badge nomor halaman di kanan atas tiap gambar.
- Gambar gagal dimuat → kotak merah "GAGAL MEMUAT: <url>".
- Daftar URL tersimpan otomatis di `localStorage` (`mihon_urls_v1`) dan
  langsung tampil lagi saat halaman dibuka.

## UI

- Tema Mori: krem `#fffbf2` / `#f7f3e9`, teks `#1a1917`, font Inter.
- Pakai `public/mori-style.css` (`.app`, `.head`, `.card`, `.field`, `.btn`).
- Nav bawah melayang (`floating-nav.js?v=21`) ikut terpasang.

## Catatan

- Aplikasi Mihon asli hanya untuk Android; web app ini tidak menjalankannya.
  Menu ini adalah pembaca gambar praktis + source code-nya tersedia lokal.
- Kalau gambar dari suatu situs diblokir (CORS/hotlink), pakai URL gambar
  langsung atau host ulang gambarnya.
