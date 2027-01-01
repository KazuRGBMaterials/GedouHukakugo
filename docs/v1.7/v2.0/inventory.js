/* Campaign consumables. No combat or story state is mutated by these helpers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouInventory=api;})(globalThis,()=>{
'use strict';
const CAPACITY=3,INITIAL_CREDITS=30,CURRENCY='所持金',MAX_CREDITS=999999;
const CATALOG=Object.freeze({medicalKit:Object.freeze({id:'medicalKit',name:'回復キット',price:10,bonus:2,battleDuration:20,fieldDuration:20}),stunGrenade:Object.freeze({id:'stunGrenade',name:'スタングレネード',price:20}),grenade:Object.freeze({id:'grenade',name:'グレネード',price:25,delay:2,center:30,middle:20,outer:10}),splashBomb:Object.freeze({id:'splashBomb',name:'スプラッシュボム',price:25,damage:5,normalPush:3,heavyPush:1})});
const ITEM_BY_COMMAND=Object.freeze({healItem:'medicalKit',stunItem:'stunGrenade',grenadeItem:'grenade',splashItem:'splashBomb'});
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
 rewarded:Array.isArray(raw.rewarded)?[...new Set(raw.rewarded.filter(v=>typeof v==='string'&&/^(battle|field):/.test(v)&&v.length<=220))].slice(0,1500):[]};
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
const formatMoney=amount=>'$'+Math.max(0,Number(amount)||0);
function reward(raw,stamp,exp){
 const data=normalize(raw);
 if(!Number.isSafeInteger(exp)||exp<=0||exp>1000)return fail(data,'経験値がありません。');
 if(typeof stamp!=='string'||!/^(battle|field):/.test(stamp)||stamp.length>220||data.rewarded.includes(stamp)||data.rewarded.length>=1500)return fail(data,'受取済み');
 data.rewarded.push(stamp);const earned=Math.min(exp,MAX_CREDITS-data.credits);data.credits+=earned;return {ok:true,data,earned};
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
return Object.freeze({CAPACITY,INITIAL_CREDITS,CURRENCY,formatMoney,CATALOG,ITEM_BY_COMMAND,commandItem,HERO_SIDES,HUMANS,isHuman,empty,normalize,count,buy,consume,use,reward,reserved,available,shop,stunActions,cellDistance,validCell,grenadeCells,grenadeDamage,splashCells,splashHits,splashDistance,splashPath,isBoosted,waitRecovery,recoveryForTurn,fieldRecovery});
});
