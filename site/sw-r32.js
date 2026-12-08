/* Conservative PWA: no caching of game code, assets, APIs, replay bytes or online lab. */
const CACHE='ttr-r32-offline-notice-v1';const fallback=new URL('offline-r32.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.add(fallback))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ttr-r32-offline-notice-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),scope=new URL(self.registration.scope);if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==scope.origin||![scope.pathname,scope.pathname+'index.html'].includes(u.pathname))return;event.respondWith(fetch(r).catch(async()=>await caches.match(fallback)||Response.error()));});
