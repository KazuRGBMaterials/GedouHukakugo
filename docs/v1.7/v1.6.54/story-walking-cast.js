import {fieldFrameUrl,walkNames} from '../v1.6.46/walk-art.js?v=1';
import {createFieldAuthored} from '../v1.6.51/field-authored.js?v=3';
import {createFieldBattleBodies} from './field-battle-bodies.js?v=3';
import {createRainFieldBody} from './rain-field-body.js?v=3';
import {createAwakeningMageVisual} from './awakening-mage-visual.js?v=1';

const directions=['S','SE','E','NE','N','NW','W','SW'];
const walkers=new Set(walkNames);
const alias=Object.freeze({'M-AGE':'メイジ','MAGE':'メイジ','那由他':'那由多','社会的責任担当':'タチバナ','カクリ':'空絶のカクリ'});
const main=['メイジ','レイン','ロザ','那由多','ジェシカ','タチバナ','ナナシ','ネームレス','アルゲノン','ヘルオル','空絶のカクリ'];
export function createStoryWalkingCast(win=window){
 const bodies=createFieldBattleBodies(win),rain=createRainFieldBody(win);
 const authored=createFieldAuthored(win,{stableHeight:true}),awake=createAwakeningMageVisual(win);
 const fieldFrames=new Map();
 const frameFor=(name,facing)=>{
  const col=Math.max(0,directions.indexOf(facing)),key=name+'|'+col;
  if(!fieldFrames.has(key)){const im=new win.Image();im.decoding='async';im.src=fieldFrameUrl(name,col,0);fieldFrames.set(key,im);}
  return fieldFrames.get(key);
 };
 // Reuse the field artwork and its aspect, height ratios and foot anchor.
 function draw(ctx,name,{facing='S',x,feet,boxHeight,awakening=false}){
  name=alias[name]||name;
  const w=boxHeight*32/45,y=feet-boxHeight,left=x-w/2,opts={feet};
  if(awakening&&name==='メイジ'&&awake.draw(ctx,facing,0,left,y,w,boxHeight,null,feet))return true;
  if(bodies.draw(ctx,name,facing,0,left,y,w,boxHeight,null,opts)||
     rain.draw(ctx,name,facing,0,left,y,w,boxHeight,null,opts)||
     authored.draw(ctx,name,facing,0,left,y,w,boxHeight,null,opts))return true;
  if(win.GedouMobArt?.draw(name,facing,0,left,y,w,boxHeight,ctx))return true;
  if(!walkers.has(name))return false;
  const im=frameFor(name,facing);
  if(!im.complete||!im.naturalWidth)return false;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(im,left,y,w,boxHeight);ctx.restore();
  return true;
 }
 function warm(){
  for(const n of main)bodies.ensure(n);
  rain.ensure();
  // Fetch the authored sheets before switching away from the stable fallback.
  const dummy=win.document.createElement('canvas');dummy.width=120;dummy.height=120;
  const ctx=dummy.getContext('2d');
  authored.ensure().then(()=>{if(ctx)for(const n of main)authored.draw(ctx,n,'S',0,44,20,32,45,null,{feet:65});});
 }
 return Object.freeze({draw,warm});
}

