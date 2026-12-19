import {clearFanDistance} from '../v1.6.52/mage-field-fan.js?v=1';
const directions=['E','SE','S','SW','W','NW','N','NE'];
const punch=[
 {row:1,frames:[0,1,2],times:[45,78,57],hit:75,reach:51,power:8.7},
 {row:1,frames:[1,2,3],times:[48,74,65],hit:76,reach:54,power:9.5},
 {row:1,frames:[2,3,4,5],times:[48,64,58,65],hit:84,reach:58,power:12.2}
];
const low={row:0,frames:[1,2,3,4,5],times:[52,59,71,58,70],hit:130,reach:72,power:12.2};
const air={row:0,frames:[1,3,4,5],times:[42,72,55,61],hit:76,reach:63,power:14};
// Opaque body height from the actual atlas, measured above the common y=118 foot pivot.
const artHeight=[[105,90,102,101,103,104],[105,98,101,104,102,103]];
export function createMageFieldUnarmed({world,targets,allocSeq,onHit,win=window}){
 let cast=null,atlas=null,queued=0,chain=0,chainWindow=0,issued=0,hits=0,last=null;
 function warm(){
  if(!atlas){atlas=new win.Image();atlas.decoding='async';atlas.src=new URL('../v1.6.52/sprite-art/mage-unarmed.webp',import.meta.url).href;}
 }
 function begin(kind,move,p,facing){
  warm();const direction=Math.max(0,directions.indexOf(facing));
  p.facing=directions[direction];
  cast={kind,move,age:0,hit:false,angle:direction*Math.PI/4,west:direction>=3&&direction<=5,facing:p.facing};
  issued++;last=kind;
 }
 function start(kind,p,facing=p.facing){
  if(kind==='air'){
   if(cast?.kind==='air')return '';
   reset();begin('air',air,p,facing);return '飛び蹴り';
  }
  if(kind==='low'){
   if(cast)return '';
   reset();begin('low',low,p,facing);return '下段蹴り';
  }
  if(kind!=='punch')return '';
  if(cast){
   if(cast.kind!=='punch'||chain+queued>=3)return '';
   queued++;return 'パンチ '+(chain+queued)+'/3';
  }
  if(chainWindow<=0)chain=0;
  if(chain>=3)return '';
  begin('punch',punch[chain++],p,facing);return 'パンチ '+chain+'/3';
 }
 function impact(a,p){
  const {reach,power}=a.move;
  const hitsInRange=[];
  for(const enemy of targets()){
   const x=enemy.x-p.x,y=enemy.y-p.y,d=Math.hypot(x,y);
   if(!(enemy.hp>0)||!enemy.combat?.enabled||d<1||d>reach||
      Math.cos(a.angle)*x+Math.sin(a.angle)*y<d*.60||clearFanDistance(p.x,p.y,Math.atan2(y,x),world,d+1)<d)continue;
   hitsInRange.push({enemy,d,x,y});
  }
  const hit=hitsInRange.sort((u,v)=>u.d-v.d)[0];
  if(!hit)return;
  const {enemy,d,x,y}=hit,hp=enemy.hp,{source,seq}=allocSeq();
  enemy.combat.damage({index:0,kind:'cast',x:enemy.x,y:enemy.y,radius:power,dx:x/d,dy:y/d,source,seq},enemy);
  if(enemy.hp<hp){hits++;onHit();}
 }
 function step(dt,p){
  const elapsed=Math.min(.05,Math.max(0,dt))*1000;
  if(!cast){chainWindow-=elapsed;return false;}
  const a=cast;
  p.facing=a.facing;a.age+=elapsed;
  if(!a.hit&&a.age>=a.move.hit){a.hit=true;impact(a,p);}
  if(a.age>=a.move.times.reduce((s,b)=>s+b,0)){
   cast=null;
   if(a.kind==='punch'&&queued){queued--;begin('punch',punch[chain++],p,a.facing);}
   else if(a.kind==='punch'){chainWindow=chain===3?270:390;}
  }
  return !!cast;
 }
 function reset(){cast=null;queued=0;chain=0;chainWindow=0;}
 function draw(ctx,p,height,footOffset){
  const a=cast;if(!a||!atlas?.complete||atlas.naturalWidth!==768||atlas.naturalHeight!==864)return false;
  let i=0,t=a.age;
  while(i<a.move.times.length-1&&t>=a.move.times[i])t-=a.move.times[i++];
  const scale=(height/45)*49.5/artHeight[a.move.row][a.move.frames[i]];
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(p.x,p.y+footOffset);
  ctx.drawImage(atlas,a.move.frames[i]*128,(a.move.row+(a.west?0:2))*144,128,144,Math.round(-64*scale),Math.round(-118*scale),Math.round(128*scale),Math.round(144*scale));ctx.restore();
  return true;
 }
 return {start,warm,step,draw,reset,active:()=>!!cast,airborne:()=>cast?.kind==='air',airMotion:()=>cast?.kind==='air'&&cast.age<150?{x:Math.cos(cast.angle),y:Math.sin(cast.angle)}:null,snapshot:()=>({issued,hits,kind:cast?.kind??null,last,chain,queued})};
}
