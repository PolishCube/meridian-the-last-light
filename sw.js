const release = '5';
importScripts('./art.js?v=' + release);
const prefix = 'meridian-last-light-';
const version = prefix + release;
const shell = ['./', './index.html', './update.html', './manifest.webmanifest', './style.css', './game.js', './story.js',
  './film.js', './mission.js', './art.js', './audio.js', './icon-180.png', './icon-192.png', './icon-512.png', ...images,
  ...['ship','inspect','tool','door','retry','restored'].map(name => './audio/' + name + '.wav')];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(shell.map(path => {
      const url = new URL(path,self.registration.scope);
      if (/\.(js|css)$/.test(path)) url.searchParams.set('v',release);
      return new Request(url,{cache:'reload'});
    }));
    // Only replace the previous offline copy once the entire release is ready.
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const hit = await cache.match(request, {ignoreSearch:true});
    return hit || fetch(request);
  })());
});
