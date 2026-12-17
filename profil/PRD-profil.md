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

## UI (tabel gaya STORAGE / admin lain)

- Tabel **SESI**: toolbar "PROFIL" + badge status (BELUM MASUK / MASUK),
  baris ID UNIK + tombol MASUK, atau baris info akun (peran, nama, ID) +
  KELUAR saat sudah masuk.
- Tabel **AKUN** (khusus admin): toolbar **+** (buka form buat akun),
  **↻** (muat ulang), info jumlah akun; form NAMA AKUN + CATATAN →
  BUAT ID → ID acak (`PRV-XXXX-XXXX`, tanpa karakter mirip 0/O/1/I/L) +
  SALIN; baris CARI; kolom **NO | ID | NAMA | PERAN | AKSI** (hapus dengan
  konfirmasi; akun sendiri tidak bisa dihapus).
- Huruf besar/kecil ID tidak berpengaruh; ID terakhir disimpan di
  `localStorage` dan masuk otomatis. Tanpa foto.
