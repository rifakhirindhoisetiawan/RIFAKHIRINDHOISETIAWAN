# PRD — Menu QTY (`qty/qty.html`)

Menyimpan **berat/kuantitas item** untuk stok opname (SO) kopi: botol vs
satuan ml/gram beda saat ditimbang, jadi tiap item punya berat kosong &
berat penuh.

## Data

Utama: tabel Supabase **`public.qty_items`** (jalankan `qty/setup.sql`).
Cache di perangkat: `localStorage` `mylove_qty_v1` (dipakai saat offline /
tabel belum ada). Data lama dari kunci `mylove_berat_v1` tetap dibaca.

Saat halaman dibuka: tampil dari cache → tarik dari Supabase → render ulang.
Saat simpan/edit/hapus: langsung ke HP lalu disinkron ke Supabase; kalau
gagal muncul toast "Tersimpan di HP, gagal sync".

| Field | Keterangan |
|---|---|
| `id` | angka (timestamp) |
| `nama` | nama item, huruf besar |
| `isi` | isi bersih item (mis. 750) |
| `satuan` | `ml` / `g` / `pcs` |
| `kosong` | berat kemasan kosong (gram) |
| `penuh` | berat saat penuh (gram) |
| `at` | waktu diubah |

## UI (tabel gaya STORAGE)

- Toolbar: **+** (tulis), **↻** (muat ulang), info jumlah item.
- Baris tulis: NAMA ITEM, ISI, SATUAN, BERAT KOSONG (g), BERAT PENUH (g) →
  **SIMPAN** (atau **UPDATE** saat edit) / **TUTUP**.
- Baris **CARI**.
- Kolom: **NO | ITEM | ISI | KOSONG | PENUH | AKSI** (aksi: edit, hapus).
- Tanpa foto.

## Kalkulator sisa

- Pilih item + masukkan hasil timbangan (gram).
- Sisa gram = timbang − berat kosong.
- Sisa isi = isi × (timbang − kosong) / (penuh − kosong); persen ikut.
- Kalau berat penuh kosong/tidak valid: hanya sisa gram yang ditampilkan.
