const CACHE = 'qr-trigger-v1';

const SKIP = ['/socket.io', '/go/', '/ping'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(['/', '/index.html']))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const path = new URL(event.request.url).pathname;

  if (SKIP.some(p => path.startsWith(p))) return;

  if (/\.(jpe?g|png|gif|webp|mp4|svg)$/i.test(path)) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          caches.open(CACHE).then(c => c.put(event.request, response.clone()));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        caches.open(CACHE).then(c => c.put(event.request, response.clone()));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
