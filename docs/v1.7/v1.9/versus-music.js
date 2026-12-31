// Existing game soundtrack only. A network round stores the chosen track ID,
// never a URL or client-local random result.
import {bossScore,renderBossWave} from '../v1.4/battle-music.js';
export const versusMusicModes=Object.freeze([
 ['p1','1Pキャラのテーマ'],['p2','2Pキャラのテーマ'],['random','ランダム'],['manual','任意選択']
]);
export const versusTracks=Object.freeze([
 {id:'normal',label:'通常戦闘',file:'../battle/battle-loop.wav'},
 {id:'mage',label:'メイジ：受け継ぐ意志',file:'./mage-character-theme.mp3?v=charthemes1230'},
 {id:'rain',label:'レイン：蒼穹へ、灯を抱いて',file:'./rain-character-theme.mp3?v=charthemes1230'},
 {id:'tachibana',label:'タチバナ：間合いの極致',file:'./tachibana-character-theme.mp3?v=charthemes1230'},
 {id:'roza',label:'ロザ：焔の奥のぬくもり',file:'./nayuta-duel-theme.mp3?v=1226'},
 {id:'nayuta',label:'那由多：狐火の花',file:'./nayuta-fox-fire.mp3?v=1227'},
 {id:'hellor',label:'ヘルオル',score:'ヘルオル',special:'hellor'},
 {id:'cage',label:'ＣＡＧＥ：鉄の戒律',file:'./cage-march-theme.mp3?v=1226'},
 {id:'nanashi',label:'ナナシ：名もなき者の祭儀',file:'./nanashi-ritual-theme.mp3?v=1226'},
 {id:'pierrot',label:'ピエロ：夜の回転木馬',file:'./pierrot-nightmare-theme.mp3?v=1226'},
 {id:'six',label:'百の影・六幹部：影の戦列',file:'./hundred-shadows.mp3?v=1227'},
 {id:'algenon',label:'アルゲノン：十二星の残火',file:'./algenon-finale-theme-long.mp3?v=1226'},
 {id:'rain-finale',label:'ラストバトル（私たちの世界）',file:'./rain-finale-theme-v4-leadin.mp3'},
 {id:'rain-rescue',label:'レイン救出：空の深さを知る',file:'./rain-rescue-theme.mp3?v=1226'},
 {id:'mid',label:'中ボス',score:'那由多',special:''},
 {id:'roza-comedy',label:'ロザ：震える勇者の足音（ギャグ）',file:'./roza-hero-theme.mp3?v=1226'},
 {id:'versus-select',label:'対戦キャラ選択',file:'./versus-select-theme.mp3?v=selectmusic1230'}
].map(Object.freeze));
const byId=new Map(versusTracks.map(t=>[t.id,t]));
const themes=Object.freeze({'メイジ':'mage','レイン':'rain','タチバナ':'tachibana','ロザ':'roza','那由多':'nayuta','ヘルオル':'hellor','ＣＡＧＥ':'cage','CAGE':'cage','ナナシ':'nanashi','ピエロ':'pierrot','アルゲノン':'algenon','六幹部':'six','幹部1':'six','幹部2':'six','幹部3':'six','幹部4':'six','幹部5':'six'});
export const validMusicMode=m=>versusMusicModes.some(([id])=>id===m)?m:'random';
export const validMusicTrack=id=>byId.has(id)?id:'normal';
export function charTheme(name){return themes[name]||'normal';}
export function resolveVersusMusic({musicMode='random',musicChoice='normal'}={},roster={},rule='duel',ids=Object.keys(roster),random=Math.random){
 const mode=validMusicMode(musicMode),character=id=>typeof roster[id]==='string'?roster[id]:roster[id]?.character;
 if(mode==='manual')return validMusicTrack(musicChoice);
 if(mode==='p1')return charTheme(character(ids[0]||'player'));
 if(mode==='p2')return charTheme(character(rule==='ffa'?ids[1]:'enemy'));
 const pool=versusTracks.filter(t=>!['roza-comedy','versus-select'].includes(t.id));
 return pool[Math.max(0,Math.min(pool.length-1,Math.floor(random()*pool.length)))].id;
}
const cached=new Map();
export function musicFor(id){
 const track=byId.get(validMusicTrack(id));
 if(cached.has(track.id))return cached.get(track.id);
 let url;
 try{url=track.score?URL.createObjectURL(new Blob([renderBossWave(bossScore(track.score,track.special))],{type:'audio/wav'})):new URL(track.file,import.meta.url).href;}
 catch{url=new URL('../battle/battle-loop.wav',import.meta.url).href;}
 const out=Object.freeze({id:track.id,label:track.label,url});
 cached.set(track.id,out);return out;
}
