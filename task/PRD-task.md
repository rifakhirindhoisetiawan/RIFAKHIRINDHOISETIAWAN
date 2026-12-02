# PRD — Menu TASK (`task/task.html`)

Daftar tugas **berulang** yang harus diselesaikan, dengan bukti foto tersinkron.

## Data (Supabase)

Tabel `public.task` — jalankan `task/setup.sql` di Supabase SQL Editor:

| Kolom | Fungsi |
|---|---|
| `id` uuid | primary key |
| `nama` text | nama task (bisa diedit inline) |
| `frekuensi` text | harian / mingguan / bulanan |
| `selesai` boolean | status selesai |
| `selesai_at` timestamptz | kapan ditandai selesai |
| `foto_url` text | URL bukti (bucket `note-foto`, folder `task/`) |
| `created_at`, `updated_at` | audit |

Policy RLS `task_all` untuk anon (akses penuh, pola sama seperti menu lain).

## UI

- Frame tabel 1.5px + radius 10px, tema Mori krem, font Inter.
- Baris 1: **NAMA TASK | FREKUENSI (select) | +**.
- Baris 2: cari **CARI**.
- Kolom: NO, NAMA TASK, FREKUENSI, BUKTI, SELESAI, AKSI.
- Checkbox **SELESAI** → baris pudar + `selesai_at` tercatat.
- Tombol **↻** = ulangi task (reset `selesai` & `selesai_at`) untuk periode
  berikutnya — ini yang bikin task bisa dipakai berulang.
- Tombol **×** hapus dengan konfirmasi.
- **BUKTI**: klik tombol foto → upload ke `note-foto/task/`, URL disimpan ke
  `foto_url`, thumbnail langsung tampil di baris & tersinkron di semua alat.
- Footer: jumlah **TASK BELUM SELESAI**.

## Alur

- Setiap perubahan final dicatat di sini lalu commit + push ke `origin/main`.
