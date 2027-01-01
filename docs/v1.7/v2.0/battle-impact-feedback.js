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
 if(g.mode==="guard"||g.mode==="barrier")return(t,{tone,noise})=>{
  noise(t,.08,2600,.12);tone(t,.21,765,731,.22);tone(t+.018,.13,1250,1043,.12);
 };
 const heavy=g.strength==="heavy",medium=g.strength==="medium",c=g.hit?.attack?.color;
 return(t,{tone,noise})=>{
  noise(t,heavy?.22:medium?.145:.10,c==="yellow"?3100:c==="red"?960:1550,heavy?.30:medium?.28:.25);
  tone(t,heavy?.28:medium?.18:.14,heavy?166:medium?190:235,heavy?45:medium?72:105,heavy?.28:medium?.25:.22,"triangle");
  noise(t+.018,heavy?.17:.085,heavy?660:2700,heavy?.20:.13);
  if(heavy)tone(t+.052,.20,245,78,.09,"triangle");
 };
}
function recoilFrames(g,from,to,size){
 const dx=Number(to?.x)-Number(from?.x),dy=Number(to?.y)-Number(from?.y),len=Math.hypot(dx,dy);
 const ux=len?dx/len:1,uy=len?dy/len:0;
 const heavy=g.strength==="heavy",medium=g.strength==="medium";
 const bound=Math.max(4,Math.min(20,number(size)*.20||13));
 const mag=g.mode==="hit"?Math.min(bound,heavy?19:medium?13:8):Math.min(bound,2.5);
 const tilt=g.mode==="hit"?(heavy?16:medium?11:7)*(Math.abs(ux)>.12?Math.sign(ux):.65):2*Math.sign(ux||1);
 const pos=(factor,y=0)=>((ux*mag*factor).toFixed(2))+"px "+((uy*mag*factor+y).toFixed(2))+"px";
 const rest={translate:"0px 0px",rotate:"0deg",opacity:1};
 if(g.mode!=="hit")return {frames:[{...rest,offset:0},{translate:pos(.85),rotate:tilt+"deg",opacity:.97,offset:.23},{...rest,offset:1}],duration:165};
 // Hold the pushed-back silhouette briefly as visual hit-stop. The battle timer
 // is deliberately untouched, including on the guest side of an online match.
 return {frames:[{...rest,offset:0},{translate:pos(1,-1),rotate:tilt+"deg",opacity:.94,offset:.13},{translate:pos(1,-1),rotate:tilt+"deg",opacity:.94,offset:.37},{translate:pos(.48,.5),rotate:(tilt*.42)+"deg",opacity:1,offset:.68},{...rest,offset:1}],duration:heavy?410:medium?330:255};
}
function reactUnit(unit,g,{from,to,reduced=false,down=false}={}){
 if(!unit||!g||g.mode==="dodge")return;
 unit.hitReaction?.cancel?.();unit.hitReaction=null;
 const node=unit.node;
 if(!node)return;
 const art=node.hasAttribute?.("data-final-rush-battered")&&unit.rushWorn?unit.rushWorn:node.querySelector?.(".authored-battle-sprite:not([hidden])")||unit.sprite;
 // A newly fallen character retains its authoritative down pose and footprint;
 // only a quick opacity cue is used. Also no spatial motion in reduced mode.
 if(art?.animate&&!reduced&&(!down||g.mode==="hit")){
  if(down)unit.hitReaction=art.animate([{opacity:.82},{opacity:1}],{duration:145});
  else{const spec=recoilFrames(g,from,to,art.getBoundingClientRect?.().height||node.clientHeight||0);unit.hitReaction=art.animate(spec.frames,{duration:spec.duration,easing:"linear"});}
 }
}
return {groupHits,confirmedHits,selectCue,cueFor,recoilFrames,reactUnit};
});
