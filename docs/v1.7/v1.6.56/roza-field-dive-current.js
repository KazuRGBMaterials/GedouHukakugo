import './field-profile.js?v=2';
// Roza's local field-only fictional landing slash. No ordinary projectile is spawned.
export const ROZA_DIVE_NAME='落月斬';
export const ROZA_DIVE=Object.freeze({radius:45,damage:34,life:.40,duration:globalThis.GedouFieldProfile.rozaDiveDuration,speed:globalThis.GedouFieldProfile.rozaDiveSpeed});
const clamp=(n,l=0,h=1)=>Math.max(l,Math.min(h,n));
function blocked(x,y,tx,ty,{obstacles=[]}={}){
 const dx=tx-x,dy=ty-y;
 return obstacles.some(o=>{
  if(o.solid===false||!(o.w>0&&o.h>0))return false;
  if(x>o.x&&x<o.x+o.w&&y>o.y&&y<o.y+o.h)return true;
  let a=0,b=1;
  for(const [v,d,min,max] of [[x,dx,o.x,o.x+o.w],[y,dy,o.y,o.y+o.h]]){
   if(Math.abs(d)<1e-7){if(v<=min||v>=max)return false;continue;}
   const u=(min-v)/d,z=(max-v)/d;a=Math.max(a,Math.min(u,z));b=Math.min(b,Math.max(u,z));
   if(b<a)return false;
  }
  return b>a&&b>1e-6&&a<1-1e-6;
 });
}
export function markRozaDive(dive){
 if(!dive)return false;
 dive.roza=true;dive.duration=ROZA_DIVE.duration;dive.remaining=ROZA_DIVE.duration;dive.speed=ROZA_DIVE.speed;
 return true;
}
export function makeRozaLanding(p,dive,world,seq=0){
 return {x:p.x,y:p.y,dx:dive.dx,dy:dive.dy,world,seq,age:0,targets:new Set()};
}
export function hitRozaLanding(impact,foes,source=''){
 const hit=[];
 for(const foe of foes){
  const combat=foe?.combat;
  if(!(foe?.hp>0)||!combat?.enabled||impact.targets.has(foe))continue;
  if(Math.hypot(foe.x-impact.x,foe.y-impact.y)>ROZA_DIVE.radius+(foe.halfSize||15)||blocked(impact.x,impact.y,foe.x,foe.y,impact.world))continue;
  impact.targets.add(foe);
  // Reuse ordinary onHp/onHit, invulnerability, knockback and defeat/EXP handling.
  const previous=combat.damagePerAttack,previousSource=combat.damageSource,before=combat.hp;
  try{
   combat.damagePerAttack=ROZA_DIVE.damage;combat.damageSource=null;
   combat.damage({index:1,kind:'land',combo:1,x:impact.x,y:impact.y,dx:impact.dx,dy:impact.dy,source,seq:impact.seq},foe);
  }finally{combat.damagePerAttack=previous;combat.damageSource=previousSource;}
  if(combat.hp<before)hit.push(foe.id);
 }
 return hit;
}
export function drawRozaDive(c,p,dive,reduce=false){
 const f=clamp(1-dive.remaining/dive.duration),age=.35+.65*f;
 const reach=reduce?21:30+f*20, a={x:p.x-dive.dx*reach,y:p.y-dive.height-dive.dy*reach-16},b={x:p.x+dive.dx*15,y:p.y-dive.height+dive.dy*15+10};
 c.save();c.globalAlpha=.78*age;c.lineCap='round';c.shadowColor='#ffb775';c.shadowBlur=9;
 c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(p.x-dive.dx*9,p.y-dive.height-13,b.x,b.y);
 c.strokeStyle='#b66bef';c.lineWidth=11;c.stroke();c.strokeStyle='#ffbd78';c.lineWidth=6;c.stroke();c.strokeStyle='#fff5d9';c.lineWidth=2.2;c.stroke();c.restore();
}
export function drawRozaLanding(c,e,dt,reduce=false){
 e.age+=clamp(Number(dt)||0,0,.05);
 const u=clamp(e.age/ROZA_DIVE.life);if(u>=1)return false;
 const r=reduce?ROZA_DIVE.radius:ROZA_DIVE.radius*(.38+.62*Math.min(1,u*2.3)), a=1-u;
 c.save();c.globalAlpha=a;c.lineWidth=3.2;c.strokeStyle='#ffeac5';c.shadowColor='#f6a3f9';c.shadowBlur=9;
 c.beginPath();c.ellipse(e.x,e.y,r,r*.54,0,0,Math.PI*2);c.stroke();
 c.shadowBlur=0;c.strokeStyle='#e597ca';c.lineWidth=2;c.globalAlpha=a*.68;
 c.beginPath();c.ellipse(e.x,e.y,r*.64,r*.35,0,0,Math.PI*2);c.stroke();
 if(!reduce){
  c.globalAlpha=a*.84;c.strokeStyle='#ffd597';c.beginPath();
  for(let i=0;i<8;i++){const rad=i*Math.PI/4+i*.13,dx=Math.cos(rad),dy=Math.sin(rad);c.moveTo(e.x+dx*r*.6,e.y+dy*r*.34-7*(1-u));c.lineTo(e.x+dx*(r+14*u),e.y+dy*r*.58-10*a);}
  c.stroke();
 }
 c.restore();return true;
}
