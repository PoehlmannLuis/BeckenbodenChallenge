const CACHE = "bbc-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./js/challenge.js",
  "./manifest.webmanifest",
  "./assets/exercises/liegen.svg",
  "./assets/exercises/sitz.svg",
  "./assets/exercises/vierfuss.svg",
  "./assets/exercises/stehen.svg",
  "./assets/exercises/hocke.svg",
  "./assets/exercises/seitstuetz.svg",
  "./assets/exercises/bauchlage.svg",
  "./assets/exercises/tabletop.svg",
  "./assets/exercises/bruecke.svg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
