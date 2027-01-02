import assert from 'node:assert/strict';
import './magic-wheel.js';
import {makeField,advanceField,ACTIONS} from './versus-arena-engine.js';
import {castMagicWheel,advanceFieldTraits} from './versus-field-traits.js';
const W=globalThis.GedouMagicWheel;
let count=0;const ck=(v,m)=>{assert.ok(v,m);count++};
for(let columns of [5,7,12])for(let rows of [5,7,12])for(let x=0;x<columns;x++)for(let y=0;y<rows;y++)for(let d of [{x:1,y:0},{x:0,y:1},{x:-1,y:0},{x:0,y:-1}])for(let seed of [0,1,13]){
 const g={columns,rows},o={x,y},plan=W.gridPlan(g,o,d,seed,p=>!(p.x===2&&p.y===2));
 ck(JSON.stringify(plan)===JSON.stringify(W.gridPlan(g,o,d,seed,p=>!(p.x===2&&p.y===2))),'determinism');
 ck(plan.path.length<=5,'bounded path');
 for(let i=0;i<plan.stages.length;i++){const a=plan.stages[i];ck(a.offset===i,'timing');for(const c of a.cells)ck(c.x>=0&&c.x<columns&&c.y>=0&&c.y<rows&&!(c.x===2&&c.y===2),'bounds');}
 if(plan.path.length)ck(plan.stages.at(-1).kind==='blast'&&plan.stages.at(-1).damage>plan.stages[0].damage,'final blast')
}
ck(ACTIONS.at(-1)==='panjandrum'&&ACTIONS.length<=31,'network action appended');
for(let seed of [0,1])for(let angle of [0,Math.PI/4,Math.PI,Math.PI*1.5]){
 const path=W.fieldPlan({x:200,y:200},angle,seed,p=>p.x>=0&&p.y>=0&&p.x<=400&&p.y<=400);
 ck(path.length>1,'FIELD route');
 ck(JSON.stringify(path)===JSON.stringify(W.fieldPlan({x:200,y:200},angle,seed,p=>p.x>=0&&p.y>=0&&p.x<=400&&p.y<=400)),'FIELD deterministic');
}
const rows={player:{character:'ヘルオル',uid:'local1',hp:300},enemy:{character:'ロザ',uid:'local2',hp:300}};
const arena={width:680,height:400,walls:[],spawn:{player:{x:100,y:200},enemy:{x:145,y:200}}};
let f=makeField(rows,'duel',arena),inp={player:{actions:[{kind:'panjandrum',d:0}],dx:0,dy:0},enemy:{actions:[],dx:0,dy:0}};
advanceField(f,rows,inp);ck(f.traits.wheels.length===1,'cast');const wheel=f.traits.wheels[0];
ck(f.p.enemy.hp===300&&wheel.start>f.tick,'warning before damage');
for(let i=0;i<40;i++)advanceField(f,rows,{player:{actions:[],dx:0,dy:0},enemy:{actions:[],dx:0,dy:0}});
ck(f.p.enemy.hp<300,'rolling hit');let rollHP=f.p.enemy.hp;
f=makeField(rows,'duel',arena);
advanceField(f,rows,{player:{actions:[{kind:'panjandrum',d:0}],dx:0,dy:0},enemy:{actions:[],dx:0,dy:0}});
let center=f.traits.wheels[0].path.at(-1);f.p.enemy.x=center.x;f.p.enemy.y=center.y;
for(let i=0;i<40;i++)advanceField(f,rows,{player:{actions:[],dx:0,dy:0},enemy:{actions:[],dx:0,dy:0}});
ck(f.p.enemy.hp<=276,'burst hit');ck(!f.traits.wheels.length,'cleanup');
console.log('FIELD roll hp',rollHP,'blast hp',f.p.enemy.hp,'PASS',count);
const pass=()=>true,plan=W.gridPlan({columns:5,rows:5},{x:1,y:2},{x:1,y:0},1,pass);
ck(plan.stages[0].damage===10&&plan.stages.at(-1).damage===24,'grid damage values');
ck(plan.stages.slice(0,-1).every(s=>s.cells.length===1),'one grid roll tile per turn');
ck(plan.stages.at(-1).cells.length>1,'area blast');
const fs=await import('node:fs');
const html=fs.readFileSync(new URL('./two-part-encounter.html',import.meta.url),'utf8');
ck(/panjandrum:\{id:"panjandrum",name:"パンジャンドラム",tc:8,impact:4,sc:6,level:4,color:"red"/.test(html),'red wheel command');
ck(html.includes('panjandrum:true')&&html.includes('assessHit(attack,actions[to],tick'),'grid hit pipeline');
ck(html.includes('wheel.start+stage.offset')&&html.includes('wheelGridPlan'),'active forecast pipeline');
console.log('PASS with grid bindings',count);
