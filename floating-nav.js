/* floating-nav.js — nav bawah melayang ala Instagram (tidak nempel ke bawah).
   Dipasang di semua halaman modul lewat <script defer src=".../floating-nav.js">. */
(function () {
  var script = document.currentScript;
  if (!script || document.getElementById('floatingNav')) return;

  var homeUrl = new URL('index.html', script.src).href;

  // Pasang service worker (sw.js di root) supaya aset di-cache di HP:
  // buka berikutnya jauh lebih cepat dan tetap jalan saat offline.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      try {
        // updateViaCache:'none' + reg.update(): paksa cek sw.js terbaru,
        // jangan sampai versi lama tertahan cache browser.
        navigator.serviceWorker.register(new URL('sw.js', script.src), { updateViaCache: 'none' }).then(function (reg) {
          reg.update();
          // Cek update tiap 60 detik & tiap kembali ke tab/app supaya
          // versi terbaru langsung terpasang tanpa perlu reload manual.
          setInterval(function () { reg.update().catch(function () {}); }, 60000);
          document.addEventListener('visibilitychange', function () {
            if (document.visibilityState === 'visible') reg.update().catch(function () {});
          });
        });
      } catch (e) {}
    });
    // Kalau service worker baru mengambil alih, muat ulang SEKALI supaya
    // halaman tidak terus menampilkan versi lama dari cache.
    if (navigator.serviceWorker.controller) {
      var sudahReload = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (sudahReload) return;
        sudahReload = true;
        location.reload();
      });
    }
    // Kalau halaman ini dari cache dan ada versi baru: reload OTOMATIS sekali
    // per halaman (kalau masih beda setelah reload, baru tampilkan banner).
    function tampilBannerVersi() {
      if (document.getElementById('fnVersiBar')) return;
      var bar = document.createElement('div');
      bar.id = 'fnVersiBar';
      bar.innerHTML = '<span class="t">Versi baru tersedia</span><button type="button">Muat ulang</button>';
      bar.querySelector('button').addEventListener('click', function () { location.reload(); });
      document.body.appendChild(bar);
    }
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (!e.data || e.data.tipe !== 'versi-baru') return;
      var kunci;
      try {
        kunci = 'fn_reload_' + location.pathname;
        if (sessionStorage.getItem(kunci)) { tampilBannerVersi(); return; }
        sessionStorage.setItem(kunci, '1');
      } catch (err) {
        tampilBannerVersi();
        return;
      }
      location.reload();
    });
  }

  // Auto-cek versi terbaru (juga untuk webview/ekstensi yang tidak pakai
  // service worker): bandingkan VERSI_APP halaman ini dengan index.html
  // terbaru; kalau beda, muat ulang sekali dengan URL anti-cache.
  (function () {
    var cocok = (document.documentElement.innerHTML || '').match(/VERSI_APP\s*=\s*["']([^"']+)["']/);
    if (!cocok) return;
    var versiLokal = cocok[1];
    var sedangCek = false;
    function cek() {
      if (sedangCek) return;
      sedangCek = true;
      fetch(homeUrl + '?cb=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (txt) {
          sedangCek = false;
          var m = txt.match(/VERSI_APP\s*=\s*["']([^"']+)["']/);
          if (!m || m[1] === versiLokal) return;
          var kunci = 'fn_versi_auto_' + m[1];
          var sudah = null;
          try { sudah = sessionStorage.getItem(kunci); } catch (e) {}
          if (!sudah) {
            try { sessionStorage.setItem(kunci, '1'); } catch (e) {}
            location.replace(location.pathname + '?u=' + encodeURIComponent(m[1]) + (location.hash || ''));
            return;
          }
          // Masih versi lama setelah reload (cache keras) -> tampilkan banner.
          if (!document.getElementById('fnVersiBar')) {
            var bar = document.createElement('div');
            bar.id = 'fnVersiBar';
            bar.innerHTML = '<span class="t">Versi ' + m[1] + ' tersedia</span><button type="button">Muat ulang</button>';
            bar.querySelector('button').addEventListener('click', function () {
              location.replace(location.pathname + '?u=' + encodeURIComponent(m[1]) + '&t=' + Date.now() + (location.hash || ''));
            });
            document.body.appendChild(bar);
          }
        })
        .catch(function () { sedangCek = false; });
    }
    window.addEventListener('load', function () { setTimeout(cek, 1500); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') cek();
    });
    setInterval(cek, 60000);
  })();

  var css = document.createElement('style');
  css.textContent = [
    // Kotak biru/abu saat tap di HP = highlight bawaan browser: matikan.
    // touch-action:manipulation buang jeda 300ms sebelum klik.
    '*{-webkit-tap-highlight-color:transparent}',
    'a,button,[role="button"],input,label,select{touch-action:manipulation}',
    // Atribut hidden harus menang dari display:flex/grid milik halaman.
    '[hidden]{display:none !important}',
    // Toast SERAGAM di semua menu: bentuk & warna sama, posisi tetap
    // milik halaman masing-masing.
    // .custom-toast sengaja TIDAK diikutkan: itu gaya toast menu GRID (krem).
    '.toast, #toast{background:#1E293B !important;color:#ffffff !important;border:1px solid rgba(255,255,255,.22) !important;border-radius:999px !important;box-shadow:0 6px 20px rgba(26,25,23,.22) !important;font-family:Inter,"Segoe UI",system-ui,sans-serif !important;font-size:10px !important;font-weight:700 !important;letter-spacing:.6px !important;text-transform:uppercase !important;padding:10px 16px !important;line-height:1.4 !important;text-align:center !important;max-width:88vw !important}',
    '.custom-toast.err{background:#fdf1f1 !important;color:#b91c1c !important;border-color:#b91c1c !important}',
    // Animasi shimmer di tile menu berhenti setelah gambarnya termuat
    // (kalau dibiarkan terus, HP repaint tanpa henti).
    '.icon-box:has(img.loaded){animation:none !important}',
    // Latar solid (tanpa backdrop-filter blur) - blur di elemen fixed bikin
    // scroll berat di HP.
    // Navbar melayang ala pill di tengah bawah seperti desain awal.
    // Fallback bottom:18px untuk browser yang tidak mendukung env().
    '#floatingNav{position:fixed;left:50%;bottom:18px;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;',
    'display:flex;align-items:center;gap:4px;padding:5px;background:#ffffff;',
    'border:1.5px solid rgba(26,25,23,.3);border-radius:16px;box-shadow:0 6px 20px rgba(26,25,23,.16)}',
    // Ruang bawah body supaya konten paling bawah tidak tertutup pill yang melayang.
    'body{padding-bottom:78px !important;padding-bottom:calc(78px + env(safe-area-inset-bottom,0px)) !important}',
    '#floatingNav button{width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:8px;background:transparent;',
    'color:#1E293B;font-family:Inter, "Segoe UI", system-ui, -apple-system, sans-serif;font-size:16px;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '#floatingNav button:active{background:rgba(26,25,23,.08)}',
    // Ikon panah pakai SVG (bukan teks ‹ ›) supaya bentuknya identik di semua halaman,
    // tidak berubah walau font gagal load / fallback beda.
    '#floatingNav .fn-back svg,#floatingNav .fn-next svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-home{background:transparent;color:#1E293B;border-color:transparent}',
    '#floatingNav .fn-home svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-strike{position:relative;font-size:16px}',
    '#floatingNav .fn-strike svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-profil svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-telegram svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-strike .fn-count{display:none;position:absolute;right:-5px;top:-5px;min-width:15px;height:15px;padding:0 3px;',
    'border-radius:999px;background:#1E293B;color:#fff;font-size:9px;font-weight:800;line-height:1;',
    'display:flex;align-items:center;justify-content:center;border:1.5px solid rgba(255,255,255,1)}',
    '#fnStrikeBg{position:fixed;inset:0;z-index:10001;background:rgba(26,25,23,.5);display:none;align-items:center;justify-content:center;padding:18px}',
    '#fnStrikeBg.open{display:flex}',
    '#fnStrikeCard{width:min(320px,100%);background:#ffffff;border:1.5px solid rgba(26,25,23,.3);border-radius:10px;overflow:hidden;text-align:center}',
    '#fnStrikeCard .fnHead{background:#ffffff;border-bottom:1px solid rgba(26,25,23,.14);padding:10px 12px;font:700 10px/1.2 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.6px;text-transform:uppercase;color:#1E293B}',
    '#fnStrikeCard .fnBody{padding:16px 14px}',
    '#fnStrikeCard .fnApi{width:40px;height:40px;margin:0 auto 8px}',
    '#fnStrikeCard .fnAngka{font:700 22px/1 "JetBrains Mono",ui-monospace,monospace;color:#0284c7}',
    '#fnStrikeCard .fnExpBar{height:8px;border-radius:999px;background:rgba(26,25,23,.12);overflow:hidden;margin:12px 4px 0}',
    '#fnStrikeCard .fnExpFill{height:100%;width:0;background:#0284c7;border-radius:999px;transition:width .4s ease}',
    '#fnStrikeCard .fnExpTxt{font:700 9px/1.4 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.4px;text-transform:uppercase;color:#6e6a64;margin-top:6px}',
    '#fnStrikeCard .fnSub{font:700 9px/1.4 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.6px;text-transform:uppercase;color:#6e6a64;margin-top:6px}',
    '#fnStrikeCard .fnTgl{font:700 9px/1.4 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.4px;text-transform:uppercase;color:#6e6a64;margin-top:6px}',
    '#fnStrikeCard .fnOk{width:100%;height:34px;margin-top:14px;border:1px solid rgba(26,25,23,.14);border-radius:8px;background:#fff;color:#1E293B;font:700 10px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.6px;text-transform:uppercase;cursor:pointer}',
    '#fnStrikeCard .fnPulih{width:100%;height:34px;margin-top:8px;border:1px solid #1E293B;border-radius:8px;background:#1E293B;color:#fff;font:700 10px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.6px;text-transform:uppercase;cursor:pointer}',
    '#fnStrikeCard .fnPulih[hidden]{display:none}',

    // ==== POP-UP KONFIRMASI HAPUS (dipakai semua halaman) ====
    '.fnModalBg{position:fixed;inset:0;z-index:10002;background:rgba(26,25,23,.5);display:none;align-items:center;justify-content:center;padding:18px}',
    '.fnModalBg.open{display:flex}',
    '.fnModalCard{width:min(300px,100%);background:#ffffff;border:1.5px solid rgba(26,25,23,.3);border-radius:10px;overflow:hidden;text-align:center}',
    '.fnModalCard .fnHead{background:#ffffff;border-bottom:1px solid rgba(26,25,23,.14);padding:10px 12px;font:700 10px/1.2 Inter,"Segoe UI",system-ui,sans-serif;letter-spacing:.6px;text-transform:uppercase;color:#1E293B}',
    '.fnModalCard .fnBody{padding:16px 14px}',
    '.fnModalCard .fnTeks{font:700 11px/1.6 Inter,"Segoe UI",system-ui,sans-serif;color:#1E293B;word-break:break-word}',
    '.fnModalCard .fnAksi{display:flex;gap:8px;margin-top:14px}',
    '.fnModalCard .fnAksi button{flex:1;height:34px;border-radius:8px;font:700 10px/1 Inter,"Segoe UI",system-ui,sans-serif;letter-spacing:.6px;text-transform:uppercase;cursor:pointer}',
    '.fnModalCard .fnBatal{border:1px solid rgba(26,25,23,.14);background:#fff;color:#1E293B}',
    '.fnModalCard .fnYa{border:1px solid #1E293B;background:#1E293B;color:#fff}',
    '.fnModalCard .fnUtama{border:1px solid #1E293B;background:#1E293B;color:#ffffff}',

    // Menu aksi titik tiga bersama (dipakai semua admin).
    '.btn-dots{width:32px;height:32px;padding:0;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(26,25,23,.14);border-radius:8px;background:#ffffff;color:#1E293B;font-size:17px;font-weight:700;line-height:1;cursor:pointer}',
    '.aksi-pop{position:fixed;z-index:10003;display:flex;flex-direction:row-reverse;align-items:center;gap:4px}',
    '.aksi-pop[hidden]{display:none !important}',
    '.aksi-pop button{width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;border:1px solid rgba(26,25,23,.14);border-radius:8px;background:#ffffff;color:#1E293B;font-size:15px;font-weight:700;line-height:1;cursor:pointer}',
    '.aksi-pop button.danger{background:#1E293B;color:#fff;border-color:#1E293B}',
    '.aksi-pop button svg{width:15px;height:15px;display:block}',

    // Banner "versi baru" (dikirim service worker kalau halaman dari cache).
    '#fnVersiBar{position:fixed;left:50%;transform:translateX(-50%);top:calc(8px + env(safe-area-inset-top));z-index:10005;width:min(340px,calc(100% - 28px));background:#1E293B;color:#ffffff;border-radius:10px;padding:9px 12px;display:flex;align-items:center;gap:8px;font-family:Inter,"Segoe UI",system-ui,sans-serif;box-shadow:0 6px 20px rgba(26,25,23,.25)}',
    '#fnVersiBar .t{flex:1;min-width:0;font-size:10px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;line-height:1.4}',
    '#fnVersiBar button{height:26px;padding:0 10px;border:1px solid rgba(255,255,255,.35);border-radius:8px;background:transparent;color:#ffffff;font:700 9px Inter,"Segoe UI",sans-serif;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;flex-shrink:0}',

    // ==== SEARCH BAR SERAGAM DI SEMUA MENU ====
    // Satu bentuk untuk semua: kotak krem, garis 1.5px, radius 10,
    // tinggi 46, font Inter tebal. Selector "body ..." supaya menang
    // dari CSS bawaan tiap halaman (tanpa mengganggu search band di
    // dalam tabel admin yang selector-nya lebih spesifik).
    'body .search-row .search-box,body .search{flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:46px;box-sizing:border-box;border:1.5px solid rgba(26,25,23,.3);border-radius:10px;padding:0 14px;color:#1E293B;font-family:Inter,"Segoe UI",system-ui,-apple-system,sans-serif;font-size:12px;font-weight:700;background:#ffffff;transition:background .2s ease}',
    'body .search-row .search-box:focus-within,body .search:focus-within{background:#ffffff;border-color:rgba(26,25,23,.4)}',
    'body .search-row .search-box svg,body .search svg{flex-shrink:0;width:18px;height:18px;color:#6e6a64}',
    // Tulisan search SERAGAM: huruf besar, Inter tebal, abu sama.
    'body .search-row .search-box input,body .search input{flex:1;min-width:0;width:100%;border:none;background:transparent;outline:none;padding:0;font-family:inherit;font-size:14px;font-weight:700;line-height:1.2;color:#1E293B;text-transform:uppercase;letter-spacing:.4px;-webkit-appearance:none;appearance:none;border-radius:0}',
    'body .search-row .search-box input::placeholder,body .search input::placeholder{color:#6e6a64;opacity:1;font-family:inherit;font-weight:700;text-transform:uppercase;letter-spacing:.4px}',
    'body input[type="search"]{font-family:Inter,"Segoe UI",system-ui,-apple-system,sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:.4px}',
    'body input[type="search"]::placeholder{color:#6e6a64;opacity:1;font-family:inherit;font-weight:700;text-transform:uppercase;letter-spacing:.4px}'
  ].join('');
  document.head.appendChild(css);

  var nav = document.createElement('nav');
  nav.id = 'floatingNav';
  nav.setAttribute('aria-label', 'Navigasi bawah');
  nav.innerHTML =
    '<button type="button" class="fn-back" data-fn="back" title="Kembali" aria-label="Kembali">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg></button>' +
    '<button type="button" class="fn-next" data-fn="next" title="Berikutnya" aria-label="Berikutnya">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button>' +
    '<button type="button" class="fn-home" data-fn="home" title="Home" aria-label="Home">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/></svg></button>' +
    '<button type="button" class="fn-strike" data-fn="strike" title="Strike harian" aria-label="Strike harian">' +
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.4 0 7-3 7-7 0-3-1.8-5.2-3.5-7-.3 2-1.3 3-2.3 3.4C13.8 8.7 12.7 6 11 3.5 10.7 7 9 8.5 7.7 10.2 6.2 12 5 13.8 5 16c0 3.8 2.6 6 7 6z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M12 22c2.2 0 3.5-1.5 3.5-3.5 0-1.6-1.1-2.8-2.3-3.8-.2 1.2-1 1.8-1.8 2.1-.4-1.2-1.2-2.4-2.2-3.4-.2 1.8-1 2.8-1.7 3.7-.6.8-1 1.7-1 2.7 0 2.1 1.3 3.2 4.5 3.2z" fill="#bae6fd" stroke="#0ea5e9" stroke-width="1"/></svg>' +
    '</button>' +
    '<button type="button" class="fn-profil" data-fn="profil" title="Profil" aria-label="Profil">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>' +
    '</button>' +
    '<button type="button" class="fn-telegram" data-fn="telegram" title="Telegram" aria-label="Telegram">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>' +
    '</button>';
  document.body.appendChild(nav);

  var strikeBg = document.createElement('div');
  strikeBg.id = 'fnStrikeBg';
  strikeBg.innerHTML =
    '<div id="fnStrikeCard" role="dialog" aria-modal="true">' +
      '<div class="fnHead">Strike Harian</div>' +
      '<div class="fnBody">' +
        '<svg class="fnApi" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.4 0 7-3 7-7 0-3-1.8-5.2-3.5-7-.3 2-1.3 3-2.3 3.4C13.8 8.7 12.7 6 11 3.5 10.7 7 9 8.5 7.7 10.2 6.2 12 5 13.8 5 16c0 3.8 2.6 6 7 6z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M12 22c2.2 0 3.5-1.5 3.5-3.5 0-1.6-1.1-2.8-2.3-3.8-.2 1.2-1 1.8-1.8 2.1-.4-1.2-1.2-2.4-2.2-3.4-.2 1.8-1 2.8-1.7 3.7-.6.8-1 1.7-1 2.7 0 2.1 1.3 3.2 4.5 3.2z" fill="#bae6fd" stroke="#0ea5e9" stroke-width="1"/></svg>' +
        '<div class="fnAngka" id="fnAngka">1</div>' +
        '<div class="fnSub" id="fnSub">Hari berturut-turut</div>' +
        '<div class="fnTgl" id="fnTgl"></div>' +
        '<div class="fnExpBar"><div class="fnExpFill" id="fnExpFill"></div></div>' +
        '<div class="fnExpTxt" id="fnExpTxt">— EXP</div>' +
        '<button class="fnPulih" id="fnPulih" type="button" hidden>Pulihkan</button>' +
        '<button class="fnOk" id="fnOk" type="button">Tutup</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(strikeBg);
  // EXP strike: +10 EXP tiap hari strike baru, naik level tiap 100 EXP.
  function infoExp(exp) {
    var e = Math.max(0, Number(exp) || 0);
    return { exp: e, level: Math.floor(e / 100) + 1, persen: e % 100 };
  }
  function tampilExp() {
    var info = infoExp(data.exp);
    document.getElementById('fnExpFill').style.width = info.persen + '%';
    document.getElementById('fnExpTxt').textContent = 'LV ' + info.level + ' · ' + info.exp + ' EXP';
  }

  function bukaStrike() {
    if (!sudahLoginId()) {
      document.getElementById('fnAngka').textContent = '—';
      document.getElementById('fnSub').textContent = 'Login pakai ID dulu di menu Profil';
      document.getElementById('fnTgl').textContent = '';
      document.getElementById('fnExpFill').style.width = '0%';
      document.getElementById('fnExpTxt').textContent = '— EXP';
      document.getElementById('fnPulih').hidden = true;
      strikeBg.classList.add('open');
      return;
    }
    document.getElementById('fnAngka').textContent = data.jumlah;
    document.getElementById('fnSub').textContent = data.pulih ? 'Strike padam — pulihkan?' : 'Hari berturut-turut';
    document.getElementById('fnTgl').textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    tampilExp();
    document.getElementById('fnPulih').hidden = !data.pulih;
    strikeBg.classList.add('open');
  }
  function tutupStrike() { strikeBg.classList.remove('open'); }
  document.getElementById('fnOk').addEventListener('click', tutupStrike);
  document.getElementById('fnPulih').addEventListener('click', function () {
    if (!data.pulih) return;
    var lama = data.pulih;
    simpanStrike({ jumlah: lama, tanggal: data.tanggal, pulih: 0, exp: Number(data.exp) || 0 });
    bukaStrike();
  });
  strikeBg.addEventListener('click', function (e) { if (e.target === strikeBg) tutupStrike(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tutupStrike(); });

  // Pop-up konfirmasi hapus bersama. Pakai di setiap aksi hapus:
  //   if (!(await konfirmasiHapus('Hapus item ini?'))) return;
  window.konfirmasiHapus = function (pesan) {
    return new Promise(function (resolve) {
      var bg = document.createElement('div');
      bg.className = 'fnModalBg';
      bg.innerHTML =
        '<div class="fnModalCard" role="dialog" aria-modal="true">' +
          '<div class="fnHead">Konfirmasi Hapus</div>' +
          '<div class="fnBody">' +
            '<div class="fnTeks"></div>' +
            '<div class="fnAksi">' +
              '<button type="button" class="fnBatal">Batal</button>' +
              '<button type="button" class="fnYa">Hapus</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      bg.querySelector('.fnTeks').textContent = pesan || 'Yakin hapus ini?';
      function tutup(hasil) {
        bg.remove();
        document.removeEventListener('keydown', esc);
        resolve(hasil);
      }
      function esc(e) { if (e.key === 'Escape') tutup(false); }
      bg.querySelector('.fnBatal').addEventListener('click', function () { tutup(false); });
      bg.querySelector('.fnYa').addEventListener('click', function () { tutup(true); });
      bg.addEventListener('click', function (e) { if (e.target === bg) tutup(false); });
      document.addEventListener('keydown', esc);
      document.body.appendChild(bg);
      bg.classList.add('open');
      bg.querySelector('.fnYa').focus();
    });
  };

  // Notifikasi ke HP (butuh izin sekali). Dipakai semua halaman:
  //   await kirimNotif('Judul', 'Isi pesan');
  window.kirimNotif = async function (judul, teks, url) {
    if (!('Notification' in window)) return false;
    var izin = Notification.permission;
    if (izin === 'default') {
      try { izin = await Notification.requestPermission(); } catch (e) { return false; }
    }
    if (izin !== 'granted') return false;
    var opsi = {
      body: teks || '',
      icon: new URL('assets/images/logo/icon-192x192.png', script.src).href,
      badge: new URL('assets/images/logo/badge.png', script.src).href,
      // Tag unik per notifikasi: kalau sama, notifikasi lama DIGANTI
      // (itu sebabnya dulu cuma muncul sekali walau diklik berkali-kali).
      tag: 'mylove-' + Date.now(),
      renotify: true,
      lang: 'id',
      dir: 'ltr',
      timestamp: Date.now(),
      vibrate: [180, 80, 180],
      actions: [{ action: 'buka', title: 'Buka' }],
      data: { url: url || homeUrl },
    };
    try {
      var reg = null;
      if ('serviceWorker' in navigator) {
        // Jangan tunggu selamanya kalau service worker belum aktif.
        reg = await Promise.race([
          navigator.serviceWorker.ready,
          new Promise(function (r) { setTimeout(function () { r(null); }, 2500); }),
        ]);
      }
      if (reg) await reg.showNotification(judul, opsi);
      else new Notification(judul, opsi);
      return true;
    } catch (e) {
      return false;
    }
  };

  // Pengingat menu (diatur di menu NOTIFIKASI, kunci 'mylove_notif_v1').
  // Tiap item: tiap N jam atau jam tertentu tiap hari. Jalan selama
  // aplikasi terbuka / di background.
  var NOTIF_KEY = 'mylove_notif_v1';
  function cekNotif() {
    var arr = [];
    try { arr = JSON.parse(localStorage.getItem(NOTIF_KEY) || '[]'); } catch (e) {}
    if (!Array.isArray(arr) || !arr.length) return;
    var sekarang = Date.now();
    var berubah = false;
    arr.forEach(function (n) {
      if (!n || !n.aktif || !n.menu) return;
      var target = 0;
      if (n.mode === 'harian') {
        var d = new Date();
        var b = String(n.waktu || '08:00').split(':');
        target = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Number(b[0]) || 0, Number(b[1]) || 0, 0, 0).getTime();
      } else {
        target = (Number(n.terakhir) || sekarang) + (Number(n.jam) || 1) * 3600000;
      }
      if (sekarang < target || (Number(n.terakhir) || 0) >= target) return;
      n.terakhir = sekarang;
      berubah = true;
      var urlMenu = new URL(n.href || 'index.html', script.src).href;
      // Kalau notifikasi HP diblokir/ditolak, tampilkan pop-up di aplikasi.
      Promise.resolve(window.kirimNotif('Pengingat ' + n.menu, 'Waktunya buka ' + n.menu + '.', urlMenu))
        .then(function (terkirim) { if (!terkirim) popupPengingat('Waktunya buka ' + n.menu + '.', urlMenu); });
    });
    if (berubah) { try { localStorage.setItem(NOTIF_KEY, JSON.stringify(arr)); } catch (e) {} }
  }
  // Push: setelah izin notifikasi diberikan, HP ini otomatis didaftarkan
  // sebagai penerima push (tanpa perlu buka menu NOTIFIKASI lagi).
  var VAPID_PUBLIC = 'BJWqwkvkyzP5KlRHKnGd0IVHLQnhrc4r4u0EMDJFg4utsr47HAlID265e0iATN_utQmrPRT1ZlBPrnU0mu_N09k';
  function b64Uint8(b64) {
    var pad = '='.repeat((4 - (b64.length % 4)) % 4);
    var raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(raw, function (c) { return c.charCodeAt(0); });
  }
  function daftarPush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription().then(function (sub) {
        if (sub) return null;
        return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64Uint8(VAPID_PUBLIC) })
          .then(function (s) {
            var j = s.toJSON();
            return fetch(SIARAN_API + '/rest/v1/push_subscriptions', {
              method: 'POST',
              headers: {
                apikey: SIARAN_ANON,
                Authorization: 'Bearer ' + SIARAN_ANON,
                'Content-Type': 'application/json',
                Prefer: 'resolution=merge-duplicates',
              },
              body: JSON.stringify({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }),
            });
          });
      });
    }).catch(function () {});
  }

  window.addEventListener('load', function () {
    cekNotif();
    setInterval(cekNotif, 30000);
    cekSiaran();
    setInterval(cekSiaran, 300000);
    daftarPush();
  });

  // Menu aksi titik tiga bersama:
  //   menuAksi(tombolEl, [{ t: 'Edit', i: '✎', f: fn }, { t: 'Hapus', i: '×', d: true, f: fn }])
  var popAksi = null;
  window.menuAksi = function (el, aksi) {
    if (!popAksi) {
      popAksi = document.createElement('div');
      popAksi.className = 'aksi-pop';
      popAksi.hidden = true;
      document.body.appendChild(popAksi);
      var tutup = function () { popAksi.hidden = true; };
      document.addEventListener('click', function (e) {
        if (popAksi.hidden) return;
        if (!popAksi.contains(e.target) && !e.target.closest('[data-menu]')) tutup();
      });
      window.addEventListener('scroll', tutup, true);
      window.addEventListener('resize', tutup);
    }
    popAksi.innerHTML = '';
    aksi.forEach(function (a) {
      var b = document.createElement('button');
      b.type = 'button';
      if (a.d) b.className = 'danger';
      b.title = a.t || '';
      b.setAttribute('aria-label', a.t || '');
      b.innerHTML = a.i || '';
      b.addEventListener('click', function () {
        popAksi.hidden = true;
        if (a.f) a.f();
      });
      popAksi.appendChild(b);
    });
    var r = el.getBoundingClientRect();
    popAksi.hidden = false;
    var w = popAksi.offsetWidth;
    var h = popAksi.offsetHeight;
    popAksi.style.top = Math.max(8, Math.min(window.innerHeight - h - 8, r.top + r.height / 2 - h / 2)) + 'px';
    popAksi.style.left = Math.max(8, r.left - w - 6) + 'px';
  };

  // Pengingat di dalam aplikasi: dipakai kalau notifikasi HP diblokir,
  // supaya pengingat tetap muncul tanpa harus ubah setelan browser.
  function popupPengingat(teks, url, judul) {
    var bg = document.createElement('div');
    bg.className = 'fnModalBg';
    bg.innerHTML =
      '<div class="fnModalCard" role="dialog" aria-modal="true">' +
        '<div class="fnHead"></div>' +
        '<div class="fnBody">' +
          '<div class="fnTeks"></div>' +
          '<div class="fnAksi">' +
            '<button type="button" class="fnBatal">Nanti</button>' +
            '<button type="button" class="fnYa fnUtama">Buka</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    bg.querySelector('.fnHead').textContent = judul || 'Pengingat';
    bg.querySelector('.fnTeks').textContent = teks;
    function tutup() {
      bg.remove();
      document.removeEventListener('keydown', saatEsc);
    }
    function saatEsc(e) { if (e.key === 'Escape') tutup(); }
    bg.querySelector('.fnBatal').addEventListener('click', tutup);
    bg.querySelector('.fnUtama').addEventListener('click', function () { tutup(); location.href = url; });
    bg.addEventListener('click', function (e) { if (e.target === bg) tutup(); });
    document.addEventListener('keydown', saatEsc);
    document.body.appendChild(bg);
    bg.classList.add('open');
    bg.querySelector('.fnUtama').focus();
  }

  // SIARAN: pesan dari admin yang diterima SEMUA HP yang membuka app.
  // Tabelnya di Supabase; yang dibaca hanya baris terbaru.
  var SIARAN_KEY = 'mylove_siaran_v1';
  var SIARAN_API = 'https://xsacwgxxoptdrgbbzzib.supabase.co';
  var SIARAN_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzYWN3Z3h4b3B0ZHJnYmJ6emliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2NTQ1MjksImV4cCI6MjEwMTIzMDUyOX0.aLLM-4TECEm4GDIXy82zhF8Nk8_9ROXFjlUaSgoKCT0';
  function cekSiaran() {
    fetch(SIARAN_API + '/rest/v1/siaran?select=id,judul,isi&order=id.desc&limit=1', {
      headers: { apikey: SIARAN_ANON, Authorization: 'Bearer ' + SIARAN_ANON },
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (rows) {
      var s = rows && rows[0];
      if (!s) return;
      var terakhir = Number(baca(SIARAN_KEY) || 0);
      if (Number(s.id) <= terakhir) return;
      tulis(SIARAN_KEY, String(s.id));
      var teks = s.judul + (s.isi ? ' - ' + s.isi : '');
      Promise.resolve(window.kirimNotif('Siaran', teks, homeUrl)).then(function (ok) {
        if (!ok) popupPengingat(teks, homeUrl, 'Siaran');
      });
    }).catch(function () {});
  }

  // Nama kolom pencarian SERAGAM: semua placeholder jadi "CARI".
  // Satu tempat untuk semua halaman; jangan tulis placeholder lain di modul.
  function samakanPlaceholder() {
    var inputs = document.querySelectorAll(
      'input[type="search"],.search-box input,.search input,.search-row input,' +
      '.search-wrapper input,.mt-cari input,th.search-th input'
    );
    for (var i = 0; i < inputs.length; i++) inputs[i].setAttribute('placeholder', 'CARI');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', samakanPlaceholder);
  else samakanPlaceholder();

  // Fitur api (strike) khusus yang sudah login pakai ID PROFIL
  // (sesi 'mylove_profil_v1' dari halaman PROFIL, pola sama seperti NOTIF).
  function ambilSesiProfil() {
    try { return JSON.parse(localStorage.getItem('mylove_profil_v1') || 'null'); } catch (e) { return null; }
  }
  function sudahLoginId() {
    var s = ambilSesiProfil();
    return !!(s && s.id && s.pin);
  }

  // Strike harian TERSINKRON KE SUPABASE, identitas = alamat IP.
  // Nambah SEKALI sehari saat halaman pertama dibuka setelah lewat 00.00,
  // popup langsung muncul. Hari yang sama -> nggak nambah & nggak popup.
  // Klik ikon api cuma melihat, bukan nambah.
  // EXP +10 HANYA saat jumlah strike bertambah (sekali sehari saat ganti hari).
  // Tanggal LOKAL (bukan UTC) supaya ganti hari benar-benar jam 00.00 waktu HP.
  function tanggalLokal(d) {
    var t = d || new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }
  var today = tanggalLokal();
  var data;
  try { data = JSON.parse(localStorage.getItem('strike_harian') || 'null'); } catch (e) { data = null; }
  if (!data) data = { tanggal: '', jumlah: 0, exp: 0 };

  function baca(nama) { try { return localStorage.getItem(nama); } catch (e) { return null; } }
  function tulis(nama, nilai) { try { localStorage.setItem(nama, nilai); } catch (e) {} }

  // Baca ulang dari localStorage (bisa beda dengan snapshot `data` kalau
  // halaman lain/masih lama menulis di tab lain).
  function bacaStrikeLokal() {
    try {
      var d = JSON.parse(localStorage.getItem('strike_harian') || 'null');
      if (d && typeof d === 'object') {
        return { tanggal: d.tanggal || '', jumlah: Number(d.jumlah) || 0, pulih: Number(d.pulih) || 0, exp: Math.max(0, Number(d.exp) || 0) };
      }
    } catch (e) {}
    return { tanggal: '', jumlah: 0, exp: 0 };
  }

  // EXP tidak boleh turun: selalu ambil yang terbesar antara nilai lama & baru.
  function simpanLokal(baru) {
    var lama = bacaStrikeLokal();
    var exp = Math.max(Number(lama.exp) || 0, Number(baru && baru.exp) || 0);
    data = Object.assign({}, baru, { exp: exp });
    tulis('strike_harian', JSON.stringify(data));
  }

  var simpanInfo = { ip: null, url: null, key: null };

  // Config & IP di-cache — nggak di-fetch ulang tiap buka halaman.
  function ambilConfig() {
    var cached;
    try { cached = JSON.parse(baca('fn_supa_cfg') || 'null'); } catch (e) { cached = null; }
    if (cached && cached.url && cached.key) {
      simpanInfo.url = cached.url; simpanInfo.key = cached.key;
      return Promise.resolve(cached);
    }
    return fetch(new URL('src/js/supabase-config.js', script.src))
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        var u = txt.match(/SUPABASE_URL\s*=\s*["']([^"']+)/);
        var k = txt.match(/SUPABASE_KEY\s*=\s*["']([^"']+)/);
        var cfg = { url: u && u[1], key: k && k[1] };
        if (cfg.url && cfg.key) tulis('fn_supa_cfg', JSON.stringify(cfg));
        simpanInfo.url = cfg.url; simpanInfo.key = cfg.key;
        return cfg;
      });
  }

  function ambilIp() {
    var ip = baca('fn_ip');
    if (ip) { simpanInfo.ip = ip; return Promise.resolve(ip); }
    return fetch('https://api.ipify.org?format=json')
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var ip2 = j && j.ip;
        if (ip2) tulis('fn_ip', ip2);
        simpanInfo.ip = ip2;
        return ip2;
      });
  }

  // Tulis ke Supabase + lokal (dipakai harian & saat pulihkan).
  function simpanStrike(isi) {
    simpanLokal(isi);
    function tulisServer() {
      var ip = simpanInfo.ip, url = simpanInfo.url, key = simpanInfo.key;
      if (!ip || !url || !key) return Promise.resolve();
      var headers = { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };
      var payload = { ip: ip, jumlah: isi.jumlah, tanggal: isi.tanggal || today, pulih: isi.pulih || 0, updated_at: new Date().toISOString() };
      return fetch(url + '/rest/v1/strike', {
        method: 'POST',
        headers: Object.assign({ Prefer: 'resolution=merge-duplicates' }, headers),
        body: JSON.stringify(payload),
      });
    }
    if (simpanInfo.ip && simpanInfo.url && simpanInfo.key) return tulisServer();
    return Promise.all([ambilConfig(), ambilIp()]).then(tulisServer).catch(function () {});
  }

  // RPC tabel profil (fungsi SECURITY DEFINER di profil/setup.sql).
  function rpcProfil(nama, args) {
    return ambilConfig().then(function (cfg) {
      if (!cfg || !cfg.url || !cfg.key) throw new Error('cfg');
      return fetch(cfg.url + '/rest/v1/rpc/' + nama, {
        method: 'POST',
        headers: { apikey: cfg.key, Authorization: 'Bearer ' + cfg.key, 'Content-Type': 'application/json' },
        body: JSON.stringify(args),
      }).then(function (r) {
        if (!r.ok) throw new Error('rpc ' + nama);
        return r.json();
      });
    });
  }

  // Sinkron EXP dari akun di server (biar HP & ekstensi/PC sama).
  // Di-throttle 30 detik biar nggak fetch tiap pindah halaman.
  function sinkronExpProfil(paksa) {
    var sesi = ambilSesiProfil();
    if (!sesi || !sesi.id || !sesi.pin) return Promise.resolve();
    if (!paksa) {
      var terakhir = Number(baca('fn_exp_sync_at') || 0);
      if (Date.now() - terakhir < 30000) return Promise.resolve();
    }
    return rpcProfil('profil_exp_ambil', { p_id: sesi.id, p_pin: sesi.pin })
      .then(function (expServer) {
        tulis('fn_exp_sync_at', String(Date.now()));
        var s = Number(expServer) || 0;
        var lokal = bacaStrikeLokal();
        if (s > lokal.exp) {
          simpanLokal(Object.assign({}, lokal, { exp: s }));
          try { window.dispatchEvent(new Event('storage')); } catch (e) {}
        } else if (lokal.exp > s) {
          rpcProfil('profil_exp_simpan', { p_id: sesi.id, p_pin: sesi.pin, p_exp: lokal.exp }).catch(function () {});
        }
      }).catch(function () {});
  }

  // +10 EXP harian: server yang menentukan (sekali per tanggal per akun),
  // fallback ke nilai lokal kalau offline / SQL belum dijalankan.
  function sinkronExpHarian(hariBaru, expLokalBaru) {
    var sesi = ambilSesiProfil();
    if (!sesi || !sesi.id || !sesi.pin) return Promise.resolve(expLokalBaru);
    var janji = hariBaru
      ? rpcProfil('profil_exp_harian', { p_id: sesi.id, p_pin: sesi.pin, p_tanggal: today })
      : rpcProfil('profil_exp_ambil', { p_id: sesi.id, p_pin: sesi.pin });
    return janji.then(function (expServer) {
      var s = Number(expServer) || 0;
      var hasil = Math.max(Number(expLokalBaru) || 0, s);
      if (hasil > s) {
        rpcProfil('profil_exp_simpan', { p_id: sesi.id, p_pin: sesi.pin, p_exp: hasil }).catch(function () {});
      }
      return hasil;
    }).catch(function () { return expLokalBaru; });
  }

  // FAST PATH: hari yang sama sudah tercatat di localStorage -> NGGAK ada
  // fetch IP / config / Supabase. Ini yang bikin aplikasi nggak lemot.
  if (data.tanggal === today) {
    // pakai data lokal; cuma sinkron EXP akun dari server (di-throttle).
    if (sudahLoginId()) {
      if ('requestIdleCallback' in window) requestIdleCallback(function () { sinkronExpProfil(); }, { timeout: 1500 });
      else setTimeout(function () { sinkronExpProfil(); }, 400);
    }
  } else {
    var jalankanStrike = function () {
      Promise.all([ambilConfig(), ambilIp()]).then(function (hasil) {
        var supaUrl = hasil[0] && hasil[0].url;
        var supaKey = hasil[0] && hasil[0].key;
        var ip = hasil[1];
        if (!ip || !supaUrl || !supaKey) throw new Error('ip/config');
        var headers = { apikey: supaKey, Authorization: 'Bearer ' + supaKey, 'Content-Type': 'application/json' };
        return fetch(supaUrl + '/rest/v1/strike?ip=eq.' + encodeURIComponent(ip) + '&select=*', { headers: headers })
          .then(function (r) { return r.json(); })
          .then(function (rows) {
            var row = rows && rows[0];
            var hariBaru = !row || row.tanggal !== today;
            var jumlah, pulih = 0;
            if (!hariBaru) {
              jumlah = Number(row.jumlah);
              pulih = Number(row.pulih) || 0;
            } else {
              var terakhir = row ? new Date(row.tanggal + 'T00:00:00') : null;
              var selisih = terakhir ? Math.round((new Date(today + 'T00:00:00') - terakhir) / 86400000) : 999;
              if (selisih === 1) {
                jumlah = (Number(row.jumlah) || 0) + 1;
              } else {
                pulih = Number(row.jumlah) || 0;
                jumlah = 1;
              }
            }
            var expLokalBaru = bacaStrikeLokal().exp + (hariBaru ? 10 : 0);
            return sinkronExpHarian(hariBaru, expLokalBaru).then(function (expFinal) {
              return simpanStrike({ jumlah: jumlah, tanggal: today, pulih: pulih, exp: expFinal }).then(function () {
                if (hariBaru) setTimeout(bukaStrike, 400);
              });
            });
          });
      }).catch(function () {
        // Fallback lokal kalau IP/Supabase gagal.
        var lok = bacaStrikeLokal();
        if (lok.tanggal !== today) {
          var terakhir = lok.tanggal ? new Date(lok.tanggal + 'T00:00:00') : null;
          var selisih = terakhir ? Math.round((new Date(today + 'T00:00:00') - terakhir) / 86400000) : 999;
          var lama = Number(lok.jumlah) || 0;
          simpanLokal({
            tanggal: today,
            jumlah: selisih === 1 ? lama + 1 : 1,
            pulih: selisih === 1 ? 0 : lama,
            exp: lok.exp + 10,
          });
          setTimeout(bukaStrike, 400);
        }
      });
    };
    // Jalan setelah halaman selesai render, bukan di awal (biar nggak nahan UI).
    // Khusus yang sudah login pakai ID PROFIL (lihat sudahLoginId).
    if (sudahLoginId()) {
      if ('requestIdleCallback' in window) requestIdleCallback(jalankanStrike, { timeout: 1200 });
      else setTimeout(jalankanStrike, 350);
    }
  }

  nav.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-fn]');
    if (!b) return;
    var a = b.dataset.fn;
    if (a === 'back') { if (history.length > 1) history.back(); else location.href = homeUrl; }
    else if (a === 'next') { history.forward(); }
    else if (a === 'home') { location.href = homeUrl; }
    else if (a === 'strike') { bukaStrike(); }
    else if (a === 'profil') { location.href = new URL('profil/profil.html', script.src).href; }
    else if (a === 'telegram') {
      // Di menu GRID tombol ini membuka halaman khusus GRID -> Telegram.
      var diGrid = /\/grid\//.test(location.pathname);
      if (diGrid) {
        // Biarkan halaman GRID menyiapkan hasil terbaru dulu; kalau ia
        // membatalkan event, pindah halaman diurus grid.html sendiri.
        var ev = new CustomEvent('fn-telegram', { cancelable: true });
        document.dispatchEvent(ev);
        if (ev.defaultPrevented) return;
      }
      location.href = new URL(diGrid ? 'grid/telegram.html' : 'telegram/telegram.html', script.src).href;
    }
  });
})();
