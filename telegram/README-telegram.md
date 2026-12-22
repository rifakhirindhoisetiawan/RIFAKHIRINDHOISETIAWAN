# Folder TELEGRAM

| File | Isi |
|---|---|
| `telegram.html` | Kirim/unduh/hapus file lewat Telegram Bot API. |
| `drive.html` | Drive akun Telegram (MTProto): login akun, jelajah chat, kirim/unduh file besar. |
| `setup.sql` | Tabel `telegram_files` (metadata) — jalankan di Supabase. |
| `PRD-telegram.md` | Spesifikasi final. |
| `README-telegram.md` | File ini. |

## Cara pakai

1. Jalankan `setup.sql` di Supabase SQL Editor.
2. Buat bot di @BotFather, ambil token-nya.
3. Buka menu **TELEGRAM** → **SET BOT** → token + chat ID → SIMPAN.
4. Tap **+** untuk mengirim file; file muncul di tabel dan bisa diunduh/dihapus.

Token disimpan di HP saja (localStorage). Tanpa foto.

→ Detail ada di `PRD-telegram.md`.
