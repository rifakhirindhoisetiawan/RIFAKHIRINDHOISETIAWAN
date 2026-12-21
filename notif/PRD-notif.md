# PRD — Menu NOTIFIKASI (`notif/notif.html`)

Pengingat menu seperti alarm: pilih menu + jadwal, notifikasi muncul di HP.

## Data

Disimpan di perangkat: `localStorage` `mylove_notif_v1` (array).

| Field | Keterangan |
|---|---|
| `id` | timestamp |
| `menu` | label menu (GRID, KOPI, …) |
| `href` | halaman yang dibuka saat notifikasi di-tap |
| `mode` | `interval` (tiap N jam) / `harian` (jam tertentu tiap hari) |
| `jam` | interval jam (1/2/3/4/6/12) |
| `waktu` | `HH:MM` untuk mode harian |
| `aktif` | boolean |
| `terakhir` | kapan terakhir dikirim |

## Mesin pengingat

Dijalankan oleh `floating-nav.js` di semua halaman: dicek saat halaman
dimuat dan tiap 30 detik selama aplikasi terbuka / di background.

- `interval`: kirim kalau `sekarang >= terakhir + jam`.
- `harian`: kirim kalau jam hari ini sudah lewat dan belum dikirim hari ini.
- Notifikasi memakai `kirimNotif()` (service worker) + `data.url`, jadi tap
  notifikasi langsung membuka menu (ditangani `sw.js` `notificationclick`).

## UI (tabel gaya STORAGE)

- Toolbar: **+** (tambah), **🔔** (minta izin / tes notifikasi), info jumlah.
- Form: MENU (select), JADWAL (tiap N jam / jam tertentu), nilai jam atau
  `time` input → SIMPAN / TUTUP.
- Baris CARI.
- Kolom: **NO | MENU | JADWAL | STATUS | AKSI**.
- STATUS = tombol AKTIF/MATI (toggle). AKSI = hapus (pakai pop-up konfirmasi
  bersama).
- Tanpa foto.

## Batasan

Browser tidak bisa menjadwalkan notifikasi saat aplikasi ditutup total;
itu butuh push server (mis. Supabase Edge Function + VAPID). Selama PWA
masih berjalan di background, pengingat tetap jalan.

## Siaran

- Admin bisa mengirim siaran dari halaman PROFIL (kartu KIRIM SIARAN) -> tabel `siaran`.
- Semua HP yang membuka app mengecek baris terbaru (saat load + tiap 5 menit); yang belum pernah menerima ID itu akan dapat notifikasi + pop-up (kalau notifikasi diblokir).
- Batasan: bukan push server, jadi hanya diterima saat aplikasi dibuka / berjalan.
