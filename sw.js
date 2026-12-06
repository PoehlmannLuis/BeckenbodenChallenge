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
  "./assets/loops/ausfallschritt.mp4",
  "./assets/loops/ball-druck.mp4",
  "./assets/loops/bird-dog.mp4",
  "./assets/loops/bruecke.mp4",
  "./assets/loops/diagonalimpuls.mp4",
  "./assets/loops/fersen-gleiten.mp4",
  "./assets/loops/fersen-tip.mp4",
  "./assets/loops/heben.mp4",
  "./assets/loops/kaefer-streckung.mp4",
  "./assets/loops/katze-kuh.mp4",
  "./assets/loops/knie-heben.mp4",
  "./assets/loops/kniebeuge.mp4",
  "./assets/loops/schwimmer.mp4",
  "./assets/loops/seitstuetz.mp4",
  "./assets/loops/seitstuetz-bein.mp4",
  "./assets/illustrations/ausfallschritt-start.webp",
  "./assets/illustrations/ausfallschritt.webp",
  "./assets/illustrations/bauchlage.webp",
  "./assets/illustrations/becken-kippen.webp",
  "./assets/illustrations/bird-dog.webp",
  "./assets/illustrations/bruecke-gleiten.webp",
  "./assets/illustrations/bruecke.webp",
  "./assets/illustrations/happy-baby.webp",
  "./assets/illustrations/heben.webp",
  "./assets/illustrations/hocke.webp",
  "./assets/illustrations/katze-stehen.webp",
  "./assets/illustrations/knie-heben.webp",
  "./assets/illustrations/kuh-stehen.webp",
  "./assets/illustrations/liegen.webp",
  "./assets/illustrations/schwimmer.webp",
  "./assets/illustrations/seitstuetz-bein.webp",
  "./assets/illustrations/seitstuetz-tief.webp",
  "./assets/illustrations/seitstuetz.webp",
  "./assets/illustrations/sitz.webp",
  "./assets/illustrations/sitz-laut.webp",
  "./assets/illustrations/sitz-vorn.webp",
  "./assets/illustrations/stehen.webp",
  "./assets/illustrations/stufenlage.webp",
  "./assets/illustrations/tabletop-ball.webp",
  "./assets/illustrations/tabletop-ferse.webp",
  "./assets/illustrations/tabletop-strecken.webp",
  "./assets/illustrations/tabletop.webp",
  "./assets/illustrations/tragen.webp",
  "./assets/illustrations/vierfuss-diagonal.webp",
  "./assets/illustrations/vierfuss-katze.webp",
  "./assets/illustrations/vierfuss-kuh.webp",
  "./assets/illustrations/vierfuss.webp",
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
