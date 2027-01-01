/* Authored fictional FIELD hazards and sanctuary. Pure state/geometry plus canvas presentation. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.GedouAdventureTraps=api;})(typeof globalThis==="object"?globalThis:this,function(){
"use strict";
const SAFE=110,JUMP_PAD_RADIUS=50,JUMP_HEIGHTS=Object.freeze([2.45,3.2,4]),TAU=Math.PI*2,clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),pt=(x,y)=>({x,y}),valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y),DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
const NAMES=Object.freeze({boulder:"転がる巨石",basin:"金だらい",jump:"スーパージャンプ台",turret:"ガトリング砲台",wire:"ピアノ線",siren:"警報装置",wall:"迫る壁"});
const DISTRIBUTION=Object.freeze({
 "シェルター外縁":["jump","basin"],"遺跡・外周":["boulder","wire"],"シェルター深部":["wall","siren"],
 "収容区・ロザを捜せ":["basin","wire"],"遺跡・父の足跡":["boulder","jump"],"前線・退路確保":["turret","siren"],
 "増援の発生源へ":["wall","turret"],"岩場・出力試験":["boulder","jump"],"帰還・荒野":["wire","basin"]
});
const stand=(w,x,y,r=15)=>x-r>=0&&y-r>=0&&x+r<=w.width&&y+r<=w.height&&!(w.obstacles||[]).some(o=>o.solid!==false&&x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
const insideSanctuary=(zone,p,margin=0)=>valid(zone)&&valid(p)&&Math.hypot(p.x-zone.x,(p.groundY??p.y)-zone.y)<=SAFE+Math.max(0,margin);
function distanceToSegment(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,n=dx*dx+dy*dy,t=n?clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/n,0,1):0;return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);}
const endpoint=t=>pt(t.x+t.dx*(t.length||0),t.y+t.dy*(t.length||0));
function crossesWire(a,b,t){
 if(!valid(a)||!valid(b)||dist(a,b)<.01)return false;
 const end=endpoint(t),dx=end.x-t.x,dy=end.y-t.y,den=(b.x-a.x)*dy-(b.y-a.y)*dx;
 if(Math.abs(den)<1e-7)return false;
 const qx=t.x-a.x,qy=t.y-a.y,u=(qx*dy-qy*dx)/den,v=(qx*(b.y-a.y)-qy*(b.x-a.x))/den;
 return u>=0&&u<=1&&v>=0&&v<=1;
}
function laneClear(w,a,b,r=3){
 const n=Math.max(1,Math.ceil(dist(a,b)/6));for(let i=0;i<=n;i++)if(!stand(w,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,r))return false;return true;
}
function legacyLane(t,world){
 if(t.kind==="laser"&&Number.isFinite(t.length))return {...t};
 const v={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[t.direction];if(!v)return null;
 const [dx,dy]=v;let length=0;for(let n=4;n<=(t.range||3)*64;n+=4){if(!stand(world,t.x+dx*n,t.y+dy*n,3))break;length=n;}
 return {...t,dx,dy,length};
}
function overlapsZone(t,zone,w,buffer=0){
 if(!valid(zone)||!valid(t))return false;
 const extra=(t.kind==="bomb"?Number(t.radius)||68:t.kind==="pit"?Number(t.radius)||22:t.kind==="boulder"?32:t.kind==="wall"?42:t.kind==="turret"?18:t.kind==="jump"?JUMP_PAD_RADIUS:20)+buffer;
 if(dist(zone,t)<SAFE+extra)return true;
 const lane=Number.isFinite(t.dx)&&Number.isFinite(t.length)?t:legacyLane(t,w);
 return !!lane&&distanceToSegment(zone,lane,endpoint(lane))<SAFE+extra;
}
function filterLegacy(system,zone,w){
 if(!system||!valid(zone))return 0;let removed=0;
 const filter=rows=>{if(!Array.isArray(rows))return rows;const yes=rows.filter(t=>!overlapsZone(t,zone,w));removed+=rows.length-yes.length;return yes;};
 if(system.arrows)system.arrows.rows=filter(system.arrows.rows);
 for(const k of ["bombs","pads","pits","lasers"])system[k]=filter(system[k]);return removed;
}
const worldCache=new WeakMap();
function enemyWorld(world,zone){
 if(!valid(zone)||!world)return world;let entry=worldCache.get(world);
 if(entry?.zone===zone)return entry.world;
 // Enemy-only geometry: an approximated circle of walkable-space exclusion.
 // Never modifies actual map walls, player collision, saved geometry or rendering.
 const strips=[];for(let y=-SAFE;y<SAFE;y+=8){const dy=Math.max(0,Math.min(Math.abs(y),Math.abs(y+8))),half=Math.sqrt(Math.max(0,SAFE*SAFE-dy*dy));strips.push({x:zone.x-half,y:zone.y+y,w:2*half,h:Math.min(8,SAFE-y),solid:true,sanctuary:true});}
 const next={...world,obstacles:[...(world.obstacles||[]),...strips]};worldCache.set(world,{zone,world:next});return next;
}
function evictEnemies(system,world,zone,player){
 if(!valid(zone)||!system?.enemies)return 0;let moved=0;
 for(const e of system.enemies){
  const margin=Math.max(12,Math.min(48,e.bodyRadius||e.halfSize||15));
  if(e.hp<=0)continue;if(!insideSanctuary(zone,e,margin)){if(e.safeZoneFrozen)e.safeZoneFrozen=false;continue;}
  const angle=Math.atan2(e.y-zone.y,e.x-zone.x),others=system.enemies.filter(b=>b!==e&&b.hp>0);
  let dest=null;
  for(let r=SAFE+margin+4;r<=SAFE+margin+96&&!dest;r+=12)for(let k=0;k<24;k++){
   const a=angle+(k===0?0:(k%2?1:-1)*Math.ceil(k/2))*TAU/24,q=pt(zone.x+Math.cos(a)*r,zone.y+Math.sin(a)*r);
   if(stand(world,q.x,q.y,margin)&&!insideSanctuary(zone,q,margin)&&others.every(b=>dist(q,b)>margin+Math.min(24,b.halfSize||15)+3)&&(!valid(player)||dist(q,player)>margin+20)){dest=q;break;}
  }
  e.windup=null;e.dash=null;e.aggro=false;e.route=null;e.patrol=null;e.moving=false;e.pose=null;if(e.combat)e.combat.knockback=null;
  if(dest){e.x=dest.x;e.y=dest.y;e.safeZoneFrozen=false;moved++;}
  else e.safeZoneFrozen=true;
 }
 return moved;
}
function place(scene,legacy=[],opts={}){
 if(!scene?.world||!valid(scene.spawn)||opts.disabled||scene.userTiles||scene.revisit||scene.runway||scene.hundredRun||scene.anchorSwarm)return [];
 const kinds=DISTRIBUTION[scene.name];if(!kinds)return [];
 const world=scene.world,zone=scene.toriiSavePoint,objectives=[scene.spawn,...(scene.targets||[]),...(opts.reserved||[])].filter(valid),enemies=(opts.enemies||scene.enemies||[]).filter(valid);
 const spacing=(p,r=0)=>objectives.every((q,i)=>dist(p,q)>(i===0?125:92)+r)&&enemies.every(q=>dist(p,q)>52+r)&&!insideSanctuary(zone,p,r+8);
 // Flood passable centers around spawn so no trap is placed in an inaccessible room.
 const start=pt(scene.spawn.x,scene.spawn.y),reach=new Set(),queue=[start],key=p=>Math.round((p.x-start.x)/16)+','+Math.round((p.y-start.y)/16);
 reach.add(key(start));for(let i=0;i<queue.length&&i<40000;i++){const p=queue[i];for(const [dx,dy]of DIRS){const q=pt(p.x+dx*16,p.y+dy*16),k=key(q);if(reach.has(k)||!stand(world,q.x,q.y,15)||!laneClear(world,p,q,15))continue;reach.add(k);queue.push(q);}}
 const pool=queue.filter((p,i)=>i%2===0&&stand(world,p.x,p.y,18)&&spacing(p,8)&&legacy.every(t=>dist(p,t)>74&&(!legacyLane(t,world)||distanceToSegment(p,legacyLane(t,world),endpoint(legacyLane(t,world)))>42)));
 const onPath=p=>(scene.paths||[]).some(r=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h);
 pool.sort((a,b)=>Number(onPath(b))-Number(onPath(a))||dist(a,start)-dist(b,start)||a.y-b.y||a.x-b.x);
 const out=[];
 for(const kind of kinds){
  const area=kind==="siren"?48:kind==="basin"?29:kind==="jump"?JUMP_PAD_RADIUS:kind==="wall"?42:kind==="boulder"?32:kind==="turret"?18:12;
  for(const p of pool){
   if(!spacing(p,area)||out.some(t=>dist(p,t)<124||Number.isFinite(t.length)&&distanceToSegment(p,t,endpoint(t))<76))continue;
   if(["boulder","wall","turret","wire"].includes(kind)){
    const length=kind==="wire"?64:kind==="wall"?112:kind==="boulder"?176:160;
    for(const [dx,dy]of DIRS){
     const t={...p,kind,dx,dy,length,radius:area,id:kind+"-"+out.length};
     const end=endpoint(t);
     if(!laneClear(world,p,end,kind==="wall"?18:kind==="boulder"?22:3)||overlapsZone(t,zone,world,14)||
      objectives.some(q=>distanceToSegment(q,t,end)<area+72)||out.some(other=>distanceToSegment(other,t,end)<76))continue;
     // At least one genuinely open side along the entire warning path: avoid
     // a moving wall/stone occupying the only walkable corridor.
     const escape=DIRS.filter(([x,y])=>dx*x+dy*y===0).some(([sx,sy])=>{
      const offset=kind==="wall"?52:kind==="boulder"?41:27;
      return laneClear(world,pt(p.x+sx*offset,p.y+sy*offset),pt(end.x+sx*offset,end.y+sy*offset),15);
     });
     if(!escape)continue;out.push(t);break;
    }
    if(out.at(-1)?.kind===kind)break;
   }else{
    if(!stand(world,p.x,p.y,kind==="siren"?20:kind==="jump"?38:17))continue;
    const t={...p,kind,radius:area,id:kind+"-"+out.length};
    if(kind==="siren"){
     t.spawnSites=pool.filter(q=>dist(q,p)>=96&&dist(q,p)<=192&&spacing(q,18)&&!insideSanctuary(zone,q,26)&&out.every(o=>dist(q,o)>74)).slice(0,18);
     if(t.spawnSites.length<4)continue;
    }
    out.push(t);break;
   }
  }
 }
 return out;
}
function phase(t,state,seconds){t.state=state;t.time=seconds;t.age=0;}
const push=(dx,dy,remaining=52)=>{const n=Math.hypot(dx,dy)||1;return{dx:dx/n,dy:dy/n,remaining,time:.22}};
// Intentionally preserve the existing landing/re-jump timing quirk. Only an
// actual pad landing invokes this opt-in second jump; ordinary input, tick,
// jump duration and normal airborne handling are not rewritten.
function openBounce(actions,boost=JUMP_HEIGHTS[0]){
 if(!actions||actions.jumpElapsed!==null)return false;
 const natural=actions.__trapJumpDuration??actions.jumpDuration;
 if(!actions.__trapJumpWrapped){
  const old=actions.jumpOffset.bind(actions);actions.__trapJumpWrapped=true;actions.__trapJumpDuration=natural;
  actions.jumpOffset=function(){if(this.__trapJump&&this.jumpElapsed===null){this.__trapJump=false;this.jumpDuration=this.__trapJumpDuration;}return old()*(this.__trapJump?this.__trapJumpHeight:1);};
 }
 actions.__trapJump=true;actions.__trapJumpHeight=clamp(Number(boost)||JUMP_HEIGHTS[0],JUMP_HEIGHTS[0],4);actions.jumpDuration=natural*1.6*Math.sqrt(actions.__trapJumpHeight/JUMP_HEIGHTS[0]);actions.jumpElapsed=0;return true;
}
function resetBounce(actions){if(actions?.__trapJump){actions.__trapJump=false;actions.jumpDuration=actions.__trapJumpDuration;}}
class AdventureTraps{
 constructor(world,defs=[],zone=null){this.world=world;this.zone=zone;this.rows=defs.map(x=>({...x}));this.reset();}
 reset(){this.clock=0;this.priorAir=false;this.jumpChain=0;this.rows.forEach(t=>{phase(t,"ready",0);t.triggered=false;t.hit=false;t.pulses=0;t.waves=0;});}
 suspend(){this.priorAir=false;}
 cancelChain(){this.jumpChain=0;this.priorAir=false;}
 tick(dt,p,{active=true,air=false,jumpAir=air,fast=false,before=p,onHit=()=>{},onCue=()=>{},onJump=()=>false,onSpawn=()=>0}={}){
  if(!active||!valid(p)||insideSanctuary(this.zone,p)){this.suspend();return;}
  dt=clamp(Number(dt)||0,0,.1);if(!dt)return;this.clock+=dt;
  const landed=this.priorAir&&!jumpAir;this.priorAir=!!jumpAir;
  if(landed){const pad=!air?this.rows.filter(t=>t.kind==="jump"&&dist(t,p)<(t.radius||JUMP_PAD_RADIUS)).sort((a,b)=>dist(a,p)-dist(b,p))[0]:null;if(pad){const n=Math.min(JUMP_HEIGHTS.length,this.jumpChain+1);if(onJump(pad,JUMP_HEIGHTS[n-1])){this.jumpChain=n;phase(pad,"cooldown",.45);onCue(pad,"jump");}else this.jumpChain=0;}else this.jumpChain=0;}
  for(const t of this.rows){
   const near=dist(t,p),trigger=t.kind==="siren"?52:t.kind==="basin"?29:t.kind==="jump"?25:50;
   if(t.state==="ready"){
    if(t.kind==="wire"){if(!air&&fast&&crossesWire(before,p,t)){phase(t,"cooldown",2.2);onCue(t,"hit");onHit(16,t.kind,push(p.x-before.x,p.y-before.y,32));}continue;}
    if(t.kind==="jump")continue;
    const lane=["boulder","wall","turret"].includes(t.kind);
    if(!air&&(lane?distanceToSegment(p,t,endpoint(t))<trigger&&near<t.length+40:near<trigger)){
     phase(t,"warning",t.kind==="basin"?.74:t.kind==="siren"?1.0:.95);onCue(t,"warning");
    }
    continue;
   }
   t.time-=dt;t.age+=dt;
   if(t.state==="warning"&&t.time<=1e-7){
    if(t.kind==="siren"){phase(t,"wave",.05);t.waves=0;onCue(t,"siren");continue;}
    if(t.kind==="basin"){phase(t,"strike",.30);onCue(t,"strike");if(!air&&near<=t.radius+5&&laneClear(this.world,t,p,1)){onHit(10,t.kind,push(p.x-t.x||1,p.y-t.y,20));}continue;}
    phase(t,"strike",t.kind==="boulder"?1.0:t.kind==="wall"?1.30:.70);t.hit=false;t.pulses=0;onCue(t,"strike");continue;
   }
   if(t.state==="wave"){
    if(t.time<=1e-7){
     // Two short waves per alarm, never respawn indefinitely. No spawn on an
     // objective, nearby player, occupied enemy or sanctuary.
     if(t.waves===0||near<270){
      const n=t.waves++;onSpawn(t,n);onCue(t,"siren");
     }else t.waves=2;
     if(t.waves>=2)phase(t,"spent",0);else phase(t,"wave",3.5);
    }continue;
   }
   if(t.state==="strike"&&(t.kind==="boulder"||t.kind==="wall")){
    const dur=t.kind==="boulder"?1:1.30,k=clamp(t.age/dur,0,1),prev=clamp((t.age-dt)/dur,0,1),a=pt(t.x+t.dx*t.length*prev,t.y+t.dy*t.length*prev),b=pt(t.x+t.dx*t.length*k,t.y+t.dy*t.length*k);
    const hit=t.kind==="boulder"?distanceToSegment(p,a,b)<31:Math.abs((p.x-b.x)*t.dx+(p.y-b.y)*t.dy)<22&&Math.abs((p.x-b.x)*t.dy-(p.y-b.y)*t.dx)<40;
    if(hit&&!t.hit&&!air&&laneClear(this.world,b,p,1)){t.hit=true;onHit(t.kind==="boulder"?25:24,t.kind,push(t.dx,t.dy,72));onCue(t,"hit");}
   }
   if(t.state==="strike"&&t.kind==="turret"){
    // Abstract game pulses only: one readable burst; no realistic mechanics.
    while(t.pulses<3&&t.age+1e-9>=t.pulses*.20){t.pulses++;onCue(t,"pulse");if(!air&&distanceToSegment(p,t,endpoint(t))<16&&laneClear(this.world,t,p,1))onHit(8,t.kind,push(t.dx,t.dy,20));}
   }
   if(t.state==="strike"&&t.time<=1e-7)phase(t,"cooldown",2.7);
   else if(t.state==="cooldown"&&t.time<=1e-7&&(t.kind==="jump"||t.kind==="wire"||near>trigger+25))phase(t,"ready",0);
  }
 }
 spawnRows(t,wave,player,enemies=[]){
  const points=(t.spawnSites||[]).filter(q=>dist(q,player)>92&&!insideSanctuary(this.zone,q,26)&&enemies.every(e=>!e.hp||dist(q,e)>42));
  const result=[];for(const q of points){if(result.some(e=>dist(q,e)<56))continue;result.push({id:"alarm-"+t.id+"-"+wave+"-"+result.length,type:"slash",role:"runner",label:"警報増援",x:q.x,y:q.y,hp:23,halfSize:15,speed:108,xp:1,alarmSpawn:true,aggro:true});if(result.length===2)break;}return result;
 }
 drawGround(c,reduced=false){for(const t of this.rows)if(["wire","jump","siren"].includes(t.kind))drawOne(c,t,this.clock,reduced,true);}
 draw(c,reduced=false){for(const t of this.rows)if(!["wire","jump","siren"].includes(t.kind)||t.state!=="ready")drawOne(c,t,this.clock,reduced,false);}
}
function line(c,a,b,color,width=2){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}
function ellipse(c,x,y,rx,ry,color,stroke=null){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke();}}
function warning(c,t,lane=false){c.strokeStyle="#ffe5a4";c.fillStyle="#ff9d3930";c.lineWidth=2.5;c.setLineDash([7,5]);if(lane){line(c,t,endpoint(t),"#ffc36b9c",t.kind==="wall"?40:t.kind==="boulder"?32:20);line(c,t,endpoint(t),"#ffe5a4",2);}else{c.beginPath();c.arc(t.x,t.y,t.radius||28,0,TAU);c.fill();c.stroke();}c.setLineDash([]);label(c,t,NAMES[t.kind]);}
function label(c,t,text){c.font="bold 12px system-ui";c.textAlign="center";c.fillStyle="#141520d9";c.fillRect(t.x-c.measureText(text).width/2-3,t.y-36,c.measureText(text).width+6,15);c.fillStyle="#fff3c5";c.fillText(text,t.x,t.y-25);}
// Inverted pressed-steel washbasin: flared sides, rolled lip, brushed reflection
// and stamped concentric rings. Gameplay hitbox/timing are unchanged.
function drawMetalBasin(c,x,y,tilt=0){
 c.save();try{
  c.translate(x,y);c.rotate(tilt);
  const shell=c.createLinearGradient(-24,-8,24,5);
  for(const [at,color] of [[0,'#25323d'],[.12,'#8396a6'],[.24,'#e5edf0'],[.35,'#a4b4be'],[.54,'#586b7c'],[.67,'#b2c0c9'],[.82,'#e6eef2'],[1,'#435462']])shell.addColorStop(at,color);
  // The flat base is at the top and the wide opening/rim at the bottom.
  c.beginPath();c.moveTo(-15,-10);c.bezierCurveTo(-18,-7,-20,-1,-24,5);c.bezierCurveTo(-24,11,-12,14,0,14);c.bezierCurveTo(12,14,24,11,24,5);c.bezierCurveTo(20,-1,18,-7,15,-10);c.closePath();
  c.fillStyle=shell;c.fill();c.strokeStyle='#21313f';c.lineWidth=1.15;c.stroke();
  // Pressed disk with the circular tooling ridges visible in perspective.
  const lid=c.createRadialGradient(-6,-13,1,0,-9,18);lid.addColorStop(0,'#f1f7f9');lid.addColorStop(.34,'#b9c9d1');lid.addColorStop(.63,'#8294a0');lid.addColorStop(.85,'#dbe4e9');lid.addColorStop(1,'#536573');
  ellipse(c,0,-10,15.5,6.4,lid);c.strokeStyle='#ebf2f4';c.lineWidth=.7;c.beginPath();c.ellipse(0,-10,15.4,6.3,0,0,TAU);c.stroke();
  c.strokeStyle='#687e8d';c.lineWidth=.8;c.beginPath();c.ellipse(0,-10,12.4,4.8,0,0,TAU);c.stroke();
  c.strokeStyle='#eff8fcbd';c.lineWidth=.6;c.beginPath();c.ellipse(0,-10.1,9.2,3.5,0,0,TAU);c.stroke();
  // Rolled rim: heavy dark underside with a narrow bright steel edge.
  const rim=c.createLinearGradient(0,3,0,14);rim.addColorStop(0,'#ebf1f4');rim.addColorStop(.22,'#91a1ac');rim.addColorStop(.56,'#e9f0f3');rim.addColorStop(1,'#354652');
  c.lineWidth=3.9;c.strokeStyle='#293944';c.beginPath();c.ellipse(0,7,23.6,6.1,0,0,TAU);c.stroke();
  c.lineWidth=2.7;c.strokeStyle=rim;c.beginPath();c.ellipse(0,6.3,23.7,6.0,0,0,TAU);c.stroke();
  // Fine reflected streaks on the curved steel, not a flat gray outline.
  c.globalAlpha=.66;for(let n=0;n<9;n++){const xx=-15+n*3.8,yy=-4+Math.sin(n*.9)*2;c.strokeStyle=n%3===0?'#eff5f8':'#4f6474';c.lineWidth=.45;c.beginPath();c.moveTo(xx,yy);c.quadraticCurveTo(xx*1.15,2,xx*1.22,4.5);c.stroke();}
  c.globalAlpha=1;
 }finally{c.restore();}
}
function drawOne(c,t,clock,reduced,ground){
 c.save();try{const {x,y}=t,active=t.state==="strike",warn=t.state==="warning",lane=Number.isFinite(t.length);
 if(t.kind==="wire"){
  if(!ground){if(t.state==="cooldown")ellipse(c,x,y,8,8,"#fff4a980");return;}
  const end=endpoint(t);for(const q of [t,end]){c.fillStyle="#635756";c.fillRect(q.x-3,q.y-5,6,8);}
  line(c,t,end,"#d6dbe04a",1.25);
  if(reduced||Math.floor(clock*1.8)%5===0){const u=reduced?.55:(clock*.8)%1,p=pt(x+t.dx*t.length*u,y+t.dy*t.length*u);line(c,pt(p.x-4,p.y-4),pt(p.x+4,p.y+4),"#fff6d9",1.6);line(c,pt(p.x-4,p.y+4),pt(p.x+4,p.y-4),"#fff6d9",1.2);}return;
 }
 if(t.kind==="jump"){
  if(!ground){if(t.state==="cooldown"){const r=44+clamp(t.age,0,.38)*48;if(t.age<.45){c.strokeStyle="#c7fff0";c.lineWidth=2;c.beginPath();c.ellipse(x,y,r,r*.48,0,0,TAU);c.stroke();}}return;}
  ellipse(c,x,y,38,28,"#174e55","#99ecdf");ellipse(c,x,y-6,28,18,"#71bfa6","#defdf2");
  c.fillStyle="#eaffff";c.beginPath();c.moveTo(x,y-20);c.lineTo(x-14,y-4);c.lineTo(x+14,y-4);c.fill();return;
 }
 if(t.kind==="siren"){if(ground){c.fillStyle="#353b42";c.fillRect(x-8,y-11,16,19);ellipse(c,x,y-12,10,6,t.state==="spent"?"#71666a":"#d64b37","#f39667");return;}if(warn||t.state==="wave"){ellipse(c,x,y-12,13,9,"#ff685f72");warning(c,t,false);}return;}
 if(warn)warning(c,t,lane);
 if(t.kind==="basin"){
  const k=warn?clamp(t.age/.74,0,1):active?1:0,height=warn?115*(1-k*k):active?Math.sin(Math.min(1,t.age/.30)*Math.PI)*10:118;
  if(warn||active){
   const shadow=c.createRadialGradient(x,y+3,1,x,y+3,25);shadow.addColorStop(0,'#060a12'+(active?'c5':'95'));shadow.addColorStop(1,'#060a1200');ellipse(c,x,y+3,13+10*k,6+5*k,shadow);
   drawMetalBasin(c,x,y-height-8,reduced?0:active?Math.sin(t.age*32)*.11*(1-clamp(t.age/.30,0,1)):Math.sin(t.age*7)*.035);
   if(active&&t.age<.19){c.globalAlpha=1-clamp(t.age/.19,0,1);for(let n=0;n<8;n++){const angle=n*TAU/8,from=18+t.age*28,to=from+8;line(c,pt(x+Math.cos(angle)*from,y+Math.sin(angle)*from*.48),pt(x+Math.cos(angle)*to,y+Math.sin(angle)*to*.48),'#e7e1cf',1.5);}c.globalAlpha=1;}
  }else ellipse(c,x,y,12,7,"#66788759","#c4d8e265");
 }else if(t.kind==="boulder"){
  const k=active?clamp(t.age,0,1):0,b=pt(x+t.dx*t.length*k,y+t.dy*t.length*k);ellipse(c,b.x,b.y+10,25,9,"#0c0c126d");
  c.save();c.translate(b.x,b.y-14);if(!reduced)c.rotate(k*9);ellipse(c,0,0,25,25,"#73645b","#ceb294");ellipse(c,-8,-10,9,6,"#aa9478");line(c,pt(-19,7),pt(14,-5),"#453b35",3);line(c,pt(-5,-22),pt(9,13),"#55463f",2);c.restore();if(active&&!reduced)for(let i=1;i<5;i++)ellipse(c,b.x-t.dx*i*10,b.y-t.dy*i*10+8,4+i*2,3+i,"#bda58340");
 }else if(t.kind==="wall"){
  const k=active?clamp(t.age/1.30,0,1):0,b=pt(x+t.dx*t.length*k,y+t.dy*t.length*k);c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(t.dy,t.dx));c.fillStyle="#151b22a9";c.fillRect(-14,-41,28,82);c.fillStyle="#75808a";c.fillRect(-12,-38,24,76);for(let i=-30;i<35;i+=15){line(c,pt(-12,i),pt(12,i),"#404b57",2);line(c,pt(-9,i+1),pt(9,i+1),"#d2c2a379",1);}c.fillStyle="#e9b96c";c.fillRect(8,-38,4,76);c.restore();
 }else if(t.kind==="turret"){
  c.save();c.translate(x,y);c.rotate(Math.atan2(t.dy,t.dx));ellipse(c,0,0,14,12,"#373b55","#bfa58d");c.fillStyle="#7e8699";c.fillRect(0,-4,18,8);c.fillStyle="#c6d0dc";c.fillRect(8,-2,10,4);c.restore();
  if(active){for(let j=0;j<3;j++){const f=reduced?.62:((t.age*5+j*.32)%1),a=pt(x+t.dx*t.length*f,y+t.dy*t.length*f),b=pt(x+t.dx*t.length*Math.max(0,f-.16),y+t.dy*t.length*Math.max(0,f-.16));line(c,b,a,"#ffe2a8",3);line(c,b,a,"#fffaf0",1);}ellipse(c,x+t.dx*20,y+t.dy*20,11,11,"#ffaf5e84");}
 }
 }finally{c.restore();}
}
function drawSanctuary(c,zone){if(!valid(zone))return; c.save();try{c.strokeStyle="#91e9bb80";c.fillStyle="#82e6a31a";c.lineWidth=2;c.setLineDash([7,8]);c.beginPath();c.arc(zone.x,zone.y,SAFE,0,TAU);c.fill();c.stroke();c.setLineDash([]);c.font="bold 11px system-ui";c.textAlign="center";c.fillStyle="#d9ffe6";c.fillText("安全地帯",zone.x,zone.y+SAFE-10);}finally{c.restore();}}
return Object.freeze({SAFE,NAMES,DISTRIBUTION,insideSanctuary,overlapsZone,filterLegacy,enemyWorld,evictEnemies,place,AdventureTraps,openBounce,resetBounce,drawSanctuary,crossesWire,stand,laneClear});
});