// Shared field terrain sampling and proximity encounter logic, independent of DOM and combat.
export const FIELD_CELL=64, ENGAGE_DISTANCE=72, ENGAGE_SECONDS=2, DISENGAGE_DISTANCE=100;
const inside=(p,r)=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const key=p=>p.x+','+p.y;
export const indoorTheme=theme=>['lab','home','roza','hideout','bunker','prison','exit','shield','machine','anchor'].includes(theme);
export function fieldMaterialAt(scene,x,y){
 const cx=Math.floor(x/FIELD_CELL),cy=Math.floor(y/FIELD_CELL);
 if(scene.userTiles)return scene.userTiles[cy]?.[cx]||'#';
 const p={x,y};
 if((scene.world?.obstacles||[]).some(o=>inside(p,o)))return '#';
 if(scene.objects?.some(o=>['grass','flowers','leaf'].includes(o.type)&&inside(p,o)))return 'g';
 if(scene.theme==='garden')return scene.paths?.some(o=>inside(p,o))?'u':'g';
 if(['copper','dust','twilight','return','dawn','test'].includes(scene.theme))return 'r';
 if(scene.theme==='front')return scene.paths?.some(o=>inside(p,o))?'r':'u';
 return 'u';
}
export function fieldLineClear(a,b,world){
 const steps=Math.max(1,Math.ceil(dist(a,b)/8));
 for(let i=0;i<=steps;i++){
  const p={x:a.x+(b.x-a.x)*i/steps,y:a.y+(b.y-a.y)*i/steps};
  if((world.obstacles||[]).some(o=>inside(p,o)))return false;
 }
 return true;
}
export function createProximityTracker({distance=ENGAGE_DISTANCE,seconds=ENGAGE_SECONDS,exitDistance=DISENGAGE_DISTANCE}={}){
 let target=null,elapsed=0,blocked=null,cooldown=0;
 const reset=()=>{target=null;elapsed=0;};
 return {
  update(dt,player,enemies,world,enabled=true){
   if(!enabled){reset();return null;}
   dt=clamp(Number(dt)||0,0,.1);cooldown=Math.max(0,cooldown-dt);
   if(blocked&&!enemies.some(e=>e.id===blocked&&e.hp>0&&dist(player,e)<exitDistance))blocked=null;
   const eligible=enemies.filter(e=>e.id!==blocked&&e.hp>0&&!e.invulnerable&&dist(player,e)<=distance&&fieldLineClear(player,e,world));
   const next=eligible.find(e=>e.id===target)||eligible.sort((a,b)=>dist(player,a)-dist(player,b))[0];
   if(cooldown>0||!next){reset();return null;}
   if(target!==next.id){target=next.id;elapsed=0;}
   elapsed+=dt;
   if(elapsed+1e-9>=seconds){reset();return next;}
   return null;
  },
  progress(){return {target,elapsed,seconds};},
  finish(id){blocked=id;cooldown=2;reset();},
  clear(){blocked=null;cooldown=0;reset();}
 };
}
function reachable(tiles,start,dest){
 const queue=[start],seen=new Set([key(start)]);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];if(key(p)===key(dest))return true;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const q={x:p.x+dx,y:p.y+dy};if(!tiles[q.y]?.[q.x]||tiles[q.y][q.x]==='#'||seen.has(key(q)))continue;
   seen.add(key(q));queue.push(q);
  }
 }
 return false;
}
// A seven-by-seven window in the original field tile coordinates, clipped near map edges.
// Obstacles and custom heights are preserved. No arbitrary generated high platforms.
export function fieldBattleMap(scene,player,enemy){
 const w=Math.floor(scene.width/FIELD_CELL),h=Math.floor(scene.height/FIELD_CELL);
 if(w<5||h<5)return null;
 const width=Math.min(7,w),height=Math.min(7,h);
 const ox=clamp(Math.floor((player.x+enemy.x)/(2*FIELD_CELL))-Math.floor(width/2),0,w-width);
 const oy=clamp(Math.floor((player.y+enemy.y)/(2*FIELD_CELL))-Math.floor(height/2),0,h-height);
 const tiles=Array.from({length:height},(_,y)=>Array.from({length:width},(_,x)=>fieldMaterialAt(scene,(ox+x+.5)*FIELD_CELL,(oy+y+.5)*FIELD_CELL)).join(''));
 const cells=tiles.flatMap((row,y)=>[...row].flatMap((tile,x)=>tile==='#'?[]:[{x,y}]));
 const coord=p=>({x:p.x/FIELD_CELL-ox-.5,y:p.y/FIELD_CELL-oy-.5});
 const a=coord(player),b=coord(enemy),prioritize=(p,q)=>dist(p,q);
 const p=[...cells].sort((x,y)=>prioritize(x,a)-prioritize(y,a))[0];if(!p)return null;
 // Only nearby cells may be used when both actors stood within the same original tile.
 const candidates=cells.filter(q=>key(q)!==key(p)&&dist(q,b)<=2&&reachable(tiles,p,q)).sort((x,y)=>dist(x,b)-dist(y,b));
 const e=candidates[0];if(!e||dist(p,a)>2)return null;
 return {schema:'gedou.map',version:1,id:'field-engagement',name:scene.name+'・近接戦',width,height,tiles,spawn:{player:p,dummy:e},traps:[],enemies:[],origin:{x:ox,y:oy}};
}
