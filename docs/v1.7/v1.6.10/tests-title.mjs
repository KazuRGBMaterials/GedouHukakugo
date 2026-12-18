// Title cast regression cases (same helper as runtime).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('boot.js','utf8');
const start=source.indexOf('function resolveTitleCast('), end=source.indexOf('let titleCharacters',start);
assert(start>=0&&end>start);
const resolveTitleCast=vm.runInNewContext(source.slice(start,end)+'\nresolveTitleCast;');
const chapters=[{events:['レイン｜おはよう','@地上｜ロザ,那由多｜岩','!ヘルオル｜99｜メイジ,ロザ','暗転｜']}];
const cast=(_c,i)=>i===0?['メイジ','レイン']:[];
const check=(s,e)=>assert.deepEqual(Array.from(resolveTitleCast(chapters,s,cast)),e);
check(null,['メイジ','レイン']);check({c:0,i:0,lost:['レイン']},['メイジ']);check({c:0,i:1,lost:[]},['ロザ','那由多']);check({c:0,i:2,lost:[]},['メイジ','ロザ']);check({c:0,i:4,lost:[]},[]);
console.log('Title cast cases passed');
