const C='vicario-v50',A=['./','index.html','fb.js','cloud.js','config.js','manifest.webmanifest','icon-v5-192.png','icon-v5-512.png','touch-icon-v5.png','sello2.png','lib/jspdf.umd.min.js','lib/jspdf.plugin.autotable.min.js','lib/pdf.min.js','lib/pdf.worker.min.js','lib/html5-qrcode.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* abre al instante desde la copia guardada y se actualiza por detrás para la próxima vez */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const key=r.mode==='navigate'?'index.html':r;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)c.put(key,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}return (await net)||new Response('Sin conexión',{status:503})}))});
