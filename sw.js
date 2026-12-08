/* Offline cache for the Cocktail Bible.
 * Bump VERSION whenever specs or files change so phones pick up the update. */
const VERSION = "bible-v16";
const FILES = [
  "./", "index.html", "data.js", "menu.js", "pdf.js", "manifest.webmanifest",
  "icons/logo.png", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png",
  "fonts/CormorantGaramond-normal.woff2", "fonts/CormorantGaramond-italic.woff2", "fonts/Raleway-normal.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first (so spec updates show up right away), cache as fallback when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
  );
});
