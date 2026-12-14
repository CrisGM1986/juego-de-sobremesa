const cache='sobremesa-17'
const files=['./','./index.html','./cards.js','./legacy.js','./logic.js','./app.js','./summit.js','./pointing.js','./192.png','./512.png','./manifest.webmanifest']
self.oninstall=e=>e.waitUntil((async()=>{
 const store=await caches.open(cache)
 await store.addAll(files.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 // Solo las ventanas de la versión anterior necesitan recargar sus scripts.
 const previous=await self.clients.matchAll({type:'window',includeUncontrolled:true})
 const old=(await caches.keys()).filter(key=>/^sobremesa-\d+$/.test(key)&&key!==cache)
 await Promise.all(old.map(key=>caches.delete(key)))
 await self.clients.claim()
 if(old.length)for(const client of previous){
  const url=new URL(client.url)
  url.search=url.hash=''
  if(url.href===self.registration.scope||url.href===new URL('index.html',self.registration.scope).href){
   // La navegación se resolverá una vez terminada la activación.
   client.navigate(client.url).catch(()=>{})
  }
 }
})())
self.onfetch=e=>{
 if(e.request.method==='GET')e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
}
