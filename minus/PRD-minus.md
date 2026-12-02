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
| `created_at`, `updated_at` | timestamptz | audit |

RLS: policy `minus_all` untuk `anon` (akses penuh, sama seperti menu lain).

## UI

- Frame tabel 1.5px + radius 10px, tema Mori krem.
- Baris 1: form **NAMA | JUMLAH | TANGGAL | +**.
- Baris 2: kolom cari **CARI** (nama & keterangan).
- Header: NO, NAMA, JUMLAH, TANGGAL, KETERANGAN, LUNAS, AKSI.
- Edit inline: nama & keterangan (contenteditable), jumlah & tanggal (input) —
  auto-save saat blur.
- Checkbox **LUNAS** → baris jadi pudar & masuk hitungan lunas.
- Tombol **×** hapus dengan konfirmasi.
- Footer: **TOTAL BELUM LUNAS** dalam Rupiah.

## Alur

- Setiap perubahan final dicatat di sini, lalu commit + push ke `origin/main`.
