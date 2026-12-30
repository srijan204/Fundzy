const CACHE='fundzy-3.3.1-shell-v1';
const scope=self.registration.scope;
const assets=['index.html','styles.css','favicon.svg','icon-192.png','icon-512.png','offline.html'].map(p=>new URL(p,scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fundzy-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(scope)||u.pathname.includes('/admin')||u.pathname.endsWith('fundzy-config.js'))return;
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('offline.html',scope).href)));
else if(assets.includes(u.href))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
