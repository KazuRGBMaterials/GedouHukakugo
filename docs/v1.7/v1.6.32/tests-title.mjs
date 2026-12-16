// Title cast regression cases (same helper as runtime).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('boot.js','utf8');
const start=source.indexOf('function resolveTitleCast('), end=source.indexOf('let titleCharacters',start);
assert(start>=0&&end>start);
const {resolveTitleCast,titleRainMasked}=vm.runInNewContext(source.slice(start,end)+'\n({resolveTitleCast,titleRainMasked});');
const chapters=[{events:['レイン｜おはよう','@地上｜ロザ,那由多｜岩','!ヘルオル｜99｜メイジ,ロザ','暗転｜']}];
const cast=(_c,i)=>i===0?['メイジ','レイン']:[];
const check=(s,e)=>assert.deepEqual(Array.from(resolveTitleCast(chapters,s,cast)),e);
check(null,['メイジ','レイン']);check({c:0,i:0,lost:['レイン']},['メイジ']);check({c:0,i:1,lost:[]},['ロザ','那由多']);check({c:0,i:2,lost:[]},['メイジ','ロザ']);check({c:0,i:4,lost:[]},[]);
const duo=['メイジ','レイン'];
for(const c of [2,13,14]){chapters[c]={events:['!アルゲノン｜145｜メイジ｜1｜last']};check({c,i:0,lost:[]},duo);check({c,i:0,lost:['レイン']},duo);}
assert.equal(titleRainMasked(null),false);assert.equal(titleRainMasked({lost:['ロザ']}),false);assert.equal(titleRainMasked({lost:['レイン']}),true);
console.log('Title cast and memory mask cases passed');
