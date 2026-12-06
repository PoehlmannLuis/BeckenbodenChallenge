const CACHE = "bbc-dev";
const ASSETS = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./js/audio.js",
  "./js/challenge.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/audio/ausatmen.mp3",
  "./assets/audio/ausfallschritte.mp3",
  "./assets/audio/bruecke.mp3",
  "./assets/audio/laut-fff.mp3",
  "./assets/audio/laut-ssss.mp3",
  "./assets/audio/laut-schhh.mp3",
  "./assets/audio/einatmen.mp3",
  "./assets/audio/gong-start.mp3",
  "./assets/audio/gong-change.mp3",
  "./assets/audio/gong-end.mp3",
  "./assets/audio/kniebeuge.mp3",
  "./assets/audio/satz-2.mp3",
  "./assets/audio/satz-3.mp3",
  "./assets/audio/seite.mp3",
  "./assets/audio/sitz.mp3",
  "./assets/audio/tag-1.mp3",
  "./assets/audio/tag-10.mp3",
  "./assets/audio/tag-11.mp3",
  "./assets/audio/tag-12.mp3",
  "./assets/audio/tag-13.mp3",
  "./assets/audio/tag-14.mp3",
  "./assets/audio/tag-15.mp3",
  "./assets/audio/tag-16.mp3",
  "./assets/audio/tag-17.mp3",
  "./assets/audio/tag-18.mp3",
  "./assets/audio/tag-19.mp3",
  "./assets/audio/tag-2.mp3",
  "./assets/audio/tag-20.mp3",
  "./assets/audio/tag-21.mp3",
  "./assets/audio/tag-22.mp3",
  "./assets/audio/tag-23.mp3",
  "./assets/audio/tag-24.mp3",
  "./assets/audio/tag-25.mp3",
  "./assets/audio/tag-26.mp3",
  "./assets/audio/tag-27.mp3",
  "./assets/audio/tag-28.mp3",
  "./assets/audio/tag-29.mp3",
  "./assets/audio/tag-3.mp3",
  "./assets/audio/tag-30.mp3",
  "./assets/audio/tag-4.mp3",
  "./assets/audio/tag-5.mp3",
  "./assets/audio/tag-6.mp3",
  "./assets/audio/tag-7.mp3",
  "./assets/audio/tag-8.mp3",
  "./assets/audio/tag-9.mp3",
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
  "./assets/exercises/sitz-laut.svg",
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

self.addEventListener("install", (event) => {
  const requests = ASSETS.map((asset) => new Request(asset, { cache: "reload" }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith("bbc-") && key !== CACHE).map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

async function cachedResponse(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (!cached) return fetch(request);
  const range = request.headers.get("Range");
  if (!range) return cached;

  // Audio elements seek using byte ranges, including during offline playback.
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return fetch(request);
  const blob = await cached.blob();
  const start = match[1] ? Number(match[1]) : Math.max(0, blob.size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(blob.size - 1, Number(match[2])) : blob.size - 1;
  if (start > end || start >= blob.size) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${blob.size}` } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Type": blob.type,
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${blob.size}`,
    },
  });
}

self.addEventListener("fetch", (event) => {
  if (event.request.method === "GET" && new URL(event.request.url).origin === self.location.origin) {
    event.respondWith(cachedResponse(event.request));
  }
});
