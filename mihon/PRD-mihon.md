# PRD — Menu MIHON (`mihon/index.html`)

Menu pembaca manga ala **Mihon** + kode sumber Mihon asli disimpan di folder ini.

## Isi folder

- `index.html` — halaman menu (pembaca dari URL gambar).
- Folder-folder lain (`app/`, `core/`, `data/`, `source-api/`, `i18n/`, …) =
  salinan repo [mihonapp/mihon](https://github.com/mihonapp/mihon) (Kotlin /
  Android, lisensi Apache-2.0). Ini **source asli**, bukan bagian yang jalan
  di web app ini.

## Pembaca (`index.html`)

- Textarea **SUMBER GAMBAR**: satu sumber per baris, urutan = urutan halaman.
- Tombol **BACA** → render semua gambar penuh lebar, bertumpuk ke bawah.
- Tombol **BERSIHKAN** → kosongkan daftar.
- Tombol **‹ SEBELUM / BERIKUT ›` → lompat antarhalaman.
- Badge nomor halaman di kanan atas tiap gambar.
- Gambar gagal dimuat → kotak merah "GAGAL MEMUAT: <url>".
- Sumber & halaman tersimpan di `localStorage` (`mihon_src_v1` +
  `mihon_pages_v1`); halaman terakhir langsung tampil tanpa nunggu GitHub.

## Dari file HP

- Tombol **PILIH GAMBAR / ZIP** → `<input type="file" accept="image/*,.zip,.cbz" multiple>`.
- Gambar dipilih banyak sekaligus, atau satu file **ZIP/CBZ** chapter.
- ZIP dibuka di browser tanpa library tambahan: central directory dibaca
  manual, method `0` (simpan) dipakai apa adanya, method `8` (deflate) lewat
  `DecompressionStream('deflate-raw')`. Isi non-gambar diabaikan, gambar
  diurutkan alami sesuai nama file di dalam ZIP.
- File dibaca lokal lewat `URL.createObjectURL` (nggak diupload).
- Chapter yang dibuka otomatis disimpan ke **IndexedDB** (`mihon_db_v1`,
  object store `chapter`) → muncul di kartu **CHAPTER TERSIMPAN** dan bisa
  dibuka lagi satu tap (tombol **BUKA** / hapus **×**). Judul = nama file
  (ZIP tanpa ekstensi) atau "Gambar N file"; judul yang sama menimpa yang lama.

## Sumber yang diterima

1. **URL gambar langsung** (`https://.../01.jpg`) → dipakai apa adanya.
2. **Folder GitHub** (`https://github.com/owner/repo/tree/branch/folder`)
   → daftar isi folder diambil lewat `api.github.com`, hanya file gambar
   (`jpg/jpeg/png/webp/gif/avif/bmp`), diurutkan alami (1, 2, 10 — bukan
   1, 10, 2), lalu tiap file dipakai `download_url`-nya.
3. **Root repo** (`https://github.com/owner/repo`) → isi folder root.
4. **File GitHub** (`.../blob/branch/file.jpg`) → dikonversi ke
   `raw.githubusercontent.com`.
5. **URL ZIP/CBZ** (`.zip`/`.cbz`, termasuk GitHub raw/blob) → diunduh
   sekali lewat `fetch`, dibuka seperti file ZIP, lalu chapter otomatis
   disimpan ke library (judul = nama file) supaya bisa dibuka ulang.
6. Link non-GitHub yang bukan gambar tetap dicoba sebagai URL gambar.

- Batas API GitHub anonim ±60 request/jam per IP; kalau kena, muncul
  pesan "batas GitHub tercapai, coba lagi nanti" di daftar gagal.
- Sumber yang gagal ditampilkan di bawah textarea (merah), halaman lain
  yang berhasil tetap dibaca.

## UI

- Tema Mori: krem `#fffbf2` / `#f7f3e9`, teks `#1a1917`, font Inter.
- Pakai `public/mori-style.css` (`.app`, `.head`, `.card`, `.field`, `.btn`).
- Nav bawah melayang (`floating-nav.js?v=21`) ikut terpasang.

## Catatan

- Aplikasi Mihon asli hanya untuk Android; web app ini tidak menjalankannya.
  Menu ini adalah pembaca gambar praktis + source code-nya tersedia lokal.
- Kalau gambar dari suatu situs diblokir (CORS/hotlink), pakai URL gambar
  langsung atau host ulang gambarnya.
