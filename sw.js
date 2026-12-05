const CACHE = 'falcon-ledger-classic-4:' + self.registration.scope;
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './chart.js', './SpaceMono-Regular.ttf', './SpaceMono-Bold.ttf'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('falcon-ledger-classic-') && k.endsWith(self.registration.scope) && k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('cloudinary') || e.request.url.includes('googleapis')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then((cached) => cached || fetch(e.request).then((res) => { if (res.ok && e.request.method === 'GET') { const c = res.clone(); caches.open(CACHE).then((cache) => cache.put(e.request, c)); } return res; }).catch(() => new Response('Offline', { status: 503 }))));
});
