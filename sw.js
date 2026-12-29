const V='dart-aab6fd03c676-583115f9',L=["./","manifest.webmanifest","icon192.png","icon512.png"],T=["app-aab6fd03c676-0.bin","app-aab6fd03c676-1.bin","app-aab6fd03c676-2.bin"];
const hat=async()=>{for(const k of await caches.keys())if(k.startsWith('dart-')&&(await(await caches.open(k)).keys()).some(r=>r.url.endsWith('.bin')))return true};
self.addEventListener('install',e=>e.waitUntil((async()=>{const alt=await hat(),c=await caches.open(V);await c.addAll(L.map(u=>new Request(u,{cache:'reload'})));if(alt)await c.addAll(T);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('dart-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(V),aus=()=>c.match(e.request,{ignoreSearch:true});
    if(e.request.mode==='navigate')return fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(async()=>await aus()||Response.error());
    const d=await aus();if(d)return d;const r=await fetch(e.request);if(r.ok&&u.pathname.endsWith('.bin'))e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r})())});
