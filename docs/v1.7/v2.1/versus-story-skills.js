// Both offline and host-side network field matches reuse the campaign's authored skill modules.
// Their targets are the opposing arena actors rather than story enemies.
import {createMageFieldUnarmed} from '../v1.6.54/mage-field-unarmed.js?v=5';
import {createRainFieldShot} from '../v1.6.53/rain-field-shot.js?v=2';
import {createNayutaFieldFox} from './nayuta-field-fox-current.js?v=foxguide0101';
import {createMageFieldFan,hitMageFieldFan,renderMageFieldFan} from '../v1.6.52/mage-field-fan.js?v=1';
import {makeRozaLanding,hitRozaLanding,drawRozaLanding,ROZA_DIVE} from './roza-field-dive-current.js?v=1';
import {FieldCombat,attackPacket,stepEnemyFire} from './field-combat-current.js?v=releaseqa0102';
import {fieldIncomingScale} from './versus-field-traits.js?v=traits0102';
const faces=['E','SE','S','SW','W','NW','N','NE'];
export function sharedSkills(f,{visualOnly=false}={}){
 const world={width:f.width||680,height:f.height||400,obstacles:(f.walls||[]).map(([x,y,w,h])=>({x,y,w,h,solid:true}))};
 const eligible=(side,id)=>side!==id&&(f.rule==='ffa'||side.startsWith('enemy')!==id.startsWith('enemy'));
 let seq=0;const actors={},fans=[],landings=[],incoming=new Map(),fires=[];const visuals=new FieldCombat();visuals.enabled=true;
 const targets=side=>Object.entries(f.p).filter(([id,p])=>p.hp&&eligible(side,id)).map(([id,p])=>{
  const combat=visualOnly?{enabled:true,damagePerAttack:0,damageSource:null,get hp(){return p.hp},damage(){}}:combatFor(id);
  return {id,x:p.x,y:p.y,get hp(){return p.hp},halfSize:13,combat};
 });
 function actorFor(side){const p=f.p[side];if(!p)return {};if(actors[side]?.character===p.character)return actors[side];
  const target=()=>targets(side),a=actors[side]={character:p.character};
  if(p.character==='メイジ'||p.character==='災厄の懐刀')a.mage=createMageFieldUnarmed({world,targets:target,allocSeq:()=>({source:side,seq:++seq}),onHit:()=>{}});
  if(p.character==='レイン')a.rain=createRainFieldShot({world,targets:target});
  if(p.character==='那由多')a.fox=createNayutaFieldFox(world,{targets:target});return a;
 }
 for(const side of Object.keys(f.p))actorFor(side);
 function cast(side,kind,d,origin=null,held=0,combo=1,eventId=0){const a=actorFor(side),p=origin||f.p[side],face=faces[d],actor={x:p.x,y:p.y,facing:face};
  if(a.mage&&['punch','low','kick'].includes(kind))return !!a.mage.start(kind==='kick'?'air':kind,actor,face);
  if(a.mage&&kind==='fan'){const fan=createMageFieldFan({x:p.x,y:p.y,angle:d*Math.PI/4,held,radius:globalThis.GedouFieldProfile.fireRadius(held)},world);hitMageFieldFan(fan,targets(side),{source:side,seq:++seq});fans.push(fan);return true;}
  if(a.rain&&kind==='shot')return a.rain.fire(actor,{source:side,seq:++seq});
  if(a.fox&&['ring','fox'].includes(kind)){const id=a.fox.cast(kind==='ring'?'ring':'line',actor);if(id!=null&&kind==='fox')a.lastFox=id;return id!=null}
  if(a.fox&&kind==='steer')return !!a.fox.aim(a.lastFox,Math.cos(d*Math.PI/4)*30,Math.sin(d*Math.PI/4)*30);
  const index={fire:0,slash:1,beam:2,rush:3}[kind];
  if(index===undefined)return null;
  const dx=Math.cos(d*Math.PI/4),dy=Math.sin(d*Math.PI/4),packet=attackPacket({index,x:p.x,y:p.y,dx,dy,facing:face,combo,radius:index===0?globalThis.GedouFieldProfile.fireRadius(held):undefined});
  if(!packet)return false;
  const serial=eventId||++seq;visuals.receive(packet,{visualOnly:true,source:side,seq:serial});
  if(!visualOnly){
   if(index===0)fires.push({...packet,x:packet.x+dx*24,y:packet.y+dy*24,life:1.25,source:side,seq:serial,hit:false});
   else for(const [id,t] of Object.entries(f.p))if(t.hp>0&&eligible(side,id))combatFor(id).receive(packet,{source:side,seq:serial});
  }
  return true;
 }
 function combatFor(id){
  const p=f.p[id];let c=incoming.get(id);
  if(!c){c=new FieldCombat(hp=>{f.p[id].hp=hp;},p.maxHp,{damageScale:e=>{const src=f.p[e.source];const strength=globalThis.GedouMageProgression?.strength(src?.character,src?.variant,src?.powerMode==='story')||1;return (strength!==1?strength:src?.attackMultiplier||1)*fieldIncomingScale(f,p,e.source);}});c.enabled=true;incoming.set(id,c);}
  c.hp=p.hp;c.maxHp=p.maxHp;c.fieldBarrier=p.barrier;return c;
 }
 function applyKnockback(id,dt){if(visualOnly)return false;const p=f.p[id],c=incoming.get(id);if(!p||!c?.knockback)return false;
  const actor={x:p.x,y:p.y,halfSize:13};const moved=c.applyKnockback(dt,world,actor);if(moved){p.x=actor.x;p.y=actor.y;}return moved;
 }
 function actorMotion(id){return actors[id]?.mage?.airMotion()||null;}
 function land(side,d,origin=null){const p=origin||f.p[side],impact=makeRozaLanding(p,{dx:Math.cos(d*Math.PI/4),dy:Math.sin(d*Math.PI/4)},world,++seq);hitRozaLanding(impact,targets(side),side);landings.push(impact);}
 function stopFire(side,castId,impactX,impactY){
  if(!Number.isFinite(impactX)||!Number.isFinite(impactY)){visuals.stopFire(side,castId);return;}
  const effect=visuals.effects.find(e=>e.index===0&&e.source===side&&e.seq===castId);
  // A fast hit may land inside the same host tick as the cast; retain its
  // confirmed impact instead of deleting the only visual before any frame.
  if(effect){effect.x=impactX;effect.y=impactY;effect.stopped=true;effect.life=.18;}
 }
 function step(){
  const fireStops=[];
  for(let i=0;i<2;i++){
   for(const side of Object.keys(f.p)){const a=actorFor(side),p=f.p[side],actor={x:p.x,y:p.y,facing:p.face};if(p.hp)a.mage?.step(.05,actor);a.rain?.step(.05);a.fox?.tick(.05);}
   if(!visualOnly){
    for(const fire of fires){if(fire.life<=0)continue;const enemies=Object.entries(f.p).filter(([id,p])=>p.hp&&eligible(fire.source,id)).map(([id,p])=>({id,x:p.x,y:p.y,halfSize:13,hp:p.hp}));
     const hit=stepEnemyFire(fire,.05,world,enemies);if(hit){const p=f.p[hit.id],c=combatFor(hit.id);c.damage(fire,hit);p.hp=c.hp;stopFire(fire.source,fire.seq,fire.x,fire.y);fireStops.push({side:fire.source,castId:fire.seq,impactX:fire.x,impactY:fire.y});}}
    for(let j=fires.length-1;j>=0;j--)if(fires[j].life<=0)fires.splice(j,1);
    for(const id of incoming.keys()){const p=f.p[id];if(!p?.hp)continue;const c=combatFor(id),cooldown=p.barrier.cooldown; c.tick(.05,world,{x:p.x,y:p.y,halfSize:13});p.barrier.cooldown=cooldown;p.hp=c.hp;}
   }
   visuals.tick(.05,world,{x:-10000,y:-10000,halfSize:1});
  }
  return fireStops;
 }
 function busy(){return !!(fires.length||visuals.effects.length||[...incoming.values()].some(c=>c.effects.length||c.knockback));}
 let last=0;function draw(ctx,ts){const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;visuals.draw(ctx,{x:-10000,y:-10000});for(const a of Object.values(actors)){a.rain?.draw(ctx);a.fox?.draw(ctx);}for(let i=fans.length-1;i>=0;i--)if(!renderMageFieldFan(fans[i],ctx,dt))fans.splice(i,1);for(let i=landings.length-1;i>=0;i--){const p=landings[i];if(!drawRozaLanding(ctx,p,dt))landings.splice(i,1);}}
 function drawActor(ctx,side,x,y,height,footOffset){const a=actors[side],p=f.p[side];return a?.mage?.draw(ctx,{x,y,facing:p.face},height,footOffset)||false}
 return {cast,land,step,draw,drawActor,busy,applyKnockback,actorMotion,stopFire};
}
