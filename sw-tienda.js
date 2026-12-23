// Tienda Buenos Sabores: la página se puede fijar en la pantalla de inicio y abre aunque no haya señal.
const C = 'bs-tienda-v4';
const SHELL = ['tienda.html', 'logo-bs-circulo.jpg', 'icon-192.png', 'manifest.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bs-tienda-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // catálogo, fotos y pedidos van directo a la nube
  // páginas y programas: siempre se pregunta si hay versión nueva
  const f = e.request.mode === 'navigate' || /\.(html|js|json)$/.test(u.pathname) ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request);
  e.respondWith(f.then(r => { if (!r.ok) return r; const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' })));
});
