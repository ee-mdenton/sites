/* Pool Soccer Mayhem only. Regenerate offline-list.js with QA/Scripts/mayhem-offline-build.cjs after edits. */
'use strict';
importScripts('./offline-list.js');
const ROOT=self.registration.scope;
const PREFIX='pool-soccer-mayhem:'+new URL(ROOT).pathname+':';
const CACHE=PREFIX+RELEASE;
const files=new Map(Object.entries(ASSETS).map(([name,hash])=>[new URL(name,ROOT).href,hash]));

async function verified(response,hash){
 if(!response||response.status!==200||response.redirected)return false;
 const bytes=await response.clone().arrayBuffer();
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===hash
}
// Load only changes on an update. A partially staged release never takes over.
async function fill(){
 const cache=await caches.open(CACHE);
 const have=new Set((await cache.keys()).map(r=>r.url));
 const missing=Array.from(files.keys()).filter(url=>!have.has(url));
 if(!missing.length)return;
 const keys=await caches.keys();
 const previous=keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE);
 async function copy(){
  while(missing.length){
   const url=missing.shift(),hash=files.get(url);
   let response;
   for(const key of previous){
    const saved=await caches.match(url,{cacheName:key,ignoreVary:true});
    if(await verified(saved,hash)){response=saved;break}
   }
   if(!response){
    response=await fetch(url+'?offline='+hash.slice(0,16),{cache:'reload',credentials:'same-origin'});
    if(!await verified(response,hash))throw new Error('Offline file unavailable: '+url)
   }
   await cache.put(url,response)
  }
 }
 await Promise.all(Array.from({length:Math.min(5,missing.length)},copy))
}
let saving;
function ensureSaved(){
 if(!saving)saving=fill().finally(()=>{saving=null});
 return saving
}
self.addEventListener('install',e=>e.waitUntil(ensureSaved()));
// Wait for old windows to close before retiring their edition.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys()){
  if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key)
 }
})()));
self.addEventListener('message',e=>{
 if(e.data!=='check-offline'||!e.ports[0])return;
 const report=ready=>e.ports[0].postMessage({ready});
 e.waitUntil(ensureSaved().then(()=>report(true),()=>report(false)))
});
// Support HTMLAudioElement's range probes and seeking as well as Web Audio's full fetches.
async function sliceAudio(response,range){
 const m=/^bytes=(\d*)-(\d*)$/i.exec(range);
 if(!m||(!m[1]&&!m[2]))return response;
 const bytes=await response.arrayBuffer(),size=bytes.byteLength;
 const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
 const end=m[1]&&m[2]?Math.min(size-1,Number(m[2])):size-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
  'Content-Range':'bytes '+start+'-'+end+'/'+size
 }})
}
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 url.search='';
 if(url.href===ROOT)url.pathname+='index.html';
 if(!files.has(url.href))return;
 e.respondWith((async()=>{
  const cached=await caches.match(url.href,{cacheName:CACHE,ignoreVary:true});
  if(!cached)return fetch(req);
  const range=req.headers.get('range');
  return range&&url.pathname.endsWith('.mp3')?sliceAudio(cached,range):cached
 })())
});
