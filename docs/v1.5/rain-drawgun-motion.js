import sheet from './event-rain-drawgun.js';
export const DRAW_GUN_MS=560;
let image;
export function warmDrawGun(){if(!image){image=new Image();image.src=sheet;}}
export function drawGunFrame(elapsed){return Math.min(3,Math.max(0,Math.floor(elapsed/140)));}
export function paintDrawGun(ctx,x,y,w,h,frame){if(!image?.complete||image.naturalWidth!==640||image.naturalHeight!==184)return false;const k=Math.min(w/160,h/184),dw=160*k,dh=184*k;ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(image,160*frame,0,160,184,x+(w-dw)/2,y+h-dh,dw,dh);ctx.restore();return true;}
