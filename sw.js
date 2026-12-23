// 離線支援：開過一次後，沒網路也能看陣容和自己的清單。
// 網頁、data.js、config.js 一律先問網路（所以每週更新 data.js 不用改這個檔），連不上或太慢才用上次存的版本。
const CACHE='emf27-v1',FONTS='emf27-fonts-v1',WAIT=4000;
const CORE=['./','data.js','config.js','firebase.js','favicon.svg','icon-192.png','apple-touch-icon.png'];
const isFont=u=>u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('emf27-')&&k!==CACHE&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

async function store(name,key,res){try{const c=await caches.open(name);await c.put(key,res)}catch(e){}}
// 先問網路，失敗或超過 WAIT 毫秒改用快取；沒有快取就繼續等網路
async function networkFirst(e,key){
 const net=fetch(e.request).then(r=>{if(r.ok&&r.type==='basic')e.waitUntil(store(CACHE,key,r.clone()));return r});
 e.waitUntil(net.catch(()=>{}));
 const cached=()=>caches.open(CACHE).then(c=>c.match(key));
 const slow=new Promise(ok=>setTimeout(ok,WAIT)).then(cached);
 try{const r=await Promise.race([net,slow.then(c=>c||net)]);if(r.ok||r.type==='opaqueredirect')return r;return (await cached())||r}
 catch(err){const c=await cached();if(c)return c;throw err}
}
// 先用快取，背景再更新
async function cacheFirst(e,name,key,refresh){
 const hit=await caches.open(name).then(c=>c.match(key));
 const get=()=>fetch(e.request).then(r=>{if(r.ok)e.waitUntil(store(name,key,r.clone()));return r});
 if(hit){if(refresh)e.waitUntil(get().catch(()=>{}));return hit}
 return get();
}

self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),base=new URL(self.registration.scope);
 if(isFont(u)){e.respondWith(cacheFirst(e,FONTS,r.url,false));return}
 if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return; // Firebase、Spotify、統計都不經手
 const p=u.pathname.slice(base.pathname.length);
 if(r.mode==='navigate'){if(p===''||p==='index.html')e.respondWith(networkFirst(e,base.href));return}
 if(p==='data.js'||p==='config.js')e.respondWith(networkFirst(e,base.href+p)); // 去掉 ?v= 再存，避免越存越多
 else if(CORE.includes(p))e.respondWith(cacheFirst(e,CACHE,base.href+p,true));
});
// 第一次開啟時字型比 sw 早載入，由頁面把用到的字型網址傳過來補存
self.addEventListener('message',e=>{
 const urls=(e.data&&e.data.fonts)||[];
 e.waitUntil(caches.open(FONTS).then(c=>Promise.all(urls.filter(x=>isFont(new URL(x))).map(async x=>{if(await c.match(x))return;const r=await fetch(x);if(r.ok)await c.put(x,r)}).map(p=>p.catch(()=>{})))));
});
