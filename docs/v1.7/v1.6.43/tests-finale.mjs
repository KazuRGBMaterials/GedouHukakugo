import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {isFinalClash,hearingStage,memories,makeMonitor} from './finale.js';
import {createBattleAudio} from './finale-audio.js';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
const attack=(color,targets)=>({command:{color},targets});
const pair=(a,b)=>new Map([['player',a],['enemy',b]]);
assert.equal(isFinalClash(pair(attack('red',['enemy']),attack('red',['player']))),true);
for(const input of [new Map(),pair(attack('red',[]),attack('red',['player'])),pair(attack('red',['enemy']),attack('blue',['player']))])
 assert.equal(isFinalClash(input),false);
let v=0,since=0;const stages=[];
for(let t=1;t<=14;t++){const n=hearingStage(v,t,100,100,since);if(n!==v){v=n;since=t;stages.push([t,v]);}}
assert.deepEqual(stages,[[3,1],[6,2],[10,3]]);
assert.equal(hearingStage(0,3,5,100,0),1);
assert.equal(hearingStage(1,4,5,100,3),1);
assert.equal(hearingStage(2,9,5,100,6),3);
const fakeDocument={createElement(){return {children:[],setAttribute(){},append(...nodes){this.children.push(...nodes);}}}};
const card=makeMonitor(fakeDocument);assert.equal(card.skip.textContent,'戦闘へ戻る');
for(let i=0;i<memories.length;i++){card.show(i);assert.match(card.node.children[2].innerHTML,/<svg.*role="img"/);assert.equal(card.node.children[3].textContent,memories[i][1]);}
const gainWrites=[],panWrites=[];let connections=0;
const g=()=>({cancelScheduledValues(){},setTargetAtTime(v){gainWrites.push(v);}});
const n=()=>({connect(){connections++;}});
globalThis.window={AudioContext:class {
 constructor(){this.currentTime=0;this.sampleRate=12;this.state='running';this.destination={};}
 createGain(){return {...n(),gain:g()};}
 createStereoPanner(){return {...n(),pan:{cancelScheduledValues(){},setTargetAtTime(v){panWrites.push(v);}}};}
 createMediaElementSource(){return n();}
 createBuffer(){return {getChannelData:()=>new Float32Array(6)};}
}};
globalThis.document={hidden:false,getElementById(){return null;}};
const music={src:'example.wav',paused:true,play(){this.paused=false;},pause(){this.paused=true;},addEventListener(){}};
const a=createBattleAudio(music);a.unlock();a.setMusic(true);assert(!music.paused);
for(const s of [1,2,3,0])a.setPerspective(s);
assert.deepEqual(gainWrites,[1,.82,.72,.0001,1]);assert.deepEqual(panWrites,[0,-.97,-.97,-.97,0]);assert(connections>=4);
a.setEnabled(false);assert(music.paused);

const story=(p)=>{
 const src=read(p);const part=src.slice(src.indexOf('const modules={}'),src.indexOf('// First image-led cuts'));
 const window={location:{href:'https://example.test/v1.7/v1.6.38/index.html'}};
 return JSON.parse(vm.runInNewContext(part+'\nJSON.stringify(data)',{window,location:window.location,URL,TextEncoder,Blob,Image:class{},document:{}}));
};
for(const f of ['boot.js','src/legacy/boot.ts']){
 const src=read(f);
 assert.match(src,/const key='gedou\.shakudo\.story\.1\.7\.v1\.6\.38'/);
 assert.match(src,/read\(\[key,'gedou\.shakudo\.story\.1\.7\.v1\.6\.37'/);
 assert.match(src,/手を振る姿が、火の奥へ消えていった/);
 assert.match(src,/if\(last&&state\.lost\.includes\('レイン'\)\)showBurnedRain\(\)/);
 const now=story(f), prior=story('../v1.6.37/'+f);
 assert.equal(now.reduce((n,c)=>n+c.events.length,0),811);
 assert.deepEqual(now,prior);
}
for(const f of ['encounter.html','src/legacy/inline/encounter-4.ts']){
 const src=read(f);
 assert.match(src,/finalMonitorTick=tick/);assert.match(src,/isFinalDuel\(parent\.shakudo\)/);
 assert.match(src,/resetHearing\(\)/);assert.match(src,/return 'ブーンサテライツ'/);
 assert.match(src,/if\(cutinActive\)return;\s+stepBattle\(\)/);
}
console.log('Finale checks passed: mutually in-range red attacks, six illustrated frames, audio fade/pan/reset/mute, old save and all 811 events preserved.');
