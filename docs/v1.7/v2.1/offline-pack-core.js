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
async function download(base,info,signal,onProgress=()=>{}){
 const {data,blobs,size}=info,c=await caches.open(packCache(base,data.id)),media=await caches.open(g.GedouAssetCache.cacheName(base));let done=0,count=0;
 await putMeta(base,'pending',data);
 const queue=[...blobs.values()];let next=0,failed=null;
 async function fetchOne(e){
  if(signal.aborted||failed)throw new DOMException('中断','AbortError');let a=null,has=false;
  const existing=await c.match(blobKey(base,e.sha));if(existing)try{a=await bytes(existing,e);has=true}catch{await c.delete(blobKey(base,e.sha));}
  if(!a&&mediaRe.test(e.path)){try{a=await bytes(await media.match(g.GedouAssetCache.assetKey(base,e)),e)}catch{}}
  if(!a){let problem;for(const candidate of data.entries.filter(x=>x.sha===e.sha)){if(signal.aborted)throw new DOMException('中断','AbortError');try{const u=new URL(candidate.path,root(base));u.searchParams.set('offline-sha',e.sha);a=await bytes(await fetch(u,{cache:'no-store',signal}),e);break;}catch(err){problem=err;}}if(!a)throw problem||Error('取得失敗：'+e.path);}
  if(signal.aborted)throw new DOMException('中断','AbortError');if(!has)await c.put(blobKey(base,e.sha),new Response(a,{headers:{'Content-Type':'application/octet-stream'}}));
  done+=e.size;count++;onProgress({done,count,total:size,totalCount:blobs.size});
 }
 async function worker(){while(!failed&&!signal.aborted){const e=queue[next++];if(!e)return;try{await fetchOne(e)}catch(err){failed=err;return;}}}
 await Promise.all(Array.from({length:4},()=>worker()));if(failed)throw failed;if(signal.aborted)throw new DOMException('中断','AbortError');
 // Re-read the stored bytes independently before promoting. Never publish a partial pack.
 for(const e of blobs.values()){if(signal.aborted)throw new DOMException('中断','AbortError');await bytes(await c.match(blobKey(base,e.sha)),e);}
 await putMeta(base,'complete-'+data.id,data);await putMeta(base,'active',{id:data.id});const meta=await caches.open(metaCache(base));await meta.delete(metaKey(base,'pending'));return data;
}
async function remove(base,id){const cur=await active(base),meta=await caches.open(metaCache(base));await caches.delete(packCache(base,id));await meta.delete(metaKey(base,'complete-'+id));const p=await readMeta(base,'pending');if(p?.id===id)await meta.delete(metaKey(base,'pending'));if(cur?.id===id){const rest=await manifests(base);if(rest.length)await putMeta(base,'active',{id:rest.at(-1).id});else await meta.delete(metaKey(base,'active'));}}
g.GedouOffline=Object.freeze({scope,root,packCache,metaCache,metaKey,blobKey,validate,typeFor,bytes,readMeta,putMeta,active,complete,manifests,startURL,manifest,download,remove,goodId});
})(globalThis);
