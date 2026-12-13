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
    '#floatingNav button{width:32px;height:32px;padding:0;border:none;border-radius:50%;background:transparent;',
    'color:#1a1917;font-size:16px;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '#floatingNav button:active{background:rgba(26,25,23,.08)}',
    '#floatingNav .fn-home{background:#fff;color:#1a1917;border:1px solid var(--mori-line)}',
    '#floatingNav .fn-strike{position:relative;font-size:16px}',
    '#floatingNav .fn-strike .fn-count{position:absolute;right:-2px;top:-2px;min-width:13px;height:13px;padding:0 3px;',
    'border-radius:999px;background:#b91c1c;color:#fff;font-size:8px;font-weight:800;line-height:13px;text-align:center}',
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
    '<button type="button" class="fn-home" data-fn="home" title="Home" aria-label="Home">&#8962;</button>' +
    '<button type="button" class="fn-strike" data-fn="strike" title="Strike harian" aria-label="Strike harian">&#128293;<span class="fn-count">1</span></button>';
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
    else if (a === 'strike') { tampilToast('Strike harian ke-' + data.jumlah); }
  });
})();
