// Box of Chonk, offline. Written by tools/build.mjs, which fills in the version and the fingerprint of every file.
// A new version is saved in full, and checked, before the old one is thrown away, so there is always one complete copy.
const V = '?v=1721d7e08e', FILES = [["index.html","0d518b6ffbb030e0eeb8122a27f75595db2cfbd8c48d07a497d401b91b95a453",6700],["game.js?v=1721d7e08e","5d34f65d4a0d8db7b146338bd1273a9eea7f1013246c1bfd2f0091704e22d65f",723950],["style.css?v=1721d7e08e","3aa8442fe57376acc99126844407bd4511808cfb9759cd8101a6b0e649de69cb",22044],["app.webmanifest","19676f89da7f3ab6a4c36c7141e82e78d08dbaf12413c3a357521ddd18ad0993",575],["app/180.png","bf4a982ec67cb6696d6b469e774d84a979cb95b457060515b763d59cb9d4a5bd",29582],["app/192.png","fe1a0275f710f84f08bef560fc55fbe947e7e1d7d78a56b5c719d5563c2e13ad",31235],["app/512.png","c4ab98ed3ef19346f81fd8d031a9af16417bfaf11541c9923a9c5252b8301691",128214],["app/mask.png","2d2a970c0f7635dc5b2f8cf6d31390d05ba403d6444237708770d312722c2e80",124621],["vendor/delagothic.woff2","00ffa61fea9edb126e8e4fd3cf2b46e96ad158a0c1078b3cd22a3f6964993a88",13804],["vendor/ericaone.ttf","db1d89e80e33a8a01beaaac7a85df582857d24a43f1e181461aa7ff5d701476a",24872],["mesh/0.bin?v=1721d7e08e","a10a03711592ba87adf05caf7d8d8c86f4fcb4408e0e42465d617866b27f735b",1799573],["mesh/1.bin?v=1721d7e08e","7ec52af75904225a7c5c3ca69e9713d669ee4e058240e3cd08a558f89851a06f",2389332],["mesh/2.bin?v=1721d7e08e","690cc204c2e58b2d3b7fdfe68ce5832d4ef35279ac7bdb8b2f404fb6708ad9a7",1959830],["mesh/3.bin?v=1721d7e08e","e5e6be153629cb598a96311470709b9631e9314540b87294d51dc32290054b27",2089539],["mesh/4.bin?v=1721d7e08e","a6646bce6916465b0c79a640ebf86ca1ec1ebb776f28bd271d2074b73b24fd57",1960257],["mesh/props.bin?v=1721d7e08e","e3e6b71703b61b3e4a41c33abc301d8c9d71554d15fe3d337fd449b388bd9222",1633105]], MINE = 'chonk-', NAME = MINE + V, READY = 'ready', at = p => new URL(p, self.registration.scope).href;
const tell = async part => { for (const c of await self.clients.matchAll({ includeUncontrolled: true, type: 'window' })) c.postMessage({ chonk: V, part }); };
const print = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
async function keep() {
  const c = await caches.open(NAME), total = FILES.reduce((n, f) => n + f[2], 0); let got = 0; await tell(0);
  for (const [path, hash, size] of FILES) {
    if (!await c.match(at(path))) {
      let ok = false; for (const cache of ['default', 'reload']) { const r = await fetch(at(path === 'index.html' ? path + V : path), { cache }); if (!r.ok) continue; const b = await r.arrayBuffer(); if (await print(b) !== hash) continue; await c.put(at(path), new Response(b, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream' } })); ok = true; break; }
      if (!ok) throw Error('not the right copy yet: ' + path);
    }
    got += size; await tell(Math.min(.99, got / total));
  }
  await c.put(at(READY), new Response(V)); await tell(1);
}
async function whole() { const names = (await caches.keys()).filter(k => k.startsWith(MINE)); for (const k of [NAME, ...names.reverse()]) if (names.includes(k)) { const c = await caches.open(k); if (await c.match(at(READY))) return c; } return null; }
self.addEventListener('install', e => e.waitUntil(keep().then(() => self.skipWaiting(), async x => { await tell(-1); throw x; })));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(MINE) && k !== NAME) await caches.delete(k); await self.clients.claim(); })())); // other games share this address: only touch our own
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  if (r.mode === 'navigate') return e.respondWith((async () => { // newest page if the connection is quick, the saved one if not
    const saved = async () => (await whole())?.match(at('index.html')), net = fetch(r).then(x => { if (!x.ok) throw Error(x.status); return x; }); net.catch(() => { });
    try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]); } catch { return await saved() || net; }
  })());
  e.respondWith((async () => { for (const k of await caches.keys()) if (k.startsWith(MINE)) { const hit = await (await caches.open(k)).match(r); if (hit) return hit; } return fetch(r); })());
});
