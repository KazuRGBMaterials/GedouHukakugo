import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as ir from './interrupt-rules.js';
import * as sr from './stamina-rules.js';
import * as authority from './command-access.js';
import {canWalkHeight,canClimbHeight,isHigh} from './elevation.js';
assert.equal(ir.interruptCost('counter','ロザ'),4);
assert.equal(ir.interruptCost('disrupt','ロザ'),5);
assert.equal(sr.staminaRate({commandId:'guard',interrupt:'guard'}),.5);
const actor={hp:100,stamina:7,recoveryReserved:0,actions:[{id:1,start:1,end:3,impact:3,status:'pending'},{id:2,start:4,end:5,impact:5,status:'pending'}]};
assert(ir.insertInterrupt(actor,{id:3,start:2,impact:2,end:2,status:'pending',interrupt:'dodge',spec:{sc:4}}));
assert.equal(actor.stamina,3);assert.equal(actor.actions[0].status,'stopped');assert.equal(actor.actions[0].end,1);assert.equal(actor.actions.at(-1).start,4);assert(!ir.canPayInterrupt(actor,5,3));assert(ir.canPayInterrupt(actor,6,3));
const variants=[fs.readFileSync(new URL('./src/legacy/inline/encounter-4.ts',import.meta.url),'utf8'),fs.readFileSync(new URL('./encounter.html',import.meta.url),'utf8')];
for(const source of variants){
 const names={player:'メイジ',ally:'レイン',enemy:'クリーチャー',enemy2:'クリーチャー'};
 const context=vm.createContext({...ir,...sr,...authority,allowsCommand:authority.allowsCharacterCommand,
  canWalkHeight,canClimbHeight,isHigh,mapPassable:()=>true,bossSpan:1,characterCommand:(n,id,c)=>({...c,id}),
  actorName:s=>names[s],skill:(s,id,f)=>f,freeVersus:false,versusRoster:{},practice:null,
  nayutaLive:()=>false,nayutaBoost:false,hellorRematch:false,hellorFirst:false,cageBoost:false,cageHard:false,rozaCyborgBoost:false,
  factories:{},makeEnemyProfile:()=>({}),console});
 for(const [name,end] of [['battle/grid-rules.js','battle/fullscreen.js'],['battle/rules.js','assets/game-taps.js']]){
  const a=source.indexOf('factories["'+name+'"]'),b=source.indexOf('factories["'+end+'"]',a);
  vm.runInContext(source.slice(a,b),context);
 }
 const gr={};context.factories['battle/grid-rules.js'](gr,()=>{throw Error('unexpected grid dependency')});
 const R={};context.factories['battle/rules.js'](R,name=>name==='battle/grid-rules.js'?gr:{makeEnemyProfile:()=>({}),ENEMY_TACTICS:{standard:true}});
 const participant=(hp=100)=>({hp,maxHp:hp,stamina:12,recoveryReserved:0,actions:[]});
 function battle(){return {tick:1,phase:'running',nextId:10,player:participant(),enemy:participant(),events:[],lastHits:{},grid:{columns:5,rows:5,player:{x:1,y:2},enemy:{x:2,y:2},versusMode:'team',versusHumans:['player','enemy','ally','enemy2'],enemyType:'default',enemyTactics:'standard',hellorMercy:{used:false}}};}
 const action=(id,cmd,start,impact,end,target)=>({id,commandId:cmd,spec:R.COMMANDS[cmd],start,impact,end,targetSide:target,status:'pending'});
 let b=battle();b.player.actions=[action(1,'fire',1,3,5,'enemy'),action(2,'quick',6,6,7,'enemy')];b.enemy.actions=[action(3,'heavy',0,2,2,'player')];
 assert(R.reserveInterrupt(b,'player','guard'));
 assert.equal(b.player.stamina,9);assert.equal(b.player.actions[0].status,'stopped');assert.equal(b.player.actions.at(-1).start,6);
 assert(!R.reserveInterrupt(b,'player','dodge'));
 R.advanceBattle(b);assert.equal(b.player.hp,89);assert.equal(b.player.stamina,9.5);assert.equal(b.player.actions[0].start,6);
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];
 assert(R.reserveInterrupt(b,'player','dodge'));R.advanceBattle(b);assert.equal(b.player.hp,100);assert.equal(b.player.stamina,8.5);
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];
 assert(!R.reserveInterrupt(b,'player','move',{x:2,y:2}));assert(R.reserveInterrupt(b,'player','move',{x:0,y:2}));R.advanceBattle(b);assert.equal(b.grid.player.x,0);assert.equal(b.player.hp,100);
 b=battle();b.enemy.actions=[action(1,'fire',1,4,5,'player')];assert(R.reserveInterrupt(b,'player','disrupt'));R.advanceBattle(b);
 assert.equal(b.enemy.actions[0].status,'stopped');assert(b.enemy.hp<100);assert.equal(b.player.stamina,6.5);
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];assert(R.reserveInterrupt(b,'player','counter'));assert(!R.reserveInterrupt(b,'enemy','dodge'));R.advanceBattle(b);assert(b.enemy.hp<100);assert(b.player.hp<100); // ordinary color/level rules, no automatic clash win
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];b.player.stamina=2;assert(!R.reserveInterrupt(b,'player','guard'));b.player.stamina=12;b.player.recoveryReserved=1;assert(!R.reserveInterrupt(b,'player','guard'));
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];b.phase='planning';assert(!R.reserveInterrupt(b,'player','guard'));
 b=battle();b.ally=participant();b.grid.ally={x:1,y:3};b.enemy.actions=[action(1,'heavy',0,2,2,'ally')];
 assert(R.reserveInterrupt(b,'player','cover'));R.advanceBattle(b);assert.equal(b.ally.hp,100);assert.equal(b.player.hp,89);
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];b.player.hp=10;b.grid.versusHumans=['enemy'];R.prepareInterruptAI(b);assert.equal(R.nextAction(b,'player').interrupt,'dodge');
 b=battle();b.enemy.actions=[action(1,'heavy',0,2,2,'player')];b.player.stamina=12;names.player='ロザ';assert(R.reserveInterrupt(b,'player','counter'));assert.equal(b.player.stamina,8);names.player='メイジ';
}
console.log('Interrupt engine: real HTML/TS core, guard/dodge/move/counter/disrupt/cover, cost, cooldown, collisions, AI, and no recursive reaction passed.');
