const cache='sobremesa-11'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./cards.js','./legacy.js','./logic.js','./app.js','./summit.js','./pointing.js','./192.png','./512.png','./manifest.webmanifest'])))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(cache).then(async c=>await c.match(e.request)||fetch(e.request)))}
