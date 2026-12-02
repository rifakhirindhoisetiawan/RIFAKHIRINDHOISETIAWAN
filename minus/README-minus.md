# Folder MINUS

| File | Isi |
|---|---|
| `minus.html` | Halaman catatan minus/hutang. |
| `setup.sql` | Query buat tabel `minus` + policy RLS — **jalankan dulu di Supabase SQL Editor**. |
| `supabase.js` | Shim → `../supabase.js` (root) → `src/js/supabase.js`. |
| `PRD-minus.md` | Spesifikasi final. |
| `README-minus.md` | File ini. |

## Cara pakai

1. Buka Supabase SQL Editor, paste isi `setup.sql`, **Run**.
2. Buka menu MINUS dari index.
3. Isi NAMA + JUMLAH, klik **+**. Tanggal default hari ini.
4. Klik nama/jumlah/keterangan untuk edit (auto-save saat pindah fokus).
5. Centang **LUNAS** kalau sudah dibayar; total di bawah otomatis berkurang.
6. Klik tombol di kolom **BUKTI** untuk upload/ganti foto bukti — langsung
   tersinkron ke Supabase Storage & tersimpan di `foto_url`.

> Kalau tabel `minus` sudah dibuat sebelumnya, jalankan ulang `setup.sql`
> (baris `add column if not exists foto_url`) supaya kolom bukti tersedia.

→ Detail UI ada di `PRD-minus.md`.
