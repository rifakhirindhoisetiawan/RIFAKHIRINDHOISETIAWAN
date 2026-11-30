# PRD — Menu STORAGE (`storage/storage.html`)

Menu untuk **upload file sekali klik langsung ke cloud** dan bisa dilihat/du unduh
oleh siapa pun kapan saja.

## Keputusan

- **Penyimpanan:** Supabase Storage, bucket public **`note-foto`**, prefix
  folder **`storage/`**. Bucket ini sudah ada & bisa diakses anon (upload,
  list, delete, public URL) — jangan ganti ke Google Drive (butuh OAuth/backend).
- **Tanpa tabel DB:** daftar file diambil langsung dari endpoint
  `POST /storage/v1/object/list/note-foto` dengan `prefix: "storage/"`.
  Metadata (nama, ukuran, tanggal) berasal dari response Storage.
- **File di-rename** jadi `<timestamp>-<nama>` supaya nggak tabrakan.
- **Public URL:** `SUPABASE_URL/storage/v1/object/public/note-foto/storage/<nama>`
  — siapa pun dengan link bisa buka.

## Tampilan

- UI atas **sama persis dengan admin lain**: `.table-wrap` bingkai
  **1.5px rgba(26,25,23,.3)** + radius **10px**, baris tombol krem (`+` upload,
  `↻` refresh), baris cari input transparan dengan placeholder **CARI** mono
  bold, header krem mono uppercase, baris tabel bg `--mori-bg` tanpa garis
  bawah. Tabel `min-width:560px` → scroll horizontal di HP.
- Kolom: NO, FILE (nama + tanggal, klik untuk preview), JENIS, AKSI.
  **Kolom UKURAN sengaja dihapus** (permintaan user) — jangan ditambahkan lagi.
- Tombol aksi 32px putih + garis + radius 8px: **Buka** (preview), **Simpan**
  (download), **Edit** (ganti nama), **Hapus** (merah). Font **Inter**.
- **Ganti nama** pakai `POST /storage/v1/object/move` dengan
  `{bucketId, sourceKey: "storage/<lama>", destinationKey: "storage/<baru>"}`
  (anon diizinkan). Nama baru otomatis dapat ekstensi aslinya, prefix
  timestamp dibuang di prompt, karakter aneh diganti `_`.

### Tampilan per kategori (beda UI)

| Jenis | Ciri visual |
|---|---|
| **Foto** | Baris lebih tinggi (70px), thumbnail 30×40 di kolom FILE, badge biru `FOTO`, latar `#fdfdfb` |
| **PDF** | Ikon kotak merah `PDF`, badge merah, latar `#fffafa`, baris 52px |
| **Excel** | Ikon hijau `XLS`, badge hijau, latar `#fafffa`, baris 52px |
| **Lain** | Ikon abu `FILE`, badge abu, latar krem, baris 46px |

- Chip filter di baris tombol: **Semua / Foto / PDF / Excel / Lain**.
- Filter bebarengan dengan kolom cari CARI.
- Preview: foto/PDF dibuka langsung; Excel/Sheets pakai Google Docs viewer
  (`docs.google.com/gview?embedded=true&url=<encoded>`).
- Header: judul STORAGE, jumlah file, tombol **Upload file** dan **Refresh**.

## Aturan

- Siapa pun bisa melihat & mengunduh. Hanya halaman ini yang dipakai untuk
  upload/hapus — jangan taruh data sensitif di sini.
- Buka file lewat tab baru (`target="_blank"`), bukan download paksa, supaya
  bisa dilihat langsung.
- Setiap perubahan final dicatat di sini lalu di-commit + push ke `origin/main`.
