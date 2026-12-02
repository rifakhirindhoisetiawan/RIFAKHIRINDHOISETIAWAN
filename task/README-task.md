# Folder TASK

| File | Isi |
|---|---|
| `task.html` | Halaman daftar task berulang + bukti foto. |
| `setup.sql` | Query tabel `task` + policy RLS — **jalankan dulu di Supabase SQL Editor**. |
| `supabase.js` | Shim → `../supabase.js` (root) → `src/js/supabase.js`. |
| `PRD-task.md` | Spesifikasi final. |
| `README-task.md` | File ini. |

## Cara pakai

1. Jalankan isi `setup.sql` di Supabase SQL Editor.
2. Buka menu TASK, isi NAMA TASK + pilih FREKUENSI, klik **+**.
3. Centang **SELESAI** saat tugas selesai (baris jadi pudar).
4. Klik tombol di kolom **BUKTI** untuk upload foto bukti (tersimpan di Supabase).
5. Klik **↻** untuk mengulangi task di periode berikutnya (status & bukti tetap,
   status selesai di-reset).

→ Detail ada di `PRD-task.md`.
