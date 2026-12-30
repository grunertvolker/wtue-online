const CACHE="wtue611-pwa-1";const SHELL=["./","./index.html","./app.js","./pwa.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];const DATA=["./wtue611-ch-00.json.gz","./wtue611-ch-01.json.gz","./wtue611-ch-02.json.gz","./wtue611-ch-03.json.gz","./wtue611-ch-04.json.gz","./wtue611-ch-05.json.gz","./wtue611-ch-06.json.gz","./wtue611-ch-07.json.gz","./wtue611-ch-08.json.gz","./wtue611-ch-09.json.gz","./wtue611-ch-10.json.gz","./wtue611-ch-11.json.gz","./wtue611-ch-12.json.gz","./wtue611-ch-13.json.gz","./wtue611-ch-14.json.gz","./wtue611-ch-15.json.gz","./wtue611-ch-16.json.gz","./wtue611-ch-17.json.gz","./wtue611-ch-18.json.gz","./wtue611-ch-19.json.gz","./wtue611-suchindex.json.gz"];
const allowed=new Set([...SHELL,...DATA].map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('wtue611-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||!allowed.has(req.url))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(req);if(cached)return cached;
  const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response;
 })());
});
