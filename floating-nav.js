/* floating-nav.js — nav bawah melayang ala Instagram (tidak nempel ke bawah).
   Dipasang di semua halaman modul lewat <script defer src=".../floating-nav.js">. */
(function () {
  var script = document.currentScript;
  if (!script || document.getElementById('floatingNav')) return;

  var homeUrl = new URL('index.html', script.src).href;

  var css = document.createElement('style');
  css.textContent = [
    '#floatingNav{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;',
    'display:flex;align-items:center;gap:4px;padding:5px;background:rgba(247,243,233,.94);',
    'border:1.5px solid rgba(26,25,23,.3);border-radius:16px;box-shadow:0 6px 20px rgba(26,25,23,.16);',
    'backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}',
    '#floatingNav button{width:32px;height:32px;padding:0;border:1px solid transparent;border-radius:8px;background:transparent;',
    'color:#1a1917;font-size:16px;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '#floatingNav button:active{background:rgba(26,25,23,.08)}',
    '#floatingNav .fn-home{background:transparent;color:#1a1917;border-color:transparent}',
    '#floatingNav .fn-home svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-strike{position:relative;font-size:16px}',
    '#floatingNav .fn-strike svg{width:18px;height:18px;display:block}',
    '#floatingNav .fn-strike .fn-count{display:none;position:absolute;right:-5px;top:-5px;min-width:15px;height:15px;padding:0 3px;',
    'border-radius:999px;background:#b91c1c;color:#fff;font-size:9px;font-weight:800;line-height:1;',
    'display:flex;align-items:center;justify-content:center;border:1.5px solid rgba(247,243,233,.95)}',
    '#fnToast{position:fixed;left:50%;bottom:78px;transform:translateX(-50%) translateY(8px);z-index:10000;',
    'background:#1a1917;color:#fffbf2;padding:8px 14px;border-radius:8px;font:700 10px/1.4 Inter,Segoe UI,sans-serif;',
    'letter-spacing:.6px;text-transform:uppercase;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;white-space:nowrap}',
    '#fnToast.show{opacity:1;transform:translateX(-50%) translateY(0)}'
  ].join('');
  document.head.appendChild(css);

  var nav = document.createElement('nav');
  nav.id = 'floatingNav';
  nav.setAttribute('aria-label', 'Navigasi bawah');
  nav.innerHTML =
    '<button type="button" data-fn="back" title="Kembali" aria-label="Kembali">&#8249;</button>' +
    '<button type="button" data-fn="next" title="Berikutnya" aria-label="Berikutnya">&#8250;</button>' +
    '<button type="button" class="fn-home" data-fn="home" title="Home" aria-label="Home">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5.5 9.5V20h13V9.5"/></svg></button>' +
    '<button type="button" class="fn-strike" data-fn="strike" title="Strike harian" aria-label="Strike harian">' +
    '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4.4 0 7-3 7-7 0-3-1.8-5.2-3.5-7-.3 2-1.3 3-2.3 3.4C13.8 8.7 12.7 6 11 3.5 10.7 7 9 8.5 7.7 10.2 6.2 12 5 13.8 5 16c0 3.8 2.6 6 7 6z" fill="#fb923c" stroke="#ea580c" stroke-width="1.4"/><path d="M12 22c2.2 0 3.5-1.5 3.5-3.5 0-1.6-1.1-2.8-2.3-3.8-.2 1.2-1 1.8-1.8 2.1-.4-1.2-1.2-2.4-2.2-3.4-.2 1.8-1 2.8-1.7 3.7-.6.8-1 1.7-1 2.7 0 2.1 1.3 3.2 4.5 3.2z" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/></svg>' +
    '<span class="fn-count">1</span></button>';
  document.body.appendChild(nav);

  var toast = document.createElement('div');
  toast.id = 'fnToast';
  document.body.appendChild(toast);
  var toastTimer;
  function tampilToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1600);
  }

  // Strike harian: sekali per hari, count naik.
  var today = new Date().toISOString().slice(0, 10);
  var data;
  try { data = JSON.parse(localStorage.getItem('strike_harian') || 'null'); } catch (e) { data = null; }
  if (!data || data.tanggal !== today) data = { tanggal: today, jumlah: 1 };
  else data.jumlah += 1;
  try { localStorage.setItem('strike_harian', JSON.stringify(data)); } catch (e) {}
  nav.querySelector('.fn-count').textContent = data.jumlah;

  nav.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-fn]');
    if (!b) return;
    var a = b.dataset.fn;
    if (a === 'back') { if (history.length > 1) history.back(); else location.href = homeUrl; }
    else if (a === 'next') { history.forward(); }
    else if (a === 'home') { location.href = homeUrl; }
    else if (a === 'strike') { tampilToast('🔥 Strike harian ke-' + data.jumlah); }
  });
})();
