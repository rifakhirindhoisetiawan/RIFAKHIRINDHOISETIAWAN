/* Service worker: cache aset statis supaya buka berikutnya cepat & bisa offline.
   HTML pakai jaringan dulu (biar update langsung kelihatan), aset lain cache dulu. */
/* Service worker: Cache aset statis untuk performa optimal & mode offline.
   HTML menggunakan strategi network-first untuk menjamin pembaruan instan. */
const CACHE = 'mylove-v197';

self.addEventListener('install', () => self.skipWaiting());

// Push dari server (tools/kirim-push.js): tampil walau aplikasi ditutup.
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  const judul = data.title || 'MyLove';
  const opsi = {
    body: data.body || '',
    icon: new URL('assets/images/logo/icon-192x192.png', self.registration.scope).href,
    // Badge = ikon monokrom putih (yang tampil di status bar Android).
    badge: new URL('assets/images/logo/badge.png', self.registration.scope).href,
    vibrate: [180, 80, 180],
    data: { url: data.url || './index.html' },
  };
  event.waitUntil(self.registration.showNotification(judul, opsi));
});

// Tap notifikasi -> buka/fokus halaman yang dituju.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  // Tombol "Buka" atau tap biasa -> buka halaman tujuan.
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) {
          c.navigate(url).catch(() => {});
          return c.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
  // Supabase / API / CDN lain: biarkan langsung, jangan di-cache.
  if (!sameOrigin && !isFont) return;

  const isHtml = req.mode === 'navigate' || (sameOrigin && /\.html?$/i.test(url.pathname));

  if (isHtml) {
    // HTML: network-first ketat — selalu tunggu versi terbaru dari server,
    // cache hanya dipakai kalau jaringan benar-benar gagal (offline).
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      try {
        // bypass cache HTTP browser (GitHub Pages max-age 10 menit) supaya
        // HTML selalu versi terbaru saat online.
        const res = await fetch(req, { cache: 'no-store' });
        if (res && res.ok) {
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch (e) {
        return cached || Response.error();
      }
    })());
    return;
  }

  // Aset statis (gambar, css, js, font): cache dulu, perbarui diam-diam.
  event.respondWith(
    caches.match(req).then((hit) => {
      const dariJaringan = fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || dariJaringan;
    })
  );
});
