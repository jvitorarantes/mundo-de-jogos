const CACHE = 'mundo-81e26583';
const FILES = ["./","assets/aventura-CKAgXxnJ.mp3","assets/bear-Dd_dSN6K.mp3","assets/calma-kHgNadNb.mp3","assets/cat-ChVq_8RV.mp3","assets/chicken-DYiY-Mng.mp3","assets/cow-CwICzD20.mp3","assets/descoberta-DAmSdPVp.mp3","assets/dog-Df8QcnbW.mp3","assets/duck-BvCpEOw9.mp3","assets/elephant-DkHQxSe2.mp3","assets/giraffe-DulWGtZ5.mp3","assets/index-c1341e07.js","assets/index-CB7H0SsI.css","assets/lion-pv8wT9gE.mp3","assets/monkey-BM4DG0bc.mp3","assets/pig-D57LSGD4.mp3","assets/zebra-Dz8DQQ72.mp3","index.html","atualizar.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","CREDITOS_AUDIO.md"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(async c=>{for(let i=0;i<FILES.length;i+=24)await c.addAll(FILES.slice(i,i+24).map(f=>new Request(f,{cache:'reload'})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k.startsWith('mundo-')&&k!==CACHE).slice(0,-1).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(req.mode==='navigate'){try{const fresh=await fetch(req,{cache:'no-cache'});if(fresh.ok)return fresh}catch{}return (await cache.match('./index.html'))||Response.error()}
 const cached=await cache.match(req.url,{ignoreSearch:true,ignoreVary:true});
  if(cached){
   const range=req.headers.get('range');
   if(range&&/\.(mp3|wav)(\?|$)/i.test(req.url)){
    const data=await cached.arrayBuffer(), length=data.byteLength;
    const m=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(m){
      const start=m[1]?Number(m[1]):Math.max(0,length-Number(m[2]));
      const end=m[1]?(m[2]?Math.min(Number(m[2]),length-1):length-1):length-1;
      if(start>=length||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+length}});
      return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':cached.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+length,'Accept-Ranges':'bytes'}});
    }
   }
   return cached;
  }
  const previous=await caches.match(req);if(previous)return previous;
  try{return await fetch(req)}catch{if(req.mode==='navigate')return (await cache.match('./index.html'))||Response.error();return Response.error()}
 })());
});
