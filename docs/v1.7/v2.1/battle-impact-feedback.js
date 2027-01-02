/* Confirmed-hit presentation only. No HP, action clocks, network state or positions are changed. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.GedouImpactFeedback=api;})(typeof globalThis==="object"?globalThis:this,function(){
"use strict";
const number=v=>Math.max(0,Number(v)||0);
const kind=h=>!h||h.evading?"dodge":number(h.absorbed)>0?"barrier":Number(h.guardFactor)<1?"guard":number(h.damage)>0?"hit":"none";
function groupHits(hits,tick){
 const groups=new Map();
 for(const h of hits||[]){
  if(!h||h.tick!==tick||!h.to)continue;
  const k=kind(h);if(k==="none")continue;
  let g=groups.get(h.to);if(!g){g={side:h.to,damage:0,absorbed:0,unguarded:0,mode:"dodge",hit:h,mainScore:0,critical:false};groups.set(h.to,g);}
  g.damage+=number(h.damage);g.absorbed+=number(h.absorbed);
  if(k==="hit"){g.unguarded+=number(h.damage);g.critical||=!!(h.clashWin||h.analyzed||h.multiplier>1.49);}
  const score=(k==="hit"?1000000:k==="guard"||k==="barrier"?100000:1)+number(h.damage)+number(h.absorbed);
  if(score>g.mainScore){g.hit=h;g.mode=k;g.mainScore=score;}
 }
 for(const g of groups.values())g.strength=g.mode==="hit"?(g.critical||g.unguarded>=26?"heavy":g.unguarded>=12?"medium":"light"):"guard";
 return [...groups.values()];
}
function confirmedHits(battle){const hitlist=battle?.grid?.roundHits;if(Array.isArray(hitlist))return hitlist;return Object.entries(battle?.lastHits||{}).map(([side,h])=>h&&({...h,to:h.to||side}));}
function selectCue(groups){const rank=g=>g.mode==="hit"?3:g.mode==="guard"||g.mode==="barrier"?2:1;return [...groups].sort((a,b)=>rank(b)-rank(a)||b.unguarded-a.unguarded||b.damage+b.absorbed-a.damage-a.absorbed)[0]||null;}
/* Same synthesizer, pitch and noise primitives as existing yellow/blue/red,
 * damage and guard cues. One layered cue per resolved slot, not one per target
 * or strike; headroom is bounded and no master/BGM gain is touched. */
function cueFor(g){
 if(!g)return null;
 if(g.mode==="dodge")return "dodge";
 if(g.mode==="barrier")return(t,{tone,noise})=>{
  noise(t,.08,2600,.12);tone(t,.21,765,731,.22);tone(t+.018,.13,1250,1043,.12);
 };
 if(g.mode==="guard")return(t,{tone,noise})=>{
  // Fast ball into a leather mitt: a hard, dry snap with a short low body.
  // Four existing-engine voices; summed peak gains <= .80 before the SFX
  // master, no metallic sustained pitch or reverb, and no BGM adjustment.
  noise(t,.052,3100,.30);
  noise(t+.008,.085,720,.19);
  tone(t+.004,.111,164,62,.24,"triangle");
  noise(t+.022,.043,1450,.07);
 };
 const heavy=g.strength==="heavy",medium=g.strength==="medium",c=g.hit?.attack?.color;
 return(t,{tone,noise})=>{
  noise(t,heavy?.22:medium?.145:.10,c==="yellow"?3100:c==="red"?960:1550,heavy?.30:medium?.28:.25);
  tone(t,heavy?.28:medium?.18:.14,heavy?166:medium?190:235,heavy?45:medium?72:105,heavy?.28:medium?.25:.22,"triangle");
  noise(t+.018,heavy?.17:.085,heavy?660:2700,heavy?.20:.13);
  if(heavy)tone(t+.052,.20,245,78,.09,"triangle");
 };
}
const rest={translate:"0px 0px",rotate:"0deg",opacity:1};
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const center=p=>p&&{x:p.x+((p.span||1)-1)/2,y:p.y+((p.span||1)-1)/2};
function vec(from,to){
 const dx=Number(to?.x)-Number(from?.x),dy=Number(to?.y)-Number(from?.y),len=Math.hypot(dx,dy);
 return len?{x:dx/len,y:dy/len}:{x:1,y:0};
}
function recoilFrames(g,from,to,size,cellSize=size,down=false){
 const u=vec(from,to),heavy=g.strength==="heavy",medium=g.strength==="medium";
 const sizePx=number(size)||45,tile=number(cellSize)||sizePx;
 const bound=Math.min(tile*(heavy?.65:medium?.38:.25),sizePx*(heavy?.57:medium?.30:.16));
 const mag=g.mode==="hit"?Math.max(4,Math.min(heavy?44:medium?24:10,bound)):Math.min(2.5,sizePx*.12);
 const direction=Math.abs(u.x)>.12?Math.sign(u.x):.65;
 const tilt=g.mode==="hit"?(heavy?27:medium?14:7)*direction:2*Math.sign(u.x||1);
 const lift=heavy?Math.min(20,mag*.52):medium?5:1;
 // Rotation of a down pose is kept intact; translate only.
 // Ordinary unguarded impacts are still distinct from guards; reduce only
 // their cosmetic lean, lift and travel by 25%. Forced moves remain untouched.
 const recoilScale=g.mode==="hit"?.75:1;
 const at=(f,h=0,tiltFactor=0,offset=0,opacity=1)=>({translate:(u.x*mag*f*recoilScale).toFixed(2)+"px "+((u.y*mag*f-h)*recoilScale).toFixed(2)+"px",...(down?{}:{rotate:(tilt*tiltFactor*recoilScale).toFixed(2)+"deg"}),opacity,offset});
 if(g.mode!=="hit")return {frames:[at(0,0,0,0),at(.85,0,.85,.23,.97),at(0,0,0,1)],duration:165};
 if(heavy)return {frames:[at(0,0,0,0),at(.12,1,.1,.06),at(.87,lift,1,.19,.93),at(1,lift*.77,1,.32,.96),at(.82,lift*.35,.86,.47),at(.63,0,.72,.58),at(.45,0,.50,.67),at(.30,2,.28,.77),at(.12,0,.10,.89),at(0,0,0,1)],duration:590,landing:.58};
 // Medium and light hits retain a brief suspended knock-back pose on impact.
 return {frames:[at(0,0,0,0),at(1,lift,1,.13,.94),at(1,lift,1,.37,.94),at(.48,0,.42,.68),at(0,0,0,1)],duration:medium?370:260,landing:.68};
}
/* Actual forced moves already committed by the authoritative rules. Start
 * from the first displacement origin and finish at the committed tile, even
 * if another legal movement in the same slot follows the magnetic action. */
function forcedMoves(b,tick=b?.tick){
 const group=new Map();
 for(const e of [...(b?.grid?.magneticPulls||[]),...(b?.grid?.inventoryPushes||[])]){
  if(e.tick!==tick||!e.target||!point(e.from)||!point(e.to))continue;
  let row=group.get(e.target);
  if(!row){row={side:e.target,from:{...e.from},to:{...e.to},kind:e.kind,path:[{...e.from},{...e.to}]};group.set(e.target,row);}
  else{row.to={...e.to};row.kind=e.kind;row.path.push({...e.to});}
 }
 return [...group.values()].flatMap(row=>{
  const final=b.grid[row.side];if(!point(final)||final.retired)return [];
  if(final.x!==row.to.x||final.y!==row.to.y)row.path.push({...final});
  return [{...row,to:{...final}}];
 });
}
function forcedFrames(move,cellW,cellH,artSize,down=false){
 if(!move||!Array.isArray(move.path)||move.path.length<2)return null;
 const final=center(move.to),path=move.path.map(center).filter(point);if(!point(final)||path.length<2)return null;
 const w=Math.max(12,number(cellW)||42),h=Math.max(12,number(cellH)||42);
 const repel=move.kind==="repel",lift=Math.min(40,number(artSize)*(repel?.48:.22)||12);
 const unit=vec(path[0],path.at(-1)),sign=Math.abs(unit.x)>.12?Math.sign(unit.x):.65;
 const tilt=(repel?31:17)*sign;
 const offset=(p,k)=>({x:(p.x-final.x)*w,y:(p.y-final.y)*h-k});
 const frame=(p,k,f,o)=>{const q=offset(p,k);return {translate:q.x.toFixed(2)+"px "+q.y.toFixed(2)+"px",...(down?{}:{rotate:(tilt*f).toFixed(2)+"deg"}),opacity:1,offset:o};};
 const frames=[frame(path[0],0,0,0)];
 const segments=path.length-1,travelEnd=.75;
 for(let i=0;i<segments;i++){
  const a=path[i],b=path[i+1],start=i*travelEnd/segments,end=(i+1)*travelEnd/segments;
  const mid={x:a.x+(b.x-a.x)*.78,y:a.y+(b.y-a.y)*.78};
  frames.push(frame(mid,lift,1,start+(end-start)*.36),frame(b,i===segments-1?0:lift*.46,i===segments-1?.25:.85,end));
 }
 const settle={x:final.x+unit.x*Math.min(.12,10/w),y:final.y+unit.y*Math.min(.08,6/h)};
 frames.push(frame(settle,0,.2,.83),frame(final,2,.06,.92),frame(final,0,0,1));
 return {frames,duration:repel?680:520,landing:travelEnd};
}
function motionCards(b,groups=groupHits(confirmedHits(b),b.tick)){
 const forced=forcedMoves(b),moved=new Set(forced.map(x=>x.side)),cards=[];
 for(const row of forced){
  cards.push({tick:b.tick,kind:row.kind==="repel"?"force-repel":"force-pull",from:row.from,cells:[row.to],path:row.path,side:row.side});
 }
 for(const g of groups){
  if(g.mode!=="hit"||g.strength!=="heavy"||moved.has(g.side))continue;
  const attackCard=(b.grid?.fieldVfx||[]).find(card=>card.tick===b.tick&&card.side===g.hit?.from);
  const from=attackCard?.from||b.grid?.[g.hit?.from],to=b.grid?.[g.side];if(!point(from)||!point(to)||to.retired)continue;
  cards.push({tick:b.tick,kind:"force-hit",from,cells:[to],side:g.side});
 }
 return cards;
}
function reactUnit(unit,g,{from,to,reduced=false,down=false,move=null,cellW,cellH}={}){
 if(!unit||!g&&!move||g?.mode==="dodge"&&!move)return;
 unit.hitReaction?.cancel?.();unit.hitReaction=null;
 const node=unit.node;if(!node)return;
 const art=node.hasAttribute?.("data-final-rush-battered")&&unit.rushWorn?unit.rushWorn:node.querySelector?.(".authored-battle-sprite:not([hidden])")||unit.sprite;
 if(!art?.animate||reduced)return;
 const artSize=art.getBoundingClientRect?.().height||node.clientHeight||0;
 const tileSize=Math.min(number(cellW)||artSize,number(cellH)||artSize);
 const forced=move&&forcedFrames(move,cellW,cellH,artSize,down);
 if(forced){unit.hitReaction=art.animate(forced.frames,{duration:forced.duration,easing:"linear"});return;}
 if(down&&g?.strength!=="heavy"){if(g?.mode==="hit")unit.hitReaction=art.animate([{opacity:.82},{opacity:1}],{duration:145});return;}
 if(!g)return;
 const spec=recoilFrames(g,from,to,artSize,tileSize,down);unit.hitReaction=art.animate(spec.frames,{duration:spec.duration,easing:"linear"});
}
return {groupHits,confirmedHits,selectCue,cueFor,recoilFrames,forcedMoves,forcedFrames,motionCards,reactUnit};
});
