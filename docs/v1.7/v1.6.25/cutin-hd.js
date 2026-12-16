// Unmodified Drive PNG bytes, transported in independently fetchable base64 chunks.
const cache=new Map();
export const mageSources=Object.freeze({"mage-red":{parts:16,drive:"1M1ecHq24inwhfFs5pCSIm6GnQ2JGpLlq"},"mage-jump":{parts:16,drive:"1DlwrU-NuuCoWFMfGGKphBcbOMa0jZjHK"}});
export function preloadMageArt(key){
 if(!mageSources[key])return Promise.resolve(null);
 if(cache.has(key))return cache.get(key);
 const work=(async()=>{
  const files=Array.from({length:mageSources[key].parts},(_,i)=>new URL("./cutin-hd/"+key+"/"+String(i).padStart(2,"0")+".b64",import.meta.url));
  const parts=[];for(let i=0;i<files.length;i+=3){parts.push(...await Promise.all(files.slice(i,i+3).map(async u=>{const r=await fetch(u);if(!r.ok)throw Error("cutin part "+r.status);return atob((await r.text()).trim())})));}
  const bytes=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let offset=0;
  for(const part of parts){for(let i=0;i<part.length;i++)bytes[offset++]=part.charCodeAt(i);}
  if(bytes[0]!==137||bytes[1]!==80||bytes[2]!==78||bytes[3]!==71)throw Error("invalid PNG");
  const src=URL.createObjectURL(new Blob([bytes],{type:"image/png"}));const im=new Image();im.src=src;
  try{await im.decode();return {src,image:im};}catch(e){URL.revokeObjectURL(src);throw e;}
 })().catch(e=>{console.warn("HD cutin unavailable",key,e);cache.delete(key);return null;});
 cache.set(key,work);return work;
}
