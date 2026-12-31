// Reuse the campaign's original field scores, author lab recording and SE assets.
// No sound is synthesized here except playback of the existing field-score data.
import {scoreFor,scoreNames,scoreURL} from '../v1.4/field-music.js?v=1';
const FX=Object.freeze({jump:'jump',land:'land',step:'land',dash:'dash',slash:'slash',fire:'fire',laser:'laser',hit:'hit-hurt',shot:'hit-charge',hitSlash:'hit-slash',hitFire:'hit-fire',hitLaser:'hit-laser'});
const path=file=>new URL('../assets/audio/'+file+'.wav?v=091',import.meta.url).href;
const lab=new URL('../v1.6.54/author-lab-120.m4a',import.meta.url).href;
const home=path('veiled-shrine-loop');
function volumes(){try{const p=JSON.parse(localStorage.getItem('gedo-field-audio-v1')||'null');if(p)return {bgm:Number.isFinite(Number(p.bgm))?Math.max(0,Math.min(1,Number(p.bgm))):.36,sfx:Number.isFinite(Number(p.sfx))?Math.max(0,Math.min(1,Number(p.sfx))):.72}}catch{}return {bgm:.36,sfx:.72}}
const fieldKey='gedou.versus.field.audio',gridKey='gedo-field-sound-enabled-v1';
function enabledPreference(){try{const main=localStorage.getItem(gridKey);return main===null?localStorage.getItem(fieldKey)!=='off':main!=='off'}catch{return true}}
export function makeArenaAudio(button,{win=window,doc=document}={}){
 let enabled=enabledPreference(),match=null,bgm=null,objectURL=null,currentToken=null,matchTrackLabel='',lastEvent=0,generation=0,blocked=false,suspended=false,finished=false,ctx=null,playPending=null;
 const gain=volumes(),buffers=new Map(),samples=new Map(),effects=new Set();
 const refresh=()=>{button.hidden=!match;button.setAttribute('aria-pressed',String(enabled));button.textContent=!enabled?'音 OFF':blocked?'音 ON（タップ）':'音 ON';button.title=blocked?'操作すると音声を有効化できます / F9でON/OFF':(matchTrackLabel?'BGM：'+matchTrackLabel+' / F9でON/OFF':'フィールド戦のBGM・効果音 (F9)');};
 const soundPath=kind=>path(FX[kind]);
 function buffer(kind){if(!ctx)return null;const file=FX[kind];if(!buffers.has(file))buffers.set(file,win.fetch(path(file)).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(()=>null));return buffers.get(file);}
 function arm(){if(!enabled)return;try{const C=win.AudioContext||win.webkitAudioContext;if(C&&!ctx)ctx=new C();if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});if(ctx)for(const k of Object.keys(FX))buffer(k);}catch{}}
 function stopEffects(){for(const x of effects)try{x.stop()}catch{}effects.clear();}
 function media(kind,volume){try{const key=FX[kind];if(!samples.has(key)){const a=new win.Audio(soundPath(kind));a.preload='auto';samples.set(key,a);}const clip=samples.get(key).cloneNode(true);clip.playsInline=true;clip.volume=volume;const stop=()=>{clip.pause();effects.delete(handle)};const handle={stop};effects.add(handle);clip.addEventListener('ended',()=>effects.delete(handle),{once:true});clip.play()?.catch(()=>effects.delete(handle));}catch{}}
 function sound(kind,strength=1){if(!match||!enabled||suspended||doc.hidden||!FX[kind]||gain.sfx<=0)return;const ticket=generation,volume=Math.max(0,Math.min(1,gain.sfx*strength)),attempt=Date.now();
  if(ctx?.state==='running'){buffer(kind)?.then(b=>{if(ticket!==generation||!enabled||suspended||doc.hidden||Date.now()-attempt>450)return;if(!b){media(kind,volume);return;}try{const source=ctx.createBufferSource(),g=ctx.createGain();source.buffer=b;g.gain.value=volume;source.connect(g);g.connect(ctx.destination);const handle={stop:()=>source.stop()};effects.add(handle);source.onended=()=>{effects.delete(handle);source.disconnect();g.disconnect()};source.start();}catch{media(kind,volume)}});return;}
  media(kind,volume);
 }
 function tryBgm(gesture=false){if(!bgm||!enabled||suspended||finished||doc.hidden||gain.bgm<=0||!bgm.paused||playPending&&!gesture)return;
  const ticket=generation;let promise;try{promise=bgm.play();}catch{blocked=true;refresh();return;}if(!promise?.then){blocked=false;refresh();return;}
  playPending=promise;promise.then(()=>{if(ticket!==generation)return;blocked=false;refresh();},()=>{if(ticket!==generation||!bgm?.paused)return;blocked=true;refresh();}).finally(()=>{if(playPending===promise)playPending=null;});
 }
 function gesture(event){if(event&&(!event.isTrusted||event.repeat||event.key==='F9'||event.target===button||button.contains?.(event.target)||event.type==='pointerdown'&&event.pointerType==='touch'))return;if(!match||!enabled)return;arm();tryBgm(true);}
 function stop(){generation++;playPending=null;stopEffects();if(bgm){bgm.pause();bgm.removeAttribute('src');bgm.load?.();}bgm=null;if(objectURL){win.URL.revokeObjectURL(objectURL);objectURL=null;}match=null;matchTrackLabel='';currentToken=null;lastEvent=0;suspended=finished=blocked=false;refresh();}
 function begin(name,token,selectedTrack=null){if(match&&currentToken===token)return;stop();enabled=enabledPreference();match=name||'荒野・追跡を振り切れ';currentToken=token;matchTrackLabel=selectedTrack?.label||'';generation++;gain.bgm=volumes().bgm;gain.sfx=volumes().sfx;let url=home;
  try{if(selectedTrack?.url)url=selectedTrack.url;else if(match==='ラボ・歩行試験')url=lab;else if(match==='居住区')url=home;else{const score=scoreFor(scoreNames.includes(match)?match:'荒野・追跡を振り切れ');if(score){objectURL=scoreURL(score,win);url=objectURL;}}}catch{url=home;}
  bgm=new win.Audio(url);bgm.preload='auto';bgm.loop=true;bgm.playsInline=true;bgm.volume=gain.bgm*.92;bgm.addEventListener('error',()=>{if(bgm?.src===url&&!finished){if(selectedTrack?.url){url=new URL('../battle/battle-loop.wav',import.meta.url).href;matchTrackLabel='通常戦闘（代替曲）';selectedTrack=null;bgm.src=url;bgm.load?.();tryBgm();}else{blocked=true;refresh();}}});refresh();if(enabled){arm();tryBgm();}
 }
 function sync(field,{paused=false,active=null}={}){if(!match||!field)return;
  const nowSuspended=paused||doc.hidden;if(nowSuspended!==suspended){suspended=nowSuspended;if(suspended){generation++;playPending=null;bgm?.pause();stopEffects();}else{arm();tryBgm();}}
  for(const e of field.audioEvents||[]){if(e.id<=lastEvent)continue;lastEvent=e.id;if(field.tick-e.tick>5)continue;
   // Players hear all attacks and hits, but only their own steps; no CPU footstep spam.
   if(e.kind==='step'&&e.side!==active)continue;
   sound(e.kind,e.kind==='step'?.20:e.side===active||!active?1:.8);
  }
  if(field.phase==='finished'&&!finished){finished=true;bgm?.pause();}
 }
 function syncPreference(){
  const next=enabledPreference();if(next===enabled)return;enabled=next;
  if(enabled){blocked=false;arm();tryBgm();}else{generation++;playPending=null;bgm?.pause();stopEffects();}
  refresh();
 }
 button.addEventListener('click',()=>{
  enabled=!enabled;try{win.localStorage.setItem(fieldKey,enabled?'on':'off');win.localStorage.setItem(gridKey,enabled?'on':'off');}catch{}
  if(enabled){blocked=false;gesture();}else{generation++;playPending=null;bgm?.pause();stopEffects();}
  refresh();
 });
 for(const type of ['pointerdown','pointerup','touchend','click','keydown'])doc.addEventListener(type,gesture,{capture:true,passive:true});
 win.addEventListener('storage',e=>{if(e.key===fieldKey||e.key===gridKey||e.key===null)syncPreference();});
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden){bgm?.pause();stopEffects()}else if(match&&!finished&&!suspended){syncPreference();tryBgm();}});
 win.addEventListener('pagehide',()=>{bgm?.pause();stopEffects()});
 refresh();return Object.freeze({begin,stop,sync,arm});
}
