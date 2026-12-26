const C='vexx-v1',A=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* network first so updates arrive; cache when offline. GitHub API calls are never cached. */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
