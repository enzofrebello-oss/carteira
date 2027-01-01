const V='carteira-7',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('carteira-')&&n!==V).map(n=>caches.delete(n)))).then(async()=>{ // reinício único: volta à logo original, sem tocar nos cartões
 if(!await caches.has('reinicio-2')){await caches.delete('icone-proprio');await caches.open('reinicio-2')}
 return self.clients.claim()})));
// ícone escolhido pela pessoa: fica só no aparelho e entra no manifest na hora
const comIcone=async r=>{try{const x=await (await caches.open('icone-proprio')).match(new URL('icone-proprio.json',self.registration.scope).href);if(!x||!r)return r;
 const i=await x.json(),m=await r.clone().json(),f=(src,n,purpose)=>({src,sizes:n+'x'+n,type:'image/png',purpose});
 m.icons=[f(i.i192,192,'any'),f(i.i512,512,'any'),f(i.i192,192,'maskable'),f(i.i512,512,'maskable')];
 return new Response(JSON.stringify(m),{headers:{'Content-Type':'application/manifest+json'}})}catch(e){return r}};
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 const fim=new URL(e.request.url).pathname.endsWith('manifest.webmanifest')?comIcone:r=>r;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})).then(fim))});
