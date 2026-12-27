/* The worker is registered ONLY inside the current v1.8 game directory. */
'use strict';
importScripts('./asset-cache-core.js');
const core=self.GedouAssetCache, base=self.registration.scope;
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
  if(event.data?.type==='gedou-media-refresh')event.waitUntil(getCatalog(true));
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  // Never cache or intercept HTML, JS, CSS, APIs, navigation, save data or another origin.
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
