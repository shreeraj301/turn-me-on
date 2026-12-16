'use strict';
const prefix='turn-me-on-';
const version=prefix+'split-1';
const home=new URL('./',self.location).href;
const returned=new Set();

function valid(page){
 return page.status===200&&!page.redirected&&page.type!=='opaque'&&
   (page.headers.get('content-type')||'').includes('text/html')
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
   const cache=await caches.open(version);
   const page=await fetch(home,{cache:'no-cache'});
   if(!valid(page))throw Error('Could not save the homepage');
   const html=await page.clone().text();
   await cache.put(home,page);
   // Fingerprinted files named by the page itself (fonts, script, interface images). Best effort.
   const assets=[...new Set(html.match(/(?:images|fonts|audio|js)\/[A-Za-z0-9_.\/-]+\.(?:webp|woff2|js)/g)||[])];
   await Promise.all(assets.map(a=>cache.add(new URL(a,home)).catch(()=>{})))
 })())
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
   for(const key of await caches.keys()){
     if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
   }
   await self.clients.claim()
 })())
});
self.addEventListener('message',event=>{
 const client=event.source;
 if(event.data==='page-source'&&client&&returned.delete(client.id))client.postMessage('cached-page')
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||req.headers.has('range'))return;
 const documentRequest=req.mode==='navigate'&&['/','/index.html'].includes(url.pathname);
 const artwork=url.pathname==='/og.png'||url.pathname.startsWith('/brand/')||/^\/(?:images|fonts|audio|js)\//.test(url.pathname);
 if(!documentRequest&&!artwork)return;

 // Send a good response immediately. A storage failure must not interrupt a live visit.
 let write;
 const reply=(async()=>{
   const cache=await caches.open(version).catch(()=>null);
   if(artwork&&cache){
     const hit=await cache.match(req).catch(()=>null);
     if(hit)return hit
   }
   try{
     const page=await fetch(req,documentRequest?{cache:'no-cache'}:{});
     if(cache&&(documentRequest?valid(page):page.status===200&&!page.redirected)){
       write=cache.put(documentRequest?home:req,page.clone()).catch(()=>{})
     }
     return page
   }catch(error){
     if(!documentRequest||!cache)throw error;
     const saved=await cache.match(home);
     if(!saved)throw error;
     if(event.resultingClientId){
       if(returned.size>=32)returned.delete(returned.values().next().value);
       returned.add(event.resultingClientId)
     }
     return saved
   }
 })();
 event.respondWith(reply);
 event.waitUntil(reply.then(()=>write,()=>{}))
});
