import {metalEffects,metalEffectPath} from './metal-effects-catalog.js?v=metal32-1231';
import {frictionWave,hundredImpactWave} from './hundred-rush-fx.js?v=hundredbasu1230';
import {bossScore,renderBossWave} from '../v1.4/battle-music.js';
import {scoreNames,scoreFor,scoreURL} from '../v1.4/field-music.js';
import {createBattleAudio,victoryFanfare} from '../v1.6.54/battle-audio.js';
const $=id=>document.getElementById(id),player=$('player'),empty=new Audio(),se=createBattleAudio(empty,{victoryEffect:victoryFanfare});
const wav=bytes=>URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));
const generated=new Map(),active=new Set(),storyOutputs=new Set(),musicTracks=[],trackButtons=new Map(),favoriteButtons=new Map();
const FAVORITE_KEY='gedou.soundtest.favorites.v1';let favorites=new Set(),playingRequested=false;
try{const saved=JSON.parse(localStorage.getItem(FAVORITE_KEY)||'[]');if(Array.isArray(saved))favorites=new Set(saved.filter(x=>typeof x==='string'));}catch{}
const playbackMode=()=>$('playback-mode').value;
const isRandom=()=>playbackMode()!=='single';
const isPlaylistMode=()=>['playlist-order','playlist-shuffle'].includes(playbackMode());
const playlistOrder=()=>playbackMode()==='playlist-order';
const PLAYLIST_KEY='gedou.soundtest.playlists.v1';
let playlists=[],activePlaylistId='',playlistSerial=0;
try{const p=JSON.parse(localStorage.getItem(PLAYLIST_KEY)||'null');if(p&&Array.isArray(p.lists)){const ids=new Set();playlists=p.lists.slice(0,30).filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&x.name.trim()&&Array.isArray(x.tracks)&&!ids.has(x.id)&&ids.add(x.id)).map(x=>({id:x.id,name:x.name.trim().slice(0,40),tracks:[...new Set(x.tracks.filter(y=>typeof y==='string'))].slice(0,100)}));activePlaylistId=typeof p.active==='string'?p.active:'';}}catch{}
const currentPlaylist=()=>playlists.find(p=>p.id===activePlaylistId)||null;
const trackById=id=>musicTracks.find(t=>t.id===id);
const playlistTracks=()=> (currentPlaylist()?.tracks||[]).map(trackById).filter(Boolean);
function persistPlaylists(){try{localStorage.setItem(PLAYLIST_KEY,JSON.stringify({lists:playlists,active:activePlaylistId}));return true;}catch{return false;}}
function playlistNote(s){$('playlist-note').textContent=s;}
function savePlaylistChange(s){const ok=persistPlaylists();renderPlaylists();playlistNote(ok?s:s+'（このブラウザーに保存できませんでした）');return ok;}
function emptyPlaylistMessage(){return currentPlaylist()?'このプレイリストは空です。曲を追加してください。':'プレイリストを作成・選択してください。';}
function checkPlaylistPlayback(){if(isPlaylistMode()&&(!playlistTracks().length||playingRequested&&selected&&!playlistTracks().some(t=>t.id===selected.id))){halt(false);describe(playlistTracks().length?'曲が変更されました。再生ボタンで再開できます。':emptyPlaylistMessage());}}
function changePlaylist(id){if(activePlaylistId===id)return;if(isPlaylistMode()){halt(true);describe('停止');}activePlaylistId=playlists.some(p=>p.id===id)?id:'';savePlaylistChange('プレイリストを選択しました。');}
function namePlaylist(){return $('playlist-name').value.trim().slice(0,40);}
function createPlaylist(){const name=namePlaylist();if(!name){playlistNote('プレイリスト名を入力してください。');return;}if(playlists.length>=30){playlistNote('プレイリストは30件まで作成できます。');return;}if(playlists.some(p=>p.name===name)){playlistNote('同じ名前のプレイリストがあります。');return;}let id;do{id='p'+Date.now().toString(36)+'-'+(++playlistSerial).toString(36);}while(playlists.some(p=>p.id===id));if(isPlaylistMode()){halt(true);describe('停止');}playlists.push({id,name,tracks:[]});activePlaylistId=id;savePlaylistChange('プレイリストを作成しました。');}
function renamePlaylist(){const p=currentPlaylist(),name=namePlaylist();if(!p||!name){playlistNote('名前を入力してプレイリストを選択してください。');return;}if(playlists.some(x=>x.id!==p.id&&x.name===name)){playlistNote('同じ名前のプレイリストがあります。');return;}p.name=name;savePlaylistChange('プレイリスト名を変更しました。');}
function deletePlaylist(){const p=currentPlaylist();if(!p||!window.confirm('プレイリスト「'+p.name+'」だけを削除しますか？ 曲とお気に入りは残ります。'))return;if(isPlaylistMode()){halt(true);describe('停止');}playlists=playlists.filter(x=>x.id!==p.id);activePlaylistId=playlists[0]?.id||'';savePlaylistChange('プレイリストを削除しました。');}
function addPlaylistTrack(id){const p=currentPlaylist(),t=trackById(id);if(!p||!t)return;if(p.tracks.includes(id)){playlistNote('その曲は追加済みです。');return;}p.tracks.push(id);savePlaylistChange('追加：'+t.label);}
function movePlaylistTrack(index,delta){const p=currentPlaylist();if(!p)return;const n=index+delta;if(index<0||index>=p.tracks.length||n<0||n>=p.tracks.length)return;[p.tracks[index],p.tracks[n]]=[p.tracks[n],p.tracks[index]];savePlaylistChange('曲順を変更しました。');}
function removePlaylistTrack(index){const p=currentPlaylist();if(!p||index<0||index>=p.tracks.length)return;const removed=p.tracks.splice(index,1)[0];checkPlaylistPlayback();savePlaylistChange('削除：'+(trackById(removed)?.label||removed));}
function playlistOption(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o;}
function renderPlaylists(){const picker=$('playlist-select'),p=currentPlaylist(),list=$('playlist-tracks'),choices=$('playlist-add-select'),prior=choices.value;picker.replaceChildren(playlistOption('','プレイリストを選択'));for(const x of playlists)picker.append(playlistOption(x.id,x.name+' ('+x.tracks.filter(trackById).length+'曲)'));picker.value=p?.id||'';$('playlist-name').value=p?.name||'';$('playlist-rename').disabled=!p;$('playlist-delete').disabled=!p;
 choices.replaceChildren(playlistOption('','追加する曲を選択'));for(const t of musicTracks)if(!p?.tracks.includes(t.id))choices.append(playlistOption(t.id,t.label));if([...choices.options].some(o=>o.value===prior))choices.value=prior;choices.disabled=!p;$('playlist-add').disabled=!p||!choices.value;$('playlist-add-current').disabled=!p||!selected||p.tracks.includes(selected.id);
 list.replaceChildren();if(!p)list.textContent='プレイリストを作成してください。';else if(!p.tracks.length)list.textContent='曲はまだありません。';else p.tracks.forEach((id,index)=>{const t=trackById(id);if(!t)return;const row=document.createElement('div');row.className='playlist-entry';const b=document.createElement('button');b.type='button';b.className='playlist-play-track';b.textContent=(index+1)+'. '+t.label;b.onclick=()=>{if(!isPlaylistMode()){$('playback-mode').value='playlist-order';syncLoop();}chooseTrack(t);};const ctrl=(label,aria,action,disabled=false)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',aria+'：'+t.label);b.disabled=disabled;b.onclick=action;return b;};row.append(b,ctrl('↑','上へ',()=>movePlaylistTrack(index,-1),index===0),ctrl('↓','下へ',()=>movePlaylistTrack(index,1),index===p.tracks.length-1),ctrl('×','リストから削除',()=>removePlaylistTrack(index)));list.append(row);});$('playlist-play-order').disabled=!playlistTracks().length;$('playlist-play-shuffle').disabled=!playlistTracks().length;showPlaybackMode();}
function playlistStart(mode){if(!playlistTracks().length){playlistNote(emptyPlaylistMessage());return;}$('playback-mode').value=mode;halt(true);manualLoopTail=false;showPlaybackMode();syncLoop();chooseTrack(mode==='playlist-order'?playlistTracks()[0]:nextRandom(null));}

const randomKey=t=>t.id==='hundred-shadows-field'?'hundred-shadows':t.id;
function eligibleTracks(){const allowed=isPlaylistMode()?playlistTracks():musicTracks.filter(t=>playbackMode()!=='favorites'||favorites.has(t.id));return playlistOrder()?allowed:[...new Map(allowed.map(t=>[randomKey(t),t])).values()];}
function nextPlaylist(previous){const songs=playlistTracks(),i=songs.findIndex(t=>t.id===previous?.id);return songs[i+1]||($('loop').checked?songs[0]:null);}
function nextRandom(previous){const a=eligibleTracks(),b=a.filter(t=>randomKey(t)!==(previous?randomKey(previous):null)),pool=b.length?b:a;return pool.length?pool[Math.floor(Math.random()*pool.length)]:null;}
function showPlaybackMode(){const count=eligibleTracks().length,isFav=playbackMode()==='favorites';$('loop').disabled=isRandom()&&!playlistOrder();$('loop-caption').textContent=playlistOrder()?'リストを繰り返す':'ループ';$('play').disabled=isRandom()?count===0:!selected;$('mode-note').textContent=isPlaylistMode()?(count?(currentPlaylist()?.name||'')+'：'+count+'曲を'+(playlistOrder()?'順番に':'シャッフルで')+'再生します。':emptyPlaylistMessage()):isFav?(count?'お気に入り '+count+'曲をランダム再生します。':'お気に入りがありません。曲の☆を押して登録してください。'):isRandom()?'全 '+count+'曲からランダム再生します。効果音は対象外です。':'1曲を再生します。ループの切替ができます。';$('playlist-add-current').disabled=!currentPlaylist()||!selected||currentPlaylist().tracks.includes(selected.id);}
function favoriteToggle(t){if(favorites.has(t.id))favorites.delete(t.id);else favorites.add(t.id);try{localStorage.setItem(FAVORITE_KEY,JSON.stringify([...favorites]))}catch{};syncFavorite(t);showPlaybackMode();if(playbackMode()==='favorites'&&!eligibleTracks().length){halt(false);describe('お気に入りがありません。☆を押して登録してください。');}else syncLoop();}
function syncFavorite(t){const b=favoriteButtons.get(t.id);if(!b)return;const active=favorites.has(t.id);b.textContent=active?'★':'☆';b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',(active?'お気に入りから外す：':'お気に入りに登録：')+t.label);b.classList.toggle('favorite-on',active);}
function chooseTrack(t,manual=false){if(!t)return;if(manual&&isPlaylistMode()&&!playlistTracks().some(x=>x.id===t.id)){$('playback-mode').value='single';syncLoop();}for(const [id,b] of trackButtons)b.classList.toggle('selected',id===t.id);playTrack(t);}let selected=null,current=null,token=0,fxEpoch=0,finaleSe=null,finaleLoad=null,storyContext=null;
let metalPreview=null,metalSerial=0;
let seekLoaded=false,seekPreview=null,manualLoopTail=false;
const describe=(s,bad=false)=>{$('now').textContent=s;$('now').classList.toggle('error',bad)};
const volume=()=>Number($('volume').value)/100,seVolume=()=>Number($('se-volume').value)/100;
player.volume=volume();player.loop=true;se.setVolume(seVolume());
const activeLoop=()=>!isRandom()&&selected&&current===selected.id&&selected.loopRange&&$('loop').checked?selected.loopRange:null;
function syncLoop(){player.loop=!isRandom()&&$('loop').checked&&!activeLoop();}
function loopPosition(){const range=activeLoop();if(!range||player.paused||player.seeking||seekPreview!==null||manualLoopTail||player.currentTime<range.end)return;try{player.currentTime=range.start+(player.currentTime-range.end)%(range.end-range.start)}catch{}}
player.addEventListener('timeupdate',loopPosition);
const seek=$('seek'),seekCurrent=$('seek-current'),seekTotal=$('seek-total'),seekNote=$('seek-note');
function seekDuration(){return seekLoaded&&selected&&current===selected.id&&Number.isFinite(player.duration)&&player.duration>0?player.duration:0;}
function clockText(t){if(!Number.isFinite(t)||t<0)return '--:--';const n=Math.floor(t),h=Math.floor(n/3600),m=Math.floor(n/60)%60,s=String(n%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+s:Math.floor(n/60)+':'+s;}
function showSeek(){
 const duration=seekDuration(),enabled=duration>0;
 const t=enabled?Math.max(0,Math.min(duration,(seekPreview??player.currentTime)||0)):0;
 seek.disabled=!enabled;seek.max=String(enabled?duration:1);seek.value=String(t);
 seekCurrent.value=clockText(t);seekTotal.value=enabled?clockText(duration):'--:--';
 seek.setAttribute('aria-valuetext',enabled?clockText(t)+' / '+clockText(duration):'再生位置未確定');
 seekNote.textContent=enabled?'ゲージをタップ・ドラッグして再生位置を変更できます。効果音は対象外です。':selected?'音源の再生時間を取得中、またはシークできない音源です。':'曲を選択すると再生位置を指定できます。効果音は対象外です。';
}
function resetSeek(){seekLoaded=false;seekPreview=null;manualLoopTail=false;showSeek()}
function previewSeek(){const duration=seekDuration();if(!duration)return;seekPreview=Math.max(0,Math.min(duration,Number(seek.value)||0));showSeek()}
function commitSeek(){
 const duration=seekDuration();if(!duration){seekPreview=null;showSeek();return}
 const t=Math.max(0,Math.min(duration,(seekPreview??Number(seek.value))||0)),range=activeLoop();
 // A deliberate seek outside a custom loop's end should let the listener
 // hear the remaining tail once, then restore the game's normal loop points.
 manualLoopTail=!!range&&t>=range.end;
 seekPreview=null;try{player.currentTime=t}catch(e){describe('再生位置を変更できません：'+e.message,true)}showSeek();
}
seek.addEventListener('input',previewSeek);seek.addEventListener('change',commitSeek);
seek.addEventListener('pointercancel',()=>{seekPreview=null;showSeek()});
seek.addEventListener('blur',()=>{if(seekPreview!==null)commitSeek()});
player.addEventListener('loadedmetadata',()=>{seekLoaded=true;showSeek()});
for(const ev of ['durationchange','timeupdate','seeking','seeked','play','pause','ended'])player.addEventListener(ev,showSeek);
for(const ev of ['emptied','loadstart','error'])player.addEventListener(ev,resetSeek);
showSeek();
function stopEffects(){fxEpoch++;stopMetal(true);se.stopEffects();finaleSe?.stopEffects();for(const a of active){a.pause();a.removeAttribute('src');}active.clear();for(const g of storyOutputs){try{g.disconnect()}catch{}}storyOutputs.clear()}
function halt(rewind){playingRequested=false;token++;seekPreview=null;player.pause();if(rewind){manualLoopTail=false;try{player.currentTime=0}catch{}}stopEffects();showSeek();}
async function playTrack(track){
 if(!track)return;if(isRandom()&&!eligibleTracks().length){describe(isPlaylistMode()?emptyPlaylistMessage():'お気に入りがありません。☆を押して登録してください。');return;}const changed=selected?.id!==track.id;selected=track;playingRequested=true;if(changed)resetSeek();showPlaybackMode();
 const owner=++token;player.pause();describe('読込中：'+track.label);try{
  const source=generated.get(track.id)||await track.source();if(owner!==token){if(track.owned&&source.startsWith('blob:')&&!generated.has(track.id))URL.revokeObjectURL(source);return}
  if(track.owned)generated.set(track.id,source);if(current!==track.id){resetSeek();current=track.id;player.src=source;}else if(player.readyState>=1){seekLoaded=true;showSeek();}
  syncLoop();player.volume=volume();await player.play();if(owner!==token){if(!playingRequested||!selected||current!==selected.id)player.pause();return}describe('再生中：'+track.label);
 }catch(e){if(owner===token){playingRequested=false;describe('再生できません：'+track.label+'（'+e.message+'） 再生ボタンで再試行できます。',true)}}
}
function track(id,label,source,owned=false,loopRange=null){return{id,label,source,owned,loopRange}}
function add(group,t){musicTracks.push(t);const row=document.createElement('div');row.className='music-track-row';const b=document.createElement('button');b.type='button';b.textContent=t.label;b.onclick=()=>chooseTrack(t,true);b.dataset.track=t.id;trackButtons.set(t.id,b);const star=document.createElement('button');star.type='button';star.className='music-favorite';star.dataset.favorite=t.id;star.onclick=()=>favoriteToggle(t);favoriteButtons.set(t.id,star);syncFavorite(t);row.append(b,star);$(group).append(row)}
for(const [id,label] of [['title','タイトル'],['opening','序章'],['tension','緊迫'],['warmth','団欒'],['reflection','回想'],['finale','終章'],['festival','夏祭り'],['humming','鼻歌のメロディ']])add('story',track('story-'+id,label,()=>wav(window.GedouStoryMusic.makeTestWave(id)),true));
add('story',track('story-finale-musicbox','終章（オルゴール版）',()=>window.GedouStoryMusic.audioFileURL('finaleMusicBox')));
for(const [kind,label] of [['slow','作者曲・スロー'],['fast','作者曲・ファスト']])add('story',track('author-'+kind,label,()=>window.GedouAuthorMusic.prepare(kind)));
// Character theme previews only; the campaign's existing cue selection is unchanged.
for(const [id,label,file] of [
 ['mage-character','メイジ：受け継ぐ意志','mage-character-theme.mp3'],
 ['rain-character','レイン：蒼穹へ、灯を抱いて','rain-character-theme.mp3'],
 ['tachibana-character','タチバナ：間合いの極致','tachibana-character-theme.mp3'],
 ['wagahai-character','ワガハイ：風来の口笛','wagahai-character-theme.mp3']
])add('story',track(id,label,()=>new URL('./'+file+'?v=charthemes1230',location.href).href));
// Finished recordings of the author-supplied humming theme and its two arrangements.
for(const [id,label,file] of [
 ['humming-instrumental','鼻歌のメロディ（楽器版）','author-humming-instrumental.mp3'],
 ['gentle-adventure','やさしい冒険（BGM編曲）','author-gentle-adventure.mp3'],
 ['dash-arrangement','疾走（BGM編曲）','author-dash-arrangement.mp3']
])add('story',track(id,label,()=>new URL('./'+file+'?v=allmusic0101',location.href).href));
// 独立した完成録音（作者の過去制作曲）。
for(const [id,label,file,group] of [["humming-fm","鼻歌（FM音源風）","humming-fm-theme.mp3","story"],["humming-original","鼻歌のメロディ（旧録音版）","humming_melody.mp3","story"],["author-lab-slow","作者曲・ラボ スロー（録音版）","kasu001_lab_slow.mp3","story"],["author-original","作者曲・原曲（録音版）","kasu001_original.mp3","story"],["saredo-battle","されど空の深さ（戦闘アレンジ）","06_saredo_sora_no_fukasa_battle_v03.mp3","battle"],["saredo","されど空の深さ","06_saredo_sora_no_fukasa.mp3","story"],["nayuta-return","那由多帰還","05_nayuta_kikan.mp3","story"],["shikakusha","資格者一名","04_shikakusha_ichimei.mp3","story"],["chourou","長老の原譜","03_chourou_no_genpu.mp3","story"],["shakudou-run","灼道・疾走","02_shakudou_shissou.mp3","field"],["hai-no-junrei","灰の巡礼","01_hai_no_junrei.mp3","story"]])add(group,track(id,label,()=>new URL('./'+file+'?v=allmusic0101',location.href).href));
const authored=(id,label,key,range=null)=>track(id,label,()=>window.GedouStoryMusic.audioFileURL(key),false,range);
add('story',authored('rain-rescue','空の深さを知る（レイン救出）','rainRescue'));
add('story',authored('roza-hero','焔の奥のぬくもり（ロザ）','rozaHero'));
add('story',authored('roza-comedy','震える勇者の足音（ギャグ用・場面未定）','rozaComedy'));
add('story',track('opening-montage','オープニング映像・使用曲',()=>new URL('../v1.6.54/opening-assets/b007-opening-arranged.m4a',location.href).href));
add('story',track('opening-original','オープニング原曲（旧版）',()=>new URL('../v1.6.54/opening-assets/b007.m4a',location.href).href));
add('field',track('lab-recording','ラボ・作者曲録音版',()=>new URL('../v1.6.54/author-lab-120.m4a',location.href).href));
add('ambient',authored('wasteland-wind','荒野の風（帰還・地平線）','horizonWind'));
add('ambient',authored('bad-ending-wind','滅びの風（バッドエンド・オルガン）','badEndingWind'));
add('battle',track('versus-select','対戦キャラ選択',()=>new URL('./versus-select-theme.mp3?v=selectmusic1230',location.href).href));
add('battle',track('normal','通常戦闘',()=>new URL('../battle/battle-loop.wav',location.href).href));
add('battle',track('mid','中ボス',()=>wav(renderBossWave(bossScore('那由多',''))),true));
add('battle',track('hellor','ヘルオル',()=>wav(renderBossWave(bossScore('ヘルオル','hellor'))),true));
add('battle',authored('cage-march','鉄の戒律（ＣＡＧＥ戦）','cageMarch'));
add('battle',authored('nanashi-ritual','名もなき者の祭儀（ナナシ戦）','nanashiRitual'));
add('battle',authored('pierrot-nightmare','夜の回転木馬（ピエロ戦）','pierrotNightmare'));
add('battle',authored('nayuta-duel','狐火の花（那由多戦）','nayutaBattle'));
add('battle',authored('hundred-shadows','影の戦列（百の影・六幹部戦・フィールド共通）','hundredShadows'));
add('battle',authored('algenon-finale','十二星の残火（アルゲノン決戦）','algenonFinale'));
// Same author-owned MP3 and loop points as Rain's live game finale; no secondary attenuation.
add('battle',authored('rain-finale','ラストバトル（私たちの世界）','rainFinale',{start:39.58199546485261,end:186.556462585034}));
add('battle',track('rain-finale-v3','ラストバトル（旧版・V3）',()=>new URL('./rain-finale-theme-v3.mp3',location.href).href));
add('battle',track('rain-finale-original','ラストバトル（初期録音版）',()=>new URL('../v1.6.55/rain-finale-theme.mp3',location.href).href));
add('battle',track('calamity-blade','帰る場所なき意志（災厄の懐刀戦）',()=>new URL(document.createElement('audio').canPlayType('audio/ogg; codecs=vorbis')?'./calamity-blade-theme.ogg?v=calamity0102':'./calamity-blade-theme.mp3?v=calamity0102',location.href).href));
add('battle',track('wagahai-battle','ワガハイ戦闘：風来剣戟',()=>new URL('./wagahai-battle-theme.mp3?v=wagahai0101',location.href).href));
add('field',track('shrine','Veiled Shrine（既存曲）',()=>new URL('../assets/audio/veiled-shrine-loop.wav',location.href).href));
for(const name of scoreNames){const score=scoreFor(name);if(score)add('field',track('field-'+name,name==='一本道・百の影'?name+'（旧フィールド曲）':name,()=>scoreURL(score,window),true))}
add('field',authored('hundred-shadows-field','影の戦列（一本道・百の影）','hundredShadows'));
for(const [id,label] of [['start','戦闘開始'],['heavyWarning','強打予告'],['fireWarning','火炎予告'],['yellow','黄攻撃'],['blue','青攻撃'],['red','赤攻撃'],['damage','被弾'],['critical','クリティカル'],['dodge','回避'],['guard','防御'],['clash','相殺'],['recover','回復'],['victory','勝利ファンファーレ'],['defeat','敗北'],['draw','相打ち']]){
 const b=document.createElement('button');b.textContent=label;b.onclick=async()=>{try{await se.unlock();se.play(id);describe('効果音：'+label)}catch(e){describe('効果音再生失敗：'+e.message,true)}};$('effects').append(b)
}
for(const [file,label] of [['dash','ダッシュ'],['jump','ジャンプ'],['land','着地'],['slash','斬撃'],['fire','炎弾'],['laser','レーザー'],['hit-charge','突撃命中'],['hit-fire','炎弾命中'],['hit-hurt','被弾'],['hit-laser','レーザー命中'],['hit-slash','斬撃命中'],['test','テスト音']]){
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>{const a=new Audio(new URL('../assets/audio/'+file+'.wav',location.href));a.volume=seVolume();active.add(a);a.addEventListener('ended',()=>active.delete(a),{once:true});a.play().then(()=>describe('効果音：'+label)).catch(e=>{active.delete(a);describe('再生失敗：'+e.message,true)})};$('field-effects').append(b)
}
// Use the actual game sound engines (including the special finale cues) without loading their sound at startup.
function effectButton(group,id,label,action){const b=document.createElement('button');b.textContent=label;b.dataset.effect=id;b.onclick=async()=>{const epoch=fxEpoch;try{await action(epoch);if(epoch===fxEpoch)describe('効果音：'+label)}catch(e){if(epoch===fxEpoch)describe('効果音再生失敗：'+e.message,true)}};$(group).append(b);}
function fileEffect(path,scale=1){const a=new Audio(new URL(path,location.href));a.volume=seVolume()*scale;active.add(a);a.addEventListener('ended',()=>active.delete(a),{once:true});return a.play().catch(e=>{active.delete(a);throw e});}
let basinPreview=null;
effectButton('field-effects','trap-basin-ring','金だらい（カァーン！）',async()=>{
 if(basinPreview){basinPreview.pause();active.delete(basinPreview);basinPreview.removeAttribute('src');}
 const a=new Audio(new URL('./sfx/trap-basin-ring-0101.wav',location.href));a.volume=seVolume()*.94;basinPreview=a;active.add(a);
 a.addEventListener('ended',()=>{active.delete(a);if(basinPreview===a)basinPreview=null;},{once:true});
 try{await a.play();}catch(e){active.delete(a);if(basinPreview===a)basinPreview=null;throw e;}
});
// Original December 29 WAVs. No synthesis, normalization, or re-encoding.
// Only the chosen effect is loaded; repeat taps restart that effect alone.
function stopMetal(showStatus=false){
 metalSerial++;
 if(metalPreview){metalPreview.pause();active.delete(metalPreview);metalPreview.removeAttribute('src');metalPreview=null;}
 if(showStatus)$('metal-now').textContent='試聴停止';
}
async function playMetal(effect,button){
 stopMetal();const owner=metalSerial,label=effect.id+' '+effect.label;
 for(const b of document.querySelectorAll('#metal-effects button[data-metal-id]'))b.classList.toggle('selected',b===button);
 const a=new Audio(new URL(metalEffectPath(effect.id),location.href));a.volume=seVolume();metalPreview=a;active.add(a);
 $('metal-now').textContent='読込中：'+label;
 a.addEventListener('ended',()=>{active.delete(a);if(owner===metalSerial){metalPreview=null;$('metal-now').textContent='試聴終了：'+label;}},{once:true});
 try{await a.play();if(owner!==metalSerial)return;$('metal-now').textContent='試聴中：'+label;describe('効果音：'+label);}
 catch(e){active.delete(a);if(owner===metalSerial){metalPreview=null;$('metal-now').textContent='再生できません：'+label;describe('効果音再生失敗：'+e.message,true);}}
}
for(const effect of metalEffects){
 const n=Number(effect.id),group=n<=8?'metal-swing':n<=18?'metal-clash':n<=26?'metal-armor':'metal-blast';
 const b=document.createElement('button');b.type='button';b.dataset.metalId=effect.id;b.title=effect.description;b.setAttribute('aria-label',effect.id+' '+effect.label);
 const num=document.createElement('span'),name=document.createElement('span');num.className='metal-number';num.textContent=effect.id;name.className='metal-name';name.textContent=effect.label;
 b.append(num,name);b.onclick=()=>playMetal(effect,b);$(group).append(b);
}
$('metal-stop').onclick=()=>{stopMetal(true);};
// Preview the same original PCM used by the live rush, respecting the SE volume.
for(const [id,label] of [['creak','百の影・金属の軋み'],['rattle','百の影・ガガガッ'],['drill','百の影・ドリル状の摩擦'],['grind','百の影・重い摩擦'],['gigi','百の影・ギギッ']]){
 effectButton('field-effects','hundred-friction-'+id,label,()=>{const key='hundred-friction-'+id;let url=generated.get(key);if(!url){url=wav(frictionWave(id));generated.set(key,url);}return fileEffect(url,.75);});
}
for(const [id,label] of [['basu1','百の影・突撃衝突 バスッ①'],['basu2','百の影・突撃衝突 バスッ②'],['basu3','百の影・突撃衝突 バスッ③']]){
 effectButton('field-effects','hundred-impact-'+id,label,()=>{const key='hundred-impact-'+id;let url=generated.get(key);if(!url){url=wav(hundredImpactWave(id));generated.set(key,url);}return fileEffect(url,.84);});
}
function preloadFinale(){if(window.GedouBattleDeps)return Promise.resolve(window.GedouBattleDeps);if(!finaleLoad)finaleLoad=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./battle-deps.js?v=kanzashi1227';script.onload=()=>resolve(window.GedouBattleDeps);script.onerror=()=>{finaleLoad=null;reject(Error('決戦効果音を読み込めません'))};document.head.append(script)});return finaleLoad;}
async function special(id,epoch){const dep=await preloadFinale();if(epoch!==fxEpoch)return;if(!finaleSe){finaleSe=dep.createFinaleAudio(new Audio(),{victoryEffect:victoryFanfare,nativeMusic:true});finaleSe.setVolume(seVolume());}await finaleSe.unlock();if(epoch===fxEpoch)finaleSe.play(id);}
for(const [id,label] of [['finalStance','構える（ザッ）'],['burnReject','火に焚べる・拒否ブザー'],['burnCommit','火に焚べる・決定'],['sensoryStatic','聴覚喪失ノイズ']])effectButton('special-effects',id,label,epoch=>special(id,epoch));
effectButton('special-effects','refusal','アルゲノンへの拒絶（シャキン）',()=>fileEffect('./refusal-shing.mp3?v=1227',.9));
async function scenarioEffect(id,epoch){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('Web Audio 非対応');storyContext??=new C();if(storyContext.state!=='running')await storyContext.resume();if(epoch!==fxEpoch)return;const g=storyContext.createGain();g.gain.value=seVolume();g.connect(storyContext.destination);storyOutputs.add(g);const fx=window.GedouStoryEffects,a=storyContext;
 if(['bell','alert','step','impact'].includes(id))fx.direction(a,g,id);
 else if(id==='invasion-glass')fx.glassBreak(a,g);
 else if(id==='coin-clink')fx.coinClink(a,g);
 else if(id==='firework')fx.firework(a,g);
 else if(id==='engine')fx.engine(a,g);
 else if(id==='boom')fx.stomp(a,g,true);
 else if(id==='stomp')fx.stomp(a,g,false,0);
 else if(id==='fox-arrival'){fx.note(a,g,392,.22);fx.note(a,g,523,.3,.12);fx.note(a,g,659,.4,.25);}
 else if(id==='gun')fx.note(a,g,96,.17);
 else if(id==='barrier')fx.note(a,g,850,.25);
 else if(id==='ricochet')fx.note(a,g,1320,.17);
 else if(id==='cut-hit')fx.note(a,g,62,.22);
 else if(id==='cut-block')fx.note(a,g,650,.28);
 else if(id==='rain-shot')fx.note(a,g,101,.13);
 setTimeout(()=>{if(storyOutputs.delete(g))try{g.disconnect()}catch{}},3200);
}
for(const [id,label] of [['bell','鐘'],['alert','警告音'],['step','足音'],['impact','衝撃（共通）'],['invasion-glass','侵入体登場（ガシャーン）'],['coin-clink','購入（チャリンチャリン）'],['firework','花火'],['engine','ロザのバイク'],['fox-arrival','那由多の帰還'],['boom','爆発（ドガァン）'],['stomp','踏みつけ'],['gun','発砲'],['barrier','バリア展開'],['ricochet','跳弾'],['cut-hit','打撃（会話カット）'],['cut-block','防御（会話カット）'],['rain-shot','レインの射撃']])effectButton('story-effects',id,label,epoch=>scenarioEffect(id,epoch));
$('play').onclick=()=>{if(!isRandom()){chooseTrack(selected);return;}const pool=eligibleTracks();if(!pool.length){describe(isPlaylistMode()?emptyPlaylistMessage():'お気に入りがありません。☆を押して登録してください。');return;}if(selected&&current===selected.id&&pool.some(t=>randomKey(t)===randomKey(selected))&&player.paused&&player.currentTime>0&&player.currentTime<player.duration){chooseTrack(selected);return;}chooseTrack(playlistOrder()?pool[0]:nextRandom(selected));};$('pause').onclick=()=>{halt(false);describe(selected?'一時停止：'+selected.label:'一時停止')};$('stop').onclick=()=>{halt(true);describe('停止')};
$('loop').onchange=()=>{manualLoopTail=false;syncLoop();loopPosition();};
$('playback-mode').onchange=()=>{manualLoopTail=false;showPlaybackMode();syncLoop();if(isRandom()&&!eligibleTracks().length){halt(false);describe(isPlaylistMode()?emptyPlaylistMessage():'お気に入りがありません。☆を押して登録してください。');}else if(isPlaylistMode())checkPlaylistPlayback();else if(!isRandom())loopPosition();};
if(!currentPlaylist())activePlaylistId=playlists[0]?.id||'';for(const p of playlists)p.tracks=p.tracks.filter(trackById);
$('playlist-select').onchange=e=>changePlaylist(e.target.value);$('playlist-create').onclick=createPlaylist;$('playlist-rename').onclick=renamePlaylist;$('playlist-delete').onclick=deletePlaylist;$('playlist-add-select').onchange=()=>{$('playlist-add').disabled=!currentPlaylist()||!$('playlist-add-select').value;};$('playlist-add').onclick=()=>addPlaylistTrack($('playlist-add-select').value);$('playlist-add-current').onclick=()=>addPlaylistTrack(selected?.id);$('playlist-play-order').onclick=()=>playlistStart('playlist-order');$('playlist-play-shuffle').onclick=()=>playlistStart('playlist-shuffle');renderPlaylists();
$('volume').oninput=()=>{player.volume=volume();$('volume-label').textContent=$('volume').value+'%'};
$('se-volume').oninput=()=>{se.setVolume(seVolume());finaleSe?.setVolume(seVolume());for(const g of storyOutputs)g.gain.value=seVolume();for(const a of active)a.volume=seVolume();$('se-label').textContent=$('se-volume').value+'%'};
player.onended=()=>{manualLoopTail=false;if(!playingRequested)return;if(isRandom()){const next=playlistOrder()?nextPlaylist(selected):nextRandom(selected);if(next){if(next.id===selected?.id){try{player.currentTime=0}catch{}}chooseTrack(next);return;}playingRequested=false;showPlaybackMode();describe(isPlaylistMode()?playlistTracks().length?'プレイリストの再生終了':emptyPlaylistMessage():'お気に入りがありません。☆を押して登録してください。');return;}const range=activeLoop();if(range){try{player.currentTime=range.start;player.play().catch(e=>describe('ループ再生失敗：'+e.message,true));return}catch{}}playingRequested=false;describe('再生終了：'+selected?.label);};
document.addEventListener('visibilitychange',()=>{if(document.hidden){halt(false);describe('一時停止')}});
window.addEventListener('pagehide',()=>{halt(true);for(const u of generated.values())URL.revokeObjectURL(u);generated.clear();player.removeAttribute('src');current=null});
