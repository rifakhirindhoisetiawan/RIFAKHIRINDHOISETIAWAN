# PRD — Menu MINUS (`minus/minus.html`)

Catatan **hutang/uang minus per orang** yang bisa dilihat & diubah kapan saja.

## Data (Supabase)

Tabel `public.minus` — buat lewat `minus/setup.sql` di Supabase SQL Editor:

| Kolom | Tipe | Fungsi |
|---|---|---|
| `id` | uuid | primary key |
| `nama` | text | nama orang |
| `jumlah` | numeric | nominal minus |
| `tanggal` | date | tanggal catatan |
| `keterangan` | text | catatan tambahan |
| `lunas` | boolean | status lunas |
| `foto_url` | text | URL publik bukti foto (bucket `note-foto`, folder `minus/`) |
| `created_at`, `updated_at` | timestamptz | audit |

`foto_url` sudah Included di `setup.sql` (CREATE + `add column if not exists`).

RLS: policy `minus_all` untuk `anon` (akses penuh, sama seperti menu lain).

## UI

- Frame tabel 1.5px + radius 10px, tema Mori krem.
- Baris 1: form **NAMA | JUMLAH | TANGGAL | +**.
- Baris 2: kolom cari **CARI** (nama & keterangan).
- Header: NO, NAMA, JUMLAH, TANGGAL, KETERANGAN, **BUKTI**, LUNAS, AKSI.
- **BUKTI**: tombol foto 32×40 — klik untuk upload/ganti bukti. File langsung
  ke Supabase Storage `note-foto/minus/` dan URL-nya disimpan ke `foto_url`,
  jadi tersinkron di semua perangkat.
- Edit inline: nama & keterangan (contenteditable), jumlah & tanggal (input) —
  auto-save saat blur.
- Checkbox **LUNAS** → baris jadi pudar & masuk hitungan lunas.
- Tombol **×** hapus dengan konfirmasi.
- Footer: **TOTAL BELUM LUNAS** dalam Rupiah.

## Alur

- Setiap perubahan final dicatat di sini, lalu commit + push ke `origin/main`.
