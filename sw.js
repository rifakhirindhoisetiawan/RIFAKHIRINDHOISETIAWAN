/* Service worker: cache aset statis supaya buka berikutnya cepat & bisa offline.
   HTML pakai jaringan dulu (biar update langsung kelihatan), aset lain cache dulu. */
const CACHE = 'mylove-v1';

self.addEventListener('install', () => self.skipWaiting());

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
    // HTML: jaringan dulu, cache sebagai cadangan saat offline.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req))
    );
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
