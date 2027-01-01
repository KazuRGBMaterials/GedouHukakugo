/* RPG advancement shared by campaign, field and imported versus builds. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouRpgGrowth=api;})(globalThis,()=>{
'use strict';
const HEROES=Object.freeze(['メイジ','ロザ','レイン','那由多','パッツェ','ジェシカ','アンジェ','メイ']);
const HP_GAIN=Object.freeze({'メイジ':5,'ロザ':4,'レイン':3,'那由多':3});
const EXP=Object.freeze([0,15,35,60,90,125,165,210,260,320]);
const MASTERY=Object.freeze([8,20,40,70]);
const TECHS=Object.freeze(['quick','heavy','fire','jumpSlash','magePierce','growthQuick','growthHeavy','bountyPalm','magicMarksman','rozaThrust']);
const UNLOCKS=Object.freeze({growthQuick:4,growthHeavy:7});
const NAMES=Object.freeze({
 'メイジ':{growthQuick:'牽制打',growthHeavy:'速撃掌'},
 'ロザ':{growthQuick:'先読み斬り',growthHeavy:'双閃'},
 'レイン':{growthQuick:'牽制射撃',growthHeavy:'速式コアショット'},
 '那由多':{growthQuick:'狐火掌',growthHeavy:'炎爪'}
});
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const hero=n=>HEROES.includes(n);
const safe=(x,max=1000000000)=>Math.max(0,Math.min(max,Math.floor(Number(x)||0)));
function empty(){return {heroes:{},awarded:{},techniques:{}};}
function normalize(raw){const d=empty();if(!raw||typeof raw!=='object')return d;for(const n of HEROES){if(raw.heroes&&has(raw.heroes,n))d.heroes[n]=safe(raw.heroes[n]);const t=raw.techniques?.[n];if(t&&typeof t==='object'){const u={};for(const id of TECHS)if(has(t,id))u[id]=safe(t[id],10000);if(Object.keys(u).length)d.techniques[n]=u;}}for(const [k,v] of Object.entries(raw.awarded||{}).slice(0,16000))if(v===true&&k.length>0&&k.length<=220&&k!=='__proto__')d.awarded[k]=true;return d;}
function merge(a,b){a=normalize(a);b=normalize(b);for(const n of HEROES){const x=Math.max(a.heroes[n]||0,b.heroes[n]||0);if(x)a.heroes[n]=x;const t={...a.techniques[n]};for(const id of TECHS){const u=Math.max(t[id]||0,b.techniques[n]?.[id]||0);if(u)t[id]=u;}if(Object.keys(t).length)a.techniques[n]=t;}return normalize({...a,awarded:{...a.awarded,...b.awarded}});}
const key=slot=>'gedou.field.xp.v1.'+String(slot);
function read(storage,slot,fallback){let local=null;if(storage&&slot)try{local=JSON.parse(storage.getItem(key(slot))||'null')}catch{}return merge(fallback,local);}
function write(storage,slot,data){if(!storage||!slot)return false;try{storage.setItem(key(slot),JSON.stringify(normalize(data)));return true}catch{return false;}}
function level(exp){const x=safe(exp);return Math.min(10,EXP.filter(t=>x>=t).length);}
const threshold=lv=>EXP[Math.max(0,Math.min(9,Math.trunc(Number(lv)||1)-1))];
const hpBonus=(n,lv)=>Math.max(0,(Math.min(10,Math.max(1,Math.trunc(Number(lv)||1)))-1)*(HP_GAIN[n]||0));
const masteryBonus=uses=>MASTERY.filter(t=>safe(uses)>=t).length;
const techniqueLevel=(base,uses)=>Math.min(5,Math.max(0,Math.trunc(Number(base)||0))+masteryBonus(uses));
function info(data,n){const d=data||empty(),xp=safe(d.heroes?.[n]),lv=level(xp);return {name:n,exp:xp,level:lv,bonusHp:hpBonus(n,lv),nextExp:lv===10?null:EXP[lv],techniques:{...d.techniques?.[n]}};}
const skillName=(n,id)=>NAMES[n]?.[id]||null;
const unlocked=(n,id,lv)=>!!skillName(n,id)&&lv>=UNLOCKS[id];
function reward(baseHp,count=1){return Math.min(45,Math.max(16,12+Math.min(20,Math.round(safe(baseHp)/8))+(Math.max(1,Math.min(6,safe(count)))-1)*4));}
function apply(data,stamp,names,exp,uses={}){
 const d=normalize(data);if(typeof stamp!=='string'||!stamp||stamp.length>220||has(d.awarded,stamp)||Object.keys(d.awarded).length>=16000)return {data:d,awarded:0,changes:[]};
 const rows=[...new Set(names)].filter(hero),amount=safe(exp,1000);if(!rows.length)return {data:d,awarded:0,changes:[]};
 d.awarded[stamp]=true;const changes=[];
 for(const n of rows){
  const before=info(d,n);d.heroes[n]=safe((d.heroes[n]||0)+amount);const t=d.techniques[n]??={};
  for(const id of TECHS){const ct=safe(uses[n]?.[id],1000);if(ct)t[id]=safe((t[id]||0)+ct,10000);}
  const after=info(d,n);
  changes.push({name:n,exp:amount,from:before.level,to:after.level,hp:after.bonusHp-before.bonusHp,learned:Object.keys(UNLOCKS).filter(id=>unlocked(n,id,after.level)&&!unlocked(n,id,before.level)).map(id=>skillName(n,id)),mastered:TECHS.filter(id=>masteryBonus(after.techniques[id])>masteryBonus(before.techniques[id]))});
 }
 return {data:d,awarded:amount,changes};
}
function award(storage,slot,fallback,stamp,names,exp,uses,persist=true){
 const r=apply(read(persist?storage:null,slot,fallback),stamp,names,exp,uses);
 if(persist&&r.changes.length&&!write(storage,slot,r.data))return {...r,persisted:false};return {...r,persisted:persist};
}
function fieldExperience({storage,slot,hero:initial,scene,test=false,fallback}){
 let active=initial,data=read(test?null:storage,slot,fallback),changes=[];
 const refresh=()=>{if(!test)data=read(storage,slot,data);return data;};
 return {setHero(n){active=n;refresh();},total(){return info(data,active).exp;},info(n=active){return info(data,n);},snapshot(){return refresh();},lastChanges(){return changes.slice();},
 gain(id,amount=2,uses={}){if(typeof id!=='string'||!id||!Number.isInteger(amount)||amount<1||amount>20)return 0;const r=apply(refresh(),scene+':'+id,[active],amount,uses);data=r.data;changes=r.changes;if(!test&&changes.length)write(storage,slot,data);return r.awarded;}
 };
}
const clash=(a,b)=>{
 if(!a?.color||!b?.color)return 'none';
 const A=Number(a.level)||0,B=Number(b.level)||0,d=A-B,beats={yellow:'blue',blue:'red',red:'yellow'};
 if(a.tachibanaMastery&&d>=2)return 'win';if(b.tachibanaMastery&&d<=-2)return 'lose';
 if(a.color===b.color)return d>=3?'win':d<=-3?'lose':'none';
 if(beats[a.color]===b.color)return d>=-1?'win':d===-2?'tie':'lose';
 if(beats[b.color]===a.color)return d<=1?'lose':d===2?'tie':'win';
 return 'none';
};
return Object.freeze({HEROES,HP_GAIN,EXP,MASTERY,TECHS,UNLOCKS,empty,normalize,merge,key,read,write,level,threshold,hpBonus,masteryBonus,techniqueLevel,info,skillName,unlocked,reward,apply,award,fieldExperience,clash});
});