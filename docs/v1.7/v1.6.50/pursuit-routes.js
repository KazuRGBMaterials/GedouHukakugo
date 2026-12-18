/* Story-field pathing: a tile-centre navigation graph keyed by map and enemy footprint. */
const STEP=32, graphs=new WeakMap(), nearestDistance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function canStand(x,y,r,w){
 return x-r>=0&&y-r>=0&&x+r<=w.width&&y+r<=w.height&&!(w.obstacles||[]).some(o=>x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
}
function clear(x,y,tx,ty,r,w){
 const n=Math.max(1,Math.ceil(Math.hypot(tx-x,ty-y)/7));
 for(let i=0;i<=n;i++)if(!canStand(x+(tx-x)*i/n,y+(ty-y)*i/n,r,w))return false;
 return true;
}
function graph(w,r){
 let store=graphs.get(w);if(!store){store=new Map();graphs.set(w,store)}
 if(store.has(r))return store.get(r);
 const cols=Math.ceil(w.width/STEP),rows=Math.ceil(w.height/STEP),nodes=new Array(cols*rows);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=(i+.5)*STEP,y=(j+.5)*STEP,id=j*cols+i;if(canStand(x,y,r,w))nodes[id]={id,x,y,i,j}}
 const g={nodes,cols,rows};store.set(r,g);return g;
}
function nearest(g,w,p,r,connected=false){
 let found=null,best=Infinity;
 for(const a of g.nodes){if(!a)continue;const d=(a.x-p.x)**2+(a.y-p.y)**2;
   if(d<best&&(!connected||clear(p.x,p.y,a.x,a.y,r,w))){found=a;best=d}}
 return found;
}
export function trail(w,start,target,r){
 if(clear(start.x,start.y,target.x,target.y,r,w))return [target];
 const g=graph(w,r),a=nearest(g,w,start,r,true),b=nearest(g,w,target,r);
 if(!a||!b)return [];
 const from=new Int32Array(g.nodes.length).fill(-2),queue=[a.id];from[a.id]=-1;
 for(let i=0;i<queue.length;i++){
  const x=g.nodes[queue[i]];
  if(x.id===b.id){
   const route=[];for(let k=x.id;from[k]!==-1;k=from[k])route.push(g.nodes[k]);
   route.reverse();return route.length?route:[b];
  }
  for(const [di,dj] of [[0,-1],[1,0],[0,1],[-1,0]]){
   const nx=x.i+di,ny=x.j+dj;if(nx<0||nx>=g.cols||ny<0||ny>=g.rows)continue;
   const k=ny*g.cols+nx,v=g.nodes[k];if(!v||from[k]!==-2||!clear(x.x,x.y,v.x,v.y,r,w))continue;
   from[k]=x.id;queue.push(k);
  }
 }
 return [];
}
const kinds=[
 Object.freeze({role:'runner',type:'slash',label:'追手・近接型',hp:60,speed:162,halfSize:14,xp:3,ink:'#ffc583'}),
 Object.freeze({role:'shooter',type:'fire',label:'追手・射撃型',hp:50,speed:134,halfSize:14,xp:4,ink:'#8bddea'}),
 Object.freeze({role:'heavy',type:'slash',label:'追手・重装型',hp:92,speed:118,halfSize:17,xp:6,ink:'#e8a4db',renderSize:1.23})
];
export function campaignPursuers(scene,kind){
 if(!['警戒','逃走','百体'].includes(kind)||scene.revisit||scene.userTiles)return [];
 const spawns=scene.enemies||[];
 const out=[];
 const offset=kind==='百体'?2:spawns.length===1?Math.abs(Math.floor(spawns[0].x/64)+Math.floor(spawns[0].y/64))%3:0;
 for(const [i,p] of spawns.entries()){
  const profile=kinds[(i+offset)%kinds.length],r=profile.halfSize;
  const spawn=canStand(p.x,p.y,r,scene.world)?p:nearest(graph(scene.world,r),scene.world,p,r);
  if(!spawn)continue;
  out.push({...profile,id:'guard'+i,x:spawn.x,y:spawn.y,label:kind==='百体'?profile.label.replace('追手','災厄部隊'):profile.label});
 }
 // Add a heavy guard on open patrol routes, away from the player's entry or any objective.
 if(out.length===2&&kind!=='百体'){
  const r=kinds[2].halfSize, origin=out[1],options=graph(scene.world,r).nodes.filter(p=>p&&nearestDistance(p,origin)>=105&&nearestDistance(p,origin)<=245&&nearestDistance(p,scene.spawn)>225&&scene.targets.every(t=>nearestDistance(p,t)>88)&&out.every(t=>nearestDistance(p,t)>110));
  options.sort((a,b)=>nearestDistance(a,origin)-nearestDistance(b,origin));
  const spot=options.find(p=>trail(scene.world,origin,p,r).length>0);
  if(spot)out.push({...kinds[2],id:'guard2',x:spot.x,y:spot.y});
 }
 return out;
}
export function patrolPoint(e,world){
 const phase=e.patrolIndex||0,angle=((phase+(e.id.charCodeAt(e.id.length-1)%8))*Math.PI/2)+.32;
 for(let i=0;i<8;i++){
  const a=angle+i*Math.PI/4, d=i>4?48:79,x=e.homeX+Math.cos(a)*d,y=e.homeY+Math.sin(a)*d;
  if(clear(e.homeX,e.homeY,x,y,e.halfSize,world)&&Math.hypot(x-e.x,y-e.y)>24)return {x,y};
 }
 return {x:e.homeX,y:e.homeY};
}
export function nextWaypoint(e,target,world,dt){
 if(clear(e.x,e.y,target.x,target.y,e.halfSize,world)){e.route=null;return target}
 const nav=e.route;
 if(nav)nav.time-=dt;
 if(!nav||nav.time<=0||nearestDistance(nav.goal,target)>54){
  e.route={points:trail(world,e,target,e.halfSize),goal:{x:target.x,y:target.y},time:.38};
 }
 const points=e.route.points;
 while(points.length&&nearestDistance(points[0],e)<6)points.shift();
 return points[0]||null;
}
