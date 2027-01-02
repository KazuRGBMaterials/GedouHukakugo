/* Canonical story switches and variables. The existing progress fields are the
 * source of truth; only newly defined custom flags use the versioned ledger. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouStoryFlags=api;})(globalThis,()=>{
 const VERSION=1,MAX_CUSTOM=256,MAX_STRING=300,MAX_NUMBER=1000000000;
 const clone=x=>JSON.parse(JSON.stringify(x)),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&(Object.getPrototypeOf(o)===Object.prototype||Object.getPrototypeOf(o)===null);
 const names=['レイン','ロザ','那由多','パッツェ','タチバナ','ジェシカ','アンジェ','メイ','コロ','ヘルオル','ナナシ','アルゲノン','四谷吏理'];
 const burnNames={rain:['レイン'],roza:['ロザ'],nayuta:['那由多'],tachibana:['タチバナ'],jessica:['ジェシカ'],patze:['パッツェ'],riri:['四谷吏理'],'ange-mei-koro':['アンジェ','メイ','コロ'],hellor:['ヘルオル'],nanashi:['ナナシ'],algenon:['アルゲノン']};
 const burnLabels={ear:'聴覚',vision:'色覚',balance:'平衡感覚'};
 const episodes=Array.from({length:11},(_,i)=>i+1),episodeId=n=>'ep'+String(n).padStart(2,'0');
 const burnIds=[...Object.keys(burnNames),...Object.keys(burnLabels),...episodes.map(episodeId)];
 const customKey=k=>typeof k==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(k)&&!['constructor','prototype','__proto__'].includes(k);
 const typeValid=(t,v)=>t==='switch'?typeof v==='boolean':t==='number'?typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=MAX_NUMBER:t==='string'?typeof v==='string'&&v.length<=MAX_STRING:false;
 const labelValid=v=>typeof v==='string'&&v.trim().length>0&&v.length<=100;
 const bountyFlags=Object.freeze(Object.fromEntries([['wanted_bounty_wagahai','ワガハイ'],['wanted_bounty_iron_fang','鉄牙のガルド'],['wanted_bounty_ash_hand','灰掌のヴァルク'],['wanted_bounty_cobalt_eye','蒼眼のリゼル'],['wanted_bounty_rust_king','錆王のバルグ'],['wanted_bounty_paulo','パウロ'],['wanted_bounty_old_swordsman','初老の剣士']].map(([key,name])=>[key,Object.freeze({label:'賞金首撃破：'+name,type:'switch',defaultValue:false,value:false})])));
 const escapeFlags=Object.freeze({escape_guide_hired:Object.freeze({label:'逃し屋・契約中',type:'switch',defaultValue:false,value:false}),escape_guide_separations:Object.freeze({label:'逃し屋・はぐれた回数',type:'number',defaultValue:0,value:0})});
 const canonicalFlags=Object.freeze({...bountyFlags,...escapeFlags});
 let model=null,derived=[];
 function configureDerived(defs){derived=(Array.isArray(defs)?defs:[]).filter(d=>typeof d?.id==='string'&&typeof d?.label==='string'&&typeof d?.read==='function');}
 function configure(data,routes={}){if(!Array.isArray(data))return false;model={chapters:data,routes};return true;}
 function normalize(raw){
  if(raw===undefined)return {version:VERSION,entries:{}};
  if(!plain(raw)||raw.version!==VERSION||!plain(raw.entries)||Object.keys(raw.entries).length>MAX_CUSTOM)return null;
  const entries={};
  for(const [key,d] of Object.entries(raw.entries)){
   if(!customKey(key)||!plain(d)||!labelValid(d.label)||!typeValid(d.type,d.defaultValue)||!typeValid(d.type,d.value))return null;
   if(own(bountyFlags,key)&&(d.type!=='switch'||d.defaultValue!==false))return null;
   if(own(escapeFlags,key)&&(d.type!==escapeFlags[key].type||d.defaultValue!==escapeFlags[key].defaultValue||key==='escape_guide_separations'&&(!Number.isInteger(d.value)||d.value<0||d.value>5)))return null;
   entries[key]={label:own(canonicalFlags,key)?canonicalFlags[key].label:d.label,type:d.type,defaultValue:d.defaultValue,value:d.value};
  }return {version:VERSION,entries};
 }
 const schema=Object.freeze([
  {id:'c',label:'現在の章',type:'number',defaultValue:1,category:'進行',editable:false},
  {id:'i',label:'現在のイベント番号（0始まり）',type:'number',defaultValue:0,category:'進行',editable:false},
  {id:'point',label:'フィールド到達チェックポイント',type:'number',defaultValue:0,category:'進行',editable:true,min:0,max:9999,integer:true},
  {id:'complete',label:'ルートクリア',type:'switch',defaultValue:false,category:'進行',editable:false},
  {id:'slot',label:'セーブ系統ID',type:'string',defaultValue:'',category:'進行',editable:false},
  {id:'timelineRev',label:'シナリオ改訂番号',type:'number',defaultValue:0,category:'進行',editable:false},
  {id:'toriiIntroduced',label:'鳥居の正式セーブ説明済み',type:'switch',defaultValue:false,category:'イベント',editable:true},
  {id:'giftConsumed',label:'ロザの餞別を使用済み',type:'switch',defaultValue:false,category:'イベント',editable:true},
  {id:'finalBitePresented',label:'決戦特殊演出を表示済み',type:'switch',defaultValue:false,category:'イベント',editable:true},
  {id:'finalBurnRainLosses',label:'最終決戦・レイン喪失前の敗北回数',type:'number',defaultValue:0,category:'イベント',editable:true,min:0,max:2,integer:true}
 ].map(Object.freeze));
 function choiceDefs(p){
  const out=new Map();
  for(const ch of model?.chapters||[]){if(!ch||!Array.isArray(ch.events))continue;
   ch.events.forEach((row,i)=>{if(typeof row!=='string'||!row.startsWith('?'))return;
    const parts=row.slice(1).split('｜'),options=parts.filter((_,k)=>k%2===1);
    const key=ch.id+'-'+i;out.set(key,{label:(ch.title||ch.id+'章')+' '+(i+1)+'：'+parts[0],options});
   });
  }
  for(const key of Object.keys(p.choice||{}))if(!out.has(key))out.set(key,{label:'選択 '+key,options:[]});
  return out;
 }
 function desc(id,label,type,value,defaultValue,category,editable=true,extra={}){return {id,label,type,value,defaultValue,category,editable,...extra};}
 function effectiveBurns(p){
  // Old saves before burnedChoices existed represented these losses by name.
  const fallback=['rain','roza','nayuta','patze'].filter(id=>burnNames[id].some(n=>p.lost?.includes(n)));
  return new Set([...(p.burnedChoices??fallback),...(p.lost?.includes('パッツェ')?['patze']:[])]);
 }
 function describeDerived(progress){const p=progress||{};return derived.map(d=>{let value=false;try{value=!!d.read(p);}catch{}return desc('derived.'+d.id,d.label,'switch',value,false,'章・イベント条件（自動）',false);});}
 function describe(progress){
  const p=progress||{},list=schema.map(d=>({...d,value:p[d.id]??d.defaultValue}));
  const burns=effectiveBurns(p);
  for(const n of names)list.push(desc('lost.'+n,n+'を喪失','switch',!!p.lost?.includes(n),false,'記憶／人物'));
  for(const id of burnIds){const ep=/^ep\d+$/.test(id)?Number(id.slice(2)):0;list.push(desc('burnedChoices.'+id,'火に焚べる：'+(burnNames[id]?.join('・')||burnLabels[id]||'記憶 '+ep),'switch',burns.has(id),false,'焚べた記憶'));}
  for(const n of episodes)list.push(desc('lostEpisodes.'+n,'記憶エピソード '+n+' 喪失','switch',!!p.lostEpisodes?.includes(n),false,'焚べた記憶'));
  for(const [key,d] of choiceDefs(p))list.push(desc('choice.'+key,d.label,'string',p.choice?.[key]??'','', '分岐選択',true,{options:d.options}));
  for(const ch of model?.chapters||[]){if(!ch||ch.id<1)continue;list.push(desc('chapter.'+ch.id+'.reached',(ch.title||ch.id+'章')+' 到達','switch',Number(p.c)>=ch.id,false,'章の進行（自動）',false));}
  list.push(...describeDerived(p));
  const flags=normalize(p.flags);if(flags)for(const [key,d] of Object.entries({...canonicalFlags,...flags.entries}))list.push(desc('custom.'+(d.type==='switch'?'switch':'variable')+'.'+key,d.label,d.type,d.value,d.defaultValue,own(bountyFlags,key)?'賞金首':d.type==='switch'?'カスタムスイッチ':'カスタム変数',true,key==='escape_guide_separations'?{key,min:0,max:5,integer:true}:{key}));
  return list;
 }
 function setMember(a,value,on){const s=new Set(a||[]);on?s.add(value):s.delete(value);return [...s];}
 function setBurn(p,id,on){
  const burns=effectiveBurns(p);p.burnedChoices=setMember([...burns],id,on);
  if(burnNames[id])for(const n of burnNames[id])p.lost=setMember(p.lost,n,on);
  if(/^ep\d+$/.test(id))p.lostEpisodes=setMember(p.lostEpisodes,Number(id.slice(2)),on);
 }
 function apply(progress,id,value){
  if(!plain(progress)||typeof id!=='string')throw Error('進行データが不正です。');
  const d=describe(progress).find(x=>x.id===id);
  if(!d||!d.editable||!typeValid(d.type,value)||d.integer&&!Number.isInteger(value)||d.min!==undefined&&value<d.min||d.max!==undefined&&value>d.max)throw Error('このフラグまたは値は変更できません。');
  const p=clone(progress);
  if(id.startsWith('choice.')){
   if(value!==''&&d.options?.length&&!d.options.includes(value))throw Error('選択肢にない値です。');
   const key=id.slice(7);p.choice={...(p.choice||{})};if(value==='')delete p.choice[key];else p.choice[key]=value;
  }else if(id.startsWith('lost.')){
   const name=id.slice(5),burn=Object.keys(burnNames).find(k=>burnNames[k].includes(name));
   if(burn&&burnNames[burn].length===1)setBurn(p,burn,value);
   else {p.lost=setMember(p.lost,name,value);if(burn){const all=burnNames[burn].every(n=>p.lost.includes(n));p.burnedChoices=setMember([...effectiveBurns(p)],burn,all);}}
  }else if(id.startsWith('burnedChoices.'))setBurn(p,id.slice(14),value);
  else if(id.startsWith('lostEpisodes.'))setBurn(p,episodeId(Number(id.slice(13))),value);
  else if(id.startsWith('custom.')){const f=normalize(p.flags);if(!f)throw Error('フラグ台帳が不正です。');if(!f.entries[d.key]&&own(canonicalFlags,d.key))f.entries[d.key]={...canonicalFlags[d.key]};if(Object.keys(f.entries).length>MAX_CUSTOM)throw Error('台帳上限です。');f.entries[d.key].value=value;p.flags=f;}
  else p[id]=value;
  return p;
 }
 function define(progress,d){
  if(!plain(progress)||!plain(d)||!customKey(d.key)||!labelValid(d.label)||!typeValid(d.type,d.defaultValue))throw Error('定義が不正です。');
  const p=clone(progress),f=normalize(p.flags);if(!f||Object.keys(f.entries).length>=MAX_CUSTOM||own(f.entries,d.key)||own(canonicalFlags,d.key))throw Error('同名の定義、または台帳上限です。');
  f.entries[d.key]={label:d.label,type:d.type,defaultValue:d.defaultValue,value:d.defaultValue};p.flags=f;return p;
 }
 return Object.freeze({VERSION,schema,configure,configureDerived,normalize,describe,describeDerived,apply,define});
});
