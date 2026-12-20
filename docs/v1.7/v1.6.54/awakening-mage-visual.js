import {fieldBattleFrame} from './field-battle-bodies.js?v=3';

const SIZE=128,PIVOT=112;
export function createAwakeningMageVisual(win=window){
 const atlas=new win.Image();
 atlas.decoding='async';
 atlas.src=new URL('./sprite-art/mage-awakening-idle-walk.webp',import.meta.url).href;
 function draw(ctx,facing,pose,x,y,w,h,time=null,feet=y+h){
  if(!atlas.complete||atlas.naturalWidth!==8*SIZE||atlas.naturalHeight!==3*SIZE)return false;
  const f=fieldBattleFrame('メイジ',facing,pose,time);
  const scale=h/45*f.world/105;
  ctx.save();
  try{
   ctx.imageSmoothingEnabled=false;
   ctx.drawImage(atlas,f.col*SIZE,f.stepRow*SIZE,SIZE,SIZE,x+w/2-SIZE/2*scale,feet-PIVOT*scale,SIZE*scale,SIZE*scale);
  }finally{ctx.restore();}
  return true;
 }
 return Object.freeze({draw});
}
