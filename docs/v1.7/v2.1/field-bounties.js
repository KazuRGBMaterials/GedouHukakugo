/* Optional local-game bounty contracts: stable IDs, canonical flag ledger, no story transitions. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouBounties=api;})(globalThis,()=>{
'use strict';
const CONTRACTS=Object.freeze([
 {id:'bounty-wagahai',scene:'シェルター外縁',chapter:2,availableFromChapter:8,name:'ワガハイ',label:'ワガハイ',type:'slash',role:'runner',hp:76,speed:112,halfSize:16,reward:0,xp:0,skill:'rozaThrust',skillName:'ロザ「閃突」',nonlethal:true,retreat:false,sparOnly:true,requiredHero:'ロザ'},
 {id:'bounty-iron-fang',scene:'遺跡・外周',chapter:2,name:'鉄牙のガルド',label:'追手',type:'slash',role:'runner',hp:34,speed:116,halfSize:15,reward:1500,xp:3},
 {id:'bounty-ash-hand',scene:'アジト潜入',chapter:6,name:'灰掌のヴァルク',label:'サイボーグ',type:'slash',role:'heavy',hp:76,speed:110,halfSize:20,reward:3500,xp:5,skill:'bountyPalm',skillName:'迎撃掌'},
 {id:'bounty-cobalt-eye',scene:'シェルター深部',chapter:7,name:'蒼眼のリゼル',label:'監視兵',type:'fire',role:'shooter',hp:64,speed:112,halfSize:15,reward:3000,xp:4,skill:'magicMarksman',skillName:'レイン「魔弾の射手」'},
 {id:'bounty-rust-king',scene:'遺跡・父の足跡',chapter:8,name:'錆王のバルグ',label:'改造機体',type:'slash',role:'heavy',hp:104,speed:100,halfSize:25,reward:4500,xp:6,skill:'wireTrap',skillName:'タチバナ「ワイヤートラップ」'},
 {id:'bounty-old-swordsman',scene:'帰路',chapter:8,name:'初老の剣士',label:'初老の剣士',type:'slash',role:'heavy',hp:88,speed:95,halfSize:18,reward:3000,xp:0,nonlethal:true,sparOnly:true,retreat:false},
 {id:'bounty-paulo',scene:'岩場・出力試験',chapter:11,name:'パウロ',label:'パウロ',type:'slash',role:'heavy',hp:90,speed:110,halfSize:18,reward:5000,xp:5,nonlethal:true,retreat:true}
].map(Object.freeze));
const byId=id=>CONTRACTS.find(c=>c.id===id);
const flagKey=id=>'wanted_'+id.replace(/-/g,'_');
const claimed=(flags,id)=>flags?.entries?.[flagKey(id)]?.value===true;
const skills=flags=>CONTRACTS.filter(c=>c.skill&&claimed(flags,c.id)).map(c=>c.skill);
function claim(progress,id,scene,ch,flagsApi,inventoryApi,hero){
 const c=byId(id);if(!c||c.scene!==scene||c.chapter!==ch||!progress||!flagsApi||!inventoryApi||claimed(progress.flags,id)||c.requiredHero&&hero!==c.requiredHero)return null;
 const f=flagsApi.normalize(progress.flags);if(!f)return null;const key=flagKey(id),existing=f.entries[key];
 if(existing&&(existing.type!=='switch'||existing.defaultValue!==false))return null;
 if(!existing&&Object.keys(f.entries).length>=256)return null;
 f.entries[key]={label:'賞金首撃破：'+c.name,type:'switch',defaultValue:false,value:true};
 const inventory=inventoryApi.normalize(progress.inventory),before=inventory.credits;
 inventory.credits=inventoryApi.normalize({...inventory,credits:before+c.reward}).credits;
 return {contract:c,earned:inventory.credits-before,flags:f,inventory};
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const clear=(w,p,r=16)=>p.x-r>=0&&p.y-r>=0&&p.x+r<=w.width&&p.y+r<=w.height&&!(w.obstacles||[]).some(o=>o.solid!==false&&p.x+r>o.x&&p.x-r<o.x+o.w&&p.y+r>o.y&&p.y-r<o.y+o.h);
const segment=(p,a,b)=>{const dx=b.x-a.x,dy=b.y-a.y,n=dx*dx+dy*dy,t=n?Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/n)):0;return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);};
function trapDistance(p,t){if(!valid(t))return Infinity;
 const [dx,dy]=Number.isFinite(t.dx)&&Number.isFinite(t.dy)?[t.dx,t.dy]:({E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]}[t.direction]||[0,0]);
 const n=t.length||((t.range||3)*64);return Math.min(dist(p,t),segment(p,t,{x:t.x+dx*n,y:t.y+dy*n}))-(Number(t.radius)||25);
}
function place(scene,ch,legacy=[],adventure=[],others=[],reserved=[]){
 const c=CONTRACTS.find(x=>x.chapter===ch&&x.scene===scene?.name);if(!c||!scene.world||!valid(scene.spawn))return null;
 const w=scene.world,start=scene.spawn,objectives=[start,...(scene.targets||[]),...reserved,...(scene.route||[]).map(p=>({x:p[0],y:p[1]}))].filter(valid);
 const queue=[start],seen=new Set(['0,0']),key=p=>Math.round((p.x-start.x)/16)+','+Math.round((p.y-start.y)/16);
 for(let i=0;i<queue.length&&i<40000;i++){const p=queue[i];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const q={x:p.x+dx*16,y:p.y+dy*16},k=key(q);if(seen.has(k)||!clear(w,q)||!clear(w,{x:(p.x+q.x)/2,y:(p.y+q.y)/2}))continue;seen.add(k);queue.push(q);}}
 const zone=scene.toriiSavePoint,traps=[...legacy,...adventure],onPath=p=>(scene.paths||[]).some(r=>p.x>=r.x&&p.x<r.x+r.w&&p.y>=r.y&&p.y<r.y+r.h);
 const pool=queue.filter(p=>clear(w,p,c.halfSize+12)&&(!c.nonlethal||p.y>=82)&&objectives.every(q=>dist(p,q)>156)&&(!valid(zone)||dist(p,zone)>190)&&others.every(q=>!valid(q)||dist(p,q)>85)&&traps.every(t=>trapDistance(p,t)>65)&&[[32,0],[-32,0],[0,32],[0,-32]].filter(([x,y])=>clear(w,{x:p.x+x,y:p.y+y})).length>=3);
 pool.sort((a,b)=>Number(onPath(a))-Number(onPath(b))||Math.min(...objectives.map(q=>dist(b,q)))-Math.min(...objectives.map(q=>dist(a,q)))||a.y-b.y||a.x-b.x);
 const p=pool[0];if(!p)return null;
 return {...c,x:p.x,y:p.y,visualName:c.name,bountyName:c.name,bounty:true,renderSize:c.halfSize>15?1.3:1.08,ink:'#ffd66f',bountyAggro:90,bountyLeash:150};
}
function rewardLine(c){return (c.sparOnly?('手合わせ'+(c.reward?'　賞金 $'+c.reward:'')):("賞金 $"+c.reward))+(c.skillName?'　習得：'+c.skillName:'');}
return Object.freeze({CONTRACTS,byId,claimed,skills,claim,place,rewardLine});
});