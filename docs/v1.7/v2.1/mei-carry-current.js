// Chapter 03 only: authored patrol, a moving carry, then an escape.
export const MEI_HOLD_SECONDS=10;
export const MEI_CATCH_RADIUS=80;
const points=[[288,416],[544,416],[672,288],[224,288],[160,416]];
const dirs=['E','SE','S','SW','W','NW','N','NE'];
const facing=(x,y)=>dirs[(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8];
export function createMeiChase(target,world){
 const start={x:target.x,y:target.y};let next=1,age=0,grace=0,escapeDir=null;
 const safe=(x,y)=>x-10>=0&&y-10>=0&&x+10<=world.width&&y+10<=world.height&&!world.obstacles.some(o=>x+10>o.x&&x-10<o.x+o.w&&y+10>o.y&&y-10<o.y+o.h);
 function reset(){Object.assign(target,start,{facing:'S',moving:false,carried:false});next=1;age=0;grace=0;escapeDir=null;}
 function escape(player){
  const away=dirs.indexOf(player.facing),base=away<0?0:away;
  const vec=[0,1,-1,2,-2,3,-3,4].map(n=>((base+n+8)%8)*Math.PI/4).map(a=>[Math.cos(a),Math.sin(a)]);
  escapeDir=vec.find(([dx,dy])=>[12,24,34].every(d=>safe(player.x+dx*d,player.y+dy*d)))||null;
  const gap=escapeDir?30:0, [dx,dy]=escapeDir||[0,0];
  target.x=player.x+dx*gap;target.y=player.y+dy*gap;target.carried=false;target.moving=true;target.facing=escapeDir?facing(dx,dy):'S';
  next=points.reduce((best,p,i)=>Math.hypot(p[0]-target.x,p[1]-target.y)<Math.hypot(points[best][0]-target.x,points[best][1]-target.y)?i:best,0);
  age=0;grace=.65;
 }
 // The same generous radius enables the hint and the action. Furniture/walls still block reach.
 function unobstructed(player){
  const dx=target.x-player.x,dy=target.y-player.y;
  return !world.obstacles.some(o=>{
   let lo=0,hi=1;
   for(const [p,v,min,max] of [[player.x,dx,o.x,o.x+o.w],[player.y,dy,o.y,o.y+o.h]]){
    if(Math.abs(v)<1e-8){if(p<min||p>max)return false;continue;}
    let a=(min-p)/v,b=(max-p)/v;if(a>b)[a,b]=[b,a];lo=Math.max(lo,a);hi=Math.min(hi,b);if(lo>hi)return false;
   }
   return hi>=0&&lo<=1;
  });
 }
 function canCatch(player){return !target.carried&&grace<=0&&Math.hypot(player.x-target.x,player.y-target.y)<=MEI_CATCH_RADIUS&&unobstructed(player);}
 reset();
 return {get carrying(){return target.carried;},get age(){return age;},get left(){return target.carried?Math.max(0,MEI_HOLD_SECONDS-age):0;},get target(){return target;},canCatch,reset,
  capture(player){if(!canCatch(player))return false;age=0;target.carried=true;target.moving=true;target.x=player.x;target.y=player.y;return true;},
  tick(dt,player,personClear=()=>true){
   const delta=Math.max(0,Math.min(.05,Number(dt)||0));
   if(target.carried){age+=delta;target.x=player.x;target.y=player.y;target.moving=true;if(age+1e-8<MEI_HOLD_SECONDS)return;escape(player);return 'escaped';}
   grace=Math.max(0,grace-delta);
   if(grace>0&&escapeDir){const [dx,dy]=escapeDir,nx=target.x+dx*218*delta,ny=target.y+dy*218*delta;if(safe(nx,ny)&&personClear(target.x,target.y,nx,ny)){target.x=nx;target.y=ny;target.moving=delta>0;return;}escapeDir=null;}
   for(let j=0;j<points.length;j++){
    const [x,y]=points[next],dx=x-target.x,dy=y-target.y,len=Math.hypot(dx,dy);
    if(len>1){const near=Math.hypot(player.x-target.x,player.y-target.y)<140,step=Math.min(len,(near?175:145)*delta),nx=target.x+dx/len*step,ny=target.y+dy/len*step;
     if(safe(nx,ny)&&personClear(target.x,target.y,nx,ny)){target.x=nx;target.y=ny;target.facing=facing(dx,dy);target.moving=step>0;return;}}
    next=(next+1)%points.length;
   }
   target.moving=false;
  }
 };
}
