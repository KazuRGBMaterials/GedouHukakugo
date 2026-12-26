// Both offline and host-side network field matches reuse the campaign's authored skill modules.
// Their targets are the opposing arena actors rather than story enemies.
import {createMageFieldUnarmed} from '../v1.6.54/mage-field-unarmed.js?v=5';
import {createRainFieldShot} from '../v1.6.53/rain-field-shot.js?v=2';
import {createNayutaFieldFox} from './nayuta-field-fox-current.js?v=1';
import {createMageFieldFan,hitMageFieldFan,renderMageFieldFan} from '../v1.6.52/mage-field-fan.js?v=1';
import {makeRozaLanding,hitRozaLanding,drawRozaLanding,ROZA_DIVE} from './roza-field-dive-current.js?v=1';
import {fireDamage,FIELD_DAMAGE} from './field-combat-current.js?v=1';
import {absorbBarrier} from './field-barrier.js?v=1';
const faces=['E','SE','S','SW','W','NW','N','NE'];
export function sharedSkills(f,{visualOnly=false}={}){
 const world={width:f.width||680,height:f.height||400,obstacles:(f.walls||[]).map(([x,y,w,h])=>({x,y,w,h,solid:true}))};
 const eligible=(side,id)=>side!==id&&(f.rule==='ffa'||side.startsWith('enemy')!==id.startsWith('enemy'));
 let seq=0;const actors={},fans=[],landings=[];
 const targets=side=>Object.entries(f.p).filter(([id,p])=>p.hp&&eligible(side,id)).map(([id,p])=>{
  const combat={enabled:true,damagePerAttack:0,damageSource:null,get hp(){return p.hp},damage(a){const n=this.damagePerAttack|| (a.index===0?fireDamage(a.radius):FIELD_DAMAGE[a.index]||0);if(!visualOnly)p.hp=Math.max(0,p.hp-absorbBarrier(p.barrier,n));}};
  return {id,x:p.x,y:p.y,get hp(){return p.hp},halfSize:13,combat};
 });
 function actorFor(side){const p=f.p[side];if(!p)return {};if(actors[side]?.character===p.character)return actors[side];
  const target=()=>targets(side),a=actors[side]={character:p.character};
  if(p.character==='メイジ')a.mage=createMageFieldUnarmed({world,targets:target,allocSeq:()=>({source:side,seq:++seq}),onHit:()=>{}});
  if(p.character==='レイン')a.rain=createRainFieldShot({world,targets:target});
  if(p.character==='那由多')a.fox=createNayutaFieldFox(world,{targets:target});return a;
 }
 for(const side of Object.keys(f.p))actorFor(side);
 function cast(side,kind,d,origin=null,held=0){const a=actorFor(side),p=origin||f.p[side],face=faces[d],actor={x:p.x,y:p.y,facing:face};
  if(a.mage&&['punch','low','kick'].includes(kind))return !!a.mage.start(kind==='kick'?'air':kind,actor,face);
  if(a.mage&&kind==='fan'){const fan=createMageFieldFan({x:p.x,y:p.y,angle:d*Math.PI/4,held,radius:globalThis.GedouFieldProfile.fireRadius(held)},world);hitMageFieldFan(fan,targets(side),{source:side,seq:++seq});fans.push(fan);return true;}
  if(a.rain&&kind==='shot')return a.rain.fire(actor,{source:side,seq:++seq});
  if(a.fox&&['ring','fox'].includes(kind)){const id=a.fox.cast(kind==='ring'?'ring':'line',actor);if(id!=null&&kind==='fox')a.lastFox=id;return id!=null}
  if(a.fox&&kind==='steer')return !!a.fox.aim(a.lastFox,Math.cos(d*Math.PI/4)*30,Math.sin(d*Math.PI/4)*30);
  return null;
 }
 function land(side,d,origin=null){const p=origin||f.p[side],impact=makeRozaLanding(p,{dx:Math.cos(d*Math.PI/4),dy:Math.sin(d*Math.PI/4)},world,++seq);hitRozaLanding(impact,targets(side),side);landings.push(impact);}
 function step(){for(let i=0;i<2;i++)for(const side of Object.keys(f.p)){const a=actorFor(side),p=f.p[side],actor={x:p.x,y:p.y,facing:p.face};if(p.hp)a.mage?.step(.05,actor);a.rain?.step(.05);a.fox?.tick(.05);}}
 let last=0;function draw(ctx,ts){const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;for(const a of Object.values(actors)){a.rain?.draw(ctx);a.fox?.draw(ctx);}for(let i=fans.length-1;i>=0;i--)if(!renderMageFieldFan(fans[i],ctx,dt))fans.splice(i,1);for(let i=landings.length-1;i>=0;i--){const p=landings[i];if(!drawRozaLanding(ctx,p,dt))landings.splice(i,1);}}
 function drawActor(ctx,side,x,y,height,footOffset){const a=actors[side],p=f.p[side];return a?.mage?.draw(ctx,{x,y,facing:p.face},height,footOffset)||false}
 return {cast,land,step,draw,drawActor};
}
