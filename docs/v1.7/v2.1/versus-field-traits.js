import './magic-wheel.js?v=magicwheel0102';
// Host-authoritative FIELD adaptations of established story techniques.
// Every transient attack, cooldown and shield opening lives in the room snapshot.
const profiles=Object.freeze({
 'ジェシカ':{names:['通常攻撃','強打','連続攻撃','突撃'],types:['jab','upper','flurry','dash'],reach:[60,56,68,100],damage:[12,24,22,14],color:'#ffbb87'},
 'ヘルオル':{names:['銃撃','重兵器','蹂躙する人知','強襲'],types:['bolt','blast','piercingCone','dash'],reach:[200,120,185,130],damage:[14,24,30,17],color:'#dc9bff'},
 'ＣＡＧＥ':{names:['火炎','強打','レーザー','突撃'],types:['pulse','slam','sweep','dash'],reach:[105,72,205,105],damage:[18,23,26,16],color:'#85e6ff'},
 '空絶のカクリ':{names:['通常攻撃','盾撃','強打','突撃'],types:['jab','shieldBash','slam','dash'],reach:[58,86,96,90],damage:[12,24,20,14],color:'#cbe8f3'},
 'ピエロ':{names:['通常攻撃','強打','キャンドルエンド','突撃'],types:['jab','blast','candle','dash'],reach:[62,100,115,110],damage:[12,19,46,15],color:'#ffb775'},
 'アルゲノン':{names:['通常攻撃','強打','火炎','突撃'],types:['jab','slam','bolt','dash'],reach:[76,95,190,112],damage:[13,22,18,17],color:'#dec5ff'}
});
const finalProfile={names:['剣撃','ブーンサテライト','十二星の奔流','突撃'],types:['jab','satellite','stars','dash'],reach:[78,255,180,112],damage:[14,24,32,17],color:'#fbe5a0'};
export function fieldTraitProfile(p){if(!p)return null;if(p.character==='アルゲノン'&&p.variant==='final')return finalProfile;return profiles[p.character==='CAGE'?'ＣＡＧＥ':p.character==='カクリ'?'空絶のカクリ':p.character]||null;}
const FACES=['E','SE','S','SW','W','NW','N','NE'];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const v=a=>[Math.cos(a),Math.sin(a)],angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const dot=(a,b)=>Math.cos(a-b);
const state=f=>f.traits??={fx:[],pending:[],shots:[]};
const bounds=(f,x,y)=>x>=0&&y>=0&&x<=(f.width||680)&&y<=(f.height||400);
function clear(f,p,q,solid){const n=Math.max(1,Math.ceil(gap(p,q)/5));for(let i=0;i<=n;i++){const t=i/n,x=p.x+(q.x-p.x)*t,y=p.y+(q.y-p.y)*t;if(!bounds(f,x,y)||solid(f,x,y))return false;}return true;}
function fx(f,p,type,a,r,color,life=5){const b=state(f);b.fx.push({x:p.x,y:p.y,type,a,r,color,born:f.tick,until:f.tick+life});if(b.fx.length>96)b.fx.shift();}
const WHEEL=globalThis.GedouMagicWheel;
export function castMagicWheel(f,side,d,env){
 const p=f.p[side],b=state(f);if(p.character!=="ヘルオル"||p.air||p.wait||(b.wheels||[]).some(w=>w.side===side))return false;
 const path=WHEEL.fieldPlan(p,d*Math.PI/4,f.tick,q=>bounds(f,q.x,q.y)&&!env.solid(f,q.x,q.y));if(path.length<2)return false;
 const start=f.tick+WHEEL.FIELD_WARN,burst=start+(path.length-1)*WHEEL.FIELD_INTERVAL;
 p.face=FACES[d];p.wait=burst-f.tick+9;p.flash=2;p.traitPoseUntil=start;
 (b.wheels??=[]).push({side,path,start,burst,last:0,hitIds:[],mult:p.attackMultiplier||1});return true;
}
function advanceMagicWheels(f,env){
 const b=f.traits;if(!b?.wheels?.length)return false;
 for(const w of b.wheels){
   if(f.tick<w.start)continue;
   if(f.tick>=w.burst){
     const center=w.path.at(-1);
     for(const [,e] of env.foes(w.side))if(gap(center,e)<=55&&clear(f,center,e,env.solid))env.hit(e,WHEEL.FIELD_BURST*w.mult,w.side);
     fx(f,center,'magicWheelBlast',0,55,'#ffac53',9);env.audio?.(w.side,'fire');w.done=true;continue;
   }
   const i=Math.min(w.path.length-2,Math.floor((f.tick-w.start)/WHEEL.FIELD_INTERVAL)),start=w.path[i],end=w.path[i+1];
   if(i!==w.last){w.last=i;w.hitIds=[];}
   const phase=(f.tick-w.start-i*WHEEL.FIELD_INTERVAL+1)/WHEEL.FIELD_INTERVAL,prev=Math.max(0,phase-1/WHEEL.FIELD_INTERVAL);
   const a={x:start.x+(end.x-start.x)*prev,y:start.y+(end.y-start.y)*prev},c={x:start.x+(end.x-start.x)*phase,y:start.y+(end.y-start.y)*phase};
   for(const [id,e] of env.foes(w.side))if(!e.air&&!w.hitIds.includes(id)&&WHEEL.segmentDistance(e,a,c)<22&&clear(f,c,e,env.solid)){env.hit(e,WHEEL.FIELD_ROLL*w.mult,w.side);w.hitIds.push(id);}
 }
 b.wheels=b.wheels.filter(w=>!w.done);return true;
}
function isCage(p){return p.character==='ＣＡＧＥ'||p.character==='CAGE';}
function isKakuri(p){return p.character==='空絶のカクリ'||p.character==='カクリ';}
export function cageOpening(tick){return tick>=60&&((tick-60)%90)<30;}
export function fieldIncomingScale(f,p,source){if(isCage(p))return cageOpening(f.tick)?1.30:.65;if(isKakuri(p)){
 if(p.traitOpenUntil>f.tick)return 1.35;
 const from=f.p[source];if(from&&dot(angle(p,from),Math.max(0,FACES.indexOf(p.face))*Math.PI/4)>0)return .55;
 }return 1;}
function hitArea(f,q,env,type=q.type){const source=f.p[q.side];if(!source)return;
 const {foes,solid,hit,move}=env,[dx,dy]=v(q.a);
 for(const [id,e] of foes(q.side)){
  if(e.air&&['slam','shieldBash','pulse','blast','candle','stars'].includes(type))continue;
  const len=gap(q,e),along=(e.x-q.x)*dx+(e.y-q.y)*dy,cross=Math.abs((e.x-q.x)*dy-(e.y-q.y)*dx);
  let yes=['pulse','slam','blast','candle','stars'].includes(type)?len<=q.r:
   ['sweep','satellite','dash'].includes(type)?along>0&&along<=q.r&&cross<(type==='sweep'?36:22):
   len<=q.r&&dot(angle(q,e),q.a)>=Math.cos(type==='piercingCone'?.85:.9);
  if(!yes||!clear(f,q,e,solid))continue;
  hit(e,q.damage*(source.attackMultiplier||1),q.side,type==='piercingCone');
  if(type==='shieldBash'||type==='upper'){const [ax,ay]=v(angle(q,e));move(id,ax*22,ay*22);}
 }
}
export function fieldTraitCast(f,side,slot,d,env){const p=f.p[side],cfg=fieldTraitProfile(p);if(!cfg||slot==null)return false;
 const b=state(f),type=cfg.types[slot],a=d*Math.PI/4,r=cfg.reach[slot],damage=cfg.damage[slot],color=cfg.color;
 if(p.air&&['slam','shieldBash','pulse','candle','stars'].includes(type))return false;
 const q={x:p.x,y:p.y,side,type,a,r,damage,color};
 p.face=FACES[d];p.flash=2;p.traitPoseUntil=f.tick+6;
 p.wait=({jab:3,upper:6,flurry:9,dash:7,bolt:4,blast:10,piercingCone:14,pulse:7,slam:8,sweep:12,shieldBash:10,candle:20,satellite:11,stars:18})[type];
 if(type==='bolt'){b.shots.push({...q,x:q.x+Math.cos(a)*14,y:q.y+Math.sin(a)*14,distance:0,until:f.tick+25});fx(f,q,'bolt',a,32,color);}
 else if(type==='flurry'){for(let i=0;i<3;i++)b.pending.push({...q,damage:[7,7,8][i],type:'jab',at:f.tick+i*2});fx(f,q,'flurry',a,r,color,8);}
 else if(type==='candle'||type==='stars'||type==='piercingCone'||type==='sweep'||type==='satellite'||type==='blast'||type==='shieldBash'){
  const delay={candle:12,stars:9,piercingCone:7,sweep:6,satellite:5,blast:5,shieldBash:3}[type];
  b.pending.push({...q,at:f.tick+delay});fx(f,q,'warn:'+type,a,r,color,delay+1);
  if(type==='shieldBash')p.traitOpenUntil=f.tick+delay+5;
 }
 else{hitArea(f,q,env);fx(f,q,type,a,r,color);if(type==='dash'){let [dx,dy]=v(a);env.move(side,dx*Math.min(64,r*.6),dy*Math.min(64,r*.6));}}
 return true;
}
export function advanceFieldTraits(f,env){const b=f.traits;let changed=!!(b&&(b.fx.length||b.pending.length||b.shots.length));
 if(Object.values(f.p).some(p=>isCage(p)||p.traitOpenUntil>f.tick))changed=true;
 if(!b)return changed;
 if(advanceMagicWheels(f,env))changed=true;
 for(const q of b.pending){if(q.at>f.tick)continue;if(f.p[q.side]?.hp>0){hitArea(f,q,env);fx(f,q,q.type,q.a,q.r,q.color,q.type==='stars'?10:6);if(q.type==='candle')f.p[q.side].hp=0;}q.done=true;}
 b.pending=b.pending.filter(q=>!q.done&&f.p[q.side]?.hp>0);
 for(const q of b.shots){if(!f.p[q.side]?.hp||q.until<=f.tick){q.done=true;continue;}const [dx,dy]=v(q.a);for(let i=0;i<6;i++){
  q.x+=dx*4;q.y+=dy*4;q.distance+=4;
  if(!bounds(f,q.x,q.y)||env.solid(f,q.x,q.y)){q.done=true;break;}
  const victim=env.foes(q.side).find(([,e])=>!e.air&&gap(q,e)<16);
  if(victim){env.hit(victim[1],q.damage*(f.p[q.side].attackMultiplier||1),q.side);fx(f,q,'impact',q.a,24,q.color);q.done=true;break;}
  if(q.distance>=q.r){q.done=true;break;}
 }}
 b.shots=b.shots.filter(q=>!q.done);b.fx=b.fx.filter(e=>f.tick<e.until);return changed;
}
export function traitCpuSlot(p,near,f){const dist=gap(p,near),cfg=fieldTraitProfile(p);if(!cfg)return null;
 if(p.character==='ジェシカ')return dist<65?(f.tick%3===0?2:1):3;
 if(p.character==='ヘルオル')return dist<170&&f.tick%4===0?2:dist<105?1:0;
 if(isCage(p))return dist<65?1:dist<100?0:2;
 if(isKakuri(p))return dist<85?1:3;
 if(p.character==='ピエロ'){const side=Object.keys(f.p).find(id=>f.p[id]===p),allies=Object.entries(f.p).some(([id,e])=>id!==side&&e.hp>0&&f.rule!=='ffa'&&id.startsWith('enemy')===side.startsWith('enemy'));return dist<105?(allies&&p.hp<=p.maxHp*.25&&f.tick%2===0?2:1):3;}
 if(p.variant==='final')return dist<170?2:1;return dist<73?0:2;
}
export function drawFieldTraits(ctx,f,stage='foreground'){
 if(stage==='background'){
  for(const p of Object.values(f.p)){if(!p.hp)continue;
   if(isCage(p)){ctx.save();ctx.strokeStyle=cageOpening(f.tick)?'#ffd4a0':'#7ee8ff';ctx.globalAlpha=.7;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p.x,p.y-13,24,19,0,0,2*Math.PI);ctx.stroke();ctx.restore();}
   else if(isKakuri(p)&&!(p.traitOpenUntil>f.tick)){const a=Math.max(0,FACES.indexOf(p.face))*Math.PI/4;ctx.save();ctx.strokeStyle='#d8eeff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x,p.y-12,25,a-1.2,a+1.2);ctx.stroke();ctx.restore();}
  }
 }
 if(!f.traits)return;const b=f.traits;
 for(const w of b.wheels||[]){
   ctx.save();const color="#ffae4b";
   if(stage==='background'){
     ctx.globalAlpha=.75;ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash([7,5]);ctx.beginPath();ctx.moveTo(w.path[0].x,w.path[0].y);for(const p of w.path.slice(1))ctx.lineTo(p.x,p.y);ctx.stroke();
     const e=w.path.at(-1);ctx.strokeStyle="#ff493b";ctx.beginPath();ctx.arc(e.x,e.y,55,0,Math.PI*2);ctx.stroke();
   }else if(f.tick>=w.start){
     const i=Math.min(w.path.length-2,Math.floor((f.tick-w.start)/WHEEL.FIELD_INTERVAL)),p=w.path[i],q=w.path[i+1],t=Math.max(0,Math.min(1,(f.tick-w.start-i*WHEEL.FIELD_INTERVAL)/WHEEL.FIELD_INTERVAL));
     const x=p.x+(q.x-p.x)*t,y=p.y+(q.y-p.y)*t-8,a=f.tick*.9;
     ctx.globalAlpha=.95;for(let k=0;k<3;k++){ctx.strokeStyle=['#ff5729','#ffb63c','#fff2a6'][k];ctx.lineWidth=7-k*2;ctx.beginPath();ctx.arc(x,y,15+k*2,a+k,a+k+Math.PI*1.7);ctx.stroke();}
     for(let k=0;k<6;k++){const v=a+k*Math.PI/3;ctx.strokeStyle='#fff0bc';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+Math.cos(v)*6,y+Math.sin(v)*6);ctx.lineTo(x+Math.cos(v+.25)*16,y+Math.sin(v+.25)*16);ctx.stroke();}
   }
   ctx.restore();
 }

 if(stage==='foreground')for(const q of b.shots){ctx.save();ctx.fillStyle=q.color;ctx.beginPath();ctx.arc(q.x,q.y-12,4,0,Math.PI*2);ctx.fill();ctx.restore();}
 for(const e of b.fx){const warn=e.type.startsWith('warn:');if(warn!==(stage==='background'))continue;const type=warn?e.type.slice(5):e.type,t=clamp((f.tick-e.born)/(e.until-e.born),0,1),x=e.x,y=e.y-10;
  ctx.save();ctx.globalAlpha=warn?.35+.25*Math.sin(t*8)**2:Math.max(.25,1-t);ctx.strokeStyle=warn?'#ff583e':e.color;ctx.fillStyle=e.color;ctx.lineWidth=warn?2:5;
  const line=(a,r)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke();};
  if(['candle','stars','pulse','slam','blast','impact','magicWheelBlast'].includes(type)){ctx.beginPath();ctx.arc(x,y,e.r*(warn?1:.35+.65*t),0,Math.PI*2);ctx.stroke();if(type==='stars')for(let i=0;i<12;i++){const a=i*Math.PI/6+t*1.5;ctx.beginPath();ctx.arc(x+Math.cos(a)*e.r*.82,y+Math.sin(a)*e.r*.82,4,0,2*Math.PI);ctx.fill();}}
  else if(type==='piercingCone'){ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,e.r,e.a-.85,e.a+.85);ctx.closePath();ctx.stroke();if(!warn)for(let i=-3;i<=3;i++)line(e.a+i*.21,e.r);}
  else if(['sweep','satellite','dash','bolt'].includes(type)){line(e.a,e.r);line(e.a+.06,e.r);}
  else{ctx.beginPath();ctx.arc(x,y,e.r*(warn?1:.6+.4*t),e.a-.9,e.a+.9);ctx.stroke();if(type==='flurry')for(let i=-1;i<=1;i++)line(e.a+i*.25,e.r);}
  ctx.restore();
 }
}
