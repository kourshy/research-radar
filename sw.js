// Research Radar — service worker of the installable app.
// Caches the static shell (network first, cache as offline fallback). Data requests to the backend are
// never intercepted: they always go to the network (they carry a session token and must be fresh).
// Several apps of the owner live on the same host (GitHub Pages shares one origin across repositories),
// so this worker touches only its own cache names and only pages under its own scope.
const CACHE_PREFIX = 'rr-shell-';
const CACHE = 'rr-shell-1.3.0-f372d5ff';
const SHELL = ['./', './index.html', './app.js', './styles.css', './config.js', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png',
  './icons/favicon-16.png', './icons/favicon-32.png', './icons/favicon-48.png',
  './icons/favicon-dark-16.png', './icons/favicon-dark-32.png', './icons/favicon-dark-48.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(SHELL.map((url) => c.add(url).catch(() => null)))) // one missing file never blocks installation
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  // Remove only older caches OF THIS APP. Caches of other apps on the same origin are never deleted.
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google sign-in, publisher links, … never pass through here
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html'))));
});
