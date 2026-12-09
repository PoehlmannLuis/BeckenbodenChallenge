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
  "./assets/audio/jetzt.mp3",
  "./assets/audio/pause.mp3",
  "./assets/audio/seite.mp3",
  "./assets/audio/atem-3.mp3",
  "./assets/audio/dauer-10.mp3",
  "./assets/audio/dauer-12.mp3",
  "./assets/audio/dauer-120.mp3",
  "./assets/audio/dauer-15.mp3",
  "./assets/audio/dauer-25.mp3",
  "./assets/audio/dauer-255.mp3",
  "./assets/audio/dauer-300.mp3",
  "./assets/audio/dauer-330.mp3",
  "./assets/audio/dauer-360.mp3",
  "./assets/audio/dauer-390.mp3",
  "./assets/audio/dauer-45.mp3",
  "./assets/audio/dauer-60.mp3",
  "./assets/audio/dauer-75.mp3",
  "./assets/audio/dauer-90.mp3",
  "./assets/audio/satz-armRaise.mp3",
  "./assets/audio/satz-armSlide.mp3",
  "./assets/audio/satz-birdDog.mp3",
  "./assets/audio/satz-breathFloor.mp3",
  "./assets/audio/satz-breathSeat.mp3",
  "./assets/audio/satz-breathStand.mp3",
  "./assets/audio/satz-bridge.mp3",
  "./assets/audio/satz-bridgeHold.mp3",
  "./assets/audio/satz-bridgeSmall.mp3",
  "./assets/audio/satz-carry.mp3",
  "./assets/audio/satz-cat.mp3",
  "./assets/audio/satz-catStand.mp3",
  "./assets/audio/satz-heelSlide.mp3",
  "./assets/audio/satz-heelTap.mp3",
  "./assets/audio/satz-hinge.mp3",
  "./assets/audio/satz-hingeWall.mp3",
  "./assets/audio/satz-legSlide.mp3",
  "./assets/audio/satz-lift.mp3",
  "./assets/audio/satz-liftCarry.mp3",
  "./assets/audio/satz-pulseSeat.mp3",
  "./assets/audio/satz-pulseStand.mp3",
  "./assets/audio/satz-releaseFloor.mp3",
  "./assets/audio/satz-releaseSeat.mp3",
  "./assets/audio/satz-releaseStand.mp3",
  "./assets/audio/satz-rowBand.mp3",
  "./assets/audio/satz-rowFree.mp3",
  "./assets/audio/satz-shift.mp3",
  "./assets/audio/satz-sideSupport.mp3",
  "./assets/audio/satz-sitAssist.mp3",
  "./assets/audio/satz-sitFree.mp3",
  "./assets/audio/satz-sounds.mp3",
  "./assets/audio/satz-splitSquat.mp3",
  "./assets/audio/satz-squat.mp3",
  "./assets/audio/satz-squatOptionalLoad.mp3",
  "./assets/audio/satz-step.mp3",
  "./assets/audio/satz-tilt.mp3",
  "./assets/audio/satz-walk.mp3",
  "./assets/audio/satz-wallSupport.mp3",
  "./assets/audio/wdh-10.mp3",
  "./assets/audio/wdh-5.mp3",
  "./assets/audio/wdh-6.mp3",
  "./assets/audio/wdh-7.mp3",
  "./assets/audio/wdh-8.mp3",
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
