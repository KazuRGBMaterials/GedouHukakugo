// Run with Node 22+: node tests/stability-20261226-field.mjs
// No Firebase/DOM or player save data is needed.
import assert from 'node:assert/strict';
globalThis.window=globalThis;
const root='../docs/v1.7/v1.6.56/';
const {makeField,advanceField}=await import(root+'versus-arena-engine.js');
const {sharedSkills}=await import(root+'versus-story-skills.js');
const {createFieldStoryBodies}=await import(root+'field-story-bodies.js');
const roster={player:{uid:'a'},enemy:{uid:'b'}};
const make=(a,b)=>makeField({player:{character:a,hp:100,uid:'a'},enemy:{character:b,hp:100,uid:'b'}},'team',{walls:[],width:680,height:400,spawn:{player:{x:100,y:200},enemy:{x:240,y:200}}});
const f=make('ロザ','テストダミー');
advanceField(f,roster,{player:{actions:[{kind:'fire4',d:0}]}});
for(let i=0;i<6;i++)advanceField(f,roster,{});
assert.equal(f.p.enemy.hp,70);
assert.equal(f.storyEvents.find(x=>x.kind==='fireStop')?.castId,f.storyEvents[0].id);
const rain=make('レイン','テストダミー');
rain.p.player.wait=7;
advanceField(rain,roster,{player:{actions:[{kind:'shot',d:0},{kind:'barrier',d:0}]}});
assert.equal(rain.p.player.barrier.bp,20);
assert.equal(rain.p.player.wait,6);
const ghost=sharedSkills(make('ロザ','テストダミー'),{visualOnly:true});
ghost.cast('player','fire',0,null,1.4,1,52);
assert.equal(ghost.busy(),true);
ghost.stopFire('player',52);
assert.equal(ghost.busy(),false);
class ImageStub{constructor(){this.complete=true;this.naturalWidth=512;this.naturalHeight=288;}}
const art=createFieldStoryBodies({Image:ImageStub});
let calls=[];
const ctx={save(){},restore(){},drawImage(...args){calls.push(args)}};
for(const n of ['アンジェ','パッツェ'])for(const dir of ['S','SE','E','NE','N','NW','W','SW']){
 calls=[];assert.equal(art.draw(ctx,n,dir,1,0,0,44,62,.15),true);assert.ok(calls.length);
 for(const [im,x,y,w,h] of calls)assert.ok(x>=0&&y>=0&&x+w<=512&&y+h<=288);
}
console.log('Field fire hit/guest stop, barrier cooldown, and 16 direction render tests passed.');
