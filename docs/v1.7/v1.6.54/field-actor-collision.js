// Ground-plane footprints are for movement only, never attack hitboxes or tiles.
export const FOOT_RADIUS=13;
export function bodyRadius(body) {
 return body.bodyRadius??Math.max(9,Math.min(26,Number(body.halfSize)||FOOT_RADIUS));
}
const active=b=>b&&b.hp!==0&&!b.downed&&!b.airborne&&!b.carried&&Number.isFinite(b.x)&&Number.isFinite(b.y);
const overlaps=(actor,x,y,other)=>Math.hypot(x-other.x,y-other.y)<bodyRadius(actor)+bodyRadius(other)-.001;
export function actorOverlap(actor,x,y,bodies) {
 return bodies.some(b=>b!==actor&&active(b)&&overlaps(actor,x,y,b));
}
export function actorPathClear(actor,x0,y0,x1,y1,bodies) {
 const dx=x1-x0,dy=y1-y0,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/4));
 for(const b of bodies){
  if(b===actor||!active(b))continue;
  // An old save/network correction may arrive already overlapped. Permit movement out, not deeper in.
  let prior=Math.hypot(x0-b.x,y0-b.y),radius=bodyRadius(actor)+bodyRadius(b)-.001;
  for(let i=1;i<=n;i++){
   const distance=Math.hypot(x0+dx*i/n-b.x,y0+dy*i/n-b.y);
   if(distance<radius&&(prior>=radius||distance+1e-5<prior))return false;
   prior=distance;
  }
 }
 return true;
}
export function wallStand(x,y,r,w) {
 return x>=r&&y>=r&&x<=w.width-r&&y<=w.height-r&&!(w.obstacles||[]).some(o=>x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
}
function wallPath(x0,y0,x1,y1,r,w) {
 const dx=x1-x0,dy=y1-y0,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/4));
 for(let i=1;i<=n;i++)if(!wallStand(x0+dx*i/n,y0+dy*i/n,r,w))return false;
 return true;
}
// Resolve the first grounded frame (including a charge ending inside another actor).
export function settleActor(actor,bodies,world,wallRadius,preferred) {
 if(!actorOverlap(actor,actor.x,actor.y,bodies))return false;
 const {x,y}=actor,angle=Math.atan2((preferred?.y??y)-y,(preferred?.x??x)-x);
 const safe=(xx,yy)=>wallStand(xx,yy,wallRadius,world)&&!actorOverlap(actor,xx,yy,bodies);
 for(let r=3;r<=75;r+=3)for(let i=0;i<16;i++){
  const a=angle+(i===0?0:(i%2?1:-1)*Math.ceil(i/2))*Math.PI/8;
  const xx=x+Math.cos(a)*r,yy=y+Math.sin(a)*r;
  if(safe(xx,yy)&&wallPath(x,y,xx,yy,wallRadius,world)){actor.x=xx;actor.y=yy;return true;}
 }
 if(preferred&&safe(preferred.x,preferred.y)&&wallPath(x,y,preferred.x,preferred.y,wallRadius,world)){
  Object.assign(actor,{x:preferred.x,y:preferred.y});return true;
 }
 return false;
}
