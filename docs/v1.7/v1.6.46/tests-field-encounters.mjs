import test from 'node:test';import assert from 'node:assert/strict';
import {canStand,campaignPursuers,trail} from './pursuit-routes.js';
import {FieldEnemies,initialEnemySnapshot} from './field-pursuers.js';
import {FieldTraps,campaignTraps} from './field-hazards.js';
import {createMeiChase} from './mei-carry.js';
import {createFieldExperience} from '../v1.6.24/field-experience.js';
import {campaignMap} from './field-maps.js';
const field={width:760,height:550,obstacles:[{x:300,y:0,w:64,h:322}]};
const open={...field,obstacles:[]};const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
test('campaign profiles are distinct, strong, and are placed on walkable ground',()=>{
 const scene=campaignMap('荒野・追跡を振り切れ',['岩場','出口']);
 const guards=campaignPursuers(scene,'逃走');
 assert.deepEqual(new Set(guards.map(x=>x.role)),new Set(['runner','shooter','heavy']));
 assert(guards.every(g=>g.hp>=50&&canStand(g.x,g.y,g.halfSize,scene.world)));
 assert.equal(campaignPursuers({...scene,revisit:true},'逃走').length,0);
 assert.equal(initialEnemySnapshot().length,5); // online defaults untouched
});
test('patrol moves outside aggro and pursuit rounds a wall without clipping',()=>{
 const scene={width:760,height:550,world:field,spawn:{x:640,y:185},enemies:[{x:220,y:180}],targets:[]};
 const [raw]=campaignPursuers(scene,'警戒'),e={...raw,type:'slash',role:'runner',speed:162};
 const system=new FieldEnemies({spawns:[e]});
 for(let i=0;i<30;i++)system.tick(.05,field,{x:710,y:520},100);
 assert(near(system.enemies[0],e)>20);
 system.reset();assert(trail(field,e,{x:428,y:180},e.halfSize).some(p=>p.y>322));
 let closest=Infinity,moving=false;
 for(let i=0;i<150;i++){
  system.tick(.05,field,{x:428,y:180},100);
  const g=system.enemies[0];closest=Math.min(closest,near(g,{x:428,y:180}));moving||=g.moving;
  assert(canStand(g.x,g.y,g.halfSize,field));
 }
 assert(moving&&closest<85,closest);
});
test('shot and heavy charge have different readable attack preparations',()=>{
 const scene=campaignMap('荒野・追跡を振り切れ',['岩場','出口']);
 const prof=campaignPursuers(scene,'逃走');
 for(const [name,index] of [['runner',1],['shooter',0],['heavy',3]]){
  const def={...prof.find(v=>v.role===name),x:160,y:160};const packets=[];
  const sys=new FieldEnemies({spawns:[def],sendAttack:p=>packets.push(p)});
  for(let i=0;i<34;i++)sys.tick(.05,open,{x:160+(name==='runner'?60:143),y:160},100);
  assert.equal(packets[0]?.index,index,name);
  if(index===0)assert(packets[0].radius>8);
 }
});
test('XP is granted on the final hit, saved per character and not farmable by reset',()=>{
 const memory=new Map(),storage={setItem:(k,v)=>memory.set(k,v),getItem:k=>memory.get(k)};
 const options={storage,slot:'test',hero:'メイジ',scene:'ruin'};
 let xp=createFieldExperience(options),events=[];
 const sys=new FieldEnemies({spawns:[{id:'guard1',type:'slash',hp:12,x:130,y:160,halfSize:14,speed:1,xp:3}],onDefeat:e=>events.push(xp.gain(e.id,e.xp))});
 function kill(){sys.receive({index:1,x:106,y:160,dx:1,dy:0});sys.tick(.05,open,{x:620,y:400},100);}
 kill();assert.deepEqual(events,[3]);assert.equal(xp.total(),3);assert.equal(sys.enemies.length,0);
 xp=createFieldExperience(options);sys.reset();kill();assert.deepEqual(events,[3,0]);assert.equal(xp.total(),3);
});
test('bombs show a warning, hit only once, and can be dodged',()=>{
 const scene=campaignMap('遺跡・外周',['端末','門']);
 const defs=campaignTraps(scene).filter(t=>t.kind==='bomb');assert(defs.length>0);
 assert(defs.every(t=>near(t,scene.spawn)>146&&scene.targets.every(p=>near(t,p)>82)));
 const trap=new FieldTraps(open,[{kind:'bomb',x:140,y:160,radius:68,damage:20}]);
 const p={x:140,y:160},hits=[],boom=[],tick=(p,air=false)=>trap.tick(.05,p,air,(...a)=>hits.push(a),()=>boom.push(true));
 tick(p);assert.equal(trap.bombs[0].state,'warning');
 for(let n=0;n<19;n++)tick(p);assert.equal(hits.length,0);
 for(let n=0;n<50;n++)tick(p);assert.deepEqual(hits,[[20,'bomb']]);
 trap.reset();tick(p);for(let n=0;n<30;n++)tick({x:225,y:160});assert.equal(hits.length,1);assert.equal(boom.length,2);
 trap.reset();tick(p,true);assert.equal(trap.bombs[0].state,'ready');
 tick(p);for(let n=0;n<30;n++)tick(p,true);assert.equal(hits.length,1);
});
test('Mei moves with the carrier for ten seconds, escapes, and can be caught again',()=>{
 const target={x:288,y:416},p={x:260,y:416,facing:'E'},chase=createMeiChase(target,open);
 assert(chase.capture(p));
 for(let i=1;i<=199;i++){p.x+=.5;chase.tick(.05,p);assert(target.carried&&target.moving);assert.equal(target.x,p.x);}
 assert(chase.left<.06);assert.equal(chase.tick(.05,p),'escaped');assert(!target.carried&&target.moving);
 assert(!chase.canCatch(p));const x=target.x;
 for(let i=0;i<14;i++)chase.tick(.05,p);
 assert.notEqual(target.x,x);p.x=target.x;p.y=target.y;assert(chase.capture(p));chase.reset();assert.equal(target.x,288);assert(!target.carried);
});
