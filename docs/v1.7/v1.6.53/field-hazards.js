import {FieldTraps as ArrowTraps,campaignTraps as arrowTraps} from '../v1.6.24/field-traps.js';
import {canStand,trail} from './pursuit-routes.js';

const hazardous=new Set(['遺跡・外周','荒野・追跡を振り切れ','シェルター深部','収容区・ロザを捜せ','遺跡・父の足跡','前線・退路確保','増援の発生源へ','次元城・係留区']);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function campaignTraps(scene){
 const arrows=arrowTraps(scene);
 if(scene.revisit||scene.runway||scene.userTiles||!hazardous.has(scene.name))return arrows;
 const nodes=[];
 for(const a of scene.paths||[])for(let y=a.y+32;y<a.y+a.h;y+=64)for(let x=a.x+32;x<a.x+a.w;x+=64){
  const p={x,y};
  if(nodes.some(n=>distance(p,n)<32)||!canStand(x,y,19,scene.world)||distance(p,scene.spawn)<146||scene.targets.some(t=>distance(p,t)<82)||arrows.some(t=>distance(t,p)<66))continue;
  const d=scene.targets.length?Math.min(...scene.targets.map(t=>distance(p,t))):160;
  nodes.push({...p,score:Math.abs(d-110)});
 }
 nodes.sort((a,b)=>a.score-b.score||distance(a,scene.spawn)-distance(b,scene.spawn));
 const bombs=[];
 for(const node of nodes){
  if(bombs.some(b=>distance(b,node)<235)||!trail(scene.world,scene.spawn,node,12).length)continue;
  bombs.push({kind:'bomb',x:node.x,y:node.y,radius:68,damage:20});
  if(bombs.length>=2)break;
 }
 return [...arrows,...bombs];
}
function blastReach(t,p,w){
 if(distance(t,p)>t.radius)return false;
 const n=Math.max(1,Math.ceil(distance(t,p)/10));
 for(let i=1;i<n;i++)if(!canStand(t.x+(p.x-t.x)*i/n,t.y+(p.y-t.y)*i/n,2,w))return false;
 return true;
}
export class FieldTraps{
 constructor(world,defs=[]){
  this.world=world;
  this.arrows=new ArrowTraps(world,defs.filter(d=>d.kind!=='bomb'));
  this.bombs=defs.filter(d=>d.kind==='bomb').map(p=>({...p,state:'ready',timer:0}));
 }
 reset(){this.arrows.reset();for(const t of this.bombs){t.state='ready';t.timer=0}}
 tick(dt,player,airborne,onHit,onBurst=()=>{}){
  this.arrows.tick(dt,player,airborne,damage=>onHit(damage,'arrow'));
  dt=Math.min(.1,Math.max(0,Number(dt)||0));
  for(const t of this.bombs){
   if(t.state==='ready'){
    if(!airborne&&distance(t,player)<25){t.state='warning';t.timer=1.02}
   }else if(t.state==='warning'){
    t.timer-=dt;
    if(t.timer<=1e-7){t.state='burst';t.timer=.35;onBurst(t);
     if(!airborne&&blastReach(t,player,this.world))onHit(t.damage,'bomb');
    }
   }else if(t.state==='burst'){t.timer-=dt;if(t.timer<=0)t.state='spent'}
  }
 }
 draw(c){
  this.arrows.draw(c);
  for(const t of this.bombs){
   const {x,y,radius}=t;c.save();
   const on=t.state==='warning'||t.state==='burst',spent=t.state==='spent';
   c.strokeStyle=spent?'#74717f':'#f7b178';c.fillStyle=spent?'#252535':'#492c35';c.lineWidth=1.5;
   c.beginPath();c.arc(x,y,10,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=spent?'#74717f':on?'#ffcf87':'#f18b68';c.beginPath();c.arc(x,y,3,0,Math.PI*2);c.fill();
   if(t.state==='warning'){
    c.fillStyle='#ff684836';c.strokeStyle='#ffb177';c.lineWidth=2.5;c.setLineDash([6,5]);
    c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill();c.stroke();c.setLineDash([]);
    c.fillStyle='#fff0c1';c.textAlign='center';c.font='bold 13px system-ui';c.fillText('爆発注意',x,y-17);
    c.strokeStyle='#ffda75';c.lineWidth=3;c.beginPath();c.arc(x,y,15,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,t.timer/1.02));c.stroke();
   }else if(t.state==='burst'){
    const p=1-t.timer/.35,z=Math.min(radius,radius*(.28+.90*p));
    const g=c.createRadialGradient(x,y,0,x,y,z);g.addColorStop(0,'#fff3cddd');g.addColorStop(.49,'#ffc066ae');g.addColorStop(1,'#f66a4900');
    c.globalAlpha=1-p*.68;c.fillStyle=g;c.beginPath();c.arc(x,y,z,0,Math.PI*2);c.fill();
    c.strokeStyle='#ffa86d';c.lineWidth=2;c.beginPath();c.arc(x,y,z+4,0,Math.PI*2);c.stroke();
   }
   c.restore();
  }
 }
}
