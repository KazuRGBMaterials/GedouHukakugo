/* Navigation follows the same solid rectangles as field movement. */
const graphs=new WeakMap(), distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// Render/attack size is independent of the ground footprint used for navigation.
export const pursuitRadius=enemy=>Math.min(enemy.halfSize,15);
export function canStand(x,y,r,w){
 return x-r>=0&&y-r>=0&&x+r<=w.width&&y+r<=w.height&&!(w.obstacles||[]).some(o=>x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
}
function interval(a,d,lo,hi){
 if(d===0)return a>lo&&a<hi?[-Infinity,Infinity]:null;
 const p=(lo-a)/d,q=(hi-a)/d;return [Math.min(p,q),Math.max(p,q)];
}
// Exact swept footprint. Touching a boundary is OK; entering a solid is not.
export function clearRoute(x,y,tx,ty,r,w){
 if(!canStand(x,y,r,w)||!canStand(tx,ty,r,w))return false;
 const dx=tx-x,dy=ty-y;
 for(const o of w.obstacles||[]){
  const ix=interval(x,dx,o.x-r,o.x+o.w+r);
  if(!ix)continue;
  const iy=interval(y,dy,o.y-r,o.y+o.h+r);
  if(iy&&Math.max(0,ix[0],iy[0])<Math.min(1,ix[1],iy[1]))return false;
 }
 return true;
}
function axes(limit,r,obstacles,pos,size){
 const bound=[...new Set([r,limit-r,...obstacles.flatMap(o=>[o[pos]-r,o[pos]+o[size]+r]).filter(p=>p>r&&p<limit-r)])].sort((a,b)=>a-b);
 return bound.flatMap((p,i)=>i+1<bound.length?[p,(p+bound[i+1])/2]:[p]);
}
function graph(w,r){
 const obstacles=w.obstacles||[];
 let store=graphs.get(w);
 if(!store||store.w!==w.width||store.h!==w.height||store.obstacles!==w.obstacles||store.count!==obstacles.length){
  store={w:w.width,h:w.height,obstacles:w.obstacles,count:obstacles.length,byRadius:new Map()};graphs.set(w,store);
 }
 if(store.byRadius.has(r))return store.byRadius.get(r);
 const xs=axes(w.width,r,obstacles,'x','w'),ys=axes(w.height,r,obstacles,'y','h');
 const cols=xs.length,rows=ys.length,nodes=new Array(cols*rows);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const x=xs[i],y=ys[j],id=j*cols+i;if(canStand(x,y,r,w))nodes[id]={id,x,y,i,j};
 }
 const g={nodes,cols,rows};store.byRadius.set(r,g);return g;
}
function nearest(g,w,p,r,connected=false){
 let found=null,best=Infinity;
 for(const a of g.nodes){if(!a)continue;const d=(a.x-p.x)**2+(a.y-p.y)**2;
  if(d<best&&(!connected||clearRoute(p.x,p.y,a.x,a.y,r,w))){found=a;best=d}
 }
 return found;
}
export function trail(w,start,target,r){
 if(clearRoute(start.x,start.y,target.x,target.y,r,w))return [{x:target.x,y:target.y}];
 const g=graph(w,r),a=nearest(g,w,start,r,true);
 if(!a)return [];
 const from=new Int32Array(g.nodes.length).fill(-2),queue=[a.id];from[a.id]=-1;
 let end=a,best=Infinity,canReach=false;
 for(let i=0;i<queue.length;i++){
  const x=g.nodes[queue[i]],d=distance(x,target);
  if(d<best){end=x;best=d}
  if(clearRoute(x.x,x.y,target.x,target.y,r,w)){end=x;canReach=true;break}
  for(const [di,dj] of [[0,-1],[1,0],[0,1],[-1,0]]){
   const nx=x.i+di,ny=x.j+dj;if(nx<0||nx>=g.cols||ny<0||ny>=g.rows)continue;
   const k=ny*g.cols+nx,v=g.nodes[k];if(!v||from[k]!==-2||!clearRoute(x.x,x.y,v.x,v.y,r,w))continue;
   from[k]=x.id;queue.push(k);
  }
 }
 const route=[];for(let k=end.id;k!==-1;k=from[k])route.push(g.nodes[k]);
 route.reverse();
 if(canReach)route.push({x:target.x,y:target.y});
 return route;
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
  const profile=kinds[(i+offset)%kinds.length],r=pursuitRadius(profile);
  const spawn=canStand(p.x,p.y,r,scene.world)?p:nearest(graph(scene.world,r),scene.world,p,r);
  if(!spawn)continue;
  out.push({...profile,id:'guard'+i,x:spawn.x,y:spawn.y,label:kind==='百体'?profile.label.replace('追手','災厄部隊'):profile.label});
 }
 // Add a heavy guard on open patrol routes, away from the player's entry or any objective.
 if(out.length===2&&kind!=='百体'){
  const r=pursuitRadius(kinds[2]), origin=out[1],options=graph(scene.world,r).nodes.filter(p=>p&&distance(p,origin)>=105&&distance(p,origin)<=245&&distance(p,scene.spawn)>225&&scene.targets.every(t=>distance(p,t)>88)&&out.every(t=>distance(p,t)>110));
  options.sort((a,b)=>distance(a,origin)-distance(b,origin));
  const spot=options.find(p=>trail(scene.world,origin,p,r).length>0);
  if(spot)out.push({...kinds[2],id:'guard2',x:spot.x,y:spot.y});
 }
 return out;
}
export function patrolPoint(e,world){
 const phase=e.patrolIndex||0,angle=((phase+(e.id.charCodeAt(e.id.length-1)%8))*Math.PI/2)+.32;
 for(let i=0;i<8;i++){
  const a=angle+i*Math.PI/4, d=i>4?48:79,x=e.homeX+Math.cos(a)*d,y=e.homeY+Math.sin(a)*d;
  if(clearRoute(e.homeX,e.homeY,x,y,pursuitRadius(e),world)&&Math.hypot(x-e.x,y-e.y)>24)return {x,y};
 }
 return {x:e.homeX,y:e.homeY};
}
export function nextWaypoint(e,target,world,dt){
 const r=pursuitRadius(e);
 if(clearRoute(e.x,e.y,target.x,target.y,r,world)){e.route=null;return target}
 const nav=e.route;
 if(nav)nav.time-=dt;
 if(!nav||(nav.time<=0&&(!nav.points.length||distance(nav.goal,target)>3))||distance(nav.goal,target)>54){
  e.route={points:trail(world,e,target,r),goal:{x:target.x,y:target.y},time:.38};
 }
 const points=e.route.points;
 while(points.length&&distance(points[0],e)<.001)points.shift();
 for(let i=points.length-1;i>0;i--){
  if(clearRoute(e.x,e.y,points[i].x,points[i].y,r,world)){points.splice(0,i);break}
 }
 return points[0]||null;
}
