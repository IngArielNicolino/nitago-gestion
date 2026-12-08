// Guarda la app para que abra rápido y sin señal. Los datos los maneja Firebase (también sin señal).
const CACHE = 'nitago-v4';
const ARCHIVOS = ['./', './index.html', './app.js', './estilos.css', './manifest.json', './icono.svg', './icono-192.png', './icono-512.png', './apple-touch-icon.png', './rubros.html', './asistencia.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // primero la red (para tener siempre la última versión), si no hay señal, lo guardado
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});
