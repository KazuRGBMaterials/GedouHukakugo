import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const files = ['encounter.html', 'src/legacy/inline/encounter-4.ts'];
for (const file of files) {
 const source = fs.readFileSync(new URL(file, import.meta.url), 'utf8');
 const slice = (begin, end) => source.slice(source.indexOf(begin), source.indexOf(end, source.indexOf(begin)));
 const ctx = {actorName: ()=>'メイジ', mapPassable:(map,p)=>!map.walls?.includes(p.x+','+p.y),
   canWalkHeight:()=>true, canClimbHeight:()=>true, editableAttack:(battle)=>battle.editing};
 const scripts = [
  slice('function mageRushPath', 'function skill'),
  slice('const GRID_COLUMNS', 'function fireCells'),
  slice('function setQueuedLanding','function shiftableFire')
 ];
 vm.runInNewContext(scripts.join('\n')+'\nObject.assign(globalThis,{mageRushOrigin,setQueuedLanding,mageRushPath,jumpLanding,jumpLandingCandidates,cellName});',ctx);
 const {mageRushOrigin,setQueuedLanding,mageRushPath,jumpLanding,jumpLandingCandidates,cellName} = ctx;
 const rush={id:4,commandId:'jumpSlash',impact:7,status:'pending',spec:{area:'mageRush'},targetSide:'enemy'};
 const move={id:1,commandId:'move',impact:1,status:'pending',destination:{x:2,y:3}};
 const climb={id:2,commandId:'climb',impact:3,status:'pending',destination:{x:3,y:3}};
 const later={id:5,commandId:'move',impact:9,status:'pending',destination:{x:4,y:3}};
 const battle={tick:0,editing:rush,grid:{columns:9,rows:7,player:{x:1,y:3},enemy:{x:5,y:3}},player:{hp:100,actions:[later,climb,move,rush]},enemy:{hp:100}};
 const name=(p)=>p&&cellName(p), far={x:6,y:3};
 assert.equal(name(mageRushOrigin(battle,'player',rush)), 'D4');
 assert.equal(setQueuedLanding(battle,'player',far), true);
 assert.equal(setQueuedLanding(battle,'player',{x:2,y:3}),true,'Can return to a vacated tile');
 assert.equal(setQueuedLanding(battle,'player',{x:5,y:3}),false,'Cannot land on an enemy');
 assert.equal(setQueuedLanding(battle,'player',{x:7,y:3}),false,'Beyond three cells');
 assert.equal(setQueuedLanding(battle,'player',far), true);
 let from=mageRushOrigin(battle,'player',rush);
 const to=jumpLanding(battle,'player','enemy',from,rush.landing,rush.manualLanding);
 assert.equal(mageRushPath(from,to).map(name).join(' '),'E4 F4 G4');
 assert.equal(name(battle.grid.player),'B4','Forecast must not mutate current position');
 climb.status='stopped';
 assert.equal(name(mageRushOrigin(battle,'player',rush)), 'C4');
 assert.equal(setQueuedLanding(battle,'player',far), false);
 climb.status='pending'; battle.grid.userMap={walls:['3,3']};
 assert.equal(name(mageRushOrigin(battle,'player',rush)), 'C4');
 delete battle.grid.userMap;
 battle.tick=3; battle.grid.player={x:3,y:3};
 assert.equal(name(mageRushOrigin(battle,'player',rush)), 'D4','Next slot uses the actual position');
 assert.equal(name(jumpLanding(battle,'player','enemy',battle.grid.player,rush.landing,true)),'G4');
 const cells=jumpLandingCandidates(battle,'player','enemy',battle.grid.player);
 assert.equal(cells.map(name).includes('G4'),true);
 assert.match(source,/jumpLandingCandidates\(battle, controlled, previewTarget, landingOrigin\)/);
 assert.match(source,/rush\?mageRushPath\(landingOrigin,landing\)/);
}
console.log('Rush forecast, manual validation, occupied destination, stopped/blocked moves, and trajectory passed.');
