import {readFileSync as read} from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
const boot=read('boot.js','utf8'), source=read('src/legacy/boot.ts','utf8');
for(const code of [boot,source]){
 assert.match(code,/\['素材図鑑','\.\/assets\.html'\]/);
 assert.match(code,/const key='gedou\.shakudo\.story\.1\.7\.v1\.6\.37'/);
 assert.match(code,/read\(\[key,'gedou\.shakudo\.story\.1\.7\.v1\.6\.36'/);
}
const lines=boot.match(/function paintEventSprite\([\s\S]*?\n\}/)[0];
let draw,origin,flip;
const im={naturalWidth:640,naturalHeight:368,complete:true};
const ctx={save(){},restore(){},translate(...v){origin=v},scale(x){flip=x},drawImage(...v){draw=v;}};
const box={ctx,images:{get:()=>im},idleFrame:()=>7};
runInNewContext(lines+"\npaintEventSprite(ctx,'メイジ',100,24,160,219,0,-1);",box);
assert.deepEqual(draw.slice(1,5),[480,184,160,184]);
assert.equal(draw[7],160);assert.equal(draw[8],219);assert.equal(draw[6],-219);assert.deepEqual(origin,[180,243]);assert.equal(flip,-1);
runInNewContext(lines+"\npaintEventSprite(ctx,'レイン',100,24,160,219,0,1);",box);
assert.equal(draw[7],160);assert.equal(draw[8],184);
const {items}=JSON.parse(read('assets-catalog.json','utf8'));
assert(items.some(a=>a.mode==='file'&&a.type==='audio'));
assert(items.some(a=>a.mode==='inline'&&a.label.startsWith('event-mage')&&a.verdict==='selected'));
assert(items.some(a=>a.mode==='chunks'&&a.parts.length===16));
assert(items.some(a=>a.type==='data'&&a.label==='highland-traps.json'));
for(const item of items){
 assert(item.paths.every(p=>!p.split('/').some(s=>['','.','..'].includes(s))));
 assert(item.mode!=='chunks'||item.parts.every(p=>p.endsWith('.b64')));
 assert(item.verdict==='unjudged'||item.verdict==='selected'||item.verdict==='rejected');
}
console.log('Verified title route, save fallback, Mage/other draw geometry, and '+items.length+' asset records.');
const gallery=read('assets-gallery.js','utf8');
const helpers=gallery.slice(gallery.indexOf('function sniff('),gallery.indexOf('async function previewUrl('));
const joined=runInNewContext(helpers+"\nconst bytes=joinChunks(['iVBORw==','DQoaCg==']); [Array.from(bytes),sniff(bytes)];",{atob});
assert.equal(JSON.stringify(joined),JSON.stringify([[137,80,78,71,13,10,26,10],'image/png']));
console.log('Verified concatenation of separately padded Base64 chunks.');
