const prefix='daily-words:'+self.registration.scope+':', cache=prefix+'d9a658e42c7bd4'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache)
 await c.addAll(['./index.html','./icon-192.png','./icon-512.png','./app.webmanifest'].map(u=>new Request(new URL(u,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cache)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const c=await caches.open(cache)
 const key=u.pathname===new URL(self.registration.scope).pathname?'./index.html':e.request
 return (await c.match(key,{ignoreSearch:true}))||fetch(e.request)
 })())
})
