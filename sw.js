const CACHE = "bbc-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./js/exercises.js",
  "./js/plan.js",
  "./manifest.webmanifest",
  "./assets/exercises/basis.svg",
  "./assets/exercises/fahrstuhl.svg",
  "./assets/exercises/quick.svg",
  "./assets/exercises/bruecke.svg",
  "./assets/exercises/vierfuessler.svg",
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
