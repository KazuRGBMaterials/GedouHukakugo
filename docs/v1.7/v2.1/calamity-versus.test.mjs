import assert from 'node:assert/strict';
import fs from 'node:fs';
import {versusTracks,battleTrackIds,allRandomTrackIds,musicTrackPacket,trackFromPacket,resolveVersusMusic} from './versus-music.js';
import {makeField,advanceField} from './versus-arena-engine.js';
import {resolveVersusPower} from './versus-story-power.js';
const KA='災厄の懐刀',track='calamity-blade';
const musicBox='story-finale-musicbox';assert.equal(versusTracks.at(-2).id,track);assert.equal(versusTracks.at(-1).id,musicBox);assert.ok(allRandomTrackIds.includes(musicBox)&&!battleTrackIds.includes(musicBox));
assert.equal(resolveVersusMusic({musicMode:'manual',musicChoice:musicBox}),musicBox);
assert.equal(resolveVersusMusic({musicMode:'random-all'}, {},'duel',[],()=>.999999),musicBox);
assert.ok(battleTrackIds.includes(track)&&allRandomTrackIds.includes(track));
for(const {id} of versusTracks){const p=musicTrackPacket(id);assert.equal(trackFromPacket(p.y,p.target),id);}
for(const mode of ['p1','p2','manual','random']){
 const r={player:mode==='p1'?KA:'ロザ',enemy:mode==='p2'?KA:'ロザ'};
 assert.equal(resolveVersusMusic({musicMode:mode,musicChoice:track},r,'duel',['player','enemy'],()=>.999999),track);
}
assert.equal(resolveVersusPower(KA,{mode:'story',variant:'burn'}).hp,500);
assert.equal(resolveVersusPower(KA,{mode:'manual',hp:120}).hp,120);
assert.ok(globalThis.GedouMageProgression.strength(KA,'burn')>4);
globalThis.window=globalThis;globalThis.Image=class {};globalThis.location={href:'https://example.invalid/versus-fit.html'};
await import('./detailed-combat-art.js');
const art=globalThis.GedouDetailedCombatArt;
assert.ok(art.actorFor(KA));assert.match(art.skill(KA,'magePierce').cutin,/calamity-blade-pierce/);
for(const d of ['S','SE','E','NE','N','NW','W','SW'])for(const a of ['quick','heavy','fire','extra:magePierce','guard','hit','down','dodge','move','rush','charge'])for(const t of [0,50,100,200,350,550]){
 const f=art.extraFrame(KA,a,d,t)||art.npcFrame(KA,a,d,t);assert.ok(f.x>=0&&f.y>=0&&f.x+f.w<=1024&&f.y+f.h<=432);
}
for(const kind of ['punch','low','fan','beam','rush']){
 const rows={player:{character:KA,uid:'offline',variant:'burn',hp:500},enemy:{character:'ロザ',uid:'offline2',hp:500}};
 const f=makeField(rows,'duel',{width:680,height:400,walls:[],spawn:{player:{x:100,y:200},enemy:{x:145,y:200}}});
 advanceField(f,rows,{player:{actions:[{kind,d:0}],dx:0,dy:0},enemy:{actions:[],dx:0,dy:0}});
 assert.ok(f.storyEvents.some(x=>x.kind===kind));
 for(let i=0;i<25&&f.phase==='running';i++)advanceField(f,rows,{player:{actions:[],dx:0,dy:0},enemy:{actions:[],dx:0,dy:0}});
 assert.ok(f.p.enemy.hp<500,kind);
}
const html=fs.readFileSync(new URL('./versus-fit.html',import.meta.url),'utf8');
assert.match(html,/name!==DUMMY&&name!=='災厄の懐刀'/);assert.match(html,/裏ボス・手動選択専用/);
assert.match(fs.readFileSync(new URL('./sound-test.js',import.meta.url),'utf8'),/add\('battle',track\('calamity-blade'/);
console.log('Calamity Blade roster, music packets, authored poses and FIELD moves OK.');
