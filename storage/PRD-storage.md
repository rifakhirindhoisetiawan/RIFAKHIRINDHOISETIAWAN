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

- Tema Mori krem, font **Inter**, grid 2 kolom HP / 4 desktop.
- Kartu: thumbnail (foto langsung tampil; PDF/Excel/excel pakai label ekstensi),
  nama, jenis + ukuran + tanggal, tombol **Buka**, **Simpan**, **Hapus**.
- Preview: foto/PDF dibuka langsung; Excel/Sheets pakai Google Docs viewer
  (`docs.google.com/gview?embedded=true&url=<encoded>`).
- Header: judul STORAGE, jumlah file, tombol **Upload file** dan **Refresh**.

## Aturan

- Siapa pun bisa melihat & mengunduh. Hanya halaman ini yang dipakai untuk
  upload/hapus — jangan taruh data sensitif di sini.
- Buka file lewat tab baru (`target="_blank"`), bukan download paksa, supaya
  bisa dilihat langsung.
- Setiap perubahan final dicatat di sini lalu di-commit + push ke `origin/main`.
