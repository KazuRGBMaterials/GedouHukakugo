import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const paths=['boot.js','src/legacy/boot.ts'];
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const old1='回想｜幼いレインを救った四谷吏理は瀕死となり、コールドスリープに入れられた。';
const new1='回想｜バラード家の前で行き倒れた四谷吏理は、幼いレインを救って瀕死となり、コールドスリープに入れられた。';
const old4='街路｜同僚の汚職を背負わされ、ロザは今日、職を失った。制服を返しに行く途中で、妙な男に呼び止められた。';
const new4='街路｜同僚の汚職を背負わされ、ロザは職を失ったばかりだった。制服を返しに行く途中で、妙な男に呼び止められた。';
function readEvents(path){
 const boot=read(path);
 const script=boot.slice(boot.indexOf('const modules={}'),boot.indexOf('// First image-led cuts'));
 const window={location:{href:'https://example.test/v1.7/v1.6.35/index.html'}};
 return JSON.parse(vm.runInNewContext(script+'\nJSON.stringify(data.map(({id,title,events})=>({id,title,events})))',{window,location:window.location,URL,TextEncoder,Blob,Image:class{},document:{}}));
}
for (const path of paths){
 const previous=readEvents('../v1.6.34/'+path);
 const actual=readEvents('./'+path);
 assert.equal(actual.length,15);
 assert.equal(actual.reduce((sum,c)=>sum+c.events.length,0),811);
 assert.deepEqual(actual.slice(0,5).map(c=>c.events.length),[11,39,40,40,54]);
 assert.equal(previous[1].events[35],old1);
 assert.equal(previous[4].events[1],old4);
 previous[1].events[35]=new1;
 previous[4].events[1]=new4;
 assert.deepEqual(actual.slice(0,5),previous.slice(0,5));
 assert(actual[4].events.includes('ロザ｜……昨日首になっちまったんでな。'));
}
function readPublished(path){const window={};vm.runInNewContext(read(path),{window});return JSON.parse(JSON.stringify(window.GEDOU_PUBLISHED));}
for(const path of ['published.js','src/legacy/published.ts']){
 const before=readPublished('../v1.6.34/'+path);
 const after=readPublished('./'+path);
 const row1=before.chapters[1].rows.find(r=>r.text===old1);
 const row4=before.chapters[4].rows.find(r=>r.text===old4);
 assert(row1&&row4);
 row1.text=new1;row4.text=new4;
 assert.deepEqual(after.chapters.slice(0,5),before.chapters.slice(0,5));
}
console.log('First five chapters: exact audited lines and event positions preserved; 811 total runtime events.');
