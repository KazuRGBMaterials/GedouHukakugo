// Existing game soundtrack only. A network round stores the chosen track ID,
// never a URL or client-local random result.
import {bossScore,renderBossWave} from '../v1.4/battle-music.js';
import {scoreNames,scoreFor,scoreURL} from '../v1.4/field-music.js';
export const versusMusicModes=Object.freeze([
 ['p1','1Pキャラのテーマ'],['p2','2Pキャラのテーマ'],['random','ランダム（戦闘曲のみ）'],['manual','任意選択（全曲）'],['random-all','ランダム（全曲）']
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
 {id:'versus-select',label:'対戦キャラ選択',file:'./versus-select-theme.mp3?v=selectmusic1230'},
 ...[['title','タイトル'],['opening','序章'],['tension','緊迫'],['warmth','団欒'],['reflection','回想'],['finale','終章'],['festival','夏祭り'],['humming','鼻歌のメロディ']].map(([cue,label])=>({id:'story-'+cue,label,storyCue:cue})),
 {id:'author-slow',label:'作者曲・スロー',author:'slow'},
 {id:'author-fast',label:'作者曲・ファスト',author:'fast'},
 {id:'opening-montage',label:'オープニング映像・使用曲',file:'../v1.6.54/opening-assets/b007-opening-arranged.m4a'},
 {id:'lab-recording',label:'ラボ・作者曲録音版',file:'../v1.6.54/author-lab-120.m4a'},
 {id:'wasteland-wind',label:'荒野の風（帰還・地平線）',file:'./wasteland-wind.mp3?v=1227mix2'},
 {id:'bad-ending-wind',label:'滅びの風（バッドエンド・オルガン）',file:'./bad-ending-wind-organ.mp3?v=1227mix2'},
 {id:'shrine',label:'Veiled Shrine（既存曲）',file:'../assets/audio/veiled-shrine-loop.wav'},
 ...scoreNames.filter(name=>scoreFor(name)).map(name=>({id:'field-'+scoreFor(name).id,label:name==='一本道・百の影'?name+'（旧フィールド曲）':name,fieldName:name})),
 // This sound-test alias uses the same master recording as the battle theme.
 {id:'hundred-shadows-field',label:'影の戦列（一本道・百の影）',file:'./hundred-shadows.mp3?v=1227'},
 // Append only: existing network music packet indexes stay unchanged.
 {id:'wagahai-character',label:'ワガハイ：風来の口笛',file:'./wagahai-character-theme.mp3?v=wagahai0101'},
 {id:'wagahai-battle',label:'ワガハイ：風来剣戟（戦闘）',file:'./wagahai-battle-theme.mp3?v=wagahai0101'},
 // Sound-test catalog additions. Append-only keeps established network packet IDs stable.
 {"id":"humming-instrumental","label":"鼻歌のメロディ（楽器版）","file":"./author-humming-instrumental.mp3?v=allmusic0101"},
 {"id":"gentle-adventure","label":"やさしい冒険（BGM編曲）","file":"./author-gentle-adventure.mp3?v=allmusic0101"},
 {"id":"dash-arrangement","label":"疾走（BGM編曲）","file":"./author-dash-arrangement.mp3?v=allmusic0101"},
 {"id":"humming-fm","label":"鼻歌（FM音源風）","file":"./humming-fm-theme.mp3?v=allmusic0101"},
 {"id":"humming-original","label":"鼻歌のメロディ（旧録音版）","file":"./humming_melody.mp3?v=allmusic0101"},
 {"id":"author-lab-slow","label":"作者曲・ラボ スロー（録音版）","file":"./kasu001_lab_slow.mp3?v=allmusic0101"},
 {"id":"author-original","label":"作者曲・原曲（録音版）","file":"./kasu001_original.mp3?v=allmusic0101"},
 {"id":"saredo-battle","label":"されど空の深さ（戦闘アレンジ）","file":"./06_saredo_sora_no_fukasa_battle_v03.mp3?v=allmusic0101"},
 {"id":"saredo","label":"されど空の深さ","file":"./06_saredo_sora_no_fukasa.mp3?v=allmusic0101"},
 {"id":"nayuta-return","label":"那由多帰還","file":"./05_nayuta_kikan.mp3?v=allmusic0101"},
 {"id":"shikakusha","label":"資格者一名","file":"./04_shikakusha_ichimei.mp3?v=allmusic0101"},
 {"id":"chourou","label":"長老の原譜","file":"./03_chourou_no_genpu.mp3?v=allmusic0101"},
 {"id":"shakudou-run","label":"灼道・疾走","file":"./02_shakudou_shissou.mp3?v=allmusic0101"},
 {"id":"hai-no-junrei","label":"灰の巡礼","file":"./01_hai_no_junrei.mp3?v=allmusic0101"},
 {"id":"opening-original","label":"オープニング原曲（旧版）","file":"../v1.6.54/opening-assets/b007.m4a"},
 {"id":"rain-finale-v3","label":"ラストバトル（旧版・V3）","file":"./rain-finale-theme-v3.mp3?v=allmusic0101"},
 {"id":"rain-finale-original","label":"ラストバトル（初期録音版）","file":"../v1.6.55/rain-finale-theme.mp3"},
 {id:'calamity-blade',label:'災厄の懐刀：帰る場所なき意志',file:'./calamity-blade-theme.ogg?v=calamity0102',fallback:'./calamity-blade-theme.mp3?v=calamity0102'},
 // Append only: existing network packet coordinates must not move.
 {id:'story-finale-musicbox',label:'終章（オルゴール版）',file:'./epilogue-music-box-0103.mp3?v=musicbox0103'},
].map(Object.freeze));
const byId=new Map(versusTracks.map(t=>[t.id,t]));
export const battleTrackIds=Object.freeze(['normal','mid','hellor','cage','nanashi','pierrot','nayuta','six','algenon','rain-finale','wagahai-battle','saredo-battle','rain-finale-v3','rain-finale-original','calamity-blade']);
// All listed musical tracks, not sound effects. Keep the alias manually selectable,
// but do not double-weight the same audio in the all-song random pool.
export const allRandomTrackIds=Object.freeze(versusTracks.filter(t=>t.id!=='hundred-shadows-field').map(t=>t.id));
// RTDB intent coordinates remain bounded to 0..30; extend through existing seat tokens.
export const musicTrackPages=Object.freeze(['','player','ally','ally2','ally3','enemy','enemy2','enemy3','enemy4']);
export function musicTrackPacket(id){const i=versusTracks.findIndex(t=>t.id===id);return i<0?null:{y:i%31,target:musicTrackPages[Math.floor(i/31)]};}
export function trackFromPacket(y,target=''){const page=musicTrackPages.indexOf(target);return Number.isInteger(y)&&y>=0&&y<=30&&page>=0?versusTracks[page*31+y]?.id??null:null;}
const themes=Object.freeze({'災厄の懐刀':'calamity-blade','ワガハイ':'wagahai-battle','メイジ':'mage','レイン':'rain','タチバナ':'tachibana','ロザ':'roza','那由多':'nayuta','ヘルオル':'hellor','ＣＡＧＥ':'cage','CAGE':'cage','ナナシ':'nanashi','ピエロ':'pierrot','アルゲノン':'algenon','六幹部':'six','幹部1':'six','幹部2':'six','幹部3':'six','幹部4':'six','幹部5':'six'});
export const validMusicMode=m=>versusMusicModes.some(([id])=>id===m)?m:'random';
export const validMusicTrack=id=>byId.has(id)?id:'normal';
export function charTheme(name){return themes[name]||'normal';}
export function resolveVersusMusic({musicMode='random',musicChoice='normal'}={},roster={},rule='duel',ids=Object.keys(roster),random=Math.random){
 const mode=validMusicMode(musicMode),character=id=>typeof roster[id]==='string'?roster[id]:roster[id]?.character;
 if(mode==='manual')return validMusicTrack(musicChoice);
 if(mode==='p1')return charTheme(character(ids[0]||'player'));
 if(mode==='p2')return charTheme(character(rule==='ffa'?ids[1]:'enemy'));
 const pool=mode==='random-all'?allRandomTrackIds:battleTrackIds;
 return pool[Math.max(0,Math.min(pool.length-1,Math.floor(random()*pool.length)))];
}
const cached=new Map();
export async function musicFor(id){
 const track=byId.get(validMusicTrack(id));
 if(cached.has(track.id))return cached.get(track.id);
 let url;
 try{
  if(track.score)url=URL.createObjectURL(new Blob([renderBossWave(bossScore(track.score,track.special))],{type:'audio/wav'}));
  else if(track.storyCue)url=URL.createObjectURL(new Blob([window.GedouStoryMusic.makeTestWave(track.storyCue)],{type:'audio/wav'}));
  else if(track.fieldName)url=scoreURL(scoreFor(track.fieldName),window);
  else if(track.author)url=await window.GedouAuthorMusic.prepare(track.author);
  else url=new URL(track.fallback&&typeof document!=='undefined'&&!document.createElement('audio').canPlayType('audio/ogg; codecs=vorbis')?track.fallback:track.file,import.meta.url).href;
  if(!url)throw Error('音源なし');
 }
 catch{url=new URL('../battle/battle-loop.wav',import.meta.url).href;}
 const out=Object.freeze({id:track.id,label:track.label,url});
 cached.set(track.id,out);return out;
}
