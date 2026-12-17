/* Service Worker de PRL Pocket.
   IMPORTANTE: cada vez que cambies cualquier archivo, sube el número de VERSION
   (por ejemplo 1.0.0 -> 1.0.1). Así el móvil descarga el contenido nuevo. */
const VERSION = '1.6.0';
const CACHE = 'prl-pocket-' + VERSION;

const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/md.js',
  './js/db.js',
  './js/obs.js',
  './js/docx.js',
  './js/semana.js',
  './js/inv.js',
  './js/app.js',
  './data/config.js',
  './data/eolico.js',
  './data/emergencias.js',
  './data/simulacros.js',
  './data/gwo.js',
  './data/industrial.js',
  './data/cae.js',
  './data/checklists.js',
  './data/glosario.js',
  './data/fct.js',
  './data/sinonimos.js',
  './data/observaciones.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  // cache: 'reload' obliga a descargar cada archivo del servidor y no de la caché HTTP del navegador.
  // Sin esto, una versión nueva podía guardarse con archivos de la versión anterior.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('prl-pocket-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

// Primero la caché; si no está, la red (solo del propio sitio).
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()));
    })
  );
});
