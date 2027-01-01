// FIELD v2.1 hazards. Author-approved trap damage and beam reach; existing movement and timings retained.
import {FieldTraps as ArrowTraps} from '../v1.6.24/field-traps.js';
import {campaignTraps as previousTraps} from '../v1.6.40/field-hazards.js';
import {canStand,clearRoute,trail} from '../v1.6.40/pursuit-routes.js';

const AREAS=new Set(['遺跡・外周','荒野・追跡を振り切れ','シェルター深部','収容区・ロザを捜せ','遺跡・父の足跡','前線・退路確保','増援の発生源へ','次元城・係留区']);
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]];
const PIT_AREAS=new Set(['遺跡・外周','シェルター深部','遺跡・父の足跡']);
const RING=1.1,BOMB=1.55,PUSH=.54,LASER_WARN=.85,LASER_ON=.58,LASER_REST=2.25;
export const ARROW_DAMAGE=20,BOMB_DAMAGE=80,LASER_DAMAGE=12;
export const LASER_HIT_INTERVAL=.18,LASER_MAX_HITS=3,LASER_PUSH_DISTANCE=46,LASER_PUSH_TIME=.18;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), clamp=(n,min,max)=>Math.max(min,Math.min(max,n)),tau=Math.PI*2;
function clearLength(world,x,y,dx,dy,max,r=3){
 let n=0;for(let i=4;i<=max;i+=4){if(!canStand(x+dx*i,y+dy*i,r,world))break;n=i;}return n;
}
// Exact ray to the first solid obstruction or world edge (including non-cardinal editor beams).
export function laserWallLength(world,x,y,dx,dy,r=3){
 const len=Math.hypot(dx,dy);if(!Number.isFinite(len)||len<1e-8||!canStand(x,y,r,world))return 0;
 dx/=len;dy/=len;
 const edge=(p,v,min,max)=>Math.abs(v)<1e-8?Infinity:(v>0?(max-p)/v:(min-p)/v);
 let reach=Math.min(edge(x,dx,r,world.width-r),edge(y,dy,r,world.height-r));
 function slab(p,v,lo,hi){if(Math.abs(v)<1e-8)return p>lo&&p<hi?[-Infinity,Infinity]:null;const a=(lo-p)/v,b=(hi-p)/v;return [Math.min(a,b),Math.max(a,b)];}
 for(const o of world.obstacles||[]){
  const ix=slab(x,dx,o.x-r,o.x+o.w+r),iy=slab(y,dy,o.y-r,o.y+o.h+r);if(!ix||!iy)continue;
  const start=Math.max(ix[0],iy[0],0),end=Math.min(ix[1],iy[1]);if(start<end&&start<reach)reach=start;
 }
 return Number.isFinite(reach)?Math.max(0,reach):0;
}
function reachableRadius(t,p,world){
 const d=dist(t,p);
 return d<=t.radius&&(d<.01||clearRoute(t.x,t.y,p.x,p.y,2,world));
}
// Use the same center-radius and wall-shadow test as the player. Keep authored invulnerability
// and the existing enemy HP/death callback (including one-time EXP); no special kill shortcut.
export function damageBombEnemies(t,system,world){
 if(t?.kind!=='bomb'||!system?.active||!Array.isArray(system.enemies))return [];
 const hits=[];
 for(const e of system.enemies.slice()){
  const combat=e?.combat;if(!combat?.enabled||combat.hp<=0||e.hp<=0||e.dormant||e.noiseForm||e.airborne||combat.invulnerable||!reachableRadius(t,e,world))continue;
  const amount=Math.min(BOMB_DAMAGE,combat.hp);
  combat.hp-=amount;combat.regenTimer=0;combat.flash=.45;
  combat.impacts.push({x:e.x,y:e.y,life:.25,damage:amount});
  combat.onHp(combat.hp);hits.push({id:e.id,damage:amount,hp:combat.hp});
 }
 // Invalidate proximity targets immediately, as the ordinary enemy tick does after death.
 if(hits.some(h=>h.hp===0))system.enemies=system.enemies.filter(e=>e.hp>0);
 return hits;
}
function laneDistance(t,p){
 const q=clamp((p.x-t.x)*t.dx+(p.y-t.y)*t.dy,0,t.length);
 return Math.hypot(p.x-t.x-t.dx*q,p.y-t.y-t.dy*q);
}
function inLaser(t,p,world){return laneDistance(t,p)<19&&reachableRadius({...t,radius:t.length+19},p,world);}
function laserPush(t){return {dx:t.dx,dy:t.dy,remaining:LASER_PUSH_DISTANCE,time:LASER_PUSH_TIME};}
// Same ray mask, pulse amount and swept knockback contract as the player.
// The enemy movement loop applies the impulse, preserving world and actor collisions.
export function damageLaserEnemies(t,system,world){
 if(t?.kind!=='laser'||!system?.active||!Array.isArray(system.enemies))return [];
 const hits=[];
 for(const e of system.enemies.slice()){
  const combat=e?.combat;if(!combat?.enabled||combat.hp<=0||e.hp<=0||e.dormant||e.noiseForm||e.airborne||combat.invulnerable||!inLaser(t,e,world))continue;
  const amount=Math.min(LASER_DAMAGE,combat.hp);combat.hp-=amount;combat.regenTimer=0;combat.flash=.45;
  combat.impacts.push({x:e.x,y:e.y,life:.25,damage:amount});
  if(combat.hp>0){combat.knockback=laserPush(t);e.windup=null;e.dash=null;e.moving=false;e.route=null;}
  combat.onHp(combat.hp);hits.push({id:e.id,damage:amount,hp:combat.hp});
 }
 if(hits.some(h=>h.hp===0))system.enemies=system.enemies.filter(e=>e.hp>0);
 return hits;
}
export function campaignTraps(scene){
 const old=previousTraps(scene).map(d=>d.kind==='bomb'?({...d,damage:BOMB_DAMAGE}):d.kind==='laser'?({...d,damage:LASER_DAMAGE}):d.direction?({...d,damage:ARROW_DAMAGE}):d);
 if(scene.revisit||scene.runway||scene.userTiles||!AREAS.has(scene.name))return old;
 const options=[],extras=[];
 for(const a of scene.paths||[])for(let y=a.y+32;y<a.y+a.h;y+=64)for(let x=a.x+32;x<a.x+a.w;x+=64){
  const n={x,y};
  if(dist(n,scene.spawn)<148||options.some(b=>dist(n,b)<30)||old.some(b=>dist(n,b)<84)||
   scene.targets.some(b=>dist(n,b)<76)||!canStand(x,y,18,scene.world)||!trail(scene.world,scene.spawn,n,12).length)continue;
  const dir=DIRS.map(([dx,dy])=>({dx,dy,push:clearLength(scene.world,x,y,dx,dy,144,17),beam:clearLength(scene.world,x,y,dx,dy,192),fullBeam:laserWallLength(scene.world,x,y,dx,dy)}));
  options.push({...n,dir});
 }
 options.sort((a,b)=>dist(a,scene.spawn)-dist(b,scene.spawn));
 let pad;
 for(const n of options){const d=n.dir.filter(m=>m.push>=80).sort((a,b)=>b.push-a.push)[0];if(!d)continue;pad={kind:'push',x:n.x,y:n.y,dx:d.dx,dy:d.dy};extras.push(pad);break;}
 for(const n of options){if(pad&&dist(pad,n)<96)continue;
  const d=n.dir.filter(m=>{
   // Recheck authored spawn and required objectives against the extended beam, not just its former 192px preview.
   const probe={...n,...m,length:m.fullBeam};
   return m.beam>=116&&laneDistance(probe,scene.spawn)>60&&!scene.targets.some(t=>laneDistance(probe,t)<53);
  }).sort((a,b)=>b.beam-a.beam)[0];
  if(!d)continue;extras.push({kind:'laser',x:n.x,y:n.y,dx:d.dx,dy:d.dy,length:d.fullBeam,damage:LASER_DAMAGE});break;
 }
 // Downstairs has its own return hatch. Select at most one optional pit in suitable dungeons,
 // never on an objective or in the extended beam/another trap's immediate vicinity.
 if(PIT_AREAS.has(scene.name)){
  const obstacles=[...old,...extras],safeFromTraps=p=>obstacles.every(t=>{
   if(dist(p,t)<(t.kind==='bomb'?(Number(t.radius)||68)+12:52))return false;
   if(t.kind==='laser')return laneDistance(t,p)>37;
   if(t.direction){const v={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[t.direction];if(v){const[dx,dy]=v,l=clearLength(scene.world,t.x,t.y,dx,dy,(t.range||3)*64,3);if(laneDistance({...t,dx,dy,length:l},p)<30)return false;}}
   return true;
  });
  const pool=[...options];for(const a of scene.paths||[])for(let y=a.y+16;y<a.y+a.h;y+=32)for(let x=a.x+16;x<a.x+a.w;x+=32){if(!pool.some(p=>dist(p,{x,y})<12))pool.push({x,y});}
  pool.sort((a,b)=>dist(a,scene.spawn)-dist(b,scene.spawn));
  for(const n of pool){
   if(dist(n,scene.spawn)<170||scene.targets.some(t=>dist(n,t)<92)||!canStand(n.x,n.y,18,scene.world)||!safeFromTraps(n)||!trail(scene.world,scene.spawn,n,12).length)continue;
   const back=DIRS.map(([dx,dy])=>({x:n.x+dx*62,y:n.y+dy*62})).find(q=>canStand(q.x,q.y,18,scene.world)&&clearRoute(n.x,n.y,q.x,q.y,18,scene.world)&&safeFromTraps(q)&&scene.targets.every(t=>dist(q,t)>55));
   if(!back)continue;
   extras.push({kind:'pit',x:n.x,y:n.y,radius:22,returnX:back.x,returnY:back.y});break;
  }
 }
 return [...old,...extras];
}
function phase(t,state,seconds){t.state=state;t.timer=seconds;}
function circle(c,x,y,r){c.beginPath();c.arc(x,y,Math.max(0,r),0,tau);}
function line(c,x,y,ex,ey,color,width){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.stroke();}
function label(c,t,text,color){c.fillStyle=color;c.font='bold 14px system-ui';c.textAlign='center';c.fillText(text,t.x,t.y-19);}
function glow(c,x,y,size,colors){const g=c.createRadialGradient(x,y,0,x,y,size);colors.forEach(([at,ink])=>g.addColorStop(at,ink));c.fillStyle=g;circle(c,x,y,size);c.fill();}
// Adopted six-executive blast atlas, 4 columns x 2 rows, with a layered fallback while decoding.
let burstAtlas=null;
function explosionAtlas(){
 if(!burstAtlas&&typeof Image==='function'){burstAtlas=new Image();burstAtlas.decoding='async';burstAtlas.src=new URL('./story-assets/executive-burst-0101.webp',import.meta.url).href;}
 return burstAtlas;
}
const dir={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]};
function polygon(c,points,color){c.fillStyle=color;c.beginPath();for(let i=0;i<points.length;i++){const [x,y]=points[i];i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.fill();}
function drawPit(c,t){
 const {x,y,radius:r}=t;c.save();try{
  c.fillStyle='#10141bcf';c.beginPath();c.ellipse(x,y+5,r+6,r*.60+5,0,0,tau);c.fill();
  c.fillStyle='#6b6154';c.beginPath();c.ellipse(x,y,r+4,r*.65,0,0,tau);c.fill();
  const g=c.createRadialGradient(x,y+5,1,x,y,r);g.addColorStop(0,'#040608');g.addColorStop(.7,'#0b1118');g.addColorStop(1,'#29252a');c.fillStyle=g;c.beginPath();c.ellipse(x,y-1,r-1,r*.57,0,0,tau);c.fill();
  for(let i=0;i<7;i++){const a=i*tau/7,dx=Math.cos(a),dy=Math.sin(a)*.56;line(c,x+dx*r,y+dy*r,x+dx*(r+7),y+dy*(r+6),'#343138',1.5);}
  c.globalAlpha=.86;label(c,t,'落とし穴','#f0cc98');
 }finally{c.restore();}
}
function detailedArrow(c,x,y,dx,dy,distance){
 c.save();try{
  c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.lineCap='round';
  const length=Math.min(38,Math.max(15,distance+12)),tail=-length;
  // Dusty motion wake; the physical tip stays at precisely the original collision coordinate.
  const wake=c.createLinearGradient(tail-37,0,-8,0);
  wake.addColorStop(0,'#e6ecf000');wake.addColorStop(.7,'#d7eaff4d');wake.addColorStop(1,'#eef4f070');
  c.globalAlpha=.8;polygon(c,[[tail-37,0],[-11,-3],[-7,0],[-11,3]],wake);c.globalAlpha=1;
  c.strokeStyle='#151316aa';c.lineWidth=4.8;c.beginPath();c.moveTo(tail,2);c.lineTo(-9,2);c.stroke();
  const shaft=c.createLinearGradient(0,-2.4,0,2.4);shaft.addColorStop(0,'#e9c49a');shaft.addColorStop(.35,'#9d6d48');shaft.addColorStop(.75,'#50362d');shaft.addColorStop(1,'#b98b62');
  c.fillStyle=shaft;c.fillRect(tail,-1.45,length-8,2.9);c.fillStyle='#4e4a47';c.fillRect(-12,-2,5,4);
  // Two split fletchings and a bright forged head. No magical laser-line substitute.
  polygon(c,[[tail,0],[tail-1,-6],[tail+8,-4],[tail+12,0]],'#b0a8a0');
  polygon(c,[[tail,0],[tail-1,6],[tail+8,4],[tail+12,0]],'#615d5a');
  c.strokeStyle='#e8e6dfaa';c.lineWidth=.7;c.beginPath();c.moveTo(tail,-4);c.lineTo(tail+7,-1);c.moveTo(tail,4);c.lineTo(tail+7,1);c.stroke();
  polygon(c,[[-15,-5],[0,0],[-15,5],[-11,0]],'#838e99');
  polygon(c,[[-15,-5],[0,0],[-11,0]],'#eff5fa');
  polygon(c,[[-11,0],[0,0],[-15,5]],'#505b67');
  c.strokeStyle='#fff5cf';c.lineWidth=.9;c.beginPath();c.moveTo(-11,-2);c.lineTo(-2,0);c.stroke();
 }finally{c.restore();}
}
class DetailedArrowTraps extends ArrowTraps{
 draw(c){for(const t of this.rows){
  const [dx,dy]=dir[t.direction],[ex,ey]=this.lane(t);c.save();
  c.fillStyle='#312735';c.strokeStyle='#deb075';c.lineWidth=2;c.fillRect(t.x-10,t.y-10,20,20);c.strokeRect(t.x-10,t.y-10,20,20);
  c.save();c.translate(t.x,t.y);c.rotate(Math.atan2(dy,dx));c.fillStyle='#101216';c.fillRect(-8,-3,17,6);c.strokeStyle='#727d82';c.lineWidth=1.3;c.strokeRect(-8,-3,17,6);c.restore();
  if(t.state==='warning'){c.strokeStyle='#ffbe53';c.lineWidth=7;c.globalAlpha=.65;c.setLineDash([12,8]);c.beginPath();c.moveTo(t.x,t.y);c.lineTo(ex,ey);c.stroke();c.setLineDash([]);c.globalAlpha=1;c.fillStyle='#ffde96';c.font='bold 17px sans-serif';c.fillText('!',t.x-4,t.y-15);}
  if(t.arrow)detailedArrow(c,t.x+dx*t.arrow.distance,t.y+dy*t.arrow.distance,dx,dy,t.arrow.distance);
  c.restore();
 }}
}
function blast(c,x,y,r,p,atlas){
 const elapsed=p*BOMB,alpha=Math.max(0,1-p),flash=Math.max(0,1-elapsed/.30);
 // Low smoke and dust remain anchored to the game-space blast center.
 c.save();try{
  c.globalAlpha=.55*Math.sin(Math.PI*Math.min(1,p));c.fillStyle='#2b241f';c.beginPath();c.ellipse(x,y+6,r*(.40+.55*p),r*(.17+.25*p),0,0,tau);c.fill();
  if(flash>0){
   c.globalAlpha=.83*flash;glow(c,x,y,r*(.38+.9*Math.min(1,p*6)),[[0,'#fffde7'],[.27,'#ffd78b'],[.58,'#f96f23a9'],[1,'#ff350000']]);
   c.globalAlpha=.8*flash;c.strokeStyle='#fff0b5';c.lineWidth=3;circle(c,x,y,r*(.18+Math.min(1,p*4)));c.stroke();
  }
  for(let i=0;i<9;i++){const a=i*2.399963,u=r*(.16+.69*p)*(1+(i%3)*.12),xx=x+Math.cos(a)*u,yy=y+Math.sin(a)*u-16*p;c.globalAlpha=.62*Math.sin(Math.PI*p);glow(c,xx,yy,8+r*(.09+.16*p),[[0,'#332f2ce0'],[.46,'#5f5349bd'],[.76,'#6f5d4e65'],[1,'#75675e00']]);}
  if(atlas?.complete&&atlas.naturalWidth>0&&atlas.naturalHeight>0&&elapsed<1.34){
   const frame=Math.min(7,Math.floor(elapsed/(1.08/8))),cw=atlas.naturalWidth/4,ch=atlas.naturalHeight/2,size=r*2.8;
   c.globalAlpha=elapsed>.8?Math.max(0,(1.34-elapsed)/.54):1;c.imageSmoothingEnabled=true;
   c.drawImage(atlas,(frame%4)*cw,Math.floor(frame/4)*ch,cw,ch,x-size/2,y-size/2,size,size);
  }else if(elapsed<.85){
   // Asset load failure keeps a multi-lobed orange-white fireball, not a blank effect.
   c.globalAlpha=Math.max(0,1-elapsed/.85);
   for(let i=0;i<7;i++){const a=i*2.399963,u=r*p*.7;glow(c,x+Math.cos(a)*u,y+Math.sin(a)*u-7*p,r*(.25+.38*p),[[0,'#fff7bd'],[.35,'#ffc04c'],[.7,'#df5318d9'],[1,'#f32e0000']]);}
  }
  for(let i=0;i<20;i++){
   const a=i*2.399963,s=r*(.18+(i%5)*.08),travel=s+(r*(.38+(i%7)*.16))*Math.min(1,p*1.75);
   const xx=x+Math.cos(a)*travel,yy=y+Math.sin(a)*travel-r*.30*Math.sin(Math.PI*p);
   c.globalAlpha=Math.pow(alpha,1.45)*.93;c.save();c.translate(xx,yy);c.rotate(a+p*(i%5-2));
   if(i%4===0){polygon(c,[[-3,-1],[2,-2],[4,0],[0,3]],'#50382b');c.strokeStyle='#df9c5e';c.lineWidth=.6;c.stroke();}
   else{line(c,-8*(1-p),0,1,0,i%3===0?'#fff5be':'#ff9b49',1.7);c.fillStyle='#fff3c8';c.fillRect(0,-.65,2,1.3);}
   c.restore();
  }
 }finally{c.restore();}
}
// Knockback graphics depend only on the current physical actor/impulse. Never move it.
export function paintFieldKnockbackPose(c,p,k,draw,scale=1,reduced=false){
 if(!k||p.downed||reduced)return draw();
 const dx=Number(k.dx)||0,dy=Number(k.dy)||0,force=clamp(Number(k.remaining)/86,0,1),sign=Math.sign(dx)||Math.sign(dy)||1;
 const lift=(9+force*24)*scale,tilt=sign*(.23+force*.36);
 c.save();try{
  for(let j=0;j<5;j++){
   const offset=(j-2)*7*scale,trail=(20+force*31+j*5)*scale,xx=p.x-dy*offset,yy=p.y-12*scale+dx*offset;
   c.globalAlpha=.22+force*.44;c.lineCap='round';
   line(c,xx-dx*trail,yy-dy*trail,xx-dx*8*scale,yy-dy*8*scale,'#e0e7e6',1.2+j%2);
  }
  c.globalAlpha=1;c.fillStyle='#11182060';c.beginPath();c.ellipse(p.x,p.groundY??p.y,12*scale,4*scale,0,0,tau);c.fill();
  c.translate(p.x,p.y-18*scale-lift);c.rotate(tilt);c.translate(-p.x,-p.y+18*scale);
  return draw();
 }finally{c.restore();}
}
// Landing dust is purely transient, tied to the end of the real knockback.
export function createFieldKnockbackFx(){
 let active=null,landing=null;
 return {
  reset(){active=null;landing=null;},
  update(k,p,dt){
   dt=clamp(Number(dt)||0,0,.1);
   if(k){
    if(active?.key!==k){active={key:k,x:p.x,y:p.y,dx:k.dx,dy:k.dy};landing=null;}
    return false;
   }
   if(active){
    const travelled=Math.hypot(p.x-active.x,p.y-active.y);
    if(travelled>4){landing={x:p.x,y:p.groundY??p.y,dx:active.dx,dy:active.dy,age:0};active=null;return true;}
    active=null;
   }
   if(landing){landing.age+=dt;if(landing.age>.42)landing=null;}
   return false;
  },
  draw(c,reduced=false){
   if(!landing||reduced)return;
   const p=clamp(landing.age/.42,0,1),{x,y}=landing;c.save();try{
    c.globalAlpha=(1-p)*.65;c.strokeStyle='#e2d0b4';c.lineWidth=2-p;c.beginPath();c.ellipse(x,y,9+22*p,3+8*p,0,0,tau);c.stroke();
    for(let i=0;i<8;i++){
     const a=i*2.399963,r=7+22*p,g=4+5*p;
     c.globalAlpha=(1-p)*(.38+(i%3)*.1);glow(c,x+Math.cos(a)*r-landing.dx*p*6,y+Math.sin(a)*r*.44-landing.dy*p*6,g,[[0,'#c8ad8cbb'],[.65,'#8f7b6b66'],[1,'#8f7b6b00']]);
    }
   }finally{c.restore();}
  }
 };
}

export class FieldTraps{
 constructor(world,defs=[]){
  this.world=world;this.arrows=new DetailedArrowTraps(world,defs.filter(d=>!['bomb','push','laser','pit'].includes(d.kind)).map(d=>({...d,damage:ARROW_DAMAGE})));
  this.bombs=defs.filter(d=>d.kind==='bomb').map(d=>({...d,damage:BOMB_DAMAGE}));
  if(this.bombs.length)explosionAtlas();
  this.pads=defs.filter(d=>d.kind==='push').map(d=>({...d}));
  this.pits=defs.filter(d=>d.kind==='pit').map(d=>({...d,radius:Number(d.radius)||22}));
  this.lasers=defs.filter(d=>d.kind==='laser').map(d=>{const n=Math.hypot(d.dx,d.dy)||1,dx=d.dx/n,dy=d.dy/n;return {...d,dx,dy,damage:LASER_DAMAGE,length:laserWallLength(world,d.x,d.y,dx,dy)};}).filter(d=>d.length>32);
  this.reset();
 }
 reset(){this.arrows.reset();for(const t of [...this.bombs,...this.pads,...this.pits])phase(t,'ready',0);
  for(const t of this.lasers){phase(t,'rest',LASER_REST);t.hit=false;t.pulses=0;}}
 tick(dt,p,air,onHit,onBurst=()=>{},onBombImpact=()=>{},onLaserImpact=()=>{},onPitFall=()=>false){
  dt=clamp(Number(dt)||0,0,.1);
  const before=this.arrows.rows.map(t=>t.state);
  this.arrows.tick(dt,p,air,damage=>onHit(damage,'arrow'));
  this.arrows.rows.forEach((t,i)=>{if(before[i]!=='firing'&&t.state==='firing')onBurst({...t,kind:'arrow'});});
  for(const t of this.bombs){
   if(t.state==='ready'&&!air&&dist(t,p)<25)phase(t,'warning',RING);
   else if(t.state==='warning'&&(t.timer-=dt)<=1e-7){
    phase(t,'burst',BOMB);onBurst(t);
    if(!air&&reachableRadius(t,p,this.world))onHit(t.damage,'bomb');
    onBombImpact(t);
   }else if(t.state==='burst'&&(t.timer-=dt)<=0)phase(t,'spent',0);
  }
  for(const t of this.pads){
   if(t.state==='ready'&&!air&&dist(t,p)<27)phase(t,'warning',PUSH);
   else if(t.state==='warning'&&(t.timer-=dt)<=1e-7){
    phase(t,'pulse',.32);onBurst(t);
    if(!air&&dist(t,p)<34)onHit(0,'push',{dx:t.dx,dy:t.dy,remaining:86,time:.33});
   }else if(t.state==='pulse'&&(t.timer-=dt)<=0)phase(t,'cooldown',1.35);
   else if(t.state==='cooldown'&&(t.timer-=dt)<=0)phase(t,'ready',0);
  }
  for(const t of this.lasers){
   t.timer-=dt;
   if(t.state==='rest'&&t.timer<=1e-7)phase(t,'warning',LASER_WARN);
   else if(t.state==='warning'&&t.timer<=1e-7){phase(t,'pulse',LASER_ON);t.hit=false;t.pulses=0;onBurst(t);}
   else if(t.state==='pulse'&&t.timer<=1e-7)phase(t,'rest',LASER_REST);
   // Three fixed pulses per illumination. Hit eligibility is tested anew for every pulse,
   // independent of rendering speed, and the same scheduled pulse reaches every target.
   if(t.state==='pulse')while(t.pulses<LASER_MAX_HITS&&LASER_ON-t.timer+1e-7>=t.pulses*LASER_HIT_INTERVAL){
    t.pulses++;
    if(!air&&inLaser(t,p,this.world)){t.hit=true;onHit(t.damage,'laser',laserPush(t));}
    onLaserImpact(t);
   }
  }
  for(const t of this.pits){
   if(t.state==='cooldown'){if(dist(t,p)>t.radius+24)t.state='ready';continue;}
   if(t.state==='ready'&&!air&&dist(t,p)<t.radius&&onPitFall(t)!==false){t.state='cooldown';break;}
  }
 }
 drawGround(c){for(const t of this.pits)drawPit(c,t);}
 draw(c,{skipGround=false}={}){
  this.arrows.draw(c);
  if(!skipGround)this.drawGround(c);
  for(const t of this.bombs){
   const {x,y,radius:r}=t;c.save();
   c.fillStyle=t.state==='spent'?'#29262a':'#562e37';c.strokeStyle=t.state==='spent'?'#766f7c':'#ffd18c';c.lineWidth=2;circle(c,x,y,10);c.fill();c.stroke();
   if(t.state==='warning'){
    c.globalAlpha=.56+.42*Math.sin(t.timer*15)**2;c.fillStyle='#e94c3434';c.setLineDash([6,5]);circle(c,x,y,r);c.fill();c.stroke();c.setLineDash([]);
    label(c,t,'爆発注意','#fff2b6');c.globalAlpha=1;c.strokeStyle='#ffdf9b';c.beginPath();c.arc(x,y,14,-Math.PI/2,-Math.PI/2+tau*clamp(t.timer/RING,0,1));c.stroke();
   }else if(t.state==='burst'){
    blast(c,x,y,r,clamp(1-t.timer/BOMB,0,1),explosionAtlas());
   }
   c.restore();
  }
  for(const t of this.pads){
   const {x,y,dx,dy}=t;c.save();
   c.fillStyle='#1b4354';c.strokeStyle=t.state==='warning'?'#e8ff97':'#8fecf5';c.lineWidth=2;c.fillRect(x-16,y-16,32,32);c.strokeRect(x-16,y-16,32,32);
   c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.fillStyle=t.state==='cooldown'?'#567987':'#e4ffff';
   c.beginPath();c.moveTo(-11,-5);c.lineTo(3,-5);c.lineTo(3,-10);c.lineTo(12,0);c.lineTo(3,10);c.lineTo(3,5);c.lineTo(-11,5);c.closePath();c.fill();c.restore();
   if(t.state==='warning'){c.save();label(c,t,'吹き飛ばし注意','#e8ff97');c.strokeStyle='#b5f9fa';c.setLineDash([5,5]);circle(c,x,y,34);c.stroke();c.restore();}
   if(t.state==='pulse'){c.save();c.globalAlpha=clamp(t.timer/.32,0,1);c.lineCap='round';for(let i=-3;i<=3;i++){const off=i*8,len=110-i*i*7;line(c,x-dy*off,y+dx*off,x+dx*len-dy*off,y+dy*len+dx*off,'#61c9ee70',9);line(c,x-dy*off,y+dx*off,x+dx*len-dy*off,y+dy*len+dx*off,'#e0fcff',2.5);}c.restore();}
  }
  for(const t of this.lasers){
   const {x,y,dx,dy,length:l}=t,ex=x+dx*l,ey=y+dy*l;c.save();c.strokeStyle='#96aeef';c.fillStyle='#292946';c.lineWidth=2;c.fillRect(x-9,y-9,18,18);c.strokeRect(x-9,y-9,18,18);
   if(t.state==='warning'){c.globalAlpha=.67+.31*Math.sin(t.timer*15)**2;c.setLineDash([9,7]);line(c,x,y,ex,ey,'#ffde86',5);c.setLineDash([]);label(c,t,'レーザー注意','#fff0b1');}
   if(t.state==='pulse'){
    const shimmer=.86+.14*Math.sin(t.timer*70);c.lineCap='round';
    line(c,x,y,ex,ey,'#9526e54d',40);line(c,x,y,ex,ey,'#be53f6b5',23);line(c,x,y,ex,ey,'#ffb2ff',10);
    c.globalAlpha=shimmer;line(c,x,y,ex,ey,'#fff7ff',4.5);c.globalAlpha=1;
    const segments=Math.min(34,Math.max(3,Math.ceil(l/34)));c.strokeStyle='#efcbffbc';c.lineWidth=1.8;c.beginPath();
    for(let j=0;j<=segments;j++){const q=j/segments,offset=j===0||j===segments?0:Math.sin(j*4.1-t.timer*80)*9;const xx=x+dx*l*q-dy*offset,yy=y+dy*l*q+dx*offset;j?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();
    glow(c,ex,ey,18+4*shimmer,[[0,'#fffaff'],[.35,'#f8b9ffc9'],[.70,'#b344f56b'],[1,'#a033ff00']]);
    for(let i=0;i<7;i++){const a=i*2.39996+t.timer*9,r=8+13*(.5+.5*Math.sin(i*3.1+t.timer*40));line(c,ex,ey,ex+Math.cos(a)*r,ey+Math.sin(a)*r,'#e9c2ffaa',1.2);}
   }
   c.restore();
  }
 }
}
