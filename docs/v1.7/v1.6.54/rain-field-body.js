// Rain-only authored 8-way field art, independent of game movement and combat.
const directions=Object.freeze(['S','SE','E','NE','N','NW','W','SW']);
const CW=128,CH=144,FOOT_X=64,FOOT_Y=118,STAND_HEIGHT=100;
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
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false}={}){
  if(name!=='レイン'||seated)return false;
  const im=ensure();
  if(!im.complete||im.naturalWidth!==8*CW||im.naturalHeight!==5*CH)return false;
  // Match the field Mage's 49.5px visible height at the default 45px avatar box.
  // Only the paint scale changes; preserve the established ground pivot.
  const {sx,sy}=rainFieldFrame(facing,time,pose),scale=h*(49.5/45)/STAND_HEIGHT;
  ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,sx,sy,CW,CH,Math.round(x+w/2-FOOT_X*scale),Math.round(y+h*.95-FOOT_Y*scale),Math.round(CW*scale),Math.round(CH*scale));
  ctx.restore();
  return true;
 }
 return Object.freeze({ensure,draw});
}
