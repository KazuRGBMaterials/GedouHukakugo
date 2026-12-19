import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {MAX_STAMINA,staminaRate,staminaSource,scheduledStaminaRecovery,staminaRecoveryAmounts,applyStaminaRecovery} from './stamina-rules.js';
assert.equal(MAX_STAMINA,12);
for(const [id,rate] of [[null,2],['wait',2],['guard',1.5],['move',.5],['climb',.5],['quick',.5],['fire',.5],['jumpSlash',.5],['dodge',.5]]){
 const a={stamina:4,recoveryReserved:0};const act=id?{commandId:id}:undefined;assert.equal(staminaRate(act),rate);
 assert.deepEqual(applyStaminaRecovery(a,act),{committed:0,gain:rate});assert.equal(a.stamina,4+rate);
}
const cap={stamina:11.5,recoveryReserved:0};applyStaminaRecovery(cap,null);assert.equal(cap.stamina,12);
const debt={stamina:0,recoveryReserved:1.5};assert.deepEqual(applyStaminaRecovery(debt,{commandId:'guard'}),{committed:1.5,gain:0});
assert.equal(debt.recoveryReserved,0);assert.equal(debt.stamina,0);
const waitDebt={stamina:0,recoveryReserved:1};applyStaminaRecovery(waitDebt,{commandId:'wait'});assert.equal(waitDebt.stamina,1);
const plan={actions:[{commandId:'fire',start:1,end:5},{commandId:'guard',start:6,end:6},{commandId:'wait',start:7,end:7}]};
assert.equal(scheduledStaminaRecovery(plan,0,6),2.5);assert.equal(scheduledStaminaRecovery(plan,0,8),6);
assert.equal(scheduledStaminaRecovery(plan,2,8),5);
assert.equal(scheduledStaminaRecovery(plan,7,8),0);
// Both entry variants: evaluate the actual reservation, HUD prediction, and finish logic.
const source=fs.readFileSync(new URL('./src/legacy/inline/encounter-4.ts',import.meta.url),'utf8');
const html=fs.readFileSync(new URL('./encounter.html',import.meta.url),'utf8');
const runtime=html.match(/<script data-battle-entry>([\s\S]*?)<\/script>/)[1];
for(const code of [source,runtime]){
 const read=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)));
 const chunks=read('const COMMANDS = Object.freeze(', '// Share actual command data')+
 read('function canReserve(', '// Only the next impact')+
 read('function activeAction(', 'function resolveDependency(')+
 read('function recoverStamina(', 'function resolveGridClashes(');
 const ctx=vm.createContext({MAX_STAMINA,staminaRate,staminaSource,scheduledStaminaRecovery,staminaRecoveryAmounts,applyStaminaRecovery,
 TIMELINE_SIZE:12,maxStamina:MAX_STAMINA,allowsCommand:()=>true,actorName:()=> 'メイジ',characterCommand:(n,id,c)=>c,lastAction:a=>a.actions.at(-1),
 MOVE:{name:'移動',tc:1,impact:1,sc:.5},teamOf:()=> 'player'});
 vm.runInContext(chunks,ctx);
 ctx.battle={tick:0,phase:'planning',nextId:1,player:{hp:100,stamina:4,recoveryReserved:0,actions:[]}};
 // Fire takes five slots for 2.5 future recovery, so a 2-cost normal attack may be reserved.
 assert(vm.runInContext('reserve(battle,"player","fire")',ctx));
 assert(vm.runInContext('canReserve(battle,"player","quick")',ctx));
 assert(vm.runInContext('reserve(battle,"player","quick")',ctx));
 assert.equal(ctx.battle.player.stamina,0);assert.equal(ctx.battle.player.recoveryReserved,2);
 // The second quick would require 2; only 1.5 remains from previously booked slots.
 assert(!vm.runInContext('canReserve(battle,"player","quick")',ctx));
 for(let tick=1;tick<=7;tick++){
  ctx.battle.tick=tick;
  vm.runInContext('finishAction(battle.player,activeAction(battle.player,battle.tick),battle.tick)',ctx);
 }
 assert.equal(ctx.battle.player.recoveryReserved,0);
 assert.equal(ctx.battle.player.stamina,1.5);
 ctx.battle.tick=7;
 assert.equal(vm.runInContext('nextRecovery(battle).gain',ctx),2);
 // An empty future queue cannot borrow from the very action being requested.
 ctx.battle.player.stamina=0;
 assert(!vm.runInContext('canReserve(battle,"player","quick")',ctx));
 assert(vm.runInContext('reserve(battle,"player","wait")',ctx));
 assert(vm.runInContext('reserve(battle,"player","quick")',ctx));
}
console.log('Stamina rates, cap, reservation debt, future-slot budget, and actual TS/HTML integration passed.');
