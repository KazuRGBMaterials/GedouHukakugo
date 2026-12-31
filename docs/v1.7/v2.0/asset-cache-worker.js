/* The worker is registered ONLY inside the current v2.0 game directory. */
'use strict';
importScripts('./asset-cache-core.js','./offline-pack-core.js');
const core=self.GedouAssetCache, base=self.registration.scope;
const offline=self.GedouOffline, offlinePrefix=new URL('__offline__/',base).pathname, repoRoot=offline.root(base).pathname;
const offlineInfo=new Map();
function parseOffline(u){if(u.origin!==new URL(base).origin||!u.pathname.startsWith(offlinePrefix))return null;const rest=u.pathname.slice(offlinePrefix.length),i=rest.indexOf('/');if(i<0)return null;const id=rest.slice(0,i),path=rest.slice(i+1);return offline.goodId(id)?{id,path}:null;}
function missingOffline(req,id,path){if(req.mode==='navigate')return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><h1>保存版を開けません</h1><p>本編オフラインパックが未完了か、データが消えています。通信を戻し、正式トップから本編を再ダウンロードしてください。セーブデータは変更しません。</p><p><a href="'+new URL('two-part-index.html',base).href+'">正式トップ（オンライン）</a></p>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});return new Response('Offline pack missing: '+String(path),{status:503});}
async function offlineResponse(request,{id,path}){
  if(request.method!=='GET')return new Response('Offline only',{status:405});
  // Never use network for an offline namespace, even when online.
  let info=offlineInfo.get(id);if(!info){try{info=await offline.complete(base,id);if(info)offlineInfo.set(id,info);}catch{}}
  const e=info?.paths.get(path);if(!e)return missingOffline(request,id,path);
  const cache=await caches.open(offline.packCache(base,id)),hit=await cache.match(offline.blobKey(base,e.sha));if(!hit)return missingOffline(request,id,path);
  const h=new Headers({'Content-Type':offline.typeFor(path),'Content-Length':String(e.size),'Cache-Control':'no-store','Accept-Ranges':'bytes'});
  if(path.endsWith('.html'))h.set('Content-Security-Policy',"default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'; connect-src 'self' blob: data:; img-src 'self' data: blob:; media-src 'self' data: blob:; frame-src 'self' blob: data:; object-src 'none';");
  const response=new Response(hit.body,{headers:h});
  const range=request.headers.get('Range');if(range){const r=await core.rangeResponse(response,range);if(r)return r;}
  return response;
}
let catalog=null, catalogAt=0, inFlight=null;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function getCatalog(force=false){
  if(inFlight)return inFlight;
  if(!force&&catalogAt&&Date.now()-catalogAt<60000)return catalog;
  inFlight=core.readCatalog(base).then(result=>{
    catalog=core.indexCatalog(result.data,base);catalogAt=Date.now();return catalog;
  }).catch(()=>{catalogAt=Date.now();return catalog;}).finally(()=>{inFlight=null;});
  return inFlight;
}
self.addEventListener('message',event=>{
  if(event.data?.type==='gedou-offline-refresh'){offlineInfo.clear();return;}
  if(event.data?.type==='gedou-media-refresh')event.waitUntil(getCatalog(true));
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  const pinned=parseOffline(url);if(pinned){event.respondWith(offlineResponse(request,pinned));return;}
  const ref=parseOffline(new URL(request.referrer||base));
  if(ref){if(url.origin!==new URL(base).origin||!url.pathname.startsWith(repoRoot)){event.respondWith(new Response('Offline mode: network unavailable',{status:503}));return;}
   const path=url.pathname.slice(repoRoot.length);if(request.mode==='navigate'){event.respondWith(Response.redirect(new URL('__offline__/'+ref.id+'/'+path+url.search,base),302));return;}event.respondWith(offlineResponse(request,{id:ref.id,path}));return;}
  // Explicit offline pack download must retrieve current server bytes, not the old media catalog.
  if(url.searchParams.has('offline-sha'))return;
  // Online pages continue the existing MEDIA-only cache; no changes to their navigation.
  if(request.method!=='GET'||url.origin!==new URL(base).origin)return;
  if(request.mode==='navigate'){
    // Refresh the catalog before any media lookups from a new top-level game page.
    // The actual HTML navigation still uses the browser/network normally.
    if(url.href.startsWith(base)&&request.destination==='document')event.waitUntil(getCatalog(true));
    return;
  }
  if(!core.mediaRe.test(url.pathname))return;
  event.respondWith((async()=>{
    let entry;
    try{entry=(await getCatalog())?.get(url.pathname);}catch{}
    if(!entry)return fetch(request);
    let cache;
    try{
      cache=await caches.open(core.cacheName(base));
      const hit=await cache.match(core.assetKey(base,entry));
      if(hit){
        const range=request.headers.get('Range');
        if(range){
          const response=await core.rangeResponse(hit,range);
          if(response)return response;
        }else return hit;
      }
    }catch{}
    // On a first, partial audio request, let streaming start immediately from the network.
    // Only save intact 200 responses; predownload provides fully cached seek/range playback.
    const versioned=new Request(core.versionedURL(base,entry),{method:'GET',headers:request.headers,credentials:'same-origin',cache:'no-cache',redirect:'follow'});
    const response=await fetch(versioned);
    if(cache&&response.status===200&&!request.headers.has('Range')&&!response.headers.has('Content-Range')){
      event.waitUntil(core.verifiedResponse(entry,response.clone()).then(media=>cache.put(core.assetKey(base,entry),media)).catch(()=>{}));
    }
    return response;
  })());
});
