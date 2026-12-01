/* Taxi Radar: service worker (PWA).
   Zasada „najpierw sieć”: zawsze pobiera najnowszą wersję z hostingu (Netlify albo GitHub Pages), a kopię zapisuje w telefonie.
   Bez internetu pokazuje ostatnią zapisaną wersję aplikacji (trasy i mapa i tak wymagają internetu).
   Obsługuje tylko pliki z adresu aplikacji; zapytania do Google przechodzą bez zmian i nie są zapisywane. */
const CACHE = "taxi-radar-v1.13.2";
const FILES = ["./", "index.html", "osiedla.json", "osiedla-granice.json", "przejazdy.json", "strefy.geojson", "popyt.json", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/__/")) return; // /__/ = logowanie Google przez Firebase: nigdy z pamięci
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(m => m || caches.match("index.html")))
  );
});
