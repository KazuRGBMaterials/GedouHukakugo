// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.

import {isFinalClash,hearingStage,memories,makeMonitor,installFinaleStyle,preloadFinaleArt} from '../../v1.6.38/finale.js';
import {createBattleAudio as createFinaleAudio} from '../../v1.6.38/finale-audio.js';
import {INTERRUPTS,INTERRUPT_COOLDOWN,interruptCost,canPayInterrupt,insertInterrupt} from '../../v1.6.31/interrupt-rules.js';
import {installTerrainArt} from '../../v1.6.31/terrain-art.js';
import {MAX_STAMINA,staminaRate,staminaSource,scheduledStaminaRecovery,staminaRecoveryAmounts,applyStaminaRecovery} from '../../v1.6.31/stamina-rules.js';
import {allowsCharacterCommand,isMagnetic} from '../../v1.6.25/command-access.js';
import {MAGE_COMBO_SPEC,mageUnarmedProfile,mageMayUse,mageRejectUnavailable,mageStrikeReach,createMageMartialPicker} from '../../v1.6.52/mage-combat-rules.js?v=1';
import {hasAssignedCutins,cutinPlan,preloadCutins,loadCutinAsset} from '../../v1.6.25/battle-cutins.js';
import {defaultElevation,heightTile,isHigh,canWalkHeight,canClimbHeight} from '../../v1.6.25/elevation.js';
import {mapPassable,terrainAtMap} from '../../v1.6.25/content-core.js';
import {chooseDummy,dummyHP,dummyGraphics} from '../../v1.6.25/practice-rules.js';
import {createBattleAudio as sharedBattleAudio} from '../../v1.6.25/battle-audio.js';
import {battleGraphics as castGraphics} from '../../v1.4/scene-art.js?v=1';
import {battleArt,hasBattleArt,footprintFor} from '../../v1.6.19/battle-art.js?v=1';
import {battleGraphics as childCastGraphics,standingUrl} from '../../v1.5/scene-art.js?v=2';
import {referenceFor} from '../../v1.6.19/cutin-reference-art.js?v=original2';
import {actionGraphics as legacyActionGraphics,motionFrames,supportsMotion} from '../../v1.5/battle-motion-art.js?v=2';
import {namedBody,battlePartFrame} from '../../v1.6.41/battle-cast-parts.js?v=1';
import {createBattleSpriteDeck} from "../../v1.6.52/battle-sprite-deck.js?v=1";
import {continuationLabel,victoryMood,victoryHeading} from "../../v1.6.47/battle-victory.js?v=1";
import {chooseNayutaAction} from '../../v1.5/nayuta-ai.js?v=1';
const steppedMotion=new URLSearchParams(location.search).get('motion4')==='1';
import {installBossMusic} from '../../v1.4/battle-music.js?v=1';
import {characterCommand as baseCharacterCommand,straight,foxRange,rayCells,foxCells,analysisDuration,analysisMultiplier} from '../../v1.4/character-combat.js?v=1';
(function(){
"use strict";
// Ver1.7 only: Rain must reserve ten slots and finish the analysis on the tenth.
const allowsCommand=(name,id)=>mageMayUse(name,id,allowsCharacterCommand);
const rejectUnauthorizedAction=(name,action)=>mageRejectUnavailable(name,action,allowsCharacterCommand);
function rozaFinalScene(){const b=parent.shakudo;return !!b&&!b.freeVersus&&!b.revisit&&b.c===11&&['私たちの世界','わたしたちの世界'].includes(b.scenarioTitle);}
function nayutaTrained(){const b=parent.shakudo;return !!b&&!b.freeVersus&&!b.revisit&&b.nayutaTrained===true;}
function originalCharacterCommand(name,id,base){
 let command=baseCharacterCommand(name,id,base);
 if(name==='那由多'&&id==='quick')command={...command,name:'ビンタ'};
 if(name==='那由多'&&id==='fire'&&nayutaTrained())command={...command,name:'九煉宝燈'};
 if(name==='ロザ'){if(id==='fire')command={...command,name:'居合い'};if(id==='heavy'&&rozaFinalScene())command={...command,name:'瞬命閃'};}
 if(name==='メイジ'){
  const direct=mageUnarmedProfile(name,id,command);if(direct!==command)return direct;
  if(id==='fire')return {...command,id,name:'灼紅砲',area:'mageFan',radius:3};
  if(id==='jump')return {...command,id,name:'力溜め',mageCharge:true};
  if(id==='jumpSlash')return {...command,id,name:'突撃',area:'mageRush',radius:3};
 }
 // Roza: one-slot colored attacks, low stamina cost and lower per-hit damage.
 if(name==='ロザ'&&command.color&&new URLSearchParams(location.search).get('rozaFast')==='1'){
  // Lunar slash is the deliberate, heavier exception to Roza's fast ground attacks.
  if(id==='jumpSlash')return {...command,id,tc:2,impact:2,sc:2,damage:16,rozaAgile:true};
  const damage={quick:6,heavy:8,fire:9}[id];
  if(damage!==undefined)return {...command,id,tc:1,impact:1,sc:1,damage,rozaAgile:true};
 }
 if(name==='パッツェ'){
  const beams=id==='quick'?1:id==='heavy'?3:id==='fire'?6:0;
  if(beams)return {...command,name:beams===6?'リップルレーザー':beams===3?'レーザー（3基集中）':'レーザー（1基）',range:12,area:'ray',concentrated:true,beams,damage:Math.round(9*Math.pow(1.35,beams-1)),...(id==='fire'?{tc:7,impact:6,sc:4}:{} )};
 }
 return name==='レイン'&&id==='analyzer'?{...command,tc:10,impact:10}:command;
}
function characterCommand(name,id,base){const d=originalCharacterCommand(name,id,base),custom=practice?.character;return custom&&name===custom.base&&custom.damage?.[id]!==undefined?{...d,damage:custom.damage[id]}:d;}
const moveNames={
 メイジ:{quick:'パンチ',heavy:'キック',mageCombo:'パンチ→キック',fire:'灼紅砲',jump:'力溜め',jumpSlash:'突撃'},
 レイン:{quick:'速射',heavy:'コアショット',fire:'貫通射撃',jumpSlash:'空中射撃',analyzer:'アナライザー'},
 ロザ:{quick:'一閃',heavy:'断空斬',fire:'居合い',jumpSlash:'落月斬'},
 那由多:{quick:'ビンタ',heavy:'強打',fire:'狐火',jumpSlash:'空中打撃'},
 パッツェ:{quick:'レーザー（1基）',heavy:'レーザー（3基集中）',fire:'リップルレーザー',jumpSlash:'空中攻撃'},
 ヘルオル:{quick:'銃撃',heavy:'重兵器',fire:'蹂躙する人知',jumpSlash:'強襲'}
}
const practice=parent.shakudo.freeVersus===true&&!parent.shakudo.networkVersus?parent.shakudo.practice:null;
const fieldEncounter=parent.shakudo.fieldEncounter||null;
const encounterMap=fieldEncounter?.map||practice?.map||null;
const roster=parent.shakudo.event[2].split(',')
function actorName(side){
 if(practice&&side==='player'&&practice.character)return practice.character.base;
 if(parent.shakudo.freeVersus&&parent.shakudo.versusRoster?.[side])return parent.shakudo.versusRoster[side];
 if(parent.shakudo.event[4]==='six'&&side.startsWith('enemy'))return side==='enemy'?'武人':'幹部'+(Number(side.slice(5))-1);
 return roster[['player','ally','ally2','ally3'].indexOf(side)] ||
  (side.startsWith('enemy')?parent.shakudo.event[0]:'')
}
function mageFanCells(from,to,grid,radius=3){
 if(!from||!to)return [];const dx=to.x-from.x,dy=to.y-from.y;if(!dx&&!dy)return [];
 const cells=[];for(let y=Math.max(0,from.y-radius);y<=Math.min(grid.rows-1,from.y+radius);y++)for(let x=Math.max(0,from.x-radius);x<=Math.min(grid.columns-1,from.x+radius);x++){
  const vx=x-from.x,vy=y-from.y,dot=vx*dx+vy*dy,cross=vx*dy-vy*dx;if(dot>0&&Math.abs(cross)<=dot)cells.push({x,y});
 }return cells;
}
function mageRushPath(from,to){
 if(!from||!to)return [];let x=from.x,y=from.y;const dx=Math.abs(to.x-x),dy=-Math.abs(to.y-y),sx=Math.sign(to.x-x),sy=Math.sign(to.y-y);let err=dx+dy;const path=[];
 while(x!==to.x||y!==to.y){const e=2*err;if(e>=dy){err+=dy;x+=sx}if(e<=dx){err+=dx;y+=sy}path.push({x,y});}return path;
}
const isFinalDuel=bridge=>bridge?.c===13&&!bridge.freeVersus&&bridge.event[0]==='アルゲノン'&&bridge.event[4]==='last';
function skill(side,id,fallback){const name=actorName(side);if(id==='fire'&&name==='アルゲノン'&&isFinalDuel(parent.shakudo))return 'ブーンサテライツ';return name==='那由多'&&id==='fire'&&nayutaTrained()?'九煉宝燈':name==='ロザ'&&id==='heavy'&&rozaFinalScene()?'瞬命閃':moveNames[name]?.[id]||fallback}
// One 4 x 2 sprite atlas per character. Frame zero faces south.
function atlas(who){
 const fox=who==='那由多',blue=who==='レイン'
 const [hair,glint,coat,lit,accent]=fox?['#a62c23','#ff8453','#931c22','#ea3e24','#ffcc56']:
 blue?['#263777','#758ff7','#aebcd5','#f8f6ec','#5fefff']:['#171728','#535169','#21202a','#443a43','#eea95e']
 function frame(d){
  const k=Math.min(d,8-d),side=k===2,back=k>2,x=k===0||k===4?0:side?5:3
  let a=''
  function path(p,c,edge='#100f1b'){a+='<path d="'+p+'" fill="'+c+'" stroke="'+edge+'" stroke-width="1.2" stroke-linejoin="round"/>'}
  function r(x,y,w,h,c){a+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
  if(fox){
    path('M19 44Q1 52 2 29L7 34 6 24Q17 27 18 39Z','#da482b')
    path('M3 32L8 35 7 26 13 32 10 39 6 38Z','#ffdd94','none')
  }
  if(blue)path('M10 14Q6 27 3 36L10 32 7 40 23 30 29 39 30 16Z',hair)
  for(let i of [-1,1]){
    let b=18+i*(side?3:5)
    r(b-2,37,6,15,'#110f1e');r(b-1,39,3,9,'#46445b');r(b-2+(x?1:0),49,8,4,'#131223');r(b-1,49,5,1,accent)
  }
  path('M14 21L25 21 30 29 27 33 32 46 23 43 20 35 15 45 6 47 12 31 10 25Z',coat)
  path('M14 23L20 29 16 38 10 43 14 32Z M23 23L27 28 25 32 29 42 23 39Z',lit,'none')
  r(12,32,15,3,'#211d28');r(18+x,32,4,3,accent)
  if(fox)path('M11 27L7 40 15 38 16 29 M25 27L26 39 35 37 30 26Z',lit)
  else {r(9,26,4,10,coat);r(10,36,4,3,'#f4b482')}
  if(!blue&&!fox)path('M22 36L38 19 35 26 24 38Z','#ccddec')
  if(blue){r(22,29,16,5,'#202540');r(24,30,12,1,accent);r(25,33,4,5,'#282133')}
  r(23,34,4,4,'#ffd29d')
  if(fox)path('M30 29Q22 25 32 16L32 21 36 19Q38 28 30 29Z','#ffad36','#ffee98')
  r(13,21,14,3,accent)
  if(fox)path('M10 15L10 1 18 9 25 8 32 1 29 16Z',glint)
  path('M9 17L10 9 16 6 24 6 30 10 31 19 28 23 12 22Z',hair)
  if(!back){
   r(13+x,12,13,9,'#ffcea0');r(15+x,21,9,2,'#e49770')
   for(let i of side?[22]:[15,23]){r(i+x,16,2,4,'#221629');r(i+x,16,2,1,accent)}
   r(19+x,21,2,1,'#a95e53')
  }
  path('M8 16L11 9 17 5 25 6 30 10 32 15 25 12 19 16 20 12 14 17 12 23 8 21Z',hair,'none')
  path('M11 13L16 7 25 8 19 9 15 13 16 10Z',glint,'none')
  if(back&&blue)path('M10 14L29 14 31 37 24 32 21 40 18 34 10 37Z',hair,'none')
  if(!blue&&!fox)path('M8 16L6 11 10 12 8 6 14 8 17 3 21 7 27 4 26 9 32 7 29 12Z',hair,'none')
  return '<g transform="translate('+(d%4*40+(d>4?40:0))+' '+(Math.floor(d/4)*56+(fox?8:0))+') scale('+(d>4?-1:1)+' '+(fox?.85:1)+')">'+a+'</g>'
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" shape-rendering="crispEdges">'+Array.from({length:8},(_,d)=>frame(d)).join('')+'</svg>'
 return {mode:'layered',width:40,height:56,columns:4,rows:2,order:['cast'],layers:{cast:'data:image/svg+xml,'+encodeURIComponent(svg)}}
}
const freeVersus=parent.shakudo.freeVersus===true;
const localVersus=freeVersus&&parent.shakudo.localVersus===true;
const versusMode=freeVersus?(parent.shakudo.versusMode||'duel'):null;
const versusRoster=freeVersus?(parent.shakudo.versusRoster||{player:roster[0],enemy:parent.shakudo.event[0]}):{};
const versusHumans=freeVersus?(parent.shakudo.versusHumans||['player',...(localVersus?['enemy']:[])]):[];
const keepArt=new Set(['メイジ','ナナシ','ネームレス']);
const bossSpan=footprintFor(parent.shakudo.event);
const spanArt=(who,pose=0)=>{const span=who===parent.shakudo.event[0]?bossSpan:1;const a=battleArt(who,pose,span);if(a)return a;const b=who==='那由多'&&new URLSearchParams(location.search).get('nayutaBoost')==='1'?childCastGraphics(who,pose):castGraphics(who,pose);return span===1?b:{...b,width:b.width*span,height:b.height*span};};
const encounterArtNames=freeVersus?Object.values(versusRoster):parent.shakudo.event[4]==='six'?['武人','幹部1','幹部2','幹部3','幹部4','幹部5']:[parent.shakudo.event[0]];
const artFor=new Map([...new Set([...roster,...encounterArtNames])].filter(who=>!keepArt.has(who)).map(who=>[who,spanArt(who)]))

const factories=Object.create(null),cache=Object.create(null);
function use(id){
 if(!cache[id]){cache[id]={};factories[id](cache[id],use)}
 return cache[id];
}
// Shared encounter-specific rules: visible to entry, rules, and grid UI factories.
const cageBoost=parent.shakudo.event[4]==='cage'&&new URLSearchParams(location.search).get('cageBoost')==='1';
// Current story only: hard CAGE tuning; legacy cageBoost remains unchanged.
const cageHard=cageBoost&&new URLSearchParams(location.search).get('cageHard')==='1';
// Current story: only the second Hellor encounter, in chapter 11.
const hellorRematch=parent.shakudo.c===11&&parent.shakudo.event[0]==='ヘルオル'&&parent.shakudo.event[4]==='hellor'&&new URLSearchParams(location.search).get('hellorRematch')==='1';
const hellorFirst=parent.shakudo.c===9&&parent.shakudo.event[0]==='ヘルオル'&&parent.shakudo.event[4]==='hellor'&&new URLSearchParams(location.search).get('hellorFirst')==='1';
 const rozaCyborgBoost=parent.shakudo.c===4&&parent.shakudo.event[0]==='サイボーグ';
const nayutaBoost=parent.shakudo.event[0]==='那由多'&&new URLSearchParams(location.search).get('nayutaBoost')==='1';
// Story boss: telegraphed high-output attack at slot 20, then every 12 slots.
const nayutaWarning=t=>t>=16&&((t-16)%12)<4;
const nayutaChargeEnd=t=>20+12*Math.floor((t-16)/12);
// Keep the release tick, aim and origin together: the warned cells must match the hit.
const nayutaForecast=(b,t)=>{
 const forecast=b.grid?.nayutaForecast;
 return forecast&&forecast.start<=t&&t<=forecast.impact&&b.grid.nayutaCancelledBlast!==forecast.impact?forecast:null;
};
const nayutaCharging=(b,t)=>{const forecast=nayutaForecast(b,t);return !!forecast&&t<forecast.impact;};
// Alternate corner-only and directional patterns. The directional aim is fixed at charge start.
const nayutaPattern=t=>Math.floor((t-16)/12)%2===0?'corners':'front';
const nayutaFacing=(from,to)=>{const a=Math.round(Math.atan2(to.y-from.y,to.x-from.x)/(Math.PI/4))*Math.PI/4;return {x:Math.round(Math.cos(a)),y:Math.round(Math.sin(a))};};
const nayutaSafe=(p,g,t,origin=g.enemy,heading=g.nayutaAim)=>nayutaPattern(t)==='corners'
 ?(p.x===0||p.x===g.columns-1)&&(p.y===0||p.y===g.rows-1)
 :!!origin&&!!heading&&((p.x-origin.x)*heading.x+(p.y-origin.y)*heading.y<=0);
const nayutaSafeLabel=t=>nayutaPattern(t)==='corners'?'四隅のみ':'那由多の後方・側面';
const nayutaLive=b=>nayutaBoost&&b.enemy?.hp>0&&b.phase!=='finished';
const nayutaBlastSpec=Object.freeze({name:'大規模火炎（仮）',tc:1,impact:1,sc:0,level:5,color:'red',damage:180,area:'blast'});
factories["next/battle/entry.js"]=function(exports,use){

const {
  COMMANDS, TIMELINE_SIZE, SHIFT_STAMINA, createBattle, canReserve, reserve,
  canShiftImpact, shiftImpact, startBattle, nextAction, nextRecovery, advanceBattle:advanceCoreBattle, fighterName:coreFighterName,
  isManual, setAutomatic, setQueuedTarget, setQueuedLanding, interruptOption, reserveInterrupt, prepareInterruptAI
}=use("battle/rules.js");
const { createBattleAudio }=use("battle/audio.js");
const { victoryFanfare,createVictoryGate }=use("next/battle/victory-fanfare.js");
const { MOVE, cellName, gridSides, targetFor, teamOf, PARTY_SIDES, FOE_SIDES, normalizeGridSize, plannedPosition }=use("battle/grid-rules.js");
const {FOE_SIDES:uiFoes}=use("battle/grid-rules.js");

const { bindBattleFullscreen }=use("battle/fullscreen.js");
const { bindGameTaps }=use("assets/game-taps.js");
const { nextContent:battleContent, graphicsForBattle }=use("next/content/index.js");
const { createLayeredSpriteRenderer }=use("shared/modkit/layered-sprite.js");
const { createBattleAI }=use("battle/content/ai-services.js");
const { withWaitHealthRecovery }=use("next/battle/rest-recovery.js");

const advanceBattle = withWaitHealthRecovery(advanceCoreBattle, {
  sidesForBattle: state => state.grid ? gridSides(state) : ["player","enemy"]
});

const el = id => document.getElementById(id);
const labels = { mageCombo:"連撃", climb:"跳上", magnet:'磁力', quick: "通常", heavy: "強打", fire: "火炎", guard: "防御", dodge: "回避", jump: "ジャンプ", jumpSlash: "空中斬り" };
const colorNames = { yellow: "黄", blue: "青", red: "赤" };
const windups = { mageCombo:"連撃の構え", quick: "踏み込み", heavy: "振りかぶり", fire: "詠唱中", jumpSlash: "空中で構え" };
const bridge=parent.shakudo;
const [boss,enemyHP,lineup,total,special]=bridge.event;
const finalDuel=isFinalDuel(bridge);
const team=lineup.split(',');
const six=special==='six';
const cage=special==='cage';

if(six){for(const ids of new Set([uiFoes,FOE_SIDES]))ids.push('enemy5','enemy6')}
const {bindBattleGrid}=use("battle/grid-ui.js");
const names = { player: "MAGE", enemy: "ネームレス" };
const fighterName = (battle,side) => {
  if(freeVersus&&versusRoster[side])return versusMode==='ffa'?`${Object.keys(versusRoster).indexOf(side)+1}P ${versusRoster[side]}`:versusRoster[side];
  if(team[PARTY_SIDES.indexOf(side)])return team[PARTY_SIDES.indexOf(side)];
  if(six&&FOE_SIDES.includes(side))return side==='enemy'?'武人':'幹部'+FOE_SIDES.indexOf(side);
  if(onlineMode&&onlineState?.roster?.[side])return onlineState.roster[side].label;
  const label=coreFighterName(battle,side);
  return side.startsWith("enemy") && !battle.grid?.enemyName
    ? label.replace("訓練用の見張り","ネームレス") : label;
};
const warnings = { heavy: "heavyWarning", fire: "fireWarning" };
const outcomeSounds = { 勝利: "victory", 敗北: "defeat", 相打ち: "draw" };
const planningSeconds = 8;
const urlParams = new URLSearchParams(window.location.search);
const onlineMode=freeVersus&&bridge.networkVersus===true;
const gridMode=true;
let onlineState=null,onlineSide=null,onlineHost=false,onlineAdapter=null,onlineCode=null,onlineHasBattle=false;
const canControl = side=>onlineMode?onlineSide===side:freeVersus?versusHumans.includes(side):true;
const visualSelect = el("next-visual-mode");
const characterSelect = el("next-character");
const layerPortrait = createLayeredSpriteRenderer();
const actorVisual = (side, state) => {
  if(practice&&side==='enemy')return dummyGraphics();
  if(practice&&side==='player'&&practice.character?.graphics){const g=practice.character.graphics;return {mode:"layered",width:g.width,height:g.height,columns:4,rows:2,order:["cast"],layers:{cast:g.src}};}
  const who=actorName(side),cast=artFor.get(who);
  const span=who===parent.shakudo.event[0]?bossSpan:1;
  const named=visualSelect?.value==='legacy'?null:namedBody(who,0,span);
  // Authored identities take precedence over the old generic soldier/cyborg or reused M-AGE sheet.
  if(named)return named;
  const mob=window.GedouMobArt?.graphics(who);if(mob)return mob;
  // Free versus resolves each slot from its selected character, never the story/default dropdown.
  if(freeVersus&&!keepArt.has(who)){
    const a=state?.[side]?.actions?.find(a=>a.status==='pending'&&a.start<=state.tick+1&&a.impact>=state.tick+1);
    return a?.spec?.damage||a?.commandId==='analyzer'?spanArt(who,1):(cast||spanArt(who));
  }
  if(freeVersus&&keepArt.has(who)){const key=who==='メイジ'?'mage-next':who==='ネームレス'?'nameless':null; if(key){const g=battleContent.registry.get('characters',key)?.graphics;if(g)return g;} if(who==='ナナシ')return castGraphics(who,0);}
  if(cast){const a=state?.[side]?.actions?.find(a=>a.status==="pending"&&a.start<=state.tick+1&&a.impact>=state.tick+1);return a?.spec?.damage||a?.commandId==="analyzer"?(spanArt(who,1)):cast}
  if(onlineMode&&onlineState?.roster?.[side]&&side.startsWith("enemy")&&visualSelect?.value!=="legacy")return battleContent.registry.get("characters","mage-next")?.graphics;
  if (visualSelect?.value === "legacy") return battleContent.visualFor(side,state);
  if (side.startsWith("enemy") && !state?.grid) return battleContent.registry.get("characters","nameless")?.graphics;
  if (!side.startsWith("enemy") && characterSelect?.value)
    return battleContent.registry.get("characters",characterSelect.value)?.graphics
      || graphicsForBattle(side,state,battleContent);
  return graphicsForBattle(side,state,battleContent);
};
if (characterSelect) {
  // The provisional test character must never be the default MAGE artwork.
  const choices = battleContent.registry.list("characters")
    .filter(person => person.id !== "layered-demo" && person.id !== "nameless")
    .sort((a,b)=> (b.id==="mage-next")-(a.id==="mage-next"))
    .map(person => {
    const option=document.createElement("option");
    option.value=person.id; option.textContent=person.displayName;
    return option;
  });
  characterSelect.replaceChildren(...choices);
  characterSelect.value="mage-next";
  if(freeVersus){characterSelect.disabled=true;const label=characterSelect.closest("label");if(label)label.hidden=true;}
}
const battleAI = createBattleAI();
const enemyName = urlParams.get("encounter")?.trim().slice(0, 40);
const enemyChoiceField = gridMode ? el("grid-enemy") : null;
const tacticsField = gridMode ? el("grid-tactics") : null;
if (enemyChoiceField) {
  const previous = enemyChoiceField.value;
  const options = battleContent.registry.list("enemies").filter(enemy => enemy.id !== "default").map(enemy => {
    const option = document.createElement("option");
    option.value = enemy.id;
    option.textContent = enemy.displayName;
    return option;
  });
  if (options.length) enemyChoiceField.replaceChildren(...options);
  enemyChoiceField.value = previous==="default" ? "nameless" : previous;
}
const terrainChoiceField = gridMode ? el("grid-terrain") : null;
if (terrainChoiceField) {
  const previous = terrainChoiceField.value;
  const options = battleContent.registry.list("maps").filter(map => !map.file).map(map => {
    const option = document.createElement("option");
    option.value = map.id;
    option.textContent = map.displayName;
    return option;
  });
  if (options.length) terrainChoiceField.replaceChildren(...options);
  terrainChoiceField.value = previous;
}
if (enemyChoiceField && enemyName) {
  if (enemyName === "ネームレス") {
    enemyChoiceField.value="nameless";
  } else if (enemyName === "ヘルオル") {
    enemyChoiceField.value = "hellor";
  } else {
    const option = document.createElement("option");
    option.value = "encounter";
    option.textContent = enemyName;
    enemyChoiceField.append(option);
    enemyChoiceField.value = "encounter";
  }
}
// Selecting Hellor defaults to the strongest AI. Other strategies remain
// available if explicitly selected afterwards.
let hellorAutoOptimal = false;
if(enemyChoiceField?.value==="hellor" && tacticsField?.value==="standard"){
  tacticsField.value="optimal";
  hellorAutoOptimal=true;
}
const sizeField = gridMode ? el("grid-size") : null;
const columnsField = gridMode ? el("grid-columns") : null;
const rowsField = gridMode ? el("grid-rows") : null;
const profileFields = gridMode ? {
  risk: el("grid-risk"), waste: el("grid-waste"), style: el("grid-style")
} : null;
const automatic = { player: false, ally: true, ally2: true, ally3: true };

// Keep the two-person screen unchanged while adding extra fighter panels on demand.
function addFighterPanel(side, base) {
  const panel = el(`${base}-state`).cloneNode(true);
  panel.id = `${side}-state`;
  panel.querySelectorAll("[id]").forEach(child => {
    child.id = child.id.replace(base, side);
  });
  if (side.startsWith("ally")) panel.querySelector(".party-select").textContent = `味方${side.slice(4)}`;
  else panel.querySelector("b").textContent = `敵${side.slice(5)}`;
  panel.hidden = true;
  el("battle-main").querySelector(".arena").append(panel);

  const label = el(`${base}-belt-label`).cloneNode(true);
  const track = el(`${base}-belt`).cloneNode(true);
  label.id = `${side}-belt-label`;
  label.textContent = side.startsWith("ally") ? `味方${side.slice(4)}` : `敵${side.slice(5)}`;
  track.id = `${side}-belt`;
  track.replaceChildren();
  label.hidden = true;
  track.hidden = true;
  if (side.startsWith("enemy")) el("player-belt-label").before(label, track);
  else el("ally-belt").parentNode.append(label, track);
}
if (gridMode) {
  for (const [side, base] of [["ally2", "ally"], ["enemy3", "enemy2"], ["ally3", "ally"], ["enemy4", "enemy2"]]) {
    addFighterPanel(side, base);
  }
  const currentSize = sizeField.value || "1:1";
  const choices = [];
  for (let playerCount = 1; playerCount <= 4; playerCount++) {
    for (let enemyCount = 1; enemyCount <= 4; enemyCount++) {
      const option = document.createElement("option");
      option.value = `${playerCount}:${enemyCount}`;
      option.textContent = `${playerCount}対${enemyCount}`;
      choices.push(option);
    }
  }
  sizeField.replaceChildren(...choices);
  sizeField.value = currentSize;
}
if(six){addFighterPanel("enemy5","enemy2");addFighterPanel("enemy6","enemy2")}
sizeField.value=team.length+':'+Math.min(4,Number(total));
enemyChoiceField.selectedOptions[0].textContent=boss;
if(six)sizeField.selectedOptions[0].textContent="1対6";
let battle = newBattle();
let controlled = "player";
let targets = {};
let preparation = planningSeconds;
let planningTimer = null;
let battleTimer = null;
const intervalMs = gridMode ? 1600 : 1000;
let paused=false, remaining=intervalMs, deadline=0;
function armClock(delay=intervalMs){
  clearTimeout(battleTimer);
  deadline=performance.now()+delay;
  battleTimer=setTimeout(()=>{
    battleTimer=null;
    if(paused||battle.phase!=="running")return;
    if(cutinActive)return;
    stepBattle();
  },delay);
}
function pauseClock(){
  if(onlineMode||paused||battle.phase!=="running")return;
  remaining=cutinActive?intervalMs:Math.max(0,deadline-performance.now());
  clearTimeout(battleTimer);
  battleTimer=null;
  paused=true;
  audio.setMusic(false,{rewind:false});
  render();
}
function resumeClock(){
  if(!paused||battle.phase!=="running")return;
  paused=false;
  audio.setMusic(true);
  if(!cutinActive)armClock(remaining);
  render();
}
document.addEventListener("visibilitychange",()=>{if(document.hidden)pauseClock()});
window.addEventListener("pagehide",pauseClock);
document.addEventListener("keydown",event=>{
  if(event.code!=="KeyP"||event.repeat||event.altKey||event.ctrlKey||event.metaKey||onlineMode||
      battle.phase!=="running"||event.target.closest("input,select,textarea,[contenteditable]"))return;
  event.preventDefault();
  el("start").click();
});
let largestHit = null;
const displayedHits = {};
const buttons = new Map();
const bgmElement=el("battle-bgm");
bgmElement.src=new URL('../battle/battle-loop.wav',location.href).href;bgmElement.preload='metadata';
try{installBossMusic(bgmElement,boss,special)}catch(error){console.warn("Boss BGM generation unavailable; using existing battle music",error)}
const audio = (finalDuel?createFinaleAudio:createBattleAudio)(bgmElement,{victoryEffect:victoryFanfare});
const hearingLine=finalDuel?document.createElement('p'):null;
let hearing=0,hearingSince=0;
if(hearingLine){
 installFinaleStyle();
 document.body.dataset.finaleHd='true';
 preloadFinaleArt();
 hearingLine.id='final-hearing';hearingLine.hidden=true;hearingLine.setAttribute('role','status');
 const hint=document.createElement('p');hint.className='grid-info';
 hint.textContent='アルゲノンは赤技を構えている。赤技の★を同じ枠に重ねられる。';
 el('grid-plan').after(hint,hearingLine);
 // The hint is only about the opening preview, not later enemy actions.
 el('start').addEventListener('click',()=>{hint.hidden=true;});
 el('reset').addEventListener('click',()=>{hint.hidden=false;});
}
function resetHearing(){
 if(!finalDuel)return;
 hearing=0;hearingSince=0;delete el('battle-main').dataset.hearing;
 hearingLine.hidden=true;hearingLine.textContent='';
 audio.setPerspective(0);
}
function updateHearing(){
 if(!finalDuel||battle.phase!=='running')return;
 const next=hearingStage(hearing,battle.tick,battle.enemy.hp,battle.enemy.maxHp,hearingSince);
 if(next!==hearing){
  hearing=next;hearingSince=battle.tick;el('battle-main').dataset.hearing=String(hearing);
  hearingLine.hidden=false;hearingLine.textContent=['','右側の音が遠のく。','途切れ途切れのノイズ。','音が、消えた。'][hearing];
  audio.setPerspective(hearing);
 }
 if(hearing===2&&(battle.tick-hearingSince)%2===0)audio.play('sensoryStatic');
}
const finalAuthorCue=!freeVersus&&boss==='アルゲノン'&&special==='last';
const originalBossMusic=bgmElement.src;
let authorBossURL=null,authorBossStarted=false;
if(finalAuthorCue)window.GedouAuthorMusic?.prepare('fast').then(url=>{authorBossURL=url;switchFinalMusic();}).catch(e=>console.warn('Author boss music fallback',e));
function switchFinalMusic(){
 if(!finalAuthorCue||!authorBossURL||authorBossStarted||battle.phase!=='running'||!battle.enemy?.hp||battle.enemy.hp>battle.enemy.maxHp/2)return;
 authorBossStarted=true;bgmElement.pause();bgmElement.src=authorBossURL;bgmElement.loop=true;audio.syncMusic();
}

const victoryGate=createVictoryGate(()=>audio.play("victory"));
let renderGrid;
if (gridMode) {
  el("grid-panel").hidden = false;
  el("grid-instructions").hidden = false;
  el("player-control").hidden = false;
  document.title = "外道不覚悟 | 戦闘 V1.3";
  el("battle-title").textContent = freeVersus&&versusMode!=='duel'?(versusMode==='ffa'?'バトルロイヤル':'チーム戦'):boss;
  document.body.classList.add("grid-mode");
  // Texture drawing is optional, deferred until the grid is initialized.
  setTimeout(()=>installTerrainArt(document),0);
  renderGrid = bindBattleGrid({
    visualFor: actorVisual,
    spriteContext: side => ({
      enabled: visualSelect?.value!=="legacy"&&!(practice&&(side==="enemy"||side==="player"&&practice.character?.graphics)),
      target: targets[side], cage, finalDuel, ...cutinFlags()
    }),
    terrainFor: (x,y,scene)=>encounterMap?terrainAtMap(encounterMap,x,y):battleContent.terrainFor(x,y,scene),
    online:six||freeVersus,canControl,nameFor:side=>fighterName(battle,side),
    onMove: position => queue(canReserve(battle,controlled,"move",position)?"move":"climb", position),
    onTarget: side => {
      targets[controlled] = side;
      if(onlineMode){if(!canControl(controlled))return;if(editableAttackForOnline())onlineAdapter?.send({kind:"target",target:side});render();return;}
      const updated = setQueuedTarget(battle, controlled, side);
      el("input-status").textContent = updated
        ? `${fighterName(battle, controlled)}の次の攻撃 → ${fighterName(battle, side)}`
        : `次の攻撃対象 → ${fighterName(battle, side)}`;
      render();
    },
    onLanding: position => {
      if(onlineMode){if(canControl(controlled))onlineAdapter?.send({kind:"landing",...position});return;}
      if (setQueuedLanding(battle, controlled, position)) {
        el("input-status").textContent = `${actorName(controlled)==="メイジ"?"突撃の到達地点":"空中技の着地点"} → ${cellName(position)}`;
        render();
      }
    },
    onSelect: selectFighter
  });
  el("grid-terrain").addEventListener("change", () => render());
  const elevationStyle=document.createElement("style");elevationStyle.textContent=".grid-board .grid-cell.terrain-high{background:linear-gradient(#c09a61 0 10%,#a6804d 10% 76%,#61452d 76%);border:2px solid #f4d59b;box-shadow:inset 0 -4px 0 #533a2b}.grid-board .grid-cell.terrain-slope{background:repeating-linear-gradient(0deg,#896b4a 0 7px,#a28962 7px 12px);border:1px solid #d7c19c}.grid-board .grid-cell.grid-climb{outline:2px dashed #ffe7a4;outline-offset:-4px}";document.head.append(elevationStyle);
  if(encounterMap){el("grid-terrain").disabled=true;const style=document.createElement("style");style.textContent=".grid-board .grid-cell.terrain-wall{background:repeating-linear-gradient(135deg,#3b4255 0 7px,#242937 7px 14px);border:1px solid #6d7386}";document.head.append(style);}
  for (const side of PARTY_SIDES) {
    el(`${side}-select`).addEventListener("click", () => selectFighter(side));
    el(`${side}-mode`).addEventListener("click", () => {
      if(onlineMode)return;
      const enabled = !battle[side]?.automatic;
      if (!setAutomatic(battle, side, enabled)) return;
      automatic[side] = enabled;
      el("input-status").textContent = `${fighterName(battle, side)} · ${enabled ? "AUTO" : "手動"}`;
      render();
    });
  }
  for (const field of [sizeField, enemyChoiceField, tacticsField, columnsField, rowsField, ...Object.values(profileFields)]) field.addEventListener("change", () => {
    if (!canChooseProfile()) return;
    if(field===enemyChoiceField){
      if(enemyChoiceField.value==="hellor" && tacticsField.value!=="optimal"){
        tacticsField.value="optimal";
        hellorAutoOptimal=true;
      }else if(enemyChoiceField.value!=="hellor" && hellorAutoOptimal
          && tacticsField.value==="optimal"){
        tacticsField.value="standard";
        hellorAutoOptimal=false;
      }
    }else if(field===tacticsField){
      hellorAutoOptimal=false;
    }
    battle = newBattle();
    controlled = "player";
    targets = {};
    render();
  });
}

function newBattle() {
  if (!profileFields) return createBattle();
  const { risk, waste, style } = profileFields;
  const [players, enemies] = (sizeField.value || "1:1").split(":").map(Number);
  const columns=encounterMap?encounterMap.width:Math.max(normalizeGridSize(columnsField.value),freeVersus&&players+enemies>=5?7:5,bossSpan===3?11:bossSpan===2?9:5);
  const rows=encounterMap?encounterMap.height:Math.max(normalizeGridSize(rowsField.value),freeVersus&&players+enemies>=5?7:5,bossSpan===3?9:bossSpan===2?7:5);
  columnsField.value = columns;
  rowsField.value = rows;
  const encounterId = boss==="ヘルオル"&&(!freeVersus||versusMode==='duel')?"hellor":"nameless";
  const encounter = battleContent.enemyFor(encounterId);
  const state=createBattle(true, { risk: risk.value, waste: waste.value, style: style.value },
    { players, enemies,
      enemyName: encounterId === "encounter" ? enemyName
        : encounterId === "default" ? undefined : encounter?.displayName,
      enemyType: encounter?.battleType === "hellor" ? "hellor" : "default",
      enemyDefinitionId: encounterId,
      deciders: battleAI.forEnemy(encounter),
      enemyTactics: freeVersus&&versusMode!=='duel'?'standard':boss==="ヘルオル"||cageHard?"optimal":tacticsField.value,
      automatic:freeVersus?Object.fromEntries(PARTY_SIDES.map(id=>[id,!versusHumans.includes(id)])):automatic, columns, rows,versusMode,versusHumans,manualEnemySides:freeVersus?versusHumans.filter(id=>FOE_SIDES.includes(id)):six?FOE_SIDES:[] });
  state.grid.enemyName=boss;
  if(six){
    state.enemy5=structuredClone(state.enemy);
    state.enemy6=structuredClone(state.enemy);
    state.grid.enemy5={x:2,y:1};state.grid.enemy6={x:2,y:3};
    state.grid.manualEnemySides=[];
  }
  for(const id of gridSides(state)){
    const hp=FOE_SIDES.includes(id)?Number(enemyHP)*(hellorRematch?3:hellorFirst?3:rozaCyborgBoost?4:cageHard?7:cageBoost?3:nayutaBoost?2:1):id!=='player'?90:
       six?500:special==='last'?220:team[0]==='メイジ'?135:105;
    state[id].hp=state[id].maxHp=practice?(id==="enemy"?practice.dummyHP:practice.character?.hp||100):freeVersus?100:hp;
  }
  if(fieldEncounter){state.player.hp=fieldEncounter.playerHP;state.player.maxHp=fieldEncounter.playerMaxHP;state.enemy.hp=fieldEncounter.enemyHP;state.enemy.maxHp=fieldEncounter.enemyMaxHP;}
  return state;
}

function canChooseProfile() { return false;
  if(onlineMode)return false;
  return battle.phase === "planning" && PARTY_SIDES.every(side => !battle[side]?.actions.length);
}

function selectFighter(side) {
  if (!canControl(side)||!battle[side]?.hp || battle.phase === "finished") return;
  controlled = side;
  el("input-status").textContent = `操作キャラ · ${fighterName(battle, side)}`;
  render();
}

const mageMartialPicker=createMageMartialPicker(document,el("commands"));
for (const [id, command] of Object.entries(COMMANDS)) {
  if(id==="climb")continue;
  const button = document.createElement("button");
  button.type = "button";
  button.hidden=!allowsCommand(actorName(controlled),id);button.disabled=button.hidden;button.setAttribute("aria-hidden",String(button.hidden));
  if (command.color) button.className = command.color;
  const caption=document.createElement("span");caption.textContent=command.name;button.append(caption);
  const data = document.createElement("small");
  data.textContent = id === "wait" ? "TC 1 · SC 0 · ST+2／HP+2（無被弾）"
    : `${command.tc}枠 ★${command.impact} · SC${command.sc} · Lv${command.level}`;
  button.append(data);
  if (command.requires) button.title = "直前にジャンプを予約してください";
  button.addEventListener("click", () => {queue(id);mageMartialPicker.closeIfStrike(id);});
  buttons.set(id, button);
  el("commands").append(button);
  mageMartialPicker.register(id,button);
}

const interruptButtons=[];
for(const kind of ['guard','dodge','counter','disrupt','cover']){
 const button=document.createElement('button');button.type='button';
 button.addEventListener('click',()=>executeInterrupt(kind));el('interrupt-actions').append(button);
 interruptButtons.push({kind,button});
}
for(const [label,dx,dy] of [['↑',0,-1],['←',-1,0],['↓',0,1],['→',1,0]]){
 const button=document.createElement('button');button.type='button';
 button.addEventListener('click',()=>{const from=battle.grid?.[controlled];if(from)executeInterrupt('move',{x:from.x+dx,y:from.y+dy});});
 el('interrupt-move').append(button);interruptButtons.push({kind:'move',button,label,dx,dy});
}
function executeInterrupt(kind,destination){
 if(cutinActive||!canControl(controlled)||!isManual(battle,controlled))return;
 const option=interruptOption(battle,controlled,kind,destination,targets[controlled]);
 if(!option.ok){el('input-status').textContent=option.reason;return;}
 audio.unlock();
 if(onlineMode){onlineAdapter?.send({kind:'interrupt',command:kind,...destination,target:option.target||'',tick:battle.tick+1});return;}
 if(reserveInterrupt(battle,controlled,kind,destination,option.target)){
  el('input-status').textContent=INTERRUPTS[kind].label+'を次の枠に割り込み。';render();
 }
}
function renderInterruptPanel(manual){
 const panel=el('interrupt-panel'),actor=battle[controlled],tick=battle.tick+1;
 // The panel remains visible as a single compact row while closed.
 panel.hidden=!battle.grid;
 if(!battle.grid)return;
 const left=Math.max(0,(actor?.interruptReadyAt??0)-tick);
 let count=0;
 for(const row of interruptButtons){
  const from=battle.grid[controlled],dest=row.kind==='move'?{x:from.x+row.dx,y:from.y+row.dy}:undefined;
  const opt=interruptOption(battle,controlled,row.kind,dest,targets[controlled]);
  const cost=interruptCost(row.kind,actorName(controlled));
  row.button.textContent=row.kind==='move'?row.label+' 移動 '+cost:INTERRUPTS[row.kind].label+' '+cost;
  row.button.hidden=row.kind==='cover'&&actorName(controlled)!=='メイジ';
  row.button.disabled=row.button.hidden||!manual||!opt.ok;row.button.title=opt.ok?(opt.target?fighterName(battle,opt.target)+' · ':'')+'ST'+cost:opt.reason;
  if(!row.button.disabled)count++;
 }
 el('interrupt-state').textContent=battle.phase==='planning'?'戦闘開始後':battle.phase==='finished'?'戦闘終了':left?'再使用まで '+left+'枠':count?'次枠に使用可':'条件未成立';
 const overlap=nextAction(battle,controlled);
 el('interrupt-hint').textContent=(overlap&&!overlap.interrupt?'重なる予約「'+skill(controlled,overlap.commandId,overlap.spec?.name||'移動')+'」を中断。':'次の枠を使用。')+' 返金なし・反応に再反応不可。移動は矢印で方向指定。';
}
function editableAttackForOnline(){return battle[controlled]?.actions.some(a=>a.status==="pending"&&!a.interrupt&&(["quick","heavy","mageCombo","jumpSlash","analyzer","magnet"].includes(a.commandId)||a.spec?.area==='ray'||a.spec?.area==='mageFan')&&(battle.phase==="planning"||a.impact===battle.tick+1));}
function queue(id, destination) {
  if(!allowsCommand(actorName(controlled),id))return;
  if(onlineMode){if(canControl(controlled)&&isManual(battle,controlled)){audio.unlock();onlineAdapter?.send({kind:"reserve",command:id,...destination,target:targets[controlled]||""});}return;}
  if(id==='magnet'&&targets[controlled]&&!battle.grid?.magneticMarks?.[controlled]?.[targets[controlled]]){el('input-status').textContent='磁力を付与した相手を選択してください。';return;}
  if (!isManual(battle, controlled) || !reserve(battle, controlled, id, destination, targets[controlled])) return;
  audio.unlock();
  const message = destination ? `${cellName(destination)}へ${id==="climb"?"跳び乗る":"移動する"}予約（SC ${id==="climb"?COMMANDS.climb.sc:MOVE.sc}）。` : `${skill(controlled,id,COMMANDS[id].name)}を予約。`;
  el("input-status").textContent = battle.ally ? `${fighterName(battle, controlled)} · ${message}` : message;
  if (battle.phase === "planning") {
    audio.setMusic(true);
    if (!gridMode && planningTimer === null) {
      planningTimer = setInterval(() => {
        preparation--;
        if (preparation <= 0) launch();
        else render();
      }, 1000);
    }
  }
  render();
}

function launch() {
  if(onlineMode){if(onlineHost)onlineAdapter?.start();return;}
  if (battle.phase !== "planning") return;
  clearInterval(planningTimer);
  planningTimer = null;
  startBattle(battle);
  audio.setMusic(true);
  audio.play("start");
  playEnemyWarning(.26);
  paused=false; armClock();
  render();
}

function playEnemyWarning(delay = 0) {
  const action = FOE_SIDES.filter(side => battle[side]).map(side => nextAction(battle, side))
    .find(next => next?.start === battle.tick + 1 && next.status === "pending" && warnings[next.commandId]);
  const warning = warnings[action?.commandId];
  if (warning) audio.play(warning, delay);
}

function playImpact() {
  const { player, enemy } = battle.lastHits;
  const received = player?.tick === battle.tick ? player : null;
  const dealt = enemy?.tick === battle.tick ? enemy : null;
  const hit = battle.grid?.roundHits.find(row => row.to === "player") ?? battle.grid?.roundHits[0] ?? received ?? dealt;
  if (!hit) return false;

  audio.play(hit.attack.color);
  if (hit.evading) audio.play("dodge", .05);
  else if (hit.guardFactor < 1) audio.play("guard", .05);
  else if (hit.clashWin) audio.play("clash", .05);
  else if (received) audio.play(hit.multiplier > 1 ? "critical" : "damage", .06);
  return true;
}

// Presentation-only cut-in: use final positive-damage hits, never reservations.
function selectBattleCutins(hits,processed,tick){
 const selected=new Map();
 for(const hit of hits||[]){
  if(!hit||hit.tick!==tick||!(hit.damage>0)||hit.evading||!hit.from||processed?.[hit.from]?.interrupt)continue;
  const id=processed?.[hit.from]?.commandId||hit.attack?.id;
  const jump=id==='jumpSlash',red=hit.attack?.color==='red',core=actorName(hit.from)==='レイン'&&id==='heavy';
  if(!jump&&!red&&!core&&!(actorName(hit.from)==='那由多'&&id==='quick')&&!(actorName(hit.from)==='ロザ'&&id==='heavy'&&rozaFinalScene())&&!(actorName(hit.from)==='ロザ'&&id==='fire'))continue;
  const key=hit.from+'|'+(hit.attack?.area==='blast'?'blast':id||hit.attack?.name||'red');
  if(!selected.has(key))selected.set(key,{side:hit.from,jump,red,attack:hit.attack,id});
 }
 for(const entry of battle.grid?.rainAnalyzerCutins||[]){
  if(entry.tick===tick&&actorName(entry.side)==='レイン')selected.set(entry.side+'|analyzer',{side:entry.side,id:'analyzer'});
 }
 for(const entry of battle.grid?.mageCutins||[]){if(entry.tick===tick&&actorName(entry.side)==='メイジ')selected.set(entry.side+'|'+entry.id,{side:entry.side,id:entry.id,jump:entry.id==='jumpSlash'});}
 return [...selected.values()];
}
const originalImages=new Map(),cutinSheets=new Map();
const readyImage=im=>!!(im?.complete&&im.naturalWidth);
const cutinFlags=()=>({rainBlood:!freeVersus&&!bridge.revisit&&bridge.c===11&&['私たちの世界','わたしたちの世界'].includes(bridge.scenarioTitle),rozaFinal:rozaFinalScene(),nayutaTrained:nayutaTrained()});
function preloadCutinArt(){
 const active=new Set([...roster,...encounterArtNames,...Object.keys(versusRoster).map(actorName)]);
 preloadCutins(active,cutinFlags());
 // Keep independent original references for characters not covered by the four new sets.
 for(const name of active){
  if(hasAssignedCutins(name))continue;
  if(name==='ヘルオル')for(const jump of [false,true]){
   const art=referenceFor(name,jump);if(!art?.original||originalImages.has(art.id))continue;
   const im=new Image();im.decoding='async';im.src=art.original;originalImages.set(art.id,im);
  }
 }
}
const cutinPortraits=new Map();
function cutinArt(name){
 const sheet=cutinSheets.get(name);
 if(sheet?.complete&&sheet.naturalWidth===640&&sheet.naturalHeight===368){
  const c=document.createElement('canvas');c.width=160;c.height=184;
  c.getContext('2d').drawImage(sheet,0,0,160,184,0,0,160,184);return c;
 }
 const im=document.createElement('img');im.alt=name;
 if(!cutinPortraits.has(name))cutinPortraits.set(name,standingUrl(name,name==='ヘルオル'?'anger':'neutral'));
 im.src=cutinPortraits.get(name);return im;
}
const cutinStyle=document.createElement('style');
cutinStyle.textContent=`
#commands button[hidden],#commands [aria-hidden="true"]{display:none!important}
#battle-cutin .cutin-wait{color:#fff0d8;font:600 16px system-ui;text-align:center;padding:24px}
#battle-cutin{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#100b18;isolation:isolate;touch-action:none}
#battle-cutin[hidden]{display:none!important}
#battle-cutin>img,#battle-cutin>canvas{display:block;width:100%;height:100%;object-fit:contain;image-rendering:auto}
`;
document.head.append(cutinStyle);
const cutinOverlay=document.createElement('div');cutinOverlay.id='battle-cutin';cutinOverlay.hidden=true;cutinOverlay.setAttribute('aria-hidden','true');document.body.append(cutinOverlay);
let cutinTimer=null,cutinActive=false,cutinEpoch=0;
function clearBattleCutin(){
 cutinEpoch++;clearTimeout(cutinTimer);cutinTimer=null;
 cutinActive=false;cutinOverlay.hidden=true;cutinOverlay.setAttribute('aria-hidden','true');cutinOverlay.replaceChildren();
}
document.addEventListener('keydown',e=>{if(cutinActive){
 const skip=cutinOverlay.querySelector('[data-finale-monitor] button');
 if(skip&&e.key==='Escape'){e.preventDefault();skip.click();return;}
 if(skip&&e.target===skip&&['Tab','Enter',' '].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();
}},true);
// Author-assigned cut-ins always take precedence, including practice and versus.
function presentBattleTick(processed,done){
 const entries=selectBattleCutins(battle.grid?.roundHits,processed,battle.tick);
 if(finalDuel&&battle.grid?.finalMonitorTick===battle.tick)entries.unshift({finalMonitor:true});
 if(!entries.length){if(cutinActive)clearBattleCutin();done();return;}
 clearBattleCutin();const owner=cutinEpoch,current=battle,tick=battle.tick;let index=0;
 const valid=()=>owner===cutinEpoch&&battle===current&&battle.tick===tick;
 const discard=()=>{if(owner===cutinEpoch)clearBattleCutin();};
 const fail=e=>{console.warn("Cut-in presentation:",e);if(valid()){clearBattleCutin();done();}else discard();};
 const display=node=>{cutinOverlay.replaceChildren(node);cutinOverlay.hidden=false;cutinActive=true;};
 const message=text=>{const node=document.createElement('div');node.className='cutin-wait';node.textContent=text;return node;};
 const later=(fn,ms)=>{cutinTimer=setTimeout(()=>{if(valid())Promise.resolve().then(fn).catch(fail);else discard();},ms);};
 const show=async()=>{
  if(!valid()){discard();return;}
  if(index>=entries.length){clearBattleCutin();done();return;}
  const entry=entries[index++];
  if(entry.finalMonitor){
   const monitor=makeMonitor();let frame=0;const priorFocus=document.activeElement;
   const leave=()=>{clearTimeout(cutinTimer);cutinOverlay.setAttribute('aria-hidden','true');if(document.activeElement===monitor.skip)priorFocus?.focus?.({preventScroll:true});return show();};
   const next=()=>{if(frame>=memories.length)return leave();monitor.show(frame++);later(next,1650);};
   monitor.skip.addEventListener('click',()=>{if(valid())leave().catch(fail);},{once:true});
   display(monitor.node);cutinOverlay.setAttribute('aria-hidden','false');monitor.skip.focus({preventScroll:true});next();return;
  }
  const name=actorName(entry.side),plan=cutinPlan(name,entry.id,cutinFlags(),entry.attack);
  if(plan){
   display(message(name+'：カットイン準備中'));
   const [standing,special]=await Promise.allSettled([loadCutinAsset(name,plan.standing),plan.skill?loadCutinAsset(name,plan.skill):Promise.resolve(null)]);
   if(!valid()){discard();return;}
   const a=standing.status==='fulfilled'?standing.value:null,b=special.status==='fulfilled'?special.value:null;
   const showSpecial=()=>{if(!b){display(message(name+'：指定技画像を読み込めませんでした'));later(show,400);return;}display(b);b.animate?.([{transform:'translateX(35%)',opacity:.35},{transform:'translateX(0)',opacity:1}],{duration:220,easing:'ease-out'});later(show,650);};
   if(a){display(a);if(plan.skill)later(showSpecial,350);else later(show,750);}
   else if(b){console.warn('Standing cut-in not available',name);showSpecial();}
   else{display(message(name+'：指定カットインの読み込みに失敗しました'));later(show,600);}
   return;
  }
  const art=name==='ヘルオル'?referenceFor(name,entry.jump):null;
  if(art&&readyImage(originalImages.get(art.id))){display(originalImages.get(art.id));}else display(cutinArt(name));
  later(show,1000);
 };
 show().catch(fail);
}

function emitBattleEffects(){
 const hits=(battle.grid?.roundHits||[]).filter(h=>h.tick===battle.tick).map(h=>({from:h.from,to:h.to,damage:h.damage,evading:h.evading,color:h.attack?.color,actor:actorName(h.from)}));
 if(hits.length)window.dispatchEvent(new CustomEvent('gedou-impact',{detail:hits}));
}
function stepBattle() {
  prepareInterruptAI(battle);
  const recovery = nextRecovery(battle, controlled);
  const processed = renderGrid ? Object.fromEntries(gridSides(battle).map(side => [side, nextAction(battle, side)])) : null;
  advanceBattle(battle);
  updateHearing();
  publishFieldResult();
  if(cage&&battle.outcome==='勝利'){battle.enemy.hp=1;battle.outcome='中枢停止';}
  for (const hit of battle.grid?.roundHits ?? []) {
    if (teamOf(hit.to) === "player" && hit.damage > (largestHit?.damage ?? 0)) largestHit = hit;
  }
  presentBattleTick(processed,()=>{
  switchFinalMusic();
  const impacted = playImpact();
  if (battle.phase === "finished") {
    clearTimeout(battleTimer);
    audio.setMusic(false);
    audio.play(outcomeSounds[battle.outcome]||"victory", impacted ? .35 : 0);
  } else {
    if (recovery.source === "待機" && (!recovery.full || recovery.reserved)) audio.play("recover", impacted ? .28 : 0);
    playEnemyWarning(impacted ? .28 : 0);
  }
  render(processed);
  emitBattleEffects();
  if(battle.phase==="running"&&!paused&&!onlineMode)armClock();
  });
}

function slot(className, text) {
  const item = document.createElement("div");
  item.className = className;
  item.textContent = text;
  return item;
}

function makeTrack(actor, tick, side) {
  return Array.from({ length: TIMELINE_SIZE }, (_, i) => {
    const time = tick + i + 1;
    const action = actor.hp && actor.actions.find(item => item.start <= time && item.end >= time && item.status !== "stopped");
    if (!action) return slot("beat", "·");
    if(action.interrupt){
      const node=slot("beat interrupt-slot "+(action.spec?.color||""),"割★");
      node.title=INTERRUPTS[action.interrupt].label+" · "+time+"枠目";return node;
    }
    if (["move","climb"].includes(action.commandId)) {
      const text = action.destination ? `${action.commandId==="climb"?"跳":"→"}${cellName(action.destination)}` : "追跡";
      const node = slot("beat movement-slot", text);
      node.title = `${time}枠目 ${text} · スタミナ ${action.commandId==="climb"?COMMANDS.climb.sc:MOVE.sc}消費`;
      return node;
    }
    if (action.commandId === "wait") {
      const node = slot("beat", "待機 +2");
      node.title = `${time}枠目 待機でスタミナを2回復`;
      return node;
    }
    const first = time === action.start;
    const impact = time === action.impact;
    const text = (first ? skill(side,action.commandId,labels[action.commandId]||"").slice(0,2) : "") + (impact ? "★" : "");
    const strikeClass = impact ? i === 0 ? " strike imminent" : " strike" : "";
    const node = slot(`beat ${COMMANDS[action.commandId].color ?? ""}${strikeClass}`, text || "–");
    node.title = `${time}枠目 ${skill(side,action.commandId,COMMANDS[action.commandId].name)}${impact ? " インパクト" : ""}`;
    return node;
  });
}

function resources(actor) {
  const reserved = actor.recoveryReserved ? `（回復${actor.recoveryReserved}予約済み）` : "";
  return `HP ${actor.hp}/${actor.maxHp} · スタミナ ${actor.stamina}${reserved}`;
}

function commandName(command,side) {
  const display=skill(side,command.id||Object.keys(COMMANDS).find(id=>COMMANDS[id]===command),command.name)
  return command.color ? `${display}（${colorNames[command.color]}）` : display;
}

function renderFighter(side) {
  const portrait = el(`${side}-pose`)?.querySelector(".sprite");
  if (portrait) {
    const graphics = actorVisual(side,battle);
    const layered = layerPortrait.face(portrait,graphics,0);
    portrait.classList.toggle("next-layered-pose",layered);
  }
  const pose = el(`${side}-pose`);
  const cue = el(`${side}-cue`);
  const action = battle.phase === "finished" ? null : nextAction(battle, side);
  const command = action && (action.spec||COMMANDS[action.commandId]);
  const untilImpact = action ? action.impact - battle.tick : 0;

  let stage = "idle";
  let message = battle.phase === "finished" ? "戦闘終了" : "次の枠は空き";
  if (!battle[side].hp) {
    message = "戦闘不能";
  } else if(action?.interrupt){
    stage="strike";message="次の枠 · "+INTERRUPTS[action.interrupt].label+"（割★）";
  } else if (["move","climb"].includes(action?.commandId)) {
    message = action.destination ? `次の枠 · ${cellName(action.destination)}へ${action.commandId==="climb"?"跳び乗る":"移動"}` : "次の枠 · 追跡";
  } else if (command) {
    if (action.status === "stopped") {
      message = `技が中断された · ${skill(side,action.commandId,command.name)}`;
    } else if (!command.damage) {
      message = `次の枠 · ${skill(side,action.commandId,command.name)}`;
    } else if (untilImpact > 1) {
      stage = "windup";
      message = `${commandName(command,side)} · ${moveNames[actorName(side)]?"構え":windups[action.commandId]} · ★まであと${untilImpact}枠`;
    } else if (untilImpact === 1) {
      stage = "strike";
      message = `次の枠で★ · ${commandName(command,side)}（${action.impact}枠目）`;
    } else {
      stage = "recovery";
      message = `技の戻り中 · ${commandName(command,side)}`;
    }
  }

  if (pose) {
    pose.dataset.stage = stage;
    pose.dataset.move = action?.commandId ?? "";
    pose.dataset.color = command?.color ?? "";
  }
  cue.className = `cue ${command?.color ?? ""}`;
  cue.textContent = message;
}

function renderImpact(side) {
  const hits = battle.grid ? gridSides(battle).filter(id => teamOf(id) === side).map(id => battle.lastHits[id]).filter(Boolean) : [];
  const hit = hits.reduce((latest, row) => row.tick > latest.tick ? row : latest, hits[0]) ?? battle.lastHits[side];
  if (displayedHits[side] === hit) return;
  displayedHits[side] = hit;
  const panel = el(`${side}-impact`);
  if (!hit) {
    panel.textContent = side === "player" ? "まだ攻撃を受けていません。" : "";
    return;
  }

  const heading = slot("impact-time", `${hit.tick}枠目 · ${side === "player" ? "受けた攻撃" : "仕掛けた攻撃"}`);
  const target = hit.target ? `${commandName(hit.target,hit.to)}${hit.afterImpact ? "の戻り中" : "中"}` : "空き枠";
  const attacker = hit.from ? fighterName(battle, hit.from) : side === "player" ? names.enemy : names.player;
  const defender = hit.to ? fighterName(battle, hit.to) : names[side];
  const row = slot("impact-row", `${attacker}の${commandName(hit.attack,hit.from)} → ${defender}（${target}） · `);
  if (hit.evading) {
    row.append("回避成功");
  } else {
    const reason = hit.clashWin ? "同時発動で技を潰した" : hit.guardFactor < 1 ? "防御"
      : hit.multiplier > 1 ? "色相性で増加" : hit.multiplier < 1 ? "色相性で軽減" : "等倍";
    const factors = [hit.multiplier, hit.guardFactor].filter(factor => factor !== 1);
    const calculation = factors.length ? `（${hit.attack.damage} × ${factors.join(" × ")}）` : "";
    const damage = document.createElement("strong");
    damage.textContent = `${hit.damage}ダメージ`;
    row.append(damage, `${calculation} · ${reason}`);
  }
  panel.replaceChildren(heading, row);
}

function renderRecovery() {
  const cue = el("stamina-cue");
  const { source, committed, gain } = nextRecovery(battle, controlled);
  if (battle.ally) el("stamina-label").textContent = `${fighterName(battle, controlled)}の次の回復`;
  else el("stamina-label").textContent = "次のスタミナ回復";
  cue.className = "stamina-cue";
  if (!battle[controlled].hp && battle.phase !== "finished") {
    cue.textContent = `${fighterName(battle, controlled)}は戦闘不能`;
  } else if (battle.phase === "finished") {
    cue.textContent = "戦闘終了";
  } else if (!source) {
    cue.textContent = `${battle.tick + 1}枠目 · 回復なし`;
  } else {
    const details = [gain ? `スタミナ +${gain}` : "", committed ? `${committed}を予約済みの技に充当` : ""].filter(Boolean);
    const recovery = details.join("、") || "満タン";
    cue.textContent = `${battle.tick + 1}枠目 · ${source} · ${recovery}`;
    if (details.length) cue.className += " recovering";
  }
}

function renderGridAdvice() {
  const panel = el("grid-defeat");
  panel.hidden = battle.outcome !== "敗北" || !largestHit;
  if (panel.hidden) return;
  const { tick, damage, target, attack, guardFactor, afterImpact } = largestHit;
  const retry = guardFactor < 1
    ? `その攻撃が届くマスから、${tick - 1}枠目までに離れる手を試してみましょう。`
    : `${tick}枠目に間合いを保って「防御」するか、${tick - 1}枠目までに範囲外へ移動してみましょう。`;
  const during = target ? `${commandName(target,largestHit.to)}${afterImpact ? "の戻り中" : "中"}に` : "";
  el("grid-defeat-tip").textContent = `${tick}枠目に${during}${commandName(attack,largestHit.from)}を受け、最大${damage}ダメージ。 ${retry}`;
}

function renderParty() {
  for (const side of PARTY_SIDES) {
    const actor = battle[side];
    const selected = !!actor && side === controlled;
    const mode = el(`${side}-mode`);
    const selector = el(`${side}-select`);
    const name = fighterName(battle, side);
    const inactive = !actor?.hp || battle.phase === "finished";
    mode.disabled = inactive||onlineMode||freeVersus;
    selector.disabled = inactive||!canControl(side);
    selector.textContent=name;
    mode.textContent = actor?.automatic ? "AUTO" : "手動";
    mode.setAttribute("aria-pressed", String(!!actor?.automatic));
    mode.setAttribute("aria-label", `${name}の自動操作`);
    selector.setAttribute("aria-pressed", String(selected));
    el(`${side}-belt`).classList.toggle("party-belt", selected);
    el(`${side}-belt-label`).classList.toggle("party-belt-label", selected);
  }
}

function publishFieldResult(){if(fieldEncounter)bridge.fieldResult={phase:battle.phase,outcome:battle.outcome,playerHP:battle.player.hp,enemyHP:battle.enemy.hp};}
function render(processed) {
  publishFieldResult();
  if(cutinActive)return;
  if(onlineMode){controlled=onlineSide&&battle[onlineSide]?onlineSide:"player";}
  else if (!battle[controlled]?.hp) {
    controlled = (freeVersus?versusHumans:PARTY_SIDES).find(side => battle[side]?.hp) ?? controlled;
  }
  const sides = battle.grid ? gridSides(battle) : ["player", "enemy"];
  for (const side of sides) {
    const markedBy=Object.keys(battle.grid?.magneticMarks??{}).filter(id=>battle[id]?.hp&&battle.grid.magneticMarks[id]?.[side]);
    el(`${side}-resources`).textContent = resources(battle[side])+(markedBy.length?' · 磁力付与 '+markedBy.map(id=>fighterName(battle,id)).join('／'):'');
    renderFighter(side);
    el(`${side}-belt`).replaceChildren(...makeTrack(battle[side], battle.tick,side));
  }
  for (const side of ["ally", "ally2", "ally3", "enemy2", "enemy3", "enemy4"]) {
    el(`${side}-state`).hidden = !battle[side];
    el(`${side}-belt`).hidden = !battle[side];
    el(`${side}-belt-label`).hidden = !battle[side];
  }
  el("enemy-belt-label").textContent = battle.enemy2 ? "敵1" : "敵";
  if(onlineMode)for(const side of sides){el(`${side}-belt-label`).textContent=fighterName(battle,side);el(`${side}-belt`).classList.toggle("party-belt",side===onlineSide);el(`${side}-belt-label`).classList.toggle("party-belt-label",side===onlineSide);}
  el("battle-enemy-name").textContent = fighterName(battle, "enemy");
  for (const side of FOE_SIDES.slice(1)) {
    if (battle[side]) el(`battle-${side}-name`).textContent = fighterName(battle, side);
  }
  document.body.classList.toggle("large-party", sides.length >= 6);
  document.body.classList.toggle("hellor-mode", battle.grid?.enemyType === "hellor");
  renderImpact("player");
  renderImpact("enemy");
  renderRecovery();
  const status = battle.phase === "finished" ? battle.outcome : battle.phase === "planning"
    ? planningTimer === null ? "コマンドを選んで初手を予約してください。" : `初手の入力 残り ${preparation} 秒`
    : `戦闘中 · ${battle.tick} 枠経過`;
  el("battle-status").textContent = gridMode && battle.phase === "planning"
    ? "技や移動を予約し、準備ができたら「戦闘開始」。" : status;
  if(onlineMode){const won=onlineSide&&(teamOf(onlineSide)==="enemy"?battle.outcome==="敗北":battle.outcome==="勝利");el("battle-status").textContent=(onlineSide?`操作：${fighterName(battle,onlineSide)} · `:"観戦 · ")+(battle.phase==="finished"?(battle.outcome==="相打ち"?"相打ち":onlineSide?(won?"勝利":"敗北"):battle.outcome==="勝利"?"味方側勝利":"敵側勝利"):battle.phase==="planning"?"初手を予約してください":`${battle.tick}枠経過`);}
  if (renderGrid) {
    targets[controlled] = targetFor(battle, controlled, targets[controlled]);
    renderGrid(battle, processed, controlled, targets[controlled]);
    renderParty();
    renderGridAdvice();
    const editable = canChooseProfile();
    el("grid-personality").disabled = !editable || battle.grid.enemyType === "hellor"
      || battle.grid.enemyTactics === "optimal";
    sizeField.disabled = !editable;
    enemyChoiceField.disabled = !editable;
    tacticsField.disabled = !editable;
    columnsField.disabled = !editable;
    rowsField.disabled = !editable;
    const teamTactics = battle.grid.enemyTactics;
    const teamCount = FOE_SIDES.filter(id => !!battle[id]).length;
    const hints = {
      standard: "標準：これまでと同じ敵AIです。",
      isolate: "各個撃破：倒しやすい相手を見極め、確実に仕留めます。",
      focus: "集団集中：敵チームが同じ相手を狙い、攻撃のタイミングも合わせようとします。",
      ruthless: "卑劣漢：弱った相手と無防備な相手を狙い、防御と奇襲を使い分けます。",
      bait: teamCount < 2 ? "囮戦術は敵2人以上で成立。1人なら通常の追撃に切り替わります。"
        : "囮戦術：先頭の敵が攻撃を引き受け、仲間が隙を突きます。",
      protect: teamCount < 2 ? "庇う戦術は敵2人以上で成立。1人なら通常の追撃に切り替わります。"
        : "庇う戦術：先頭の敵が仲間へ接近し、防御中なら隣の味方への単体攻撃を1回肩代わりします。",
      optimal: "最強：確定済みの行動・技相性・位置・仲間の予約・スタミナを読み、2手先まで候補を評価。未入力の行動は予知できません。" 
    };
    el("grid-tactics-hint").textContent =
      battle.grid.enemyType==="hellor" && teamTactics==="optimal"
        ? "ヘルオル・最強：2手先を読んで追い詰め、こちらが最後の1人でとどめを刺せる時だけ、1回の行動猶予（最大5枠）を与える。猶予は一度きり。"
        : hints[teamTactics] || hints.standard;
    el("grid-profile-hint").textContent = battle.grid.enemyTactics === "optimal"
      ? "最強AIは独立した評価ロジックで行動するため、敵の性格3項目は適用されません。"
      : battle.grid.enemyType === "hellor"
      ? "ヘルオル：弱った相手を狙い、予約済みの攻撃を見て防御・回避し、隙を突く。性格設定は無効。"
      : editable ? "人数・マス目・敵の種類・性格・戦術は最初の予約前に変更できます。"
      : "人数・マス目・敵の種類・性格・戦術を変えるには「最初から」を押してください。";
  }
  el("time-axis").replaceChildren(...Array.from({length: TIMELINE_SIZE}, (_,i) => slot("beat-number", battle.tick + i + 1)));
  const manual = canControl(controlled)&&isManual(battle, controlled);
  renderInterruptPanel(manual);
  mageMartialPicker.update(actorName(controlled)==="メイジ",manual);
  el("commands").setAttribute("aria-label", `${fighterName(battle, controlled)}のコマンド入力`);
  for (const [id, button] of buttons) {
    const allowed=allowsCommand(actorName(controlled),id);
    button.hidden=!allowed;button.disabled=!allowed;button.setAttribute("aria-hidden",String(!allowed));
    if(!allowed)continue;
    const c=characterCommand(actorName(controlled),id,COMMANDS[id]);
    const title=skill(controlled,id,c.name);
    if(button.children[0].textContent!==title)button.children[0].textContent=title;
    if(id!=="wait")button.children[1].textContent=`${c.tc}枠 ★${c.impact} · SC${c.sc} · ${c.analysis?"弱点解析":c.area==="fox"?"周囲3マス":c.area==="mageFan"?"前方扇形3マス":c.area==="mageRush"?"経路攻撃3マス":c.mageStrike==="kick"?"最大2マス":c.mageStrike?"近接1マス":c.range?"直線"+c.range+"マス":"Lv"+c.level}${c.damage?" · 威力"+c.damage:""}`;
    if(id==='magnet'){button.children[1].textContent=`2枠 ★1 · SC2 · ${Object.keys(battle.grid?.magneticMarks?.[controlled]??{}).filter(id=>battle[id]?.hp).length?'最大2マス引寄せ':'打撃命中で解禁'}`;button.title='打撃を当てた敵を最大2マス引き寄せる。攻撃判定より先に移動。';}
    if(id==="jumpSlash"&&battle.grid&&isHigh(battle.grid,plannedPosition(battle,controlled))&&actorName(controlled)!=="メイジ"){button.children[1].textContent+=" · 高台：ジャンプ不要";button.title="高台からジャンプ攻撃を直接予約できます";}else if(id==="jumpSlash")button.title=actorName(controlled)==="メイジ"?"直前に力溜めを予約してください":"直前にジャンプを予約してください";
    button.disabled = !manual || !canReserve(battle, controlled, id);
  }
  if(six)for(const side of ["enemy5","enemy6"]){
    for(const suffix of ["-state","-belt","-belt-label"])el(side+suffix).hidden=false;
  }
  for(const s of PARTY_SIDES)if(battle[s])el(s+'-belt-label').textContent=fighterName(battle,s);
  if(freeVersus){const alive=versusHumans.filter(id=>battle[id]?.hp>0);bridge.switchSide=alive.length>1?()=>selectFighter(alive[(alive.indexOf(controlled)+1)%alive.length]):null;
   for(const id of sides){el(id+'-belt-label').textContent=fighterName(battle,id);el(id+'-belt').classList.toggle('party-belt',id===controlled);el(id+'-belt-label').classList.toggle('party-belt-label',id===controlled);}
   bridge.activeSide=controlled;bridge.outcome=battle.outcome;bridge.winner=battle.grid.versusWinner;bridge.canSwitch=alive.length>1;
   if(battle.phase==='finished'&&versusMode==='ffa')el('battle-status').textContent=bridge.winner?fighterName(battle,bridge.winner)+' 優勝':'引き分け';
   if(battle.phase==='finished'&&versusMode==='team')el('battle-status').textContent=battle.outcome==='相打ち'?'引き分け':battle.outcome==='勝利'?'Aチーム 勝利':'Bチーム 勝利';
  }
  const finished=battle.phase==='finished',won=['勝利','中枢停止'].includes(battle.outcome);
  const gift=bridge.giftAvailable&&battle.phase==='planning'&&!battle.gift;
  bridge.hint(finished?(won?(cage?'中枢残存 1　那由多へ':'勝利　次の場面へ'):'敗北　再挑戦'):(freeVersus&&versusMode!=='duel'?(versusMode==='ffa'?'バトルロイヤル':'チーム戦'):boss)+'　'+(paused?'停止中':battle.phase==='planning'?'戦闘準備':battle.tick+' 枠経過'),finished||gift,finished?(won?continuationLabel:'再戦'):gift?'ロザからの餞別':'');
  bridge.act=()=>{
    if(finished){if(won||fieldEncounter)bridge.done(!!battle.gift);else el('reset').click();return}
    if(gift){
      const affected=(six?FOE_SIDES.slice(1):FOE_SIDES).filter(s=>battle[s]?.hp>0);
      for(const s of affected){for(let i=0;i<3;i++)reserve(battle,s,"wait");}
      battle.gift=true;
      el("input-status").textContent="臆病者の一撃！　"+(six?"武人以外の５人":affected.length+"人")+"を３枠足止めした。";
      render();
    }
  };
  const runControl=el("start");
  runControl.hidden=onlineMode ? battle.phase !== "planning" || !onlineHost : battle.phase==="finished";
  runControl.textContent=battle.phase==="running"&&!onlineMode ? (paused?"▶ 再開":"Ⅱ ポーズ") : "戦闘開始";
  runControl.title="戦闘中は P キーでも一時停止・再開";
  document.body.classList.toggle("clock-paused",paused);
  if(paused)el("battle-status").textContent="一時停止中 · "+battle.tick+" 枠経過 · 予約できます";
  el("shift").disabled = !manual || !canShiftImpact(battle, controlled);
  el("battle-log").replaceChildren(...battle.events.map(text => {
    const entry = document.createElement("p");
    entry.textContent = text;
    return entry;
  }));
}

el("start").addEventListener("click", () => {
  audio.unlock();
  if(!onlineMode&&battle.phase==="running"){if(paused)resumeClock();else pauseClock();return;}
  launch();
});
document.addEventListener('pointerdown',()=>audio.unlock(),{capture:true,passive:true});
const soundButton = el("battle-sound");
const audioPreference="gedo-field-sound-enabled-v1";
let initialSound=true;try{initialSound=localStorage.getItem(audioPreference)!=="off"}catch{}
soundButton.setAttribute("aria-pressed",String(initialSound));el("battle-sound-state").textContent=initialSound?"ON":"OFF";audio.setEnabled(initialSound);
soundButton.addEventListener("click", () => {
  const enabled = soundButton.getAttribute("aria-pressed") !== "true";
  soundButton.setAttribute("aria-pressed", String(enabled));
  el("battle-sound-state").textContent = enabled ? "ON" : "OFF";
  audio.setEnabled(enabled);if(finalDuel&&enabled)audio.unlock();
  try{localStorage.setItem(audioPreference,enabled?"on":"off")}catch{}
  if (enabled) audio.unlock();
});
document.addEventListener("visibilitychange", audio.syncMusic);
el("shift").title = `火炎の発生と後続を1枠遅らせる（スタミナ ${SHIFT_STAMINA}）`;
el("shift").addEventListener("click", () => {
  if(onlineMode){if(canControl(controlled))onlineAdapter?.send({kind:"shift"});return;}
  if (isManual(battle, controlled) && shiftImpact(battle, controlled)) {
    el("input-status").textContent = "火炎の発生を1枠遅らせました。";
    render();
  }
});
el("reset").addEventListener("click", () => {
  if(onlineMode)return;
  clearBattleCutin();
  clearInterval(planningTimer);
  clearTimeout(battleTimer);
  planningTimer = null;
  battleTimer = null;
  audio.setMusic(false);
  audio.stopEffects();
  paused=false; remaining=intervalMs;
  preparation = planningSeconds;
  battle = newBattle();
  resetHearing();
  if(authorBossStarted){authorBossStarted=false;bgmElement.src=originalBossMusic;}
  controlled = "player";
  targets = {};
  largestHit = null;
  el("input-status").textContent = "";
  render();
});
if(fieldEncounter){el("reset").hidden=true;el("reset").disabled=true;}
visualSelect?.addEventListener("change",()=>render());
characterSelect?.addEventListener("change",()=>render());
bindBattleFullscreen(el("battle-main"), el("battle-fullscreen"));
bindGameTaps(document);
if(onlineMode){
 onlineSide=bridge.networkSide||null;onlineHost=!!bridge.networkHost;
 onlineAdapter={send:input=>bridge.networkSend(input),start:()=>bridge.networkStart()};
 const clone=value=>JSON.parse(JSON.stringify(value));
 // The host executes the very same rules as local play. Guests render only host snapshots.
 const port={
  initial:()=>clone(battle),
  apply:(state,side,input)=>{
   if(!state?.[side]?.hp||state.phase==='finished'||!isManual(state,side))return false;
   const cell=Number.isInteger(input.x)&&Number.isInteger(input.y)&&input.x>=0&&input.y>=0?{x:input.x,y:input.y}:undefined;
   if(input.kind==='reserve')return reserve(state,side,input.command,cell,input.target||undefined);
   if(input.kind==='interrupt')return input.tick===state.tick+1&&reserveInterrupt(state,side,input.command,cell,input.target||undefined);
   if(input.kind==='shift')return shiftImpact(state,side);
   if(input.kind==='target')return setQueuedTarget(state,side,input.target);
   if(input.kind==='landing')return setQueuedLanding(state,side,cell);
   return false;
  },
  begin:state=>startBattle(state),
  tick:state=>{prepareInterruptAI(state);const processed=Object.fromEntries(gridSides(state).map(id=>[id,nextAction(state,id)]));advanceBattle(state);return clone(Object.fromEntries(Object.entries(processed).filter(([,a])=>a)));},
  display:(state,processed)=>{
   const phase=battle.phase,prev=battle.tick;
   if(!onlineHasBattle){battle=clone(state);onlineHasBattle=true;targets={};}
   else Object.assign(battle,clone(state));
   if(phase==='planning'&&battle.phase==='running'){audio.setMusic(true);audio.play('start');}
   if(battle.tick>prev){presentBattleTick(processed,()=>{playImpact();if(battle.phase==='finished')audio.setMusic(false);render(processed);emitBattleEffects();});}
    else if(!cutinActive){if(battle.phase==='finished')audio.setMusic(false);render();}
  },
  status:message=>{el('input-status').textContent=message;}
 };
 el('reset').hidden=true;
 bridge.networkReady(port);
}
render();
window.GedouMobArt?.whenReady(()=>render());
// Asset requests cannot delay initial battle-ready handshake.
setTimeout(()=>{try{preloadCutinArt()}catch(e){console.warn('Cut-in preload',e)}},0);
// First vertical slice: only the pursuit scene. A query switch preserves the old renderer.
if(!fieldEncounter&&!freeVersus&&boss==='追手'&&!window.GedouMobArt?.kind(boss)&&urlParams.get('graphics')!=='legacy'){
 setTimeout(()=>import('../../v1.6.19/hd-stage.js?v=1').then(mod=>mod.mountHDStage({host:el('grid-playfield'),units:el('grid-units'),actors:team})).then(adapter=>{if(adapter)window.addEventListener('pagehide',e=>{if(!e.persisted)adapter.dispose()},{once:true});}).catch(e=>console.warn('Optional HD street',e)),250);
}

;Object.assign(exports,{});
};
factories["battle/audio.js"]=function(exports,use){
const createBattleAudio=sharedBattleAudio;

;Object.assign(exports,{createBattleAudio});
};
factories["next/battle/victory-fanfare.js"]=function(exports,use){
/** Original celebratory cue: brass-like layered voices, bass and percussion.
 * Uses the existing battle audio envelope and master volume.
 */
function victoryFanfare(t,{tone,noise}){
 const phrase=[[0,.15,392],[.16,.15,494],[.32,.16,587],[.50,.30,784],[.85,.15,659],[1.02,.16,784],[1.20,.72,1046.5]];
 for(const [offset,duration,f] of phrase){
  tone(t+offset,duration,f,f,.095,"triangle");
  tone(t+offset,duration,f,f,.036,"sawtooth");
  tone(t+offset,duration,f/2,f/2,.043,"triangle");
 }
 for(const [offset,duration,root,third,fifth] of [[0,.46,196,247,294],[.50,.60,196,262,330],[1.20,1.32,130.81,164.81,196]]){
  for(const f of [root,third,fifth])tone(t+offset,duration,f,f,.046,"triangle");
 }
 for(const offset of [0,.32,.50,.85,1.20]){
  tone(t+offset,.13,85,43,.13,"sine");
  noise(t+offset,.11,2200,.075);
 }
 noise(t+1.20,.85,6200,.065);
 tone(t+1.20,1.2,523.25,523.25,.075,"triangle");
 tone(t+1.20,1.2,659.25,659.25,.055,"triangle");
 tone(t+1.20,1.2,783.99,783.99,.055,"triangle");
}
// Ignore a finished first snapshot (late join); play only once per room.
function createVictoryGate(play){
 let key=null,previous=null,fired=false;
 return {reset(){key=null;previous=null;fired=false;},observe(roomKey,phase,won){
  if(!roomKey)return false;
  if(roomKey!==key){key=roomKey;previous=null;fired=false;}
  const victory=!fired&&(previous==="running"||previous==="playing")&&phase==="finished"&&won;
  previous=phase;
  if(victory){fired=true;play();return true;}
  return false;
 }};
}

;Object.assign(exports,{victoryFanfare,createVictoryGate});
};
factories["battle/grid-rules.js"]=function(exports,use){
const GRID_COLUMNS = 5;
const GRID_ROWS = 5;
const GRID_MIN = 5;
const GRID_MAX = 15;
function normalizeGridSize(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(GRID_MIN, Math.min(GRID_MAX, Math.trunc(number))) : GRID_COLUMNS;
}
const PARTY_SIDES = ["player", "ally", "ally2", "ally3"];
const FOE_SIDES = ["enemy", "enemy2", "enemy3", "enemy4"];
const MOVE = { name: "移動", tc: 1, impact: 1, sc: 0.5, level: 0 };
const cardinal = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const diagonal = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
const nearOffsets = [...cardinal, ...diagonal];
const fireOffsets = [
  ...cardinal, ...cardinal.map(([x, y]) => [2 * x, 2 * y]),
  ...diagonal
];

const cellName = ({ x, y }) => `${String.fromCharCode(65 + x)}${y + 1}`;
const sameCell = (a, b) => a.x === b.x && a.y === b.y;
const footprint=p=>p?Array.from({length:(p.span||1)**2},(_,i)=>({x:p.x+i%(p.span||1),y:p.y+Math.floor(i/(p.span||1))})):[];
const overlap=(a,b)=>footprint(a).some(p=>footprint(b).some(q=>sameCell(p,q)));
const distance=(a,b)=>Math.min(...footprint(a).flatMap(p=>footprint(b).map(q=>Math.abs(p.x-q.x)+Math.abs(p.y-q.y))));
const adjacent8=(a,b)=>!overlap(a,b)&&footprint(a).some(p=>footprint(b).some(q=>Math.max(Math.abs(p.x-q.x),Math.abs(p.y-q.y))===1));
const inside = ({ x, y }, grid) => Number.isInteger(x) && Number.isInteger(y)
  && x >= 0 && x < (grid?.columns ?? GRID_COLUMNS)
  && y >= 0 && y < (grid?.rows ?? GRID_ROWS);
const cellsAround = ({ x, y }, offsets, grid) =>
  offsets.map(([dx, dy]) => ({ x: x + dx, y: y + dy })).filter(cell => inside(cell, grid));

const teamOf = side => PARTY_SIDES.includes(side) ? "player" : "enemy";
const gridSides = battle => [...PARTY_SIDES, ...FOE_SIDES].filter(side => Boolean(battle[side]));
const opposingSides = (battle, side) => gridSides(battle).filter(id => id!==side && (battle.grid?.versusMode==='ffa'||teamOf(id) !== teamOf(side)) && battle[id].hp > 0);

function createGrid(players, enemies, columns = GRID_COLUMNS, rows = GRID_ROWS) {
  const width = normalizeGridSize(columns);
  const height = normalizeGridSize(rows);
  const grid = { columns: width, rows: height, notice: "", roundHits: [] };
  if (width === GRID_COLUMNS && height === GRID_ROWS && players <= 2 && enemies <= 2) {
    // Preserve VER2's original 5x5 deployment exactly.
    grid.player = { x: 1, y: 2 };
    grid.enemy = { x: 2, y: 2 };
    if (players === 2) grid.ally = { x: 1, y: 3 };
    if (enemies === 2) grid.enemy2 = { x: 2, y: 3 };
    return grid;
  }
  // Other layouts start in separate columns, spaced appropriately for the field width.
  for (const [sides, count, x] of [[PARTY_SIDES, players, 1], [FOE_SIDES, enemies, width - 2]]) {
    const firstRow = Math.floor((height - count) / 2);
    for (let index = 0; index < count; index++) {
      grid[sides[index]] = { x, y: firstRow + index };
    }
  }
  if(bossSpan>1&&enemies===1)grid.enemy={x:width-bossSpan-1,y:Math.floor((height-bossSpan)/2),span:bossSpan};
  return grid;
}

function targetFor(battle, side, requested, from = battle.grid[side]) {
  const available = opposingSides(battle, side);
  if (available.includes(requested)) return requested;
  return available.reduce((closest, id) =>
    !closest || distance(battle.grid[id], from) < distance(battle.grid[closest], from) ? id : closest, null);
}

function clearCell(battle, side, to) {
  const dst={...to,span:battle.grid[side]?.span||1};return footprint(dst).every(p=>inside(p,battle.grid)&&(!battle.grid.userMap||mapPassable(battle.grid.userMap,p)))&&!gridSides(battle).some(id=>id!==side&&battle[id].hp>0&&overlap(battle.grid[id],dst));
}

function canStep(battle, side, from, to) {
  return !!to&&Math.abs(from.x-to.x)+Math.abs(from.y-to.y)===1&&clearCell(battle,side,to)&&((from.span||1)>1||canWalkHeight(battle.grid,from,to));
}

function canClimb(battle,side,from,to){return !!to&&(from.span||1)===1&&canClimbHeight(battle.grid,from,to)&&clearCell(battle,side,to);}

function rangeStep(from, target, sign, legal, grid) {
  const gap = distance(from, target);
  return cellsAround(from,cardinal,grid).find(cell=>distance({...cell,span:from.span||1},target)===gap+sign&&legal(cell));
}

// A plunge can strike a target up to four orthogonal steps away, including diagonals.
function jumpLandingCandidates(battle, side, target, from = battle.grid[side]) {
  const to = battle.grid[target];
  if(actorName(side)==='メイジ'){
   if(!from)return [];const cells=[];for(let y=Math.max(0,from.y-3);y<=Math.min(battle.grid.rows-1,from.y+3);y++)for(let x=Math.max(0,from.x-3);x<=Math.min(battle.grid.columns-1,from.x+3);x++){const cell={x,y};if(!sameCell(cell,from)&&clearCell(battle,side,cell))cells.push(cell);}
   const score=p=>mageRushPath(from,p).some(q=>to&&footprint(to).some(t=>sameCell(q,t)))?0:1;
   return cells.sort((a,b)=>score(a)-score(b)||(to?distance(a,to)-distance(b,to):distance(a,from)-distance(b,from))||a.y-b.y||a.x-b.x);
  }
  if (!from || !to || !battle[target]?.hp) return [];
  const gap = distance(from, to);
  if (gap < 1 || gap > 4) return [];
  const around=[...new Map(footprint(to).flatMap(p=>cellsAround(p,nearOffsets,battle.grid)).map(p=>[cellName(p),p])).values()];
  return around
    .filter(cell=>!overlap({...cell,span:from.span||1},to)&&!sameCell(cell,from)
      && Math.max(Math.abs(cell.x - from.x), Math.abs(cell.y - from.y)) <= 3
      && clearCell(battle, side, cell))
    .sort((a, b) => distance(a, from) - distance(b, from)
      || a.y - b.y || a.x - b.x);
}

function jumpLanding(battle, side, target, from = battle.grid[side], preferred = null, manual = false) {
  const candidates = jumpLandingCandidates(battle, side, target, from);
  const requested = preferred && candidates.find(cell => sameCell(cell, preferred));
  return manual ? (requested ?? null) : (requested ?? candidates[0] ?? null);
}

function plannedPosition(battle, side = "player") {
  let position = battle.grid[side];
  for (const action of battle[side].actions) {
    if (action.status !== "pending" || action.impact <= battle.tick) continue;
    if (["move","climb"].includes(action.commandId)) position = {...action.destination,span:position.span||1};
    if (action.commandId === "jumpSlash") {
      const target = targetFor(battle, side, action.targetSide, position);
      if (target) position = jumpLanding(battle, side, target, position, action.landing, action.manualLanding) ?? position;
    }
  }
  return position;
}

// Predict only actions that resolve before this particular rush, not the rush's own landing.
function mageRushOrigin(battle, side, rush) {
  let from = battle.grid[side];
  const actions = battle[side].actions;
  const prior = actions.filter(a => a.status === "pending" && a.impact > battle.tick && a.impact < rush.impact)
    .sort((a, b) => a.impact - b.impact);
  for (const action of prior) {
    if (action.commandId === "move" || action.commandId === "climb") {
      const legal = action.commandId === "climb" ? canClimb : canStep;
      if (legal(battle, side, from, action.destination)) from = {...action.destination, span: from.span || 1};
    } else if (action.commandId === "jumpSlash" && !actions.some(a => a.id === action.requiresId && a.status === "stopped")) {
      const target = targetFor(battle, side, action.targetSide, from);
      from = jumpLanding(battle, side, target, from, action.landing, action.manualLanding) ?? from;
    }
  }
  return from;
}

function fireCells(from, grid) {
  return [...new Map(footprint(from).flatMap(p=>cellsAround(p,fireOffsets,grid)).filter(p=>!overlap(from,p)).map(p=>[cellName(p),p])).values()];
}

function fireReaches(from, to, grid) {
  return fireCells(from,grid).some(cell=>footprint(to).some(p=>sameCell(cell,p)));
}

function attackTargets(battle, side, action) {
  const from = battle.grid[side];
  const spec=action.spec;
  if(spec?.area==='mageFan'||spec?.area==='mageRush'){
   const target=targetFor(battle,side,action.targetSide);
   const cells=spec.area==='mageFan'?mageFanCells(from,target&&battle.grid[target],battle.grid):mageRushPath(from,jumpLanding(battle,side,target,from,action.landing,action.manualLanding));
   const keys=new Set(cells.map(cellName));return opposingSides(battle,side).filter(id=>footprint(battle.grid[id]).some(p=>keys.has(cellName(p))));
  }
  if(spec?.area==="fox"){
   const cells=new Set(foxCells(from,battle.grid,spec.radius).map(cellName));
   return opposingSides(battle,side).filter(id=>footprint(battle.grid[id]).some(p=>cells.has(cellName(p))));
  }
  if(spec?.area==="ray"){
   const target=targetFor(battle,side,action.targetSide);if(!target)return [];
   const aim=footprint(battle.grid[target]).filter(p=>straight(from,p,spec.range)).sort((a,b)=>distance(from,a)-distance(from,b))[0];if(!aim)return [];
   if(spec.concentrated)return [target];const keys=new Set(rayCells(from,aim,battle.grid,spec.range).map(cellName));
   return opposingSides(battle,side).filter(id=>footprint(battle.grid[id]).some(p=>keys.has(cellName(p))));
  }
  if (action.commandId === "fire") {
    return opposingSides(battle, side).filter(id => fireReaches(from, battle.grid[id], battle.grid));
  }
  const target = targetFor(battle, side, action.targetSide);
  if (!target) return [];
  if (action.commandId === "jumpSlash") {
    return jumpLanding(battle, side, target, from, action.landing, action.manualLanding) ? [target] : [];
  }
  if(spec?.mageStrike)return footprint(battle.grid[target]).some(p=>mageStrikeReach(from,p,spec.mageStrike,(mid,end)=>clearCell(battle,side,mid)&&canWalkHeight(battle.grid,from,mid)&&canWalkHeight(battle.grid,mid,end)))?[target]:[];
  return (spec?.range?footprint(battle.grid[target]).some(p=>straight(from,p,spec.range)):adjacent8(from,battle.grid[target]))?[target]:[];
}

function resolveMovement(battle, actions, landings, report) {
  const { grid, tick } = battle;
  const desired = new Map();
  for (const id of gridSides(battle)) {
    const action = actions[id];
    if (!battle[id].hp || action?.impact !== tick) continue;
    if (landings.has(id)) desired.set(id, landings.get(id));
    if (!["move","climb"].includes(action.commandId)||action.status==="stopped") continue;
    const to = action.destination;
    if ((action.commandId==="climb"?canClimb:canStep)(battle, id, grid[id], to)) desired.set(id, to);
    else report(`${cellName(to)}へ移動できなかった。`);
  }

  const moves=[...desired].map(([id,p])=>[id,{...p,span:grid[id].span||1}]);const conflict=new Set();for(let i=0;i<moves.length;i++)for(let j=i+1;j<moves.length;j++)if(overlap(moves[i][1],moves[j][1])){conflict.add(moves[i][0]);conflict.add(moves[j][0]);}
  if(conflict.size)report('移動先が重なり、その場に残った。');for(const [id,cell] of moves)if(!conflict.has(id)&&clearCell(battle,id,cell))grid[id]=cell;
}

function enemyThreats(battle, perspective = "player") {
  if (battle.phase === "finished") return [];
  const { grid, tick } = battle;
  return opposingSides(battle, perspective).flatMap(side => {
    const action = battle[side].actions.find(item => item.status === "pending" && item.start <= tick + 1 && item.impact > tick);
    if(action?.spec?.area==='mageFan'){const target=targetFor(battle,side,action.targetSide);return [{side,action,cells:mageFanCells(grid[side],target&&grid[target],grid)}];}
    if(action?.spec?.area==='mageRush'){const target=targetFor(battle,side,action.targetSide);return [{side,action,cells:mageRushPath(grid[side],jumpLanding(battle,side,target,grid[side],action.landing,action.manualLanding))}];}
    // Foxfire covers the full square, not the standard flame offsets.
    if(action?.spec?.area==="fox")return [{side,action,cells:foxCells(mageRushOrigin(battle,side,action),grid,action.spec.radius)}];
    if (action?.commandId === "fire") return [{ side, action, cells: fireCells(grid[side], grid) }];
    if(action?.spec?.mageStrike){
      const from=grid[side], cells=[];
      for(let y=Math.max(0,from.y-2);y<=Math.min(grid.rows-1,from.y+2);y++)for(let x=Math.max(0,from.x-2);x<=Math.min(grid.columns-1,from.x+2);x++){const to={x,y};if(mageStrikeReach(from,to,action.spec.mageStrike,(mid,end)=>clearCell(battle,side,mid)&&canWalkHeight(grid,from,mid)&&canWalkHeight(grid,mid,end)))cells.push(to);}
      return [{side,action,cells}];
    }
    if (action?.commandId === "heavy" || action?.commandId === "quick") {
      return [{ side, action, cells: footprint(grid[side]).flatMap(p=>cellsAround(p,nearOffsets,grid)).filter(p=>!overlap(grid[side],p)) }];
    }
    return [];
  });
}

;Object.assign(exports,{GRID_COLUMNS,GRID_ROWS,GRID_MIN,GRID_MAX,normalizeGridSize,PARTY_SIDES,FOE_SIDES,MOVE,cellName,distance,adjacent8,footprint,overlap,teamOf,gridSides,opposingSides,createGrid,targetFor,canStep,canClimb,rangeStep,jumpLandingCandidates,jumpLanding,plannedPosition,mageRushOrigin,fireCells,fireReaches,attackTargets,resolveMovement,enemyThreats});
};
factories["battle/fullscreen.js"]=function(exports,use){
function bindBattleFullscreen(main, button) {
  let native = false;
  const isExpanded = () => main.classList.contains("battle-expanded");
  const update = expanded => {
    main.classList.toggle("battle-expanded", expanded);
    button.setAttribute("aria-pressed", String(expanded));
    button.textContent = expanded ? "全画面解除" : "全画面";
  };

  button.addEventListener("click", async () => {
    if (isExpanded()) {
      if (document.fullscreenElement === main) {
        try { await document.exitFullscreen(); }
        catch { /* The CSS layout can still return to its original size. */ }
      }
      update(false);
      return;
    }
    update(true);
    if (main.requestFullscreen) {
      try { await main.requestFullscreen(); }
      catch { /* Fill the webpage viewport on browsers without native fullscreen. */ }
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement === main) native = true;
    else if (native) {
      native = false;
      update(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !document.fullscreenElement) update(false);
  });
}

;Object.assign(exports,{bindBattleFullscreen});
};
factories["battle/rules.js"]=function(exports,use){
const { footprint,
  MOVE, createGrid, gridSides, opposingSides, teamOf, targetFor, plannedPosition, mageRushOrigin, PARTY_SIDES, FOE_SIDES,
  canStep, canClimb, attackTargets, jumpLanding, jumpLandingCandidates, adjacent8, fireReaches, resolveMovement, distance
}=use("battle/grid-rules.js");
const { makeEnemyProfile, chooseEnemyAction }=use("battle/grid-ai.js");
const { chooseHellorAction }=use("battle/hellor-ai.js");
const { ENEMY_TACTICS, chooseEnemyTactic }=use("battle/grid-tactics.js");

const COMMANDS = Object.freeze({
  quick: { name: "通常攻撃", tc: 2, impact: 1, sc: 2, level: 1, color: "yellow", damage: 12 },
  heavy: { name: "強打", tc: 3, impact: 3, sc: 3, level: 2, color: "blue", damage: 24 },
  mageCombo: MAGE_COMBO_SPEC,
  fire: { name: "火炎", tc: 5, impact: 3, sc: 4, level: 3, color: "red", damage: 26 },
  guard: { name: "防御", tc: 1, impact: 1, sc: 1, level: 0 },
  dodge: { name: "回避", tc: 2, impact: 2, sc: 3, level: 1 },
  jump: { name: "ジャンプ", tc: 2, impact: 2, sc: 1, level: 0 },
  climb: { name: "跳び乗る", tc:2, impact:2, sc:1, level:0 },
  jumpSlash: { name: "ジャンプ斬り", tc: 3, impact: 2, sc: 3, level: 2, color: "blue", damage: 24, requires: "jump" },
  analyzer: { name: "アナライザー", tc: 10, impact: 10, sc: 3, level: 0 },
  magnet: { name: "磁力引き寄せ", tc: 2, impact: 1, sc: 2, level: 0, magnet: true },
  wait: { name: "待機", tc: 1, impact: 1, sc: 0, level: 0 }
});

// Share actual command data with the tactical evaluator, including movement.
const OPTIMAL_COMMANDS = Object.freeze({ ...COMMANDS, move: MOVE });
const TIMELINE_SIZE = 12;
const SHIFT_STAMINA = 2;
const advantage = { yellow: "blue", blue: "red", red: "yellow" };
const enemySequence = ["heavy", "fire", "quick", "guard"];
const readableName = { player: "MAGE", enemy: "訓練用の見張り" };
const maxStamina = MAX_STAMINA;

function participant(hp) {
  return { hp, maxHp: hp, stamina: maxStamina, recoveryReserved: 0, actions: [] };
}

function createBattle(withGrid = false, enemyProfile, gridOptions = {}) {
  const battle = {
    tick: 0, phase: "planning", outcome: "", nextId: 1, enemyTurn: 0,
    player: participant(100), enemy: participant(100), events: [], lastHits: { player: null, enemy: null }
  };
  if (withGrid) {
    const players = Math.min(4, Math.max(1, Math.trunc(Number(gridOptions.players) || 1)));
    const enemies = Math.min(4, Math.max(1, Math.trunc(Number(gridOptions.enemies) || 1)));
    battle.grid = createGrid(players, enemies, gridOptions.columns, gridOptions.rows);
    if(encounterMap){battle.grid.userMap=encounterMap;battle.grid.elevation=encounterMap.tiles;battle.grid.player={...encounterMap.spawn.player};battle.grid.enemy={...encounterMap.spawn.dummy};if(practice)battle.enemy.hp=battle.enemy.maxHp=practice.dummyHP;}
    if(gridOptions.versusMode){battle.grid.versusMode=gridOptions.versusMode;battle.grid.versusHumans=gridOptions.versusHumans||['player'];
      if(gridOptions.versusMode==='ffa'){const w=battle.grid.columns-1,h=battle.grid.rows-1;const spots=[[1,1],[w-1,h-1],[w-1,1],[1,h-1],[Math.floor(w/2),0],[Math.floor(w/2),h],[0,Math.floor(h/2)],[w,Math.floor(h/2)]];const ids=[...PARTY_SIDES.slice(0,players),...FOE_SIDES.slice(0,enemies)];ids.forEach((id,i)=>{battle.grid[id]={x:spots[i][0],y:spots[i][1]};});}
    }
    battle.grid.enemyProfile = makeEnemyProfile(enemyProfile);
    battle.grid.enemyName = gridOptions.enemyName;
    battle.grid.enemyType = gridOptions.enemyType === "hellor" ? "hellor" : "default";
    // Content ID is metadata; AI/rules still receive the established enemyType.
    battle.grid.enemyDefinitionId = gridOptions.enemyDefinitionId || battle.grid.enemyType;
    battle.grid.deciders = gridOptions.deciders || null;
    // Optional host-owned PvP roster. Solo/legacy battles never opt into this.
    if(Array.isArray(gridOptions.manualEnemySides))battle.grid.manualEnemySides=gridOptions.manualEnemySides.filter(side=>FOE_SIDES.includes(side));
    battle.grid.enemyTactics = Object.hasOwn(ENEMY_TACTICS, gridOptions.enemyTactics)
      ? gridOptions.enemyTactics : "standard";
    // A single, non-repeatable moment of arrogance for the strongest Hellor.
    battle.grid.hellorMercy = { used:false, active:false, startedAt:-1, until:-1, actionId:null };
    for (const side of PARTY_SIDES.slice(1, players)) battle[side] = participant(100);
    for (const side of FOE_SIDES.slice(1, enemies)) battle[side] = participant(100);
    battle.player.automatic = gridOptions.automatic?.player === true;
    for (const side of PARTY_SIDES.slice(1, players)) {
      battle[side].automatic = gridOptions.automatic?.[side] !== false;
    }
  }
  if(battle.grid&&!encounterMap&&!parent.shakudo.networkVersus&&parent.shakudo.event[4]!=="six"){battle.grid.elevation=defaultElevation(battle.grid.columns,battle.grid.rows,gridSides(battle).map(id=>battle.grid[id]));}
  planEnemy(battle);
  return battle;
}

function lastAction(actor) {
  return actor.actions.at(-1);
}

function isManual(battle, side) {
  if(battle.grid?.versusMode)return !!battle[side]?.hp&&battle.grid.versusHumans.includes(side);
  return (teamOf(side) === "player" || !!battle.grid?.manualEnemySides?.includes(side)) && !!battle[side]?.hp && !battle[side].automatic;
}

function setAutomatic(battle, side, automatic) {
  if (!battle.grid || battle.grid.versusMode || teamOf(side) !== "player" || !battle[side]?.hp || battle.phase === "finished") return false;
  battle[side].automatic = automatic;
  if (automatic && battle.phase === "running") planGridActor(battle, side);
  return true;
}

function markedTargets(battle,side){return opposingSides(battle,side).filter(id=>battle.grid.magneticMarks?.[side]?.[id]);}
function magneticDestination(battle,side,target){
 const grid=battle.grid,from=grid[side],initial=grid[target];let pos={...initial};
 for(let i=0;i<2;i++){
  const candidates=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>({...pos,x:pos.x+x,y:pos.y+y})).filter(p=>canStep(battle,target,pos,p)&&distance(p,from)<distance(pos,from));
  candidates.sort((a,b)=>distance(a,from)-distance(b,from));if(!candidates.length)break;pos=candidates[0];
 }
 return pos.x===initial.x&&pos.y===initial.y?null:pos;
}
const highShortcut=(battle,side,id)=>id==="jumpSlash"&&actorName(side)!=="メイジ"&&isHigh(battle.grid,plannedPosition(battle,side));
function canReserve(battle, side, commandId, destination) {
  const actor = battle[side];
  if (!actor?.hp || battle.phase === "finished"||!allowsCommand(actorName(side),commandId)) return false;
  if(commandId==='magnet'&&(!battle.grid||!markedTargets(battle,side).length))return false;
  if (commandId === "move"||commandId==="climb") {
    if (!battle.grid) return false;
    const from = (teamOf(side) === "player" || battle.grid.manualEnemySides?.includes(side)) ? plannedPosition(battle, side) : battle.grid[side];
    if (!(commandId==="climb"?canClimb:canStep)(battle, side, from, destination)) return false;
  } else if (!Object.hasOwn(COMMANDS, commandId) || !allowsCommand(actorName(side),commandId)) {
    return false;
  }
  const command = commandId === "move" ? MOVE : characterCommand(actorName(side),commandId,COMMANDS[commandId]);
  const previous = lastAction(actor);
  const start = Math.max(battle.tick + 1, (previous?.end ?? battle.tick) + 1);
  if (actor.stamina < command.sc) {
    const scheduledRecovery = scheduledStaminaRecovery(actor,battle.tick,start);
    if (actor.stamina + scheduledRecovery - actor.recoveryReserved < command.sc) return false;
  }
  if (start + command.tc - 1 > battle.tick + TIMELINE_SIZE) return false;
  return !command.requires || (battle.grid&&highShortcut(battle,side,commandId)) || (previous?.commandId === command.requires && previous.end === start - 1 && previous.status !== "stopped");
}

function reserve(battle, side, commandId, destination, targetSide) {
  if (!canReserve(battle, side, commandId, destination)) return false;
  if(commandId==='magnet'&&targetSide&&!markedTargets(battle,side).includes(targetSide))return false;
  const actor = battle[side];
  const command = commandId === "move" ? MOVE : characterCommand(actorName(side),commandId,COMMANDS[commandId]);
  const previous = lastAction(actor);
  const start = Math.max(battle.tick + 1, (previous?.end ?? battle.tick) + 1);
  const immediateCost = Math.min(actor.stamina, command.sc);
  actor.stamina -= immediateCost;
  actor.recoveryReserved += command.sc - immediateCost;
  const action = {
    id: battle.nextId++, commandId, start, impact: start + command.impact - 1, end: start + command.tc - 1,
    requiresId: command.requires&&!((battle.grid&&highShortcut(battle,side,commandId))) ? previous.id : null, highShortcut:!!(battle.grid&&highShortcut(battle,side,commandId)), status: "pending", shifted: false, spec:command
  };
  if (["move","climb"].includes(commandId) && destination) action.destination = { x: destination.x, y: destination.y };
  if(command.magnet){const marked=markedTargets(battle,side);action.targetSide=marked.includes(targetSide)?targetSide:marked[0];}
  if (battle.grid && (command.analysis || (command.damage && (commandId !== "fire" || command.area==="ray" || command.area==="mageFan")))) {
    action.targetSide = targetFor(battle, side, targetSide, plannedPosition(battle, side));
    if (commandId === "jumpSlash" && action.targetSide) {
      action.landing = jumpLanding(battle, side, action.targetSide, plannedPosition(battle, side));
      action.manualLanding = false;
    }
  }
  actor.actions.push(action);
  return true;
}

// Only the next impact (or the first planned attack before launch) can be retargeted.
// The rest of the command queue remains intact.
function editableAttack(battle, side) {
  if (!battle.grid || !isManual(battle, side) || battle.phase === "finished") return null;
  const candidates = battle[side].actions.filter(action => action.status === "pending" && !action.interrupt
    && (action.commandId === "quick" || action.commandId === "heavy" || action.commandId === "mageCombo" || action.commandId === "jumpSlash" || action.commandId==="analyzer" || action.commandId==='magnet' || action.spec?.area==="ray" || action.spec?.area==="mageFan"));
  return battle.phase === "planning" ? (candidates[0] ?? null)
    : (candidates.find(action => action.impact === battle.tick + 1) ?? null);
}

function setQueuedTarget(battle, side, target) {
  const action = editableAttack(battle, side);
  if (!action || !opposingSides(battle, side).includes(target)) return false;
  if(action.commandId==='magnet'&&!markedTargets(battle,side).includes(target))return false;
  action.targetSide = target;
  if (action.commandId === "jumpSlash" && action.spec?.area!=="mageRush") {
    action.manualLanding = false;
    action.landing = jumpLanding(battle, side, target);
  }
  return true;
}

function setQueuedLanding(battle, side, destination) {
  const action = editableAttack(battle, side);
  if (action?.commandId !== "jumpSlash" || !destination) return false;
  const rush = action.spec?.area === "mageRush";
  const from = rush ? mageRushOrigin(battle, side, action) : battle.grid[side];
  const target = targetFor(battle, side, action.targetSide, from);
  if ((!rush && !target) || !jumpLandingCandidates(battle, side, target, from)
    .some(cell => cell.x === destination.x && cell.y === destination.y)) return false;
  action.landing = { x: destination.x, y: destination.y };
  action.manualLanding = true;
  return true;
}

function shiftableFire(actor, tick) {
  return actor.actions.find(action => (
    action.commandId === "fire" && action.impact > tick && action.status === "pending" && !action.shifted
  ));
}

function canShiftImpact(battle, side = "player") {
  const actor = battle[side];
  return battle.phase !== "finished" && !!actor?.hp && actor.stamina >= SHIFT_STAMINA && !!shiftableFire(actor, battle.tick)
    && lastAction(actor).end < battle.tick + TIMELINE_SIZE;
}

function shiftImpact(battle, side = "player") {
  if (!canShiftImpact(battle, side)) return false;
  const actor = battle[side];
  const fire = shiftableFire(actor, battle.tick);
  fire.impact++;
  fire.end++;
  fire.shifted = true;
  for (const action of actor.actions) {
    if (action.start > fire.start) {
      action.start++;
      action.impact++;
      action.end++;
    }
  }
  actor.stamina -= SHIFT_STAMINA;
  event(battle, "火炎のインパクトを1枠後ろにずらした。");
  return true;
}

function startBattle(battle) {
  if (battle.phase !== "planning") return;
  battle.phase = "running";
  if (battle.grid) planEnemy(battle);
}

function activeAction(actor, tick) {
  return actor.actions.find(action => action.start <= tick && tick <= action.end);
}

function nextAction(battle, side) {
  return activeAction(battle[side], battle.tick + 1);
}

// A reaction may answer a real, ordinary attack, never another reaction.
function interruptThreats(battle,side,tick,windup=false){
 return opposingSides(battle,side).flatMap(id=>{
   const action=activeAction(battle[id],tick);
   if(!action||action.interrupt||action.status!=="pending"||!(action.spec||COMMANDS[action.commandId])?.damage||
      (windup?action.impact<=tick:action.impact!==tick))return [];
   if(!windup&&!attackTargets(battle,id,action).includes(side))return [];
   return [{id,action,damage:(action.spec||COMMANDS[action.commandId]).damage}];
 });
}
function interruptAttackSpec(side,kind){
 const raw=characterCommand(actorName(side),"quick",COMMANDS.quick);
 const modifier=kind==="disrupt"?.6:actorName(side)==="那由多"?1.25:.8;
 // Use character's actual basic attack range and color; reaction attacks never become special skills.
 return {...raw,tc:1,impact:1,sc:interruptCost(kind,actorName(side)),damage:Math.max(1,Math.round(raw.damage*modifier)),name:INTERRUPTS[kind].label};
}
function interruptOption(battle,side,kind,destination,requested){
 const meta=Object.hasOwn(INTERRUPTS,kind)?INTERRUPTS[kind]:null;
 if(!meta||!battle.grid||battle.phase!=="running"||!battle[side]?.hp)return {ok:false,reason:"戦闘中のみ使用可能"};
 const actor=battle[side],tick=battle.tick+1,cost=interruptCost(kind,actorName(side));
 if(!canPayInterrupt(actor,tick,cost))return {ok:false,reason:actor.stamina<cost||actor.recoveryReserved>0?"実残存STが不足":"再使用待ち"};
 if(!allowsCommand(actorName(side),meta.commandId))return {ok:false,reason:"使用権限なし"};
 const incoming=interruptThreats(battle,side,tick),hazard=nayutaLive(battle)&&nayutaForecast(battle,tick)?.impact===tick&&teamOf(side)==="player";
 if(kind==="cover"){
   if(actorName(side)!=="メイジ"||battle.grid.versusMode==="ffa")return {ok:false,reason:"メイジ専用・チーム戦のみ"};
   const ally=gridSides(battle).filter(id=>id!==side&&teamOf(id)===teamOf(side)&&battle[id].hp>0&&adjacent8(battle.grid[side],battle.grid[id]))
     .find(id=>interruptThreats(battle,id,tick).some(h=>!h.action.spec?.area&&h.action.commandId!=="fire"));
   return ally?{ok:true,target:ally,spec:{...COMMANDS.guard,tc:1,impact:1,sc:cost,name:meta.label}}:{ok:false,reason:"隣接する味方への単体攻撃が必要"};
 }
 if(kind==="disrupt"||kind==="counter"){
   const sources=kind==="disrupt"?interruptThreats(battle,side,tick,true):incoming;
   const spec=interruptAttackSpec(side,kind);
   const legal=sources.filter(({id})=>attackTargets(battle,side,{commandId:"quick",spec,targetSide:id}).includes(id));
   const target=legal.find(x=>x.id===requested)?.id||legal.sort((a,b)=>b.damage-a.damage)[0]?.id;
   return target?{ok:true,target,spec}:{ok:false,reason:kind==="disrupt"?"攻撃範囲内の溜め中の敵が必要":"次枠で自分を攻撃する敵が範囲内に必要"};
 }
 if(!incoming.length&&!hazard)return {ok:false,reason:"次枠の通常攻撃への緊急対応"};
 if(kind==="move"&&!canStep(battle,side,battle.grid[side],destination))return {ok:false,reason:"移動先を選べません"};
 return {ok:true,spec:{...(meta.commandId==="move"?MOVE:COMMANDS[meta.commandId]),tc:1,impact:1,sc:cost,name:meta.label}};
}
function reserveInterrupt(battle,side,kind,destination,requested){
 const opt=interruptOption(battle,side,kind,destination,requested);
 if(!opt.ok)return false;
 const tick=battle.tick+1;
 const action={id:battle.nextId,commandId:INTERRUPTS[kind].commandId,interrupt:kind,start:tick,impact:tick,end:tick,status:"pending",spec:opt.spec};
 if(destination&&kind==="move")action.destination={x:destination.x,y:destination.y};
 if(opt.target)action.targetSide=opt.target;
 if(!insertInterrupt(battle[side],action))return false;
 battle.nextId++;
 event(battle,fighterName(battle,side)+"："+INTERRUPTS[kind].label+"（割り込み ST"+opt.spec.sc+"）");
 return true;
}
// Deliberately conservative AI: ordinary foes protect against fatal hits;
// strongest AI/automatic companions may guard against heavy hits. Training dummy never reacts.
function prepareInterruptAI(battle){
 if(!battle.grid||battle.phase!=="running")return;
 const tick=battle.tick+1,choices=[];
 for(const side of gridSides(battle)){
   if(!battle[side]?.hp||isManual(battle,side)||practice&&teamOf(side)==="enemy")continue;
   if(battle.grid.hellorMercy?.active&&teamOf(side)==="enemy")continue;
   const actor=battle[side],current=activeAction(actor,tick);
   if(current?.interrupt||current?.commandId==="guard"||current?.commandId==="dodge"&&current.impact===tick)continue;
   const incoming=interruptThreats(battle,side,tick);
   const damage=incoming.reduce((n,h)=>n+h.damage,0);
   const cunning=actorName(side)==="ヘルオル"&&battle.grid.enemyTactics==="optimal";
   const counter=interruptOption(battle,side,"counter");
   const enemyAttack=incoming.find(h=>h.id===counter.target);
   if(cunning&&actor.stamina>=8&&counter.ok&&enemyAttack&&winsClash(counter.spec,enemyAttack.action.spec||COMMANDS[enemyAttack.action.commandId]))choices.push([side,"counter"]);
   else if(damage>=actor.hp&&interruptOption(battle,side,"dodge").ok)choices.push([side,"dodge"]);
   else if((battle.grid.enemyTactics==="optimal"||teamOf(side)==="player")&&damage>=24&&actor.stamina>=7&&interruptOption(battle,side,"guard").ok)choices.push([side,"guard"]);
 }
 for(const [side,kind] of choices)reserveInterrupt(battle,side,kind);
}
function recoverySource(action) { return staminaSource(action); }
function recoveryAmounts(actor,action) { return staminaRecoveryAmounts(actor,action); }

function nextRecovery(battle, side = "player") {
  const action = nextAction(battle, side);
  const actor = battle[side];
  const { committed, gain } = recoveryAmounts(actor,action);
  return { source: recoverySource(action), reserved: committed > 0, full: actor.stamina >= maxStamina, committed, gain };
}

function resolveDependency(battle, side, action) {
  if(!action||action.status!=="pending")return;
  if(action.highShortcut&&(action.start===battle.tick||action.impact===battle.tick)&&!isHigh(battle.grid,battle.grid[side])){action.status="stopped";event(battle,"高台から離れたためジャンプ攻撃は不発。");return;}
  if (!action.requiresId || action.start !== battle.tick) return;
  const prerequisite = battle[side].actions.find(item => item.id === action.requiresId);
  if (prerequisite?.status !== "resolved") {
    action.status = "stopped";
    event(battle, `${fighterName(battle, side)}の${skill(side,action.commandId,COMMANDS[action.commandId].name)}は前提が崩れて不発。`);
  }
}

function attackAt(action, tick) {
  if (!action || action.status !== "pending" || action.impact !== tick) return null;
  const command = action.spec || COMMANDS[action.commandId];
  return command?.damage ? command : null;
}

function winsClash(a, b) {
  return a.color === b.color ? a.level >= b.level + 2 : advantage[a.color] === b.color && (a.rozaAgile || a.level >= b.level);
}

function colorMultiplier(attack, targetCommand) {
  if (!targetCommand?.color) return 1;
  if (advantage[attack.color] === targetCommand.color) return 1.5;
  if (advantage[targetCommand.color] === attack.color) return .7;
  return 1;
}

function assessHit(attack, targetAction, tick, clashWin) {
  if (!attack) return null;
  const target = targetAction?.commandId === "move" ? MOVE : targetAction ? (targetAction.spec||COMMANDS[targetAction.commandId]) : null;
  const guardFactor = targetAction?.commandId === "guard" ? .45 : 1;
  const evading = targetAction?.commandId === "dodge" && targetAction.impact === tick;
  const multiplier = clashWin ? 2 : colorMultiplier(attack, target);
  const damage = evading ? 0 : Math.round(attack.damage * multiplier * guardFactor);
  return { attack, target, afterImpact: !!targetAction && tick > targetAction.impact,
    clashWin, evading, multiplier, guardFactor, damage };
}

function event(battle, message) {
  battle.events.unshift(message);
  battle.events.length = Math.min(battle.events.length, 9);
}

function reportGrid(battle, message) {
  battle.grid.notice = `${battle.tick}枠目 · ${message}`;
  event(battle, message);
}

function fighterName(battle, side) {
  if(freeVersus&&versusRoster[side])return versusMode==='ffa'?`${Object.keys(versusRoster).indexOf(side)+1}P ${versusRoster[side]}`:versusRoster[side];
  if(actorName(side)&&!side.startsWith("enemy"))return actorName(side);
  if (side === "player") return readableName.player;
  if (PARTY_SIDES.includes(side)) return side === "ally" ? "味方" : `味方${side.slice(4)}`;
  const enemy = battle.grid?.enemyName || readableName.enemy;
  if (!FOE_SIDES.includes(side)) return side;
  const index = side === "enemy" ? 1 : Number(side.slice(5));
  return battle.enemy2 ? `${enemy}${index}` : enemy;
}

const allyProfile = makeEnemyProfile({ risk: "balanced", waste: "rarely", style: "hitRun" });

function planEnemy(battle) {
  if (battle.grid) {
    for (const side of gridSides(battle)) {
      if(battle.grid.versusMode){if(!battle.grid.versusHumans.includes(side))planGridActor(battle,side);continue;}
      if(battle.grid.manualEnemySides?.includes(side))continue;
      // Optimizer waits until combat starts, after the player's initial queue is
      // visible. Other tactics keep their historical pre-booked first action.
      if ((teamOf(side) === "enemy" && (battle.phase === "running"
           || battle.grid.enemyTactics !== "optimal"))
           || (battle.phase === "running" && battle[side].automatic))
        planGridActor(battle, side);
    }
    return;
  }
  while ((lastAction(battle.enemy)?.end ?? 0) < battle.tick + 8) {
    const action = enemySequence[battle.enemyTurn % enemySequence.length];
    if (!reserve(battle, "enemy", action)) break;
    battle.enemyTurn++;
  }
}

function incomingDamageAtNextSlot(battle, side) {
  let damage = 0;
  for (const id of opposingSides(battle, side)) {
    const current = activeAction(battle[id], battle.tick);
    const attack = attackAt(current, battle.tick + 1);
    if (attack && attackTargets(battle, id, current).includes(side)) damage += attack.damage;
  }
  return damage;
}

// One action of breathing room, only after the last player fighter becomes
// killable by a legal attack. No repeat grants, no omniscient future input.
function beginHellorMercy(battle) {
  const mercy = battle.grid.hellorMercy;
  if(mercy.used)return;
  mercy.used=true;
  mercy.active=true;
  mercy.startedAt=battle.tick;
  mercy.until=battle.tick+5;
  mercy.actionId=null;
  reportGrid(battle,"ヘルオルは最後の一人をいたぶるように、あえてとどめを控えた。");
}

function couldFinishLastPlayer(battle, side, playerSide) {
  const { grid } = battle;
  const hp = battle[playerSide].hp;
  if (hp <= 0 || hp > COMMANDS.fire.damage) return false;
  const from = grid[side], to = grid[playerSide];
  return (adjacent8(from,to) &&
    ((hp <= COMMANDS.quick.damage && canReserve(battle,side,"quick")) ||
     (hp <= COMMANDS.heavy.damage && canReserve(battle,side,"heavy"))))
    || (hp <= COMMANDS.fire.damage && fireReaches(from,to,grid) && canReserve(battle,side,"fire"))
    || (hp <= COMMANDS.jumpSlash.damage && jumpLandingCandidates(battle,side,playerSide).length>0
      && canReserve(battle,side,"jumpSlash"));
}

function mercyOnEachTick(battle,tick,actions){
  const mercy = battle.grid?.hellorMercy;
  if(!mercy?.active)return;
  const alive = PARTY_SIDES.filter(id => battle[id]?.hp > 0);
  if(alive.length === 1 && mercy.actionId === null){
    // The resolved action may already have left actor.actions (one-slot moves,
    // waits and guards), so also inspect the action captured at tick start.
    const player = alive[0];
    const candidates = [...battle[player].actions,actions[player]]
      .filter(a => a && a.start>mercy.startedAt && a.start<=mercy.until)
      .sort((a,b)=>a.start-b.start);
    const action = candidates[0];
    if(action){
      mercy.actionId=action.id;
      mercy.until=Math.min(mercy.until,action.end);
    }
  }
  if(tick>=mercy.until){
    mercy.active=false;
    reportGrid(battle,"ヘルオルは手加減をやめた。");
  }
}

function planGridActor(battle, side) {
  const { grid } = battle;
  const actor = battle[side];
  if (!actor.hp || lastAction(actor)?.end > battle.tick) return;

  const target = targetFor(battle, side);
  if (!target) return;
  const canChoose = (id, destination) => canReserve(battle, side, id, destination);
  const enemySide = teamOf(side) === "enemy";
  // Give players one plainly telegraphed chance to match the boss's red impact.
  if(side==='enemy'&&battle.tick===0&&isFinalDuel(parent.shakudo)&&fireReaches(grid[side],grid[target],grid)
      &&reserve(battle,side,'fire',undefined,target)){
    actor.previousAction='fire';actor.decision=1;return;
  }
  if(practice&&enemySide){const choice=chooseDummy(practice.mode,grid[side],grid[target],canChoose,practice.map);if(choice)reserve(battle,side,choice.id,choice.destination,target);return;}
  if(isMagnetic(actorName(side))&&canChoose('magnet')){const marked=markedTargets(battle,side).find(id=>!adjacent8(grid[side],grid[id])&&magneticDestination(battle,side,id));if(marked&&reserve(battle,side,'magnet',undefined,marked))return;}
  // Same flame-first personality for the boss and for an automatically controlled ally.
  // Manual party input never passes through this AI planner.
  if(actorName(side)==='那由多'){
   const fire=characterCommand('那由多','fire',COMMANDS.fire);
   const choice=chooseNayutaAction({from:grid[side],
    opponents:opposingSides(battle,side).map(id=>({id,at:grid[id]})),
    occupied:gridSides(battle).filter(id=>id!==side&&battle[id].hp>0).map(id=>grid[id]),
    columns:grid.columns,rows:grid.rows,stamina:actor.stamina,fireCost:fire.sc,radius:fire.radius,
    canChoose});
   if(reserve(battle,side,choice.id,choice.destination,target)){
    actor.previousAction=choice.id;actor.decision=(actor.decision??0)+1;
   }
   return;
  }
  if(!enemySide||grid.versusMode){const n=actorName(side),from=grid[side],to=grid[target];
   if(n==="レイン"||n==="那由多"||n==="パッツェ"){
    const choices=[];
    if(n==="レイン"){if(((grid.versusMode?grid.analysisBy?.[grid.versusMode==='ffa'?side:teamOf(side)]?.[target]:grid.analysis?.[target])??-1)<battle.tick+3)choices.push("analyzer");if(footprint(to).some(p=>straight(from,p)))choices.push("heavy","quick");}
    else if(n==="パッツェ"){if(footprint(to).some(p=>straight(from,p)))choices.push("fire","heavy","quick");}
    else if(footprint(to).some(p=>foxRange(from,p)))choices.push("fire");
    for(const id of choices)if(canChoose(id)&&reserve(battle,side,id,undefined,target))return;
    if((n==="レイン"||n==="パッツェ")&&!footprint(to).some(p=>straight(from,p))||n==="那由多"&&!footprint(to).some(p=>foxRange(from,p))){
     const cells=[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>({x:from.x+x,y:from.y+y})).filter(c=>canChoose("move",c));
     cells.sort((a,b)=>(n==="レイン"?Number(!straight(a,to))-Number(!straight(b,to)):0)||Math.max(Math.abs(a.x-to.x),Math.abs(a.y-to.y))-Math.max(Math.abs(b.x-to.x),Math.abs(b.y-to.y)));
     if(cells.length&&reserve(battle,side,"move",cells[0]))return;
    }
    reserve(battle,side,"wait");return;
   }
  }
  const isHellor = enemySide && grid.enemyType === "hellor";
  const nextStart = Math.max(battle.tick + 1, (lastAction(actor)?.end ?? battle.tick) + 1);
  const opponents = opposingSides(battle, side).map(id => ({
    id, at: grid[id], hp: battle[id].hp, maxHp: battle[id].maxHp,
    stamina: battle[id].stamina, actions: battle[id].actions,
    landingAvailable: jumpLandingCandidates(battle, side, id).length > 0
  }));
  if(isHellor && grid.enemyTactics==="optimal"){
    const mercy = grid.hellorMercy;
    if(!mercy.used && opponents.length===1 &&
      couldFinishLastPlayer(battle,side,opponents[0].id)){
      beginHellorMercy(battle); // Max one full five-slot command.
    }
    if(mercy.active){
      if(reserve(battle,side,"wait")){
        actor.previousAction="wait";
        actor.decision=(actor.decision??0)+1;
      }
      return;
    }
  }
  const tacticChoice = enemySide && grid.enemyTactics !== "standard"
    ? (grid.deciders?.tactic || chooseEnemyTactic)({
        tactic: grid.enemyTactics, side, board: grid, from: grid[side],
        hp: actor.hp, stamina: actor.stamina, turn: actor.decision ?? 0,
        previous: actor.previousAction, nextStart, nowTick: battle.tick,
        commands: OPTIMAL_COMMANDS, ownActions: actor.actions, opponents,
        comrades: gridSides(battle).filter(id => teamOf(id) === "enemy" && battle[id].hp > 0)
          .map(id => ({id,at:grid[id],hp:battle[id].hp,maxHp:battle[id].maxHp,actions:battle[id].actions}))
      }, canChoose)
    : null;
  const choice = tacticChoice ?? (isHellor ? (grid.deciders?.boss || chooseHellorAction)({
    board: grid, from: grid[side], previous: actor.previousAction,
    lockedTarget: actor.hellorTarget, turn: actor.decision ?? 0,
    hp: actor.hp, stamina: actor.stamina, nextStart, opponents
  }, canChoose) : (enemySide ? (grid.deciders?.regular || chooseEnemyAction) : chooseEnemyAction)({
    profile: enemySide ? grid.enemyProfile : allyProfile,
    board: grid,
    from: grid[side], target: grid[target], previous: actor.previousAction, turn: actor.decision ?? 0,
    hp: actor.hp, stamina: actor.stamina, incomingDamage: incomingDamageAtNextSlot(battle, side)
  }, canChoose));
  const chosenTarget = choice.target ?? target;
  if (reserve(battle, side, choice.id, choice.destination, chosenTarget)) {
    actor.previousAction = choice.id;
    if (isHellor && choice.id === "jump") actor.hellorTarget = chosenTarget;
    actor.decision = (actor.decision ?? 0) + 1;
  }
}

function recoverStamina(actor,action) {
  // Every slot recovers stamina; reserved costs are paid before increasing visible stamina.
  applyStaminaRecovery(actor,action);
}

function finishAction(actor, action, tick) {
  if (action?.status === "pending" && action.impact === tick) action.status = "resolved";
  recoverStamina(actor,action);
  const needed = actor.actions.find(item => item.start === tick + 1)?.requiresId;
  actor.actions = actor.actions.filter(item => item.end > tick || item.id === needed
    || (item.commandId === "jump" && item === action && item.end === tick));
}

function resolveGridClashes(battle, sides, attacks, actions) {
  const stopped = new Set();
  const wins = new Map();
  for (const [index, side] of sides.entries()) {
    const a = attacks.get(side);
    if (!a) continue;
    for (const other of sides.slice(index + 1)) {
      const b = attacks.get(other);
      if (!a.targets.includes(other) || !b?.targets.includes(side)) continue;
      if (winsClash(a.command, b.command)) {
        stopped.add(other);
        wins.set(side, wins.get(side) ?? new Set());
        wins.get(side).add(other);
      } else if (winsClash(b.command, a.command)) {
        stopped.add(side);
        wins.set(other, wins.get(other) ?? new Set());
        wins.get(other).add(side);
      }
    }
  }
  for (const side of stopped) actions[side].status = "stopped";
  for (const [side, targets] of wins) {
    if (!stopped.has(side)) event(battle, `${fighterName(battle, side)}が${[...targets].map(id => fighterName(battle,id)).join("と")}の技を潰した。`);
  }
  return { stopped, wins };
}

function advanceGrid(battle, tick) {
  const sides = gridSides(battle).filter(side => battle[side].hp > 0);
  const actions = Object.fromEntries(sides.map(side => [side, activeAction(battle[side], tick)]));
  const attacks = new Map();
  for(const side of sides)if(rejectUnauthorizedAction(actorName(side),actions[side]))event(battle,fighterName(battle,side)+"：専用技の使用権限なし。");
  // Emergency movement resolves simultaneously before normal attacks.
  const immediateMoves=Object.fromEntries(sides.filter(side=>actions[side]?.interrupt==="move"&&actions[side].status==="pending").map(side=>[side,actions[side]]));
  if(Object.keys(immediateMoves).length)resolveMovement(battle,immediateMoves,new Map(),message=>reportGrid(battle,message));
  // Magnetic pull resolves before attack range is evaluated. A landed hit from a previous slot is required.
  battle.grid.magneticPulls=[];
  battle.grid.rainAnalyzerCutins=[];
  battle.grid.mageCutins=[];
  for(const side of sides){const a=actions[side];if(a?.commandId!=='magnet'||!isMagnetic(actorName(side))||a.status!=='pending'||a.impact!==tick)continue;
   const target=a.targetSide;if(!markedTargets(battle,side).includes(target)){reportGrid(battle,'磁力引き寄せ：対象を失った。');continue;}
   const from={...battle.grid[target]},to=magneticDestination(battle,side,target);
   if(!to){reportGrid(battle,`${fighterName(battle,side)}の磁力引き寄せ：これ以上引き寄せられない。`);continue;}
   battle.grid[target]=to;battle.grid.magneticPulls.push({side,target,from,to,tick});
   reportGrid(battle,`${fighterName(battle,side)}が磁力で${fighterName(battle,target)}を引き寄せた！`);
  }
  for(const side of sides){const a=actions[side];if(a?.commandId!=="analyzer"||actorName(side)!=="レイン"||a.status!=="pending"||a.impact!==tick)continue;const target=targetFor(battle,side,a.targetSide);if(!target)continue;if(actorName(side)==='レイン')battle.grid.rainAnalyzerCutins.push({side,tick});if(battle.grid.versusMode){const group=battle.grid.versusMode==='ffa'?side:teamOf(side);battle.grid.analysisBy??={};battle.grid.analysisBy[group]??={};battle.grid.analysisBy[group][target]=tick+analysisDuration;}else{battle.grid.analysis??={};battle.grid.analysis[target]=tick+analysisDuration;}reportGrid(battle,`アナライザー：${fighterName(battle,target)}の弱点を解析。味方全員のクリティカル有効（${analysisDuration}枠）！`);}
  for (const side of sides) {
    const action = actions[side];
    resolveDependency(battle, side, action);
    const command = attackAt(action, tick);
    if (!command) continue;
    // Already-reserved attacks are deliberately withheld throughout mercy.
    if (battle.grid.enemyType==="hellor" && battle.grid.enemyTactics==="optimal"
        && battle.grid.hellorMercy?.active && teamOf(side)==="enemy") continue;
    const targets = attackTargets(battle, side, action).filter(id=>!action.interrupt||id===action.targetSide);
    if (targets.length||command.area==='mageRush'&&jumpLanding(battle,side,targetFor(battle,side,action.targetSide),battle.grid[side],action.landing,action.manualLanding)) attacks.set(side, { command, targets });
    else reportGrid(battle, `${fighterName(battle, side)}の${skill(side,action.commandId,command.name)}は相手が範囲におらず外れた。`);
  }

  if(isFinalDuel(parent.shakudo)&&!battle.grid.finalMonitorTick&&isFinalClash(attacks)){
    battle.grid.finalMonitorTick=tick;
    reportGrid(battle,'技がぶつかり、モニターに別の時間が映った。');
  }
  const { stopped, wins } = resolveGridClashes(battle, sides, attacks, actions);
  const hits = [];
  const landings = new Map();
  for (const [side, { command, targets }] of attacks) {
    if (stopped.has(side)) continue;
    actions[side].performedTarget = targets[0];
    if (actions[side].commandId === "jumpSlash") {
      const cell = jumpLanding(battle, side, command.area==="mageRush"?targetFor(battle,side,actions[side].targetSide):targets[0], battle.grid[side], actions[side].landing, actions[side].manualLanding);
      if (cell) {
        landings.set(side, cell);
        actions[side].performedLanding = cell;
        if(command.area==="mageRush")battle.grid.mageCutins.push({side,tick,id:"jumpSlash"});
      }
    }
    for (const target of targets) {
      const boosted = teamOf(side)==='enemy'&&(hellorRematch||hellorFirst||cageBoost||nayutaBoost||rozaCyborgBoost) ? {...command,damage:Math.round(command.damage*(hellorRematch?2:hellorFirst?1.7:cageHard?3:cageBoost?2:1.5))} : command;
      const hit = assessHit(boosted, actions[target], tick, wins.get(side)?.has(target) ?? false);
      if(command.beams>1)reportGrid(battle,`${fighterName(battle,side)}：${command.beams}本のレーザーを一点に集中！`);
      hits.push({ ...hit, tick, from: side, to: target });
    }
  }

  // Mage can intercept one ordinary direct hit aimed at an adjacent ally.
  for(const side of sides){
    const cover=actions[side],ally=cover?.targetSide;
    if(cover?.interrupt!=="cover"||cover.status!=="pending"||!battle[ally]?.hp||!adjacent8(battle.grid[side],battle.grid[ally]))continue;
    const intercepted=hits.find(h=>h.to===ally&&h.damage>0&&!h.coveredTo&&!actions[h.from]?.interrupt&&!h.attack.area&&actions[h.from]?.commandId!=="fire");
    if(!intercepted)continue;
    const guarded=assessHit(intercepted.attack,cover,tick,false);
    Object.assign(intercepted,{...guarded,to:side,coveredTo:ally});
    reportGrid(battle,fighterName(battle,side)+"が"+fighterName(battle,ally)+"を緊急庇護！");
  }
  // A guarding front defender may take one direct strike aimed at a nearby ally.
  // Fire is an area attack and cannot be intercepted; the technique costs a guard turn.
  if (battle.grid.versusMode!=='ffa' && battle.grid.enemyTactics === "protect") {
    const defender = FOE_SIDES.find(id => battle[id]?.hp > 0);
    const guardAction = actions[defender];
    if (defender && guardAction?.commandId === "guard" && guardAction.status === "pending") {
      const intercepted = hits.find(hit =>
        teamOf(hit.from) === "player" && teamOf(hit.to) === "enemy" && !hit.coveredTo
        && hit.to !== defender && hit.attack !== COMMANDS.fire && !hit.attack.area
        && adjacent8(battle.grid[defender], battle.grid[hit.to]));
      if (intercepted) {
        const originalTarget = intercepted.to;
        const guarded = assessHit(intercepted.attack, guardAction, tick, false);
        intercepted.to = defender;
        intercepted.coveredTo = originalTarget;
        intercepted.damage = guarded.damage;
        intercepted.guardFactor = guarded.guardFactor;
        intercepted.clashWin = false;
        reportGrid(battle, `${fighterName(battle, defender)}が${fighterName(battle, originalTarget)}を庇った！`);
      }
    }
  }

  for(const hit of hits){
    if((!battle.grid.versusMode&&teamOf(hit.from)!=="player")||hit.damage<=0)continue;
    const analyzed=(battle.grid.versusMode?battle.grid.analysisBy?.[battle.grid.versusMode==='ffa'?hit.from:teamOf(hit.from)]?.[hit.to]:battle.grid.analysis?.[hit.to])>=tick;
    const armoredCyborg=rozaCyborgBoost&&teamOf(hit.to)==="enemy";
    if(analyzed){const multiplier=armoredCyborg?3:analysisMultiplier;hit.damage=Math.round(hit.damage*multiplier);hit.multiplier*=multiplier;hit.analyzed=true;}
    else if(cageHard&&teamOf(hit.to)==="enemy"){hit.damage=Math.max(1,Math.round(hit.damage*0.65));hit.multiplier*=0.65;reportGrid(battle,"ＣＡＧＥの重装甲が攻撃を軽減！");}
    else if(armoredCyborg){hit.damage=Math.max(1,Math.round(hit.damage*0.25));hit.multiplier*=0.25;reportGrid(battle,"サイボーグの装甲が攻撃を軽減。弱点解析が必要だ！");}
   }
  // If the player became the last survivor while another Hellor action was
  // already booked, suppress its killing blow and grant the same one-time
  // chance. This prevents a queued attack from bypassing the mercy rule.
  if (battle.grid.enemyType==="hellor" && battle.grid.enemyTactics==="optimal"
      && !battle.grid.hellorMercy.used) {
    const lastFighters = PARTY_SIDES.filter(id => battle[id]?.hp > 0);
    if(lastFighters.length===1){
      const last=lastFighters[0];
      const fatal=hits.filter(hit=>teamOf(hit.from)==="enemy" &&
        hit.to===last && hit.damage>0);
      if(fatal.reduce((sum,hit)=>sum+hit.damage,0)>=battle[last].hp){
        beginHellorMercy(battle);
        for(const hit of fatal)hit.damage=0;
      }
    }
  }

  // Rain's landed core shot staggers Nayuta, even at a blocked edge.
  if(nayutaLive(battle)){
    const core=hits.find(h=>h.to==='enemy'&&teamOf(h.from)==='player'&&actorName(h.from)==='レイン'&&actions[h.from]?.commandId==='heavy'&&h.damage>0);
    if(core){
      const grid=battle.grid,from=grid[core.from],pos=grid.enemy;
      const to={x:pos.x+Math.sign(pos.x-from.x),y:pos.y+Math.sign(pos.y-from.y)};
      const free=to.x>=0&&to.y>=0&&to.x<grid.columns&&to.y<grid.rows&&!sides.some(id=>id!=='enemy'&&battle[id].hp>0&&grid[id].x===to.x&&grid[id].y===to.y);
      if(free)grid.enemy=to;
      const pending=actions.enemy;
      if(pending?.status==='pending'){pending.status='stopped';landings.delete('enemy');}
      // The shot interrupts a simultaneous enemy impact as well.
      for(let i=hits.length-1;i>=0;i--)if(hits[i].from==='enemy')hits.splice(i,1);
      if(tick>=16&&(tick-16)%12<=4){
        grid.nayutaCancelledBlast=nayutaChargeEnd(tick);
        reportGrid(battle,'レインのコアショット！　那由多の大規模火炎を中断した！');
      }else reportGrid(battle,'レインのコアショット！　那由多が'+(free?'ノックバック':'よろめいた')+'。');
    }
  }
  const blastForecast=nayutaForecast(battle,tick);
  if(nayutaLive(battle)&&blastForecast?.impact===tick){
    // A separate boss hazard, no changes to ordinary attack range or global command data.
    if(hits.filter(h=>h.to==='enemy').reduce((n,h)=>n+h.damage,0)<battle.enemy.hp){
      battle.grid.nayutaBlastTick=tick;
      battle.grid.nayutaBlastOrigin={...blastForecast.origin};
      battle.grid.nayutaBlastAim={...blastForecast.aim};
      reportGrid(battle,nayutaPattern(tick)==='corners'?'那由多の大規模火炎！　戦場を炎が埋め尽くす！':'那由多の前方へ超高火力の炎が放たれた！');
      for(const side of sides){if(teamOf(side)!=='player'||nayutaSafe(battle.grid[side],battle.grid,tick,battle.grid.nayutaBlastOrigin,battle.grid.nayutaBlastAim))continue;
        const hit=assessHit(nayutaBlastSpec,actions[side],tick,false);
        hits.push({...hit,tick,from:'enemy',to:side});
      }
    }
  }
  for(const hit of hits){if(hit.damage<=0||!isMagnetic(actorName(hit.from))||!['quick','heavy','jumpSlash'].includes(actions[hit.from]?.commandId))continue;
   battle.grid.magneticMarks??={};battle.grid.magneticMarks[hit.from]??={};if(!battle.grid.magneticMarks[hit.from][hit.to]){battle.grid.magneticMarks[hit.from][hit.to]=true;reportGrid(battle,`${fighterName(battle,hit.to)}に磁力を付与！`);}
  }
  // An interrupting strike stops a still-winding ordinary technique only after a real hit.
  // A same-slot impact still uses the existing color/level clash system.
  for(const hit of hits){
    const source=actions[hit.from],target=actions[hit.to];
    if(hit.damage>0&&source?.interrupt==="disrupt"&&!target?.interrupt&&target?.status==="pending"&&target.impact>tick){
      target.status="stopped";reportGrid(battle,fighterName(battle,hit.from)+"が"+fighterName(battle,hit.to)+"の溜め中の技を中断！");
    }
  }
  battle.grid.roundHits = hits;
  for (const side of sides) {
    const actor = battle[side];
    const action = actions[side];
    const incoming = hits.filter(hit => hit.to === side);
    if (incoming.length) battle.lastHits[side] = incoming.reduce((largest, hit) => hit.damage > largest.damage ? hit : largest);
    for (const { damage, evading } of incoming) {
      if (damage) {
        actor.hp = Math.max(0, actor.hp - damage);
        event(battle, `${fighterName(battle, side)}に ${damage} ダメージ。${incoming.some(h=>h.damage===damage&&h.analyzed)?" 弱点クリティカル！":""}`);
        if (["jump","climb"].includes(action?.commandId) && action.status === "pending") {
          action.status = "stopped";
          event(battle, `${fighterName(battle, side)}のジャンプが中断された。`);
        }
      } else if (evading) event(battle, `${fighterName(battle, side)}が攻撃を回避した。`);
    }
    finishAction(actor, action, tick);
    if(action?.spec?.mageCharge&&action.impact===tick&&action.status==='resolved'&&actor.hp>0)battle.grid.mageCutins.push({side,tick,id:'jump'});
  }

  if(practice&&practice.unlimited&&battle.enemy.hp<=0){battle.enemy.hp=dummyHP(battle.enemy.hp,battle.enemy.maxHp,true);event(battle,'練習ダミーのHPが全回復。');}
  const ending=battle.grid.versusMode==='ffa'?sides.filter(id=>battle[id].hp>0).length<=1:!sides.some(id=>teamOf(id)==='player'&&battle[id].hp>0)||!sides.some(id=>teamOf(id)==='enemy'&&battle[id].hp>0);
  if(ending){const rushLandings=new Map([...landings].filter(([id])=>actions[id]?.spec?.area==='mageRush'));if(rushLandings.size)resolveMovement(battle,Object.fromEntries([...rushLandings.keys()].map(id=>[id,actions[id]])),rushLandings,message=>reportGrid(battle,message));}
  if(battle.grid.versusMode==='ffa'){
    const alive=sides.filter(id=>battle[id].hp>0);
    if(alive.length<=1){battle.phase='finished';battle.grid.versusWinner=alive[0]||null;battle.outcome=alive.length?'勝利':'相打ち';return;}
  }
  const players = sides.some(side => teamOf(side) === "player" && battle[side].hp > 0);
  const enemies = sides.some(side => teamOf(side) === "enemy" && battle[side].hp > 0);
  if (battle.grid.versusMode!=='ffa' && (!players || !enemies)) {
    battle.phase = "finished";
    battle.outcome = players ? "勝利" : enemies ? "敗北" : "相打ち";
    return;
  }
  // Attacks use the positions at the start of the slot. Steps take effect afterwards.
  const postMoves=Object.fromEntries(Object.entries(actions).filter(([id,a])=>a?.interrupt!=="move"&&!(nayutaBoost&&id==="enemy"&&a?.status==="stopped")));
  resolveMovement(battle, postMoves, landings, message => reportGrid(battle, message));
  if(nayutaLive(battle)&&nayutaWarning(tick)&&(tick-16)%12===0&&battle.grid.nayutaCancelledBlast!==nayutaChargeEnd(tick)){
    const target=targetFor(battle,'enemy',actions.enemy?.targetSide);
    const origin={...battle.grid.enemy};
    const aim=nayutaFacing(origin,target?battle.grid[target]:{x:origin.x,y:origin.y+1});
    const impact=nayutaChargeEnd(tick);
    battle.grid.nayutaAim=aim;
    battle.grid.nayutaForecast={start:tick,impact,origin,aim};
    reportGrid(battle,`那由多：${impact}枠目に大規模火炎。コアショットで中断、または${nayutaSafeLabel(impact)}へ退避！`);
  }
  mercyOnEachTick(battle,tick,actions);
  planEnemy(battle);
}

function advanceBattle(battle) {
  if (battle.phase !== "running") return;
  const tick = ++battle.tick;
  if (battle.grid) return advanceGrid(battle, tick);
  const playerAction = activeAction(battle.player, tick);
  const enemyAction = activeAction(battle.enemy, tick);
  rejectUnauthorizedAction(actorName("player"),playerAction);rejectUnauthorizedAction(actorName("enemy"),enemyAction);
  resolveDependency(battle, "player", playerAction);
  resolveDependency(battle, "enemy", enemyAction);
  const playerAttack = attackAt(playerAction, tick);
  const enemyAttack = attackAt(enemyAction, tick);
  const playerWon = !!(playerAttack && enemyAttack && winsClash(playerAttack, enemyAttack));
  const enemyWon = !!(playerAttack && enemyAttack && winsClash(enemyAttack, playerAttack));
  if (playerWon || enemyWon) {
    const loser = playerWon ? enemyAction : playerAction;
    loser.status = "stopped";
    event(battle, `${readableName[playerWon ? "player" : "enemy"]}がインパクトを合わせ、相手の技を潰した。`);
  } else if (playerAttack && enemyAttack) {
    event(battle, "同時にインパクト。双方に攻撃が発生。");
  }

  const effects = [
    { side: "player", actor: battle.player, action: playerAction,
      hit: assessHit(playerWon ? null : enemyAttack, playerAction, tick, enemyWon) },
    { side: "enemy", actor: battle.enemy, action: enemyAction,
      hit: assessHit(enemyWon ? null : playerAttack, enemyAction, tick, playerWon) }
  ];
  for (const { side, actor, action, hit } of effects) {
    if (hit) battle.lastHits[side] = { tick, ...hit };
    const damage = hit?.damage;
    if (damage) {
      actor.hp = Math.max(0, actor.hp - damage);
      event(battle, `${readableName[side]}に ${damage} ダメージ。`);
      if (action?.commandId === "jump" && action.status === "pending") {
        action.status = "stopped";
        event(battle, `${readableName[side]}のジャンプが中断された。`);
      }
    } else if (hit?.evading) {
      event(battle, `${readableName[side]}が攻撃を回避した。`);
    }
    finishAction(actor, action, tick);
  }

  if (!battle.player.hp || !battle.enemy.hp) {
    battle.phase = "finished";
    battle.outcome = !battle.player.hp && !battle.enemy.hp ? "相打ち" : battle.player.hp ? "勝利" : "敗北";
    return;
  }
  planEnemy(battle);
}

;Object.assign(exports,{COMMANDS,TIMELINE_SIZE,SHIFT_STAMINA,createBattle,isManual,setAutomatic,canReserve,reserve,editableAttack,setQueuedTarget,setQueuedLanding,canShiftImpact,shiftImpact,startBattle,nextAction,nextRecovery,fighterName,advanceBattle,interruptOption,reserveInterrupt,prepareInterruptAI});
};
factories["assets/game-taps.js"]=function(exports,use){
const controls = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), label, summary, [data-game-touch]';
const tapSlop = 8;

function isGameTouchControl(target) {
  return Boolean(target?.closest?.(controls));
}

function bindGameTaps(surface) {
  let blankTap = null;
  const stillAtStart = point => point?.identifier === blankTap.identifier
    && Math.hypot(point.clientX - blankTap.clientX, point.clientY - blankTap.clientY) <= tapSlop;

  surface.addEventListener("touchstart", event => {
    blankTap = event.touches.length === 1 && !isGameTouchControl(event.target) ? event.touches[0] : null;
  }, { capture: true, passive: true });

  surface.addEventListener("touchmove", event => {
    if (blankTap && (event.touches.length !== 1 || !stillAtStart(event.touches[0]))) blankTap = null;
  }, { capture: true, passive: true });

  surface.addEventListener("touchend", event => {
    // Cancel taps on inert surfaces while leaving scrolls, pinches and controls to the browser.
    if (blankTap && event.touches.length === 0 && stillAtStart(event.changedTouches[0]) && event.cancelable) {
      event.preventDefault();
    }
    blankTap = null;
  }, { capture: true, passive: false });

  surface.addEventListener("touchcancel", () => { blankTap = null; }, { capture: true, passive: true });
}

;Object.assign(exports,{isGameTouchControl,bindGameTaps});
};
factories["next/battle/rest-recovery.js"]=function(exports,use){
/**
 * Opt-in NEXT battle rule decorator: waiting for one complete belt slot
 * restores 2 HP only if the combatant takes no damage in that slot.
 * Does not alter the original shared VER4 rules, stamina or hit resolution.
 *
 * The original advance and grid side resolver are injected at composition.
 */
const WAIT_HEAL_HP = 2;
function withWaitHealthRecovery(advanceCore, {
  sidesForBattle = battle => battle.grid ? ["player","ally","ally2","ally3","enemy","enemy2","enemy3","enemy4"] : ["player","enemy"],
  healHp = WAIT_HEAL_HP
} = {}) {
  if (typeof advanceCore !== "function") throw new TypeError("Battle core advance is required");
  if (!Number.isInteger(healHp) || healHp < 0) throw new RangeError("Heal must be a nonnegative integer");
  return function advanceWithRestRecovery(battle) {
    if (battle.phase !== "running") return;
    const tick=battle.tick+1;
    const candidates=sidesForBattle(battle).map(side=>{
      const actor=battle[side];
      if (!actor || actor.hp <= 0) return null;
      const wait=actor.actions.find(action=>action.commandId==="wait"
        && action.status==="pending" && action.start<=tick && action.impact===tick);
      return wait ? {side, wait, hp:actor.hp} : null;
    }).filter(Boolean);
    advanceCore(battle);
    if (battle.tick !== tick) return;
    for (const {side,wait,hp} of candidates){
      const actor=battle[side];
      // Completed wait, still alive, no HP damage in that slot.
      if(!actor || actor.hp<=0 || actor.hp!==hp || wait.status!=="resolved")continue;
      const recovered=Math.min(healHp,Math.max(0,actor.maxHp-actor.hp));
      if (recovered===0)continue;
      actor.hp+=recovered;
      const label=side==="player"?"MAGE":side.startsWith("ally")?"味方":side.startsWith("enemy")?"敵":"戦闘者";
      if (Array.isArray(battle.events)){
        battle.events.unshift(`${label}は待機でHPを${recovered}回復。`);
        battle.events.length=Math.min(9,battle.events.length);
      }
    }
  };
}

;Object.assign(exports,{WAIT_HEAL_HP,withWaitHealthRecovery});
};
factories["next/content/index.js"]=function(exports,use){
/**
 * One manifest/composition root for vNext FIELD, BATTLE, EDITOR.
 * Individual modules and multi-entry packs share the same registry API.
 */
const { createBattleContent, DEFAULT_PACKS }=use("battle/content/manifest.js");
const { terrainAt }=use("battle/grid-terrain.js");
const mageNext=use("next/content/characters/mage-next.js").default;
const nameless=use("next/content/characters/nameless.js").default;
const namelessEnemy=use("next/content/enemies/nameless.js").default;
const starterMap=use("next/content/maps/starter-map.js").default;
const objectPack=use("next/content/objects/library-pack.js").default;

const NEXT_PACKS = Object.freeze([...DEFAULT_PACKS,mageNext,nameless,namelessEnemy,starterMap,objectPack]);
function createNextContent({packs = NEXT_PACKS, terrainProvider = terrainAt} = {}) {
  return createBattleContent({packs,terrainProvider});
}
const nextContent = createNextContent();

function graphicsForBattle(side, battle, content = nextContent) {
  const selected = battle?.grid?.characterBySide?.[side];
  if (selected) return content.registry.get("characters",selected)?.graphics || null;
  // The next generation defaults to layered characters on the allied team.
  if (!side.startsWith("enemy")) return content.registry.get("characters","mage-next")?.graphics;
  const enemyId = battle?.grid?.enemyDefinitionId;
  if (!enemyId || enemyId === "default") {
    const fallback = battle?.grid?.enemyType === "hellor" ? "hellor" : "nameless";
    return content.registry.get("characters",fallback)?.graphics || content.visualFor(side,battle);
  }
  return content.visualFor(side,battle);
}

function fieldMapFor(id, content=nextContent) {
  const def = content.registry.get("maps",id);
  return def?.file || null;
}
function objectDefinitionFor(id,content=nextContent){
  return content.registry.get("objects",id)
    || content.registry.list("objects").find(object => object.fieldType === id) || null;
}

;Object.assign(exports,{NEXT_PACKS,createNextContent,nextContent,graphicsForBattle,fieldMapFor,objectDefinitionFor});
};
factories["shared/modkit/layered-sprite.js"]=function(exports,use){
/**
 * Canvas-independent five-layer sprite adapter.
 * No imports from battle rules, characters, AI, maps, or storage.
 * All layers share direction, frame time, size and transform from their parent.
 */
const DEFAULT_LAYER_ORDER = Object.freeze(["skin", "eyes", "clothes", "hair", "accessories"]);

function createLayeredSpriteRenderer({
  createElement = tag => document.createElement(tag)
} = {}) {
  const state = new WeakMap();
  const positive = (v, fallback) => Number.isInteger(v) && v > 0 ? v : fallback;

  function reset(sprite) {
    sprite.classList.remove("is-layered");
    sprite.replaceChildren();
    sprite.style.width = "";
    sprite.style.height = "";
    sprite.style.backgroundImage = "";
    state.delete(sprite);
  }

  function prepare(sprite, graphics) {
    if (graphics?.mode !== "layered") {
      if (state.has(sprite)) reset(sprite);
      return false;
    }
    if (state.get(sprite)?.graphics === graphics) return true;
    if (!graphics.layers || typeof graphics.layers !== "object" || Array.isArray(graphics.layers))
      throw new Error("Layered graphics must define a layers object");
    const width = positive(graphics.width, 30), height = positive(graphics.height, 42);
    const columns = positive(graphics.columns, 4), rows = positive(graphics.rows, 2);
    const order = [...new Set([...(graphics.order || DEFAULT_LAYER_ORDER), ...Object.keys(graphics.layers)])];
    sprite.replaceChildren();
    sprite.classList.add("is-layered");
    sprite.style.width = width + "px";
    sprite.style.height = height + "px";
    sprite.style.backgroundImage = "none";

    const parts = [];
    for (const name of order) {
      const source = graphics.layers[name];
      const src = typeof source === "string" ? source : source?.src;
      const part = createElement("span");
      part.className = "sprite-part";
      part.dataset.layer = name;
      if (src) {
        // Authored content paths, not untrusted user input or HTML.
        part.style.backgroundImage = 'url("' + String(src).replaceAll('"', "%22") + '")';
      }
      part.style.backgroundSize = (width * columns) + "px " + (height * rows) + "px";
      part.style.opacity = String(typeof source === "object" && source.opacity !== undefined
        ? source.opacity : 1);
      sprite.append(part);
      parts.push(part);
    }
    state.set(sprite, { graphics, width, height, columns, rows, parts });
    return true;
  }

  function face(sprite, graphics, direction) {
    if (!prepare(sprite, graphics)) return false;
    const current = state.get(sprite);
    const safe = ((Math.trunc(direction) || 0) % 8 + 8) % 8;
    const frame = graphics.directionFrames?.[safe] ?? safe;
    const x = (frame % current.columns) * current.width;
    const y = Math.floor(frame / current.columns) * current.height;
    for (const part of current.parts) {
      part.style.backgroundPosition = `${-x}px ${-y}px`;
    }
    return true;
  }

  return Object.freeze({ prepare, face, reset });
}

;Object.assign(exports,{DEFAULT_LAYER_ORDER,createLayeredSpriteRenderer});
};
factories["battle/grid-ai.js"]=function(exports,use){
const { distance, fireReaches, rangeStep, adjacent8 }=use("battle/grid-rules.js");

const defaults = { risk: "balanced", waste: "some", style: "power" };
const risks = ["bold", "balanced", "cautious"];
const wasteFrequency = { often: 3, some: 5, rarely: 0 };
const styles = ["power", "hitRun", "mage"];

function makeEnemyProfile(selection = defaults) {
  return {
    risk: risks.includes(selection.risk) ? selection.risk : defaults.risk,
    waste: Object.hasOwn(wasteFrequency, selection.waste) ? selection.waste : defaults.waste,
    style: styles.includes(selection.style) ? selection.style : defaults.style
  };
}

function chooseEnemyAction(view, canChoose) {
  const { profile, from, target, previous, turn, hp, stamina, incomingDamage, board } = view;
  const gap = distance(from, target);
  const safer = profile.risk === "cautious";
  const defend = safer || (profile.risk === "balanced" && (hp <= 50 || incomingDamage >= 24));
  if (incomingDamage && defend && canChoose("guard")) {
    return { id: "guard" };
  }
  if (safer && stamina <= 2) return { id: "wait" };

  const interval = wasteFrequency[profile.waste];
  if (interval && (turn + 1) % interval === 0 && !incomingDamage && stamina >= 2) {
    return { id: "wait" };
  }

  function step(sign) {
    const destination = rangeStep(from, target, sign, cell => canChoose("move", cell), board);
    if (destination) return { id: "move", destination };
    return null;
  }

  if (profile.style === "mage" && fireReaches(from, target, board)) {
    if (gap === 1 && profile.risk !== "bold") {
      const backingOff = step(1);
      if (backingOff) return backingOff;
    }
    if (canChoose("fire")) return { id: "fire" };
  }

  if (!adjacent8(from, target)) return step(-1) ?? { id: "wait" };

  if (profile.style === "hitRun" && previous === "quick") {
    const backingOff = step(1);
    if (backingOff) return backingOff;
  }
  const preferred = profile.style === "power" && previous !== "heavy" ? ["heavy", "quick"] : ["quick", "heavy"];
  return { id: preferred.find(id => canChoose(id)) ?? "wait" };
}

;Object.assign(exports,{makeEnemyProfile,chooseEnemyAction});
};
factories["battle/grid-ui.js"]=function(exports,use){
const {
  GRID_COLUMNS, GRID_ROWS, MOVE, cellName, enemyThreats, plannedPosition, mageRushOrigin,
  gridSides, teamOf, footprint, jumpLandingCandidates, jumpLanding, targetFor, cellName:rangeCellName
}=use("battle/grid-rules.js");
const { COMMANDS, canReserve, isManual, editableAttack }=use("battle/rules.js");
const { bindGridMotion }=use("battle/grid-motion.js");
const { terrainAt }=use("battle/grid-terrain.js");

const shortNames = {
  player: "MAGE", ally: "味方", ally2: "味方2", ally3: "味方3",
  enemy: "敵1", enemy2: "敵2", enemy3: "敵3", enemy4: "敵4"
};

function bindBattleGrid({
  onMove, onTarget, onSelect, onLanding,
  visualFor = () => null, spriteContext = () => ({}), terrainFor = terrainAt,
  online = false, canControl = () => true, nameFor = side => shortNames[side]
}) {
  const board = document.getElementById("grid-board");
  const cue = document.getElementById("grid-threat");
  const plan = document.getElementById("grid-plan");
  const result = document.getElementById("grid-result");
  const renderMotion = bindGridMotion(document.getElementById("grid-units"), { visualFor, spriteContext });
  const terrainPicker = document.getElementById("grid-terrain");
  const playfield = document.getElementById("grid-playfield");
  const viewport = document.getElementById("grid-viewport");
  const cells = [];
  let currentColumns = 0;
  let currentRows = 0;

  function buildCells(columns, rows) {
    cells.length = 0;
    board.replaceChildren();
    playfield.style.setProperty("--grid-columns", columns);
    playfield.style.setProperty("--grid-rows", rows);
    playfield.style.setProperty("--grid-min-width", `${columns * 46 + (columns - 1) * 4}px`);
    viewport.style.setProperty("--grid-target-width", `${columns * 56 + (columns - 1) * 4}px`);
    playfield.style.setProperty("--world-width", `${columns*100}%`);
    playfield.style.setProperty("--world-height", `${rows*100}%`);
    playfield.dataset.expanded = String(columns > GRID_COLUMNS || rows > GRID_ROWS);
    board.setAttribute("aria-label", `戦場 ${columns}列 ${rows}行`);
    for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const button = document.createElement("button");
      const label = cellName({ x, y });
      const coord = document.createElement("span");
      coord.className = "grid-cell-coord";
      coord.textContent = label;
      coord.setAttribute("aria-hidden", "true");
      const content = document.createElement("span");
      content.className = "grid-cell-main";
      content.setAttribute("aria-hidden", "true");
      const cell = { button, position: { x, y }, label, content, target: null, crew: null };
      button.type = "button";
      button.style.setProperty("--tile-x", `${-((x * 9 + y * 5) % 4) * 6}px`);
      button.style.setProperty("--tile-y", `${-((x * 3 + y * 11) % 4) * 6}px`);
      button.style.setProperty("--world-x", `${x / Math.max(1,columns-1)*100}%`);
      button.style.setProperty("--world-y", `${y / Math.max(1,rows-1)*100}%`);
      button.replaceChildren(coord, content);
      button.addEventListener("click", () => {
        if (cell.crew) onSelect(cell.crew);
        else if (cell.target) onTarget(cell.target);
        else if (cell.landing) onLanding(cell.landing);
        else onMove(cell.position);
      });
      cells.push(cell);
      board.append(button);
    }
    }
    currentColumns = columns;
    currentRows = rows;
  }

  return (battle, processed, controlled, selected) => {
    const columns = battle.grid.columns ?? GRID_COLUMNS;
    const rows = battle.grid.rows ?? GRID_ROWS;
    if (columns !== currentColumns || rows !== currentRows) buildCells(columns, rows);
    const scene = terrainPicker?.value ?? "mixed";
    board.dataset.terrain = scene;
    const threats = enemyThreats(battle, online ? controlled : "player");
    const danger = new Set(threats.flatMap(threat => threat.cells.map(cellName)));
    const foxThreats=threats.filter(({side,action})=>actorName(side)==='那由多'&&action.spec?.area==='fox');
    const foxDanger=new Set(foxThreats.flatMap(threat=>threat.cells.map(cellName)));
    const blast=nayutaLive(battle)&&nayutaCharging(battle,battle.tick)?nayutaForecast(battle,battle.tick):null;
    const occupants=new Map(gridSides(battle).filter(id=>battle[id].hp>0).flatMap(id=>footprint(battle.grid[id]).map(p=>[cellName(p),id])));
    const playerCell = cellName(battle.grid[controlled]);
    const plannedCell = cellName(plannedPosition(battle, controlled));
    const manual = canControl(controlled) && isManual(battle, controlled) && battle.phase !== "finished";
    const editing = manual ? editableAttack(battle, controlled) : null;
    const rush = editing?.spec?.area === "mageRush";
    const landingOrigin = rush ? mageRushOrigin(battle, controlled, editing) : battle.grid[controlled];
    const previewTarget = targetFor(battle, controlled, editing?.targetSide || selected, landingOrigin);
    const previewing = !!editing;
    const imminent = previewing && battle.phase === "running" && editing.impact === battle.tick + 1;
    const landingOptions = editing?.commandId === "jumpSlash" && (rush || previewTarget)
      ? jumpLandingCandidates(battle, controlled, previewTarget, landingOrigin) : [];
    const landing = landingOptions.length
      ? jumpLanding(battle, controlled, previewTarget, landingOrigin, editing.landing, editing.manualLanding) : null;
    const landingKey = landing && cellName(landing);
    const candidateKeys = new Set(landingOptions.map(cellName));
    const queued=battle[controlled].actions.find(a=>a.status==="pending"&&a.spec?.area==="fox");
    const profile=actorName(controlled),from=plannedPosition(battle,controlled),to=previewTarget&&battle.grid[previewTarget];
    const aimCells=new Set((editing?.spec?.area==="mageFan"?mageFanCells(battle.grid[controlled],to,battle.grid):rush?mageRushPath(landingOrigin,landing):profile==="那由多"&&queued?foxCells(from,battle.grid,3):(profile==="レイン"||profile==="パッツェ")&&to?rayCells(from,to,battle.grid,12):[]).map(rangeCellName));
    for (const cell of cells) {
      const { button, position, label } = cell;
      const id = occupants.get(label);
      const occupant = online || (id && teamOf(id)==="player") ? (id ? nameFor(id) : null) : id === "enemy" && !battle.enemy2
        ? (battle.grid.enemyName || "見張り") : shortNames[id];
      const blastWarning=!!blast&&!nayutaSafe(position,battle.grid,blast.impact,blast.origin,blast.aim);
      const foxWarning=foxDanger.has(label);
      button.dataset.fireWarning=foxWarning&&blastWarning?'both':foxWarning?'fox':blastWarning?'blast':'';
      const hazardous = danger.has(label)||blastWarning;
      const booked = label !== playerCell && label === plannedCell;
      const targetable = manual && id && id!==controlled && (battle.grid.versusMode==='ffa'||teamOf(id) !== teamOf(controlled));
      const selectable = id && battle.phase !== "finished" && (online ? canControl(id) && id === controlled : battle.ally && teamOf(id) === "player");
      const landingOption = manual && editing?.commandId === "jumpSlash" && candidateKeys.has(label);
      const currentLanding = landingOption && label === landingKey;
      const luminousTarget = previewing && previewTarget === id;
      cell.target = targetable ? id : null;
      cell.crew = selectable && !(rush && landingOption) ? id : null;
      cell.landing = landingOption ? position : null;
      const height=heightTile(battle.grid,position),climbable=manual&&!id&&!canReserve(battle,controlled,"move",position)&&canReserve(battle,controlled,"climb",position);
      const material=height==="h"?"high":height==="s"?"slope":terrainFor(position.x,position.y,scene);
      button.className = `grid-cell terrain-${material}`;
      // Blend unlike materials subtly; no overlay labels, collision, or controls are changed.
      const tint={grass:"#465d3880",ruins:"#74796b80",rubble:"#89775c80"};
      for(const [edge,dx,dy] of [["top",0,-1],["bottom",0,1],["left",-1,0],["right",1,0]]){
        const x=position.x+dx,y=position.y+dy;
        const neighbor=x>=0&&x<columns&&y>=0&&y<rows?terrainFor(x,y,scene):material;
        const h=heightTile(battle.grid,{x,y});
        const blend=neighbor!==material&&h!=="h"&&h!=="s"&&tint[neighbor]?tint[neighbor]:"transparent";
        button.style.setProperty("--edge-"+edge,blend);
      }
      if(height==="h"){
        const {x,y}=position;
        for(const [edge,dx,dy] of [["top",0,-1],["bottom",0,1],["left",-1,0],["right",1,0]])
          if(heightTile(battle.grid,{x:x+dx,y:y+dy})!=="h")button.classList.add("high-edge-"+edge);
      }
      if(climbable)button.className+=" grid-climb";
      if (occupant) button.className += (battle.grid.versusMode==='ffa'?id===controlled:teamOf(id) === "player") ? " grid-player" : " grid-enemy";
      if (hazardous) button.className += " grid-danger";
      if(aimCells.has(label))button.className+=" v14-aim-range";
      button.style.boxShadow=blastWarning?(foxWarning?'inset 0 0 0 2px #ffd076,inset 0 0 18px #ff441c99':'inset 0 0 0 2px #ff642c,inset 0 0 18px #ff441c99'):foxWarning?'inset 0 0 0 2px #ffd076':'';
      if(processed&&battle.grid.nayutaBlastTick===battle.tick&&!nayutaSafe(position,battle.grid,battle.tick,battle.grid.nayutaBlastOrigin,battle.grid.nayutaBlastAim))button.animate?.([{backgroundColor:'#ffdc83',filter:'brightness(3)'},{backgroundColor:'#ed3e0b',filter:'brightness(1.6)'},{filter:'brightness(1)'}],{duration:850});
      if(processed&&battle.phase!=="planning"){
       const hit=battle.grid.roundHits?.find(h=>h.tick===battle.tick&&h.to===id);
       const fox=Object.entries(processed).some(([who,a])=>a?.status==="resolved"&&a.impact===battle.tick&&a.spec?.area==="fox"&&foxRange(battle.grid[who],position,a.spec.radius));
       const shot=Object.entries(processed).some(([who,a])=>a?.status==="resolved"&&a.impact===battle.tick&&a.spec?.range&&a.performedTarget&&rayCells(battle.grid[who],battle.grid[a.performedTarget],battle.grid,a.spec.range).some(c=>c.x===position.x&&c.y===position.y));
       if(fox||shot)button.animate?.([{filter:"brightness(1)"},{filter:fox?"brightness(2) sepia(.8) saturate(3)":"brightness(2.5) saturate(.5)",offset:.3},{filter:"brightness(1)"}],{duration:600});
      }
      if(id&&(battle.grid.versusMode?battle.grid.analysisBy?.[battle.grid.versusMode==='ffa'?controlled:teamOf(controlled)]?.[id]:battle.grid.analysis?.[id])>=battle.tick)button.className+=" v14-analyzed";
      const rushStart = rush && label === cellName(landingOrigin);
      if (booked || rushStart) button.className += " grid-booked";
      if (targetable) button.className += " grid-targetable";
      if (targetable && (previewTarget ?? selected) === id) button.className += " grid-aimed";
      if (luminousTarget && imminent) button.className += " grid-impact-target";
      if (landingOption) button.className += " grid-landing-option";
      if (currentLanding) button.className += " grid-landing-selected";
      if (id && controlled === id) button.className += " grid-controlled";
      button.disabled = !selectable && !targetable && !landingOption
        && !(manual && (canReserve(battle, controlled, "move", position)||climbable));
      cell.content.textContent = rushStart ? "突撃起点" : occupant || (currentLanding ? (rush ? "到達" : "着地") : landingOption ? "候補" :
        booked ? "移動先" : hazardous ? "！" : climbable?"跳上":height==="h"?"高台":height==="s"?"坂":"");
      const details = [label, occupant, rushStart ? "発動直前の突撃起点" : "",height==="h"?"高台":height==="s"?"坂道":"",climbable?"跳び乗る":"", booked ? "移動予定" : "", foxWarning ? "狐火の範囲" : "", blastWarning ? "大規模火炎の範囲" : "", hazardous&&!foxWarning&&!blastWarning ? "攻撃範囲" : "",
        targetable ? previewTarget === id ? "選択中の攻撃対象" : "攻撃対象に選ぶ" : "",
        imminent && luminousTarget ? "次の枠に攻撃発動" : "",
        landingOption ? currentLanding ? "空中技の着地点" : "着地点に変更" : "",
        selectable ? controlled === id ? "選択中の味方" : "操作キャラに選ぶ" : ""].filter(Boolean);
      button.setAttribute("aria-label", details.join("、"));
    }

    const notices=threats.map(({side,action})=>{
      const fox=actorName(side)==='那由多'&&action.spec?.area==='fox';
      const who=online?nameFor(side)+" ":battle.enemy2?shortNames[side]+" ":"";
      const title=skill(side,action.commandId,COMMANDS[action.commandId].name);
      return {impact:action.impact,fox,text:fox?`${title}：${action.impact}枠目（あと${action.impact-battle.tick}）`:`${who}${action.impact}枠目★ ${title}`};
    });
    if(blast)notices.push({impact:blast.impact,fox:true,text:`大規模火炎：${blast.impact}枠目（あと${blast.impact-battle.tick}） ${nayutaPattern(blast.impact)==='corners'?'四隅へ':'後方・側面へ'}`});
    notices.sort((a,b)=>a.impact-b.impact);
    cue.dataset.fireForecast=String(notices.some(n=>n.fox));
    cue.title=blast?`大規模火炎：${nayutaSafeLabel(blast.impact)}が安全。コアショットで中断可。`:"";
    cue.textContent=notices.map(n=>n.text).join(" ／ ")||(battle.phase==="finished"?"戦闘終了":"いま構えている攻撃はありません。");
    const location = plannedCell === playerCell ? playerCell : `${playerCell} → ${plannedCell}`;
    const name = nameFor(controlled);
    const aiming = previewTarget && manual ? ` · 狙い ${nameFor(previewTarget)}` : "";
    const jumpSpot = rush
      ? ` · 突撃 ${cellName(landingOrigin)} → ${landingKey || "到達地点を再指定"}${landingKey && editing.manualLanding ? "（指定）" : ""}`
      : landingKey ? ` · 着地 ${landingKey}${editing.manualLanding ? "（指定）" : "（自動）"}` : "";
    const notice = imminent ? " · 次の★！対象と着地点をタップで変更可"
      : previewing && battle.phase === "planning" ? " · ★予約を編集可" : "";
    plan.textContent = battle[controlled].hp
      ? `${name} ${location}${isHigh(battle.grid,from)?" · 高台":heightTile(battle.grid,from)==="s"?" · 坂道":""}${aiming}${jumpSpot}${notice}${battle[controlled].automatic ? " · AUTO" : ` · 移動 SC${MOVE.sc}`}`
      : `${name}は戦闘不能。`;
    result.textContent = battle.grid.notice;
    renderMotion(battle, processed);
  };
}

;Object.assign(exports,{bindBattleGrid});
};
factories["battle/content/ai-services.js"]=function(exports,use){
/**
 * AI composition boundary. Enemy definitions contain only strategy IDs;
 * specific AI implementations are selected here and injected into the rules.
 */
const { chooseEnemyAction }=use("battle/grid-ai.js");
const { chooseHellorAction }=use("battle/hellor-ai.js");
const { chooseEnemyTactic }=use("battle/grid-tactics.js");

function createBattleAI({
  standard = chooseEnemyAction, hellor = chooseHellorAction,
  tactic = chooseEnemyTactic, extensions = {}
} = {}) {
  return Object.freeze({
    forEnemy(definition) {
      const id = definition?.ai || "standard";
      const selected = id === "hellor" ? hellor : extensions[id] || standard;
      return Object.freeze({ regular: selected, boss: selected, tactic });
    }
  });
}

;Object.assign(exports,{createBattleAI});
};
factories["battle/hellor-ai.js"]=function(exports,use){
const { distance, adjacent8, fireReaches, rangeStep }=use("battle/grid-rules.js");

// Separate boss tactics: no hidden position knowledge and no altered damage/stamina rules.
// Hellor studies only already-queued actions and currently visible combat positions.
const pending = (unit, tick) => unit.actions?.find(a =>
  a.status === "pending" && a.start <= tick && tick <= a.end);
const aimed = (unit, at, from, board) => {
  const a = unit.actions?.find(row => row.status === "pending" && row.impact === at);
  if (!a || !["quick", "heavy", "fire", "jumpSlash"].includes(a.commandId)) return null;
  const inRange = a.commandId === "fire" ? fireReaches(unit.at, from, board)
    : a.commandId === "jumpSlash" ? distance(unit.at, from) <= 4
    : adjacent8(unit.at, from);
  return inRange ? a.commandId : null;
};

function chooseHellorAction(view, canChoose) {
  const { board, from, opponents, previous, lockedTarget, turn, stamina, hp, nextStart } = view;
  const standing = opponents.filter(o => o.hp > 0);
  if (!standing.length) return { id: "wait" };

  const threatNow = standing.some(o => aimed(o, nextStart, from, board));
  const threatNext = standing.some(o => aimed(o, nextStart + 1, from, board));
  // Prevent a visibly telegraphed hit, but never evade attacks not yet reserved.
  // Sometimes trade a quick blow rather than endlessly turtling against repeated jabs.
  if (threatNow && turn % 3 !== 0 && canChoose("quick") &&
      standing.some(o => adjacent8(from, o.at)))
    return { id: "quick", target: standing.find(o => adjacent8(from, o.at)).id };
  if (threatNow && canChoose("guard")) return { id: "guard" };
  if (threatNext && canChoose("dodge")) return { id: "dodge" };

  const scored = [...standing].sort((a, b) => {
    const score = o => {
      const gap = distance(from, o.at);
      const state = pending(o, nextStart + 1);
      const vulnerable = state && ["heavy", "fire", "jump", "jumpSlash", "wait"].includes(state.commandId);
      return (100 - o.hp) * .65 - gap * 5.5 + (adjacent8(from, o.at) ? 8 : 0)
        + (o.landingAvailable && gap > 1 ? 5 : 0)
        + (vulnerable ? 16 : 0);
    };
    return score(b) - score(a) || a.id.localeCompare(b.id);
  });
  const target = (previous === "jump" && standing.find(o => o.id === lockedTarget))
    || scored[0];
  const gap = distance(from, target.at);
  if (previous === "jump" && canChoose("jumpSlash"))
    return { id: "jumpSlash", target: target.id };

  const inFire = standing.filter(o => fireReaches(from, o.at, board));
  if (inFire.length >= 2 && canChoose("fire")) {
    return { id: "fire", target: inFire.sort((a,b)=>a.hp-b.hp)[0].id };
  }
  if (adjacent8(from, target.at)) {
    // Strike a player committed to a slow action before their impact comes out.
    // A moving target can slip beyond melee, but is often still inside the fire zone.
    if (target.actions?.some(a => a.status === "pending" && a.commandId === "move"
        && a.impact >= nextStart && a.impact <= nextStart + 2)
        && fireReaches(from, target.at, board) && canChoose("fire"))
      return { id: "fire", target: target.id };
    const windup = pending(target, nextStart);
    if (windup?.commandId === "jump" && canChoose("quick"))
      return { id: "quick", target: target.id };
    if (windup?.commandId === "heavy" && canChoose("quick"))
      return { id: "quick", target: target.id };
    if (windup?.commandId === "fire" && canChoose("heavy"))
      return { id: "heavy", target: target.id };
    if (turn % 4 !== 3 && canChoose("heavy")) return { id: "heavy", target: target.id };
    if (canChoose("quick")) return { id: "quick", target: target.id };
  }

  // Close in aggressively. Jump-slash is worth the setup only if the leap looks safe.
  if (gap >= 2 && gap <= 4 && target.landingAvailable
      && !standing.some(o => aimed(o, nextStart + 1, from, board))
      && stamina >= 4 && canChoose("jump")) return { id: "jump", target: target.id };

  if (inFire.length && (gap > 1 || hp < 40) && canChoose("fire"))
    return { id: "fire", target: inFire[0].id };

  // Route around occupied spaces; choose a reachable cell with the greatest distance reduction.
  const move = rangeStep(from, target.at, -1, cell => canChoose("move", cell), board);
  if (move) return { id: "move", destination: move, target: target.id };
  // Try any legal cardinal step if the closest route is blocked by a fighter.
  const offsets = [[1,0],[-1,0],[0,1],[0,-1]];
  const alternatives = offsets.map(([dx,dy])=>({x:from.x+dx,y:from.y+dy}))
    .filter(cell=>canChoose("move",cell))
    .sort((a,b)=>distance(a,target.at)-distance(b,target.at));
  if (alternatives.length && gap > 1) return { id:"move",destination:alternatives[0],target:target.id };
  if (canChoose("quick") && adjacent8(from, target.at)) return { id:"quick",target:target.id };
  if (canChoose("guard") && threatNext) return { id:"guard" };
  return { id:"wait", target:target.id };
}

;Object.assign(exports,{chooseHellorAction});
};
factories["next/content/characters/mage-next.js"]=function(exports,use){
/**
 * Authentic MAGE pixel art: one 8-direction, 40x56 transparent sprite
 * split into skin/eyes/clothes/hair/accessories SVG masks.
 * All five pieces contain original pixels, not the temporary demo character.
 */
const asset = name => new URL("../assets/mage-layers/" + name + ".svg?v=6", new URL("../../next/content/characters/mage-next.js",document.baseURI).href).href;
const original = new URL("../../../assets/mage-8dir.png", new URL("../../next/content/characters/mage-next.js",document.baseURI).href).href;
exports.default={
  kind:"characters", id:"mage-next", displayName:"MAGE（原画5レイヤー）",
  graphics:{
    mode:"layered",width:40,height:56,columns:4,rows:2,
    directionFrames:[0,1,2,3,4,5,6,7],
    original,
    layers:{
      skin:asset("skin"),eyes:asset("eyes"),clothes:asset("clothes"),
      hair:asset("hair"),accessories:asset("accessories")
    }
  }
};

;Object.assign(exports,{});
};
factories["battle/grid-terrain.js"]=function(exports,use){
// Battlefield scenery is visual-only: it does not affect movement, cost or damage.
const mixed = [
  ["grass", "grass", "grass", "rubble", "ruins"],
  ["grass", "grass", "rubble", "ruins", "ruins"],
  ["grass", "grass", "rubble", "rubble", "ruins"],
  ["grass", "grass", "grass", "rubble", "ruins"],
  ["grass", "grass", "rubble", "ruins", "ruins"]
];
const TERRAIN_SCENES = Object.freeze(["mixed", "grassland", "ruins"]);

function terrainAt(x, y, scene = "mixed") {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0) return "grass";
  if (scene === "grassland") return "grass";
  if (scene === "ruins") return (x * 7 + y * 3) % 4 === 0 ? "rubble" : "ruins";
  return mixed[y % mixed.length][(x + Math.floor(y / mixed.length) * 2) % mixed[0].length];
}

;Object.assign(exports,{TERRAIN_SCENES,terrainAt});
};
factories["battle/content/manifest.js"]=function(exports,use){
/**
 * Composition root for battle content. Only this module imports concrete packs.
 * Replace/inject packs, registry factory, or terrain provider in isolation.
 */
const { createDefinitionRegistry }=use("shared/modkit/definition-registry.js");
const { contentBases }=use("battle/content/base.js");
const mage=use("battle/content/characters/mage.js").default;
const hellor=use("battle/content/characters/hellor.js").default;
const layeredDemo=use("battle/content/characters/layered-demo.js").default;
const trainingEnemies=use("battle/content/enemies/training-pack.js").default;
const terrainMaps=use("battle/content/maps/terrain-pack.js").default;
const tree=use("battle/content/objects/tree.js").default;
const standardObjects=use("battle/content/objects/standard-pack.js").default;

const DEFAULT_PACKS = Object.freeze([mage, hellor, layeredDemo, trainingEnemies, terrainMaps, tree, standardObjects]);

function createBattleContent({
  packs = DEFAULT_PACKS,
  registryFactory = createDefinitionRegistry,
  terrainProvider = (_x, _y) => "grass"
} = {}) {
  const registry = registryFactory({ bases: contentBases, packs });
  registry.seal();
  // Arrow functions remain valid even when injected without an object receiver.
  const enemyFor = id => registry.get("enemies", id) || registry.get("enemies", "default");
  const mapFor = id => registry.get("maps", id) || registry.get("maps", "mixed");
  const terrainFor = (x, y, scene) => terrainProvider(x, y, mapFor(scene)?.terrainType || "mixed");
  const visualFor = (side, battle) => {
    const selected = battle?.grid?.characterBySide?.[side];
    const enemy = side.startsWith("enemy");
    const characterId = selected || (enemy
      ? enemyFor(battle?.grid?.enemyDefinitionId || battle?.grid?.enemyType)?.characterId : "mage");
    return registry.get("characters", characterId)?.graphics || null;
  };
  return Object.freeze({ registry, enemyFor, mapFor, terrainFor, visualFor });
}

;Object.assign(exports,{DEFAULT_PACKS,createBattleContent});
};
factories["next/content/characters/nameless.js"]=function(exports,use){
/** Nameless: purple hood, red eyes and scythe. Eight directions, five independent layers. */
const asset = name => new URL("../assets/nameless-layers/" + name + ".svg?v=1",new URL("../../next/content/characters/nameless.js",document.baseURI).href).href;
exports.default={
 kind:"characters", id:"nameless", displayName:"ネームレス",
 graphics:{
   mode:"layered",width:40,height:56,columns:4,rows:2,
   directionFrames:[0,1,2,3,4,5,6,7],
   layers:{
     skin:asset("skin"),eyes:asset("eyes"),clothes:asset("clothes"),
     hair:asset("hair"),accessories:asset("accessories")
   }
 }
};

;Object.assign(exports,{});
};
factories["battle/grid-tactics.js"]=function(exports,use){
const { distance, adjacent8, fireReaches, rangeStep }=use("battle/grid-rules.js");
const { chooseOptimalEnemyAction }=use("battle/grid-optimal.js");

// Strategy layer for the enemy team. It only issues existing, legal commands.
// In particular, "protect" redirects a hit only when the front defender is guarding.
const ENEMY_TACTICS = Object.freeze({
  standard: "従来のAI",
  isolate: "各個撃破重視",
  focus: "集団集中攻撃",
  ruthless: "卑劣漢",
  bait: "仲間を囮にする",
  protect: "敵を引き受け仲間を庇う",
  optimal: "最強"
});
const cardinal = [[1,0],[-1,0],[0,1],[0,-1]];
const offensive = new Set(["quick","heavy","jumpSlash","fire"]);
const live = list => list.filter(unit => unit.hp > 0);
const upcoming = (unit, at) => unit.actions?.find(action =>
  action.status === "pending" && action.start <= at && action.end >= at);
const aboutToAttack = (unit, at) => unit.actions?.some(action =>
  action.status === "pending" && offensive.has(action.commandId)
  && action.impact >= at && action.impact <= at + 1);
const attacking = (unit, side, at) => unit.actions?.some(action =>
  action.status === "pending" && offensive.has(action.commandId)
  && action.commandId !== "fire" && action.targetSide === side
  && action.impact >= at && action.impact <= at + 2);
const byId = (a,b) => a.id.localeCompare(b.id);
const choose = (options, rank) => [...options].sort((a,b) => rank(b)-rank(a) || byId(a,b))[0];
const exposed = (unit, at) => {
  const action = upcoming(unit,at);
  return ["heavy","fire","jump","jumpSlash","wait"].includes(action?.commandId);
};

function reachMove(from, to, canChoose, board, away = false) {
  const cell = rangeStep(from,to,away ? 1 : -1,
    destination => canChoose("move",destination),board);
  if (cell) return {id:"move",destination:cell};
  const alternatives = cardinal.map(([dx,dy])=>({x:from.x+dx,y:from.y+dy}))
    .filter(destination=>canChoose("move",destination))
    .sort((a,b) => (away ? distance(b,to)-distance(a,to) : distance(a,to)-distance(b,to))
      || a.y-b.y || a.x-b.x);
  return alternatives.length ? {id:"move",destination:alternatives[0]} : null;
}

function pressure(view, target, canChoose, {preferQuick=false,flank=false,allowFire=true}={}) {
  const {from,board,previous,stamina,nextStart,opponents} = view;
  if (previous === "jump" && canChoose("jumpSlash"))
    return {id:"jumpSlash",target:target.id};
  const close = adjacent8(from,target.at);
  const fireGroup = live(opponents).filter(unit => fireReaches(from,unit.at,board)).length;
  if (allowFire && fireGroup >= 2 && canChoose("fire"))
    return {id:"fire",target:target.id};
  if (close) {
    const vulnerable = exposed(target,nextStart);
    const first = preferQuick || vulnerable ? "quick" : "heavy";
    if (canChoose(first))return {id:first,target:target.id};
    if (canChoose(first==="quick"?"heavy":"quick"))
      return {id:first==="quick"?"heavy":"quick",target:target.id};
  }
  if (!close && fireReaches(from,target.at,board) && allowFire
      && (!flank || distance(from,target.at)>=3) && canChoose("fire"))
    return {id:"fire",target:target.id};
  if (!close && distance(from,target.at)>=2 && distance(from,target.at)<=4
      && target.landingAvailable && stamina>=4 && canChoose("jump"))
    return {id:"jump",target:target.id};
  const move=reachMove(from,target.at,canChoose,board);
  if (move)return {...move,target:target.id};
  if (canChoose("wait"))return {id:"wait",target:target.id};
  return null;
}

function chooseEnemyTactic(view,canChoose) {
  const {tactic,side,from,opponents,comrades,board,turn,nextStart,previous,stamina} = view;
  const targets=live(opponents);
  const friends=live(comrades).sort(byId);
  if (!targets.length || tactic==="standard" || !ENEMY_TACTICS[tactic])return null;
  if (tactic==="optimal") return chooseOptimalEnemyAction(view,canChoose);

  // Each fighter seeks a vulnerable/isolated kill in reach; targets need not match.
  if (tactic==="isolate") {
    const target=choose(targets,o=>(100-o.hp)*.9-distance(from,o.at)*10+
      (adjacent8(from,o.at)?18:0) + (exposed(o,nextStart)?13:0));
    return pressure(view,target,canChoose,{preferQuick:exposed(target,nextStart),allowFire:false});
  }

  // Entire team converges on one victim; prefer matching the allies' impact slot.
  if (tactic==="focus") {
    const target=choose(targets,o=>(100-o.hp)*1.1 -
      friends.reduce((sum,friend)=>sum+distance(friend.at,o.at),0)*4);
    if (previous==="jump"&&canChoose("jumpSlash"))return {id:"jumpSlash",target:target.id};
    if (adjacent8(from,target.at)) {
      const otherImpacts=friends.filter(friend=>friend.id!==side).flatMap(friend=>
        (friend.actions||[]).filter(a=>a.status==="pending"&&a.targetSide===target.id
          && offensive.has(a.commandId)).map(a=>a.impact));
      const nextQuick=nextStart, nextHeavy=nextStart+2;
      if(otherImpacts.length){
        const nearest=step=>Math.min(...otherImpacts.map(i=>Math.abs(i-step)));
        if(nearest(nextHeavy)<nearest(nextQuick)&&canChoose("heavy"))
          return {id:"heavy",target:target.id};
      }
      if(canChoose("quick"))return {id:"quick",target:target.id};
    }
    return pressure(view,target,canChoose,{preferQuick:true});
  }

  // Cowardly opportunist: hit exposed or wounded opponents, avoid fair exchanges.
  if (tactic==="ruthless") {
    const target=choose(targets,o=>(100-o.hp)*1.2-distance(from,o.at)*7+
      (exposed(o,nextStart)?24:0)+(o.stamina<=2?12:0));
    if (previous==="jump"&&canChoose("jumpSlash"))return {id:"jumpSlash",target:target.id};
    const threatened=targets.some(o=>aboutToAttack(o,nextStart));
    if (threatened && !exposed(target,nextStart) && canChoose("guard") && turn%3!==0)
      return {id:"guard",target:target.id};
    if (adjacent8(from,target.at)&&exposed(target,nextStart)&&canChoose("quick"))
      return {id:"quick",target:target.id};
    if (adjacent8(from,target.at)&&target.hp>45&&stamina<4) {
      const retreat=reachMove(from,target.at,canChoose,board,true);
      if(retreat)return {...retreat,target:target.id};
    }
    return pressure(view,target,canChoose,{preferQuick:true,flank:true,allowFire:false});
  }

  // Leader draws attention; accomplices punish players committed to attacking him.
  if (tactic==="bait") {
    if (friends.length===1) {
      const target=choose(targets,o=>(100-o.hp)-distance(from,o.at)*8);
      return pressure(view,target,canChoose,{preferQuick:true});
    }
    const bait=friends[0];
    const baited=targets.filter(o=>attacking(o,bait.id,nextStart));
    const target=choose(baited.length?baited:targets,o=>(100-o.hp)*.8-
      distance(from,o.at)*9+(exposed(o,nextStart)?15:0));
    if (side===bait.id) {
      if (previous==="jump"&&canChoose("jumpSlash"))return {id:"jumpSlash",target:target.id};
      if (adjacent8(from,target.at)) {
        if(canChoose("guard")&&(baited.length||turn%3!==2))return {id:"guard",target:target.id};
        if(canChoose("quick"))return {id:"quick",target:target.id};
      }
      const advance=reachMove(from,target.at,canChoose,board);
      if(advance)return {...advance,target:target.id};
      return canChoose("guard")?{id:"guard",target:target.id}:null;
    }
    return pressure(view,target,canChoose,{preferQuick:exposed(target,nextStart)});
  }

  // A frontline defender stays by the weakest comrade, and actively guards
  // incoming single-target attacks so the combat engine can intercept one hit.
  if (tactic==="protect") {
    if (friends.length===1) {
      const target=choose(targets,o=>(100-o.hp)-distance(from,o.at)*8);
      return pressure(view,target,canChoose);
    }
    const defender=friends[0];
    const atRisk=choose(friends.filter(o=>o.id!==defender.id),
      o=>(100-o.hp)*1.1 + targets.filter(t=>attacking(t,o.id,nextStart)).length*45);
    const target=choose(targets,o=>(100-o.hp)*.7-distance(from,o.at)*9);
    if (side===defender.id && atRisk) {
      if (previous==="jump"&&canChoose("jumpSlash"))return {id:"jumpSlash",target:target.id};
      const nearby=adjacent8(from,atRisk.at);
      if (!nearby) {
        const toFriend=reachMove(from,atRisk.at,canChoose,board);
        if(toFriend)return {...toFriend,target:target.id};
      }
      if (nearby && targets.some(t=>attacking(t,atRisk.id,nextStart))
          && canChoose("guard"))return {id:"guard",target:target.id};
      // Hold a visible guard when a nearby protected ally faces melee pressure,
      // even before the player commits an attack. This keeps "cover" observable.
      if (nearby && targets.some(t=>distance(t.at,atRisk.at)<=2)
          && turn%3===0 && canChoose("guard"))return {id:"guard",target:target.id};
    }
    return pressure(view,target,canChoose,{preferQuick:side!==defender.id});
  }
  return null;
}

;Object.assign(exports,{ENEMY_TACTICS,chooseEnemyTactic});
};
factories["next/content/maps/starter-map.js"]=function(exports,use){
const { defaultMap }=use("editor/map-schema.js");
/** One independently versioned full FIELD map definition. */
exports.default={
  kind:"maps",id:"field-starter",displayName:"FIELD初期マップ（編集可）",
  terrainType:"mixed",file:defaultMap()
};

;Object.assign(exports,{});
};
factories["shared/modkit/definition-registry.js"]=function(exports,use){
/**
 * Content registry (no DOM, game rules, or network dependency).
 * One file may export one {kind,id,...} definition or any combination of
 * {characters:[], enemies:[], maps:[], objects:[]}. Loading files is the caller's job.
 */
const CONTENT_KINDS = Object.freeze(["characters", "enemies", "maps", "objects"]);
const record = value => value !== null && typeof value === "object" && !Array.isArray(value);
const forbidden = new Set(["__proto__", "prototype", "constructor"]);

function merge(base, patch) {
  if (!record(base) || !record(patch)) return Array.isArray(patch) ? patch.map(x => merge({}, x)) : patch;
  const result = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (forbidden.has(key)) throw new Error("Unsafe definition key: " + key);
    result[key] = record(value) && record(base[key]) ? merge(base[key], value) :
      Array.isArray(value) ? value.map(x => record(x) ? merge({}, x) : x) : value;
  }
  return result;
}

function deepFreeze(value) {
  if (record(value) || Array.isArray(value)) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

function createDefinitionRegistry({ bases = {}, packs = [] } = {}) {
  const collections = Object.fromEntries(CONTENT_KINDS.map(kind => [kind, new Map()]));
  let sealed = false;

  function registerOne(kind, definition) {
    if (sealed) throw new Error("Definition registry has been sealed");
    if (!CONTENT_KINDS.includes(kind) || !record(definition)) throw new Error("Invalid content definition");
    const id = definition.id;
    if (typeof id !== "string" || !/^[a-z][a-z0-9_-]{0,63}$/.test(id))
      throw new Error("Invalid " + kind + " id: " + id);
    if (collections[kind].has(id)) throw new Error("Duplicate " + kind + " id: " + id);
    const output = merge(bases[kind] || {}, definition);
    delete output.kind;
    collections[kind].set(id, deepFreeze(output));
  }

  function register(pack) {
    if (Array.isArray(pack)) { pack.forEach(register); return; }
    if (!record(pack)) throw new Error("Pack must be an object or array");
    if (pack.kind && pack.id) {
      registerOne(pack.kind, pack);
      return;
    }
    let found = false;
    for (const kind of CONTENT_KINDS) {
      if (!Object.hasOwn(pack, kind)) continue;
      if (!Array.isArray(pack[kind])) throw new Error(kind + " must be an array");
      pack[kind].forEach(definition => registerOne(kind, definition));
      found = true;
    }
    if (!found) throw new Error("Pack contains no definitions");
  }

  packs.forEach(register);
  return Object.freeze({
    get(kind, id) { return collections[kind]?.get(id) ?? null; },
    list(kind) { return Object.freeze([...(collections[kind]?.values() ?? [])]); },
    has(kind, id) { return collections[kind]?.has(id) ?? false; },
    register,
    seal() { sealed = true; }
  });
}

;Object.assign(exports,{CONTENT_KINDS,createDefinitionRegistry});
};
factories["battle/content/base.js"]=function(exports,use){
// Shared defaults; individual definitions override only the fields they need.
const contentBases = Object.freeze({
  characters: {
    displayName: "",
    graphics: { mode: "legacy", width: 30, height: 42, columns: 4, rows: 2 }
  },
  enemies: {
    characterId: "mage",
    ai: "standard",
    tactics: "standard",
    displayName: "敵"
  },
  maps: {
    displayName: "無題のマップ",
    terrainType: "mixed"
  },
  objects: {
    displayName: "無名のオブジェクト",
    solid: true,
    defaultSize: [48,48]
  }
});

;Object.assign(exports,{contentBases});
};
factories["next/content/enemies/nameless.js"]=function(exports,use){
/** Independent NEXT enemy definition. Battle logic reuses standard AI and stats. */
exports.default={
 kind:"enemies",id:"nameless",displayName:"ネームレス",
 characterId:"nameless",ai:"standard",tactics:"standard",battleType:"default"
};

;Object.assign(exports,{});
};
factories["battle/grid-motion.js"]=function(exports,use){
const { GRID_COLUMNS, GRID_ROWS, targetFor, PARTY_SIDES, FOE_SIDES }=use("battle/grid-rules.js");
const { nextAction }=use("battle/rules.js");
const { createLayeredSpriteRenderer }=use("shared/modkit/layered-sprite.js");

const sides = [...PARTY_SIDES, ...FOE_SIDES];
const thrust = { quick: 9, heavy: 14, mageCombo: 13, jumpSlash: 12 };
const offset = (from, to) => ({ x: to.x - from.x, y: to.y - from.y });
const shift = (x, y) => `translate(${x}px,${y}px)`;

function face(sprite, { x, y }, isHellor = false, graphics = null, layerRenderer = null) {
  if (!x && !y) return;
  const direction = (Math.round(Math.atan2(x, y) * 4 / Math.PI) + 8) % 8;
  if (layerRenderer?.face(sprite, graphics, direction)) return;
  // Boss sheet is arranged clockwise from front; the original sheet is reversed.
  const frame = isHellor ? (8 - direction) % 8 : direction;
  const width = isHellor ? 40 : 30;
  const height = isHellor ? 56 : 42;
  sprite.style.backgroundPosition = `${-(frame % 4) * width}px ${-Math.floor(frame / 4) * height}px`;
}

function animate(element, transforms, duration) {
  element.animate?.(transforms.map(transform => ({ transform })), { duration, easing: "ease-out" });
}

function playAction(unit, action, heading, moved, stepped=false) {
  const { sprite, node, effect } = unit;
  effect.getAnimations?.().forEach(a=>a.cancel());
  const motion = node.dataset.actor==="レイン"&&["quick","heavy","fire"].includes(action)?0:thrust[action];
  if (motion) {
    const scale = Math.hypot(heading.x, heading.y) || 1;
    const x = heading.x / scale * motion;
    const y = heading.y / scale * motion;
    if (!stepped&&(action !== "jumpSlash" || !moved)) {
      animate(sprite, [shift(0, 0), shift(x, y - (action === "jumpSlash" ? 5 : 0)), shift(0, 0)], 280);
    }
    effect.style.transform = `rotate(${Math.atan2(heading.y, heading.x)}rad)`;
  }
  if (motion || action === "fire" || action === "guard" || action === "dodge" || action==="analyzer" || action==="magnet" || node.dataset.actor==="レイン"&&["quick","heavy"].includes(action)) {
    node.dataset.acting = action;
    if (!motion) effect.style.transform = node.dataset.actor==="レイン"?`rotate(${Math.atan2(heading.y,heading.x)}rad)`:"";
    const rotation=effect.style.transform||"rotate(0rad)";
    const gun=node.dataset.actor==="レイン",fire=action==="fire",slash=["quick","heavy","jumpSlash"].includes(action);
    const frames=gun&&slash?[{opacity:0,transform:rotation+" translateX(0) scaleX(.1)"},{opacity:1,offset:.2,transform:rotation+" translateX(10px) scaleX(1.3)"},{opacity:0,transform:rotation+" translateX(28px) scaleX(.3)"}]:
      fire?[{opacity:0,transform:"scale(.2)"},{opacity:1,offset:.35,transform:"scale(1.3)"},{opacity:0,transform:"scale(2.1)"}]:
      [{opacity:0,transform:rotation+" scale(.3)"},{opacity:1,offset:.28,transform:rotation+" scale(1.25)"},{opacity:0,transform:rotation+" scale(1.7)"}];
    effect.animate?.(frames,{duration:fire?520:380,easing:"ease-out"});
  }
}

// Presentation-only four-frame animation. Never changes actions, hits, or turn timing.
function stopStepped(unit){
 if(unit.motionTimer!=null){clearTimeout(unit.motionTimer);unit.motionTimer=null;}
 unit.motionToken=(unit.motionToken||0)+1;
 unit.motionAnimation?.cancel();unit.motionAnimation=null;unit.motionActive=false;
}
function playStepped(unit,action,heading,graphics,isHellor,layerRenderer,actor,tick){
 stopStepped(unit);unit.motionTick=tick;unit.motionActive=true;
 const token=unit.motionToken,{sprite}=unit,{duration,poses}=motionFrames(action);
 const q=Math.hypot(heading.x,heading.y)||1;
 const dir=(!heading.x&&!heading.y)?{x:0,y:1}:heading;
 const frames=poses.map((p,i)=>{
  const travel=actor==='レイン'&&['quick','heavy','fire'].includes(action)?0:p[0];
  return {transform:shift(dir.x/q*travel,dir.y/q*travel+p[1]),offset:i/4,easing:'steps(1,end)'};
 });
 frames.push({transform:shift(0,0),offset:1});
 unit.motionAnimation=sprite.animate?.(frames,{duration,easing:'linear'});
 // Precompute four actual graphic states; switch all layers together.
 let arts;try{arts=[0,1,2,3].map(i=>battlePartFrame(actor,action,i,graphics,legacyActionGraphics));}catch(e){console.warn('Action art fallback',e);arts=[graphics,graphics,graphics,graphics];}
 const step=i=>{
  if(token!==unit.motionToken)return;
  if(i>=4){unit.motionActive=false;unit.motionTimer=null;face(sprite,dir,isHellor,unit.latestGraphics||graphics,layerRenderer);return;}
  face(sprite,dir,isHellor,arts[i],layerRenderer);
  unit.motionTimer=setTimeout(()=>step(i+1),duration/4);
 };
 step(0);
}
function bindGridMotion(layer, {
  visualFor = () => null, spriteContext = () => ({}),
  layerRenderer = createLayeredSpriteRenderer()
} = {}) {
  const units = sides.map(side => {
    const node = document.createElement("div");
    const sprite = document.createElement("span");
    const effect = document.createElement("span");
    node.className = `grid-unit grid-unit-${side}${side.startsWith("enemy") ? " grid-unit-enemy" : side.startsWith("ally") ? " grid-unit-ally" : ""}`;
    sprite.className = "grid-unit-sprite";
    effect.className = "grid-unit-effect";
    node.append(effect, sprite);
    layer.append(node);
    return { node, sprite, effect };
  });
  const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const authoredDeck=createBattleSpriteDeck(document,window);
  let currentBattle;

  return (battle, processed) => {
    const reset = currentBattle !== battle;
    const previous = Object.fromEntries(units.map((unit, index) => {
      const side = sides[index];
      return [side, reset ? battle.grid[side] : unit.previous];
    }));
    currentBattle = battle;

    units.forEach((unit, index) => {
      const { node, sprite } = unit;
      const side = sides[index];
      const cell = battle.grid[side];
      const mood=victoryMood(battle,side,PARTY_SIDES,FOE_SIDES,{competition:freeVersus});
      const retainDowned=!!cell&&battle.phase==='finished'&&PARTY_SIDES.includes(side)&&!freeVersus&&['勝利','中枢停止'].includes(battle.outcome);
      node.hidden = !cell || ((battle.ally || battle.enemy2) && battle[side].hp === 0 && !retainDowned);
      if (!cell) {
        if(steppedMotion)stopStepped(unit);
        authoredDeck.update(node,{enabled:false});
        unit.previous = null;
        return;
      }
      const next = battle.phase === "running" ? nextAction(battle, side) : null;
      const command = processed?.[side];
      const performed = command?.status === "resolved" && command.impact === battle.tick;
      const from = previous[side] ?? cell;
      const travel = offset(from, cell);
      const moved = travel.x !== 0 || travel.y !== 0;
      const target = command?.performedTarget ?? command?.targetSide ?? targetFor(battle, side);
      const facing = previous[target] ? offset(from, previous[target]) : { x: 0, y: 1 };

      const isHellor = freeVersus ? actorName(side)==="ヘルオル" : battle.grid.enemyType === "hellor" && FOE_SIDES.includes(side);
      const graphics = visualFor(side, battle);
      node.dataset.actor=actorName(side);
      if((moved?travel:facing).x)node.dataset.hdFacing=String(Math.sign((moved?travel:facing).x));
      unit.latestGraphics=graphics;
      if(steppedMotion&&(reset||unit.motionTick!==battle.tick||battle[side].hp===0)){stopStepped(unit);if(reset)unit.motionTick=null;}
      if(!unit.motionActive)layerRenderer.prepare(sprite, graphics);
      if(graphics?.layers?.cast||graphics?.projectParts)sprite.style.setProperty("--unit-tint","brightness(1)");
      else sprite.style.removeProperty("--unit-tint");
      node.dataset.projectParts=graphics?.projectParts?'true':'false';
      node.classList.toggle("grid-unit-hellor", isHellor);
      node.style.gridColumn=(cell.x+1)+' / span '+(cell.span||1);node.style.gridRow=(cell.y+1)+' / span '+(cell.span||1);node.dataset.span=String(cell.span||1);node.dataset.art=graphics?.projectParts||graphics?.hdMob||hasBattleArt(actorName(side))?'detail':'legacy';node.dataset.mobHd=graphics?.hdMob?'true':'false';
      node.classList.toggle("grid-unit-down", battle[side].hp === 0);
      node.dataset.stance = next?.status === "pending" ? next.commandId : "";
      const namedActor=node.dataset.actor;
      const poseHeading=mood==='cheer'?victoryHeading(namedActor):null;
      node.dataset.victory=poseHeading?'pose':mood;
      const presentation=spriteContext(side);
      const authoredOn=!!presentation.enabled;
      const down=battle[side].hp===0||(presentation.cage&&side==="enemy"&&battle.outcome==="中枢停止");
      const hurt=processed&&battle.lastHits[side]?.tick===battle.tick&&battle.lastHits[side].damage>0;
      const releasedFox=processed&&side==="enemy"&&nayutaBoost&&battle.grid.nayutaBlastTick===battle.tick&&battle[side].hp>0;
      const targetForArt=command?.performedTarget??command?.targetSide??targetFor(battle,side,presentation.target);
      const currentTarget=previous[targetForArt]??battle.grid[targetForArt];
      const artAim=currentTarget?{
        x:currentTarget.x-from.x+((currentTarget.span||1)-(from.span||1))/2,
        y:currentTarget.y-from.y+((currentTarget.span||1)-(from.span||1))/2
      }:facing;
      let artAction=down?"down":releasedFox?"fireBoss":performed?command.commandId:hurt?"hit":moved?"move":null;
      if(namedActor==="メイジ"){
        if(artAction==="jump")artAction="charge";
        if(artAction==="jumpSlash")artAction="rush";
      }else if(namedActor==="ロザ"&&artAction==="heavy"&&presentation.rozaFinal)artAction="heavyFinal";
      else if(namedActor==="那由多"&&artAction==="fire"&&presentation.nayutaTrained)artAction="fireTrained";
      else if(namedActor==="レイン"&&artAction==="analyzer"&&presentation.rainBlood)artAction="analyzerBlood";
      else if(namedActor==="アルゲノン"&&artAction==="fire"&&presentation.finalDuel)artAction="fireBoss";
      const movementArt=!artAction||artAction==="move"||artAction==="climb"||artAction==="rush"||artAction==="dodge";
      const chargingFox=side==="enemy"&&nayutaLive(battle)&&nayutaCharging(battle,battle.tick)&&nayutaPattern(battle.tick)==="front";
      const artHeading=releasedFox&&battle.grid.nayutaBlastAim?battle.grid.nayutaBlastAim:chargingFox?battle.grid.nayutaAim:moved&&movementArt?travel:artAim;
      if(mood)artAction=poseHeading?'victory':null;
      const authoredVisible=authoredDeck.update(node,{enabled:authoredOn,name:namedActor,heading:poseHeading||artHeading,action:artAction,
        event:artAction?String(battle.tick)+":"+artAction:null,reset,down,clearAction:!!mood&&!poseHeading,reduced:!!motionPreference?.matches});
      if ((reset || processed)&&!unit.motionActive) {
        face(sprite,side==='enemy'&&nayutaBoost&&nayutaPattern(battle.tick)==='front'&&(nayutaCharging(battle,battle.tick)||battle.grid.nayutaBlastTick===battle.tick)&&battle.grid.nayutaAim?battle.grid.nayutaAim:moved ? travel : facing,isHellor,graphics,layerRenderer);
        node.dataset.acting = "";
      }

      if (reset) {
        node.getAnimations?.().forEach(animation => animation.cancel());
        sprite.getAnimations?.().forEach(animation => animation.cancel());
        unit.effect.getAnimations?.().forEach(animation => animation.cancel());
      } else if (processed && !motionPreference?.matches) {
        if (moved) {
          const gap = Number.parseFloat(window.getComputedStyle?.(layer).gap) || 4;
          const x = -travel.x * (layer.clientWidth + gap) / (battle.grid.columns ?? GRID_COLUMNS);
          const y = -travel.y * (layer.clientHeight + gap) / (battle.grid.rows ?? GRID_ROWS);
          const trail = command?.commandId === "climb"||command?.commandId === "jumpSlash"&&actorName(side)!=="メイジ"
            ? [shift(x, y - 7), shift(x / 2, y / 2 - 13), shift(0, 0)] : [shift(x, y), shift(0, 0)];
          animate(node, trail, 240);
        }
        if (performed && !mood) {
          const mageCharge=actorName(side)==="メイジ"&&command.commandId==="jump";
          const stepped=command.commandId!=="climb"&&steppedMotion&&supportsMotion(command.commandId)&&!mageCharge;
          if(!stepped||unit.motionTick!==battle.tick){
            if(!mageCharge)playAction(unit,command.commandId,facing,moved,stepped);else node.dataset.acting="charge";
            if(stepped&&!command.spec?.mageStrike&&!authoredVisible&&battle[side].hp>0)playStepped(unit,command.commandId,command.commandId==='move'&&moved?travel:facing,graphics,isHellor,layerRenderer,node.dataset.actor,battle.tick);
          }
        }
        if(steppedMotion&&side==='enemy'&&nayutaBoost&&battle.grid.nayutaBlastTick===battle.tick&&unit.motionTick!==battle.tick&&battle[side].hp>0){
          playAction(unit,'fire',facing,false,true);
          if(!authoredVisible)playStepped(unit,'fire',battle.grid.nayutaBlastAim||facing,graphics,isHellor,layerRenderer,node.dataset.actor,battle.tick);
        }
        const hit = battle.lastHits[side];
        if (hit?.tick === battle.tick && hit.damage > 0) {
          sprite.animate?.([{ opacity: 1, filter:"brightness(1)" }, { opacity: .65, filter:"brightness(3) saturate(.2)",offset:.22 }, { opacity: 1,filter:"brightness(1)" }], 260);
          const impact=document.createElement("span");impact.className="v14-impact";impact.textContent="−"+hit.damage;node.append(impact);
          const fx=impact.animate?.([{opacity:0,transform:"translate(-50%, 0) scale(.65)"},{opacity:1,offset:.18,transform:"translate(-50%,-9px) scale(1.15)"},{opacity:0,transform:"translate(-50%,-32px) scale(1)"}],{duration:650});
          if(fx)fx.finished.then(()=>impact.remove(),()=>impact.remove());else impact.remove();
        }
      }
      unit.previous = cell;
    });
  };
}

;Object.assign(exports,{bindGridMotion});
};
factories["next/content/objects/library-pack.js"]=function(exports,use){
/**
 * Additional map-object definitions (a second shape besides a single-file
 * object). fieldType keeps editor JSON compatible with the existing schema.
 */
exports.default={
  objects:[
    {id:"tree-tall",displayName:"大木",fieldType:"tree",solid:true,defaultSize:[84,92]},
    {id:"wall-wide",displayName:"長い石壁",fieldType:"wall",solid:true,defaultSize:[280,40]},
    {id:"chest-small",displayName:"小さな宝箱",fieldType:"chest",solid:true,defaultSize:[35,32]}
  ]
};

;Object.assign(exports,{});
};
factories["battle/content/characters/hellor.js"]=function(exports,use){
exports.default={
  kind: "characters", id: "hellor", displayName: "ヘルオル",
  graphics: {
    mode: "legacy", width: 40, height: 56, columns: 4, rows: 2,
    image: "./assets/hellor-8dir.png",
    directionFrames: [0, 7, 6, 5, 4, 3, 2, 1]
  }
};

;Object.assign(exports,{});
};
factories["battle/content/enemies/training-pack.js"]=function(exports,use){
// Multiple enemy types in one file: same interface as 1-enemy/1-file.
exports.default={
  enemies: [
    { id: "default", displayName: "訓練用の見張り", characterId: "mage",
      ai: "standard", tactics: "standard", battleType: "default" },
    { id: "hellor", displayName: "ヘルオル", characterId: "hellor",
      ai: "hellor", tactics: "optimal", battleType: "hellor" }
  ]
};

;Object.assign(exports,{});
};
factories["battle/content/objects/tree.js"]=function(exports,use){
// Individual map-object definition (data only; no FIELD DOM dependency).
exports.default={
  kind: "objects", id: "tree", displayName: "木",
  fieldType: "tree", solid: true, defaultSize: [54,55]
};

;Object.assign(exports,{});
};
factories["battle/content/characters/mage.js"]=function(exports,use){
// One character per file example. Legacy artwork remains pixel-identical.
exports.default={
  kind: "characters", id: "mage", displayName: "MAGE",
  graphics: {
    mode: "legacy", width: 30, height: 42, columns: 4, rows: 2,
    image: "../assets/mage-8dir.png",
    directionFrames: [0, 1, 2, 3, 4, 5, 6, 7]
  }
};

;Object.assign(exports,{});
};
factories["battle/content/characters/layered-demo.js"]=function(exports,use){
// Five individually replaceable transparent sheets. Not the canonical MAGE art.
exports.default={
  kind: "characters", id: "layered-demo", displayName: "5層描画サンプル",
  graphics: {
    mode: "layered", width: 30, height: 42, columns: 4, rows: 2,
    layers: {
      skin: "./content/assets/layered-demo/skin.svg",
      eyes: "./content/assets/layered-demo/eyes.svg",
      clothes: "./content/assets/layered-demo/clothes.svg",
      hair: "./content/assets/layered-demo/hair.svg",
      accessories: "./content/assets/layered-demo/accessories.svg"
    }
  }
};

;Object.assign(exports,{});
};
factories["battle/content/maps/terrain-pack.js"]=function(exports,use){
// Multiple map definitions in one file, with no renderer dependency.
exports.default={
  maps: [
    { id: "mixed", displayName: "草原＋廃墟", terrainType: "mixed" },
    { id: "grassland", displayName: "草原", terrainType: "grassland" },
    { id: "ruins", displayName: "廃墟", terrainType: "ruins" }
  ]
};

;Object.assign(exports,{});
};
factories["battle/grid-optimal.js"]=function(exports,use){
const { distance, adjacent8, fireReaches }=use("battle/grid-rules.js");

// Bounded deterministic two-ply planning. Uses only revealed positions and queued
// actions, obeys the same command, range, stamina and timing rules as everyone else.
// No peek at unrevealed future player input and no boss-only damage/HP bonuses.
const CARDINAL = [[1,0],[-1,0],[0,1],[0,-1]];
const ADV = { yellow:"blue", blue:"red", red:"yellow" };
const ATTACKS = new Set(["quick","heavy","fire","jumpSlash"]);
const eq = (a,b) => a && b && a.x===b.x && a.y===b.y;
const byId = (a,b) => a.id.localeCompare(b.id);

const actionAt = (unit,tick) => (unit.actions||[]).find(a =>
  a.status==="pending" && a.start<=tick && tick<=a.end);
const projected = (unit,tick,nowTick) => {
  let pos = unit.at;
  for(const a of unit.actions||[]){
    if(a.status!=="pending"||a.impact<=nowTick||a.impact>=tick)continue;
    if(a.commandId==="move" && a.destination)pos=a.destination;
    if(a.commandId==="jumpSlash"&&a.landing)pos=a.landing;
  }
  return pos;
};
const occupied = (cell,units,except) => units.some(u =>
  u.id!==except && u.hp>0 && eq(u.at,cell));

function isInRange(cmd,from,to,board){
  if(!from||!to)return false;
  if(cmd==="fire")return fireReaches(from,to,board);
  if(cmd==="jumpSlash")return distance(from,to)>=1 && distance(from,to)<=4;
  return adjacent8(from,to);
}

function damageMultiplier(attack,other){
  if(!attack.color||!other?.color)return 1;
  if(ADV[attack.color]===other.color)return 1.5;
  if(ADV[other.color]===attack.color)return .7;
  return 1;
}
function winsClash(a,b){
  if(!a?.color || !b?.color)return false;
  return a.color===b.color ? a.level>=b.level+2 : ADV[a.color]===b.color && a.level>=b.level;
}

// Predict confirmed moves. A foe can still change an attack target at the
// warning slot; discount distant hits rather than treating predictions as truth.
function damageToTarget(cmd,at,from,target,view){
  const {commands,board,nowTick,side,comrades,opponents}=view;
  const targetPos=projected(target,at,nowTick);
  if(!isInRange(cmd,from,targetPos,board))return 0;
  if(cmd==="jumpSlash"){
    const spaces=CARDINAL.concat([[1,1],[1,-1],[-1,1],[-1,-1]])
      .map(([dx,dy])=>({x:targetPos.x+dx,y:targetPos.y+dy}));
    const units=[...comrades,...opponents];
    const possible=spaces.some(c=>c.x>=0&&c.y>=0&&c.x<board.columns&&c.y<board.rows
      && !eq(c,from) && !occupied(c,units,side)
      && Math.max(Math.abs(c.x-from.x),Math.abs(c.y-from.y))<=3);
    if(!possible)return 0;
  }
  const status=actionAt(target,at);
  const targetCmd=commands[status?.commandId];
  if(status?.commandId==="dodge" && status.impact===at)return 0;
  const clash=ATTACKS.has(status?.commandId)&&status.impact===at&&
    (status.commandId==="fire" || status.targetSide===side) &&
    isInRange(status.commandId,targetPos,from,board);
  if(clash && winsClash(targetCmd,commands[cmd]))return 0;
  const multiplier=clash && winsClash(commands[cmd],targetCmd)?2:
    damageMultiplier(commands[cmd],targetCmd);
  const guard = status?.commandId === "guard" ? .45 : 1;
  const hit=commands[cmd].damage * multiplier * guard;
  const uncertainty=at<=nowTick+2?1:at<=nowTick+4?.9:.78;
  // Avoid dumping 80+ damage into a target that comrades are already finishing.
  const assisting=comrades.filter(c=>c.id!==side).reduce((sum,c)=>
    sum+(c.actions||[]).filter(a=>a.status==="pending"&&a.targetSide===target.id
      && ATTACKS.has(a.commandId) && Math.abs(a.impact-at)<=2)
      .reduce((n,a)=>n+(commands[a.commandId]?.damage||0)*.6,0),0);
  const useful=Math.min(hit,Math.max(0,target.hp-assisting));
  const kill=hit>=target.hp-assisting && target.hp>0 ? 16 : 0;
  return (useful + kill) * uncertainty;
}

function threatCost(command,at,from,after,view){
  const {commands,opponents,board,nowTick,side}=view;
  const end=at+command.tc-1;
  let total=0;
  for(const enemy of opponents){
    const ordered=(enemy.actions||[]).filter(a=>a.status==="pending"&&ATTACKS.has(a.commandId)
      && a.impact>=at && a.impact<=end);
    for(const a of ordered){
      const step=a.impact,enemyPos=projected(enemy,step,nowTick);
      // Movement resolves after attacks in its own impact tick.
      const ourPos=command.id==="move" && step>at ? after : from;
      if(a.commandId!=="fire" && a.targetSide && a.targetSide!==side)continue;
      if(!isInRange(a.commandId,enemyPos,ourPos,board))continue;
      const aCmd=commands[a.commandId]; if(!aCmd)continue;
      if(command.id==="dodge" && at+commands.dodge.impact-1===step)continue;
      const ourImpact=at+commands[command.id]?.impact-1;
      if(ATTACKS.has(command.id) && step===ourImpact &&
          isInRange(command.id,from,enemyPos,board) && winsClash(commands[command.id],aCmd))continue;
      let multiplier=damageMultiplier(aCmd,commands[command.id]);
      if(ATTACKS.has(command.id) && step===ourImpact &&
          winsClash(aCmd,commands[command.id]))multiplier=2;
      const guard=command.id==="guard"?.45:1;
      const dmg=aCmd.damage*multiplier*guard;
      total += dmg * (step<=nowTick+3?1:.85);
    }
  }
  const nearby=opponents.filter(o=>o.hp>0 && adjacent8(after,o.at)).length;
  // Give unsafe wind-ups a small penalty even when the player has not queued
  // their next move yet. Never pretend to know that future move.
  const exposure=command.id==="heavy"||command.id==="fire"||command.id==="jump"
    ? 1.8 : .5;
  return total + Math.max(0,nearby-1)*exposure;
}

function scoreCandidate(candidate,view,fromOverride=null,startOverride=null,staminaOverride=null){
  const {commands,opponents,comrades,board,nowTick,side}=view;
  const from=fromOverride??view.from, start=startOverride??view.nextStart;
  const available=staminaOverride??view.stamina;
  const cmd=commands[candidate.id];
  if(!cmd || cmd.sc>available+.001)return -Infinity;
  const impact=start+cmd.impact-1;
  const targets=opponents.filter(o=>o.hp>0).sort(byId);
  const chosen=targets.find(o=>o.id===candidate.target);
  const targetPos=chosen?projected(chosen,impact,nowTick):null;
  let after=from, damage=0, utility=0;
  if(candidate.id==="move"){
    const d=candidate.destination;
    if(!d || distance(from,d)!==1||d.x<0||d.y<0||d.x>=board.columns||d.y>=board.rows
      ||occupied(d,[...opponents,...comrades],side))return -Infinity;
    after=d;
    const nearest=p=>Math.min(...targets.map(t=>distance(p,t.at)));
    const gain=nearest(from)-nearest(d);
    const threats=targets.reduce((s,t)=>s+(adjacent8(d,t.at)?1:0),0);
    utility=6.5*gain + (threats===1?1.4:0);
    if(gain<=0)utility-=4;
  }else if(ATTACKS.has(candidate.id)){
    if(candidate.id==="fire"){
      damage=targets.reduce((s,t)=>s+damageToTarget("fire",impact,from,t,view),0);
    }else if(chosen){
      damage=damageToTarget(candidate.id,impact,from,chosen,view);
      if(candidate.id==="jumpSlash"&&damage>0 && targetPos){
        const units=[...opponents,...comrades];
        const options=CARDINAL.concat([[1,1],[1,-1],[-1,1],[-1,-1]])
          .map(([dx,dy])=>({x:targetPos.x+dx,y:targetPos.y+dy}))
          .filter(c=>c.x>=0&&c.y>=0&&c.x<board.columns&&c.y<board.rows
            && !eq(c,from)&&!occupied(c,units,side)
            && Math.max(Math.abs(c.x-from.x),Math.abs(c.y-from.y))<=3);
        if(options.length) {
          after=options.sort((a,b)=>distance(a,from)-distance(b,from))[0];
          utility+=3;
        }
      }
    }
  }else if(candidate.id==="guard"){
    utility=2;
  }else if(candidate.id==="dodge"){
    utility=1;
  }else if(candidate.id==="wait"){
    utility=available<=3?5:available<=6?2:-2;
  }else if(candidate.id==="jump"){
    const tgt=chosen;
    if(!tgt || !isInRange("jumpSlash",from,tgt.at,board)
      || !tgt.landingAvailable)return -Infinity;
    utility=2;
  }

  const risk=threatCost({id:candidate.id,tc:cmd.tc},start,from,after,view);
  const healthPressure=view.hp<=30?1.4:view.hp<=60?1.15:1;
  const tempo=cmd.tc*.95;
  const cost=cmd.sc*1.05 * (available<=4?1.4:1);
  const attackPayoff=damage*(candidate.id==="fire"?1:1.1);
  let score=attackPayoff+utility-risk*healthPressure-tempo-cost;
  if(candidate.id==="guard" && risk<2) score-=9;
  if(candidate.id==="dodge" && risk<2)score-=10;
  if(candidate.id==="wait" && risk>5)score-=4;
  if(candidate.id==="jump" && risk>4)score-=risk*.65;
  return score;
}

function candidateActions(view,canChoose){
  const options=[];
  const alive=view.opponents.filter(o=>o.hp>0).sort(byId);
  for(const target of alive){
    for(const id of ["quick","heavy","jump","jumpSlash"]){
      if(id==="jumpSlash"&&view.previous!=="jump")continue;
      if(canChoose(id))options.push({id,target:target.id});
    }
  }
  if(canChoose("fire"))options.push({id:"fire"});
  for(const id of ["guard","dodge","wait"])if(canChoose(id))options.push({id});
  for(const [dx,dy] of CARDINAL){
    const d={x:view.from.x+dx,y:view.from.y+dy};
    if(canChoose("move",d))options.push({id:"move",destination:d});
  }
  return options;
}

function nextPotential(first,view) {
  const cmd=view.commands[first.id];
  const available=Math.min(MAX_STAMINA,view.stamina-cmd.sc + staminaRate(first.id)*cmd.tc);
  const start=view.nextStart + cmd.tc;
  const followView={...view,nextStart:start,stamina:available,previous:first.id};
  const positions=first.id==="move"?first.destination:view.from;
  const targets=view.opponents.filter(o=>o.hp>0);
  const candidates=[];
  if(first.id==="jump"){
    for(const target of targets)if(available>=view.commands.jumpSlash.sc &&
      distance(positions,target.at)<=4&&target.landingAvailable)
      candidates.push({id:"jumpSlash",target:target.id});
  }else {
    for(const target of targets)for(const id of ["quick","heavy"])
      if(available>=view.commands[id].sc)candidates.push({id,target:target.id});
    if(available>=view.commands.fire.sc)candidates.push({id:"fire"});
    if(available>=view.commands.wait.sc)candidates.push({id:"wait"});
  }
  let best=-10;
  for(const c of candidates){
    const v=scoreCandidate(c,followView,positions,start,available);
    if(v>best)best=v;
  }
  return best;
}

function chooseOptimalEnemyAction(view,canChoose){
  const {commands,opponents}=view;
  if(!commands||!opponents.some(o=>o.hp>0))return null;
  // Against a confirmed immediate jab, a one-slot guard is better than
  // committing to a slow wind-up before the hit has resolved.
  // Limit this duel counter to 1v1; in a group, AoE/crossfire may be superior.
  const urgent=opponents.some(o=>(o.actions||[]).some(a=>a.status==="pending"
    && a.commandId==="quick" && a.impact===view.nextStart
    && (!a.targetSide || a.targetSide===view.side)
    && adjacent8(view.from,o.at)));
  if(view.comrades.length===1 && urgent && canChoose("guard"))return {id:"guard"};
  const candidates=candidateActions(view,canChoose);
  if(!candidates.length)return null;
  let winner=candidates[0],best=-Infinity;
  // Max ~25 legal first choices and ~9 second-choice evaluations each;
  // bounded per decision for small phones, 4v4 and large boards.
  for(const candidate of candidates){
    const first=scoreCandidate(candidate,view);
    if(!Number.isFinite(first))continue;
    const second=nextPotential(candidate,view);
    // Approximated second ply is discounted: the player may change commands.
    const value=first + .46*second;
    if(value>best+1e-6){best=value;winner=candidate}
  }
  return winner;
}

;Object.assign(exports,{chooseOptimalEnemyAction});
};
factories["editor/map-schema.js"]=function(exports,use){
/* FIELD EDITOR v0.1 — pure map model. No browser, canvas, game-engine dependency. */
const { exampleFieldObjects, fieldObjectDetails }=use("assets/field-objects.js");

const SCHEMA_VERSION = 1;
const MAP_FILE_MAX_BYTES = 2_000_000;
const STORAGE_KEY = "gedo-field-editor-autosave-v1";
const ALLOWED_TYPES = Object.freeze(["wall","tree","water","chest","actor"]);
const DEFAULT_SIZE = Object.freeze({wall:[160,34],tree:[54,55],water:[200,130],chest:[48,48],actor:[36,32]});
const baseObjects=[
 ["wall",225,140,330,34],["wall",225,140,34,205],
 ["wall",580,300,34,245],["wall",580,300,185,34],["wall",963,145,34,310],
 ["tree",399,530,54,55],["tree",842,163,53,56],["tree",1108,515,53,56],
 ["water",759,581,253,132],
 ["chest",455,670,48,48],["chest",516,670,48,48]
];
function newId(prefix="item"){
  const random = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2);
  return prefix+"-"+random;
}
function defaultMap(){
 return {
   schema:"gedo-field-map", version:SCHEMA_VERSION,
   name:"古き遺跡への道", width:1600, height:1000,
   spawn:{x:160,y:520},
   objects:[...baseObjects.map(([type,x,y,w,h],i)=>({id:"original-"+i,type,x,y,w,h,solid:true})), ...exampleFieldObjects()],
   paths:[{id:"road-original",width:76,points:[
     {x:95,y:655},{x:275,y:620},{x:325,y:450},
     {x:510,y:420},{x:790,y:455},{x:1180,y:390},
     {x:1365,y:370},{x:1570,y:314}
   ]}]
 };
}
const deepCopy = value=>JSON.parse(JSON.stringify(value));
const integer=(v,min,max,fallback)=>{
 const n=Number(v);
 return Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n))):fallback;
};
const text=(v,max=70)=>typeof v==="string"?v.slice(0,max).replace(/[\u0000-\u001f\u007f]/g,"").trim():"";
const obj=(x)=>x!==null&&typeof x==="object"&&!Array.isArray(x);
function validateMap(input){
 if(!obj(input))throw new Error("JSONの最上位はオブジェクトにしてください");
 if(input.schema!=="gedo-field-map"||input.version!==1)throw new Error("未対応のマップ形式です（gedo-field-map / version 1のみ）");
 if(!Array.isArray(input.objects)||!Array.isArray(input.paths))throw new Error("objectsとpathsの配列が必要です");
 if(input.objects.length>600||input.paths.length>120)throw new Error("配置数が制限を超えています（オブジェクト600、道120）");
 const width=integer(input.width,400,6000,1600),height=integer(input.height,300,6000,1000);
 const seen=new Set();
 const claim=(id,prefix)=>{
  const v=text(id,65);
  const safe=/^[\w-]{1,65}$/.test(v)&&!seen.has(v)?v:newId(prefix);
  seen.add(safe);return safe;
 };
 const objects=input.objects.map((r,i)=>{
  if(!obj(r)||!ALLOWED_TYPES.includes(r.type))throw new Error("オブジェクト"+(i+1)+"の種類が不正です");
  const x=integer(r.x,0,width-8,0),y=integer(r.y,0,height-8,0);
  const w=integer(r.w,8,width-x,48),h=integer(r.h,8,height-y,48);
  const common={id:claim(r.id,"object"),type:r.type,x,y,w,h};
  if(r.type==="actor")return {...common,solid:r.solid===true,...fieldObjectDetails(r)};
  return {...common,solid:r.solid!==false};
 });
 const paths=input.paths.map((r,i)=>{
  if(!obj(r)||!Array.isArray(r.points)||r.points.length<2||r.points.length>150)throw new Error("道"+(i+1)+"の頂点数が不正です");
  return {
   id:claim(r.id,"path"),width:integer(r.width,8,260,76),
   points:r.points.map((p)=>({
    x:integer(obj(p)?p.x:NaN,0,width,0),y:integer(obj(p)?p.y:NaN,0,height,0)
   }))
  };
 });
 const spawn=obj(input.spawn)?input.spawn:{x:160,y:520};
 return {schema:"gedo-field-map",version:1,
   name:text(input.name,70)||"無題のフィールド",
   width,height,
   spawn:{x:integer(spawn.x,16,width-16,160),y:integer(spawn.y,16,height-16,520)},
   objects,paths
 };
}
function collides(x,y,half,map){
 if(x-half<0||y-half<0||x+half>map.width||y+half>map.height)return true;
 return map.objects.some(o=>o.solid&&x+half>o.x&&x-half<o.x+o.w&&y+half>o.y&&y-half<o.y+o.h);
}
function nearestSafeSpawn(map){
 const {x,y}=map.spawn;
 if(!collides(x,y,15,map))return {x,y};
 for(let radius=20;radius<Math.max(map.width,map.height);radius+=20){
  for(let a=0;a<24;a++){
   const angle=2*Math.PI*a/24;
   const xx=Math.round(x+Math.cos(angle)*radius),yy=Math.round(y+Math.sin(angle)*radius);
   if(!collides(xx,yy,15,map))return {x:xx,y:yy};
  }
 }
 return null;
}

;Object.assign(exports,{SCHEMA_VERSION,MAP_FILE_MAX_BYTES,STORAGE_KEY,ALLOWED_TYPES,DEFAULT_SIZE,newId,defaultMap,deepCopy,validateMap,collides,nearestSafeSpawn});
};
factories["battle/content/objects/standard-pack.js"]=function(exports,use){
// Map objects may also be bundled in one file.
exports.default={
  objects: [
    {id:"wall",displayName:"壁",fieldType:"wall",solid:true,defaultSize:[160,34]},
    {id:"water",displayName:"水辺",fieldType:"water",solid:true,defaultSize:[200,130]},
    {id:"chest",displayName:"宝箱",fieldType:"chest",solid:true,defaultSize:[48,48]},
    {id:"actor",displayName:"イベントキャラ",fieldType:"actor",solid:false,defaultSize:[36,32]}
  ]
};

;Object.assign(exports,{});
};
factories["assets/field-objects.js"]=function(exports,use){
const FIELD_OBJECT_LABELS = Object.freeze({ object: "置物", npc: "モブ（NPC）", enemy: "敵" });
const FIELD_OBJECT_NAME_MAX = 40;
const FIELD_OBJECT_DIALOGUE_MAX = 600;
const FIELD_PORTRAIT_MAX_LENGTH = 64_000;

const SAMPLE_PORTRAIT = "builtin:sample-guide";
const portraitPattern = /^data:image\/(?:png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/;
const guideSprite = new URL("./mage-8dir.png", new URL("../../assets/field-objects.js",document.baseURI).href).href;

function validPortrait(value) {
  if (value === SAMPLE_PORTRAIT) return value;
  if (typeof value !== "string" || value.length > FIELD_PORTRAIT_MAX_LENGTH) return "";
  const match = portraitPattern.exec(value);
  return match && match[0] === value && match[1].length % 4 === 0 ? value : "";
}

function showFieldPortrait(frame, image, portrait) {
  const value = validPortrait(portrait);
  frame.hidden = !value;
  frame.classList.toggle("is-sample", value === SAMPLE_PORTRAIT);
  if (!value) {
    image.removeAttribute("src");
    return;
  }
  const source = value === SAMPLE_PORTRAIT ? guideSprite : value;
  if (image.getAttribute("src") !== source) image.setAttribute("src", source);
}

const colors = { object: "#e6bf74", npc: "#87e0d1", enemy: "#f4a0ac" };
const talkReach = 52;

function fieldObjectDetails(value) {
  const role = Object.hasOwn(FIELD_OBJECT_LABELS, value.role) ? value.role : "npc";
  const name = typeof value.name === "string"
    ? value.name.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, FIELD_OBJECT_NAME_MAX)
    : "";
  const dialogue = typeof value.dialogue === "string"
    ? value.dialogue.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").slice(0, FIELD_OBJECT_DIALOGUE_MAX)
    : "";
  const portrait = validPortrait(value.portrait);
  return { role, name: name || FIELD_OBJECT_LABELS[role], dialogue, ...(portrait && { portrait }) };
}

function exampleFieldObjects() {
  return [
    { id: "sample-guide", type: "actor", x: 208, y: 504, w: 36, h: 32, solid: false,
      role: "npc", name: "道案内（サンプル）", portrait: SAMPLE_PORTRAIT, dialogue: "この先に、古い遺跡があります。\n道をたどれば、入口が見えてきます。" },
    { id: "sample-sentry", type: "actor", x: 322, y: 419, w: 36, h: 32, solid: false,
      role: "enemy", name: "見張り（サンプル）", dialogue: "……ここを通るつもりか？" }
  ];
}

function dialoguePages(text) {
  return text.split("\n").map(line => line.trim()).filter(Boolean);
}

function distanceToObject({ x, y }, object) {
  const dx = Math.max(object.x - x, 0, x - object.x - object.w);
  const dy = Math.max(object.y - y, 0, y - object.y - object.h);
  return Math.hypot(dx, dy);
}

function drawFieldObject(ctx, object) {
  const { x, y, w, h, role, name } = object;
  const size = Math.min(36, Math.max(8, Math.min(w, h)));
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.fillStyle = "#142036";
  ctx.strokeStyle = colors[role];
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (role === "object") {
    ctx.moveTo(0, -size * .45);
    ctx.lineTo(size * .43, 0);
    ctx.lineTo(0, size * .45);
    ctx.lineTo(-size * .43, 0);
    ctx.closePath();
  } else {
    ctx.arc(0, 0, size * .43, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = colors[role];
  ctx.font = `bold ${Math.max(9, size * .44)}px system-ui`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText({ object: "◇", npc: "話", enemy: "敵" }[role], 0, 0);
  ctx.font = "bold 12px system-ui";
  ctx.textBaseline = "bottom";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#0d1324";
  ctx.strokeText(name, 0, -size / 2 - 3, 160);
  ctx.fillText(name, 0, -size / 2 - 3, 160);
  ctx.restore();
}

function withFieldObjects(BaseRenderer, objects, dialogue) {
  return class extends BaseRenderer {
    render(player, world, elapsed) {
      super.render(player, world, elapsed);
      dialogue.update();
    }

    drawGround(world) {
      super.drawGround(world);
      for (const object of objects) drawFieldObject(this.ctx, object);
    }
  };
}

class FieldDialogue {
  constructor(objects, getPlayer, ui) {
    this.entries = objects.map(object => ({ object, pages: dialoguePages(object.dialogue) }))
      .filter(entry => entry.pages.length || (entry.object.role === "enemy" && ui.encounter));
    this.getPlayer = getPlayer;
    this.ui = ui;
    this.active = null;
    this.hinted = null;
    this.page = 0;
    ui.advance.addEventListener("click", () => this.confirm());
    ui.close.addEventListener("click", () => this.close());
    ui.portraitImage.addEventListener("error", () => { ui.portraitFrame.hidden = true; });
  }

  nearest() {
    const player = this.getPlayer();
    let candidate = null;
    let range = talkReach;
    for (const entry of this.entries) {
      const distance = distanceToObject(player, entry.object);
      if (distance <= range && (!candidate || distance < range)) {
        candidate = entry;
        range = distance;
      }
    }
    return candidate;
  }

  update() {
    if (this.ui.blocked()) {
      this.close();
      this.showHint(null);
      return;
    }
    if (this.active && distanceToObject(this.getPlayer(), this.active.object) > talkReach) this.close();
    this.showHint(this.active ? null : this.nearest());
  }

  showHint(entry) {
    if (entry === this.hinted) return;
    this.hinted = entry;
    this.ui.hint.hidden = !entry;
    this.ui.hint.textContent = entry ? `A / PC：X で話す · ${entry.object.name}` : "";
  }

  confirm() {
    if (this.ui.blocked()) return false;
    if (this.active) {
      this.page++;
      if (this.page >= Math.max(1, this.active.pages.length)) {
        const { object } = this.active;
        this.close();
        if (object.role === "enemy") this.ui.encounter?.(object);
        return true;
      }
    } else {
      this.active = this.nearest();
      if (!this.active) return false;
      this.page = 0;
    }
    this.showHint(null);
    const { object, pages } = this.active;
    this.ui.name.textContent = object.name;
    if (this.page === 0) showFieldPortrait(this.ui.portraitFrame, this.ui.portraitImage, object.portrait);
    this.ui.text.textContent = pages[this.page] ?? "見張りが立ちはだかった。";
    this.ui.text.scrollTop = 0;
    this.ui.advance.textContent = this.page + 1 < pages.length ? "次へ"
      : object.role === "enemy" && this.ui.encounter ? "戦闘へ" : "会話を終了";
    this.ui.panel.hidden = false;
    return true;
  }

  close() {
    if (!this.active) return false;
    this.active = null;
    this.ui.panel.hidden = true;
    showFieldPortrait(this.ui.portraitFrame, this.ui.portraitImage, null);
    return true;
  }
}

;Object.assign(exports,{FIELD_OBJECT_LABELS,FIELD_OBJECT_NAME_MAX,FIELD_OBJECT_DIALOGUE_MAX,FIELD_PORTRAIT_MAX_LENGTH,showFieldPortrait,fieldObjectDetails,exampleFieldObjects,drawFieldObject,withFieldObjects,FieldDialogue});
};
use("next/battle/entry.js");
})();
