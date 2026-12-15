# Folder MIHON

| Isi | Keterangan |
|---|---|
| `index.html` | Halaman menu: pembaca manga dari URL gambar. |
| `app/`, `core/`, `data/`, `domain/`, `source-api/`, `i18n/`, … | Source code Mihon asli (Kotlin/Android) dari `github.com/mihonapp/mihon`, lisensi Apache-2.0. |
| `PRD-mihon.md` | Spesifikasi final. |
| `README-mihon.md` | File ini. |

## Cara pakai pembaca

1. Buka menu **MIHON**.
2. Tempel sumber (satu per baris) di kolom SUMBER GAMBAR:
   - URL gambar langsung: `https://.../01.jpg`
   - **folder GitHub**: `https://github.com/user/repo/tree/main/komik/ch01`
     (semua gambar di folder otomatis diambil & diurutkan)
   - file GitHub: `https://github.com/user/repo/blob/main/01.jpg`
   - **URL ZIP/CBZ**: `https://raw.githubusercontent.com/user/repo/main/komik/ch01.cbz`
     (langsung diunduh & dibuka, otomatis masuk CHAPTER TERSIMPAN)
   Atau pakai kartu **DARI FILE HP**: pilih banyak gambar, atau satu file
   **ZIP/CBZ** chapter (dibuka langsung di HP, tanpa upload).
3. Klik **BACA** (atau setelah pilih file) → gambar tampil berurutan sebagai halaman.
   Chapter dari file otomatis masuk **CHAPTER TERSIMPAN** (IndexedDB) — lain
   kali tinggal tekan **BUKA**, atau **×** untuk menghapus.
4. Gunakan **‹ SEBELUM / BERIKUT ›** untuk lompat halaman.
5. Klik **BERSIHKAN** untuk mengosongkan.

> Simpan komik di repo GitHub (folder per chapter), lalu cukup tempel link
> foldernya. Kalau API GitHub kena batas (±60/jam per IP), coba lagi nanti.

→ Detail ada di `PRD-mihon.md`. Lisensi source Mihon ada di `LICENSE`.
