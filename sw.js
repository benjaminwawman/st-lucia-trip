/* Offline support for the St Lucia Trip app.
   Bump CACHE_VERSION after any change so installed phones pick it up. */
const CACHE_VERSION = 'stlucia-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/jost-latin-wght-normal.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './img/piton.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve from the cache straight away (works with no signal), and refresh the
// cached copy in the background whenever the phone is online.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // external links go to the network as normal

  const isPage = req.mode === 'navigate';
  event.respondWith(
    caches.open(CACHE_VERSION).then(async (cache) => {
      const cached = isPage
        ? (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./index.html'))
        : await cache.match(req);
      const network = fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) cache.put(isPage ? './index.html' : req, res.clone());
          return res;
        })
        .catch(() => undefined);
      if (cached) {
        event.waitUntil(network);
        return cached;
      }
      const res = await network;
      return res || new Response('Offline and not saved yet. Open the app once with signal.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    })
  );
});
