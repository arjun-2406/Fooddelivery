// Foodieee offline support
const CACHE='foodieee-v1';
const CORE=["./", "index.html", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "photos/bir.webp", "photos/bir2.webp", "photos/c65.webp", "photos/c65b.webp", "photos/chet.webp", "photos/chole.webp", "photos/coffee.webp", "photos/coffee2.webp", "photos/curry.webp", "photos/dosa.webp", "photos/dosa2.webp", "photos/fish.webp", "photos/fish2.webp", "photos/gj2.webp", "photos/idiyap.webp", "photos/idli.webp", "photos/idli2.webp", "photos/kothu.webp", "photos/kothu2.webp", "photos/meals.webp", "photos/meals2.webp", "photos/mini_idli.webp", "photos/parotta.webp", "photos/pongal.webp", "photos/prawn.webp", "photos/rava_dosa.webp", "photos/vada.webp", "photos/vada2.webp", "photos/vegbir.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(res=>{if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>hit||caches.match('index.html'));
    return hit||net;
  }));
});
