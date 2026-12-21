// Kirim notifikasi push ke SEMUA HP yang sudah install & mengaktifkan push.
// Jalankan di laptop:
//   npm install                (sekali, untuk web-push)
//   node tools/kirim-push.js "Judul" "Isi pesan" [url-tujuan]
//
// Butuh .env berisi VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY (jangan di-commit),
// dan tabel push_subscriptions (notif/setup-push.sql).
const fs = require('fs');
const path = require('path');
const webpush = require('web-push');

const root = path.join(__dirname, '..');
const env = {};
for (const baris of fs.readFileSync(path.join(root, '.env'), 'utf8').split(/\r?\n/)) {
  const m = baris.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m) env[m[1]] = m[2].trim();
}

const cfg = fs.readFileSync(path.join(root, 'src', 'js', 'supabase-config.js'), 'utf8');
const SB_URL = (cfg.match(/SUPABASE_URL\s*=\s*"([^"]+)"/) || [])[1];
const SB_KEY = (cfg.match(/SUPABASE_KEY\s*=\s*"([^"]+)"/) || [])[1];

const [judul, isi, tujuan] = process.argv.slice(2);
if (!judul) {
  console.log('Pakai: node tools/kirim-push.js "Judul" "Isi" [url]');
  process.exit(1);
}
if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY) {
  console.log('VAPID key belum ada di .env');
  process.exit(1);
}

webpush.setVapidDetails(env.VAPID_SUBJECT || 'mailto:admin@mylove.local', env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);

const H = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY };
const payload = JSON.stringify({ title: judul, body: isi || '', url: tujuan || './index.html' });

(async () => {
  const r = await fetch(SB_URL + '/rest/v1/push_subscriptions?select=*', { headers: H });
  if (!r.ok) {
    console.log('Gagal baca langganan (HTTP ' + r.status + '). Jalankan notif/setup-push.sql dulu?');
    return;
  }
  const subs = await r.json();
  if (!subs.length) {
    console.log('Belum ada HP yang berlangganan push.');
    return;
  }
  let ok = 0;
  let mati = 0;
  for (const s of subs) {
    const langganan = { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } };
    try {
      // urgency high + TTL: HP tidak menunda notifikasi (kecuali Doze/baterai).
      await webpush.sendNotification(langganan, payload, { TTL: 86400, urgency: 'high' });
      ok++;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) {
        // Langganan sudah tidak berlaku (app dihapus / izin dicabut).
        mati++;
        await fetch(SB_URL + '/rest/v1/push_subscriptions?endpoint=eq.' + encodeURIComponent(s.endpoint), { method: 'DELETE', headers: H });
      } else {
        console.log('Gagal ke satu HP:', e.statusCode || e.message);
      }
    }
  }
  console.log('Terkirim ke ' + ok + ' HP' + (mati ? ', ' + mati + ' langganan mati dibersihkan' : '') + '.');
})();
