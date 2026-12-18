// Game-only hazards. Keep historical arrow mechanics and bomb placement.
import {FieldTraps as ArrowTraps} from '../v1.6.24/field-traps.js';
import {campaignTraps as previousTraps} from '../v1.6.40/field-hazards.js';
import {canStand,trail} from '../v1.6.40/pursuit-routes.js';

const AREAS=new Set(['遺跡・外周','荒野・追跡を振り切れ','シェルター深部','収容区・ロザを捜せ','遺跡・父の足跡','前線・退路確保','増援の発生源へ','次元城・係留区']);
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]];
const RING=1.1,BOMB=1.55,PUSH=.54,LASER_WARN=.85,LASER_ON=.58,LASER_REST=2.25;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), clamp=(n,min,max)=>Math.max(min,Math.min(max,n)),tau=Math.PI*2;
function clearLength(world,x,y,dx,dy,max,r=3){
 let n=0;for(let i=4;i<=max;i+=4){if(!canStand(x+dx*i,y+dy*i,r,world))break;n=i;}return n;
}
function reachableRadius(t,p,world){
 const d=dist(t,p);
 return d<=t.radius&&(d<.01||clearLength(world,t.x,t.y,(p.x-t.x)/d,(p.y-t.y)/d,d+4,2)+4>=d);
}
function laneDistance(t,p){
 const q=clamp((p.x-t.x)*t.dx+(p.y-t.y)*t.dy,0,t.length);
 return Math.hypot(p.x-t.x-t.dx*q,p.y-t.y-t.dy*q);
}
export function campaignTraps(scene){
 const old=previousTraps(scene);
 if(scene.revisit||scene.runway||scene.userTiles||!AREAS.has(scene.name))return old;
 const options=[],extras=[];
 for(const a of scene.paths||[])for(let y=a.y+32;y<a.y+a.h;y+=64)for(let x=a.x+32;x<a.x+a.w;x+=64){
  const n={x,y};
  if(dist(n,scene.spawn)<148||options.some(b=>dist(n,b)<30)||old.some(b=>dist(n,b)<84)||
   scene.targets.some(b=>dist(n,b)<76)||!canStand(x,y,18,scene.world)||!trail(scene.world,scene.spawn,n,12).length)continue;
  const dir=DIRS.map(([dx,dy])=>({dx,dy,push:clearLength(scene.world,x,y,dx,dy,144,17),beam:clearLength(scene.world,x,y,dx,dy,192)}));
  options.push({...n,dir});
 }
 options.sort((a,b)=>dist(a,scene.spawn)-dist(b,scene.spawn));
 let pad;
 for(const n of options){const d=n.dir.filter(m=>m.push>=80).sort((a,b)=>b.push-a.push)[0];if(!d)continue;pad={kind:'push',x:n.x,y:n.y,dx:d.dx,dy:d.dy};extras.push(pad);break;}
 for(const n of options){if(pad&&dist(pad,n)<96)continue;
  const d=n.dir.filter(m=>{
   const probe={...n,...m,length:m.beam};
   return m.beam>=116&&laneDistance(probe,scene.spawn)>60&&!scene.targets.some(t=>laneDistance(probe,t)<53);
  }).sort((a,b)=>b.beam-a.beam)[0];
  if(!d)continue;extras.push({kind:'laser',x:n.x,y:n.y,dx:d.dx,dy:d.dy,length:d.beam,damage:12});break;
 }
 return [...old,...extras];
}
function phase(t,state,seconds){t.state=state;t.timer=seconds;}
function circle(c,x,y,r){c.beginPath();c.arc(x,y,Math.max(0,r),0,tau);}
function line(c,x,y,ex,ey,color,width){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.stroke();}
function label(c,t,text,color){c.fillStyle=color;c.font='bold 14px system-ui';c.textAlign='center';c.fillText(text,t.x,t.y-19);}
function glow(c,x,y,size,colors){const g=c.createRadialGradient(x,y,0,x,y,size);colors.forEach(([at,ink])=>g.addColorStop(at,ink));c.fillStyle=g;circle(c,x,y,size);c.fill();}
export class FieldTraps{
 constructor(world,defs=[]){
  this.world=world;this.arrows=new ArrowTraps(world,defs.filter(d=>!['bomb','push','laser'].includes(d.kind)));
  this.bombs=defs.filter(d=>d.kind==='bomb').map(d=>({...d}));
  this.pads=defs.filter(d=>d.kind==='push').map(d=>({...d}));
  this.lasers=defs.filter(d=>d.kind==='laser').map(d=>({...d,length:clearLength(world,d.x,d.y,d.dx,d.dy,d.length||192)})).filter(d=>d.length>32);
  this.reset();
 }
 reset(){this.arrows.reset();for(const t of [...this.bombs,...this.pads])phase(t,'ready',0);
  for(const t of this.lasers){phase(t,'rest',LASER_REST);t.hit=false;}}
 tick(dt,p,air,onHit,onBurst=()=>{}){
  dt=clamp(Number(dt)||0,0,.1);
  this.arrows.tick(dt,p,air,damage=>onHit(damage,'arrow'));
  for(const t of this.bombs){
   if(t.state==='ready'&&!air&&dist(t,p)<25)phase(t,'warning',RING);
   else if(t.state==='warning'&&(t.timer-=dt)<=1e-7){
    phase(t,'burst',BOMB);onBurst(t);
    if(!air&&reachableRadius(t,p,this.world))onHit(t.damage,'bomb');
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
   else if(t.state==='warning'&&t.timer<=1e-7){phase(t,'pulse',LASER_ON);t.hit=false;onBurst(t);}
   else if(t.state==='pulse'&&t.timer<=1e-7)phase(t,'rest',LASER_REST);
   if(t.state==='pulse'&&!t.hit&&!air&&laneDistance(t,p)<19&&reachableRadius({...t,radius:t.length+19},p,this.world)){t.hit=true;onHit(t.damage,'laser');}
  }
 }
 draw(c){
  this.arrows.draw(c);
  for(const t of this.bombs){
   const {x,y,radius:r}=t;c.save();
   c.fillStyle=t.state==='spent'?'#29262a':'#562e37';c.strokeStyle=t.state==='spent'?'#766f7c':'#ffd18c';c.lineWidth=2;circle(c,x,y,10);c.fill();c.stroke();
   if(t.state==='warning'){
    c.globalAlpha=.56+.42*Math.sin(t.timer*15)**2;c.fillStyle='#e94c3434';c.setLineDash([6,5]);circle(c,x,y,r);c.fill();c.stroke();c.setLineDash([]);
    label(c,t,'爆発注意','#fff2b6');c.globalAlpha=1;c.strokeStyle='#ffdf9b';c.beginPath();c.arc(x,y,14,-Math.PI/2,-Math.PI/2+tau*clamp(t.timer/RING,0,1));c.stroke();
   }else if(t.state==='burst'){
    const p=clamp(1-t.timer/BOMB,0,1),z=r*(.27+Math.min(1,p*3.0)*.87);
    if(p<.32){c.globalAlpha=1-p*2.15;glow(c,x,y,z,[[0,'#fffbdb'],[.34,'#ffe182f2'],[.67,'#ff7d3fce'],[1,'#ff493500']]);}
    c.globalAlpha=Math.max(.06,1-p*.94);c.strokeStyle=p<.3?'#ffbd68':'#ed8051';c.lineWidth=5-p*3;circle(c,x,y,z+5);c.stroke();
    for(let i=0;i<18;i++){
     const a=i*2.39997,u=r*(.23+p*(.5+(i%5)*.14)),b=x+Math.cos(a)*u,d=y+Math.sin(a)*u;
     c.globalAlpha=(1-p)**1.4;c.fillStyle=i%3===0?'#fff4a8':'#fb844b';circle(c,b,d,2.8-p*1.7);c.fill();
    }
    for(let i=0;i<8;i++){
     const a=i*tau/8,u=13+p*(r*.68),b=x+Math.cos(a)*u,d=y+Math.sin(a)*u-p*10;
     c.globalAlpha=.45*Math.sin(Math.PI*p);glow(c,b,d,12+16*p,[[0,'#9a6258cc'],[.63,'#7d5969a3'],[1,'#5b485700']]);
    }
   }
   c.restore();
  }
  for(const t of this.pads){
   const {x,y,dx,dy}=t;c.save();
   c.fillStyle='#1b4354';c.strokeStyle=t.state==='warning'?'#e8ff97':'#8fecf5';c.lineWidth=2;c.fillRect(x-16,y-16,32,32);c.strokeRect(x-16,y-16,32,32);
   c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.fillStyle=t.state==='cooldown'?'#567987':'#e4ffff';
   c.beginPath();c.moveTo(-11,-5);c.lineTo(3,-5);c.lineTo(3,-10);c.lineTo(12,0);c.lineTo(3,10);c.lineTo(3,5);c.lineTo(-11,5);c.closePath();c.fill();c.restore();
   if(t.state==='warning'){c.save();label(c,t,'吹き飛ばし注意','#e8ff97');c.strokeStyle='#b5f9fa';c.setLineDash([5,5]);circle(c,x,y,34);c.stroke();c.restore();}
   if(t.state==='pulse'){c.save();c.globalAlpha=clamp(t.timer/.32,0,1);for(let i=-2;i<=2;i++)line(c,x-dy*i*6,y+dx*i*6,x+dx*(66-i*i*7)-dy*i*6,y+dy*(66-i*i*7)+dx*i*6,'#c9fbff',3);c.restore();}
  }
  for(const t of this.lasers){
   const {x,y,dx,dy,length:l}=t,ex=x+dx*l,ey=y+dy*l;c.save();c.strokeStyle='#96aeef';c.fillStyle='#292946';c.lineWidth=2;c.fillRect(x-9,y-9,18,18);c.strokeRect(x-9,y-9,18,18);
   if(t.state==='warning'){c.globalAlpha=.67+.31*Math.sin(t.timer*15)**2;c.setLineDash([9,7]);line(c,x,y,ex,ey,'#ffde86',5);c.setLineDash([]);label(c,t,'レーザー注意','#fff0b1');}
   if(t.state==='pulse'){line(c,x,y,ex,ey,'#9537e952',31);line(c,x,y,ex,ey,'#d36cf6b5',17);line(c,x,y,ex,ey,'#ffe1ff',6);circle(c,ex,6);c.fillStyle='#f9d2ff';c.fill();}
   c.restore();
  }
 }
}
