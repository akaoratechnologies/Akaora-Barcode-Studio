const CACHE_NAME = 'akaora-barcode-studio-v-template-thumbnails-visible';
const APP_FILES = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './qrcode-local.js',
  './manifest.webmanifest',
  './assets/akaora-barcode-studio-logo.png',
  './assets/icon-32.png',
  './assets/icon-64.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './sample-products.csv'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});
