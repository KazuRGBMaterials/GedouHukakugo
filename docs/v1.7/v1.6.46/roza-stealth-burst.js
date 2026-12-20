// Chapter 4 only. Fictional, non-graphic visual fail state for the authored patrol encounter.
const T=64, pt=([x,y])=>({x:(x+.5)*T,y:(y+.5)*T});
const routes=[[[1,2],[1,5]],[[1,7],[1,9]],[[6,10],[8,10]],[[9,10],[12,10]],[[15,10],[17,10]],[[17,3],[17,7]],[[4,0],[7,0]],[[10,0],[14,0]],[[4,4],[6,4]],[[6,7],[4,7]],[[10,3],[14,3]],[[14,6],[11,6]]];
const dirs=['E','SE','S','SW','W','NW','N','NE'];
const turn=(x,y)=>dirs[(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8];
const safe=(w,x,y,r=0)=>x-r>=0&&y-r>=0&&x+r<=w.width&&y+r<=w.height&&!w.obstacles.some(o=>x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
function ray(w,x,y,a,range){let d=0;for(;d<range;d+=4)if(!safe(w,x+Math.cos(a)*d,y+Math.sin(a)*d))break;return Math.min(range,d);}
const shots=[0,.068,.136,.204,.272];
const transit=.158,end=.45;
export function createStealth(world){
 const guards=routes.map((r,i)=>({id:'search'+i,route:r.map(pt),range:105,halfSize:13,angle:0,x:0,y:0,goal:1,wait:0,facing:'E',moving:false,label:'捜索兵',type:'slash'}));
 let failed=false,burst=null;
 function reset(){failed=false;burst=null;guards.forEach((g,i)=>{Object.assign(g,g.route[0],{goal:1,wait:i%3*.35,moving:false});const b=g.route[1];g.angle=Math.atan2(b.y-g.y,b.x-g.x);g.facing=turn(b.x-g.x,b.y-g.y);});}
 reset();
 function pointVisible(g,x,y){const dx=x-g.x,dy=y-g.y,d=Math.hypot(dx,dy);if(d>g.range||!safe(world,x,y))return false;if(d<.5)return true;
  const a=Math.atan2(dy,dx),relative=Math.atan2(Math.sin(a-g.angle),Math.cos(a-g.angle));
  return Math.abs(relative)<=Math.PI/5&&ray(world,g.x,g.y,a,d+2)>=d;
 }
 function visible(g,p){
  if(pointVisible(g,p.x,p.y))return true;
  // Test the occupied circular footprint, not just Roza's center or his sprite's empty pixels.
  const r=Math.max(0,Math.min(16,Number(p.halfSize)||0));
  for(let i=0;r&&i<16;i++){const a=Math.PI*i/8;if(pointVisible(g,p.x+Math.cos(a)*r,p.y+Math.sin(a)*r))return true;}
  return false;
 }
 function tick(dt,p,personClear=()=>true){if(failed)return null;dt=Math.max(0,Math.min(.05,Number(dt)||0));
  if(burst){burst.age+=dt;if(burst.age+1e-8>=end){burst=null;failed=true;return 'failed';}return null;}
  for(const g of guards){
   const dest=g.route[g.goal],dx=dest.x-g.x,dy=dest.y-g.y,len=Math.hypot(dx,dy);
   g.moving=false;if(g.wait>0)g.wait=Math.max(0,g.wait-dt);
   else if(len<1){g.goal=1-g.goal;g.wait=.9;const q=g.route[g.goal];g.angle=Math.atan2(q.y-g.y,q.x-g.x);g.facing=turn(q.x-g.x,q.y-g.y);}
   else{g.angle=Math.atan2(dy,dx);g.facing=turn(dx,dy);const step=Math.min(len,58*dt),x=g.x+dx/len*step,y=g.y+dy/len*step;if(safe(world,x,y,g.halfSize)&&personClear(g,x,y)){g.x=x;g.y=y;g.moving=step>0;}}
   if(visible(g,p)){
    const aimX=p.x-g.x,aimY=p.y-g.y,a=Math.atan2(aimY,aimX), muzzle=Math.min(14,Math.hypot(aimX,aimY)*.3);
    guards.forEach(v=>{v.moving=false});
    g.facing=turn(aimX,aimY);
    burst={guard:g.id,age:0,x:g.x+Math.cos(a)*muzzle,y:g.y-10+Math.sin(a)*muzzle,tx:p.x,ty:p.y-8,a};
    return 'alert';
   }
  }
  return null;
 }
 function bullets(){if(!burst)return [];return shots.flatMap((t,i)=>{const age=burst.age-t;if(age<0||age>transit)return [];
  const z=age/transit,spread=(i%3-1)*4*Math.sin(Math.PI*z);return [{x:burst.x+(burst.tx-burst.x)*z-Math.sin(burst.a)*spread,y:burst.y+(burst.ty-burst.y)*z+Math.cos(burst.a)*spread,z}];});}
 function draw(ctx,drawGuard,elapsed){
  for(const g of guards){ctx.save();ctx.fillStyle='rgba(255,95,77,.23)';ctx.strokeStyle='rgba(255,130,100,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(g.x,g.y);for(let i=0;i<=14;i++){const a=g.angle-Math.PI/5+i*2*Math.PI/5/14,d=ray(world,g.x,g.y,a,g.range);ctx.lineTo(g.x+Math.cos(a)*d,g.y+Math.sin(a)*d);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}
  for(const g of guards)drawGuard(ctx,g,1,elapsed);
  if(!burst)return;
  const flash=shots.some(t=>burst.age>=t&&burst.age-t<.045),x=burst.x,y=burst.y,a=burst.a;
  ctx.save();
  if(flash){ctx.fillStyle='#ffd075';ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff5cb';ctx.fillRect(x-1.5,y-1.5,3,3);}
  ctx.lineCap='round';
  for(const b of bullets()){
   ctx.strokeStyle='#ffa637';ctx.lineWidth=4.5;ctx.beginPath();ctx.moveTo(b.x-Math.cos(a)*9,b.y-Math.sin(a)*9);ctx.lineTo(b.x,b.y);ctx.stroke();
   ctx.strokeStyle='#fff3c2';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(b.x-Math.cos(a)*4,b.y-Math.sin(a)*4);ctx.lineTo(b.x+.8*Math.cos(a),b.y+.8*Math.sin(a));ctx.stroke();
  }
  ctx.restore();
 }
 return {guards,tick,draw,reset,visible,bullets,get bursting(){return !!burst;},get failed(){return failed;},get burstAge(){return burst?.age??null;}};
}
