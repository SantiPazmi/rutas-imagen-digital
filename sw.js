/* Rutas de Imagen Digital: guarda todas las páginas para usarlas sin conexión.
   Si cambias el contenido, sube el número de VERSION para que los teléfonos descarguen lo nuevo. */
const VERSION = 'rutas-id-v19';
const ARCHIVOS = [
  "./",
  "./index.html",
  "./entregas.html",
  "./evaluacion.html",
  "./assets/logo-ute.png",
  "./assets/reporte-ute.css",
  "./ruta-01.html",
  "./ruta-02.html",
  "./ruta-03.html",
  "./ruta-04.html",
  "./ruta-05.html",
  "./ruta-06.html",
  "./ruta-07.html",
  "./ruta-08.html",
  "./ruta-09.html",
  "./ruta-10.html",
  "./ruta-11.html",
  "./ruta-12.html",
  "./ruta-13.html",
  "./ruta-14.html",
  "./ruta-15.html",
  "./ruta-16.html",
  "./ruta-17.html",
  "./ruta-18.html",
  "./ruta-19.html",
  "./ruta-20.html",
  "./ruta-21.html",
  "./ruta-22.html",
  "./ruta-23.html",
  "./ruta-24.html",
  "./ruta-25.html",
  "./ruta-26.html",
  "./ruta-27.html",
  "./ruta-28.html",
  "./ruta-29.html",
  "./ruta-30.html",
  "./ruta-31.html",
  "./ruta-32.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512-maskable.png",
  "./icons/icon-512.png",
  "./icons/icon.svg"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Páginas: primero la red (para ver cambios); sin conexión, la copia guardada.
    if (req.mode === 'navigate') {
      e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); return r; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
      return;
    }
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  // Tipografía de Google Fonts: se guarda la primera vez que se descarga.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(VERSION).then(c => c.match(req).then(r => r || fetch(req).then(n => { c.put(req, n.clone()); return n; }))));
  }
});
