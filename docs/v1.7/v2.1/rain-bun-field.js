import {fieldStature} from '../v1.6.54/field-stature.js?v=1';
// Rain-only authored 8-way field art, independent of game movement and combat.
const directions=Object.freeze(['S','SE','E','NE','N','NW','W','SW']);
const CW=128,CH=144,FOOT_X=64;
// Opaque sole and head bounds of each authored frame.
const bounds=Array.from({length:5},()=>Array.from({length:8},()=>[118,18]));
// The source Rain is a longer-headed illustration; Mage's approved walk
// sprites are compact chibi art. Match the style without changing the
// selected hair, costume, 40 walk poses or world/foot dimensions.
// Around the bun and face keep more height/widening than the coat and boots.
const HEAD=18,NECK=46,FOOT=118,NEW_NECK=54;
function remapY(y){
 if(y<=HEAD||y>=FOOT)return y;
 if(y<=NECK)return HEAD+(y-HEAD)*(NEW_NECK-HEAD)/(NECK-HEAD);
 return NEW_NECK+(y-NECK)*(FOOT-NEW_NECK)/(FOOT-NECK);
}
function widthScale(y,col){
 const head=col===0||col===4?1.47:1.39;
 const knots=[[0,head],[40,head],[48,1.30],[65,1.28],[83,1.22],[96,1.20],[CH,1.20]];
 for(let i=1;i<knots.length;i++){
  const [a,u]=knots[i-1],[b,v]=knots[i];
  if(y<=b)return u+(v-u)*(y-a)/(b-a);
 }
 return knots.at(-1)[1];
}
// Export the pure mapping for regression checks and reference comparisons.
// Each destination band starts exactly where the prior band ends.
export function rainFieldProportionBand(col,y){
 const top=Math.round(remapY(y)),bottom=Math.round(remapY(y+2));
 const width=CW/widthScale(y+1,col);
 return {srcX:FOOT_X-width/2,srcY:y,srcWidth:width,srcHeight:2,dstY:top,dstHeight:bottom-top};
}
function makeProportionedAtlas(win,image){
 const canvas=win.document?.createElement('canvas');
 if(!canvas)return null;
 canvas.width=8*CW;canvas.height=5*CH;
 const ctx=canvas.getContext('2d');if(!ctx)return null;
 ctx.imageSmoothingEnabled=false;
 // Prepare once on first decode, not on every render. Read only the center
 // of each source frame, keeping transformed pixels within its own cell.
 for(let row=0;row<5;row++)for(let col=0;col<8;col++){
  const x=col*CW,y0=row*CH;
  for(let y=0;y<CH;y+=2){
   const b=rainFieldProportionBand(col,y);
   if(!b.dstHeight)continue;
   ctx.drawImage(image,x+b.srcX,y0+b.srcY,b.srcWidth,b.srcHeight,x,y0+b.dstY,CW,b.dstHeight);
  }
 }
 return canvas;
}

export function rainFieldFrame(facing,time=null,pose=0){
 const index=directions.indexOf(facing);
 const col=index<0?0:index;
 const moving=time!==null||pose!==0;
 const t=Number.isFinite(time)?Math.max(0,time):Math.max(0,Number(pose)||0)*.103;
 const row=moving?1+Math.floor(t/.103+1e-6)%4:0;
 return {col,row,sx:col*CW,sy:row*CH};
}
export function createRainFieldBody(win=window){
 let atlas,proportioned;
 function ensure(){
  if(!atlas){atlas=new win.Image();atlas.decoding='async';atlas.src=new URL('./rain-bun/field.webp',import.meta.url).href;}
  return atlas;
 }
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false,feet=null}={}){
  if(name!=='レイン'||seated)return false;
  const im=ensure();
  if(!im.complete||im.naturalWidth!==8*CW||im.naturalHeight!==5*CH)return false;
  // Use the common visible-body scale and the same planted foot as Mage.
  if(!proportioned)proportioned=makeProportionedAtlas(win,im)||im;
  const {sx,sy,row,col}=rainFieldFrame(facing,time,pose),[foot,head]=bounds[row][col];
  const scale=h/45*fieldStature(name)/(foot-head);
  const floor=Number.isFinite(feet)?feet:y+h;
  ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.drawImage(proportioned,sx,sy,CW,CH,Math.round(x+w/2-FOOT_X*scale),Math.round(floor-foot*scale),Math.round(CW*scale),Math.round(CH*scale));
  ctx.restore();
  return true;
 }
 return Object.freeze({ensure,draw});
}
