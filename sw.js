const V='ah-v5',OK=/^(fonts\.googleapis\.com|fonts\.gstatic\.com|api\.alquran\.cloud)$/;
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||!(u.origin==location.origin||OK.test(u.host)))return;
e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>m||(r.mode=='navigate'?caches.match('./index.html'):Response.error()));return m||f}))});
