const CACHE_NAME = 'dialer-pwa-v17';

const ASSETS_TO_CACHE = [
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './assets/keypad/key-1.png',
  './assets/keypad/key-2.png',
  './assets/keypad/key-3.png',
  './assets/keypad/key-4.png',
  './assets/keypad/key-5.png',
  './assets/keypad/key-6.png',
  './assets/keypad/key-7.png',
  './assets/keypad/key-8.png',
  './assets/keypad/key-9.png',
  './assets/keypad/key-star.png',
  './assets/keypad/key-0.png',
  './assets/keypad/key-hash.png',
  './assets/keypad/call.png',
  './assets/keypad/light/key-1.png',
  './assets/keypad/light/key-2.png',
  './assets/keypad/light/key-3.png',
  './assets/keypad/light/key-4.png',
  './assets/keypad/light/key-5.png',
  './assets/keypad/light/key-6.png',
  './assets/keypad/light/key-7.png',
  './assets/keypad/light/key-8.png',
  './assets/keypad/light/key-9.png',
  './assets/keypad/light/key-star.png',
  './assets/keypad/light/key-0.png',
  './assets/keypad/light/key-hash.png',
  './assets/keypad/light/call.png',
  './assets/calls/avatar-placeholder.png',
  './assets/calls/call-action.png',
  './assets/calls/filter-button.png',
  './assets/calls/dismiss-button.png',
  './assets/calls/light/avatar-placeholder.png',
  './assets/calls/light/call-action.png',
  './assets/calls/light/filter-button.png',
  './assets/calls/light/dismiss-button.png',
  './assets/calls/light/nav-calls.png',
  './assets/calls/light/nav-contacts.png',
  './assets/calls/light/nav-keypad.png',
  './assets/calls/light/search.png',
  './assets/calls/light/edit-button.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  if (new URL(event.request.url).pathname.endsWith('/seriais.txt')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return networkResponse;
      });
    })
  );
});
