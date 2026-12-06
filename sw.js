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
  "./assets/audio/gong-change.mp3",
  "./assets/audio/gong-end.mp3",
  "./assets/audio/gong-start.mp3",
  "./assets/audio/naechster-satz.mp3",
  "./assets/audio/pause.mp3",
  "./assets/audio/seite.mp3",
  "./assets/audio/start-bereit.mp3",
  "./assets/audio/uebung-armRaise.mp3",
  "./assets/audio/uebung-armSlide.mp3",
  "./assets/audio/uebung-birdDog.mp3",
  "./assets/audio/uebung-breathFloor.mp3",
  "./assets/audio/uebung-breathSeat.mp3",
  "./assets/audio/uebung-breathStand.mp3",
  "./assets/audio/uebung-bridge.mp3",
  "./assets/audio/uebung-bridgeHold.mp3",
  "./assets/audio/uebung-bridgeSmall.mp3",
  "./assets/audio/uebung-carry.mp3",
  "./assets/audio/uebung-cat.mp3",
  "./assets/audio/uebung-catStand.mp3",
  "./assets/audio/uebung-heelSlide.mp3",
  "./assets/audio/uebung-heelTap.mp3",
  "./assets/audio/uebung-hinge.mp3",
  "./assets/audio/uebung-hingeWall.mp3",
  "./assets/audio/uebung-legSlide.mp3",
  "./assets/audio/uebung-lift.mp3",
  "./assets/audio/uebung-liftCarry.mp3",
  "./assets/audio/uebung-pulseSeat.mp3",
  "./assets/audio/uebung-pulseStand.mp3",
  "./assets/audio/uebung-releaseFloor.mp3",
  "./assets/audio/uebung-releaseSeat.mp3",
  "./assets/audio/uebung-releaseStand.mp3",
  "./assets/audio/uebung-rowBand.mp3",
  "./assets/audio/uebung-rowFree.mp3",
  "./assets/audio/uebung-shift.mp3",
  "./assets/audio/uebung-sideSupport.mp3",
  "./assets/audio/uebung-sitAssist.mp3",
  "./assets/audio/uebung-sitFree.mp3",
  "./assets/audio/uebung-sounds.mp3",
  "./assets/audio/uebung-splitSquat.mp3",
  "./assets/audio/uebung-squat.mp3",
  "./assets/audio/uebung-squatOptionalLoad.mp3",
  "./assets/audio/uebung-step.mp3",
  "./assets/audio/uebung-tilt.mp3",
  "./assets/audio/uebung-walk.mp3",
  "./assets/audio/uebung-wallSupport.mp3",
  "./assets/illustrations/arm-heben.webp",
  "./assets/illustrations/aufsteigen.webp",
  "./assets/illustrations/ausfallschritt-start.webp",
  "./assets/illustrations/band-rudern.webp",
  "./assets/illustrations/becken-kippen.webp",
  "./assets/illustrations/bird-dog.webp",
  "./assets/illustrations/bruecke.webp",
  "./assets/illustrations/ferse-schieben.webp",
  "./assets/illustrations/hand-schieben.webp",
  "./assets/illustrations/hocke.webp",
  "./assets/illustrations/hueftknick-frei.webp",
  "./assets/illustrations/hueftknick.webp",
  "./assets/illustrations/katze-stehen.webp",
  "./assets/illustrations/liegen.webp",
  "./assets/illustrations/seitstuetz.webp",
  "./assets/illustrations/sitz-laut.webp",
  "./assets/illustrations/sitz.webp",
  "./assets/illustrations/stehen.webp",
  "./assets/illustrations/stuhl-aufstehen.webp",
  "./assets/illustrations/tabletop-ferse.webp",
  "./assets/illustrations/tragen.webp",
  "./assets/illustrations/vierfuss-katze.webp",
  "./assets/illustrations/vierfuss.webp",
  "./assets/illustrations/wandstuetz.webp",
  "./assets/loops/bird-dog.mp4",
  "./assets/loops/bruecke.mp4",
  "./assets/loops/fersen-tip.mp4",
  "./assets/loops/katze-kuh.mp4",
  "./assets/loops/kniebeuge.mp4",
  "./assets/loops/seitstuetz.mp4",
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
