(function () {
  var css = [
    '#floatingNav{position:fixed;left:50%;bottom:18px;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;',
    'display:flex;align-items:center;gap:4px;padding:5px;background:#ffffff;',
    'border:1.5px solid rgba(26,25,23,.3);border-radius:16px;box-shadow:0 6px 20px rgba(26,25,23,.16)}',
    '#floatingNav .fn-divider{width:1px;height:24px;background:rgba(26,25,23,.2);margin:0 4px;align-self:center}',
    '#floatingNav button{width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:8px;background:transparent;',
    'color:#1E293B;font-family:Inter, "Segoe UI", system-ui, -apple-system, sans-serif;font-size:16px;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '#floatingNav button:active{background:rgba(26,25,23,.08)}',
    // Ikon panah pakai SVG (bukan teks ‹ ›) supaya bentuknya identik di semua halaman,
    // tidak berubah walau font gagal load / fallback beda.
    '#floatingNav .fn-back svg,#floatingNav .fn-next svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-home{background:transparent;color:#1E293B;border-color:transparent}',
    '#floatingNav .fn-home svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-strike{background:transparent;border-color:transparent;position:relative}',
    '#floatingNav .fn-strike svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-profil svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-telegram svg{width:18px;height:18px;display:block}',

    // Pop-up Strike Harian (desain card modern, konsisten dg portal)
    '#fnStrikeBg{position:fixed;inset:0;background:rgba(26,25,23,.5);backdrop-filter:blur(4px);z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity .2s ease}',
    '#fnStrikeBg.show{opacity:1;pointer-events:auto}',
    '#fnStrikeCard{width:100%;max-width:320px;background:#ffffff;border:1.5px solid rgba(26,25,23,.3);border-radius:16px;box-shadow:0 12px 32px rgba(26,25,23,.24);overflow:hidden;transform:translateY(12px);transition:transform .2s ease}',
    '#fnStrikeBg.show #fnStrikeCard{transform:translateY(0)}',
    '#fnStrikeCard .fnHead{padding:16px 20px;font-size:16px;font-weight:700;color:#1a1917;border-bottom:1px solid rgba(26,25,23,.1);background:#faf9f5}',
    '#fnStrikeCard .fnBody{padding:20px;text-align:center}',
    '#fnStrikeCard .fnApi{width:48px;height:48px;margin:0 auto 12px;display:block}',
    '#fnStrikeCard .fnAngka{font-size:36px;font-weight:800;color:#0284c7;line-height:1;margin-bottom:4px}',
    '#fnStrikeCard .fnSub{font-size:13px;font-weight:700;color:#6e6a64;margin-bottom:16px}',
    '#fnStrikeCard .fnTgl{font-size:12px;font-weight:600;color:#6e6a64;background:#f4f3ef;padding:6px 10px;border-radius:8px;margin-bottom:16px}',
    '#fnStrikeCard .fnExpBar{width:100%;height:8px;background:#f4f3ef;border-radius:4px;overflow:hidden;margin-bottom:6px}',
    '#fnStrikeCard .fnExpFill{height:100%;background:#0284c7;border-radius:4px;width:0%;transition:width .4s ease}',
    '#fnStrikeCard .fnExpTxt{font-size:11px;font-weight:700;color:#6e6a64;margin-bottom:20px}',
    '#fnStrikeCard .fnPulih{width:100%;background:#e0f2fe;color:#0369a1;border:1.5px solid #bae6fd;padding:10px;border-radius:10px;font-weight:700;font-size:13px;cursor:pointer;margin-bottom:8px}',
    '#fnStrikeCard .fnPulih:active{background:#bae6fd}',
    '#fnStrikeCard .fnOk{width:100%;background:#1a1917;color:#ffffff;border:none;padding:10px;border-radius:10px;font-weight:700;font-size:14px;cursor:pointer}',
    '#fnStrikeCard .fnOk:active{opacity:.9}',

    // Penyelarasan search bar (kalau ada di halaman tertentu)
    'body .search-row,body .search{display:flex;align-items:center;background:#ffffff;border:1.5px solid rgba(26,25,23,.3);border-radius:12px;padding:8px 12px;gap:8px;box-shadow:0 2px 8px rgba(26,25,23,.06);margin-bottom:16px}',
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
    '<div class="fn-divider"></div>' +
    '<button type="button" class="fn-home" data-fn="home" title="Home" aria-label="Home">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/></svg></button>' +
    '<div class="fn-divider"></div>' +
    '<button type="button" class="fn-strike" data-fn="strike" title="Strike harian" aria-label="Strike harian">' +
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.4 0 7-3 7-7 0-3-1.8-5.2-3.5-7-.3 2-1.3 3-2.3 3.4C13.8 8.7 12.7 6 11 3.5 10.7 7 9 8.5 7.7 10.2 6.2 12 5 13.8 5 16c0 3.8 2.6 6 7 6z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M12 22c2.2 0 3.5-1.5 3.5-3.5 0-1.6-1.1-2.8-2.3-3.8-.2 1.2-1 1.8-1.8 2.1-.4-1.2-1.2-2.4-2.2-3.4-.2 1.8-1 2.8-1.7 3.7-.6.8-1 1.7-1 2.7 0 2.1 1.3 3.2 4.5 3.2z" fill="#bae6fd" stroke="#0ea5e9" stroke-width="1"/></svg>' +
    '</button>' +
    '<div class="fn-divider"></div>' +
    '<button type="button" class="fn-profil" data-fn="profil" title="Profil" aria-label="Profil">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>' +
    '</button>' +
    '<div class="fn-divider"></div>' +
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
    var lvl = Math.floor(exp / 100) + 1;
    var rem = exp % 100;
    return 'Level ' + lvl + ' (' + rem + '/100 EXP)';
  }

  function formatTglindo(date) {
    var d = date.getDate();
    var bln = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    var m = bln[date.getMonth()];
    var y = date.getFullYear();
    return d + ' ' + m + ' ' + y;
  }

  function getTodayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function getYesterdayKey() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function cekAndUpdateStrike() {
    try {
      var raw = localStorage.getItem('mylove_strike');
      var data = raw ? JSON.parse(raw) : { count: 0, lastDate: '', exp: 0, freezeUntil: '' };
      var today = getTodayKey();
      var yesterday = getYesterdayKey();

      if (data.lastDate === today) {
        // Sudah absen hari ini
      } else if (data.lastDate === yesterday) {
        // Strike lanjut!
        data.count += 1;
        data.lastDate = today;
        data.exp = (data.exp || 0) + 10;
        localStorage.setItem('mylove_strike', JSON.stringify(data));
      } else if (!data.lastDate) {
        // Pertama kali
        data.count = 1;
        data.lastDate = today;
        data.exp = (data.exp || 0) + 10;
        localStorage.setItem('mylove_strike', JSON.stringify(data));
      } else {
        // Terlewat lebih dari 1 hari, cek freeze atau reset
        if (data.freezeUntil && data.freezeUntil >= today) {
          // Terlindung freeze! Tetap lanjut
          data.lastDate = today;
          localStorage.setItem('mylove_strike', JSON.stringify(data));
        } else {
          // Reset strike jadi 1 hari ini, tapi EXP tetap aman
          data.count = 1;
          data.lastDate = today;
          data.exp = (data.exp || 0) + 10;
          localStorage.setItem('mylove_strike', JSON.stringify(data));
        }
      }
      return data;
    } catch(e) {
      var fallback = { count: 1, lastDate: getTodayKey(), exp: 10 };
      localStorage.setItem('mylove_strike', JSON.stringify(fallback));
      return fallback;
    }
  }

  function renderStrikeModal() {
    var data = cekAndUpdateStrike();
    document.getElementById('fnAngka').textContent = data.count || 1;
    document.getElementById('fnTgl').textContent = 'Aktif hari ini: ' + formatTglindo(new Date());
    var exp = data.exp || 0;
    var rem = exp % 100;
    document.getElementById('fnExpFill').style.width = rem + '%';
    document.getElementById('fnExpTxt').textContent = infoExp(exp);
  }

  // Event handler navigasi
  nav.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-fn]');
    if (!btn) return;
    var action = btn.getAttribute('data-fn');
    if (action === 'back') {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = '/index.html';
      }
    } else if (action === 'next') {
      window.history.forward();
    } else if (action === 'home') {
      window.location.href = '/index.html';
    } else if (action === 'strike') {
      renderStrikeModal();
      strikeBg.classList.add('show');
    } else if (action === 'profil') {
      window.location.href = '/profil/profil.html';
    } else if (action === 'telegram') {
      window.open('https://t.me/rifaa_id', '_blank');
    }
  });

  document.getElementById('fnOk').addEventListener('click', function() {
    strikeBg.classList.remove('show');
  });

  strikeBg.addEventListener('click', function(e) {
    if (e.target === strikeBg) {
      strikeBg.classList.remove('show');
    }
  });

  // Tambahkan padding bawah ke body supaya konten tidak tertutup floating nav
  if (!document.getElementById('fnStyleSpacer')) {
    var sp = document.createElement('style');
    sp.id = 'fnStyleSpacer';
    sp.innerHTML = 'body{padding-bottom:80px !important}';
    document.head.appendChild(sp);
  }
})();
