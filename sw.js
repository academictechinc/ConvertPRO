const CACHE_NAME='convert-pro-v1.0.1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('tape-scale-')||n.startsWith('convert-pro-'))&&n!==CACHE_NAME).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(caches.open(CACHE_NAME).then(c=>c.match(e.request)).then(r=>r||fetch(e.request))));
