const CACHE_NAME = 'temple-admin-cache-v1';
const urlsToCache = [
  './index.html',
  './styles.css'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        // Do not fail install if these fail to cache
        return cache.addAll(urlsToCache).catch(err => console.log('Cache error', err));
      })
  );
});

self.addEventListener('fetch', event => {
  // We only intercept GET requests, and fallback to network first for an admin dashboard
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
