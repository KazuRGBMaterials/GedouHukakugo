import {fieldStature} from './field-stature.js?v=1';
// Rain-only authored 8-way field art, independent of game movement and combat.
const directions=Object.freeze(['S','SE','E','NE','N','NW','W','SW']);
const CW=128,CH=144,FOOT_X=64;
// Opaque sole and head bounds of each authored frame.
const bounds=[[[118, 19], [118, 19], [118, 20], [118, 20], [118, 19], [118, 19], [118, 20], [118, 20]], [[118, 16], [118, 18], [118, 23], [118, 19], [118, 17], [118, 19], [118, 19], [118, 19]], [[118, 16], [118, 20], [118, 23], [118, 19], [118, 19], [118, 23], [118, 20], [118, 19]], [[118, 16], [118, 20], [118, 23], [118, 19], [118, 19], [118, 19], [118, 19], [118, 19]], [[118, 16], [118, 20], [118, 23], [118, 25], [118, 18], [118, 20], [118, 22], [118, 19]]];
export function rainFieldFrame(facing,time=null,pose=0){
 const index=directions.indexOf(facing);
 const col=index<0?0:index;
 const moving=time!==null||pose!==0;
 const t=Number.isFinite(time)?Math.max(0,time):Math.max(0,Number(pose)||0)*.103;
 const row=moving?1+Math.floor(t/.103+1e-6)%4:0;
 return {col,row,sx:col*CW,sy:row*CH};
}
export function createRainFieldBody(win=window){
 let atlas;
 function ensure(){
  if(!atlas){atlas=new win.Image();atlas.decoding='async';atlas.src=new URL('./rain-field-body.webp',import.meta.url).href;}
  return atlas;
 }
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false,feet=null}={}){
  if(name!=='レイン'||seated)return false;
  const im=ensure();
  if(!im.complete||im.naturalWidth!==8*CW||im.naturalHeight!==5*CH)return false;
  // Use the common visible-body scale and the same planted foot as Mage.
  const {sx,sy,row,col}=rainFieldFrame(facing,time,pose),[foot,head]=bounds[row][col];
  const scale=h/45*fieldStature(name)/(foot-head);
  const floor=Number.isFinite(feet)?feet:y+h;
  ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,sx,sy,CW,CH,Math.round(x+w/2-FOOT_X*scale),Math.round(floor-foot*scale),Math.round(CW*scale),Math.round(CH*scale));
  ctx.restore();
  return true;
 }
 return Object.freeze({ensure,draw});
}
