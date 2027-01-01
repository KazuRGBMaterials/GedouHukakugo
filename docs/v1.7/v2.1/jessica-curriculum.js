/* Isolated Jessica curriculum: progress proof comes from resolved combat events. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouJessicaCurriculum=api;})(globalThis,()=>{
 const keys=['','jessica_training_basic','jessica_training_middle','jessica_training_advanced','jessica_graduation_exam'];
 const names=['','初級編','中級編','上級編','卒業試験'];
 const specs=Object.freeze({1:{hp:24,count:1},2:{hp:40,count:1},3:{hp:36,count:3},4:{hp:120,count:1}});
 const checklist={2:['defense','color','stamina'],3:['area','interrupt','stance']};
 const labels={defense:'★を読んで防御・回避',color:'青技で赤技を潰す',stamina:'待機してSTを回復',area:'範囲技で2体以上に命中',interrupt:'割り込みを実行',stance:'出力配分を切り替える'};
 const invitation='卒業試験ハ　直接ヤル。ラボノ　裏ニ　来イ。';
 const graduation=['コレデ　アタシガ　教エル　事ハ　モウ無イ。\nオ前ナラ　力ノ　使イ方ヲ　誤ル　コトハ　ナイハズダ。','……ヨクヤッタナ、メイジ。\n今日デ　卒業ダ。'];
 function completed(flags,tier){return flags?.entries?.[keys[tier]]?.type==='switch'&&flags.entries[keys[tier]].value===true;}
 function next(flags,stance){return !completed(flags,1)?1:!completed(flags,2)?2:stance?3:2;}
 function allowed(flags,stance,tier){return tier===1||tier===2&&completed(flags,1)||tier===3&&stance&&completed(flags,1)&&completed(flags,2)||tier===4&&stance&&[1,2,3].every(n=>completed(flags,n));}
 function proof(tier){return Object.fromEntries((checklist[tier]||[]).map(x=>[x,false]));}
 function passed(tier,p){return tier===1||tier===4||!!checklist[tier]&&checklist[tier].every(k=>p?.[k]===true);}
 function summary(tier,p){return (checklist[tier]||[]).map(k=>(p?.[k]?'✓ ':'□ ')+labels[k]).join(' ／ ');}
 function record(tier,p,{action,hits=[],clash=false,staminaGain=0,stanceChanged=false,tick}={}){
  if(!p)return;
  if(tier===2){
   if(hits.some(h=>h.to==='player'&&h.from!=='player'&&(h.guardFactor<1||h.evading)))p.defense=true;
   if(clash&&action?.spec?.color==='blue')p.color=true;
   if(staminaGain>=.25&&(!action||action.commandId==='wait'))p.stamina=true;
  }else if(tier===3){
   const resolved=!!action&&Number.isInteger(tick)&&action.impact===tick&&action.status==='resolved';
   if(resolved&&['fire','jumpSlash','magePierce'].includes(action.commandId)&&new Set(hits.filter(h=>h.from==='player'&&h.damage>0).map(h=>h.to)).size>=2)p.area=true;
   if(resolved&&action.interrupt)p.interrupt=true;
   if(stanceChanged)p.stance=true;
  }
 }
 function withCompletion(progress,flagsApi,tier,stance,result){
  if(!keys[tier]||!allowed(progress.flags,stance,tier)||result?.phase!=='finished'||result?.outcome!=='勝利'||!passed(tier,result?.trainingProof)||tier===4&&(!(result.playerHP>0)||result.enemyHP!==0))return null;
  if(completed(progress.flags,tier))return progress;
  try{const key=keys[tier];let n=progress;if(!n.flags?.entries?.[key])n=flagsApi.define(n,{key,label:'ジェシカ戦闘訓練：'+names[tier]+'修了',type:'switch',defaultValue:false});return flagsApi.apply(n,'custom.switch.'+key,true);}catch{return null;}
 }
 function message(tier,p,finished,success){
  if(tier===4)return finished?(success?graduation[0]:'マダマダダナ。モウ一度　来イ。'):'今度ハ　アタシガ　相手ダ。全力デ　来イ。';
  if(finished)return success?(tier===3?invitation:'ヨシ、'+names[tier]+'ハ合格ダ。外縁ニ戻ロウ。'):'条件ヲ　満タセナカッタナ。モウ一度ダ。';
  if(tier===2)return !p?.defense?'中級：敵ノ★ニ　防御カ回避ヲ　合ワセロ。':!p?.color?'黄ハ青、青ハ赤、赤ハ黄ニ強イ。敵ノ赤イ★ニ　青技ヲ　合ワセロ。':'STガ減ッタラ　待機シテ　回復シロ。';
  return !p?.area?'上級：灼紅砲デ　一度ニ二体以上ヲ狙エ。':!p?.interrupt?'戦闘中ニ割り込みヲ発動サセロ。STモ忘レルナ。':!p?.stance?'出力配分ヲ　変エテミロ。':'ヨシ。後ハ　状況ヲ見テ　勝チ切レ。';
 }
 return Object.freeze({keys,names,specs,invitation,graduation,completed,next,allowed,proof,passed,summary,record,withCompletion,message});
});