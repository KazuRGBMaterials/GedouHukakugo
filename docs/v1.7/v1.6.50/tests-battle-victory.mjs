import assert from 'node:assert/strict';
import {continuationLabel,victoryMood,victoryHeading} from './battle-victory.js';
import {spriteActor,spriteAction} from './battle-sprite-deck.js';
import {readFileSync} from 'node:fs';
const team=['player','ally','ally2'],foes=['enemy','enemy2'];
const state={phase:'finished',outcome:'勝利',player:{hp:50},ally:{hp:50},ally2:{hp:50},enemy:{hp:0}};
assert.equal(continuationLabel,'To Be Continued');
assert.equal(victoryMood(state,'player',team,foes),'cheer');
assert.equal(victoryMood({...state,ally:{hp:0}},'player',team,foes),'quiet');
assert.equal(victoryMood({...state,ally:{hp:0}},'ally',team,foes),'');
assert.equal(victoryMood({...state,phase:'running'},'player',team,foes),'');
assert.equal(victoryMood({...state,outcome:'中枢停止'},'player',team,foes),'quiet');
assert.equal(victoryMood({...state,outcome:'相打ち'},'player',team,foes),'');
assert.equal(victoryMood({...state,outcome:'敗北',enemy:{hp:30}},'enemy',team,foes,{competition:true}),'cheer');
assert.equal(victoryMood({...state,grid:{versusMode:'ffa',versusWinner:'ally'}},'ally',team,foes,{competition:true}),'cheer');
assert.equal(victoryMood({...state,grid:{versusMode:'ffa',versusWinner:'ally'}},'player',team,foes,{competition:true}),'');
const manifest=JSON.parse(readFileSync(new URL('./sprite-art/manifest.json',import.meta.url)));
for (const name of ['ロザ','那由多','レイン','メイジ']){
 const heading=victoryHeading(name),dir=heading.x<0?'W':'E';
 const info=spriteAction(spriteActor(manifest,name).actor,'victory',dir);
 assert(info.hold&&info.frames.length>=4,name);
 assert(info.frames.every(f=>f.file.includes('victory')&&f.ms>=16));
}
console.log('Victory/quiet/KO/continuation, all four held sprite animations, duel and FFA rules checked.');
