// Chapter-derived capability policy. No persisted skill state is changed by this rule.
(function(root){
 const azureChapter=bridge=>bridge?.c===2&&!bridge.freeVersus&&!bridge.networkVersus&&!bridge.practice&&!bridge.revisit&&!bridge.userMap;
 const limited=(bridge,name)=>name==='メイジ'&&azureChapter(bridge);
 const basic=new Set(['quick','heavy','move','climb','guard','dodge','wait']);
 const defensiveInterrupts=new Set(['move','guard','dodge']);
 root.GedouMageProgression=Object.freeze({
  azureLimited:limited,
  fieldMeleeOnly:(bridge,name,preview=false)=>!preview&&limited(bridge,name),
  allowsBattleCommand:(bridge,name,id)=>!limited(bridge,name)||basic.has(id),
  allowsInterrupt:(bridge,name,kind)=>!limited(bridge,name)||defensiveInterrupts.has(kind)
 });
})(globalThis);
