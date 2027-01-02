// Keeps a copy of Kairos on the device, so it opens without a signal. The app is one file, so the newest one is always used when it
// arrives in time, and the kept copy when it doesn't. Research and models are fetched by the page, which keeps its own copies.
const CACHE = 'kairos-1';
const FILES = ['./', 'manifest.webmanifest', 'icons/192.png', 'icons/apple.png'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  // Other apps on the same address keep their own copies, so only touch this one's.
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith('kairos-') && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  if (event.request.mode === 'navigate') {
    const fresh = fetch('./', { cache: 'no-cache' }).then(async (reply) => {
      if (reply.ok) await (await caches.open(CACHE)).put('./', reply.clone()).catch(() => {});
      return reply;
    });
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith((async () => {
      const kept = await (await caches.open(CACHE)).match('./');
      if (!kept) return fresh;
      const late = new Promise((done) => setTimeout(done, 3000));
      const reply = await Promise.race([fresh.catch(() => null), late]);
      return reply?.ok ? reply : kept;
    })());
  } else if (!url.pathname.endsWith('.json')) {
    event.respondWith(caches.open(CACHE).then((cache) => cache.match(event.request)).then((kept) => kept ?? fetch(event.request)));
  }
});
