# Folder NOTIFIKASI

| File | Isi |
|---|---|
| `notif.html` | Daftar pengingat menu (tiap N jam / jam tertentu) + tes notifikasi. |
| `PRD-notif.md` | Spesifikasi final. |
| `README-notif.md` | File ini. |

## Cara pakai

1. Buka menu **NOTIFIKASI** (grid portal).
2. Tap **🔔** sekali → izinkan notifikasi dari Chrome.
3. Tap **+** → pilih MENU, JADWAL (tiap N jam atau jam tertentu) → SIMPAN.
4. Toggle **AKTIF/MATI** per pengingat; **×** untuk menghapus.

Pengingat jalan selama aplikasi terbuka / di background. Kalau aplikasi
ditutup total, pengingat berhenti (batasan browser, butuh push server).

## Push (notifikasi walau aplikasi ditutup)

1. Jalankan `notif/setup-push.sql` di Supabase.
2. Di HP: buka NOTIFIKASI → **PUSH HP** → izinkan. Ulangi di tiap HP yang mau dikirimi.
3. Kirim dari laptop: `node tools/kirim-push.js "Judul" "Isi pesan"`
   (butuh `npm install` sekali; kunci VAPID ada di `.env` laptop, jangan di-commit).

## Kirim push dari menu

Kartu **KIRIM PUSH** di menu NOTIFIKASI memanggil Edge Function
`kirim-push` (`supabase/functions/kirim-push/index.ts`).

Deploy sekali:
1. `supabase functions deploy kirim-push --no-verify-jwt`
2. Dashboard → Edge Functions → **Secrets**, tambahkan:
   `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`
   (nilainya ada di `.env` laptop).
3. Di menu: isi judul, isi, ID admin + PIN → **KIRIM**.

## Siaran (dari admin)

Admin bisa mengirim siaran dari halaman PROFIL → kartu **KIRIM SIARAN**.
Diterima semua HP yang membuka aplikasi (juga lewat push kalau sudah diaktifkan).

→ Detail ada di `PRD-notif.md`.
