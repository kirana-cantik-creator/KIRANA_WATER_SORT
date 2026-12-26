const C='kws-v4',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','assets/images/logo.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// internet dulu, cache hanya saat offline
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r}).catch(()=>caches.match(q)))});
