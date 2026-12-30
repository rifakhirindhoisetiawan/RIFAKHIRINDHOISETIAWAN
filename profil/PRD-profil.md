# PRD — Menu PROFIL (`profil/profil.html`)

Akun private dengan **ID unik**. Admin membuat ID, pemilik ID membuka profilnya
dengan memasukkan ID tersebut. Tombol masuk ada di nav bawah (ikon orang, di
samping ikon api/strike).

## Data (Supabase)

Tabel `public.profil` — jalankan `profil/setup.sql`:

| Kolom | Fungsi |
|---|---|
| `id` text | primary key = ID unik (mis. `PRV-AB12-CD34`, admin `MRD-XXXX-XXXX`) |
| `nama` text | nama akun |
| `peran` text | `admin` / `user` |
| `pin` text | PIN rahasia akun |
| `catatan` text | catatan opsional |
| `aktif` boolean | kalau `false`, ID tidak bisa dipakai |
| `exp` integer | total EXP akun (default 0), tampil `LV x · y EXP` di header index |
| `exp_tanggal` date | tanggal terakhir EXP harian (+10) diberikan |
| `dibuat`, `updated_at` | audit |

**Privasi:** RLS aktif dan **tidak ada policy** → anon tidak bisa membaca,
menulis, atau mendaftar ID lewat API. Semua akses lewat fungsi
`SECURITY DEFINER`:

- `profil_masuk(p_id, p_pin)` → data akun kalau ID + PIN cocok.
- `cek_admin(p_id, p_pin)` → boolean.
- `profil_daftar(p_id, p_pin)` → daftar akun (admin saja).
- `profil_buat(p_id, p_pin, p_nama, p_catatan)` → ID + PIN baru (admin saja).
- `profil_hapus(p_id, p_pin, p_target)` → hapus akun (admin saja).
- `profil_exp_ambil(p_id, p_pin)` → EXP akun yang login.
- `profil_exp_harian(p_id, p_pin, p_tanggal)` → +10 EXP sekali per tanggal
  (server yang menentukan, biar konsisten antar-device).
- `profil_exp_simpan(p_id, p_pin, p_exp)` → merge EXP (ambil terbesar).
- `profil_exp_lihat(p_id, p_pin, p_target)` → EXP akun lain (admin saja).

ID admin pertama diisi lewat `setup.sql` (ID/PIN-nya tidak disimpan di repo).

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
