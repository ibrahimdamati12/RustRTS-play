// Keeps the game on the device: it starts faster the second time, and also without the internet.
// Every build has its own folder (b/...), so new and old files never mix.
const NAME = 'rustrts-0c86b4590e', BUILD = '/b/0c86b4590e/';
const FILES = ['./', 'manifest.json', 'icon.png', 'icon-192.png', 'icon-512.png', 'cover.jpg', 'Cantarell-Regular.ttf', ...['rustrts.js', 'rustrts_bg.wasm', 'helper.js', 'voices.bin'].map(f => './b/0c86b4590e/' + f)];

oninstall = e => { skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES))); };
onactivate = e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(n => n.startsWith('rustrts-') && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim()));
onfetch = e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const fixed = new URL(e.request.url).pathname.includes(BUILD);
  const kept = () => caches.match(e.request, { ignoreSearch: true });
  // Files of a build never change. The page itself: the newest one, or what is kept when there is no internet.
  e.respondWith(fixed ? kept().then(a => a || fetch(e.request)) : fetch(e.request).catch(() => kept().then(a => a || Response.error())));
};
