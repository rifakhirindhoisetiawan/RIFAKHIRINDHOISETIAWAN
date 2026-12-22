# PRD — Menu TELEGRAM (`telegram/telegram.html`)

Menyimpan file ke Telegram (chat/channel sendiri) lewat **Telegram Bot API**,
lalu bisa diunduh lagi. Ini versi web dari ide "Telegram Drive" (aplikasi
aslinya Tauri/Rust, tidak bisa jalan di PWA).

## Setup (sekali per HP)

1. Buat bot di @BotFather → dapat TOKEN.
2. Kirim pesan apa saja ke bot, chat ID bisa dilihat lewat @userinfobot
   (atau `getUpdates`).
3. Di menu: **SET BOT** → isi NAMA RUANG + token + chat ID → SIMPAN.
   Boleh banyak ruang (beda bot / beda chat room); tap nama ruang untuk
   memilih yang aktif, **×** untuk menghapus. Disimpan di `localStorage`
   HP itu (`mylove_tg_ruang_v1`) — tidak di repo. Setelan lama
   (`mylove_tg_cfg_v1`) otomatis dipindah jadi ruang "UTAMA".

## Fitur

- **+** = pilih file (banyak sekaligus) → dikirim `sendDocument` ke Telegram.
- Tabel file: **NO | FILE | UKURAN | TANGGAL | AKSI**
  - AKSI unduh: `getFile` → buka `https://api.telegram.org/file/bot<token>/<path>`
  - AKSI hapus: `deleteMessage` ke Telegram + hapus baris.
- **CARI** untuk filter nama file.
- Metadata file disimpan di Supabase `public.telegram_files` (jalankan
  `telegram/setup.sql`) dengan cache di HP (`mylove_tg_files_v1`).

## Drive MTProto (`drive.html`)

Versi "Telegram Drive" asli: login pakai AKUN Telegram (bukan bot), lewat
library GramJS (`telegram@2.26.22` dari esm.sh, `useWSS: true`).

- Setup: API ID + API HASH dari my.telegram.org, nomor HP → KIRIM KODE →
  OTP dari aplikasi Telegram → MASUK (sandi 2FA kalau ada).
- Sesi disimpan di `localStorage` (`mylove_mt_sesi_v1`), API di
  `mylove_mt_api_v1` — hanya di HP, tidak di repo.
- Setelah masuk: pilih chat (Saved Messages/channel/grup), daftar 100 file
  terakhir, unduh file, kirim file baru (`sendFile`, `forceDocument`), keluar.
- Batas file mengikuti akun Telegram (±2 GB per file).
- Chat tetap harus punya hak tulis untuk mengunggah.

## Catatan

- File aslinya di server Telegram (bukan di Supabase) — Supabase hanya
  menyimpan daftar nama, ukuran, `file_id`, `message_id`.
- Bot API mengizinkan CORS, jadi bisa dipanggil langsung dari browser.
- Token bot hanya di HP; siapa pun yang memegang HP itu bisa memakainya.
