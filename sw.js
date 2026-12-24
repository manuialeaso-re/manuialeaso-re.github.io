importScripts('site-config.js','merged/media-paths.js','merged/media-router.js');


const CODE_VERSION = 'code-38adb23a60e4';   
const BUILD_ID     = 'single-38adb2'; 
const IMG_VERSION  = 'img-v3';    
const CODE_CACHE = 'code-v1';     
const IMG_CACHE  = IMG_VERSION;


const IMG_HASH_KEY = '/__afk-img-hashes__';

const ANIM_HASH_KEY = '/__afk-anim-hashes__';



const NAV_TIMEOUT_MS = 4000;










self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    
    
    
    
    
    await Promise.all(keys
      .filter((k) => k !== CODE_CACHE && k !== IMG_CACHE && !/^code-/.test(k))
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  const d = e.data || {};
  
  if (d.type === 'reconcile-images' && Array.isArray(d.manifest)) {
    e.waitUntil(reconcileImages(d.manifest, e.source));
  }
  if (d.type === 'reconcile-anim' && Array.isArray(d.folders)) {
    e.waitUntil(reconcileAnim(d.folders, e.source));
  }
  if (d.type === 'reconcile-code' && Array.isArray(d.keep)) {
    e.waitUntil(reconcileCode(d.keep).then(() => d.fill && fillCache(d.keep, d.imgs || [])));
  }
});





async function reconcileCode(keep) {
  const keepSet = new Set();
  for (const u of keep) {
    try { const x = new URL(u, self.location.href); keepSet.add(x.pathname + x.search); } catch (err) {   }
  }
  const cache = await caches.open(CODE_CACHE);
  for (const req of await cache.keys()) {
    let u; try { u = new URL(req.url); } catch (err) { continue; }
    if (u.origin !== self.location.origin) continue;
    if (!/\.(?:js|css)$/.test(u.pathname)) continue;
    if (!keepSet.has(u.pathname + u.search)) await cache.delete(req);
  }
  
  
  for (const k of await caches.keys()) {
    if (/^code-/.test(k) && k !== CODE_CACHE) await caches.delete(k);
  }
  
  
  const VER_KEY = '/__afk-code-version__';
  let prevVer = '';
  try { const r = await cache.match(VER_KEY); if (r) prevVer = await r.text(); } catch (err) {   }
  if (prevVer !== CODE_VERSION) {
    for (const req of await cache.keys()) {
      let u; try { u = new URL(req.url); } catch (err) { continue; }
      if (u.origin !== self.location.origin) continue;
      if (/\.webmanifest$/.test(u.pathname) || /pwa-icon[^/]*\.png$/.test(u.pathname)) await cache.delete(req);
    }
    await cache.put(VER_KEY, new Response(CODE_VERSION)).catch(() => {});
  }
}



async function fillCache(keep, imgs) {
  const code = await caches.open(CODE_CACHE), img = await caches.open(IMG_CACHE), root = LineageMedia.site;
  const jobs = [[code, root], ...['manifest.webmanifest', 'pwa-icon-192.png'].map((p) => [code, new URL(p, root).href]), ...keep.map((u) => [code, u]),
    ...imgs.map((u) => [img, LineageMedia.route(u)?.url || u])];
  const work = async () => {
    for (let j; (j = jobs.shift());) {
      try {
        const [c, u] = j;
        if (new URL(u).origin !== self.location.origin || await c.match(u)) continue;
        const res = await fetch(u, { cache: 'force-cache' });
        if (res.status === 200) await c.put(u, res);
      } catch (err) {   }
    }
  };
  await Promise.all([work(), work(), work(), work()]);
}


function manifestEntries(manifest) {
  return (manifest || []).map((e) => (Array.isArray(e) ? { path: e[0], sha: e[1] } : { path: e, sha: null }));
}


async function gitBlobSha(buf) {
  const bytes = new Uint8Array(buf);
  const header = new TextEncoder().encode('blob ' + bytes.length + '\x00');
  const all = new Uint8Array(header.length + bytes.length);
  all.set(header, 0);
  all.set(bytes, header.length);
  const digest = await crypto.subtle.digest('SHA-1', all);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function readImgHashes(cache) {
  try {
    const res = await cache.match(IMG_HASH_KEY);
    if (res) return await res.json();
  } catch (err) {   }
  return {};
}
async function writeImgHashes(cache, map) {
  await cache.put(IMG_HASH_KEY, new Response(JSON.stringify(map), { headers: { 'content-type': 'application/json' } }));
}






async function reconcileImages(manifest, client) {
  const entries = manifestEntries(manifest);
  const cache = await caches.open(IMG_CACHE);
  const hashes = await readImgHashes(cache);
  const physical=p=>LineageMedia.keyFor(p)||p;
  const manifestPaths=new Set(entries.map(en=>physical(en.path)));
  const groups=new Map();
  try {
    for(const req of await cache.keys()){
      const u=new URL(req.url), base=new URL(LineageMedia.mediaBase?LineageMedia.mediaBase+'/':LineageMedia.site);
      const site=new URL(LineageMedia.site);
      const dir=u.origin===base.origin&&u.pathname.startsWith(base.pathname)?base:site;
      if(u.origin!==dir.origin||!u.pathname.startsWith(dir.pathname))continue;
      let path;try{path=decodeURIComponent(u.pathname.slice(dir.pathname.length));}catch{continue;}
      const k=physical(path);
      if(!groups.has(k))groups.set(k,[]);
      groups.get(k).push(req);
    }
  }catch(err){if(client)client.postMessage({type:'reconcile-done',evicted:0,skipped:'cache keys: '+String(err?.message||err)});return;}
  let evicted=0;
  for(const en of entries){
    const key=physical(en.path),requests=groups.get(key);
    if(!en.sha||!requests)continue;
    if(hashes[key]===en.sha)continue;
    let matched=false;
    for(const req of requests){
      const hit=await cache.match(req,{ignoreVary:true});if(!hit)continue;
      if(!hashes[key]&&hit.type!=='opaque'&&await gitBlobSha(await hit.arrayBuffer())===en.sha){matched=true;continue;}
      await cache.delete(req,{ignoreVary:true});evicted++;
    }
    if(matched)hashes[key]=en.sha;else delete hashes[key];
  }
  for(const key of Object.keys(hashes)){
    if(manifestPaths.has(key))continue;
    for(const req of groups.get(key)||[]){await cache.delete(req,{ignoreVary:true});evicted++;}
    delete hashes[key];
  }
  await writeImgHashes(cache, hashes);
  if (client) client.postMessage({ type: 'reconcile-done', evicted });
}

async function readAnimHashes(cache) {
  try {
    const res = await cache.match(ANIM_HASH_KEY);
    if (res) return await res.json();
  } catch (err) {   }
  return {};
}


async function writeAnimHashes(cache, map) {
  try {
    await cache.put(ANIM_HASH_KEY, new Response(JSON.stringify(map), { headers: { 'content-type': 'application/json' } }));
    return true;
  } catch (err) { return false; }
}








async function reconcileAnim(folders, client) {
  const wanted = new Map(folders.filter((e) => Array.isArray(e) && e[1]).map((e) => [e[0], e[1]]));
  const cache = await caches.open(IMG_CACHE);
  const recorded = await readAnimHashes(cache);

  
  
  
  
  let entries;
  try { entries = await cache.keys(); }
  catch (err) {
    if (client) client.postMessage({ type: 'reconcile-anim-done', evicted: 0, skipped: 'keys: ' + (err && err.message || err) });
    return;
  }
  const byFolder = new Map();
  for (const req of entries) {
    let path; try { path = decodeURIComponent(new URL(req.url).pathname); } catch (err) { continue; }  
    const m = path.match(/\/(assets\/(?:anim|classanim)\/[^/]+)\//);
    if (!m) continue;
    if (!byFolder.has(m[1])) byFolder.set(m[1], []);
    byFolder.get(m[1]).push(req);
  }
  async function evictFolder(folder) {
    const reqs = byFolder.get(folder);
    if (!reqs) return 0;
    for (const r of reqs) await cache.delete(r);
    return reqs.length;
  }

  
  
  
  if (!(await writeAnimHashes(cache, recorded))) {
    if (client) client.postMessage({ type: 'reconcile-anim-done', evicted: 0, skipped: '記錄寫不進去,不敢清' });
    return;
  }

  let evicted = 0;
  for (const [folder, sha] of wanted) {
    if (recorded[folder] === sha) continue;   
    evicted += await evictFolder(folder);     
    recorded[folder] = sha;                    
  }
  for (const folder of Object.keys(recorded)) {  
    if (!wanted.has(folder)) { evicted += await evictFolder(folder); delete recorded[folder]; }
  }
  await writeAnimHashes(cache, recorded);
  if (client) client.postMessage({ type: 'reconcile-anim-done', evicted });
}




async function cacheFirst(req, cacheName, event) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit && (cacheName!==IMG_CACHE||hit.type!=='opaque')) return hit;
  if (hit) await cache.delete(req);
  
  
  
  if (cacheName === CODE_CACHE) {
    for (const k of await caches.keys()) {
      if (k === CODE_CACHE || !/^code-/.test(k)) continue;
      const legacy = await (await caches.open(k)).match(req);
      if (legacy) {
        cache.put(req, legacy.clone()).catch(() => {});
        return legacy;
      }
    }
  }
  try {
    const res = await fetch(req);
    if (res && res.status === 200 && res.type !== 'opaque') {
      const saving=cache.put(req,res.clone()).catch(()=>{});
      if(event)event.waitUntil(saving);
    }
    return res;
  } catch (err) {
    const fallback = await cache.match(req);
    if (fallback) return fallback;
    throw err;
  }
}






async function navFirst(e, req) {
  const cache = await caches.open(CODE_CACHE);
  const u = new URL(req.url);
  const putKey = u.origin + u.pathname;
  const netP = fetch(req).then((res) => {
    if (res && res.ok) cache.put(putKey, res.clone()).catch(() => {});
    return res;
  });
  e.waitUntil(netP.catch(() => {}));   

  const cached = await cache.match(req, { ignoreSearch: true })
              || await cache.match(putKey)
              || (/(?:\/|\/index\.html)$/.test(u.pathname)
                  ? await cache.match('index.html') || await cache.match('./') : undefined);
  if (!cached) return netP;            

  const winner = await Promise.race([
    netP.catch(() => null),
    new Promise((resolve) => setTimeout(() => resolve(null), NAV_TIMEOUT_MS)),
  ]);
  return (winner && winner.ok) ? winner : cached;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }

  const sameOrigin = url.origin === self.location.origin;

  if(sameOrigin && url.pathname===new URL('site-config.js',LineageMedia.site).pathname){
    e.respondWith(navFirst(e,req));return;
  }
  if(LineageMedia.active){
    const route=sameOrigin?LineageMedia.route(url.href):null;
    const remote=LineageMedia.mediaBase&&LineageMedia.remoteKey(url.href);
    if(route||remote){
      const target=route?.url||url.href;
      const headers=new Headers();
      if(req.headers.has('range'))headers.set('range',req.headers.get('range'));
      const input=new Request(target,{mode:'cors',credentials:'omit',headers});
      const streaming=headers.has('range')||/\/(?:bgm|sfx)\//.test(new URL(target).pathname);
      e.respondWith((async()=>{
        const res=await (streaming?fetch(input):cacheFirst(input,IMG_CACHE,e));
        return route&&new URL(target).origin!==url.origin
          ?new Response(res.body,{status:res.status,statusText:res.statusText,headers:res.headers}):res;
      })());return;
    }
  }
  
  
  if (sameOrigin && /\/assets\/(?:bgm|sfx)\//.test(url.pathname)) return;

  
  if (sameOrigin && (url.pathname.includes('/assets/') || url.pathname.includes('/art-v3/frames/') || url.pathname.includes('/brace-art/') || url.pathname.includes('/guardring-art/') || url.pathname.includes('/art-fix/'))) {
    e.respondWith(cacheFirst(req, IMG_CACHE,e));
    return;
  }

  
  if (sameOrigin && /\/dimension-map\/(?:terrain\/|(?:idle-meta|strides|areas|teleports)\.json$)/.test(url.pathname)) {
    e.respondWith(url.searchParams.has('g') ? cacheFirst(req,IMG_CACHE,e) : navFirst(e,req));
    return;
  }

  
  const isNav = sameOrigin && (
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    /\.html$/.test(url.pathname)
  );
  if (isNav) {
    e.respondWith(navFirst(e, req));
    return;
  }

  
  const isCodePath = sameOrigin && (
    /\.(?:js|css|webmanifest)$/.test(url.pathname) ||
    /pwa-icon[^/]*\.png$/.test(url.pathname)
  );
  if (isCodePath) {
    e.respondWith(cacheFirst(req, CODE_CACHE));
    return;
  }

  
});
