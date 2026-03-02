const CACHE_NAME = "binary-calculator-cache-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",          // Updated from my_calculator.html to index.html
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./style.css",           // Add CSS or any other file that needs to be cached
  "./app.js"               // Add JavaScript or other files needed for your app
];

// Install event
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

// Activate event
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

// Fetch event
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
      .catch(() => caches.match("./index.html"))  // Update to index.html for offline fallback
  );
});