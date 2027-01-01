/* Campaign consumables. No combat or story state is mutated by these helpers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouInventory=api;})(globalThis,()=>{
'use strict';
const CAPACITY=3,INITIAL_CREDITS=30,BATTLE_CREDITS=10,CURRENCY='補給クレジット',MAX_CREDITS=999999;
const CATALOG=Object.freeze({medicalKit:Object.freeze({id:'medicalKit',name:'回復キット',price:10,bonus:2,battleDuration:20,fieldDuration:20}),stunGrenade:Object.freeze({id:'stunGrenade',name:'スタングレネード',price:20})});
const ITEM_BY_COMMAND=Object.freeze({healItem:'medicalKit',stunItem:'stunGrenade'});
function commandItem(id){return Object.hasOwn(ITEM_BY_COMMAND,id)?ITEM_BY_COMMAND[id]:null;}
const HERO_SIDES=Object.freeze(['player','ally','ally2','ally3']);
const HUMANS=Object.freeze(['レイン','ロザ','タチバナ']);
const isHuman=name=>HUMANS.includes(name);
const fail=(data,reason)=>({ok:false,data,reason});
function empty(){return {version:1,credits:INITIAL_CREDITS,items:[],rewarded:[]};}
function normalize(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return empty();
 return {version:1,credits:Number.isSafeInteger(raw.credits)&&raw.credits>=0?Math.min(MAX_CREDITS,raw.credits):INITIAL_CREDITS,
 items:Array.isArray(raw.items)?raw.items.filter(id=>Object.hasOwn(CATALOG,id)).slice(0,CAPACITY):[],
 rewarded:Array.isArray(raw.rewarded)?[...new Set(raw.rewarded.filter(v=>typeof v==='string'&&v.startsWith('battle:')&&v.length<=200))].slice(0,1500):[]};
}
const count=(raw,id)=>normalize(raw).items.filter(x=>x===id).length;
function buy(raw,id){
 const data=normalize(raw),item=CATALOG[id];if(!Object.hasOwn(CATALOG,id))return fail(data,'取り扱いのないアイテムです。');
 if(data.items.length>=CAPACITY)return fail(data,'アイテムは3個までしか持てません。');
 if(data.credits<item.price)return fail(data,'補給クレジットが足りません。');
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
function reward(raw,stamp){
 const data=normalize(raw);
 if(typeof stamp!=='string'||!stamp.startsWith('battle:')||stamp.length>200||data.rewarded.includes(stamp)||data.rewarded.length>=1500)return fail(data,'受取済み');
 data.rewarded.push(stamp);const earned=Math.min(BATTLE_CREDITS,MAX_CREDITS-data.credits);data.credits+=earned;return {ok:true,data,earned};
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
function shop(chapter,scene){return chapter===1&&scene==='ラボ・歩行試験'||chapter===8&&scene==='中庭'?'ラボ・補給端末':chapter===3&&scene==='居住区'?'居住区・補給売店':null;}
return Object.freeze({CAPACITY,INITIAL_CREDITS,BATTLE_CREDITS,CURRENCY,CATALOG,ITEM_BY_COMMAND,commandItem,HERO_SIDES,HUMANS,isHuman,empty,normalize,count,buy,consume,use,reward,reserved,available,shop,stunActions,isBoosted,waitRecovery,recoveryForTurn,fieldRecovery});
});
