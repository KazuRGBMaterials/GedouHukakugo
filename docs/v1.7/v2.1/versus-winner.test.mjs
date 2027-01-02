import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {DUMMY} from './versus-lobby-v19.js';
import {EXTRA_BATTLE_CHARACTERS} from '../v1.6.54/extra-battle-characters.js';
import {winnerResult,makeVersusWinner} from './versus-winner.js';
const roster={player:{character:'那由多',label:'1P'},ally:{character:'コロ',label:'2P'},enemy:{character:'ロザ',label:'3P'}};
assert.equal(winnerResult({field:{phase:'running'},roster}),null);
const f={phase:'finished',p:{player:{hp:0},ally:{hp:2},enemy:{hp:3}}};
assert.equal(winnerResult({rule:'team',roster,field:{...f,winner:'A'}}).rows[0].character,'コロ');
assert.deepEqual(winnerResult({rule:'team',roster,field:{...f,winner:'A'}}).rows.map(r=>r.character),['コロ','那由多']);
assert.equal(winnerResult({rule:'ffa',roster,field:{...f,winner:'enemy'}}).title,'ロザ 優勝');
assert.equal(winnerResult({rule:'duel',roster:{player:roster.player,enemy:roster.enemy},field:{...f,winner:'B'}}).title,'ロザ 勝利');
assert.equal(winnerResult({rule:'ffa',roster,field:{...f,winner:'draw'}}).draw,true);
for(const rule of ['duel','team','ffa'])for(const outcome of ['勝利','敗北','相打ち']){
 const win=outcome==='勝利'?'player':'enemy';
 const result=winnerResult({rule,roster,battle:{phase:'finished',outcome,grid:{versusWinner:win}}});
 assert.equal(result.draw,outcome==='相打ち');
 if(!result.draw)assert.equal(result.rows[0].character,outcome==='勝利'?'那由多':'ロザ');
}
assert.equal(winnerResult({rule:'duel',roster:{player:'那由多',enemy:'ロザ'},finished:true,outcome:'敗北'}).rows[0].character,'ロザ');
class El{constructor(tag,doc){this.tag=tag;this.ownerDocument=doc;this.children=[];this.style={};this.dataset={};this.hidden=true;this.isConnected=true;}append(...n){this.children.push(...n)}replaceChildren(...n){this.children=n}setAttribute(){}remove(){}}
const doc={defaultView:{},createElement(tag){return new El(tag,this)}};
const root=new El('section',doc),bar={offsetHeight:85},banner=makeVersusWinner(root,bar);
const result=winnerResult({rule:'duel',roster:{player:'那由多',enemy:'ロザ'},finished:true,outcome:'勝利'});
banner.show('round1',result);assert.equal(root.hidden,false);assert.equal(root.children[0].textContent,'★  WINNER  ★');assert.equal(root.children[2].children.length,1);assert.equal(root.style.top,'85px');
root.children.at(-1).onclick();assert.equal(root.hidden,true);banner.show('round1',result);assert.equal(root.hidden,true);banner.show('round2',result);assert.equal(root.hidden,false);banner.clear();assert.equal(root.hidden,true);assert.equal(root.children[2].children.length,0);
console.log('PASS versus winner: authoritative results, team, draw, dismiss, rematch');

import {victoryComments,victoryComment} from './versus-victory-comments.js';
import {victoryArt} from './versus-victory-art.js';
// Read the picker roster itself: adding a selectable character must require both a comment and art.
const setup=await readFile(new URL('./versus-fit.html',import.meta.url),'utf8');
const groupsSource=setup.match(/const groups=(\[[\s\S]*?\n\]);/)?.[1];
assert.ok(groupsSource,'versus picker roster declaration missing');
const groups=vm.runInNewContext(groupsSource,{DUMMY,EXTRA_BATTLE_CHARACTERS});
const names=Array.from(groups.flatMap(([,members])=>members));
assert.equal(new Set(names).size,names.length,'duplicate selectable roster entry');
assert.deepEqual(Object.keys(victoryComments).sort(),[...names].sort(),'victory comment roster mismatch');
assert.deepEqual(Object.keys(victoryArt).sort(),[...names].sort(),'victory art roster mismatch');
for(const name of ['ワガハイ','パウロ','鉄牙のガルド','灰掌のヴァルク','蒼眼のリゼル','錆王のバルグ'])assert.ok(names.includes(name),'missing bounty character: '+name);
for(const name of names){assert.ok(victoryComment(name),'empty victory comment: '+name);const art=victoryArt[name];assert.ok(art.src&&art.w>0&&art.h>0,'invalid victory art: '+name);}
assert.notEqual(victoryComment('メイジ','early'),victoryComment('メイジ','burn'));
console.log('PASS '+names.length+' winner comments and art entries match selectable roster');
