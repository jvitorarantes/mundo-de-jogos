const CACHE = 'mundo-6ddf617b';
const FILES = ["./","assets/index-5Z3bT6gN.css","assets/index-DyGTNxSd.js","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
// A versão nova assume logo; a página só recarrega na próxima abertura, sem interromper a brincadeira.
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then(r => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
