// Chapter 03: the moving Mei and its interaction marker share one position.
const points=[[288,416],[544,416],[672,288],[224,288],[160,416]];
const dirs=['E','SE','S','SW','W','NW','N','NE'];
export function createMeiChase(target,world){
 const start={x:target.x,y:target.y};let next=1,caught=false;
 const safe=(x,y)=>x-10>=0&&y-10>=0&&x+10<=world.width&&y+10<=world.height&&!world.obstacles.some(o=>x+10>o.x&&x-10<o.x+o.w&&y+10>o.y&&y-10<o.y+o.h);
 const reset=()=>{Object.assign(target,start,{facing:'S',moving:false});next=1;caught=false;};
 reset();
 return {get caught(){return caught;},reset,capture(){caught=true;target.moving=false;},
 tick(dt,player){
  if(caught)return;
  const [x,y]=points[next],dx=x-target.x,dy=y-target.y,len=Math.hypot(dx,dy);
  if(len<1){next=(next+1)%points.length;return;}
  const near=Math.hypot(player.x-target.x,player.y-target.y)<140;
  const step=Math.min(len,(near?175:145)*Math.max(0,Math.min(.05,dt))),nx=target.x+dx/len*step,ny=target.y+dy/len*step;
  if(!safe(nx,ny)){next=(next+1)%points.length;target.moving=false;return;}
  target.x=nx;target.y=ny;target.facing=dirs[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];target.moving=step>0;
 }};
}
