// Primero la red, para tener siempre la última versión; sin internet, la copia guardada.
const C='muebles-5e4d51eed3',F=['./','index.html','css/app.css','js/app.js','js/motor.js','js/almacen.js','js/excel.js','js/escena.js','manifest.webmanifest','iconos/icono-180.png','iconos/icono-192.png','iconos/icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muebles-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('index.html'):null)||Response.error()))});
