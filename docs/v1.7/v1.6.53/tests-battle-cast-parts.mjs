import test from 'node:test';import assert from 'node:assert/strict';
import {namedBody,battlePartFrame,namedBattleParts} from './battle-cast-parts.js';
import {walkPixels} from './battle-body-bank.js';
const order=['skin','eyes','clothes','hair','accessories'];
test('the three requested actors use distinct, cached eight-direction five-layer sheets',()=>{
 assert(namedBattleParts.length>=48);
 const samples=['ロザ','レイン','那由多'].map(name=>{
  const a=namedBody(name);
  assert.deepEqual(a.order,order);assert.deepEqual(a.directionFrames,[0,1,2,3,4,5,6,7]);
  assert.deepEqual([a.width,a.height,a.columns,a.rows],[40,56,4,2]);
  for(const layer of order){
   const svg=decodeURIComponent(a.layers[layer].split(',')[1]);
   assert(svg.includes('viewBox="0 0 160 112"'));
   assert.equal((svg.match(/<g transform="translate/g)||[]).length,8);
  }
  assert.strictEqual(namedBody(name),a);
  const walk=battlePartFrame(name,'move',1,a);
  assert.deepEqual(walk.order.slice(0,5),order);
  assert.notEqual(walk.layers.clothes,a.layers.clothes);
  const attack=battlePartFrame(name,'heavy',2,a,()=>({layers:{motion:'data:image/svg+xml,fixture'}}));
  assert.equal(attack.artName,name);assert.equal(attack.order.length,6);assert(attack.layers.motion);
  assert.strictEqual(battlePartFrame(name,'heavy',3,a),a);
  return a.layers.hair;
 });
 assert.equal(new Set(samples).size,3);
});
test('retains unique originals and does not pass off unverified characters as an approved generic sprite',()=>{
 for(const n of ['メイジ','ネームレス','ＣＡＧＥ','巨大魔法機械','ヴィクトール','テイマー','キスケ','狭間の敵'])assert.equal(namedBody(n),null,n);
 assert.equal(namedBody('アルゲノン',0,3),null);assert(namedBody('アルゲノン'));
 for(const n of ['クロイツ','シス','ジェド','ヨシト','エマ','リタ','モブル','モスキ','ガンマ'])assert(namedBody(n),n);
});
test('Nayuta keeps child proportions and the source body changes with direction',()=>{
 const top=name=>walkPixels(name,0,0).findIndex(r=>r.some(Boolean));
 assert(top('那由多')>top('ロザ')+5);
 assert.notDeepEqual(walkPixels('レイン',0,0),walkPixels('レイン',4,0));
});
