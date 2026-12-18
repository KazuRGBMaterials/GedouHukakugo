const paths=Object.freeze({standing:'standing.webp',slap:'slap.webp',fox:'fox.webp',kyuren:'kyuren.jpeg'});
export function nayutaCutinURL(key){return Object.hasOwn(paths,key)?new URL('./nayuta-cutin/'+paths[key],import.meta.url).href:null;}
export async function loadNayutaCutin(key){const src=nayutaCutinURL(key);if(!src)return null;const im=new Image();im.decoding='async';im.src=src;if(im.decode)await im.decode();else if(!im.complete)await new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject});if(!im.naturalWidth)throw Error('Nayuta image failed '+key);return src;}
