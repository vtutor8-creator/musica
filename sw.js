// Guarda la app para que abra sin internet. Sube el número de versión al cambiar archivos.
const PREFIX = 'mi-musica-gym-';
const CACHE = PREFIX + 'v7';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/favicon-32.png', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;800&display=swap';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    await c.add(FONT_CSS).catch(() => {});
  }).then(() => self.skipWaiting()));
});
// Solo borra cachés de esta app: en GitHub Pages otros proyectos comparten el mismo dominio.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    try {
      const r = await fetch(e.request);
      if (r.ok && (r.type === 'basic' || /fonts\.(googleapis|gstatic)\.com/.test(e.request.url)))
        e.waitUntil(c.put(e.request, r.clone()));
      return r;
    } catch (err) {
      if (e.request.mode === 'navigate') return c.match('index.html');
      throw err;
    }
  }));
});
