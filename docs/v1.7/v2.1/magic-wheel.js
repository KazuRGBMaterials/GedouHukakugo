/* Game-only magic flame wheel. Pure deterministic geometry in abstract board cells and screen coordinates. */
(function(root){
'use strict';
const DIR=[[1,0],[0,1],[-1,0],[0,-1]],normalize=(n,m)=>(n%m+m)%m;
const GRID_STEPS=5,GRID_ROLL=10,GRID_BURST=24;
const inGrid=(g,p)=>p.x>=0&&p.y>=0&&p.x<g.columns&&p.y<g.rows;
const unique=xs=>[...new Map(xs.map(p=>[p.x+','+p.y,p])).values()];
function gridPlan(g,origin,axis,seed=0,passable=()=>true){
 if(!origin||!axis)return {path:[],stages:[]};
 let current={x:origin.x,y:origin.y},heading=DIR.findIndex(([x,y])=>x===axis.x&&y===axis.y);
 if(heading<0)heading=0;
 const path=[],bend=seed%2?-1:1,turns=[0,bend,0,-bend,bend];
 for(let i=0;i<GRID_STEPS;i++){
  const preferred=normalize(heading+turns[i],4);
  const options=[preferred,normalize(preferred+bend,4),normalize(preferred-bend,4),normalize(preferred+2,4)];
  let chosen=null;
  for(let d of options){const p={x:current.x+DIR[d][0],y:current.y+DIR[d][1]};if(inGrid(g,p)&&passable(p)){chosen={p,d};break;}}
  if(!chosen)break;
  path.push(chosen.p);current=chosen.p;heading=chosen.d;
 }
 if(!path.length)return {path,stages:[]};
 const stages=path.map((p,i)=>({kind:'roll',offset:i,cells:[p],from:i?path[i-1]:{x:origin.x,y:origin.y},center:p,damage:GRID_ROLL}));
 const center=path.at(-1),cells=[];
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const p={x:center.x+dx,y:center.y+dy};if(inGrid(g,p)&&passable(p))cells.push(p);}
 stages.push({kind:'blast',offset:path.length,cells,from:center,center,damage:GRID_BURST});
 return {path,stages};
}
function gridCoverage(plan){return unique(plan.stages.flatMap(x=>x.cells));}
const FIELD_WARN=7,FIELD_INTERVAL=4,FIELD_ROLL=9,FIELD_BURST=24;
function fieldPlan(origin,angle,seed=0,passable=()=>true){
 const points=[{x:origin.x,y:origin.y}],bend=seed%2?-1:1;
 let a=angle;
 for(let i=0;i<4;i++){
   a+=[0,bend*.85,-bend*1.35,bend*.85][i];
   const start=points.at(-1);let last=start;
   for(let j=1;j<=6;j++){const p={x:start.x+Math.cos(a)*j*8,y:start.y+Math.sin(a)*j*8};if(!passable(p))break;last=p;}
   if(Math.hypot(last.x-start.x,last.y-start.y)<8)break;
   points.push(last);
 }
 return points;
}
function segmentDistance(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);}
root.GedouMagicWheel=Object.freeze({gridPlan,gridCoverage,GRID_STEPS,GRID_ROLL,GRID_BURST,FIELD_WARN,FIELD_INTERVAL,FIELD_ROLL,FIELD_BURST,fieldPlan,segmentDistance});
})(globalThis);
