import {bossScore,renderBossWave} from '../v1.4/battle-music.js';
import {scoreNames,scoreFor,scoreURL} from '../v1.4/field-music.js';
import {createBattleAudio,victoryFanfare} from '../v1.6.54/battle-audio.js';
const $=id=>document.getElementById(id),player=$('player'),empty=new Audio(),se=createBattleAudio(empty,{victoryEffect:victoryFanfare});
const wav=bytes=>URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
const generated=new Map(),active=new Set();let selected=null,current=null,token=0;
const describe=(s,bad=false)=>{$('now').textContent=s;$('now').classList.toggle('error',bad)};
const volume=()=>Number($('volume').value)/100,seVolume=()=>Number($('se-volume').value)/100;
player.volume=volume();player.loop=true;se.setVolume(seVolume());
const activeLoop=()=>selected&&current===selected.id&&selected.loopRange&&$('loop').checked?selected.loopRange:null;
function syncLoop(){player.loop=$('loop').checked&&!activeLoop();}
function loopPosition(){const range=activeLoop();if(!range||player.paused||player.currentTime<range.end)return;try{player.currentTime=range.start+(player.currentTime-range.end)%(range.end-range.start)}catch{}}
player.addEventListener('timeupdate',loopPosition);
function stopEffects(){se.stopEffects();for(const a of active){a.pause();a.removeAttribute('src');}active.clear()}
function halt(rewind){token++;player.pause();if(rewind)try{player.currentTime=0}catch{}stopEffects();}
async function playTrack(track){
 if(!track)return;selected=track;$('play').disabled=false;
 const owner=++token;player.pause();describe('読込中：'+track.label);try{
  const source=generated.get(track.id)||await track.source();if(owner!==token){if(track.owned&&source.startsWith('blob:')&&!generated.has(track.id))URL.revokeObjectURL(source);return}
  if(track.owned)generated.set(track.id,source);if(current!==track.id){player.src=source;current=track.id}
  syncLoop();player.volume=volume();await player.play();if(owner!==token){if(!selected||current!==selected.id)player.pause();return}describe('再生中：'+track.label);
 }catch(e){if(owner===token)describe('再生できません：'+track.label+'（'+e.message+'） 再生ボタンで再試行できます。',true)}
}
function track(id,label,source,owned=false,loopRange=null){return{id,label,source,owned,loopRange}}
function add(group,t){const b=document.createElement('button');b.textContent=t.label;b.onclick=()=>{for(const old of document.querySelectorAll('button[data-track]'))old.classList.remove('selected');b.classList.add('selected');playTrack(t)};b.dataset.track=t.id;$(group).append(b)}
for(const [id,label] of [['title','タイトル'],['opening','序章'],['tension','緊迫'],['warmth','団欒'],['reflection','回想'],['finale','終章'],['humming','鼻歌のメロディ']])add('story',track('story-'+id,label,()=>wav(window.GedouStoryMusic.makeTestWave(id)),true));
for(const [kind,label] of [['slow','作者曲・スロー'],['fast','作者曲・ファスト']])add('story',track('author-'+kind,label,()=>window.GedouAuthorMusic.prepare(kind)));
add('story',track('rain-rescue','空の深さを知る（レイン救出）',()=>new URL('./rain-rescue-theme.mp3?v=1226',location.href).href));
add('story',track('roza-hero','震える勇者の足音（ロザ）',()=>new URL('./roza-hero-theme.mp3?v=1226',location.href).href));
add('battle',track('normal','通常戦闘',()=>new URL('../battle/battle-loop.wav',location.href).href));
add('battle',track('mid','中ボス',()=>wav(renderBossWave(bossScore('那由多',''))),true));
add('battle',track('hellor','ヘルオル',()=>wav(renderBossWave(bossScore('ヘルオル','hellor'))),true));
add('battle',track('cage-march','鉄の戒律（ＣＡＧＥ戦）',()=>new URL('./cage-march-theme.mp3?v=1226',location.href).href));
add('battle',track('nanashi-ritual','名もなき者の祭儀（ナナシ戦）',()=>new URL('./nanashi-ritual-theme.mp3?v=1226',location.href).href));
add('battle',track('pierrot-nightmare','夜の回転木馬（ピエロ戦）',()=>new URL('./pierrot-nightmare-theme.mp3?v=1226',location.href).href));
add('battle',track('nayuta-duel','焔の奥のぬくもり（那由多戦）',()=>new URL('./nayuta-duel-theme.mp3?v=1226',location.href).href));
add('battle',track('algenon-finale','十二星の残火（アルゲノン決戦）',()=>new URL('./algenon-finale-theme-long.mp3?v=1226',location.href).href));
// Same author-owned MP3 and loop points as Rain's live game finale; no secondary attenuation.
add('battle',track('rain-finale','ラストバトル（私たちの世界）',()=>new URL('./rain-finale-theme-v4-leadin.mp3',location.href).href,false,{start:39.58199546485261,end:186.556462585034}));
add('field',track('shrine','Veiled Shrine（既存曲）',()=>new URL('../assets/audio/veiled-shrine-loop.wav',location.href).href));
for(const name of scoreNames){const score=scoreFor(name);if(score)add('field',track('field-'+name,name,()=>scoreURL(score,window),true))}
for(const [id,label] of [['start','戦闘開始'],['heavyWarning','強打予告'],['fireWarning','火炎予告'],['yellow','黄攻撃'],['blue','青攻撃'],['red','赤攻撃'],['damage','被弾'],['critical','クリティカル'],['dodge','回避'],['guard','防御'],['clash','相殺'],['recover','回復'],['victory','勝利ファンファーレ'],['defeat','敗北'],['draw','相打ち']]){
 const b=document.createElement('button');b.textContent=label;b.onclick=async()=>{try{await se.unlock();se.play(id);describe('効果音：'+label)}catch(e){describe('効果音再生失敗：'+e.message,true)}};$('effects').append(b)
}
for(const [file,label] of [['dash','ダッシュ'],['jump','ジャンプ'],['land','着地'],['slash','斬撃'],['fire','炎弾'],['laser','レーザー'],['hit-charge','突撃命中'],['hit-fire','炎弾命中'],['hit-hurt','被弾'],['hit-laser','レーザー命中'],['hit-slash','斬撃命中']]){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{const a=new Audio(new URL('../assets/audio/'+file+'.wav',location.href));a.volume=seVolume();active.add(a);a.addEventListener('ended',()=>active.delete(a),{once:true});a.play().then(()=>describe('効果音：'+label)).catch(e=>{active.delete(a);describe('再生失敗：'+e.message,true)})};$('field-effects').append(b)
}
$('play').onclick=()=>playTrack(selected);$('pause').onclick=()=>{halt(false);describe(selected?'一時停止：'+selected.label:'一時停止')};$('stop').onclick=()=>{halt(true);describe('停止')};
$('loop').onchange=()=>{syncLoop();loopPosition();};
$('volume').oninput=()=>{player.volume=volume();$('volume-label').textContent=$('volume').value+'%'};
$('se-volume').oninput=()=>{se.setVolume(seVolume());for(const a of active)a.volume=seVolume();$('se-label').textContent=$('se-volume').value+'%'};
player.onended=()=>{const range=activeLoop();if(range){try{player.currentTime=range.start;player.play().catch(e=>describe('ループ再生失敗：'+e.message,true));return}catch{}}describe('再生終了：'+selected?.label);};
document.addEventListener('visibilitychange',()=>{if(document.hidden){halt(false);describe('一時停止')}});
window.addEventListener('pagehide',()=>{halt(true);for(const u of generated.values())URL.revokeObjectURL(u);generated.clear();player.removeAttribute('src');current=null});
