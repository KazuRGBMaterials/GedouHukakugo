import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {nayutaCutinURL} from './nayuta-cutin.js';
const pub=JSON.parse(fs.readFileSync('published.js','utf8').replace(/^window\.GEDOU_PUBLISHED=/,'').trim().replace(/;$/,''));
const chapters=pub.chapters.map(c=>({events:c.rows.map(r=>r.text)}));
const marker=chapters[11].events.findIndex(s=>s.includes('修行へ出ていた那由多が、戦線に戻った。'));
assert.ok(marker>=0);
for(const f of ['boot.js','src/legacy/boot.ts']){
 const s=fs.readFileSync(f,'utf8');
 const gate=s.match(/function nayutaTrainingComplete\([\s\S]*?\n\}/)[0];
 const test=vm.runInNewContext(gate+';nayutaTrainingComplete');
 for(const [progress,answer] of [[{c:5,i:99},false],[{c:10,i:999},false],[{c:11,i:marker-1},false],[{c:11,i:marker},false],[{c:11,i:marker+1},true],[{c:12,i:0},true]]) assert.equal(test(chapters,progress),answer);
 assert.equal(test([],{c:12,i:0}),false);
 assert.ok(s.includes('nayutaTrained:nayutaTrainingComplete(data,state)'));
}
for(const f of ['encounter.html','src/legacy/inline/encounter-4.ts']){
 const s=fs.readFileSync(f,'utf8');
 const gate=s.match(/function nayutaTrained\(\)\{[^\n]+\}/)[0],art=s.match(/function nayutaSkillArt\([\s\S]*?\n\}/)[0];
 const select=s.match(/function selectBattleCutins\([\s\S]*?\n\}/)[0];
 for(const [bridge,trained] of [[{},false],[{nayutaTrained:false},false],[{nayutaTrained:true},true],[{nayutaTrained:true,freeVersus:true},false],[{nayutaTrained:true,revisit:true},false]]){
  const ctx={parent:{shakudo:bridge},actorName:()=> '那由多',battle:{grid:{}},rozaFinalScene:()=>false};
  const choose=vm.runInNewContext(gate+';'+art+';nayutaSkillArt',ctx);
  assert.equal(choose({id:'quick'}),'slap');assert.equal(choose({id:'fire'}),trained?'kyuren':'fox');assert.equal(choose({id:'fire',attack:{area:'blast'}}),null);assert.equal(choose({id:'heavy'}),null);
  const selectCut=vm.runInNewContext(select+';selectBattleCutins',ctx);
  const hit={tick:4,damage:1,from:'player',attack:{id:'quick',color:'yellow'}};
  assert.equal(selectCut([hit],{},4).length,1);assert.equal(selectCut([hit,hit],{},4).length,1);assert.equal(selectCut([{...hit,damage:0}],{},4).length,0);assert.equal(selectCut([{...hit,evading:true}],{},4).length,0);
 }
 assert.ok(s.includes("import(new URL('./nayuta-cutin.js?v=1',location.href).href)"));
 assert.ok(s.includes('preloadNayutaCutins();'));
 assert.ok(s.includes("name:'九煉宝燈'"));
}
const hashes={standing:'a7fab2ec6680bb6ec2f359e77538844b24a4c2ff19389d65504caca99464985c',slap:'1644787e8bd1911418612c5e84a748c1abe6e11ea63ea52aeeb2f3d132f8090e',fox:'7d7807ebac74438704cc0a06135e13b1d8665163b700cdc041bd934ca98b8e01',kyuren:'28261d6a6cf0c172f136abbb32d0e8ed8ec63a89743a395a8332931eb79d764e'};
for(const [key,hash] of Object.entries(hashes))assert.equal(createHash('sha256').update(fs.readFileSync(new URL(nayutaCutinURL(key)))).digest('hex'),hash);
assert.equal(nayutaCutinURL('other'),null);
console.log('Nayuta cut-in, training gates, hit selection and original hashes passed');
