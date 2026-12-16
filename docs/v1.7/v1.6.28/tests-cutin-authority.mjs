import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {allowsCharacterCommand,isMagnetic,rejectUnauthorizedAction} from './command-access.js';
import {cutinPlan,cutinKeys,cutinAssetURL} from './battle-cutins.js';
const cases=[
 ['メイジ','jump','charge'],['メイジ','fire','fire'],['メイジ','jumpSlash','rush'],
 ['レイン','analyzer','analyzer'],['レイン','heavy','core'],['ロザ','fire','iai'],['ロザ','jumpSlash','lunar'],
 ['那由多','quick','slap'],['那由多','fire','fox']
];
for(const [name,id,key] of cases){const p=cutinPlan(name,id);assert.equal(p.standing,'standing');assert.equal(p.skill,key);assert.ok(cutinAssetURL(name,p.standing));assert.ok(cutinAssetURL(name,p.skill));}
assert.equal(cutinPlan('レイン','analyzer',{rainBlood:true}).skill,'blood');
assert.equal(cutinPlan('ロザ','heavy',{rozaFinal:true}).skill,'life');
assert.equal(cutinPlan('那由多','fire',{nayutaTrained:true}).skill,'kyuren');
for(const [name,key] of [['レイン','blood'],['ロザ','life'],['那由多','kyuren']])assert(!cutinKeys(name,{}).includes(key));
for(const name of ['メイジ','ロザ','那由多','練習ダミー'])for(const id of ['analyzer','magnet']){
 assert(!allowsCharacterCommand(name,id));const action={commandId:id,status:'pending'};assert(rejectUnauthorizedAction(name,action));assert.equal(action.status,'stopped');
}
assert(allowsCharacterCommand('レイン','analyzer'));assert(!allowsCharacterCommand('レイン','magnet'));
assert(allowsCharacterCommand('ナナシ','magnet'));assert(isMagnetic('ネームレス'));
const source=fs.readFileSync(new URL('./src/legacy/inline/encounter-4.ts',import.meta.url),'utf8');
assert(source.includes('#commands button[hidden]'));assert(source.includes('!allowsCommand(actorName(controlled),id)'));assert(source.includes('rejectUnauthorizedAction(actorName(side),actions[side])'));
// Execute the actual presenter with deliberately delayed images: no generic fallback before the real originals.
const start=source.indexOf('function presentBattleTick('),end=source.indexOf('\nfunction emitBattleEffects',start);
for(const [name,id,key] of cases){
 const displayed=[];const overlay={replaceChildren:n=>{if(n)displayed.push(n.key||'loading')},hidden:true};
 const context={battle:{grid:{},tick:1},cutinEpoch:0,cutinActive:false,cutinTimer:null,cutinOverlay:overlay,
  clearBattleCutin(){context.cutinEpoch++;context.cutinActive=false;},document:{createElement:()=>({})},
  selectBattleCutins:()=>[{side:'player',id}],actorName:()=>name,cutinPlan,cutinFlags:()=>({}),
  loadCutinAsset:async(n,k)=>{await new Promise(r=>setTimeout(r,8));return {key:k,animate(){}}},
  cutinArt:()=>{throw Error('old portrait should not be used')},
  setTimeout:(fn,ms)=>setTimeout(fn,1),console,Promise};
 vm.createContext(context);vm.runInContext(source.slice(start,end),context);
 await new Promise(resolve=>context.presentBattleTick({},resolve));
 assert.deepEqual(displayed,['loading','standing',key],name+' '+id);
}
if(!process.argv.includes('--logic-only')){
 for(const n of ['メイジ','レイン','ロザ','那由多'])for(const k of cutinKeys(n,{rainBlood:true,rozaFinal:true,nayutaTrained:true})){
  const url=new URL(cutinAssetURL(n,k));assert(fs.statSync(url).size>10000,n+' '+k);
 }
}
console.log('Original cut-in sequence, story-only variants, command authorization passed.');
