# Folder SHINIGAMI ID

| File | Isi |
|---|---|
| `shinigami-id.html` | Menu baca manga: daftar/populer/terbaru/cari, detail chapter, pembaca, buka file/ZIP dari HP. |
| `PRD-shinigami-id.md` | Spesifikasi final. |
| `README-shinigami-id.md` | File ini. |

## Cara pakai

1. Jalankan API Shinigami (`shinigami-api/`): `npm install`, `npm run build`,
   `npm start` → `http://localhost:3000` (atau deploy ke hosting).
2. Buka menu **SHINIGAMI ID** → tekan tombol **⚙** → isi URL API (mis.
   `http://localhost:3000` di PC, atau URL deploy) → **SET**.

### Dari HP (satu Wi-Fi, tanpa deploy)

Jalankan `start-lan.bat` di laptop, lalu di HP buka:

- `http://IP-LAPTOP:8000/shinigami-id/shinigami-id.html`
- Isi API: `http://IP-LAPTOP:3000` (tombol ⚙)

IP laptop tertera di jendela `start-lan.bat` (bagian IPv4). Laptop harus tetap
menyala selama HP memakai menu ini.
3. Cari judul atau lihat **POPULER / TERBARU** → tap manga → tap chapter.
4. Atau tekan tombol **FILE** untuk membaca gambar/ZIP dari HP langsung
   (nggak butuh API).

→ Detail ada di `PRD-shinigami-id.md`.
