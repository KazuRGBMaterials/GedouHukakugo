// Field-only adapter: use the already-approved current battle bodies.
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
export function fieldBattleFrame(name,facing='S',pose=0,time=null){
 name=aliases[name]??name;
 if(!Object.hasOwn(art,name))return null;
 const [file,native,world,ready]=art[name];
 const col=Math.max(0,directions.indexOf(facing));
 const moving=pose!==0||Number.isFinite(time);
 const t=Number.isFinite(time)?Math.max(time,0):pose*.09;
 const phase=moving?Math.floor(t*12+.0001)%4:0;
 // Row 0 south is the old narrow silhouette; never swap it in when walking.
 const row=ready;
 return {file:'active-chibi-'+file+'.webp',col,row,phase,moving,native,world};
}
export function createFieldBattleBodies(win=window){
 const images=new Map();
 function ensure(name){
  const frame=fieldBattleFrame(name);if(!frame)return null;
  if(!images.has(frame.file)){
   const image=new win.Image();image.decoding='async';
   image.src=new URL('./sprite-art/'+frame.file,import.meta.url).href;
   images.set(frame.file,image);
  }
  return images.get(frame.file);
 }
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false,feet=null}={}){
  if(seated)return false;
  const f=fieldBattleFrame(name,facing,pose,time);if(!f)return false;
  const im=ensure(name);
  if(!im?.complete||im.naturalWidth!==8*SIZE||im.naturalHeight<(f.row+1)*SIZE)return false;
  const scale=h/45*f.world/f.native;
  const left=x+w/2-64*scale,base=Number.isFinite(feet)?feet:y+h*.95;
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
