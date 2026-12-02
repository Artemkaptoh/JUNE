const CACHE='june-v1.1-refresh-cache';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/icon.svg','./assets/pushup.jpg','./assets/row.jpg','./assets/bridge.jpg','./assets/raise.jpg','./assets/plank.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
