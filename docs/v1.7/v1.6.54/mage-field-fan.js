// Authored M-AGE campaign field spread: forward-only one-hit-per-target game effect.
const HALF=Math.PI/5,LIFE=.32;
const intersect=(x,y,dx,dy,o)=>{
 const u=dx===0?(x>=o.x&&x<=o.x+o.w?[-Infinity,Infinity]:null):[(o.x-x)/dx,(o.x+o.w-x)/dx].sort((a,b)=>a-b);
 const v=dy===0?(y>=o.y&&y<=o.y+o.h?[-Infinity,Infinity]:null):[(o.y-y)/dy,(o.y+o.h-y)/dy].sort((a,b)=>a-b);
 if(!u||!v)return Infinity;
 const enter=Math.max(u[0],v[0]),leave=Math.min(u[1],v[1]);
 return leave>=Math.max(0,enter)&&leave>1e-7?Math.max(0,enter):Infinity;
};
export function clearFanDistance(x,y,angle,world,range){
 const dx=Math.cos(angle),dy=Math.sin(angle);
 let max=Math.min(range,dx>1e-7?(world.width-x)/dx:dx< -1e-7?-x/dx:Infinity,dy>1e-7?(world.height-y)/dy:dy< -1e-7?-y/dy:Infinity);
 for(const o of world.obstacles||[])max=Math.min(max,intersect(x,y,dx,dy,o));
 return Math.max(0,max);
}
export function createMageFieldFan({x,y,angle,held=0,radius=8},world){
 const range=128+Math.min(1.4,Math.max(0,held))*27;
 const points=Array.from({length:33},(_,i)=>{
  const a=angle-HALF+2*HALF*i/32,l=clearFanDistance(x,y,a,world,range);
  return {x:x+Math.cos(a)*l,y:y+Math.sin(a)*l};
 });
 return {x,y,angle,range,radius,points,age:0,hit:new Set(),world};
}
export function hitMageFieldFan(f,targets,{source='',seq=0}={}){
 const hit=[];
 for(const e of targets){
  if(!(e.hp>0)||!e.combat?.enabled||f.hit.has(e))continue;
  const ux=e.x-f.x,uy=e.y-f.y,d=Math.hypot(ux,uy);if(d<.01||d>f.range)continue;
  const a=Math.atan2(uy,ux);
  if(Math.abs(Math.atan2(Math.sin(a-f.angle),Math.cos(a-f.angle)))>HALF||clearFanDistance(f.x,f.y,a,f.world,d+1)<d)continue;
  f.hit.add(e);hit.push(e.id);
  e.combat.damage({index:0,kind:'cast',x:e.x,y:e.y,radius:f.radius,dx:ux/d,dy:uy/d,source,seq},e);
 }
 return hit;
}
export function renderMageFieldFan(f,ctx,dt){
 f.age+=Math.max(0,Math.min(.05,dt));
 if(f.age>=LIFE)return false;
 const t=f.age/LIFE,a=1-t,k=Math.min(1,.28+t*3.3);
 ctx.save();
 ctx.globalAlpha=.85*a;
 const g=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.range);
 g.addColorStop(0,'#fffab0e8');g.addColorStop(.24,'#ffd35bbb');g.addColorStop(.64,'#fd612eae');g.addColorStop(1,'#e1281712');
 ctx.fillStyle=g;ctx.strokeStyle='#ff9a5b';ctx.lineWidth=2.1;
 ctx.beginPath();ctx.moveTo(f.x,f.y);for(const p of f.points)ctx.lineTo(f.x+(p.x-f.x)*k,f.y+(p.y-f.y)*k);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.lineCap='round';
 for(const i of [3,8,12,16,20,24,29]){
  const p=f.points[i],sx=f.x+(p.x-f.x)*Math.max(0,k-.35),sy=f.y+(p.y-f.y)*Math.max(0,k-.35);
  ctx.strokeStyle=i===16?'#fff6be':'#ffb358';ctx.lineWidth=i===16?4:2;
  ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(f.x+(p.x-f.x)*k,f.y+(p.y-f.y)*k);ctx.stroke();
 }
 ctx.restore();return true;
}
