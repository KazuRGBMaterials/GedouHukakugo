// Chapter 04 only: patrol cones, wall occlusion, immediate game over on detection.
const T=64,pt=([x,y])=>({x:(x+.5)*T,y:(y+.5)*T});
const routes=[[[1,2],[1,5]],[[1,7],[1,9]],[[6,10],[8,10]],[[9,10],[12,10]],[[15,10],[17,10]],[[17,3],[17,7]],[[4,0],[7,0]],[[10,0],[14,0]],[[4,4],[6,4]],[[6,7],[4,7]],[[10,3],[14,3]],[[14,6],[11,6]]];
const dirs=['E','SE','S','SW','W','NW','N','NE'];
const turn=(x,y)=>dirs[(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8];
const safe=(world,x,y,r=0)=>x-r>=0&&y-r>=0&&x+r<=world.width&&y+r<=world.height&&!world.obstacles.some(o=>x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h);
function ray(world,x,y,angle,range){let d=0;for(;d<range;d+=5)if(!safe(world,x+Math.cos(angle)*d,y+Math.sin(angle)*d))break;return Math.min(range,d);}
export function createStealth(world){
 const guards=routes.map((r,i)=>({id:'search'+i,route:r.map(pt),range:105,halfSize:13,angle:0,x:0,y:0,goal:1,wait:0,facing:'E',moving:false,label:'捜索兵',type:'slash'}));
 let failed=false;
 function reset(){failed=false;guards.forEach((g,i)=>{Object.assign(g,g.route[0],{goal:1,wait:i%3*.35,moving:false});const b=g.route[1];g.angle=Math.atan2(b.y-g.y,b.x-g.x);g.facing=turn(b.x-g.x,b.y-g.y);});}
 reset();
 const visible=(g,p)=>{const dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy);if(d<24)return true;if(d>g.range)return false;const a=Math.atan2(dy,dx),delta=Math.atan2(Math.sin(a-g.angle),Math.cos(a-g.angle));return Math.abs(delta)<=Math.PI/5&&ray(world,g.x,g.y,a,d+2)>=d;};
 function tick(dt,p){if(failed)return true;dt=Math.max(0,Math.min(.05,dt));for(const g of guards){const dest=g.route[g.goal],dx=dest.x-g.x,dy=dest.y-g.y,len=Math.hypot(dx,dy);g.moving=false;if(g.wait>0)g.wait=Math.max(0,g.wait-dt);else if(len<1){g.goal=1-g.goal;g.wait=.9;const q=g.route[g.goal];g.angle=Math.atan2(q.y-g.y,q.x-g.x);g.facing=turn(q.x-g.x,q.y-g.y);}else{g.angle=Math.atan2(dy,dx);g.facing=turn(dx,dy);const step=Math.min(len,58*dt),x=g.x+dx/len*step,y=g.y+dy/len*step;if(safe(world,x,y,g.halfSize)){g.x=x;g.y=y;g.moving=step>0;}}if(visible(g,p))failed=true;}return failed;}
 function draw(ctx,drawGuard,elapsed){for(const g of guards){ctx.save();ctx.fillStyle='rgba(255,95,77,.23)';ctx.strokeStyle='rgba(255,130,100,.55)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(g.x,g.y);for(let i=0;i<=14;i++){const a=g.angle-Math.PI/5+i*2*Math.PI/5/14,d=ray(world,g.x,g.y,a,g.range);ctx.lineTo(g.x+Math.cos(a)*d,g.y+Math.sin(a)*d);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();}for(const g of guards)drawGuard(ctx,g,1,elapsed);}
 return {guards,tick,draw,reset,visible,get failed(){return failed;}};
}
