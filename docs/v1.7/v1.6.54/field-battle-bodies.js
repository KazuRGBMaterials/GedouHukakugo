import {fieldStature} from './field-stature.js?v=1';
// Field-only body adapter. Ordinary exploration uses neutral poses and real strides; combat art stays separate.
const directions=['S','SE','E','NE','N','NW','W','SW'];
const aliases=Object.freeze({'M-AGE':'メイジ','MAGE':'メイジ','社会的責任担当':'タチバナ','カクリ':'空絶のカクリ','ＣＡＧＥ':'CAGE'});
// Names, native standing height, previous intended field height, and ready row.
const art=Object.freeze({
 'メイジ':['mage',105,49.5,1],
 'ロザ':['roza',104,47,1],
 'タチバナ':['tachibana',104,47,0],
 'ジェシカ':['jessica',104,46,0],
 'CAGE':['cage',104,48,0],
 '空絶のカクリ':['kakuri',104,47,0]
});
const SIZE=128,PIVOT=112;
const natural=Object.freeze({'メイジ':'mage-field-idle-walk.webp','ロザ':'roza-field-idle-walk.webp'});
const walkingRows=[1,0,2,0];
export function fieldBattleFrame(name,facing='S',pose=0,time=null){
 name=aliases[name]??name;
 if(!Object.hasOwn(art,name))return null;
 const [file,native,backup,ready]=art[name];
 const col=Math.max(0,directions.indexOf(facing));
 const moving=pose!==0||Number.isFinite(time);
 const t=Number.isFinite(time)?Math.max(time,0):pose*.09;
 const phase=moving?Math.floor(t*12+.0001)%4:0;
 // Row 0 south is the old narrow silhouette; never swap it in when walking.
 const row=ready;
 return {canonical:name,file:'active-chibi-'+file+'.webp',natural:natural[name],col,row,stepRow:moving?walkingRows[Math.floor(t*10+.0001)%4]:0,phase,moving,native,world:fieldStature(name,backup)};
}
export function createFieldBattleBodies(win=window){
 const images=new Map();
 function imageFor(file){
  if(!file)return null;
  if(!images.has(file)){
   const image=new win.Image();image.decoding='async';
   image.src=new URL('./sprite-art/'+file,import.meta.url).href;
   images.set(file,image);
  }
  return images.get(file);
 }
 function ensure(name){
  const frame=fieldBattleFrame(name);
  if(!frame)return null;
  const authored=imageFor(frame.natural);
  const action=imageFor(frame.file);
  return authored||action;
 }
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false,feet=null,combat=false}={}){
  if(seated)return false;
  const f=fieldBattleFrame(name,facing,pose,time);if(!f)return false;
  const action=imageFor(f.file),walk=combat?null:imageFor(f.natural),base=Number.isFinite(feet)?feet:y+h;
  if(walk?.complete&&walk.naturalWidth===8*SIZE&&walk.naturalHeight===3*SIZE){
   const scale=h/45*f.world/105;
   ctx.save();
   try{
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(walk,f.col*SIZE,f.stepRow*SIZE,SIZE,SIZE,x+w/2-64*scale,base-PIVOT*scale,SIZE*scale,SIZE*scale);
   }finally{ctx.restore();}
   return true;
  }
  // A natural atlas is never replaced by a battle-ready pose mid-exploration.
  if(f.natural&&!combat)return false;
  const im=action;
  if(!im?.complete||im.naturalWidth!==8*SIZE||im.naturalHeight<(f.row+1)*SIZE)return false;
  const scale=h/45*f.world/f.native;
  const left=x+w/2-64*scale;
  const top=base-PIVOT*scale,sx=f.col*SIZE,sy=f.row*SIZE;
  const blit=(ox,oy,sw,sh,dx,dy)=>ctx.drawImage(im,sx+ox,sy+oy,sw,sh,left+(ox+dx)*scale,top+(oy+dy)*scale,sw*scale,sh*scale);
  const phase=[0,1,0,-1][f.phase];
  ctx.save();
  try{
   ctx.imageSmoothingEnabled=false;
   if(!phase)blit(0,0,SIZE,SIZE,0,0);
   else{
    // Only split the boots. Keep the approved head/torso dimensions and the planted foot fixed.
    const below=89,leftRaise=phase>0?-2:0,rightRaise=phase<0?-2:0;
    blit(0,below,64,SIZE-below,-Math.abs(leftRaise),leftRaise);
    blit(64,below,64,SIZE-below,Math.abs(rightRaise),rightRaise);
    blit(0,0,SIZE,below+1,0,0);
   }
  }finally{ctx.restore();}
  return true;
 }
 return Object.freeze({ensure,draw});
}
