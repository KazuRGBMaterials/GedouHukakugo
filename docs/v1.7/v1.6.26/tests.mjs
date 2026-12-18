import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8'),w={};const context=vm.createContext({window:w});
for(const f of ['direction.js','travel.js','scenario-schema.js','published.js'])new vm.Script(read(f),{filename:f}).runInContext(context);
const data=w.GedouScenario.validate(w.GEDOU_PUBLISHED);
assert.equal(data.chapters.flatMap(c=>c.rows).length,811);
const row=data.chapters[1].rows[0];row.direction=w.GedouDirection.normalize({before:3000,bgm:'humming',bgmHold:true,picture:'party',pictureHold:true});
assert.equal(w.GedouScenario.validate(JSON.parse(JSON.stringify(data))).chapters[1].rows[0].direction.bgm,'humming');
assert.equal(w.GedouDirection.resolve([row.direction,{}],1,'bgm').bgm,'humming');
assert.throws(()=>w.GedouDirection.normalize({before:10001}));
assert.throws(()=>w.GedouScenario.validate({schema:'bad'}));
const chapters=data.chapters.map(c=>({...c,events:c.rows.map(r=>r.text)}));
assert.equal(w.GedouTravel.allowed({c:11,i:35},chapters).length,12);
assert.equal(w.GedouTravel.allowed({c:12,i:0},chapters).length,0);
const manifest=JSON.parse(read('build-manifest.json'));
for(const s of manifest.scripts){const code=read(s.output);if(!/^\s*(?:import|export)\s/m.test(code))new vm.Script(code,{filename:s.output});}
for(const p of manifest.pages)assert(!read(p.output).includes('<!-- TS_INLINE:'));
console.log('Runtime contract tests passed; 811 events, travel, media and JSON.');

// Real system substitutions with no DOM, network or browser storage.
const G=new vm.Script(read('director.js')+'\nGedouCore;').runInContext(vm.createContext({}));
const events=[],memory=new Map();
const D=G.createGame({host:{mount:(frame,bridge,url)=>events.push(['mount',url]),unmount:()=>events.push(['unmount'])},assets:{scene:r=>r.kind+':'+r.event[0],picture:id=>'pic/'+id,character:n=>n,portrait:n=>n,standing:n=>n,fieldFrame:n=>n},audio:{update:(...x)=>events.push(['audio',...x]),retry(){},pause(){}},storage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},migrate:x=>x,validate:x=>!!x?.c});
const a={},b={};D.open({kind:'field',chapter:1,event:['lab']},{},a);D.open({kind:'battle',chapter:2,event:['enemy']},{},b);
assert.equal(D.isCurrent(a),false);assert.equal(D.isCurrent(b),true);assert.equal(events[1][0],'unmount');
D.music.select({cue:'humming',volume:.42},true);D.saves.write('a',{c:1});assert.equal(D.saves.read(['missing','a']).c,1);assert.equal(D.dialogue.picture('party'),'pic/party');
D.close();assert.equal(D.isCurrent(b),false);console.log('DI contract tests passed.');
