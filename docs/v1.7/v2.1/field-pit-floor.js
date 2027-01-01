// FIELD v2.0: independent, temporary downstairs room reached by a pitfall.
// Main map data, objective index, combat, inventory and experience are never mutated here.
const W=560,H=380,R=14,M=34,TAU=Math.PI*2,HANG=.82,DROP=.32;
const ladder=Object.freeze({x:476,y:83}),spawn=Object.freeze({x:92,y:281});
const blocks=Object.freeze([{x:210,y:78,w:52,h:146},{x:334,y:214,w:60,h:82}].map(Object.freeze));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function stands(x,y,r,world){return Number.isFinite(x)&&Number.isFinite(y)&&x-r>=0&&y-r>=0&&x+r<=world.width&&y+r<=world.height&&!((world.obstacles||[]).some(o=>x+r>o.x&&x-r<o.x+o.w&&y+r>o.y&&y-r<o.y+o.h));}
const roomWorld={width:W,height:H,obstacles:[{x:0,y:0,w:W,h:M},{x:0,y:H-M,w:W,h:M},{x:0,y:0,w:M,h:H},{x:W-M,y:0,w:M,h:H},...blocks]};
function safeReturn(t,p,world){
 const radius=Math.max(12,Number(p?.halfSize)||15),dirs=[[1,0],[0,1],[-1,0],[0,-1],[.707,.707],[-.707,.707],[-.707,-.707],[.707,-.707]];
 const options=[{x:t.returnX,y:t.returnY},...dirs.map(([dx,dy])=>({x:t.x+dx*62,y:t.y+dy*62}))];
 for(const q of options){
  if(!stands(q.x,q.y,radius,world)||dist(q,t)<(t.radius||22)+radius+6)continue;
  let clear=true;for(let j=1;j<=8;j++){const a=j/8;if(!stands(t.x+(q.x-t.x)*a,t.y+(q.y-t.y)*a,radius,world)){clear=false;break;}}
  if(clear)return q;
 }
 return null;
}
function line(c,x,y,X,Y,color,width=1){c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();}
function poly(c,points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
function wall(c,x,y,w,h){
 c.fillStyle='#152129';c.fillRect(x,y,w,h);c.fillStyle='#44535a';c.fillRect(x+2,y+2,w-4,h-9);
 c.fillStyle='#293a43';c.fillRect(x+2,y+h-8,w-4,6);c.strokeStyle='#65707680';c.lineWidth=1;
 for(let py=y+5;py<y+h-8;py+=17){line(c,x+3,py,x+w-3,py,'#1a2e368e');for(let px=x+8+(Math.round(py/17)%2)*11;px<x+w-5;px+=22)line(c,px,py,px,Math.min(py+17,y+h-9),'#1a2e3677');}
 c.strokeRect(x+2,y+2,w-4,h-9);
}
function paintRoom(c){
 c.fillStyle='#0e171c';c.fillRect(0,0,W,H);
 for(let y=M;y<H-M;y+=32)for(let x=M;x<W-M;x+=32){
  const n=Math.round(x*2.1+y*1.9)%7;c.fillStyle=['#293138','#2d353c','#313b40','#2a353b','#273138','#2d373b','#30373e'][n];
  c.fillRect(x+1,y+1,Math.min(31,W-M-x-1),Math.min(31,H-M-y-1));
  if(n===2||n===5)line(c,x+3,y+8,x+18,y+17,'#56636a45');
 }
 wall(c,0,0,W,M);wall(c,0,H-M,W,M);wall(c,0,M,M,H-M*2);wall(c,W-M,M,M,H-M*2);
 for(const b of blocks){ellipse(c,b.x+b.w/2,b.y+b.h, b.w*.65,10,'#12191c80');wall(c,b.x,b.y,b.w,b.h);}
 // The broken ceiling opening marks the floor just below the upper trap.
 ellipse(c,spawn.x,spawn.y+8,38,16,'#17222686');ellipse(c,spawn.x,spawn.y+7,27,11,'#64747942');
 for(let i=0;i<9;i++){const a=i*2.399963,r=13+(i%3)*6;const x=spawn.x+Math.cos(a)*r,y=spawn.y+Math.sin(a)*r*.46;poly(c,[[x-4,y],[x+2,y-3],[x+6,y+1],[x+1,y+4]],'#47555b');}
 // Ladder in a shaft with warm light leaking from upstairs. Reachable from below.
 const g=c.createRadialGradient(ladder.x,ladder.y-9,0,ladder.x,ladder.y-9,72);g.addColorStop(0,'#e4ad5e6b');g.addColorStop(.45,'#b97b2940');g.addColorStop(1,'#d1932700');c.fillStyle=g;c.fillRect(ladder.x-72,ladder.y-81,144,144);
 ellipse(c,ladder.x,ladder.y-3,25,13,'#0a1318');c.fillStyle='#97774c';c.fillRect(ladder.x-15,24,4,62);c.fillRect(ladder.x+11,24,4,62);
 for(let y=31;y<86;y+=9){line(c,ladder.x-11,y,ladder.x+11,y,'#e0b97d',3);line(c,ladder.x-10,y+1,ladder.x+10,y+1,'#624d35',1);}
 c.fillStyle='#ffda9c';c.font='bold 14px system-ui';c.textAlign='center';c.fillText('上層への梯子',ladder.x,ladder.y+25);
}
let cachedRoom=null;
function roomBackdrop(){
 if(cachedRoom||typeof document==='undefined'||!document.createElement)return cachedRoom;
 const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const ctx=c.getContext('2d');if(!ctx)return null;
 ctx.scale(2,2);paintRoom(ctx);cachedRoom=c;return cachedRoom;
}
export function createPitFloor(){
 let state=null;
 function snapshot(){return state?{active:true,phase:state.phase,x:state.x,y:state.y,facing:state.facing,moving:state.moving,age:state.age,nearExit:dist(state,ladder)<=43,returnX:state.returnX,returnY:state.returnY}:{active:false};}
 return Object.freeze({
  get active(){return state!==null;},
  get upperAnimation(){return state?.phase==='hang'||state?.phase==='drop';},
  get walking(){return state?.phase==='walk';},
  get world(){return roomWorld;},
  actor(fallback){return state?.phase==='walk'?state:fallback;},
  snapshot,
  reset(){state=null;},
  enter(t,p,world){
   if(state||t?.kind!=='pit')return false;
   const upper=safeReturn(t,p,world);if(!upper)return false;
   state={phase:'hang',x:spawn.x,y:spawn.y,upperX:t.x,upperY:t.y,upperFacing:p.facing||'E',facing:p.facing||'E',halfSize:Number(p.halfSize)||R,bodyRadius:R,moving:false,downed:false,age:0,elapsed:0,returnX:upper.x,returnY:upper.y};return true;
  },
  update(dt,direction,dash=false,reduced=false,normalMove=null){
   if(!state)return null;dt=clamp(Number(dt)||0,0,.1);state.age+=dt;state.elapsed+=dt;
   if(state.phase==='hang'){state.moving=false;if(state.age>=(reduced?.08:HANG)){state.phase='drop';state.age=0;}return null;}
   if(state.phase==='drop'){state.moving=false;if(state.age>=(reduced?.08:DROP)){state.phase='fall';state.age=0;}return null;}
   if(state.phase==='fall'){state.moving=false;if(state.age>=(reduced?.08:.45)){state.phase='walk';state.age=0;}return null;}
   if(state.phase==='climb'){
    state.moving=false;if(state.age>=(reduced?.08:.36)){const upper={x:state.returnX,y:state.returnY};state=null;return upper;}return null;
   }
   if(typeof normalMove==='function'){
    const x=state.x,y=state.y;normalMove(state,roomWorld,dt);if(!stands(state.x,state.y,R,roomWorld)){state.x=x;state.y=y;state.moving=false;}return null;
   }
   let dx=Number(direction?.x)||0,dy=Number(direction?.y)||0;const n=Math.hypot(dx,dy);
   if(n<.001){state.moving=false;return null;}
   dx/=Math.max(n,1);dy/=Math.max(n,1);const len=(dash?255:175)*dt,steps=Math.max(1,Math.ceil(len/4)),sx=dx*len/steps,sy=dy*len/steps,startX=state.x,startY=state.y;
   for(let i=0;i<steps;i++){if(stands(state.x+sx,state.y,R,roomWorld))state.x+=sx;if(stands(state.x,state.y+sy,R,roomWorld))state.y+=sy;}
   state.moving=Math.hypot(state.x-startX,state.y-startY)>.001;
   state.facing=['E','SE','S','SW','W','NW','N','NE'][(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];return null;
  },
  confirm(){
   if(!state||state.phase!=='walk'||dist(state,ladder)>43)return false;
   state.phase='climb';state.age=0;state.moving=false;return true;
  },
  hint(){
   if(!state)return null;
   if(state.phase==='hang'||state.phase==='drop')return {text:'落とし穴！',ready:false};
   if(state.phase==='fall')return {text:'落とし穴！　下層階へ落下した。',ready:false};
   if(state.phase==='climb')return {text:'上層へ戻る…',ready:false};
   const angle=Math.atan2(ladder.y-state.y,ladder.x-state.x),direction=['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(angle/(Math.PI/4))+8)%8],ready=dist(state,ladder)<=43;
   return {text:ready?'下層階｜梯子から上層へ（A）':'下層階｜目的：上層への梯子へ '+direction+'　※再読込は上層から',ready};
  },
  drawUpper(c,player,drawActor,reduced=false){
   if(!state||!['hang','drop'].includes(state.phase))return false;
   const x=state.upperX,y=state.upperY,t=state.age,drop=state.phase==='drop',p=drop?clamp(t/(reduced?.08:DROP),0,1):0;
   c.save();try{
    c.globalAlpha=drop?1-p*.9:1;
    const kicking=!reduced&&!drop&&t>.13, lift=reduced?0:(drop?9-48*p*p:9+Math.sin(t*27)*1.6);
    const q={...player,x,y:y-lift,groundY:y,facing:'S',moving:kicking,downed:false};
    c.translate(x,q.y);const squash=drop?1-.58*p:(kicking?1+.025*Math.sin(t*35):1.04);c.scale(squash,drop?1+.24*p:1);c.translate(-x,-q.y);
    drawActor(c,q,{elapsed:t*2.5,walkingTime:t*2.5,airborne:false,pitSurprise:true,kicking,drop});
    if(kicking){for(let k=0;k<3;k++){let side=k%2?-1:1,yy=q.y-7-k*3;line(c,x+side*13,yy,x+side*(21+Math.sin(t*32+k)*3),yy-3,'#f5e8ca',1.5);}}
   }finally{c.restore();}
   return true;
  },
  draw(c,canvas,drawActor,player,reduced=false,jumpOffset=0,drawEffects=null){
   if(!state)return false;
   const scale=Math.min(canvas.width/W,canvas.height/H),left=(canvas.width-W*scale)/2,top=(canvas.height-H*scale)/2;
   c.save();try{
    c.setTransform(1,0,0,1,0,0);c.fillStyle='#080e12';c.fillRect(0,0,canvas.width,canvas.height);c.translate(left,top);c.scale(scale,scale);const background=roomBackdrop();if(background)c.drawImage(background,0,0,W,H);else paintRoom(c);
    ellipse(c,state.x,state.y+4,13,4,'#0b101688');
    const actor={...player,x:state.x,y:state.y-jumpOffset,groundY:state.y,facing:state.facing,moving:state.moving,downed:false};
    if(typeof drawActor==='function')drawActor(c,actor,{elapsed:state.elapsed,walkingTime:state.elapsed,airborne:jumpOffset>0});
    if(typeof drawEffects==='function')drawEffects(c,actor);
    c.fillStyle='#e5d4ab';c.font='bold 16px system-ui';c.textAlign='left';c.fillText('下層階',M+12,M+24);
    c.font='11px system-ui';c.fillStyle='#b9b4a4';c.fillText('再読込時は上層のチェックポイントへ',M+12,H-M-12);
    if(!reduced&&(state.phase==='fall'||state.phase==='climb')){const f=state.phase==='fall'?1-clamp(state.age/.45,0,1):clamp(state.age/.36,0,1);c.fillStyle='rgba(3,6,9,'+f+')';c.fillRect(0,0,W,H);}
   }finally{c.restore();}
   return true;
  }
 });
}
