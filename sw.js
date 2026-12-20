const base=self.registration.scope,CACHE='rr404-game-v8:'+base;
const files=['','icon-192.png','icon-512.png','icon-180.png','room-main.webp','room-after.webp','manifest.webmanifest'].map(p=>new URL(p,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';
 if(e.request.method!=='GET'||!files.includes(u.href))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(u.href)))
})