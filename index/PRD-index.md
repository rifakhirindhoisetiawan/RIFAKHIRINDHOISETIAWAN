# PRD — UI Index (My Love)

Spesifikasi tampilan yang sudah final di `index.html` (root). Simpan sebagai
acuan agar keputusan UI tidak hilang / berubah tanpa sengaja.

---

## 1. Bar Header Atas (profil · lonceng · pin)

Tema: **kotak tabel Admin Stok Opname** (`stok-opname/stock-admin.html`,
rule `.table-wrap` ± baris 788–792).

| Elemen | Kelas / ID | Gaya final |
|---|---|---|
| Pembungkus bar | `.search-wrapper` | flex, `gap:10px`, kotak **terpisah** (tanpa bingkai) |
| Kotak profil | `#profilAkun.search-box` (tanpa input, bisa diklik) | bingkai **1.5px** `rgba(26,25,23,.3)`, radius **10px**, latar thead krem `--mori-surface`, teks **JetBrains Mono** tebal, tinggi 46px; ikon user; klik → `profil/profil.html` |
| Tombol lonceng | `#notifBtn.notif-btn` | **sama dengan kotak profil**: 1.5px gelap + radius 10px + krem, 46×46 |
| Tombol pin | `#headerPinBtn.notif-btn` | sama seperti lonceng (putih); saat aktif (`aria-pressed="true"`) TETAP putih dengan border gelap `--mori-text` + inner ring 1px (tidak lagi membalik gelap) |
| Profil & nama akun | `#profilAkunTeks` (render JS) | dua kolom: label **PROFIL** kiri (uppercase, `--mori-text`); kanan bertumpuk: nama akun (uppercase, `--mori-accent`) + **LV x · y EXP** kecil (`--mori-text-2`) dari `localStorage.strike_harian.exp` (level = `floor(exp/100)+1`). Belum login → **Belum Login** (`--mori-text-2`) tanpa LV/EXP. Nama dari RPC `profil_masuk` sesi `mylove_profil_v1`, di-cache di `mylove_profil_nama_v1` |

Ketiga kotak **dipisah** dengan jarak 10px — bukan satu bar menyatu.
Jangan kembalikan ke garis tipis `--mori-line` 8px; user sudah konfirmasi.

## 2. Pop-up Notifikasi (klik lonceng)

Dibuat lewat JS (`#notifPopup`, di-append ke `body`, `position:absolute`),
isi berupa tabel bertema admin SO.

### Struktur
- Tabel `.notif-tbl`: thead `INFO | AKSI` (`--mori-surface`, Inter 9px uppercase
  tebal, tinggi 34px, warna `--mori-text`, garis bawah `--mori-line` seperti th
  tabel Admin/STORAGE).
- Badge jumlah `.notif-cnt` & tombol panah `.notif-buka`: kotak 32px putih
  `#fff`, garis **1.5px** `rgba(26,25,23,.3)`, radius 8px (pola `.btn-ico`
  STORAGE) — bukan garis tipis `--mori-line`.
- Tombol lonceng tetap putih (tidak membalik gelap) saat popup terbuka;
  tombol pin saat mode semat aktif juga tetap putih (border gelap + inner ring).
- Tiap baris (52px), semuanya rata tengah vertikal (`.notif-sel` align center):
  tile ikon/foto **32px** (radius 8px + garis `--mori-line`) → blok teks
  `.notif-info` (judul mono + sub-keterangan `.notif-sub`) → **badge jumlah**
  `.notif-cnt` (**kotak 32px, ukuran sama dengan tombol panah**: krem
  `--mori-surface`, garis `--mori-line`, radius 8px, angka mono tebal).
  Badge berada di LUAR baris judul supaya sejajar persis dengan panah.
  Jarak badge ↔ panah dirapatkan (padding sel Info kanan 8px, sel Aksi 6px;
  lebar sel Aksi 44px).
- Tombol aksi panah `→` `.notif-buka`: 32px, gaya `.ico` SO (garis `--mori-line`,
  radius 8px, hover `#efe9da`, `:active` geser 2px).
- Sumber data: `NOTIF_ITEMS` (Menu Kopi → komen baru, Musnah → item musnah) +
  baris "Belum SO" (jumlah item > 7 hari, `SO_BELUM_SO_HARI`).

### Perilaku (jangan diubah)
1. **Seluruh baris bisa diklik** (`tr[data-href]`) untuk buka halamannya;
   klik pada tombol panah tetap lewat `<a>` biasa (delegasi klik skip `a`).
2. **Posisi pop-up dihitung dari rect tombol lonceng** saat dibuka:
   `top = bottom tombol + scrollY + 6px`, `right = lebar viewport − right tombol`.
   → pop-up selalu di BAWAH garis bingkai header, tidak pernah menimpanya
   (dulu dipatok `top:58px` dan menimpa garis header).
3. **Sorotan baris `:hover` hanya di perangkat ber-mouse**
   (`@media (hover:hover)`) — di layar sentuh hover nyangkut setelah diklik.
4. Tutup: klik di luar pop-up, atau tombol **Esc**.
5. Animasi masuk `notifMasuk` 0.16s (turun dari atas, seperti dropdown).
6. Lebar `min(240px, calc(100vw - 24px))` (minimal & dempet), `max-height:70vh`,
   scroll dalam. Baris 48px, thead 30px, padding sel 10px, gap ikon-teks 8px,
   jarak badge↔panah 10px (sel Info pr 6px, sel Aksi 42px pl 4 / pr 5).
7. Badge lonceng `#notifBadge` (titik merah) + refresh data tiap 60s dan saat
   perubahan Supabase (`note_entries`, `musnah_menus`, `stock_opname`).

## 3. Variabel Tema (`:root` index.html)

```css
--mori-bg: #fffbf2;
--mori-surface: #f7f3e9;
--mori-text: #1a1917;
--mori-text-2: #6e6a64;
--mori-line: rgba(26, 25, 23, 0.12);
--mori-accent: #1a1917;
--mori-mono: "JetBrains Mono", ui-monospace, monospace;
```

Font global body: Inter. Font JetBrains Mono sudah dimuat via Google Fonts.

### Modul lain mengikuti font index

Modul **note, stok-opname (SO), musnah, daily-task, time-kamera** juga sudah
disamakan ke Inter (semua `var(--mori-mono)` → Inter, plus aturan global
`input,textarea,select,button{font-family:inherit}` supaya placeholder seperti
"Cari menu" ikut Inter). Time-kamera: font *stamp foto* sengaja tetap mono
(dicantumkan permanen di foto, bukan teks UI).

### Folder Logo / Ikon Aplikasi

Semua file logo & ikon aplikasi **dikumpulkan di `assets/images/logo/`** supaya
mudah di-maintenance (jangan ditaruh langsung di `assets/images/`):

- `favicon.png`
- `icon-192x192.png`, `icon-512x512.png`, `icon-1024x1024.png` (uploadan user,
  1024×1024)
- `apple-touch-icon-152x152.png`, `apple-touch-icon-180x180.png`,
  `apple-touch-icon-192x192.png`

Semua referensi sudah di-update: `index.html` (link favicon, apple-touch-icon,
dan konstanta manifest `ICON192`/`ICON512`), `memos.html`, dan notifikasi
`exp/exp.html`.

**Penting:** semua file ikon sekarang berisi gambar 1024×1024 (uploadan user)
dengan **sudut melengkung transparan** (radius ~190px), bukan sudut tajam.
jadi atribut `sizes` di `<link>` dan di manifest **harus `1024x1024`** — kalau
masih `192x192`/`512x512`, Chrome menolak ikon saat install PWA dan pakai ikon
default. `manifest.json` di root juga sudah diberi daftar `icons`.

**Jangan pakai `purpose: "maskable"`** — Chrome akan terapkan mask sendiri dan
sudut melengkungnya hilang lagi di dialog install. Semua icons pakai
`purpose: "any"` dengan cache-buster `?v=3`. Logo landing Mori (`app-mori/landing/assets/logo.png`)
tetap di folder landing tersebut.

### Nav bawah melayang (`floating-nav.js`)

- **Semua halaman**, termasuk `index.html` sendiri, punya nav bawah melayang
  (ala update Instagram):
  pill krem transparan, `bottom:18px`, **tidak nempel ke bawah**, blur tipis.
- 5 tombol: **‹** kembali, **›** berikutnya (`history.back/forward`),
  **⌂ HOME** langsung ke `index.html`, **🔥 STRIKE** harian, **👤 PROFIL**
  (buka `profil/profil.html` — masuk pakai ID unik).
- **Ikon panah kembali/berikutnya WAJIB SVG inline** (`.fn-back`/`.fn-next`,
  chevron `stroke-width=2.4`), bukan karakter teks `&#8249;`/`&#8250;` —
  karakter teks dirender beda-beda tiap halaman tergantung font fallback,
  sehingga bentuknya kelihatan nggak konsisten. Semua ikon nav (panah, home,
  api) sekarang SVG + `font-family` eksplisit di tombol.
- Strike = counter **sekali sehari otomatis** yang **tersinkron ke Supabase**
  tabel `public.strike` (jalankan `supabase-strike.sql`). Identitas = **alamat
  IP** (diambil dari `api.ipify.org`, CORS OK). Kolom: `ip` (primary key),
  `jumlah`, `tanggal`, `updated_at`; RLS policy `strike_all` untuk anon.
  - Saat halaman pertama dibuka setelah lewat 00.00: baca row by IP → kalau
    tanggal beda, `jumlah + 1` upsert ke Supabase **dan popup langsung muncul**.
  - Hari yang sama: nggak nambah & nggak popup.
  - **Skip lebih dari sehari → strike padam**: `jumlah` reset ke 1, angka lama
    disimpan di kolom `pulih`. Popup muncul dengan tombol **PULIHKAN** untuk
    balik ke angka sebelumnya (upsert `jumlah = pulih`, `pulih = 0`).
  - Klik ikon api cuma melihat popup (bukan nambah).
  - **EXP +10** hanya saat jumlah strike bertambah — sekali sehari saat
    ganti hari (bukan tiap klik), naik level tiap 100 EXP. EXP disimpan
    per akun di tabel `profil.exp` lewat RPC `profil_exp_ambil` /
    `profil_exp_harian` / `profil_exp_simpan` (lihat `profil/setup.sql`),
    dicache di `strike_harian.exp` (tidak pernah turun, merge max); tidak
    ada EXP di tabel `strike`.
  - `localStorage` (`strike_harian`) cuma fallback kalau IP/Supabase gagal.
  - **Performa:** kalau `strike_harian.tanggal === hari ini`, tidak fetch
    IP/config/strike (langsung pakai lokal); cuma sinkron EXP via
    `profil_exp_ambil` (di-throttle 30 detik, `requestIdleCallback`).
    Config Supabase & IP di-cache di `fn_supa_cfg` / `fn_ip`. Kerjaan
    jaringan strike cuma saat hari berganti, dijalankan lewat
    `requestIdleCallback` supaya nggak nahan render halaman.
- **Elemen angka badge dihapus total** (bukan cuma
  `display:none`) — saat tombol api diklik muncul **pop-up kartu STRIKE**
  (`#fnStrikeBg`/`#fnStrikeCard`): ikon api, angka besar, keterangan
  "HARI BERTURUT-TURUT", tanggal uppercase, dan tombol TUTUP (Esc / klik luar
  juga menutup). **Font semua pakai JetBrains Mono uppercase** (bukan Inter),
  seperti tabel admin. Bukan toast kecil.
- File kanonis: `floating-nav.js` di root. Ditambahkan ke halaman via
  `<script src=".../floating-nav.js?v=N" defer>` dengan path relatif sesuai
  kedalaman. Jangan pakai CSS/JS duplikat per modul.
### Search bar seragam (semua menu)

- Semua kolom pencarian di baris atas menu (`.search-row .search-box`, dan
  `.search` di halaman rak) tampil **sama**: kotak krem `#f7f3e9`, garis
  `1.5px rgba(26,25,23,.3)`, radius `10px`, tinggi `46px`, ikon kaca pembesar
  `18px`, teks Inter tebal (`font-weight:700`), placeholder `#6e6a64`.
- **Tulisan search selalu HURUF BESAR** (`text-transform:uppercase`,
  `letter-spacing:.4px`) baik placeholder maupun teks yang diketik, sama untuk
  semua `input[type="search"]`.
- **Nama/placeholder search seragam: `CARI`** untuk semua kolom pencarian
  (diset oleh `floating-nav.js` saat halaman dimuat). Jangan menulis
  placeholder lain di modul baru.
- Aturan ini di-inject dari `floating-nav.js` (sudah dimuat di semua halaman,
  jadi nol request tambahan) dengan selector `body ...` supaya menang dari CSS
  bawaan halaman. **Jangan menambah style search bar baru per modul** — ubah di
  satu tempat (file ini).
- Pengecualian: search band di dalam tabel admin (mis. `.mt-cari`,
  `th.search-th`) tetap memakai gaya tabelnya sendiri.

### Font seragam (semua menu)

- Seluruh halaman/menu memakai **Inter** dengan `font-weight: 700` (tebal).
  Tidak ada lagi `var(--mori-mono)`, `var(--mono)`, atau weight 400/500/600/800
  di halaman modul. `--mori-mono`/`--mono` kalau masih ada di `:root` sudah
  diisi stack Inter (bukan JetBrains Mono).
- Pengecualian: **pop-up STRIKE** di `floating-nav.js` sengaja pakai
  JetBrains Mono uppercase (keputusan terpisah).

### Loading cepat

- Font Google Fonts **tidak boleh mem-blok render**: semua halaman pakai
  `<link rel="preload" as="style" ... onload="this.rel='stylesheet'">`
  (bukan `rel="stylesheet"` biasa). Jangan balik ke stylesheet blocking.
- Semua halaman punya `preconnect`/`dns-prefetch` ke `cdn.jsdelivr.net` supaya
  modul Supabase bisa diunduh lebih awal.
- **Service worker `sw.js`** (root) dipasang dari `floating-nav.js`: cache aset
  statis (gambar, css, js, font) dengan strategi *cache-first + update di
  belakang*; HTML *network-first* supaya perubahan langsung terlihat. Request
  ke Supabase/API tidak di-cache. Ini yang bikin buka berikutnya cepat.

- **Tiap kali ubah `floating-nav.js`, naikkan angka `?v=N` di SEMUA tag script**
  (sekarang `?v=49`) — kalau nggak, browser pakai file dari cache & perubahan
  nggak kelihatan (gejala "nggak ke-refresh otomatis").

### Thumbnail kosong / belum ada foto

- Menu **STORAGE, MINUS, TASK** sengaja pakai `assets/images/blank.png`
  (penanda "belum ada foto") — bukan foto menu lain.
- Semua tile yang `thumb`-nya kosong/penanda itu, **atau gambarnya gagal
  dimuat (`onerror`)**, otomatis dirender sebagai placeholder: garis diagonal
  krem, border putus-putus, radius 8px, ikon dokumen abu di tengah.
- Jadi menu mana pun yang fotonya belum ada / path-nya salah nggak bakal nampil
  gambar rusak — langsung kelihatan sebagai "belum ada foto".
- Diganti nanti tinggal isi `thumb:` di `MENU_ITEMS` `index.html` dengan path
  foto yang benar.

## 4. Menu Utama (grid tile dalam frame tabel)

- **Seluruh menu dibungkus frame tabel** ala Admin Stok Opname
  (`.menu-frame`): bingkai `1.5px` gelap + radius `10px` (**tanpa strip
  header krem** — diminta user agar bersih menyatu). Jangan dihapus.
- Grid 4 kolom (`repeat(4, 1fr)`, gap `16px 10px`), padding dalam frame 14px,
  lazy-load foto via `createLazyLoader` + `loadIndexPhoto`.
- Fitur sematan (pin): tersinkron Supabase tabel `portal_pins`
  (`PIN_TABLE = 'portal_pins'`), tombol `#headerPinBtn` masuk/keluar mode semat.

### Kunci Menu (menu terkunci) — jangan dihapus
- Menu yang **belum disematkan** dirender sebagai `<div class="menu-item locked">`
  (bukan `<a>`) → **tidak bisa diklik siapa pun** (aria-disabled, title
  "Menu terkunci — sematkan lewat tombol pin untuk membuka").
- Tampilan terkunci: label otomatis **COMING SOON** (bukan nama asli) dan
  **fotonya diganti placeholder bergaris + ikon dokumen** (sama seperti menu
  yang belum ada fotonya) — bukan foto grayscale. **TANPA lencana gembok**
  (icon dilarang tampil, diminta user), tanpa efek tekan. Nama asli & foto
  tetap muncul saat **mode semat** aktif supaya jelas mau menyematkan menu apa.
- Hanya menu yang **tersimatkan** (baris `.pin-row` atas) yang bisa dibuka.
- Cara membuka/mengunci menu: tekan tombol pin di header (mode semat aktif)
  → semua tile jadi bisa diklik untuk **menyematkan/membatalkan** sematan →
  tekan lagi tombol pin untuk keluar; menu re-render otomatis saat toggle.

## 5. Menu Kopi (`kopi/kopi.html`)

> Modul kopi sudah pindah dari `public/kopi/` ke root `kopi/`. Spesifikasi
> lengkap ada di `../kopi/PRD-kopi.md` (detail teknis: `../kopi/README-kopi.md`).

- **Bar Header Atas (Search & Tombol Aksi)**:
  - Kotak pencarian (`.search-box`): tinggi 46px, bingkai **1.5px** `rgba(26,25,23,0.3) !important`, radius **10px**, latar `--mori-surface` (#f7f3e9).
  - Tombol Pin Mode & Cek Komentar (`.pin-mode-btn`): ukuran 46×46px, bingkai **1.5px** `rgba(26,25,23,0.3)`, radius **10px**, latar `--mori-surface`, ikon 20×20px, efek `:active` geser 2px.
  - Struktur tata letak sejajar horizontal (`.search-row`) dempet 10px di dalam kontainer utama.

### Frame Tabel Menu (disamakan persis dengan index — jangan diubah)

- Frame `.menu-frame`: bingkai **1.5px** `rgba(26,25,23,0.3)`, radius **10px**, latar
  `--mori-bg`, `overflow: hidden`, **tanpa strip header krem**.
- Grid `.menu-list`: 4 kolom `repeat(4, 1fr)`, gap `16px 10px`
  (media ≥768px `22px 14px`), `width: 100%`, `align-content: start`.
- Padding dalam frame: **14px** (`.menu-frame .menu-list`).
- Tile `.icon-tile`: `max-width: 100px`, `aspect-ratio: 9/16`, radius **8px**,
  `margin-bottom: 10px`, shimmer `#f2eee2`/`#e8e2d2`, foto `saturate(0.55) contrast(1.02)`.
- Label `.item span`: 9px, weight 700, uppercase, `letter-spacing: 1px`,
  `line-height: 1.3`, clamp 2 baris, `word-break: break-word`.
- Media ≤360px: tile `85px`, label 8px + `letter-spacing: 0.6px`.
- Kontainer `.phone` sudah padding `12px 18px 40px` → `.menu-wrap` **TANPA**
  padding kiri-kanan (padding dobel = frame lebih sempit dari index).
- Admin (`kopi/admin/index.html`) `.menu-tabel`: `width: 100%`,
  `box-sizing: border-box`, bingkai 1.5px + radius 10px, latar `--mori-bg`,
  **tanpa padding** (tabel flush ke bingkai, strip judul krem menyatu penuh
  — ala `.table-wrap` Admin Plano). Baris cari: latar `--mori-surface`,
  tanpa garis bawah.

## 6. Riwayat Commit Terkait

| Commit | Isi |
|---|---|
| `8072b43` | Header bar bertema tabel admin SO (satu bar menyatu) |
| `1c5b2f7` | Seluruh menu dibungkus frame tabel SO (bingkai 1.5px + radius 10px + bar "MENU") |
| `ecb42b9` | Tombol lonceng & pin dipisah jadi kotak sendiri |
| `ed96030` | Lonceng & pin disamakan persis dengan kotak tanggal (1.5px + 10px) |
| `9114d26` | Optimasi pop-up notifikasi (baris klik, badge, animasi, Esc) |
| `94a37b0` | Badge jumlah pop-up jadi pill hitam solid (teks krem) |
| (saat ini) | Badge jumlah dikotakkan gaya sama dengan tombol panah (krem + garis + radius 8px), ukuran disamakan 32px, jarak dirapatkan, sejajar vertikal dengan panah |
| `f4b052f` | Posisi pop-up dari rect tombol lonceng + hover hanya di mouse |

Referensi tema: `stok-opname/stock-admin.html` (bingkai tabel 1.5px +
radius 10px, thead krem tanpa garis bawah), `musnah/musnah.html`
(search 46px radius 8px).

## 8. Musnah Admin (`musnah/musnah-admin.html`)

- **Hapus menu**: langsung via tombol `✕` (danger, merah) di kolom AKSI,
  tanpa password konfirmasi dan tanpa menu pop 3-titik.
- **Edit inline**: title (contenteditable), HPP, QTY auto-save saat blur.
- **Ceklist item**: qty otomatis jadi 0 (reuse menu tanpa tambah baru).
- **Tambah menu**: sediakan `id` (UUID) + `created_at` + `updated_at`
  supaya tidak gagal insert. Kolom `hpp`, `qty`, `is_checked` harus ada
  di Supabase (`ALTER TABLE musnah_menus ADD COLUMN ...`).
- **Notifikasi musnah** di index: jumlah item `is_checked = false`.

### Baris Cari — final (samakan dengan "Cari barang" Admin Stok Opname)

Sumber acuan: `#barangWrap tbody.cari-body input.cari` di
`stok-opname/stock-admin.html` (baris ~1529). Disalin persis,
bukan ditebak dari screenshot.

| Properti | Nilai final |
|---|---|
| Wrapper `.search-box` | flex, `height:44px`, transparan, tanpa border/radius |
| Sel `<th colspan="6">` | `background:var(--mori-surface)`, `padding:0 12px`, `border-bottom:1px solid var(--mori-line)` (garis atas header NO/MENU — **jangan dihapus**) |
| Input font | **eksplisit** `"Inter","Segoe UI",system-ui,-apple-system,sans-serif`, **13px**, weight **700**, `text-transform:uppercase` |
| Input warna | `color:var(--mori-text)`; placeholder `var(--mori-text-2)` (#6e6a64) + `!important` |
| Input box | transparan, `border:none`, `border-radius:0`, `:focus` tanpa outline/box-shadow |
| Placeholder | `CARI` |

**Jebakan penting (sudah diperbaiki di `803ffa1`):** baris cari berada di
dalam `<thead>`, dan `.menu-table thead th` punya `font-family:var(--mori-mono)`.
Kalau input memakai `font: inherit`, dia mewarisi **JetBrains Mono** dari `<th>`
itu — beda dengan Admin SO yang inputnya ada di dalam `<td>` (mewarisi Inter).
Maka font input **harus ditulis eksplisit** sans-serif, jangan `inherit`.
Jangan kembalikan ke mono / ke `font:inherit`.

- **Commit terkait**: `e2caf8d`, `d91eca4`, `bfd7b0f`, `07e3737`,
  `2b94ca7`, `a30039e`, `6d7d015`, `5813245`, `ee5ff9a`, `82faf1d`,
  `f25b4db`, `ea55127`, `4d5eb34`, `f1dc754`, `b104c93`, `52f7a8a`,
  `8f87428`, `d2ab7ae`, `29c5e90`, `803ffa1`.

## 9. Time Kamera (`time-kamera/`)

> **Supabase dipecah per menu:** tiap modul punya `supabase.js` lokal
> (`public/<modul>/supabase.js`, plus `daily-task/utility/supabase.js`)
> yang me-re-export **`supabase.js` (root)** → `src/js/supabase.js`. Modul
> import dari file lokalnya (`./supabase.js`), jadi pindah folder modul nggak
> memutus link. `index.html` pakai `./supabase.js` (root). `kopi/supabase.js`
> tetap ada sebagai shim kompatibel. Jangan balik ke `../kopi/supabase.js`.

- **UI kamera**: card krem, control bar krem, tombol senter/grid/ganti kamera
  kaca putih, shutter ring gelap + isi oranye, zoom pill krem.
- **Info overlay**: jam, koordinat, alamat di atas gambar (gradient hitam
  dihapus), teks putih dengan shadow.
- **Stamp foto**: jam, koordinat, alamat tercetak permanen di foto
  (drawStamp), tunggu reverse geocoding ≤1.8s sebelum stamp.
- **Preview**: full-screen review setelah jepret, tombol Ambil ulang (ikon
  refresh) + Unduh (dark), tanpa X close. Tombol Back menutup review
  (pushState/popstate), tidak balik ke index.
- **Riwayat**: halaman terpisah (`riwayat.html`), grid 2 kolom HP
  (3-4 desktop), tombol Simpan/Hapus rounded 8px sama lebar.
- **Notif**: semua toast dihapus (time-kamera + riwayat), badge foto di
  thumbnail dihapus.
- **Scroll**: kembalikan scroll normal di HP.
- **Zoom**: 0.5× dihapus (tidak didukung sebagian HP), sisa 1×/2×.
- **Test laptop**: shutter bisa diklik (file input fallback) + auto-enable
  saat kamera gagal.
- **Commit terkait**: `f90fcc4`, `691a108`, `41d33d5`, `2c2f56f`,
  `f62787f`, `66fa939`, `e1efff2`, `e4829fd`, `62d35ff`, `e4829fd`,
  `62d35ff`, `e4829fd`, `62d35ff`, `829e0c0`, `6b0f6a8`, `bec6523`,
  `0d502df`, `4d51318`, `2e5a668`, `36de072`, `2e5a668`, `0919b81`,
  `c80ca22`, `e786fe1`, `6e0da70`, `db6f490`, `8564d09`, `3a27bed`,
  `559db56`, `432d5f1`, `caeea2b`, `ecb295f`, `e201741`, `6c19341`,
  `16175de`, `432d5f1`, `caeea2b`, `ecb295f`, `e201741`, `6c19341`,
  `16175de`, `432d5f1`, `caeea2b`, `ecb295f`, `e201741`, `6c19341`.

## 10. Alur Kerja (auto-push — permanen)

- Setiap perubahan yang selesai **langsung di-commit + push ke GitHub**
  tanpa menunggu perintah user (user tidak perlu mengetik "push" lagi).
- Commit **kecil per topik**, format: `style(<scope>): <perubahan>` —
  scope: `kopi`, `kopi-admin`, `prd`, `index`, dst.
- Push: `git push origin main`.
