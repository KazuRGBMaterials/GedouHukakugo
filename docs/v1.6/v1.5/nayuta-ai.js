// Nayuta-specific aggressive AI, v1.6 only. Pure decision function; no combat rule mutations.
// Fire is always preferred to low-damage physical attacks. Respect actual fire range and stamina.
const gap=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const key=p=>p.x+','+p.y;
const offsets=[[1,0],[-1,0],[0,1],[0,-1]];
export function chooseNayutaAction({from,opponents,occupied,columns,rows,stamina,fireCost,radius,canChoose}){
 const wait={id:'wait'};
 if(!from||!opponents.length)return wait;
 const coverage=p=>opponents.filter(o=>gap(p,o.at)<=radius).length;
 const nearest=p=>Math.min(...opponents.map(o=>gap(p,o.at)));
 if(coverage(from)>0)return canChoose('fire')?{id:'fire'}:wait;
 // Keep enough stamina for the next blast, instead of spending it on weak hits or dodges.
 if(stamina<fireCost)return wait;
 const blocked=new Set(occupied.map(key)),seen=new Set([key(from)]),queue=[{at:from,first:null,steps:0}];
 let best=null;
 for(let i=0;i<queue.length;i++){
  const cur=queue[i];
  if(best&&cur.steps>best.steps)break;
  if(cur.first&&coverage(cur.at)>0){
   const n=coverage(cur.at),d=nearest(cur.at);
   if(!best||n>best.n||n===best.n&&d<best.d)best={...cur,n,d};
   continue;
  }
  for(const [dx,dy] of offsets){
   const at={x:cur.at.x+dx,y:cur.at.y+dy},k=key(at);
   if(at.x<0||at.y<0||at.x>=columns||at.y>=rows||blocked.has(k)||seen.has(k))continue;
   if(!cur.first&&!canChoose('move',at))continue;
   seen.add(k);queue.push({at,first:cur.first||at,steps:cur.steps+1});
  }
 }
 return best?{id:'move',destination:best.first}:wait;
}
