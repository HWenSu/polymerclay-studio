const CACHE = 'clay-studio-9e689a42a850';
const FILES = ["./","assets/__vite-browser-external-C54wluwB.js","assets/gaps.worker-Bnz65_-f.js","assets/geometry.worker-DbJRv6BE.js","assets/index-COaVSrOU.css","assets/index-DBNr5P2_.js","assets/manifold-BjgfFrW-.wasm","assets/thin.worker-C-gDHLmb.js","clay-test-pack.zip","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('clay-studio-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./', { cacheName: CACHE }).then((hit) => hit || Response.error())));
    return;
  }
  event.respondWith(caches.match(request, { cacheName: CACHE, ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
