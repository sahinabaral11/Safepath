// SafePath service worker: lets the app open with no internet.
// Bump VERSION whenever you change any file, so phones pick up the update.
const VERSION = "safepath-v1";
const SHELL = [
  "./tracker.html", "./dashboard.html", "./manifest.json",
  "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"
];
const LIBS = [
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js",
  "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js",
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // The app and its libraries are required; if any fails, installation retries on the next visit.
    await cache.addAll(SHELL.map(url => new Request(url, { cache: "reload" })));
    await cache.addAll(LIBS.slice(0, 4));
    await cache.add(LIBS[4]).catch(() => {}); // the web font is optional
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith("safepath-") && n !== VERSION).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function networkFirst(request) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request).then(response => {
    if (response.ok) cache.put(request.url.split("?")[0], response.clone());
    return response;
  });
  if (!cached) return network;
  // Weak signal: don't leave the user staring at a blank screen.
  const timeout = new Promise(resolve => setTimeout(() => resolve(cached), 3500));
  return Promise.race([network.then(r => r.ok ? r : cached), timeout]).catch(() => cached);
}

async function cacheFirst(request) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(request, { ignoreVary: true });
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith(new URL("./", self.location).pathname)) event.respondWith(networkFirst(request));
  } else if (LIBS.includes(url.href) || url.hostname === "fonts.gstatic.com") {
    event.respondWith(cacheFirst(request));
  }
  // Map tiles and Firebase traffic are deliberately left alone
  // (OpenStreetMap does not allow offline tile caching).
});
