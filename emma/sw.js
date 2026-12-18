'use strict';
const edition = 'e6627d3b2c58f8b1';
const files = {
  "art/meeting-ed9de0d706b6.webp": "ed9de0d706b65fcba4fa14e2c640645f767a659758ffe556d95ad69c304d02e7",
  "art/tuck-fa36499b3d2a.webp": "fa36499b3d2a78db000201a392bedc50a81be87e93ef399175e9161244274f45",
  "art/wave-04456b77e622.webp": "04456b77e6221bd8a6a6f366c4f73a6258149acffd8a465ce0653c920513888a",
  "art/rail-3ec36a0708f5.webp": "3ec36a0708f5093aa503c41d21805c86fcd4ba2148497a89b01109c1a113f0f1",
  "art/under-ad142bdff30f.webp": "ad142bdff30f1c0c082713456ca163b5bf27bdafa915db7ff8c97fd0f1b279f3",
  "art/bridge-1f0505f3a0a8.webp": "1f0505f3a0a8be1bb652fcc15846d742f9a946fb467a0ae4a99933b3185dec38",
  "art/marley-4666dafd1642.webp": "4666dafd1642141b249c19fd2b6795e39f64ef7d8f094abb26feb787b8fa7e1b",
  "art/birthday-7fff67e23b35.webp": "7fff67e23b353564d7f47fd2f299a9bc90b7217fb3e46472b883ddaad0bc7ac4",
  "art/squeeze-7945e7db001a.webp": "7945e7db001a8b87ec19515e9309e0847f0e1d2cb42c5c864c644d79ffdd4b7c",
  "art/nose-aa5c12f97694.webp": "aa5c12f9769435a3e62c7f3482a6a79371105428e741efdcc1b957ca124bb43a",
  "art/out-67ce51f79f9c.webp": "67ce51f79f9c732caf0bc74ef518dce1a4dc0b0810aaacb52746d1795d13960f",
  "art/procession-f7d211d303d5.webp": "f7d211d303d589b763e08ad7f38f6b18b63cbca3884c91703414eff58eb8574a",
  "art/tail-794a4add35ff.webp": "794a4add35ff20002fc17848a4e3e6aecf6f8b54979397565bd49ae993da7f8d",
  "art/puff-6cb205049e89.webp": "6cb205049e89aef775e96a45c7183933cadb01c9c6d69d80d7d087a81dd6d0d5",
  "art/hats-43831c32e016.webp": "43831c32e0161025bcb72865b7b6694679de73391cc7142582dcfd03f6e242c9",
  "art/kiss-f450679854c2.webp": "f450679854c29981e87241e7117bf754afba3ee4d060396a56c3ff434acb8ec5",
  "art/asleep-262ddf146d16.webp": "262ddf146d16ca44905c33247e7d0496199a4d4e1c543288b933759aad24c286",
  "icons/emma-180-8b9c950b.png": "8b9c950bd7e22ab731aec4cc18e8417c0849662d1055cdc954a65bc00aad7609",
  "icons/emma-192-7d3df262.png": "7d3df262a9ab9c5d19f54c89fcd4563880a2f4a1ccb4ce0acd23c41791c5611e",
  "icons/emma-512-40c4ec00.png": "40c4ec001b8246b1de23a54c5d4c5dd3d012e1fabbb9a11b0863b2c9ce837bc1",
  "manifest.webmanifest": "d186e4ad07f3fd718b6c2cf889bb6908a827785e1470ff39ccaf5acb9dffda31",
  "index.html": "74c615e3fd2a0f916db23842fda715bf9506c512b9ef0b7573d6108bdf53b089"
};
const root = self.registration.scope;
const url = key => new URL(key,root).href;
const prefix = 'emma-books:'+root+':';
const name = prefix + edition;
const flag = url('__saved-edition__');
const pages = [root,url('index.html')];
let saveJob = null;
self.addEventListener('install', e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

async function saved() {
  const keys=(await caches.keys()).filter(key=>key.startsWith(prefix)).reverse();
  const order=[name,...keys.filter(key=>key!==name)];
  for(const key of order) {
    if(!keys.includes(key))continue;
    const cache=await caches.open(key);
    if(await cache.match(flag))return {key,cache};
  }
  return null;
}
async function state(version) {
  const current=await saved();
  const result={ready:false,previous:!!current,refresh:version!==edition};
  if(!current)return result;
  // A previously saved edition is still readable if a newer worker could not finish saving.
  if(current.key!==prefix+version)return result;
  const receipt=await current.cache.match(flag);
  const expected=await receipt.json();
  const urls=new Set((await current.cache.keys()).map(r=>r.url));
  result.ready=expected.every(k=>urls.has(url(k)));
  return result;
}
async function sha256(res) {
  const bytes=await res.clone().arrayBuffer();
  const hash=await crypto.subtle.digest('SHA-256',bytes);
  return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
}
async function commit(){
  if((await state(edition)).ready)return;
  const store=await caches.open(name);
  // Nothing is served from a partial download. Keep the last complete copy until all files pass.
  await store.delete(flag);
  for(const [path,checksum] of Object.entries(files)){
    const response=await fetch(url(path),{cache:'no-store',credentials:'same-origin'});
    if (!response.ok || response.redirected || await sha256(response)!==checksum)throw Error('Incomplete file '+path);
    await store.put(url(path),response);
  }
  await store.put(flag,new Response(JSON.stringify(Object.keys(files))));
  if(!(await state(edition)).ready)throw Error('Incomplete shelf');
  for(const other of await caches.keys()){
    if(other.startsWith(prefix)&&other!==name)await caches.delete(other);
  }
}
self.addEventListener('message',e=>{
  const reply=e.ports[0], request=e.data;
  if(!reply||!['save','check'].includes(request?.kind))return;
  e.waitUntil((async()=>{
    try{
      if(request.kind==='save'&&request.edition===edition){
        if(!saveJob) saveJob=commit().finally(()=>{saveJob=null;});
        await saveJob;
      }
      reply.postMessage(await state(request.edition));
    }catch{reply.postMessage({ready:false,error:true});}
  })());
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(root))return;
  const clean=new URL(e.request.url); clean.search=''; clean.hash='';
  const home=pages.includes(clean.href);
  const rel=clean.href.substring(root.length);
  if(!home && !(rel.startsWith('art/')||rel.startsWith('icons/')||rel==='manifest.webmanifest'))return;
  e.respondWith((async()=>{
    let hit;
    try{
      const current=await saved();
      if(current)hit=await current.cache.match(home?url('index.html'):clean.href);
    }catch{}
    if(!hit)return fetch(e.request);
    if(!home)return hit;
    // A connected airplane or airport network may never answer. Bound the
    // navigation wait whenever a complete, usable bookshelf is already saved.
    const abort=new AbortController();
    const timer=setTimeout(()=>abort.abort(),2300);
    try{
      const fresh=await fetch(e.request,{cache:'no-cache',signal:abort.signal});
      if(fresh.ok&&!fresh.redirected)return fresh;
    }catch{}finally{clearTimeout(timer);}
    return hit;
  })());
});