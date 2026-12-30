/* Keeps a copy of the app on the TV, so it still opens without internet.
   It always tries the internet first, so your newest upload shows up after a refresh. */
const CACHE = 'lean-for-kids';
const FILES = ['./', 'index.html', 'scores.html', 'phaser.min.js', 'config.js', 'text.js', 'art.js', 'images/list.js', 'common.js', 'game1-5s.js', 'game2-ship.js', 'game3-mistake.js', 'game4-waste.js', 'screens.js', 'main.js',
  'fonts/lilita-one-latin-400-normal.woff2', 'fonts/lexend-latin-500-normal.woff2', 'fonts/lexend-latin-700-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;   // never cache Supabase
  e.respondWith(caches.open(CACHE).then(c => {
    const saved = () => c.match(e.request, { ignoreSearch: true });
    const online = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    // Weak Wi-Fi: after 20 seconds, use the saved copy
    const slow = new Promise(r => setTimeout(r, 20000)).then(saved).then(r => r || online);
    return Promise.race([online, slow]).catch(() => saved());
  }));
});
