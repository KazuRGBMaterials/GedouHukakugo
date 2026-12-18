import mage from './event-mage.js';
import rain from './event-rain.js';
import roza from './event-roza.js';
import nayuta from './event-nayuta.js';
// Approved 2026-12-13. 4 columns × 2 rows, 160 × 184 px per cell.
// Transparent derivatives; all source frames retain the original design.
const urls={'メイジ':mage,'レイン':rain,'ロザ':roza,'那由多':nayuta};
const images=new Map();
const phases={'メイジ':0,'レイン':390,'ロザ':770,'那由多':1150};
export const eventNames=Object.keys(urls);
export function hasEventSprite(n){return Object.hasOwn(urls,n)}
export function warmEventSprites(){for(const n of eventNames){if(images.has(n))continue;const im=new Image();im.src=urls[n];images.set(n,im)}}
export function idleFrame(n,t=0){
 const phase=((Math.max(0,t)+phases[n])%2440);
 // Eight unique frames with a short neutral hold. No animation state shared across actors.
 return Math.min(7,Math.floor(Math.max(0,phase-1000)/180));
}
export function paintEventSprite(ctx,n,x,y,w,h,t=0,flip=1){
 const im=images.get(n);if(!im?.complete||im.naturalWidth!==640||im.naturalHeight!==368)return false;
 const f=idleFrame(n,t),s=Math.min(w/160,h/184),dw=160*s,dh=184*s;
 ctx.save();ctx.translate(x+w/2,y+h);ctx.scale(flip<0?-1:1,1);ctx.imageSmoothingEnabled=false;
 ctx.drawImage(im,f%4*160,Math.floor(f/4)*184,160,184,-dw/2,-dh,dw,dh);ctx.restore();return true;
}
