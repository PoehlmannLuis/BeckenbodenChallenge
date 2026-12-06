const CACHE = "bbc-dev";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./js/audio.js",
  "./js/challenge.js",
  "./manifest.webmanifest",
  "./assets/exercises/ausfallschritt-start.svg",
  "./assets/exercises/ausfallschritt.svg",
  "./assets/exercises/bauchlage.svg",
  "./assets/exercises/becken-kippen.svg",
  "./assets/exercises/bird-dog.svg",
  "./assets/exercises/bruecke-gleiten.svg",
  "./assets/exercises/bruecke.svg",
  "./assets/exercises/happy-baby.svg",
  "./assets/exercises/heben.svg",
  "./assets/exercises/hocke.svg",
  "./assets/exercises/katze-stehen.svg",
  "./assets/exercises/knie-heben.svg",
  "./assets/exercises/kuh-stehen.svg",
  "./assets/exercises/liegen.svg",
  "./assets/exercises/schwimmer.svg",
  "./assets/exercises/seitstuetz-bein.svg",
  "./assets/exercises/seitstuetz-tief.svg",
  "./assets/exercises/seitstuetz.svg",
  "./assets/exercises/sitz.svg",
  "./assets/exercises/stehen.svg",
  "./assets/exercises/stufenlage.svg",
  "./assets/exercises/tabletop-ball.svg",
  "./assets/exercises/tabletop-ferse.svg",
  "./assets/exercises/tabletop-strecken.svg",
  "./assets/exercises/tabletop.svg",
  "./assets/exercises/tragen.svg",
  "./assets/exercises/vierfuss-diagonal.svg",
  "./assets/exercises/vierfuss-katze.svg",
  "./assets/exercises/vierfuss-kuh.svg",
  "./assets/exercises/vierfuss.svg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((asset) => new Request(asset, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("bbc-") && k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
