const C='kws-v1',F=['./','index.html','engine.js','game.js','manifest.json','icon-192.png','icon-512.png','assets/images/logo.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
