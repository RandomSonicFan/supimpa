const C='supimpa-v1';
const BASE=['./','./index.html','./manifest.webmanifest','./icone-192.png','./icone-512.png'];
const FORA=["https://cdn.jsdelivr.net/npm/nostalgist@0.21.1/dist/nostalgist.umd.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([...BASE,...FORA].map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request, u=new URL(r.url);
  if(r.method!=='GET'||!u.protocol.startsWith('http'))return;
  const guarda=res=>{if(res.ok){const copia=res.clone();caches.open(C).then(c=>c.put(r,copia)).catch(()=>{})}return res};
  // o site: rede primeiro (pega atualizações); bibliotecas e núcleos: cache primeiro
  e.respondWith(u.origin===location.origin
    ?fetch(r).then(guarda).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html')))
    :caches.match(r).then(x=>x||fetch(r).then(guarda)));
});
