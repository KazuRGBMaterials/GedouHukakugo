import {clearFanDistance} from '../v1.6.52/mage-field-fan.js?v=1';
const facingOrder=['E','SE','S','SW','W','NW','N','NE'];
const moves={
 punch:{row:1,times:[62,84,58],beats:[[106,46,8.7]]},
 kick:{row:0,times:[68,72,54,86,55,88],beats:[[221,61,12.2]]},
 combo:{row:1,times:[62,84,58,73,90,90],beats:[[106,46,8.7],[322,61,12.2]]}
};
export function createMageFieldUnarmed({world,targets,allocSeq,onHit,win=window}){
 let cast=null, atlas=null,issued=0,hits=0;
 const by=(d,x,y)=>Math.cos(d)*x+Math.sin(d)*y;
 function warm(){
  if(!atlas){atlas=new win.Image();atlas.decoding='async';atlas.src=new URL('../v1.6.52/sprite-art/mage-unarmed.webp',import.meta.url).href;}
 }
 function start(kind,p){
  if(cast||!Object.hasOwn(moves,kind))return false;
  warm();
  const direction=Math.max(0,facingOrder.indexOf(p.facing)),move=moves[kind];
  const angle=direction*Math.PI/4;
  cast={kind,move,age:0,next:0,angle,x:p.x,y:p.y,west:direction>=3&&direction<=5};
  issued++;
  return true;
 }
 function step(dt){
  if(!cast)return false;
  const a=cast; a.age+=Math.max(0,Math.min(.05,dt))*1000;
  while(a.next<a.move.beats.length&&a.age>=a.move.beats[a.next][0]){
   const [,reach,radius]=a.move.beats[a.next++],{source,seq}=allocSeq();
   const possible=[];
   for(const e of targets()){
    const x=e.x-a.x,y=e.y-a.y,d=Math.hypot(x,y);
    if(!(e.hp>0)||!e.combat?.enabled||d<1||d>reach||by(a.angle,x,y)<d*.62||
     clearFanDistance(a.x,a.y,Math.atan2(y,x),world,d+1)<d)continue;
    possible.push({e,d,x,y});
   }
   const hit=possible.sort((u,v)=>u.d-v.d)[0];
   if(hit){
    const {e,d,x,y}=hit,hp=e.hp;
    // Use the engine's ordinary damage receiver; the radius tier sets damage without spawning a projectile or knockback.
    e.combat.damage({index:0,kind:'cast',x:e.x,y:e.y,radius,dx:x/d,dy:y/d,source,seq},e);
    if(e.hp<hp){hits++;onHit();}
   }
  }
  if(a.age>=a.move.times.reduce((s,b)=>s+b,0))cast=null;
  return !!cast;
 }
 function draw(ctx,p,height,footOffset){
  const a=cast;if(!a||!atlas?.complete||atlas.naturalWidth!==768||atlas.naturalHeight!==864)return false;
  let i=0,t=a.age;
  while(i<a.move.times.length-1&&t>=a.move.times[i])t-=a.move.times[i++];
  const scale=height/95;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(p.x,p.y+footOffset);
  ctx.drawImage(atlas,i*128,(a.move.row+(a.west?0:2))*144,128,144,Math.round(-64*scale),Math.round(-118*scale),Math.round(128*scale),Math.round(144*scale));ctx.restore();
  return true;
 }
 return {start,warm,step,draw,reset:()=>{cast=null;},active:()=>!!cast,snapshot:()=>({issued,hits,kind:cast?.kind??null})};
}
