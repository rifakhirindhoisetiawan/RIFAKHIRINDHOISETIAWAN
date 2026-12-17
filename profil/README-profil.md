# Folder PROFIL

| File | Isi |
|---|---|
| `profil.html` | Masuk pakai ID unik, lihat profil, admin bisa membuat/menghapus ID. |
| `setup.sql` | Tabel `profil` + policy RLS + ID admin pertama — **jalankan dulu di Supabase SQL Editor**. |
| `PRD-profil.md` | Spesifikasi final. |
| `README-profil.md` | File ini. |

## Cara pakai

1. Jalankan `setup.sql` di Supabase (ganti `GANTI_ID_ADMIN` dan
   `GANTI_PIN_ADMIN` dengan ID/PIN admin milikmu dulu).
2. Buka menu PROFIL dari ikon orang di nav bawah (samping ikon api).
3. Masuk dengan ID **dan PIN** admin.
4. Sebagai admin: buat akun baru → muncul ID + PIN → berikan ke orangnya.
5. Pemilik akun masuk dengan ID + PIN itu untuk membuka profilnya.

Tabel `profil` sengaja **dikunci** (tanpa policy RLS): tidak ada yang bisa
membaca daftar ID lewat API. Semua akses lewat fungsi `profil_masuk`,
`profil_daftar`, `profil_buat`, `profil_hapus` di `setup.sql`.

→ Detail ada di `PRD-profil.md`.
