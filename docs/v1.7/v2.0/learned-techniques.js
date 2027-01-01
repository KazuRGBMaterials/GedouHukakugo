/* Dedicated learned character techniques. Pure calculations for both local and host battle rules. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouLearnedTechniques=api;})(globalThis,()=>{
'use strict';
const SPECS=Object.freeze({
 rozaThrust:Object.freeze({id:'rozaThrust',name:'閃突',tc:2,impact:1,sc:2.5,level:3,color:'blue',damage:9,trackingRange:2,thrust:true}),
 tachibanaCounter:Object.freeze({id:'tachibanaCounter',name:'カウンター',tc:2,impact:1,sc:4,level:2,color:'yellow',damage:12,counter:true}),
 wireTrap:Object.freeze({id:'wireTrap',name:'ワイヤートラップ',tc:3,impact:2,sc:5,level:2,color:'blue',damage:1,wire:true,trackingRange:2}),
 magicMarksman:Object.freeze({id:'magicMarksman',name:'魔弾の射手',tc:4,impact:3,sc:4,level:3,color:'blue',damage:19,homing:true,trackingRange:6})
});
const isSpecial=id=>Object.hasOwn(SPECS,id);
const learnedIds=['bountyPalm','wireTrap','magicMarksman','rozaThrust'];
// Existing RTDB shift.command permits these values. Each marker belongs to
// exactly one character; gear and EXP remain encoded by the original fields.
const LEARNED_MARKERS=Object.freeze({'ロザ':{skill:'rozaThrust',marker:'quick',label:'閃突'},'メイジ':{skill:'bountyPalm',marker:'quick',label:'迎撃掌'},'レイン':{skill:'magicMarksman',marker:'heavy',label:'魔弾の射手'},'タチバナ':{skill:'wireTrap',marker:'fire',label:'ワイヤートラップ'}});
const skillFor=name=>LEARNED_MARKERS[name]?.skill||null;
const markerFor=(name,skills)=>{const x=LEARNED_MARKERS[name];return x&&Array.isArray(skills)&&skills.includes(x.skill)?x.marker:'';};
const fromMarker=(name,marker)=>marker===''?[]:LEARNED_MARKERS[name]?.marker===marker?[LEARNED_MARKERS[name].skill]:null;
const labelFor=id=>Object.values(LEARNED_MARKERS).find(x=>x.skill===id)?.label||'';
function allows(name,id,b,side){if(!isSpecial(id))return false;
 if(id==='rozaThrust'){
  if(b?.tutorial)return false;
  if(name==='ワガハイ')return b?.fieldEncounter?.sparOnly===true;
  if(name!=='ロザ')return false;
  if(b?.practice)return true;
  if(b?.freeVersus){const p=b.versusPower?.[side];return p?.mode!=='save'||p.bountySkills?.includes(id)===true;}
  return b?.bountySkills?.includes(id)===true&&Number(b.c)>=8;
 }
 if((id==='magicMarksman'?name!=='レイン':name!=='タチバナ')||b?.tutorial)return false;
 if(id==='tachibanaCounter')return true;
 if(b?.practice)return true;
 if(b?.freeVersus){const p=b.versusPower?.[side];return p?.mode!=='save'||p.bountySkills?.includes(id)===true;}
 return b?.bountySkills?.includes(id)===true&&(id==='magicMarksman'?Number(b.c)>=7:Number(b.c)>=8);
}
function counterPower(normal,opposing){return opposing?.damage>0&&!opposing.counter?Math.max(1,Math.round(normal+opposing.damage*.5)):0;}
function inRange(a,b,n){if(!a||!b)return false;const gap=(x,s,y,t)=>Math.max(0,x-(y+t-1),y-(x+s-1));return Math.max(gap(a.x,a.span||1,b.x,b.span||1),gap(a.y,a.span||1,b.y,b.span||1))<=n;}
function reaches(a,b,passable){
 if(!a||!b)return false;
 const cells=p=>Array.from({length:(p.span||1)**2},(_,i)=>({x:p.x+i%(p.span||1),y:p.y+Math.floor(i/(p.span||1))}));
 const line=(o,t)=>{let x=o.x,y=o.y,ix=0,iy=0;const dx=Math.abs(t.x-x),dy=Math.abs(t.y-y),sx=Math.sign(t.x-x),sy=Math.sign(t.y-y);
  while(ix<dx||iy<dy){const q=(1+2*ix)*dy-(1+2*iy)*dx;if(q===0){if(!passable({x:x+sx,y})||!passable({x,y:y+sy}))return false;x+=sx;y+=sy;ix++;iy++;}else if(q<0){x+=sx;ix++;}else{y+=sy;iy++;}if(!passable({x,y}))return false;}return true;};
 return cells(a).some(o=>cells(b).some(t=>line(o,t)));
}
const locked=(actor,tick)=>Number(actor?.wireStunThrough||0)>=tick&&tick>=Number(actor?.wireStunFrom||Infinity);
function bind(actor,tick,cap){
 if(!actor?.hp||actor.wireStunUsed===true)return false;
 actor.wireStunUsed=true;actor.wireStunFrom=tick+1;actor.wireStunThrough=tick+3;
 // Retain future reservations after the three affected slots. Refund prepaid
 // costs only for unstarted actions; a lost wind-up already spent its time.
 const retained=[];for(const a of actor.actions||[]){
  if(a.start>tick+3||a.end<=tick){retained.push(a);continue;}
  if(a.status==='pending'){
   const debt=Math.min(Math.max(0,actor.recoveryReserved||0),Math.max(0,a.financedCost||0));
   actor.recoveryReserved=Math.max(0,(actor.recoveryReserved||0)-debt);
   if(a.start>tick)actor.stamina=Math.min(cap,(actor.stamina||0)+Math.max(0,(a.spec?.sc||0)-debt));
  }
 }
 actor.actions=retained;return true;
}
const sanitize=xs=>Array.isArray(xs)?[...new Set(xs.filter(x=>learnedIds.includes(x)))]:[];
return Object.freeze({SPECS,isSpecial,allows,counterPower,inRange,reaches,locked,bind,sanitize,skillFor,markerFor,fromMarker,labelFor});
});