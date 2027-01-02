/* Detached download subsystem: independent immutable offline pack. */
(function(g){'use strict';
const prefix='gedou-v21-offline-v1:', mediaRe=/\.(?:webp|png|jpe?g|svg|gif|avif|wav|mp3|m4a|ogg|opus|webm|mp4)$/i;
const scope=base=>new URL('./',base), root=base=>new URL('../../',scope(base)), packCache=(base,id)=>prefix+scope(base).pathname+':'+id, metaCache=base=>prefix+scope(base).pathname+':meta', metaKey=(base,key)=>new URL('__offline_meta__/'+key,scope(base)).href, blobKey=(base,sha)=>new URL('__offline_blob__/'+sha,scope(base)).href;
const goodId=id=>typeof id==='string'&&/^[a-z0-9-]{8,80}$/.test(id);
function validate(data){
 if(data?.schema!==1||!goodId(data.id)||!Number.isInteger(data.timelineRev)||!Array.isArray(data.entries)||!data.entries.length)throw Error('オフライン一覧の形式が正しくありません。');
 const paths=new Set(),blobs=new Map();let size=0;
 for(const e of data.entries){if(!e||typeof e.path!=='string'||!/^[-\w./]+$/.test(e.path)||e.path.startsWith('/')||e.path.split('/').some(x=>!x||x==='.'||x==='..')||paths.has(e.path)||!Number.isSafeInteger(e.size)||e.size<0||!/^[0-9a-f]{40}$/.test(e.sha))throw Error('オフライン一覧に不正な項目があります。');paths.add(e.path);if(blobs.has(e.sha)&&blobs.get(e.sha).size!==e.size)throw Error('素材の容量が一致しません。');if(!blobs.has(e.sha)){blobs.set(e.sha,e);size+=e.size;}}
 for(const f of ['two-part-index.html','two-part-story.html','two-part-yard.html','two-part-encounter.html','field-story-fit.html'])if(!paths.has('v1.7/v2.1/'+f))throw Error('本編起動ファイルが不足しています。');
 return {data,paths:new Map(data.entries.map(e=>[e.path,e])),blobs,size};
}
const typeFor=p=>({html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',svg:'image/svg+xml',webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',avif:'image/avif',wav:'audio/wav',mp3:'audio/mpeg',m4a:'audio/mp4',ogg:'audio/ogg',opus:'audio/ogg',mp4:'video/mp4',webm:'video/webm'}[p.split('.').pop().toLowerCase()]||'application/octet-stream');
async function bytes(response,entry){if(!response||!response.ok)throw Error('取得できません：'+entry.path);const a=await response.arrayBuffer();if(a.byteLength!==entry.size)throw Error('容量不一致：'+entry.path);const header=new TextEncoder().encode('blob '+a.byteLength+'\0'),raw=new Uint8Array(header.length+a.byteLength);raw.set(header);raw.set(new Uint8Array(a),header.length);const h=[...new Uint8Array(await crypto.subtle.digest('SHA-1',raw))].map(x=>x.toString(16).padStart(2,'0')).join('');if(h!==entry.sha)throw Error('内容検証に失敗：'+entry.path);return a;}
async function readMeta(base,key){const c=await caches.open(metaCache(base)),r=await c.match(metaKey(base,key));return r?await r.json():null;}
async function putMeta(base,key,data){const c=await caches.open(metaCache(base));await c.put(metaKey(base,key),new Response(JSON.stringify(data),{headers:{'Content-Type':'application/json'}}));}
async function active(base){const m=await readMeta(base,'active');return goodId(m?.id)?m:null;}
async function complete(base,id){if(!goodId(id))return null;const m=await readMeta(base,'complete-'+id);return m&&m.id===id?validate(m):null;}
async function manifests(base){const c=await caches.open(metaCache(base)),a=[];for(const r of await c.keys()){const k=new URL(r.url).pathname.split('/').pop();if(k.startsWith('complete-')){try{const d=await readMeta(base,k);if(d)a.push(validate(d).data)}catch{}}}return a;}
const startURL=(base,id)=>new URL('__offline__/'+id+'/v1.7/v2.1/two-part-index.html',scope(base)).href;
async function manifest(base){const r=await fetch(new URL('offline-pack-manifest.json',scope(base)),{cache:'no-store'});if(!r.ok)throw Error('オフライン一覧を取得できません。');return validate(await r.json());}
// All mutating operations share one exclusive origin/scope lock. Old browsers
// without Web Locks can still open existing immutable packs, but cannot risk
// racing another tab's CacheStorage mutations or deleting the active version.
const lockAvailable=()=>typeof g.navigator?.locks?.request==='function';
const lockName=base=>prefix+scope(base).pathname+':write';
const abortError=()=>new DOMException('中断','AbortError');
async function mutate(base,signal,work){
 if(!lockAvailable())throw Error('このブラウザーは保存版の安全な更新・削除に対応していません。ブラウザーを更新してください。');
 if(signal?.aborted)throw abortError();
 return g.navigator.locks.request(lockName(base),{mode:'exclusive',ifAvailable:true},async lock=>{
  if(!lock)throw Error('別のタブで保存版の更新・削除中です。完了後に再試行してください。');
  if(signal?.aborted)throw abortError();
  return work();
 });
}
async function pendings(base){
 const c=await caches.open(metaCache(base)),all=new Map();
 for(const r of await c.keys()){
  const key=new URL(r.url).pathname.split('/').pop();
  if(key!=='pending'&&!key.startsWith('pending-'))continue;
  try{const p=validate(await readMeta(base,key)).data;if(key==='pending'||key==='pending-'+p.id)all.set(p.id,p);}catch{}
 }
 const done=new Set((await manifests(base)).map(x=>x.id));
 return [...all.values()].filter(x=>!done.has(x.id));
}
async function clearPending(base,id){
 const meta=await caches.open(metaCache(base));
 await meta.delete(metaKey(base,'pending-'+id));
 const p=await readMeta(base,'pending');
 if(p?.id===id)await meta.delete(metaKey(base,'pending'));
}
async function cacheSources(base,info){
 const names=await caches.keys(),target=packCache(base,info.data.id),stem=prefix+scope(base).pathname+':';
 const activeID=(await active(base))?.id,oldNames=names.filter(n=>n!==target&&n.startsWith(stem)&&goodId(n.slice(stem.length)));
 oldNames.sort((a,b)=>Number(b===packCache(base,activeID))-Number(a===packCache(base,activeID)));
 const openKeys=async name=>{
  if(!names.includes(name))return null;
  const cache=await caches.open(name),keys=new Set((await cache.keys()).map(x=>x.url));
  return {cache,keys};
 };
 const current=await openKeys(target),old=[];
 for(const name of oldNames){const source=await openKeys(name);if(source)old.push(source);}
 const media=await openKeys(g.GedouAssetCache.cacheName(base));
 // A shared SHA may appear under a different path or extension in the new manifest.
 const mediaSHA=new Set(info.data.entries.filter(e=>mediaRe.test(e.path)).map(e=>e.sha));
 return {current,old,media,mediaSHA};
}
function reusableCandidates(base,e,sources){
 const key=blobKey(base,e.sha),result=sources.old.filter(x=>x.keys.has(key)).map(x=>({cache:x.cache,key}));
 if(sources.media&&sources.mediaSHA.has(e.sha)){
  const key=g.GedouAssetCache.assetKey(base,e);
  if(sources.media.keys.has(key))result.push({cache:sources.media.cache,key});
 }
 return result;
}
// Presence is only a preliminary estimate: download verifies SHA and size and
// falls back to network when candidates are missing/corrupt. Copies still consume
// space in the new immutable pack; no cross-pack linkage or dedup assumption.
async function estimate(base,info){
 const sources=await cacheSources(base,info);let present=0,reusable=0,transfer=0;
 for(const e of info.blobs.values()){
  if(sources.current?.keys.has(blobKey(base,e.sha)))present+=e.size;
  else if(reusableCandidates(base,e,sources).length)reusable+=e.size;
  else transfer+=e.size;
 }
 return {total:info.size,present,reusable,transfer,writeBytes:info.size-present};
}
async function download(base,info,signal,onProgress=()=>{}){
 return mutate(base,signal,async()=>{
 const {data,blobs,size}=info,sources=await cacheSources(base,info),c=await caches.open(packCache(base,data.id));
 let done=0,count=0,network=0,reused=0;
 // Preserve older resumable packs and legacy pending metadata. The latter
 // remains readable by earlier versions; the new code tracks one key per ID.
 const legacy=await readMeta(base,'pending');
 if(legacy&&legacy.id!==data.id){try{const v=validate(legacy).data;await putMeta(base,'pending-'+v.id,v);}catch{}}
 await putMeta(base,'pending-'+data.id,data);await putMeta(base,'pending',data);
 const queue=[...blobs.values()],paths=new Map();for(const e of data.entries){if(!paths.has(e.sha))paths.set(e.sha,[]);paths.get(e.sha).push(e);}
 let next=0,failed=null;
 function check(){if(signal.aborted||failed)throw abortError();}
 async function fetchOne(e){
  check();let a=null,has=false,fromNetwork=false;
  const key=blobKey(base,e.sha),existing=await c.match(key);
  if(existing)try{a=await bytes(existing,e);has=true;}catch{
   // A corrupted active pack is not deleted wholesale or unpublished. Repair
   // the bad blob by overwriting only after verified bytes are available.
  }
  if(!a)for(const source of reusableCandidates(base,e,sources)){
   check();
   try{a=await bytes(await source.cache.match(source.key),e);break;}catch{/* Never delete or rewrite another pack or the separate media cache. */}
  }
  if(!a){
   let problem;
   for(const candidate of paths.get(e.sha)){
    check();try{
     const u=new URL(candidate.path,root(base));u.searchParams.set('offline-sha',e.sha);
     a=await bytes(await fetch(u,{cache:'no-store',signal}),e);fromNetwork=true;break;
    }catch(err){problem=err;}
   }
   if(!a){check();throw problem||Error('取得失敗：'+e.path);}
  }
  check();if(!has)await c.put(key,new Response(a,{headers:{'Content-Type':'application/octet-stream'}}));
  if(fromNetwork)network+=e.size;else if(!has)reused+=e.size;
  done+=e.size;count++;onProgress({done,count,total:size,totalCount:blobs.size,network,reused});
 }
 async function worker(){while(!failed&&!signal.aborted){const e=queue[next++];if(!e)return;try{await fetchOne(e);}catch(err){if(!failed)failed=err;return;}}}
 await Promise.all(Array.from({length:4},()=>worker()));if(failed)throw failed;check();
 // Re-read every stored byte independently before promotion. Old active and
 // completed pack metadata are not touched during transfer or verification.
 for(const e of blobs.values()){check();await bytes(await c.match(blobKey(base,e.sha)),e);}
 check();await putMeta(base,'complete-'+data.id,data);
 // A previously opened, stale title may still request an earlier manifest.
 // Do not downgrade a genuinely newer timeline; same-timeline release IDs
 // are compared against the current manifest before active is changed.
 const prior=await active(base),priorInfo=prior&&await complete(base,prior.id);
 let promote=!priorInfo||prior.id===data.id||priorInfo.data.timelineRev<data.timelineRev;
 if(!promote&&priorInfo.data.timelineRev===data.timelineRev){
  try{promote=(await manifest(base)).data.id===data.id;}catch{/* Keep the existing active version if current release cannot be confirmed. */}
 }
 check();if(promote)await putMeta(base,'active',{id:data.id});
 await clearPending(base,data.id);
 return data;
 });
}
async function remove(base,id){
 if(!goodId(id))throw Error('削除対象が正しくありません。');
 return mutate(base,null,async()=>{
 const cur=await active(base),meta=await caches.open(metaCache(base));
 // Choose another *verified* completed version before deleting the active one.
 // Deleting a non-active pack leaves the active pointer and all other stores intact.
 if(cur?.id===id){
  const rest=(await manifests(base)).filter(x=>x.id!==id).sort((a,b)=>b.timelineRev-a.timelineRev);
  let replacement=null;
  for(const d of rest){
   try{const c=await caches.open(packCache(base,d.id));for(const e of validate(d).blobs.values())await bytes(await c.match(blobKey(base,e.sha)),e);replacement=d;break;}catch{}
  }
  if(replacement)await putMeta(base,'active',{id:replacement.id});else await meta.delete(metaKey(base,'active'));
 }
 await caches.delete(packCache(base,id));await meta.delete(metaKey(base,'complete-'+id));await clearPending(base,id);
 });
}
g.GedouOffline=Object.freeze({scope,root,packCache,metaCache,metaKey,blobKey,validate,typeFor,bytes,readMeta,putMeta,active,complete,manifests,startURL,manifest,download,remove,goodId,pendings,estimate,lockAvailable});
})(globalThis);
