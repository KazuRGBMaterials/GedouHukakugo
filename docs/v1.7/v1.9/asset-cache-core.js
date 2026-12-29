/* GEDOU Ver.1.9 — portable, content-addressed cache for game MEDIA only. */
(function(g){
  'use strict';
  const mediaRe=/\.(?:webp|png|jpe?g|svg|gif|avif|wav|mp3|m4a|ogg|opus|webm|mp4)$/i;
  const types={webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',svg:'image/svg+xml',gif:'image/gif',avif:'image/avif',wav:'audio/wav',mp3:'audio/mpeg',m4a:'audio/mp4',ogg:'audio/ogg',opus:'audio/opus',webm:'video/webm',mp4:'video/mp4'};
  const scopeURL=base=>new URL('./',base);
  const cacheName=base=>'gedou-v18-media-schema1:'+scopeURL(base).pathname;
  const manifestURL=base=>new URL('asset-cache-manifest.json',scopeURL(base));
  const catalogKey=base=>new URL('__gedou_asset_cache__/catalog-v1',scopeURL(base)).href;
  const assetKey=(base,entry)=>new URL('__gedou_asset_cache__/blob-'+entry.sha,scopeURL(base)).href;
  const canonicalPath=(base,path)=>new URL(path,scopeURL(base)).pathname;
  function validateCatalog(data,base){
    if(data?.schema!==1||!Array.isArray(data.entries)||!Array.isArray(data.packs))throw Error('素材一覧の形式が正しくありません');
    const pids=new Set(), paths=new Set(), sizes=new Map();
    const packs=data.packs.map(p=>{
      if(!p||typeof p.id!=='string'||typeof p.label!=='string'||pids.has(p.id))throw Error('素材パックの形式が正しくありません');
      pids.add(p.id);return {id:p.id,label:p.label,description:String(p.description||'')};
    });
    const entries=data.entries.map(e=>{
      const u=new URL(e.path,scopeURL(base));
      if(u.origin!==scopeURL(base).origin||u.search||u.hash||!mediaRe.test(u.pathname)||paths.has(u.pathname)||!Number.isSafeInteger(e.size)||e.size<1||!/^[0-9a-f]{40}$/.test(e.sha)||(e.pack!=null&&!pids.has(e.pack)))throw Error('素材一覧の項目が正しくありません: '+String(e.path));
      if(sizes.has(e.sha)&&sizes.get(e.sha)!==e.size)throw Error('同じ素材IDの容量が一致しません');
      sizes.set(e.sha,e.size);paths.add(u.pathname);return {path:e.path,size:e.size,sha:e.sha,pack:e.pack||null};
    });
    return {schema:1,version:String(data.version||''),packs,entries};
  }
  async function readCatalog(base,{networkFirst=true}={}){
    let cache=null;try{cache=await caches.open(cacheName(base));}catch{}
    if(networkFirst){
      try{
        const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),12000);
        let response;try{response=await fetch(manifestURL(base),{cache:'no-cache',credentials:'same-origin',signal:controller.signal});}finally{clearTimeout(timer);}
        if(!response.ok)throw Error('HTTP '+response.status);
        const data=validateCatalog(await response.json(),base);
        if(cache){try{await cache.put(catalogKey(base),new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}}));}catch{}}
        return {data,online:true};
      }catch(err){
        const saved=cache&&await cache.match(catalogKey(base)).catch(()=>null);
        if(saved)return {data:validateCatalog(await saved.json(),base),online:false};
        throw err;
      }
    }
    const saved=cache&&await cache.match(catalogKey(base)).catch(()=>null);
    if(saved)return {data:validateCatalog(await saved.json(),base),online:false};
    return readCatalog(base);
  }
  function indexCatalog(data,base){return new Map(data.entries.map(e=>[canonicalPath(base,e.path),e]));}
  function uniqueEntries(entries){return [...new Map(entries.map(e=>[e.sha,e])).values()];}
  async function gitBlobSHA(bytes){
    // The repository's Git blob ID, not a raw-file digest.
    const prefix=new TextEncoder().encode('blob '+bytes.byteLength+'\0');
    const all=new Uint8Array(prefix.length+bytes.byteLength);all.set(prefix);all.set(new Uint8Array(bytes),prefix.length);
    const digest=await crypto.subtle.digest('SHA-1',all);
    return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('');
  }
  function mimeFor(entry){return types[entry.path.split('.').at(-1).toLowerCase()]||'application/octet-stream';}
  async function verifiedResponse(entry,response){
    if(response.status!==200||response.headers.has('Content-Range'))throw Error('素材の全体を取得できません（HTTP '+response.status+'）');
    const bytes=await response.arrayBuffer();
    if(bytes.byteLength!==entry.size||await gitBlobSHA(bytes)!==entry.sha)throw Error('素材が更新途中か、破損しています: '+entry.path);
    // Strip the network URL, compression and cookies from the local cached response.
    return new Response(bytes,{status:200,headers:{'Content-Type':mimeFor(entry),'Content-Length':String(entry.size),'Accept-Ranges':'bytes'}});
  }
  function versionedURL(base,entry){
    const url=new URL(entry.path,scopeURL(base));url.searchParams.set('_gedou_sha',entry.sha);return url;
  }
  async function downloadEntry(base,cache,entry,signal){
    const key=assetKey(base,entry);
    if(await cache.match(key))return 'cached';
    if(signal?.aborted)throw new DOMException('Stopped','AbortError');
    const response=await fetch(versionedURL(base,entry),{cache:'no-store',credentials:'same-origin',signal});
    const media=await verifiedResponse(entry,response);
    if(signal?.aborted)throw new DOMException('Stopped','AbortError');
    await cache.put(key,media);return 'downloaded';
  }
  async function rangeResponse(response,header){
    // Safari commonly starts playback with bytes=0-1. Handle single and suffix ranges.
    const m=/^bytes=(\d*)-(\d*)$/i.exec(header.trim());
    if(!m||(!m[1]&&!m[2]))return null;
    const body=await response.blob(), total=body.size;
    let start,end;
    if(m[1]){
      start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),total-1):total-1;
    }else{const suffix=Number(m[2]);start=Math.max(0,total-suffix);end=total-1;}
    if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||start>=total){
      return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total,'Accept-Ranges':'bytes'}});
    }
    const part=body.slice(start,end+1);
    return new Response(part,{status:206,statusText:'Partial Content',headers:{'Content-Type':response.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+start+'-'+end+'/'+total,'Content-Length':String(part.size),'Accept-Ranges':'bytes'}});
  }
  async function inspect(base,data){
    const cache=await caches.open(cacheName(base)), keys=await cache.keys(), current=new Map(uniqueEntries(data.entries).map(e=>[assetKey(base,e),e]));
    const present=new Set(), stale=[];
    let currentBytes=0, staleBytes=0;
    for(const key of keys){
      if(key.url===catalogKey(base))continue;
      if(!key.url.startsWith(new URL('__gedou_asset_cache__/blob-',scopeURL(base)).href))continue;
      const entry=current.get(key.url);
      if(entry){present.add(entry.sha);currentBytes+=entry.size;}
      else {stale.push(key);try{staleBytes+=Number((await cache.match(key))?.headers.get('Content-Length')||0);}catch{}}
    }
    return {cache,present,currentBytes,stale,staleBytes};
  }
  async function removeObsolete(base,data){
    const status=await inspect(base,data);
    await Promise.all(status.stale.map(k=>status.cache.delete(k)));
    return status.stale.length;
  }
  g.GedouAssetCache=Object.freeze({mediaRe,cacheName,manifestURL,catalogKey,assetKey,validateCatalog,readCatalog,indexCatalog,uniqueEntries,gitBlobSHA,verifiedResponse,versionedURL,downloadEntry,rangeResponse,inspect,removeObsolete});
})(globalThis);
