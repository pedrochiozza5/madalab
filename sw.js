"use strict";
const VERSION="madalab-v5.0.0";
const CACHE=VERSION+"-public";
const RESOURCES=["./","./index.html","./assets/site-v5.css","./assets/site-v5.js","./assets/logo.webp","./assets/atencion.webp","./assets/laboratorio.webp","./assets/icon-192.png","./assets/icon-512.png","./manifest.webmanifest"];
const scope=new URL(self.registration.scope);
const absolute=p=>new URL(p,scope).href;
const root=absolute("./");
const precached=new Set(RESOURCES.map(absolute));
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(RESOURCES.map(p=>new Request(absolute(p),{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("madalab-v")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  const isLanding=url.pathname===scope.pathname||url.pathname===new URL("index.html",scope).pathname;
  if(request.mode==="navigate"&&isLanding){event.respondWith(fetch(request).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(root,response.clone()).catch(()=>{});}return response;}).catch(async()=>{const cached=await caches.match(root,{cacheName:CACHE});return cached||new Response("No hay conexión. Volvé a abrir MADALAB cuando tengas internet.",{headers:{"Content-Type":"text/plain;charset=utf-8"},status:503})}));return}
  if(precached.has(url.href)&&request.mode!=="navigate"){event.respondWith(caches.open(CACHE).then(async cache=>{const cached=await cache.match(url.href);if(cached)return cached;const response=await fetch(request);if(response.ok)await cache.put(url.href,response.clone()).catch(()=>{});return response}))}
});
