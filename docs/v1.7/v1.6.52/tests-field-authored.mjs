import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fieldActorFrame,createFieldAuthored,fieldFrameScale} from './field-authored.js';
const m=JSON.parse(readFileSync(new URL('./sprite-art/manifest.json',import.meta.url)));
const names=Object.keys(m.actors);
const facings=['S','SE','E','NE','N','NW','W','SW'];
for(const name of names){
 for(const dir of facings){
  const a=fieldActorFrame(m,name,dir),b=fieldActorFrame(m,name,dir,true,.113);
  assert.strictEqual(a.stand,m.actors[name].facing[dir]);
  assert.equal(b.rigged,m.actors[name].actions.move.facing===dir);
  if(!b.rigged)assert.strictEqual(b.active,a.stand); // never mirror/change true orientation
 }
}
assert.equal(fieldActorFrame(m,'ＣＡＧＥ','E').stand,m.actors.CAGE.facing.E);
assert.equal(fieldActorFrame(m,'コロ','E'),null);
const win={fetch:async()=>({ok:true,json:async()=>m}),Image:class{constructor(){this.complete=true;this.naturalWidth=2000;this.naturalHeight=8000;}}};
const renderer=createFieldAuthored(win);await renderer.ensure();
const draws=[],ctx={save(){},restore(){},drawImage(...args){draws.push(args);}};
assert(renderer.draw(ctx,'ロザ','E',0,100,100,32,45));
assert.equal(draws.length,1);assert.equal(draws[0][1],m.actors['ロザ'].facing.E.x);
assert(renderer.draw(ctx,'ロザ','NE',1,100,100,32,45,.10));
assert.equal(draws.length,3);assert(draws[1][0].src.endsWith('roza-redrawn-stand.webp'));
assert(renderer.draw(ctx,'那由多','S',0,100,100,32,45,null,{seated:true}));
assert.equal(draws.length,5);
assert.equal(renderer.draw(ctx,'メイ','S',0,100,100,32,45),false); // original character-specific fallback remains
assert.equal(fieldActorFrame(m,'ＣＡＧＥ','E').name,'CAGE');
assert.equal(fieldFrameScale('那由多',45)*83,38);
assert.equal(fieldFrameScale('レイン',45)*98,45);
for(const a of names.filter(a=>a!=='メイジ'&&a!=='那由多')){
 assert(fieldFrameScale(a,45)>45/116);
 assert.equal(fieldFrameScale(a,90),2*fieldFrameScale(a,45));
}
console.log('12 cast × 8 directions, same battle cells, genuine movement tracks, alternate gait and carried pose.');
