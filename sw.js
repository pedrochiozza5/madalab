"use strict";
const VERSION="madalab-v6.0.0",CACHE=VERSION+"-public";
const routes=["./","horarios/","estudios/","pacientes/","resultados/","nosotros/","contacto/"];
const assets=["assets/site-v6.css","assets/site-v6.js","assets/logo.webp","assets/atencion.webp","assets/laboratorio.webp","assets/icon-192.png","assets/icon-512.png","manifest.webmanifest"];
const scope=new URL(self.registration.scope),absolute=p=>new URL(p,scope).href;
const routeMap=new Map();
for(const route of routes){const canonical=new URL(route,scope);routeMap.set(canonical.pathname,canonical.href);routeMap.set(new URL("index.html",canonical).pathname,canonical.href)}
const resources=[...routes,...assets].map(absolute),staticAssets=new Set(assets.map(absolute));
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(resources.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("madalab-v")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const page=routeMap.get(url.pathname);
 if(req.mode==="navigate"&&page){event.respondWith(fetch(req).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(page,response.clone()).catch(()=>{})}return response}).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(page)||new Response("No hay conexión. Volvé a abrir MADALAB cuando tengas internet.",{status:503,headers:{"Content-Type":"text/plain;charset=utf-8"}})}));return}
 if(staticAssets.has(url.href)&&req.mode!=="navigate"){event.respondWith(caches.open(CACHE).then(async cache=>{const cached=await cache.match(url.href);if(cached)return cached;const response=await fetch(req);if(response.ok)await cache.put(url.href,response.clone()).catch(()=>{});return response}))}
});
