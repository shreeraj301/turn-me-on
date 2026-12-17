'use strict';
const edition='r18h',prefix='turn-me-on-',version=prefix+edition;
const origin=self.location.origin,home=origin+'/';
const returned=new Set();
function asset(url){
 return url.origin===origin&&url.search==='?v='+edition&&
  /^\/(?:css|js|fonts|images|audio|brand)\//.test(url.pathname)
}
async function storePage(cache,response){
 if(response.status!==200||response.redirected||!response.headers.get('content-type')?.includes('text/html'))return;
 const text=await response.clone().text();
 if(text.includes('<meta name="edition" content="'+edition+'">'))await cache.put(home,response)
}
async function remember(cache,url){
 if(!asset(new URL(url))||await cache.match(url))return;
 const res=await fetch(url,{cache:'force-cache'});
 if(res.status===200&&!res.redirected)await cache.put(url,res)
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await storePage(cache,await fetch(home,{cache:'no-cache'}));
 if(!await cache.match(home))throw Error('Wrong edition');
 for(const resource of ['css/app.css','js/app.868d5bca47.js','fonts/Sans-400.e00ddcba3d.woff2','fonts/Sans-700.06342ef0fa.woff2']){
  await remember(cache,home+resource+'?v='+edition)
 }
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('message',e=>{
 if(e.data==='page-source'&&e.source&&returned.delete(e.source.id))e.source.postMessage('cached-page');
 if(e.data?.edition!==edition||!Array.isArray(e.data.urls))return;
 e.waitUntil(caches.open(version).then(cache=>Promise.allSettled(
   [...new Set(e.data.urls)].map(url=>remember(cache,url)))))
});
self.addEventListener('fetch',e=>{
 const request=e.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==origin||request.headers.has('range'))return;
 const page=request.mode==='navigate'&&['/','/index.html'].includes(url.pathname);
 if(!page&&!asset(url))return;
 let write;
 const reply=(async()=>{
  const cache=await caches.open(version).catch(()=>null);
  if(!page&&cache){
   const cached=await cache.match(request).catch(()=>null);
   if(cached)return cached
  }
  try{
   const res=await fetch(request,page?{cache:'no-cache'}:{});
   if(cache&&res.status===200&&!res.redirected){
    write=(page?storePage(cache,res.clone()):cache.put(request,res.clone())).catch(()=>{})
   }
   return res
  }catch(error){
   if(!page||!cache)throw error;
   const local=await cache.match(home);
   if(!local)throw error;
   if(e.resultingClientId){if(returned.size>=32)returned.clear();returned.add(e.resultingClientId)}
   return local
  }
 })();
 e.respondWith(reply);
 e.waitUntil(reply.then(()=>write,()=>{}))
});
