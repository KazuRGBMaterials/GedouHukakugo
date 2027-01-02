import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const text=fs.readFileSync(new URL('./battle-touch-groups.js',import.meta.url),'utf8');
const ctx={module:{exports:{}}};vm.runInNewContext(text,ctx);
const {DEFINITIONS,definitionIds,routesFor,spreadLayout,classify}=ctx.module.exports;
const colors={quick:'yellow',heavy:'blue',fire:'red',magePierce:'red',panjandrum:'red',rozaThrust:'blue',finalFight:'red',finalBite:'red',growthQuick:'yellow',growthHeavy:'blue',bountyPalm:'yellow',magicMarksman:'blue',wireTrap:'blue',tachibanaCounter:'yellow',nanashiHarvest:'red',jumpSlash:'blue'};
const B=(id,hidden=false,disabled=false)=>({hidden,disabled,classList:{contains:c=>colors[id]===c}});
let n=0;const check=(v,m)=>{assert.ok(v,m);n++};
const seen=DEFINITIONS.flatMap(definitionIds);
check(seen.length===new Set(seen).size,'no duplicate membership');
const html=fs.readFileSync(new URL('./two-part-encounter.html',import.meta.url),'utf8');
const specs=html.match(/const COMMANDS = Object.freeze\(\{([\s\S]*?)\n\}\);/)[1];
const all=[...specs.matchAll(/^\s*(\w+)\s*:/gm)].map(a=>a[1]).concat('rozaThrust','tachibanaCounter','magicMarksman','wireTrap','emergency');
for(const name of all.filter(id=>!['wait','climb','stanceAttack','stanceNeutral','stanceGuard'].includes(id)))check(seen.includes(name),'uncategorized '+name);
for(const def of DEFINITIONS){
 const ids=definitionIds(def);
 for(let mask=1;mask<(1<<ids.length);mask++){
  const selected=ids.filter((_,i)=>mask&(1<<i));if(selected.length>8)continue;
  const map=new Map(ids.map(id=>[id,B(id,!selected.includes(id))]));
  const routes=routesFor(def,map);
  check(routes&&Object.keys(routes).length===selected.length,def.key+' missing '+selected);
  check(selected.every(id=>Object.values(routes.ids).includes(id)),def.key+' lost '+selected);
  check(Object.values(routes.ids).length===new Set(Object.values(routes.ids)).size,'duplicate direction');
  if(selected.length<=4)check(Object.keys(routes).every(d=>['up','right','down','left'].includes(d)),'unexpected diagonal');
  map.get(selected[0]).disabled=true;
  check(JSON.stringify(routes.ids)===JSON.stringify(routesFor(def,map).ids),'disabled remapped');
 }
}
for(const [W,H] of [[320,420],[375,650],[390,844],[430,932],[844,390],[1024,768],[1280,800]]){
 for(const x of [60,W/2,W-65])for(const y of [90,H/2,H-78]){
 const rect={left:0,top:0,right:W,bottom:H};
 for(const dirs of [['up'],['left','down','right','up'],['left','down','right','up','upLeft','upRight']]){
  const p=spreadLayout(rect,x,y,dirs,{x,y});
  for(const dir of dirs){const q=p.cards[dir];check(q&&q.x>=0&&q.y>=0&&q.x+q.w<=W+.01&&q.y+q.h<=H+.01,W+'x'+H+' '+dir);}
  check(Math.abs(p.center.x-x)<=6&&Math.abs(p.center.y-y)<=6,'center attached to origin');
 }
 }
}
check(classify(0,-60)==='up'&&classify(-60,0)==='left','flick directions');
console.log('gesture group regression:',n,'PASS');
