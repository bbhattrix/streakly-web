const SCOPE = new URL(self.registration.scope);
const PREFIX = "streakly-shell-" + SCOPE.pathname + "-";
const CACHE = PREFIX + "f15bd53bfb95cfb9";
const SHELL = ["","style-f15bd53bfb95cfb9.css","app-f15bd53bfb95cfb9.js","logo.webp","bbhattrix.webp","icon-maskable.png","dock-home.webp","dock-streak.webp","dock-quests.webp","dock-league.webp","dock-profile.webp","gem-diamond.webp","chest-closed.webp","chest-open.webp","icon-192.png","icon-512.png","inter-regular.ttf","inter-bold.ttf","manifest.webmanifest",...["breeze","chime","bell","pulse","signal","classic"].map(t=>"tone-"+t+".wav")].map(path=>new URL(path,SCOPE).href);
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||url.origin!==SCOPE.origin||!SHELL.includes(url.href))return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok&&r.type!=="opaqueredirect"){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}
  return r;
 }).catch(async()=>await caches.match(e.request)||new Response("Offline",{status:503})));
});

self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async cs=>{for(const c of cs){if(c.url.startsWith(SCOPE.href)){c.postMessage({type:"streakly-stop-alarm"});await c.focus();return}}await self.clients.openWindow(SCOPE.href)}))});
