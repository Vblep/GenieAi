self.addEventListener('install', (e) => {
  console.log('GenieAi Service Worker Installed');
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
