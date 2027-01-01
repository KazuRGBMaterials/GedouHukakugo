/* A save point is a non-solid physical object on a safe, reachable entrance tile. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouToriiSavePoint=api;})(globalThis,()=>{
'use strict';
const R=48,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const blocks=(world,x,y,r=16)=>x-r<0||y-r<0||x+r>world.width||y+r>world.height||(world.obstacles||[]).some(o=>o.solid!==false&&x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
function laneDist(p,t,dx=t.dx,dy=t.dy,len=t.length){
 if(![dx,dy,len].every(Number.isFinite))return Infinity;
 const n=Math.hypot(dx,dy);if(!n)return Infinity;
 dx/=n;dy/=n;const at=Math.max(0,Math.min(len,(p.x-t.x)*dx+(p.y-t.y)*dy));return Math.hypot(p.x-t.x-at*dx,p.y-t.y-at*dy);
}
function hazardSafe(p,t,world){
 if(!valid(t))return true;
 if(dist(p,t)<(t.kind==='bomb'?Math.max(68,Number(t.radius)||0)+42:t.kind==='pit'?90:74))return false;
 if(t.kind==='laser')return laneDist(p,t)>72;
 const direction={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[t.direction];
 if(direction){const [dx,dy]=direction;let l=0,limit=(Number(t.range)||3)*64;for(let d=4;d<=limit;d+=4){if(blocks(world,t.x+dx*d,t.y+dy*d,2))break;l=d;}return laneDist(p,t,dx,dy,l)>64;}
 return true;
}
// Physical torii belong to a named map; opening it through a chapter,
// the trial list, or free revisit does not create/remove equipment.
const TORII_MAPS=new Set(['シェルター外縁','遺跡・外周','アジト潜入','シェルター深部','バベル出口','収容区・ロザを捜せ','遺跡・父の足跡','帰路','中庭','前線・退路確保','盾の前','増援の発生源へ','岩場・出力試験']);
function eligible(scene,chapter){
 return (TORII_MAPS.has(scene?.name)||chapter?.revisit===true&&chapter?.fieldSaveAllowed===true)&&!scene?.userTiles&&!chapter?.userMap&&!chapter?.linkedCampaign;
}
function geometry(scene){
 const copyRows=rows=>(rows||[]).map(row=>Array.isArray(row)?[...row]:{...row});
 return {...scene,revisit:false,spawn:{...scene.spawn},targets:copyRows(scene.targets),route:copyRows(scene.route),enemies:copyRows(scene.enemies),paths:copyRows(scene.paths),objects:copyRows(scene.objects),world:{...scene.world,obstacles:copyRows(scene.world?.obstacles)}};
}
function formalAccess(chapter,{preview=false,revisit=false}={}){
 return !!chapter&&chapter.fieldSaveAllowed===true&&typeof chapter.openToriiSave==='function'&&!preview&&(!revisit||chapter.revisit===true)&&!chapter.userMap&&!chapter.linkedCampaign;
}
function choose(scene,{reserved=[],traps=[],enemies=[],revisit=false}={}){
 const world=scene?.world,spawn=scene?.spawn;if(!world||!valid(spawn))return null;
 const objectives=[...(scene.targets||[]),...(scene.route||[]).map(p=>({x:p[0],y:p[1]})),...reserved].filter(valid);
 const danger=[...(scene.enemies||[]),...enemies].filter(valid);
 const safe=p=>dist(p,spawn)>=58&&dist(p,spawn)<=350&&!blocks(world,p.x,p.y,27)&&objectives.every(t=>dist(p,t)>=(revisit?72:112))&&danger.every(t=>dist(p,t)>=148)&&traps.every(t=>hazardSafe(p,t,world));
 // A deterministic flood from the actual spawn: choose the closest safe cell on
 // the same walkable region. Existing route, target and world data are untouched.
 const step=8,maxDistance=360,seen=new Set(),queue=[{x:spawn.x,y:spawn.y}],id=(x,y)=>x+','+y;
 seen.add(id(spawn.x,spawn.y));let best=null,score=Infinity;
 for(let q=0;q<queue.length&&q<10000;q++){
  const p=queue[q],d=dist(p,spawn);
  if(safe(p)){const value=Math.abs(d-82)+Math.abs(p.y-spawn.y)*.08;if(value<score){score=value;best=p;}}
  for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const x=p.x+dx,y=p.y+dy,k=id(x,y);if(seen.has(k)||dist({x,y},spawn)>maxDistance||blocks(world,x,y,16))continue;seen.add(k);queue.push({x,y});}
 }
 // Rare compact revisit maps may lack an entrance tile 72px from a retired objective.
 // Reuse the reachable flood only, never relax walls, enemy or hazard clearance.
 if(!best&&revisit){for(const point of queue){const d=dist(point,spawn);if(d<26||d>350||blocks(world,point.x,point.y,27)||reserved.some(t=>valid(t)&&dist(point,t)<44)||danger.some(t=>dist(point,t)<148)||traps.some(t=>!hazardSafe(point,t,world)))continue;const value=Math.abs(d-82)+Math.abs(point.y-spawn.y)*.08;if(value<score){score=value;best=point;}}}
 return best?{id:'torii-save',x:best.x,y:best.y,radius:R,name:'トリイ'}:null;
}
function nearby(point,player){return valid(point)&&valid(player)&&Math.hypot(player.x-point.x,(player.groundY??player.y)-point.y)<=R;}
// Presentation only: the caller supplies the existing sanctuary SAFE radius.
const bounded=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(v)?v:min));
const breathe=(t,reduced=false)=>reduced?.5:.5+.5*Math.sin((Number.isFinite(t)?t:0)*Math.PI*2/3.2);
function auraStep(amount,inside,dt,reduced=false){
 const value=bounded(amount,0,1),target=inside?1:0;
 if(reduced)return target;
 const elapsed=bounded(dt,0,.1);
 return target>value?Math.min(target,value+elapsed/.28):Math.max(target,value-elapsed/.45);
}
function drawSanctuary(ctx,point,radius,t=0,reduced=false){
 if(!valid(point)||!Number.isFinite(radius)||radius<=0)return false;
 const pulse=breathe(t,reduced);
 ctx.save();try{
  const g=ctx.createRadialGradient(point.x,point.y,0,point.x,point.y,radius);
  // Keep the protection region readable without a hard dashed outline or
  // spill outside the actual collision/protection boundary.
  g.addColorStop(0,'rgba(231,249,198,'+(.075+.025*pulse)+')');
  g.addColorStop(.56,'rgba(184,241,207,'+(.055+.033*pulse)+')');
  g.addColorStop(.82,'rgba(202,247,219,'+(.043+.045*pulse)+')');
  g.addColorStop(.96,'rgba(211,249,226,'+(.014+.015*pulse)+')');
  g.addColorStop(1,'rgba(211,249,226,0)');
  ctx.fillStyle=g;ctx.fillRect(point.x-radius,point.y-radius,radius*2,radius*2);
 }finally{ctx.restore();}return true;
}
function drawAura(ctx,player,amount,t=0,front=false,reduced=false){
 const strength=bounded(amount,0,1);if(!valid(player)||strength<=.001)return false;
 const pulse=breathe(t,reduced),r=front?29:39,x=player.x,y=player.y-24;
 ctx.save();try{
  ctx.globalAlpha*=strength;
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  // A broad pale-gold light behind the silhouette, then a restrained veil
  // over its centre. No additive blending, shadow filters or particles.
  g.addColorStop(0,front?'rgba(255,249,216,'+(.040+.015*pulse)+')':'rgba(255,249,210,'+(.13+.045*pulse)+')');
  g.addColorStop(.52,front?'rgba(222,255,232,.025)':'rgba(222,255,232,'+(.10+.025*pulse)+')');
  g.addColorStop(1,'rgba(219,255,237,0)');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
 }finally{ctx.restore();}return true;
}
function draw(ctx,p,t=0){
 if(!valid(p))return false;ctx.save();ctx.translate(p.x,p.y);
 ctx.fillStyle='#1c1821a8';ctx.beginPath();ctx.ellipse(0,3,32,10,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#e3b77a45';ctx.lineWidth=1.75;ctx.beginPath();ctx.ellipse(0,7,35,17,0,0,Math.PI*2);ctx.stroke();
 const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
 const beam=(x1,y1,x2,y2,width,color)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
 // Timber columns, second lintel, curved dark cap, white centre plaque.
 for(const x of [-19,19]){rect(x-5,-4,10,8,'#7d7770');beam(x,-3,x*.9,-53,7,'#92312a');beam(x-1,-5,x*.9-1,-53,2,'#dc5941');rect(x-4,-5,8,5,'#432d29');}
 beam(-31,-41,31,-41,5,'#a73129');beam(-33,-55,33,-55,7,'#b43b31');
 ctx.fillStyle='#392b28';ctx.beginPath();ctx.moveTo(-37,-61);ctx.quadraticCurveTo(0,-53,37,-61);ctx.lineTo(34,-54);ctx.quadraticCurveTo(0,-47,-34,-54);ctx.closePath();ctx.fill();
 rect(-4,-53,8,13,'#f0d39f');rect(-2,-50,4,2,'#7a3026');rect(-2,-46,4,2,'#7a3026');
 ctx.font='bold 12px system-ui,sans-serif';ctx.textAlign='center';ctx.fillStyle='#18232be8';const text='トリイ',w=ctx.measureText(text).width+12;ctx.fillRect(-w/2,-79,w,17);ctx.fillStyle='#ffe6b0';ctx.fillText(text,0,-66);
 ctx.restore();return true;
}
return Object.freeze({R,eligible,geometry,formalAccess,choose,nearby,draw,drawSanctuary,drawAura,auraStep,hazardSafe});
});
