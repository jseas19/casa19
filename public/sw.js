const CACHE_NAME = 'casa19-paseos-v1';
const CORE_ASSETS = [
  '/',
  '/paseos',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/paseos/2027/casa-perro-loco/casa-exterior.jpeg',
  '/paseos/2027/casa-perro-loco/check-in-check-out.jpeg',
  '/paseos/2027/casa-perro-loco/direccion.jpeg',
  '/paseos/2027/casa-perro-loco/lugares-anfitriones.jpeg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(res => res || caches.match('/')))
  );
});
