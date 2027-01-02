/* Campaign consumables. No combat or story state is mutated by these helpers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouInventory=api;})(globalThis,()=>{
'use strict';
const CAPACITY=3,INITIAL_CREDITS=30,CURRENCY='所持金',MAX_CREDITS=999999999,INCOME_PER_EXP=100;
const CATALOG=Object.freeze({medicalKit:Object.freeze({id:'medicalKit',name:'回復キット',price:1000,bonus:2,battleDuration:20,fieldDuration:20}),stunGrenade:Object.freeze({id:'stunGrenade',name:'スタングレネード',price:800}),grenade:Object.freeze({id:'grenade',name:'グレネード',price:600,delay:2,center:30,middle:20,outer:10}),splashBomb:Object.freeze({id:'splashBomb',name:'スプラッシュボム',price:1500,damage:5,normalPush:3,heavyPush:1})});
// Optional gear is independent from the three consumable slots.
const GEAR_SLOTS=2,GEAR_HEROES=Object.freeze(['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','アンジェ','メイ','タチバナ','テイマー','ヒルダ']);
const GEAR=Object.freeze({
 multiBarrier:Object.freeze({name:'多層バリア',price:20000,description:'バリア開放の使用回数＋1（消費STは通常通り）'}),
 gioWatch:Object.freeze({name:'ジオの腕時計',price:15000,description:'相手の予約を2件先まで見る'}),
 gritBand:Object.freeze({name:'ど根性ハチマキ',price:5000,description:'致死ダメージ1回だけHP1で耐え、消失'}),
 firewall:Object.freeze({name:'ファイアウォール',price:8000,description:'火属性攻撃によるダメージを30％軽減'}),
 rocketStart:Object.freeze({name:'ロケットスタート',price:25000,description:'開戦時、未装備のキャラより2枠早く行動開始'}),
 guardianScarf:Object.freeze({name:'まもりのマフラー',fixed:'メイジ',description:'固定装備・全ダメージ10％軽減'}),
 // Keep this last: existing saved/versus bitmask positions never change.
 peaksControl:Object.freeze({name:'WR-38 制御ユニット',dropOnly:true,description:'型番 WR-38／旧規格 WR-01 互換。姿勢制御を補助し、被ダメージを5％軽減'})
});
const GEAR_IDS=Object.freeze(Object.keys(GEAR));
function cleanGear(raw){
 const gearOwned={},equipment={},used={},scarfReceived=raw?.scarfReceived===true,scarfUnlocked=scarfReceived&&raw?.scarfUnlocked===true;
 for(const id of GEAR_IDS){if(GEAR[id].fixed)continue;const n=raw?.gearOwned?.[id];if(Number.isInteger(n)&&n>0)gearOwned[id]=Math.min(GEAR[id].dropOnly?1:GEAR_HEROES.length,n);}
 if(scarfReceived)gearOwned.guardianScarf=1;
 for(const name of GEAR_HEROES){const source=Array.isArray(raw?.equipment?.[name])?raw.equipment[name]:[],equipped=name==='メイジ'&&scarfReceived&&!scarfUnlocked?['guardianScarf']:[];for(const id of source){if(equipped.length>=GEAR_SLOTS)break;if(!GEAR_IDS.includes(id)||GEAR[id].fixed&&!(id==='guardianScarf'&&scarfUnlocked&&name==='メイジ')||equipped.includes(id)||(used[id]||0)>=(gearOwned[id]||0))continue;used[id]=(used[id]||0)+1;equipped.push(id);}if(equipped.length)equipment[name]=equipped;}
 return {gearOwned,equipment,scarfReceived,scarfUnlocked};
}
const cleanGearList=a=>[...new Set((Array.isArray(a)?a:[]).filter(x=>GEAR_IDS.includes(x)))].slice(0,GEAR_SLOTS);
const gearFor=(raw,name)=>cleanGear(raw).equipment[name]||[];
const gearUnlocked=(raw,id,name)=>id==="guardianScarf"&&name==="メイジ"&&cleanGear(raw).scarfUnlocked;
const gearFree=(raw,id)=>{if(GEAR[id]?.fixed&&!gearUnlocked(raw,id,"メイジ"))return 0;const d=cleanGear(raw);return Math.max(0,(d.gearOwned[id]||0)-Object.values(d.equipment).filter(a=>a.includes(id)).length);};
function buyGear(raw,id){const data=normalize(raw);if(!GEAR_IDS.includes(id)||GEAR[id].fixed||GEAR[id].dropOnly)return fail(data,'取り扱いのない装備品です。');const g=GEAR[id];if((data.gearOwned[id]||0)>=GEAR_HEROES.length)return fail(data,'これ以上購入できません。');if(data.credits<g.price)return fail(data,'所持金が足りません。');data.gearOwned[id]=(data.gearOwned[id]||0)+1;data.credits-=g.price;return {ok:true,data,item:g};}
const PEAKS_GEAR='peaksControl';
// The component is unique and permanent, independent of consumable capacity.
function grantPeaksGear(raw){const data=normalize(raw);if(data.gearOwned[PEAKS_GEAR])return fail(data,'受取済み');data.gearOwned[PEAKS_GEAR]=1;return {ok:true,data,item:GEAR[PEAKS_GEAR]};}
function peaksGearChoices(raw,name){
 const data=normalize(raw),old=gearFor(data,name);if(!GEAR_HEROES.includes(name)||!data.gearOwned[PEAKS_GEAR])return [];
 const worn=old.indexOf(PEAKS_GEAR);if(worn>=0)return [{id:null,slot:worn,label:GEAR[PEAKS_GEAR].name+'を外す'}];
 if(gearFree(data,PEAKS_GEAR)<1)return [];
 return Array.from({length:Math.min(GEAR_SLOTS,old.length+1)},(_,slot)=>slot).filter(slot=>!GEAR[old[slot]]?.fixed).map(slot=>({id:PEAKS_GEAR,slot,label:'装備'+(slot+1)+'：'+(old[slot]?gearLabel(old[slot])+'と交換':'空き枠に装備')}));
}
function equipPeaksGear(raw,name,slot,id){const data=normalize(raw);if(!peaksGearChoices(data,name).some(x=>x.id===id&&x.slot===slot))return fail(data,'装備条件を満たせません。');return equipGear(data,name,slot,id);}
function equipGear(raw,name,slot,id=null){
 const data=normalize(raw);if(!GEAR_HEROES.includes(name)||!Number.isInteger(slot)||slot<0||slot>=GEAR_SLOTS||id!==null&&!GEAR_IDS.includes(id))return fail(data,'装備指定が不正です。');
 const old=gearFor(data,name);if(GEAR[old[slot]]?.fixed&&!gearUnlocked(data,old[slot],name)||GEAR[id]?.fixed&&!gearUnlocked(data,id,name))return fail(data,'固定装備は付け外しできません。');if(slot>old.length)return fail(data,'先に1枠目を装備してください。');
 if(id===old[slot]||id===null&&slot===old.length)return {ok:true,data};
 if(id!==null&&(old.includes(id)||gearFree(data,id)<1))return fail(data,'空いている同種装備はありません。');
 if(id===null)old.splice(slot,1);else old[slot]=id;
 if(old.length)data.equipment[name]=old;else delete data.equipment[name];return {ok:true,data};
}
function consumeGear(raw,name,id){const data=normalize(raw),old=gearFor(data,name);if(GEAR[id]?.fixed||GEAR[id]?.dropOnly||!old.includes(id)||!(data.gearOwned[id]>0))return fail(data,'装備がありません。');old.splice(old.indexOf(id),1);if(old.length)data.equipment[name]=old;else delete data.equipment[name];if(--data.gearOwned[id]===0)delete data.gearOwned[id];return {ok:true,data,item:GEAR[id]};}
const scarfMemoryLost=p=>p?.lost?.includes("レイン")===true||p?.burnedChoices?.includes("rain")===true||p?.burnedChoices?.includes("ep02")===true;
function withScarf(raw,received,unlocked=false){
 const old=normalize(raw);if(!received)return normalize({...old,scarfReceived:false,scarfUnlocked:false});
 // First receipt or first migration to a post-burn legacy save: it is still
 // worn, but afterwards the player may freely remove it. Already unlocked
 // saves preserve the exact worn/unworn choice instead of re-equipping.
 if(unlocked&&!old.scarfReceived){old.equipment={...old.equipment,メイジ:["guardianScarf",...gearFor(old,"メイジ")].slice(0,GEAR_SLOTS)};}
 return normalize({...old,scarfReceived:true,scarfUnlocked:unlocked===true});
}
const versusGear=(name,variant,mode,list)=>{const clean=cleanGearList(list),scarf=name==='メイジ'&&(mode==='save'?clean.includes('guardianScarf'):variant!=='early');return [...(scarf?['guardianScarf']:[]),...(mode==='save'?clean.filter(id=>!GEAR[id].fixed):[])].slice(0,GEAR_SLOTS);};
const gearLabel=(id,burned=[])=>id==="guardianScarf"&&(burned.includes("ep02")||burned.includes("rain"))?"バリア装置":GEAR[id]?.name||"";
const hasGear=(list,id)=>cleanGearList(list).includes(id);
const gearMask=list=>cleanGearList(list).reduce((n,id)=>n|(1<<GEAR_IDS.indexOf(id)),0);
const maskGear=mask=>Number.isInteger(mask)&&mask>=0&&mask<2**GEAR_IDS.length&&GEAR_IDS.filter((_,i)=>mask&(1<<i)).length<=GEAR_SLOTS?GEAR_IDS.filter((_,i)=>mask&(1<<i)):[];
const barrierLimit=(list,sealed=false)=>sealed?0:hasGear(list,'multiBarrier')?2:1;
const rocketOpening=gearBySide=>{const entries=Object.entries(gearBySide||{}),active=entries.some(([,g])=>hasGear(g,'rocketStart'));return Object.fromEntries(entries.map(([side,g])=>[side,active&&!hasGear(g,'rocketStart')?3:1]));};
const rocketReadyAt=actor=>actor?.rocketReadyAt===3?3:1;
const openingStart=(actor,tick,previousEnd=tick)=>Math.max(tick+1,previousEnd+1,rocketReadyAt(actor));
const reservationLimit=list=>hasGear(list,'gioWatch')?2:1;
function visibleReservations(actions,tick,list){return (actions||[]).filter(a=>a&&a.status!=='stopped'&&a.end>tick).sort((a,b)=>a.start-b.start||a.impact-b.impact||a.id-b.id).slice(0,reservationLimit(list));}
const fireNames=new Set(['灼紅砲','灼紅閃','狐火','紅蓮掌','九煉宝燈','大規模火炎','残り火','地面の残り火','狐火掌','炎爪']);
const isFire=attack=>attack?.element==='fire'||fireNames.has(attack?.name);
const reduceDamage=(damage,attack,list)=>damage>0?Math.max(1,Math.round(damage*(hasGear(list,'guardianScarf')?.9:1)*(hasGear(list,'firewall')&&isFire(attack)?.7:1)*(hasGear(list,PEAKS_GEAR)?.95:1))):damage;
function survival(actor,damage,{consume}={}){if(!(damage>0)||!actor?.hp||damage<actor.hp||!hasGear(actor.gear,'gritBand'))return {damage,used:false};if(consume&&consume()!==true)return {damage,used:false};actor.gear=cleanGearList(actor.gear).filter(id=>id!=='gritBand');return {damage:Math.max(0,actor.hp-1),used:true};}
// Presets are intentions, not item storage: a spent headband remains a
// recorded request until the player edits the preset, but cannot be recreated.
const SET_LABELS=Object.freeze(['対ボス用','探索用','対戦用']);
const SET_COUNT=SET_LABELS.length;
const setIndex=n=>Number.isInteger(n)&&n>=0&&n<SET_COUNT;
const setText=(v,max)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max):'';
function setMembers(names){return [...new Set((Array.isArray(names)?names:[]).filter(n=>GEAR_HEROES.includes(n)))];}
function cleanSet(raw,index){
 const label=setText(raw?.label,40)||SET_LABELS[index],playerName=setText(raw?.playerName,40);
 if(!raw||raw.registered!==true)return {label,playerName,registered:false,equipment:{}};
 const source=raw.equipment;
 if(!source||typeof source!=='object'||Array.isArray(source))return {label,playerName,registered:false,equipment:{}};
 const names=Object.keys(source),equipment={};if(!names.length||names.length>GEAR_HEROES.length||names.some(n=>!GEAR_HEROES.includes(n)))return {label,playerName,registered:false,equipment:{}};
 for(const name of names){const a=source[name];if(!Array.isArray(a)||a.length>GEAR_SLOTS||new Set(a).size!==a.length||a.some(id=>!GEAR_IDS.includes(id)||GEAR[id].fixed&&GEAR[id].fixed!==name))return {label,playerName,registered:false,equipment:{}};equipment[name]=a.slice();}
 return {label,playerName,registered:true,equipment};
}
function cleanSets(raw){return SET_LABELS.map((_,i)=>cleanSet(Array.isArray(raw)?raw[i]:null,i));}
function registerSet(raw,index,members,meta={},overwrite=false){
 const data=normalize(raw);if(!setIndex(index))return fail(data,'装備セットが不正です。');
 const names=setMembers(members);if(!names.length)return fail(data,'登録する仲間がいません。');
 const old=data.gearSets[index];if(old.registered&&!overwrite)return fail(data,'上書きの確認が必要です。');
 data.gearSets[index]=cleanSet({label:meta.label??old.label,playerName:meta.playerName??old.playerName,registered:true,equipment:Object.fromEntries(names.map(n=>[n,gearFor(data,n)]))},index);
 return {ok:true,data,set:data.gearSets[index]};
}
function editSet(raw,index,meta={}){
 const data=normalize(raw);if(!setIndex(index))return fail(data,'装備セットが不正です。');
 const old=data.gearSets[index];data.gearSets[index]=cleanSet({...old,label:meta.label??old.label,playerName:meta.playerName??old.playerName},index);
 return {ok:true,data,set:data.gearSets[index]};
}
function deleteSet(raw,index,confirmed=false){
 const data=normalize(raw);if(!setIndex(index)||!confirmed)return fail(data,'削除の確認が必要です。');
 data.gearSets[index]=cleanSet(null,index);return {ok:true,data};
}
function previewSet(raw,index,members){
 const data=normalize(raw);if(!setIndex(index)||!data.gearSets[index].registered)return fail(data,'装備セットが登録されていません。');
 const target=data.gearSets[index],present=new Set(setMembers(members)),names=Object.keys(target.equipment);
 const absent=names.filter(name=>!present.has(name));if(absent.length)return fail(data,'同行していない仲間が含まれています。別の装備セットを選ぶか、現在の仲間で登録し直してください。');
 // Remove only this set's own characters from the proposed active loadout.
 // Equipment belonging to characters outside the preset remains allocated.
 const proposed=Object.fromEntries(Object.entries(data.equipment).filter(([name])=>!names.includes(name)).map(([name,a])=>[name,a.slice()]));
 for(const name of names){
  let list=target.equipment[name].slice();
  if(name==='メイジ'&&data.scarfReceived&&!data.scarfUnlocked&&!list.includes('guardianScarf')){
   if(list.length>=GEAR_SLOTS)return fail(data,'まもりのマフラーは固定装備です。装備セットに空き枠がありません。');
   list=['guardianScarf',...list];
  }
  if(name==='メイジ'&&data.scarfReceived&&!data.scarfUnlocked&&list.includes('guardianScarf'))list=['guardianScarf',...list.filter(id=>id!=='guardianScarf')];
  if(list.length)proposed[name]=list;
 }
 const used={};for(const list of Object.values(proposed))for(const id of list)used[id]=(used[id]||0)+1;
 for(const id of GEAR_IDS)if((used[id]||0)>(data.gearOwned[id]||0)){
  const label=gearLabel(id,data.scarfUnlocked?['rain']:[]);
  return fail(data,label+'が不足しています（必要 '+used[id]+'／所持 '+(data.gearOwned[id]||0)+'）。現在の装備は変更されません。');
 }
 // Guard against a future normalizer silently changing an invalid assignment.
 const candidate=normalize({...data,equipment:proposed});
 for(const name of GEAR_HEROES)if(JSON.stringify(candidate.equipment[name]||[])!==JSON.stringify(proposed[name]||[]))return fail(data,'固定装備または装備条件を満たせません。現在の装備は変更されません。');
 return {ok:true,data:candidate,set:target};
}
function applySet(raw,index,members){return previewSet(raw,index,members);}
const ITEM_BY_COMMAND=Object.freeze({healItem:'medicalKit',stunItem:'stunGrenade',grenadeItem:'grenade',splashItem:'splashBomb'});
function commandItem(id){return Object.hasOwn(ITEM_BY_COMMAND,id)?ITEM_BY_COMMAND[id]:null;}
const HERO_SIDES=Object.freeze(['player','ally','ally2','ally3']);
const HUMANS=Object.freeze(['レイン','ロザ','タチバナ']);
const isHuman=name=>HUMANS.includes(name);
const fail=(data,reason)=>({ok:false,data,reason});
function empty(){return {version:1,credits:INITIAL_CREDITS,items:[],rewarded:[],gearOwned:{},equipment:{},scarfReceived:false,scarfUnlocked:false,gearSets:cleanSets(null)};}
function normalize(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return empty();
 return {version:1,credits:Number.isSafeInteger(raw.credits)&&raw.credits>=0?Math.min(MAX_CREDITS,raw.credits):INITIAL_CREDITS,
 items:Array.isArray(raw.items)?raw.items.filter(id=>Object.hasOwn(CATALOG,id)).slice(0,CAPACITY):[],
 rewarded:Array.isArray(raw.rewarded)?[...new Set(raw.rewarded.filter(v=>typeof v==='string'&&/^(battle|field):/.test(v)&&v.length<=220))].slice(0,1500):[],...cleanGear(raw),gearSets:cleanSets(raw.gearSets)};
}
const count=(raw,id)=>normalize(raw).items.filter(x=>x===id).length;
function buy(raw,id){
 const data=normalize(raw),item=CATALOG[id];if(!Object.hasOwn(CATALOG,id))return fail(data,'取り扱いのないアイテムです。');
 if(data.items.length>=CAPACITY)return fail(data,'アイテムは3個までしか持てません。');
 if(data.credits<item.price)return fail(data,'所持金が足りません。');
 data.items.push(id);data.credits-=item.price;return {ok:true,data,item,reason:''};
}
function consume(raw,id,amount=1){
 const data=normalize(raw);
 if(!Object.hasOwn(CATALOG,id)||!Number.isInteger(amount)||amount<1||amount>CAPACITY||count(data,id)<amount)return fail(data,'アイテムの残数が足りません。');
 for(let i=0;i<amount;i++)data.items.splice(data.items.indexOf(id),1);
 return {ok:true,data,item:CATALOG[id],reason:''};
}
function use(raw,id,{alive=true,active=false,name}={}){
 const data=normalize(raw);
 if(id==='medicalKit'&&!isHuman(name))return fail(data,'回復キットは人間のみ使用できます。');
 if(!alive)return fail(data,'戦闘不能には使えません。');
 if(id==='medicalKit'&&active)return fail(data,'回復促進は既に有効です。');
 return consume(data,id);
}
const isBoosted=(through,at,from=-Infinity)=>Number.isFinite(through)&&through>=at&&from<=at;
const recoveryForTurn=(name,through,from,tick,safeWait)=>{
 const boosted=isHuman(name)&&isBoosted(through,tick,from);
 return safeWait?(name==='メイジ'||boosted?4:2):boosted?1:0;
};
const waitRecovery=(name,through,tick,from=-Infinity)=>recoveryForTurn(name,through,from,tick,true);
const fieldRecovery=(name,boosted)=>name==='メイジ'||isHuman(name)&&boosted?2:1;
const formatMoney=amount=>'$'+Math.max(0,Number(amount)||0).toLocaleString('en-US',{maximumFractionDigits:0});
function reward(raw,stamp,exp){
 const data=normalize(raw);
 if(!Number.isSafeInteger(exp)||exp<=0||exp>1000)return fail(data,'経験値がありません。');
 if(typeof stamp!=='string'||!/^(battle|field):/.test(stamp)||stamp.length>220||data.rewarded.includes(stamp)||data.rewarded.length>=1500)return fail(data,'受取済み');
 data.rewarded.push(stamp);const earned=Math.min(exp*INCOME_PER_EXP,MAX_CREDITS-data.credits);data.credits+=earned;return {ok:true,data,earned};
}
function reserved(battle,id='medicalKit'){
 return HERO_SIDES.reduce((n,s)=>n+(battle?.[s]?.actions||[]).filter(a=>commandItem(a.commandId)===id&&a.status==='pending'&&(a.impact??Infinity)>battle.tick).length,0);
}
function available(battle,id='medicalKit'){return Math.max(0,count(battle?.inventory,id)-reserved(battle,id));}
// Cancel only pending actions occupying this exact slot. Future unstarted
// reservations and already-resolved impacts/status effects remain intact.
function stunActions(actions,sides,tick){
 const stopped=[];
 for(const side of sides){
  const a=actions[side];if(!a||a.status!=='pending'||a.start>tick||a.end<tick)continue;
  a.status='stopped';a.end=tick;actions[side]=null;stopped.push([side,a]);
 }
 return stopped;
}
const cellDistance=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
function validCell(p,grid){return !!p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.y>=0&&p.x<(grid?.columns??0)&&p.y<(grid?.rows??0);}
function footprint(p){if(!p)return [];const n=Math.max(1,Math.floor(p.span||1));return Array.from({length:n*n},(_,i)=>({x:p.x+i%n,y:p.y+Math.floor(i/n)}));}
function grenadeCells(origin,grid){
 if(!validCell(origin,grid))return [];
 const cells=[];for(let y=origin.y-2;y<=origin.y+2;y++)for(let x=origin.x-2;x<=origin.x+2;x++){const p={x,y},r=cellDistance(origin,p);if(validCell(p,grid))cells.push({...p,damage:[CATALOG.grenade.center,CATALOG.grenade.middle,CATALOG.grenade.outer][r]});}return cells;
}
function grenadeDamage(origin,target){const d=Math.min(Infinity,...footprint(target).map(p=>cellDistance(origin,p)));return d<=2?[CATALOG.grenade.center,CATALOG.grenade.middle,CATALOG.grenade.outer][d]:0;}
function splashCells(origin,grid){const own=footprint(origin),keys=new Set(own.map(p=>p.x+','+p.y)),seen=new Map();for(const p of own)for(let y=p.y-1;y<=p.y+1;y++)for(let x=p.x-1;x<=p.x+1;x++){const q={x,y},key=x+','+y;if(validCell(q,grid)&&!keys.has(key))seen.set(key,q);}return [...seen.values()];}
function splashHits(origin,target){return footprint(origin).some(a=>footprint(target).some(b=>cellDistance(a,b)<=1));}
function splashDistance(name,target){
 if(!target||target.fixed||target.immovable||target.anchored||(target.span||1)>=3||/巨大魔法機械|ＣＡＧＥ|CAGE|アルゲノン|固定砲台/.test(String(name)))return 0;
 if((target.span||1)>=2||/ケンタウロス型|大型機体|重量級/.test(String(name)))return CATALOG.splashBomb.heavyPush;
 return CATALOG.splashBomb.normalPush;
}
function splashPath(origin,target,steps,canMove){
 if(!origin||!target||!steps)return [];
 const center=p=>({x:p.x+((p.span||1)-1)/2,y:p.y+((p.span||1)-1)/2}),a=center(origin),b=center(target);
 const dx=Math.sign(b.x-a.x),dy=Math.sign(b.y-a.y);if(!dx&&!dy)return [];
 let from={...target};const path=[];
 for(let i=0;i<steps;i++){const to={...from,x:from.x+dx,y:from.y+dy};if(!canMove(from,to,dx,dy))break;path.push(to);from=to;}
 return path;
}
function shop(chapter,scene){return chapter===1&&scene==='ラボ・歩行試験'||chapter===8&&scene==='中庭'?'ラボ・補給端末':chapter===3&&scene==='居住区'?'居住区・補給売店':null;}
return Object.freeze({GEAR,GEAR_IDS,GEAR_HEROES,GEAR_SLOTS,cleanGearList,gearFor,gearFree,buyGear,grantPeaksGear,peaksGearChoices,equipPeaksGear,PEAKS_GEAR,equipGear,consumeGear,withScarf,scarfMemoryLost,gearUnlocked,versusGear,gearLabel,hasGear,barrierLimit,rocketOpening,rocketReadyAt,openingStart,reservationLimit,visibleReservations,isFire,reduceDamage,survival,gearMask,maskGear,SET_COUNT,SET_LABELS,cleanSets,registerSet,editSet,deleteSet,previewSet,applySet,CAPACITY,INITIAL_CREDITS,CURRENCY,INCOME_PER_EXP,formatMoney,CATALOG,ITEM_BY_COMMAND,commandItem,HERO_SIDES,HUMANS,isHuman,empty,normalize,count,buy,consume,use,reward,reserved,available,shop,stunActions,cellDistance,validCell,grenadeCells,grenadeDamage,splashCells,splashHits,splashDistance,splashPath,isBoosted,waitRecovery,recoveryForTurn,fieldRecovery});
});
