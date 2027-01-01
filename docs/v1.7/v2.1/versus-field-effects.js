// Cosmetic-only field versus playback. Host-confirmed events, no damage, intents, or clocks.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const valid=e=>e&&Number.isSafeInteger(e.id)&&Number.isFinite(e.tick)&&Number.isFinite(e.x)&&Number.isFinite(e.y);
const markerKinds=new Set(['jump','groundLand','barrier','guard','hit','dive']);
export function createFieldMirrorTimeline(makeShared,onFallback=()=>{}){
 let mirror=null,field=null,lastTick=-1,seen=0,lastTime=null,clock=0,carry=0,pending=[],lastQueued=null;
 function reset(){mirror=field=null;lastTick=-1;seen=0;lastTime=null;clock=carry=0;pending=[];lastQueued=null;}
 function update(f,now,paused=false){
  if(!mirror||f.tick<lastTick||f.tick-lastTick>20){reset();field={...f,p:{}};mirror=makeShared(field);}
  const elapsed=lastTime===null?0:clamp(now-lastTime,0,100);lastTime=now;
  if(!paused){clock+=elapsed;carry+=elapsed;}
  field.p=Object.fromEntries(Object.entries(f.p||{}).map(([id,p])=>[id,{...p}]));
  // Age existing animations on receiver time, before delivering new events. Never
  // advance a newly received attack all the way to a late authoritative tick.
  while(carry>=100){mirror.step();carry-=100;}
  const batch=(f.storyEvents||[]).filter(valid).filter(e=>e.id>seen).sort((a,b)=>a.id-b.id);
  for(const e of batch){
   seen=Math.max(seen,e.id);
   if(f.tick-e.tick>12||!field.p[e.side]||markerKinds.has(e.kind))continue;
   const due=lastQueued?Math.max(clock,Math.min(clock+1200,lastQueued.due+clamp((e.tick-lastQueued.tick)*100,0,1200))):clock;
   pending.push({event:e,due});lastQueued={tick:e.tick,due};
  }
  if(!paused){
   const future=[];
   for(const job of pending){
    if(job.due>clock){future.push(job);continue;}
    const e=job.event,p={...field.p[e.side],x:e.x,y:e.y};
    // Stop only a projectile whose confirmed host cast ID matches. A new attack
    // receives at least one render before a same-packet stop can erase it.
    if(e.kind==='fireStop'){
     const previous=job.justDeferred;
     if(!previous){future.push({...job,justDeferred:true,due:clock+100});continue;}
     mirror.stopFire(e.side,e.castId,e.impactX,e.impactY);
    }else if(e.kind==='land')mirror.land(e.side,e.d,p);
    else {try{if(!mirror.cast(e.side,e.kind,e.d,p,e.held||0,e.combo||1,e.id)&&e.kind!=='steer')onFallback(e);}catch{onFallback(e);}}
   }
   pending=future;
  }
  lastTick=f.tick;return mirror;
 }
 return {update,reset};
}
const colors={hit:'#ffd1b1',guard:'#a6ebff',barrier:'#83e6ff',jump:'#f1e7c8',groundLand:'#e6e5c0',dive:'#ffd6fa',attackFallback:'#ffecd0'};
export function createFieldEventFx(){
 let seen=0,lastTick=-1,lastTime=null,clock=0,events=[];
 function reset(){seen=0;lastTick=-1;lastTime=null;clock=0;events=[];}
 function sync(f,now,paused=false){
  if(f.tick<lastTick||f.tick-lastTick>20&&lastTick>=0)reset();
  if(lastTime!==null&&!paused)clock+=clamp(now-lastTime,0,100);lastTime=now;
  for(const e of (f.storyEvents||[]).filter(valid).sort((a,b)=>a.id-b.id)){
   if(e.id<=seen)continue;seen=e.id;
   if(f.tick-e.tick>12||!markerKinds.has(e.kind))continue;
   const duration=e.kind==='hit'||e.kind==='guard'?540:e.kind==='barrier'?440:300;
   events.push({...e,born:clock,duration});
  }
  events=events.filter(e=>clock-e.born<e.duration).slice(-64);
  lastTick=f.tick;
 }
 function fallback(e){events.push({...e,attack:e.kind,kind:'attackFallback',born:clock,duration:340});events=events.slice(-64);}
 function draw(ctx,stage='foreground'){
  for(const e of events){
   const isBack=e.kind==='jump'||e.kind==='groundLand'||e.kind==='dive';
   if((stage==='background')!==isBack)continue;
   const t=clamp((clock-e.born)/e.duration,0,1),x=e.x,y=e.y-(isBack?0:17),color=colors[e.kind];
   ctx.save();ctx.globalAlpha=(1-t)*.9;ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=isBack?2:3;
   if(e.kind==='guard'||e.kind==='barrier'){
    ctx.beginPath();ctx.ellipse(x,y-5,20+t*12,26+t*12,0,0,Math.PI*2);ctx.stroke();
    if(e.kind==='guard'){ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.fillText('GUARD',x,y-30-t*7);}
   }else if(e.kind==='attackFallback'){
    const a=(Number(e.d)||0)*Math.PI/4,r=16+22*t;
    ctx.beginPath();if(['shot','beam','fire','fox','rush'].includes(e.attack)){ctx.moveTo(x+Math.cos(a)*10,y+Math.sin(a)*10);ctx.lineTo(x+Math.cos(a)*(48+24*t),y+Math.sin(a)*(48+24*t));}else ctx.arc(x,y,r,a-.9,a+.9);ctx.stroke();
   }else if(e.kind==='hit'){
    const r=12+t*20;
    for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke();}
    if(e.damage>0){ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.fillText('-'+e.damage,x,y-20-t*16);}
   }else{
    ctx.beginPath();ctx.ellipse(x,y,9+24*t,3+7*t,0,0,Math.PI*2);ctx.stroke();
   }
   ctx.restore();
  }
 }
 return {sync,draw,reset,fallback};
}
export function drawFieldDash(ctx,p,x,y,ts){
 if(!p.dashing||p.air||p.rush||p.diveTime)return;
 const dir=['E','SE','S','SW','W','NW','N','NE'].indexOf(p.face);
 if(dir<0)return;const a=dir*Math.PI/4,dx=Math.cos(a),dy=Math.sin(a);
 ctx.save();ctx.strokeStyle='#e5dac3';ctx.lineWidth=1.5;
 for(let i=0;i<3;i++){const off=(i-1)*5,len=12+((ts/70+i*4)%9),xx=x-dx*(9+i*3)-dy*off,yy=y-dy*(9+i*3)+dx*off;ctx.globalAlpha=.38-i*.08;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx-dx*len,yy-dy*len);ctx.stroke();}
 ctx.restore();
}
