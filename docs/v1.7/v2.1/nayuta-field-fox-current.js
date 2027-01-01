import './field-profile.js?v=2';
// Original fantasy FIELD foxfire for the locally controlled one-tail Nayuta.
const angles={E:0,SE:Math.PI/4,S:Math.PI/2,SW:3*Math.PI/4,W:Math.PI,NW:-3*Math.PI/4,N:-Math.PI/2,NE:-Math.PI/4};
const {foxLife:LIFE,foxRange:RANGE,foxSpeed:SPEED}=globalThis.GedouFieldProfile,RING=67,RING_LIFE=.36,TURN=6.6;
const angleDelta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function wallDistance(x,y,dx,dy,w,max){
 let limit=Math.min(max,dx>1e-8?(w.width-x)/dx:dx< -1e-8?-x/dx:Infinity,dy>1e-8?(w.height-y)/dy:dy< -1e-8?-y/dy:Infinity);
 for(const o of w.obstacles||[]){
  const xe=Math.abs(dx)>1e-8?[(o.x-x)/dx,(o.x+o.w-x)/dx].sort((a,b)=>a-b):(x>=o.x&&x<=o.x+o.w?[-Infinity,Infinity]:null);
  const ye=Math.abs(dy)>1e-8?[(o.y-y)/dy,(o.y+o.h-y)/dy].sort((a,b)=>a-b):(y>=o.y&&y<=o.y+o.h?[-Infinity,Infinity]:null);
  if(!xe||!ye)continue;
  const near=Math.max(xe[0],ye[0]),far=Math.min(xe[1],ye[1]);
  if(far>=Math.max(0,near)&&far>1e-8)limit=Math.min(limit,Math.max(0,near));
 }
 return Math.max(0,limit);
}
function clear(x,y,tx,ty,w){
 const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
 return d<.01||wallDistance(x,y,dx/d,dy/d,w,d+1)>=d;
}
const active=e=>e.hp>0&&e.combat?.enabled&&typeof e.combat.damage==='function';
export function createNayutaFieldFox(world,{targets=()=>[],onCast=()=>{},onHit=()=>{}}={}){
 let sequence=0,cooldown=0,spells=[],last=null,lastHits=[];
 function cast(kind,{x,y,facing}={}){
  if(!['ring','line'].includes(kind)||!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>world.width||y>world.height||cooldown>1e-6)return null;
  const angle=angles[facing]??angles.S,spell={id:++sequence,kind,x,y,startX:x,startY:y,angle,goal:null,age:0,distance:0,targets:new Set(),guided:false,dead:false,trail:[{x,y,life:.32}]};
  if(kind==='ring')spell.rays=Array.from({length:48},(_,i)=>{const a=i*Math.PI/24,d=wallDistance(x,y,Math.cos(a),Math.sin(a),world,RING);return {a,d};});
  spells.push(spell);cooldown=kind==='ring'?.58:.40;last=spell;lastHits=[];
  onCast(kind);
  return spell.id;
 }
 const find=id=>spells.find(s=>s.id===id&&!s.dead&&s.kind==='line');
 function aim(id,dx,dy){const s=find(id);if(!s||Math.hypot(dx,dy)<10)return false;s.goal=Math.atan2(dy,dx);s.guided=true;return true;}
 function turn(id,amount){const s=find(id);if(!s||!Number.isFinite(amount))return false;s.goal=(s.goal??s.angle)+Math.max(-.55,Math.min(.55,amount));s.guided=true;return true;}
 function release(id){const s=find(id);if(s)s.goal=null;}
 function damage(s,e,x,y,dx,dy){
  const id=e.id??e;if(s.targets.has(id))return;
  s.targets.add(id);if(last===s)lastHits.push(e.id??null);
  e.combat.damage({index:0,kind:'cast',x,y,dx,dy,radius:s.kind==='ring'?9:11,source:'nayuta-field-fox',seq:s.id},e);
  onHit(e,s.kind);
 }
 function tick(dt){
  dt=Math.max(0,Math.min(.05,Number(dt)||0));
  if(!dt)return;
  cooldown=Math.max(0,cooldown-dt);
  for(const s of spells){
   s.age+=dt;
   for(const p of s.trail)p.life-=dt;
   s.trail=s.trail.filter(p=>p.life>0);
   if(s.kind==='ring'){
    if(s.age>RING_LIFE){s.dead=true;continue;}
    const range=RING*Math.min(1,s.age/.21);
    for(const e of targets()){
     if(!active(e))continue;
     const dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy);
     if(d<=range&&clear(s.x,s.y,e.x,e.y,world))damage(s,e,e.x,e.y,dx/(d||1),dy/(d||1));
    }
    continue;
   }
   if(s.dead)continue;
   if(s.age>LIFE||s.distance>=RANGE){s.dead=true;continue;}
   if(s.goal!==null){const d=angleDelta(s.goal,s.angle),rate=TURN*dt;s.angle+=Math.max(-rate,Math.min(rate,d));}
   const dx=Math.cos(s.angle),dy=Math.sin(s.angle),step=Math.min(SPEED*dt,RANGE-s.distance);
   const free=wallDistance(s.x,s.y,dx,dy,world,step+1);
   const length=Math.max(0,Math.min(step,free-.3)),fromX=s.x,fromY=s.y;
   s.x+=dx*length;s.y+=dy*length;s.distance+=length;
   if(length>0){s.trail.push({x:s.x,y:s.y,life:.32});}
   for(const e of targets()){
    if(!active(e)||length<=0)continue;
    const along=Math.max(0,Math.min(length,(e.x-fromX)*dx+(e.y-fromY)*dy)),x=fromX+dx*along,y=fromY+dy*along;
    const radius=9+Math.min(21,e.halfSize||14);
    if(Math.hypot(e.x-x,e.y-y)<=radius&&clear(x,y,e.x,e.y,world))damage(s,e,e.x,e.y,dx,dy);
   }
   if(free<=step+.3)s.dead=true;
  }
  spells=spells.filter(s=>!s.dead||(s.kind==='line'&&s.trail.length>0));
 }
 function flame(c,x,y,r,a,age){
  c.globalAlpha=a;const g=c.createRadialGradient(x,y,0,x,y,r*1.55);g.addColorStop(0,'#fffbd7');g.addColorStop(.35,'#ffdb71c8');g.addColorStop(.68,'#fc563b81');g.addColorStop(1,'#e9220000');c.fillStyle=g;c.fillRect(x-r*1.55,y-r*1.55,r*3.1,r*3.1);
  c.fillStyle='#ff6f35';c.beginPath();c.moveTo(x-r*.44,y+r*.3);c.quadraticCurveTo(x-r*.7,y-r*.22,x+r*.1*Math.sin(age*22),y-r*.95);c.quadraticCurveTo(x+r*.85,y-r*.15,x+r*.38,y+r*.35);c.closePath();c.fill();
  c.fillStyle='#fff5b0';c.beginPath();c.ellipse(x,y+r*.10,r*.23,r*.38,0,0,Math.PI*2);c.fill();
 }
 function draw(ctx){
  if(!spells.length)return;
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const s of spells){
   if(s.kind==='ring'){
    const g=Math.min(1,s.age/.21),fade=Math.max(0,1-s.age/RING_LIFE);
    ctx.globalAlpha=fade*.9;ctx.strokeStyle='#ff773e';ctx.lineWidth=2.7;ctx.beginPath();
    for(let i=0;i<=s.rays.length;i++){const p=s.rays[i%s.rays.length],v=Math.min(p.d,RING*g);const x=s.x+Math.cos(p.a)*v,y=s.y+Math.sin(p.a)*v;
     if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);}
    ctx.stroke();
    for(let i=0;i<s.rays.length;i+=4){const p=s.rays[i],v=Math.min(p.d,RING*g);if(v>7)flame(ctx,s.x+Math.cos(p.a)*v,s.y+Math.sin(p.a)*v,8,fade,s.age+i/21);}
   }else{
    for(let i=0;i<s.trail.length;i+=2){const p=s.trail[i];flame(ctx,p.x,p.y,4+10*p.life,.65*p.life/.32,s.age+i/26);}
    if(!s.dead)flame(ctx,s.x,s.y,12,1,s.age);
   }
  }
  ctx.restore();
 }
 function reset(){spells=[];last=null;lastHits=[];cooldown=0;}
 return {cast,aim,turn,release,tick,draw,reset,snapshot:()=>({active:spells.length,last:last?{kind:last.kind,x:last.x,y:last.y,startX:last.startX,startY:last.startY,age:last.age,guided:last.guided,distance:last.distance,dead:last.dead,hits:[...lastHits]}:null})};
}
