// Fictional top-down game traps; rules use game coordinates only.
const DIR={E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]};
const TILE=64;
function passable(world,x,y){return x>=20&&y>=20&&x<world.width-20&&y<world.height-20&&!world.obstacles.some(o=>x>o.x-5&&y>o.y-5&&x<o.x+o.w+5&&y<o.y+o.h+5)}
function segmentDistance(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/Math.max(1,dx*dx+dy*dy)));return Math.hypot(px-x1-t*dx,py-y1-t*dy)}
// Fixed placed traps in hostile ruins/bunkers only; select a clear lane on an authored route.
export function campaignTraps(scene){
 if(!['遺跡・外周','遺跡・父の足跡','シェルター深部','次元城・係留区'].includes(scene.name))return [];
 const source=[];for(const target of scene.targets.slice(0,2)){
  for(const [dx,dy,dir] of [[1,0,'E'],[-1,0,'W'],[0,1,'S'],[0,-1,'N']]){
   const x=target.x-2*TILE*dx,y=target.y-2*TILE*dy;
   if([0,1,2,3].every(i=>passable(scene.world,x+i*TILE*dx,y+i*TILE*dy))&&Math.hypot(x-scene.spawn.x,y-scene.spawn.y)>TILE*2){source.push({x,y,direction:dir,range:3,damage:8,cooldown:2.6});break}
  }
 }
 return source;
}
export class FieldTraps{
 constructor(world,defs=[]){this.world=world;this.rows=defs.filter(d=>DIR[d.direction]).map(d=>({...d,state:'ready',timer:0,arrow:null}));}
 reset(){for(const t of this.rows){t.state='ready';t.timer=0;t.arrow=null}}
 lane(t){const [dx,dy]=DIR[t.direction];let end=0;for(let i=8;i<=t.range*TILE;i+=8){if(!passable(this.world,t.x+i*dx,t.y+i*dy))break;end=i;}return [t.x+dx*end,t.y+dy*end,end]}
 tick(dt,player,airborne,onHit){
  dt=Math.min(.1,Math.max(0,dt));for(const t of this.rows){
   const [dx,dy]=DIR[t.direction],[ex,ey,length]=this.lane(t);
   if(t.state==='ready'&&length>20&&segmentDistance(player.x,player.y,t.x,t.y,ex,ey)<24){t.state='warning';t.timer=.7}
   else if(t.state==='warning'){t.timer-=dt;if(t.timer<=0){t.state='firing';t.arrow={distance:0};}}
   else if(t.state==='firing'){const previous=t.arrow.distance;t.arrow.distance=Math.min(length,previous+420*dt);
    if(!airborne&&segmentDistance(player.x,player.y,t.x+dx*previous,t.y+dy*previous,t.x+dx*t.arrow.distance,t.y+dy*t.arrow.distance)<18){onHit(t.damage);t.state='cooldown';t.timer=t.cooldown;t.arrow=null}
    else if(t.arrow.distance>=length){t.state='cooldown';t.timer=t.cooldown;t.arrow=null}
   }
   else if(t.state==='cooldown'){t.timer-=dt;if(t.timer<=0)t.state='ready'}
  }
 }
 draw(c){for(const t of this.rows){const [dx,dy]=DIR[t.direction],[ex,ey]=this.lane(t);
  c.save();c.fillStyle='#312735';c.strokeStyle='#deb075';c.lineWidth=2;c.fillRect(t.x-10,t.y-10,20,20);c.strokeRect(t.x-10,t.y-10,20,20);c.beginPath();c.moveTo(t.x-dx*6,t.y-dy*6);c.lineTo(t.x+dx*9,t.y+dy*9);c.stroke();
  if(t.state==='warning'){c.strokeStyle='#ffbe53';c.lineWidth=7;c.globalAlpha=.65;c.setLineDash([12,8]);c.beginPath();c.moveTo(t.x,t.y);c.lineTo(ex,ey);c.stroke();c.setLineDash([]);c.globalAlpha=1;c.fillStyle='#ffde96';c.font='bold 17px sans-serif';c.fillText('!',t.x-4,t.y-15)}
  if(t.arrow){const x=t.x+dx*t.arrow.distance,y=t.y+dy*t.arrow.distance;c.strokeStyle='#ffe3a9';c.lineWidth=3;c.beginPath();c.moveTo(x-dx*24,y-dy*24);c.lineTo(x,y);c.lineTo(x-dx*9-dy*5,y-dy*9+dx*5);c.moveTo(x,y);c.lineTo(x-dx*9+dy*5,y-dy*9-dx*5);c.stroke()}
  c.restore();
 }}
}
