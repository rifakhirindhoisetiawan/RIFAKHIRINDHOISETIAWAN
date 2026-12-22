# PRD — Menu TELEGRAM (`telegram/telegram.html`)

Menyimpan file ke Telegram (chat/channel sendiri) lewat **Telegram Bot API**,
lalu bisa diunduh lagi. Ini versi web dari ide "Telegram Drive" (aplikasi
aslinya Tauri/Rust, tidak bisa jalan di PWA).

## Setup (sekali per HP)

1. Buat bot di @BotFather → dapat TOKEN.
2. Kirim pesan apa saja ke bot, chat ID bisa dilihat lewat @userinfobot
   (atau `getUpdates`).
3. Di menu: **SET BOT** → isi token + chat ID → SIMPAN.
   Disimpan di `localStorage` HP itu (`mylove_tg_cfg_v1`) — tidak di repo.

## Fitur

- **+** = pilih file (banyak sekaligus) → dikirim `sendDocument` ke Telegram.
- Tabel file: **NO | FILE | UKURAN | TANGGAL | AKSI**
  - AKSI unduh: `getFile` → buka `https://api.telegram.org/file/bot<token>/<path>`
  - AKSI hapus: `deleteMessage` ke Telegram + hapus baris.
- **CARI** untuk filter nama file.
- Metadata file disimpan di Supabase `public.telegram_files` (jalankan
  `telegram/setup.sql`) dengan cache di HP (`mylove_tg_files_v1`).

## Catatan

- File aslinya di server Telegram (bukan di Supabase) — Supabase hanya
  menyimpan daftar nama, ukuran, `file_id`, `message_id`.
- Bot API mengizinkan CORS, jadi bisa dipanggil langsung dari browser.
- Token bot hanya di HP; siapa pun yang memegang HP itu bisa memakainya.
