// Chapter-derived capability policy. No persisted skill state is changed by this rule.
(function(root){
 // Nested battles set revisit for save isolation; campaignFieldBattle carries the real chapter context.
 const storyline=bridge=>!bridge.revisit||bridge.campaignFieldBattle===true&&(bridge.tutorial===true||!!bridge.fieldEncounter);
 const azureChapter=bridge=>bridge?.c===2&&!bridge.freeVersus&&!bridge.networkVersus&&!bridge.practice&&storyline(bridge)&&!bridge.userMap;
 const valid=(name,v)=>name==='災厄の懐刀'?'burn':name==='メイジ'&&['early','middle','late','burn'].includes(v)||name==='アルゲノン'&&['normal','final'].includes(v)?v:null;
 const variant=(bridge,name,side)=>bridge?.freeVersus&&side?valid(name,bridge.versusVariants?.[side]):null;
 const limited=(bridge,name,side)=>name==='メイジ'&&(azureChapter(bridge)||variant(bridge,name,side)==='early');
 // Story's fully-sacrificed Mage has 20x output; final Algenon at that power is 46x incoming. Compress for normal versus HP/pace, preserving the hierarchy.
 const strength=(name,v,canonical=false)=>{if(name==='災厄の懐刀')return Math.sqrt(20);const raw=valid(name,v)==='burn'?20:valid(name,v)==='final'?46:1;return canonical?raw:Math.sqrt(raw);};
 const fieldAllows=(name,v,id)=>valid(name,v)!=='early'||['jump','punch','low','kick'].includes(id);
 const fieldAllowsVariant=(name,v,id)=>fieldAllows(name,v,id)&&!(valid(name,v)==='middle'&&id==='beam');
 const fieldName=(name,v,id)=>(name==='メイジ'||name==='災厄の懐刀')&&['late','burn'].includes(valid(name,v))&&id==='beam'?'灼紅閃':null;
 const basic=new Set(['quick','heavy','move','climb','guard','dodge','wait']);
 const defensiveInterrupts=new Set(['move','guard','dodge']);
 root.GedouMageProgression=Object.freeze({
  variant,validVariant:valid,strength,fieldAllows:fieldAllowsVariant,fieldName,
  azureLimited:limited,
  fieldMeleeOnly:(bridge,name,preview=false)=>!preview&&limited(bridge,name),
  allowsBattleCommand:(bridge,name,id,side)=>!limited(bridge,name,side)||basic.has(id),
  allowsInterrupt:(bridge,name,kind,side)=>!limited(bridge,name,side)||defensiveInterrupts.has(kind)
 });
})(globalThis);
