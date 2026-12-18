// Author-provided original image bytes, independently loaded after battle ready.
const specs={standing:[4,'image/jpeg'],analyzer:[3,'image/jpeg'],core:[3,'image/jpeg'],blood:[3,'image/webp']};
export async function loadRainCutin(key){
 const spec=specs[key];if(!spec)return null;
 const parts=await Promise.all(Array.from({length:spec[0]},async(_,i)=>{const r=await fetch(new URL('./rain-cutin/'+key+'/'+i+'.b64',import.meta.url));if(!r.ok)throw Error('Rain cutin '+r.status);return atob((await r.text()).trim());}));
 const bytes=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let offset=0;
 for(const part of parts){for(let i=0;i<part.length;i++)bytes[offset++]=part.charCodeAt(i);}
 const src=URL.createObjectURL(new Blob([bytes],{type:spec[1]})),im=new Image();im.src=src;
 try{if(im.decode)await im.decode();else if(!im.complete)await new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject;});return {src,image:im};}catch(e){URL.revokeObjectURL(src);throw e;}
}
