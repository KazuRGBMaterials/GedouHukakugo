import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {allowsCharacterCommand} from './command-access.js';
import {isHigh} from './elevation.js';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const source=read('./src/legacy/inline/encounter-4.ts');
const html=read('./encounter.html');
const script=html.match(/<script data-battle-entry>([\s\S]*?)<\/script>/)[1];
// Exercise the actual runtime's lexical import and rendering loop, not an independently rewritten version.
for(const code of [source,script]){
 const declaration=code.match(/const \{ MOVE, cellName, gridSides, targetFor, teamOf, PARTY_SIDES, FOE_SIDES, normalizeGridSize[^\n]*\}=use\("battle\/grid-rules\.js"\);/)[0];
 const position=code.slice(code.indexOf('function plannedPosition('),code.indexOf('\nfunction fireCells('));
 const loop=code.slice(code.indexOf('  for (const [id, button] of buttons) {',code.indexOf('function render(processed)')),code.indexOf('  if(six)for(const side',code.indexOf('function render(processed)')));
 assert(position.includes('action.destination')&&loop.includes('plannedPosition'));
 // Extract declaration in a separate lexical scope to avoid collision with actual exported function.
 const execute=new vm.Script('const gridRules=(()=>{'+position+';return {plannedPosition}})();\nfunction use(){return gridRules;}\n'+declaration+'\n'+loop);
 for(const name of ['メイジ','ロザ','レイン','那由多','ナナシ'])for(const high of [false,true]){
  const makeButton=()=>({children:[{textContent:''},{textContent:''}],setAttribute(k,v){this[k]=v}});
  const buttons=new Map(['quick','jumpSlash','analyzer','magnet'].map(id=>[id,makeButton()]));
  const battle={grid:{player:{x:0,y:0},elevation:[high?"h":"g"]},player:{hp:100,actions:[]},tick:0};
  // isHigh receives the position returned by the actual plannedPosition implementation.
  const ctx={buttons,battle,controlled:'player',manual:true,allowsCommand:allowsCharacterCommand,actorName:()=>name,characterCommand:()=>({name:'命令',tc:1,impact:1,sc:1,level:1}),skill:(s,i,n)=>n,COMMANDS:{quick:{},jumpSlash:{},analyzer:{},magnet:{}},isHigh:(g,p)=>{assert.deepEqual(p,{x:0,y:0});return isHigh(g,p);},canReserve:()=>true};
  execute.runInNewContext(ctx);
  assert.equal(buttons.get('analyzer').hidden,name!=='レイン');
  assert.equal(buttons.get('magnet').hidden,name!=='ナナシ');
  assert.equal(buttons.get('jumpSlash').children[1].textContent.includes('高台：ジャンプ不要'),high&&name!=='メイジ');
 }
}
console.log('Battle command render regression passed: HTML and TS, five characters, low and high ground.');
