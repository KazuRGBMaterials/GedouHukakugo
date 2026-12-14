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
