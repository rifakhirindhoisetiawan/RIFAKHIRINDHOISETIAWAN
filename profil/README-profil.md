# Folder PROFIL

| File | Isi |
|---|---|
| `profil.html` | Masuk pakai ID unik, lihat profil, admin bisa membuat/menghapus ID. |
| `setup.sql` | Tabel `profil` + policy RLS + ID admin pertama — **jalankan dulu di Supabase SQL Editor**. |
| `PRD-profil.md` | Spesifikasi final. |
| `README-profil.md` | File ini. |

## Cara pakai

1. Jalankan `setup.sql` di Supabase.
2. Buka menu PROFIL dari ikon orang di nav bawah (samping ikon api).
3. Masuk dengan ID `ADMIN` (bisa diganti di `setup.sql`).
4. Sebagai admin: buat akun baru, salin ID-nya, berikan ke orangnya.
5. Pemilik ID masuk dengan ID itu untuk membuka profilnya.

→ Detail ada di `PRD-profil.md`.
