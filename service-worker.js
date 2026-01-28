const cacheName = "planning-alexy-v1";
const assets = [
  "./planning-alexy.html",
  "./manifest.json",
  "./unnamed.ico"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assets))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
