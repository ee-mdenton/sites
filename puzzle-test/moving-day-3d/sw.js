// A release lives entirely under this game directory. Do not take control
// of the redirect, the shelf or another project's data on the same origin.
const scope=self.registration.scope;
const assets={
  "index.html": "68de006f63061ff2dccf44c4608638f23450cfd4da529a0e35e59167113c6e3e",
  "manifest.webmanifest": "e30033882073096989d66de42726468a7d1e3a75ccb6479318286538445e4686",
  "apple-touch-icon.png": "f1c80d38ec5ee89e1ea2b60cbdf34ec4b7f8428e96aff7af15035d2dad6fd87c",
  "icon-192.png": "da2c1f5a17e187bf160b4d86de70f2a6fd32577db546e733d8be7e3242ec6f86",
  "icon-512.png": "ba61d105713c0d275ed48850c2065876595f19a1a495aec9df00200497533d52",
  "maskable-512.png": "018067763fa4d9e0dd14be8e443608ed8d8ba6539cba3a9c1b02f9de648497d5"
};
const prefix='moving-day:'+scope+':';
const current=prefix+'5c5a87283d67ee8102ec048c';
const absolute=name=>new URL(name,scope).href;
const home=absolute('index.html');
const resources=new Map(Object.keys(assets).map(name=>[absolute(name),name]));
resources.set(scope,'index.html');

async function checked(name){
  const hash=assets[name],url=new URL(name==='index.html'?'./':name,scope);
  // A regular release link can reuse the document already in the HTTP
  // cache. If a CDN edge still serves the last version, retry with a key
  // specific to the new file. Never replace a working game with a 404.
  if(name==='index.html')url.searchParams.set('v',hash.slice(0,8));
  for(const mode of ['force-cache','reload']){
    if(mode==='reload')url.searchParams.set('v',hash);
    const response=await fetch(url,{cache:mode,redirect:'error'});
    if(response.status!==200)continue;
    const bytes=await response.clone().arrayBuffer();
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    if(Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')===hash)return [absolute(name),response];
  }
  throw Error('Incomplete Moving Day release: '+name);
}
let saving;
function saveRelease(){
  if(saving)return saving;
  saving=(async()=>{
    const entries=await Promise.all(Object.keys(assets).map(checked));
    const cache=await caches.open(current);
    // A saved index is the completion marker. Commit it last.
    for(const [key,response] of entries)if(key!==home)await cache.put(key,response);
    await cache.put(home,entries.find(([key])=>key===home)[1]);
  })().finally(()=>{saving=null});
  return saving;
}
self.addEventListener('install',e=>e.waitUntil(saveRelease().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await self.clients.claim();
  const old=(await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==current);
  await Promise.all(old.map(key=>caches.delete(key)));
})()));

self.addEventListener('message',e=>{
  if(e.data!=='moving-day:check'||!e.ports[0])return;
  e.waitUntil((async()=>{
    try{
      const cache=await caches.open(current);
      if(!await cache.match(home))await saveRelease();
      const ready=!!(await cache.match(home));
      e.ports[0].postMessage({ready});
    }catch{e.ports[0].postMessage({ready:false})}
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.headers.has('range'))return;
  const url=new URL(request.url);
  const name=resources.get(url.origin+url.pathname);
  if(!name)return;
  event.respondWith((async()=>{
    const cache=await caches.open(current).catch(()=>null);
    const saved=await cache?.match(absolute(name)).catch(()=>null);
    if(!saved)return fetch(request);
    // Start instantly even with patchy coverage. A newly shared release
    // link can load the new game immediately while its worker is updating.
    const version=url.searchParams.get('v');
    if(name==='index.html'&&request.mode==='navigate'&&version&&
        !assets[name].startsWith(version)&&/^[a-f0-9]{8,64}$/i.test(version)){
      const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),3500);
      try{
        const fresh=await fetch(request,{signal:abort.signal});
        if(fresh.status===200&&fresh.headers.get('content-type')?.startsWith('text/html')){
          const body=await fresh.clone().text();
          if(body.includes('name="moving-day-build"')&&body.endsWith('<!-- moving-day:complete -->'))return fresh;
        }
      }catch{}finally{clearTimeout(timer)}
    }
    return saved;
  })());
});
