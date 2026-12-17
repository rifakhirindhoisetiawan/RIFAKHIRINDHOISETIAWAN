# PRD — Menu PROFIL (`profil/profil.html`)

Akun private dengan **ID unik**. Admin membuat ID, pemilik ID membuka profilnya
dengan memasukkan ID tersebut. Tombol masuk ada di nav bawah (ikon orang, di
samping ikon api/strike).

## Data (Supabase)

Tabel `public.profil` — jalankan `profil/setup.sql`:

| Kolom | Fungsi |
|---|---|
| `id` text | primary key = ID unik (mis. `PRV-AB12-CD34`, admin `ADMIN`) |
| `nama` text | nama akun |
| `peran` text | `admin` / `user` |
| `catatan` text | catatan opsional |
| `aktif` boolean | kalau `false`, ID tidak bisa dipakai |
| `dibuat`, `updated_at` | audit |

Policy RLS `profil_all` untuk anon (pola sama seperti menu lain).

## UI

- **Masuk**: input ID unik + tombol MASUK (Enter juga bisa). Huruf besar/kecil
  tidak berpengaruh. ID terakhir disimpan di `localStorage` dan masuk otomatis.
- **Profil**: badge peran (ADMIN/USER), nama, ID, catatan, tombol KELUAR.
- **Admin saja**:
  - **Buat Akun Private**: isi nama + catatan → BUAT ID → ID acak
    (`PRV-XXXX-XXXX`, tanpa karakter mirip 0/O/1/I/L) muncul + tombol SALIN.
  - **Daftar Akun**: tabel ID | NAMA | PERAN | AKSI (hapus, dengan konfirmasi;
    akun sendiri tidak bisa dihapus).
- Tanpa foto.
