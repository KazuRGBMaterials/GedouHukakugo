// V1.5 battle motion artwork. No battle state mutation, timing/rules, or damage logic.
// Four poses: anticipation, execution, follow-through, return. Original actor art retained.
import {battleGraphics as originalCast} from '../v1.4/scene-art.js?v=1';
import {battleGraphics as smallCast} from './scene-art.js?v=16';
import {fieldSpriteUrl as oldBody} from '../v1.4/walk-art.js?v=4';
import {fieldSpriteUrl as childBody} from './walk-art.js?v=3';
const keep=new Set(['メイジ','ナナシ','ネームレス']);
const moves=new Set(['quick','heavy','fire','jumpSlash','guard','dodge','jump','move','analyzer']);
const gunNames=new Set(['レイン','ヘルオル','監視兵','追撃隊','先遣隊','幹部1']);
const bladeNames=new Set(['メイジ','ロザ','ナナシ','追手','武人','敵']);
const direction=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]];
const cache=new WeakMap();
const point=(x,y)=>`${x.toFixed(1)},${y.toFixed(1)}`;
const path=(d,fill,stroke='#172133',sw=.9)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line=(a,b,c,w)=>path(`M${point(...a)}L${point(...b)}`,'none',c,w);
const circle=(x,y,r,f,s='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width=".8"/>`;
const shape=(points,fill,stroke='#172133')=>path('M'+points.map(p=>point(...p)).join('L')+'Z',fill,stroke);
export function supportsMotion(action){return moves.has(action)}
export function motionFrames(action){
 const timing=action==='fire'?520:action==='heavy'?440:action==='jumpSlash'?420:action==='move'?240:360;
 const maps={quick:[[-2,0],[5,0],[3,0],[0,0]],heavy:[[-3,-6],[7,7],[3,3],[0,0]],fire:[[-1,-3],[0,2],[0,-2],[0,0]],jumpSlash:[[-2,-9],[5,-6],[3,1],[0,0]],guard:[[0,3],[-2,5],[-1,2],[0,0]],dodge:[[-1,3],[-5,-2],[-3,0],[0,0]],jump:[[0,2],[0,-10],[0,-5],[0,0]],move:[[0,0],[0,-2],[0,0],[0,0]],analyzer:[[0,1],[0,0],[0,-1],[0,0]]};
 return {duration:timing,poses:maps[action]||maps.quick};
}
function overlay(name,action,frame,w,h,columns,rows,frames){
 const attack=['quick','heavy','fire','jumpSlash'].includes(action);
 const kind=action==='guard'?'guard':action==='analyzer'?'scan':attack?(gunNames.has(name)?'gun':name==='ロザ'?'blade':action==='fire'?'fire':bladeNames.has(name)?'blade':'punch'):'motion';
 // Four separately drawn states, positioned in each actor's current facing direction.
 const cells=direction.map(([dx,dy],d)=>{
  const q=Math.hypot(dx,dy)||1,ux=dx/q,uy=dy/q,px=-uy,py=ux;
  const cx=w*.5,cy=h*(name==='那由多'?.67:.55),s=Math.min(w/40,h/56)*(name==='那由多'?.72:1);
  const pos=(along,side)=>[cx+(ux*along+px*side)*s,cy+(uy*along+py*side)*s];
  let a='';const hand=pos([4,9,7,3][frame],[4,2,1,4][frame]);
  const shoulder=pos(0,3);
  const sleeve=name==='レイン'?'#a9b3ce':name==='ロザ'?'#46404a':name==='那由多'?'#ab4034':'#596779';
  if(frame!==3&&['gun','blade','punch','fire','guard','scan'].includes(kind)){
   a+=line(shoulder,hand,'#172133',4*s)+line(shoulder,hand,sleeve,2.6*s)+circle(...hand,1.8*s,'#d5ad95','#202331');
  }
  if(kind==='gun'&&frame!==3){
   const end=pos([8,17,14,5][frame],[4,2,1,4][frame]);
   a+=line(hand,end,'#172133',4*s)+line(hand,end,'#93a8bc',2.1*s);
   if(frame===1){const p=pos(18,2);a+=shape([p,pos(22,0),pos(21,4)],'#fff0a5','none');}
  }else if(kind==='blade'&&frame!==3){
   const tip=pos([1,17,12,0][frame],[13,-5,-12,0][frame]);
   a+=line(hand,tip,'#273040',3.5*s)+line(hand,tip,'#e3e8ef',1.7*s)+circle(...hand,2*s,'#b49769');
  }else if(kind==='fire'&&frame!==3){
   const p=pos([6,13,11,0][frame],[3,0,-2,0][frame]);const rad=[2.5,5.5,3.2,0][frame]*s;
   a+=circle(...p,rad,'#e85832','#7e3836')+circle(...p,rad*.58,'#ffd27a');
   if(frame===1)a+=shape([pos(8,-2),pos(17,-2),pos(15,0),pos(19,2),pos(10,4)],'#ffad52','none');
  }else if(kind==='guard'&&frame!==3){
   a+=shape([pos(5,-7),pos(9,-5),pos(10,4),pos(4,7)],'#728da577','#b0d6f0');
  }else if(kind==='scan'&&frame!==3){
   a+=circle(...hand,(3+frame)*s,'#65dfee44','#b3f5ff');
  }
  const f=frames?.[d]??d;return `<svg x="${(f%columns)*w}" y="${Math.floor(f/columns)*h}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${a}</svg>`;
 }).join('');
 return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*columns}" height="${h*rows}" viewBox="0 0 ${w*columns} ${h*rows}">${cells}</svg>`);
}
export function actionGraphics(name,action,frame,base){
 if(!base||!supportsMotion(action)||frame===3)return base;
 if(base.mode!=='layered')return base; // original legacy sheet still receives 4 stepped body poses
 let per=cache.get(base);if(!per){per=new Map();cache.set(base,per)}
 const key=name+'|'+action+'|'+frame;if(per.has(key))return per.get(key);
 // Reuse the original pose for retained characters; other actors use the existing 3 gait/body poses.
 let motionBase=keep.has(name)?base:(name==='那由多'?smallCast:originalCast)(name,[0,1,2,0][frame]);
 // Avoid drawing a second weapon on top of the motion: use the unarmed body with holster/sheath.
 if(name==='レイン'||name==='ロザ'||name==='那由多')motionBase={...motionBase,layers:{cast:(name==='那由多'?childBody:oldBody)(name,[0,1,2,0][frame])},order:['cast']};
 const {width:w=40,height:h=56,columns=4,rows=2,directionFrames}=motionBase;
 const g={...motionBase,order:[...(motionBase.order||Object.keys(motionBase.layers)), 'motion'],layers:{...motionBase.layers,motion:overlay(name,action,frame,w,h,columns,rows,directionFrames)}};
 per.set(key,g);return g;
}
