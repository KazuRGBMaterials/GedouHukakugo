/* Project the current FIELD geography into a bounded belt encounter. Independent of DOM & combat. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.GedouEncounterTerrain=api;})(typeof globalThis==="object"?globalThis:this,function(){
"use strict";
const T=64,FOOT=13,dirs=[[1,0],[-1,0],[0,1],[0,-1]],clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),key=p=>p.x+','+p.y;
const finite=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const inside=(p,r)=>r&&p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h;
const rects=scene=>(scene.world?.obstacles||[]).filter(r=>Number.isFinite(r.x)&&Number.isFinite(r.y)&&r.w>0&&r.h>0);
const token=value=>({grass:"g",rubble:"r",ruins:"u",stone:"u",floor:"u",wall:"#",high:"h",slope:"s",ice:"i",mud:"m",sand:"r",snow:"u",machine:"u",metal:"u",water:"#",chasm:"#"}[value]||(/^[gruhsim#]$/.test(String(value))?value:null));
const sampleRow=(rows,x,y)=>rows?.[y]?.[x]??null;
function localTheme(scene,x,y){try{const value=scene.terrainAt?.(x,y);if(typeof value==="string")return value;}catch{}return scene.theme||"ruin";}
function solidTile(obstacles,x,y){
 const l=x*T,t=y*T,r=l+T,b=t+T,cx=l+T/2,cy=t+T/2;
 return obstacles.some(o=>{
  const iw=Math.min(r,o.x+o.w)-Math.max(l,o.x),ih=Math.min(b,o.y+o.h)-Math.max(t,o.y);
  if(iw<=0||ih<=0)return false;
  // Same square-foot clearance as field movement, plus obstacle strips spanning
  // nearly a full cell so narrow walls cannot vanish between sample centers.
  const footOverlap=cx+FOOT>o.x&&cx-FOOT<o.x+o.w&&cy+FOOT>o.y&&cy-FOOT<o.y+o.h;
  return footOverlap||iw*ih>=T*T*.42||iw>=T*.84&&ih>=8||ih>=T*.84&&iw>=8;
 });
}
function sample(scene,cx,cy,obstacles=rects(scene)){
 const x=(cx+.5)*T,y=(cy+.5)*T,p={x,y};
 const user=sampleRow(scene.userTiles,cx,cy),theme=localTheme(scene,x,y);
 if(solidTile(obstacles,cx,cy)||user==="#")return {tile:"#",theme};
 if(user&&token(user))return {tile:token(user),theme};
 const attrs=sampleRow(scene.terrainAttributes??scene.tileAttributes,cx,cy);
 const elevation=sampleRow(scene.elevation??scene.heightTiles,cx,cy);
 const explicit=token(attrs)||token(elevation);
 if(explicit&&["h","s","m","i","#"].includes(explicit))return {tile:explicit,theme};
 let direct;try{direct=token(scene.terrainAt?.(x,y));}catch{}
 if(direct&&!["snow","machine","metal","floor","sand"].includes(theme))return {tile:direct,theme};
 // Decorations do not become walls merely because a prop is drawn. Only
 // the field's collision rectangles determine solid/blocked tiles.
 const obj=(scene.objects||[]).find(o=>inside(p,o)&&["grass","leaf","flowers","rubble","crater","snow","ice","mud","slope","high"].includes(o.type));
 if(obj){const k={grass:"g",leaf:"g",flowers:"g",rubble:"r",crater:"r",snow:"u",ice:"i",mud:"m",slope:"s",high:"h"}[obj.type];if(k)return {tile:k,theme};}
 const path=(scene.paths||[]).some(o=>inside(p,o));
 const tile=theme==="garden"?(path?"u":"g"):["copper","dust","twilight","return","dawn","test"].includes(theme)?"r":theme==="front"?(path?"r":"u"):"u";
 return {tile:explicit||tile,theme};
}
function cells(p,span=p?.span||1){return Array.from({length:span*span},(_,i)=>({x:p.x+i%span,y:p.y+Math.floor(i/span)}));}
function pass(map,p,span=p?.span||1){return !!p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&cells(p,span).every(q=>q.x>=0&&q.y>=0&&q.x<map.width&&q.y<map.height&&map.tiles[q.y]?.[q.x]!=="#"&&!!map.tiles[q.y]?.[q.x]);}
const occupied=(a,b)=>cells(a).some(p=>cells(b).some(q=>key(p)===key(q)));
function lineClear(map,a,b){
 if(!map||!pass(map,a,1)||!pass(map,b,1))return false;
 // Integer supercover; at diagonal corner crossings require both orthogonal
 // neighbors clear. This prevents shooting through two touching walls.
 let x=a.x,y=a.y,ix=0,iy=0;const dx=b.x-a.x,dy=b.y-a.y,nx=Math.abs(dx),ny=Math.abs(dy),sx=Math.sign(dx),sy=Math.sign(dy);
 while(ix<nx||iy<ny){
  const decision=(1+2*ix)*ny-(1+2*iy)*nx;
  if(decision===0){
   if(!pass(map,{x:x+sx,y},1)||!pass(map,{x,y:y+sy},1))return false;
   x+=sx;y+=sy;ix++;iy++;
  }else if(decision<0){x+=sx;ix++;}else{y+=sy;iy++;}
  if(!pass(map,{x,y},1))return false;
 }
 return true;
}
function reaches(grid,from,to){
 const map=grid?.userMap||grid;
 if(!map?.fieldProjection)return true;
 return !!from&&!!to&&cells(from).some(a=>cells(to).some(b=>lineClear(map,a,b)));
}
function inContact(map,p,e){return cells(e).some(q=>Math.max(Math.abs(q.x-p.x),Math.abs(q.y-p.y))<=1&&key(q)!==key(p)&&lineClear(map,p,q));}
function approachDistance(map,start,target){
 const queue=[{...start,dist:0}],seen=new Set([key(start)]);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];if(inContact(map,p,target))return p.dist;
  for(const [dx,dy] of dirs){const q={x:p.x+dx,y:p.y+dy};if(seen.has(key(q))||!pass(map,q)||occupied(q,target))continue;
   seen.add(key(q));queue.push({...q,dist:p.dist+1});}
 }
 return Infinity;
}
function scan(scene,player,enemy,size,obstacles){
 const w=Math.floor(scene.width/T),h=Math.floor(scene.height/T),width=Math.min(size,w),height=Math.min(size,h);
 const ox=clamp(Math.floor((player.x+enemy.x)/(2*T))-Math.floor(width/2),0,w-width),oy=clamp(Math.floor((player.y+enemy.y)/(2*T))-Math.floor(height/2),0,h-height);
 const sampled=Array.from({length:height},(_,y)=>Array.from({length:width},(_,x)=>sample(scene,ox+x,oy+y,obstacles)));
 const map={schema:"gedou.map",version:1,id:"field-engagement",fieldProjection:true,name:String(scene.name||"フィールド")+"・近接戦",width,height,
  tiles:sampled.map(r=>r.map(c=>c.tile).join("")),localThemes:sampled.map(r=>r.map(c=>c.theme)),theme:scene.theme||"ruin",origin:{x:ox,y:oy},traps:[],enemies:[]};
 const actor=p=>({x:p.x/T-ox-.5,y:p.y/T-oy-.5}),a=actor(player),b=actor(enemy);
 const label=String(enemy.label||enemy.name||"").normalize("NFKC"),span=label==="CAGE"?2:label==="巨大魔法機械"?3:1;
 const placements=(aim,n)=>Array.from({length:width*height},(_,i)=>({x:i%width,y:Math.floor(i/width),span:n})).filter(p=>pass(map,p,n))
  .map(p=>({p,score:d({x:p.x+(n-1)/2,y:p.y+(n-1)/2},aim)})).filter(e=>e.score<=2.25).sort((a,b)=>a.score-b.score||a.p.y-b.p.y||a.p.x-b.p.x);
 let best=null;
 for(const p of placements(a,1))for(const e of placements(b,span)){
  if(occupied(p.p,e.p))continue;
  const route=approachDistance(map,p.p,e.p);if(!Number.isFinite(route))continue;
  // Favour true position and bearing; only nudge to fit a legal footprint.
  const ex=e.p.x+(span-1)/2-p.p.x,ey=e.p.y+(span-1)/2-p.p.y,fx=b.x-a.x,fy=b.y-a.y;
  const direction=Math.hypot(ex,ey)*Math.hypot(fx,fy);
  const alignment=direction>0?1-(ex*fx+ey*fy)/direction:0;
  const cost=p.score*1.25+e.score+route*.14+alignment*.22;
  if(!best||cost<best.cost)best={cost,p:p.p,e:e.p};
 }
 if(!best)return null;
 return {...map,spawn:{player:{x:best.p.x,y:best.p.y},dummy:{x:best.e.x,y:best.e.y}}};
}
function project(scene,player,enemy){
 if(!scene||!finite(player)||!finite(enemy)||!Number.isFinite(scene.width)||!Number.isFinite(scene.height)||scene.width<5*T||scene.height<5*T)return null;
 const obs=rects(scene);
 return scan(scene,player,enemy,7,obs)||scan(scene,player,enemy,9,obs)||scan(scene,player,enemy,11,obs);
}
function nextApproach(grid,from,target,firstLegal=()=>true,canLand=()=>true){
 const map=grid?.userMap;
 if(!map?.fieldProjection||!from||!target)return null;
 const span=from.span||1,queue=[{...from,first:null}],seen=new Set([key(from)]);
 for(let i=0;i<queue.length;i++){
  const p=queue[i];if(p.first&&cells(p).some(c=>inContact(map,c,target)))return p.first;
  for(const [dx,dy] of dirs){const q={x:p.x+dx,y:p.y+dy,span};if(seen.has(key(q))||!pass(map,q,span)||occupied(q,target)||!canLand(q)||!p.first&&!firstLegal(q))continue;
   seen.add(key(q));queue.push({...q,first:p.first||{x:q.x,y:q.y}});}
 }
 return null;
}
function capture(scene,map,source,doc=typeof document==="object"?document:null){
 if(!doc||!map||!source?.width||!source?.height||scene.runway||scene.hundredRun||scene.runwayApproach)return null;
 try{
  const canvas=doc.createElement("canvas"),dw=map.width*T,dh=map.height*T,sx=source.width/scene.width,sy=source.height/scene.height;
  canvas.width=Math.min(704,dw);canvas.height=Math.round(canvas.width*dh/dw);const c=canvas.getContext("2d");if(!c)return null;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality="high";
  c.drawImage(source,map.origin.x*T*sx,map.origin.y*T*sy,dw*sx,dh*sy,0,0,canvas.width,canvas.height);
  const url=canvas.toDataURL("image/jpeg",.88);
  return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url)&&url.length<1600000?url:null;
 }catch{return null;}
}
function installBackdrop(doc,payload){
 const url=payload?.terrainBackdrop,playfield=doc?.getElementById?.("grid-playfield");
 if(!payload?.map?.fieldProjection||!playfield||typeof url!=="string"||url.length>=1600000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url))return false;
 playfield.dataset.fieldProjection="true";playfield.style.setProperty("--field-projection-image",'url("'+url+'")');
 const style=doc.createElement("style");style.textContent=`
#battle-main #grid-playfield[data-field-projection] #grid-board{background:var(--field-projection-image) center center/100% 100% no-repeat!important;}
#battle-main #grid-playfield[data-field-projection] .grid-cell{background:#10182112!important;border-color:#06101b2c!important;}
#battle-main #grid-playfield[data-field-projection] .grid-cell::before{background:none!important;opacity:0!important;}
#battle-main #grid-playfield[data-field-projection] .grid-cell.terrain-wall{background:repeating-linear-gradient(135deg,#12192354 0 5px,#0c11183f 5px 10px)!important;outline:1px solid #c4cbd34a;outline-offset:-1px;}
#battle-main #grid-playfield[data-field-projection] .grid-cell.terrain-high{background:#f6bf6340!important;border-color:#b58b59a0!important;}
#battle-main #grid-playfield[data-field-projection] .grid-cell.terrain-slope{background:#edc58828!important;}
#battle-main #grid-playfield[data-field-projection] .grid-cell.terrain-ice{background:#a4dfff3a!important;}
#battle-main #grid-playfield[data-field-projection] .grid-cell.terrain-mud{background:#7e4f2e4c!important;}
`;doc.head.append(style);return true;
}
return Object.freeze({sample,pass,lineClear,reaches,project,nextApproach,capture,installBackdrop});
});
