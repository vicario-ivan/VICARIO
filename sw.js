const C='vicario-v69',A=['./','index.html','fb.js','cloud.js','config.js','manifest.webmanifest','icon-v5-192.png','icon-v5-512.png','touch-icon-v5.png','sello2.png','lib/jspdf.umd.min.js','lib/jspdf.plugin.autotable.min.js','lib/pdf.min.js','lib/pdf.worker.min.js','lib/html5-qrcode.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='vicario-av').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* abre al instante desde la copia guardada y se actualiza por detrás para la próxima vez */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;if(/(inbox|version)\.json$/.test(u.pathname))return;
 const key=r.mode==='navigate'?'index.html':r;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)c.put(key,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}return (await net)||new Response('Sin conexión',{status:503})}))});
/* avisos: al tocar una notificación abre la app en Avisos */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cs){try{await c.focus();c.postMessage({av:1});return}catch{}}await self.clients.openWindow('./?av=1')})())});
/* Android: repaso en segundo plano con el último resumen guardado */
self.addEventListener('periodicsync',e=>{if(e.tag!=='vc-av')return;e.waitUntil((async()=>{try{const c=await caches.open('vicario-av'),r=await c.match('av.json');if(!r)return;const j=await r.json();if(!j.n)return;if(self.navigator.setAppBadge)await self.navigator.setAppBadge(j.n).catch(()=>{});const d=new Date().toISOString().slice(0,10),last=await c.match('last.txt').then(x=>x&&x.text());if(last===d)return;await c.put('last.txt',new Response(d));await self.registration.showNotification(j.n+' aviso'+(j.n==1?'':'s')+' pendiente'+(j.n==1?'':'s'),{body:(j.t||[]).map(t=>'• '+t).join('\n'),icon:'icon-v5-192.png',tag:'vc-sum',data:{av:1}})}catch{}})())});
