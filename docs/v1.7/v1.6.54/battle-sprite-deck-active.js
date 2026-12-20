// Presentation-only lazy atlas reader; normal layered graphics remain the fallback.
const directions = ['S','SE','E','NE','N','NW','W','SW'];
const actionAliases = Object.freeze({
 move:['move','walk'], walk:['walk','move'], rush:['rush','jumpSlash','dash'],
 charge:['charge','idle'], down:['down','ko','knockdown'], hit:['hit','hurt'], climb:['climb'],
 fireTrained:['fireTrained','fire'], fireBoss:['fireBoss','fire'],
 analyzerBlood:['analyzerBlood','analyzer'], heavyFinal:['heavyFinal','heavy'],
});
const knownDirection = v=>directions.includes(v);
const bound = (n,min,max,fallback)=>typeof n==='number'&&Number.isFinite(n)?Math.max(min,Math.min(max,n)):fallback;
export function directionFromVector(vector,fallback='S'){
 const {x,y}=vector||{};
 return Number.isFinite(x)&&Number.isFinite(y)&&(x||y)
   ?directions[(Math.round(Math.atan2(x,y)*4/Math.PI)+8)%8]
   :(knownDirection(fallback)?fallback:'S');
}
export function spriteActor(manifest,name){
 const actors=manifest?.actors;
 if(!actors||typeof name!=='string')return null;
 const entry=recastFrom(name);
 if(entry?.actor)return entry;
 if(entry?.alias)name=entry.alias;
 const canonical=name.normalize('NFKC'), mapped=manifest.aliases?.[name]||manifest.aliases?.[canonical];
 for(const key of [mapped,name,canonical]){
  if(key&&Object.hasOwn(actors,key))return {key,actor:actors[key]};
 }
 return null;
}
export function spriteAction(actor,action,dir){
 if(typeof action!=='string')return null;
 for(const key of (actionAliases[action]||[action])){
  const value=actor?.actions?.[key];
  const explicit=value?.framesByFacing?.[dir];
  if(Array.isArray(explicit)&&explicit.length)return {key,frames:explicit,hold:value.hold===true};
  if(value?.facing===dir&&Array.isArray(value.frames)&&value.frames.length)return {key,frames:value.frames,hold:value.hold===true};
 }
 return null;
}
// Explicit reviewed battle artwork, isolated from roster/save/skill state.
const recastRecords=Object.freeze({"追手・近接型":["recast-pursuer-close.webp",101,1],"災厄部隊・近接型":"追手・近接型","近接型":"追手・近接型","追手・射撃型":["recast-pursuer-ranged.webp",102,1],"災厄部隊・射撃型":"追手・射撃型","射撃型":"追手・射撃型","追手・重装型":["recast-pursuer-heavy.webp",102,1],"災厄部隊・重装型":"追手・重装型","重装型":"追手・重装型","狭間の敵":["recast-rift-enemy.webp",101,1],"巨大魔法機械":["recast-giant-arcane-machine.webp",106,1.65],"武人":["recast-martial-officer.webp",101,1],"幹部1":["recast-executive-01.webp",100,1],"幹部2":["recast-executive-02.webp",102,1],"幹部3":["recast-executive-03.webp",101,1],"幹部4":["recast-executive-04.webp",102,1],"幹部5":["recast-executive-05.webp",102,1],"ピエロ":["recast-pierrot.webp",102,1],"パッツェ":["recast-patze-redraw-battle.webp",90,1],"アンジェ":["recast-ange-redraw-battle.webp",94,1],"練習ダミー":["recast-practice-dummy-redraw-battle.webp",83,1],"テストダミー":["recast-test-dummy-redraw-battle.webp",96,1],"拷問者":["recast-torturer-redraw-battle.webp",104,1],"ローブの人影":["recast-robed-figure-redraw-battle.webp",99,1],"ウェイン":["recast-wayne-redraw-battle.webp",104,1],"パイロ・ウェイン":"ウェイン","四谷":["recast-mari-redraw-battle.webp",104,1],"四谷真理":"四谷","タトール":["recast-tatol-redraw-battle.webp",104,1],"バルバラッド":["recast-balbalad-redraw-battle.webp",104,1],"ジオ":["recast-redraw-geo-1220.webp",105,1],"ニナ(大人)":["recast-redraw-nina-1220.webp",96,1],"ヒルダ":["recast-redraw-hilda-1220.webp",105,1],"ヴィクトール":["recast-redraw-victor-1220.webp",104,1],"テイマー":["recast-redraw-tamer-1220.webp",94,1],"諮問官":["recast-redraw-advisor-1220.webp",103,1],"議長席":["recast-redraw-chair-1220.webp",106,1],"メイ":["recast-redraw-mei-1220.webp",63,1],"コロ":["recast-redraw-koro-1220.webp",63,1],"クロイツ":["recast-series-45.webp",101,1],"シス":["recast-series-46.webp",98,1],"ジェド":["recast-series-47.webp",86,1],"モスキ":["recast-series-48.webp",105,1],"ヨシト":["recast-series-49-round.webp",105,1],"エマ":["recast-series-50-round.webp",92,1],"リタ":["recast-series-51-round.webp",100,1],"モブル":["recast-series-52-round.webp",91,1],"ガンマ":["recast-series-53-round.webp",101,1],"キスケ":["recast-series-54.webp",103,1],"ニナ":["recast-nina-young-1220.webp",80,1],"ウカイ":["recast-roster-ukai.webp",102,1],"ドッペル":["recast-roster-doppel.webp",107,1],"ゼンダ":["recast-roster-zenda.webp",104,1],"チルト":["recast-chilt-redraw-battle.webp",106,1],"キラ":["recast-kira-redraw-battle.webp",112,1],"社会的責任担当":"タチバナ"});
const recastBuilt=new Map();
function recastFrom(name){
 const key=name.normalize('NFKC');
 let row=Object.hasOwn(recastRecords,name)?recastRecords[name]:Object.hasOwn(recastRecords,key)?recastRecords[key]:null;
 if(typeof row==='string'){
  const destination=row;
  row=Object.hasOwn(recastRecords,destination)?recastRecords[destination]:null;
  if(!row)return {alias:destination};
  name=destination;
 }
 if(!Array.isArray(row))return null;
 if(!recastBuilt.has(name)){
  const [file,targetHeight,displayScale]=row;
  const facing=Object.fromEntries(directions.map((dir,i)=>[dir,{file,x:i%4*128,y:Math.floor(i/4)*144,w:128,h:144,pivotX:64,pivotY:118}]));
  recastBuilt.set(name,{key:name,actor:{facing,targetHeight,displayScale,recast:true}});
 }
 return recastBuilt.get(name);
}
const manifestURL = new URL('../v1.6.52/sprite-art/manifest.json',import.meta.url);
const frontFrames=Object.freeze({"メイジ":{"file":"redraw-front-v1.webp","x":0,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112},"レイン":{"file":"redraw-front-v1.webp","x":128,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112},"ロザ":{"file":"redraw-front-v1.webp","x":256,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112},"タチバナ":{"file":"redraw-front-v1.webp","x":384,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112},"ジェシカ":{"file":"redraw-front-v1.webp","x":512,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112},"CAGE":{"file":"redraw-front-v1.webp","x":640,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112},"空絶のカクリ":{"file":"redraw-front-v1.webp","x":768,"y":0,"w":128,"h":128,"pivotX":64,"pivotY":112}});
const isFront=f=>f?.file==='redraw-front-v1.webp';
const deformedPath=new URL('./sprite-art/',import.meta.url);
const mageFieldFront='mage-field-idle-walk.webp';
const rainFacingFile='rain-field-body.webp';
const rainFacingURL=new URL('./rain-field-body.webp',import.meta.url);
const standManifest={"schemaVersion":1,"aliases":{"ＣＡＧＥ":"CAGE","M-AGE":"メイジ","Ｍ－ＡＧＥ":"メイジ","MAGE":"メイジ","那由他":"那由多","カクリ":"空絶のカクリ"},"actors":{"メイジ":{"facing":{"S":{"file":"mage-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"mage-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"mage-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"mage-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"mage-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"mage-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"mage-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"mage-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"ロザ":{"facing":{"S":{"file":"roza-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"roza-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"roza-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118,"scale":1.0303},"NE":{"file":"roza-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118,"scale":1.02},"N":{"file":"roza-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118,"scale":1.0303},"NW":{"file":"roza-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118,"scale":1.02},"W":{"file":"roza-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118,"scale":1.0303},"SW":{"file":"roza-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"レイン":{"facing":{"S":{"file":"rain-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"rain-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"rain-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"rain-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"rain-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"rain-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"rain-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"rain-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"那由多":{"facing":{"S":{"file":"nayuta-one-tail-stand.webp","x":0,"y":0,"w":96,"h":112,"pivotX":48,"pivotY":94},"SE":{"file":"nayuta-one-tail-stand.webp","x":96,"y":0,"w":96,"h":112,"pivotX":48,"pivotY":94},"E":{"file":"nayuta-one-tail-stand.webp","x":192,"y":0,"w":96,"h":112,"pivotX":48,"pivotY":94},"NE":{"file":"nayuta-one-tail-stand.webp","x":288,"y":0,"w":96,"h":112,"pivotX":48,"pivotY":94},"N":{"file":"nayuta-one-tail-stand.webp","x":0,"y":112,"w":96,"h":112,"pivotX":48,"pivotY":94},"NW":{"file":"nayuta-one-tail-stand.webp","x":96,"y":112,"w":96,"h":112,"pivotX":48,"pivotY":94},"W":{"file":"nayuta-one-tail-stand.webp","x":192,"y":112,"w":96,"h":112,"pivotX":48,"pivotY":94},"SW":{"file":"nayuta-one-tail-stand.webp","x":288,"y":112,"w":96,"h":112,"pivotX":48,"pivotY":94}}},"タチバナ":{"facing":{"S":{"file":"tachibana-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"tachibana-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"tachibana-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"tachibana-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"tachibana-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"tachibana-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"tachibana-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"tachibana-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"ジェシカ":{"facing":{"S":{"file":"jessica-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"jessica-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"jessica-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"jessica-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"jessica-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"jessica-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"jessica-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"jessica-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"ネームレス":{"facing":{"S":{"file":"nameless-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"nameless-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"nameless-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"nameless-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"nameless-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"nameless-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"nameless-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"nameless-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"ナナシ":{"facing":{"S":{"file":"nanashi-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"nanashi-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"nanashi-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"nanashi-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"nanashi-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"nanashi-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"nanashi-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"nanashi-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"CAGE":{"facing":{"S":{"file":"cage-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"cage-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"cage-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"cage-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"cage-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"cage-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"cage-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"cage-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"空絶のカクリ":{"facing":{"S":{"file":"kakuri-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"kakuri-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"kakuri-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"kakuri-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"kakuri-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"kakuri-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"kakuri-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"kakuri-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"アルゲノン":{"facing":{"S":{"file":"algernon-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"algernon-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"algernon-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"algernon-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"algernon-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"algernon-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"algernon-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"algernon-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}},"ヘルオル":{"facing":{"S":{"file":"hellor-redrawn-stand.webp","x":0,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"SE":{"file":"hellor-redrawn-stand.webp","x":128,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"E":{"file":"hellor-redrawn-stand.webp","x":256,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"NE":{"file":"hellor-redrawn-stand.webp","x":384,"y":0,"w":128,"h":144,"pivotX":64,"pivotY":118},"N":{"file":"hellor-redrawn-stand.webp","x":0,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"NW":{"file":"hellor-redrawn-stand.webp","x":128,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"W":{"file":"hellor-redrawn-stand.webp","x":256,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118},"SW":{"file":"hellor-redrawn-stand.webp","x":384,"y":144,"w":128,"h":144,"pivotX":64,"pivotY":118}}}}};
const activeIndex={"schema":1,"actors":{"タチバナ":{"file":"active-chibi-tachibana.webp"},"ジェシカ":{"file":"active-chibi-jessica.webp"},"CAGE":{"file":"active-chibi-cage.webp"},"空絶のカクリ":{"file":"active-chibi-kakuri.webp"},"メイジ":{"file":"active-chibi-mage.webp","readyRow":1,"poses":{"E":{"quick":{"row":2,"column":0},"heavy":{"row":2,"column":1},"guard":{"row":2,"column":2},"dash":{"row":2,"column":3},"move":{"row":2,"column":3},"rush":{"row":2,"column":3},"dodge":{"row":2,"column":3}},"W":{"quick":{"row":2,"column":4},"heavy":{"row":2,"column":5},"guard":{"row":2,"column":6},"dash":{"row":2,"column":7},"move":{"row":2,"column":7},"rush":{"row":2,"column":7},"dodge":{"row":2,"column":7}}}},"ロザ":{"file":"active-chibi-roza.webp","readyRow":1,"poses":{"E":{"quick":{"row":2,"column":0},"heavy":{"row":2,"column":1},"guard":{"row":2,"column":2},"dash":{"row":2,"column":3},"move":{"row":2,"column":3},"rush":{"row":2,"column":3},"dodge":{"row":2,"column":3}},"W":{"quick":{"row":2,"column":4},"heavy":{"row":2,"column":5},"guard":{"row":2,"column":6},"dash":{"row":2,"column":7},"move":{"row":2,"column":7},"rush":{"row":2,"column":7},"dodge":{"row":2,"column":7}}}}}};
const attackBodyTimes={quick:270,heavy:360,fire:465,guard:365,dodge:255,jump:380,jumpSlash:420,rush:420,move:400,walk:400,analyzer:400,charge:380,magnet:365,hit:285};
const activeID=f=>f?.file==='rain-field-body.webp'||f?.file==='rain-active-shot.webp'||f?.file?.startsWith('active-chibi-');
const validFacingRecord=r=>r&&/^active-chibi-[a-z0-9-]+[.]webp$/.test(r.file||'');
function atlasFrame(file,col,row,w=128,h=128,pivotY=112){
 return {file,x:col*w,y:row*h,w,h,pivotX:64,pivotY};
}
function poseFor(manifest,name,dir,action,elapsed,reduce){
 const column=Math.max(0,directions.indexOf(dir));
 const walking=['move','walk'].includes(action);
 if(name==='レイン'){
  if(dir==='SW'&&['quick','heavy','fire'].includes(action)&&elapsed<220){
   return atlasFrame('rain-active-shot.webp',reduce||elapsed<58?1:elapsed<130?2:3,0);
  }
  return atlasFrame(rainFacingFile,column,walking&&!reduce?1+Math.min(3,Math.floor(elapsed/100)%4):0,128,144,118);
 }
 const row=manifest?.actors?.[name];
 if(!validFacingRecord(row))return null;
 const accent=row.poses?.[dir]?.[action];
 if(!reduce&&accent&&Number.isInteger(accent.column)&&Number.isInteger(accent.row)&&accent.row>=0&&accent.column>=0&&elapsed>=30&&elapsed<Math.min(195,attackBodyTimes[action]??390)){
  return atlasFrame(row.file,accent.column,accent.row);
 }
 if(row.readyRow===1)return atlasFrame(row.file,column,column!==0&&walking&&!reduce&&Math.floor(elapsed/100)%2===1?0:1);
 return atlasFrame(row.file,column,0);
}
// Keep the already approved side poses. Use the field Mage's neutral
// south-facing pose and the fuller active bodies for Roza and Rain at rest.
const adjustedStandNames=new Set(['メイジ','ロザ','レイン']);
function adjustedStand(name,dir){
 if(name==='メイジ'&&dir==='S')return atlasFrame(mageFieldFront,0,0);
 return adjustedStandNames.has(name)?poseFor(activeIndex,name,dir,'stand',0,true):null;
}
const ensembleBodyWidth=Object.freeze({"ウェイン":[1.42,1.45,1.55,1.48,1.38,1.48,1.55,1.42],"四谷":[1.25,1.27,1.35,1.33,1.25,1.34,1.36,1.28],"タトール":[1.17,1.25,1.47,1.3,1.17,1.27,1.47,1.25],"バルバラッド":[1.26,1.3,1.44,1.34,1.28,1.34,1.42,1.28],"クロイツ":[1.43,1.43,1.55,1.47,1.42,1.46,1.55,1.42],"シス":[1.41,1.36,1.42,1.36,1.4,1.42,1.44,1.36],"ジェド":[1.3,1.33,1.42,1.3,1.3,1.34,1.43,1.24],"モスキ":[1.38,1.38,1.54,1.48,1.41,1.46,1.54,1.39],"キスケ":[1.43,1.44,1.55,1.47,1.44,1.46,1.55,1.42],"ヨシト":[1.2,1.21,1.3,1.24,1.2,1.24,1.3,1.21],"リタ":[1.24,1.25,1.3,1.29,1.24,1.29,1.3,1.25],"エマ":[1.18,1.18,1.13,1.17,1.19,1.16,1.13,1.18],"ガンマ":[1.19,1.24,1.31,1.25,1.19,1.25,1.32,1.24],"モブル":[1.16,1.18,1.2,1.18,1.16,1.19,1.2,1.17]});
function bodyWidthFactor(name,view,frame,logical){
 const match=ensembleBodyWidth[name];
 if(match)return match[Math.max(0,directions.indexOf(view))];
 if(name==='メイジ'&&frame.file===mageFieldFront)return 1.34;
 if(name==='メイジ'&&isFront(frame))return 1.16;
 if(name==='ロザ'&&view==='S'&&frame.file==='active-chibi-roza.webp')return .95;
 if(name==='ロザ'&&isFront(frame))return 1.16;
 if(name==='那由多'&&view==='S'&&logical!=='victory')return 1.16;
 if(name==='レイン'){
  if(logical==='victory'||frame.file==='rain-active-shot.webp')return 1.29;
  return {S:1.32,SE:1.35,E:1.46,NE:1.39,N:1.29,NW:1.36,W:1.44,SW:1.34}[view]??1.32;
 }
 return 1;
}
const modernVictory=Object.freeze({'メイジ':'mage','ロザ':'roza','レイン':'rain'});
export function battlePresentationClip(name,actor,action,dir){
 const key=modernVictory[name];
 if(action==='victory'&&key){
  const timings=[100,120,180,360];
  return {key:'victory',hold:true,frames:timings.map((ms,i)=>({...atlasFrame('active-chibi-victory-'+key+'.webp',i,0),ms}))};
 }
 return spriteAction(actor,action,dir);
}
const C=160, PX=80, PY=144;
// Foot-contact offsets measured on standing atlas frames. Effect/action art
// retains its authored offsets, including deliberate airborne movement.
const standingFootX={"mage-redrawn-stand.webp":{"0":-3.5,"128":0.0,"256":3.0,"384":1.5,"144000":6.0,"144128":1.0,"144256":-2.0,"144384":2.5},"roza-redrawn-stand.webp":{"0":-2.5,"128":1.5,"256":2.5,"384":-0.5,"144000":3.0,"144128":1.5,"144256":-1.0,"144384":-0.5},"rain-redrawn-stand.webp":{"0":3.5,"128":0.5,"256":2.5,"384":-1.0,"144000":2.5,"144128":-0.5,"144256":-2.0,"144384":1.0},"nayuta-one-tail-stand.webp":{"0":0.0,"96":6.5,"192":15.5,"288":8.0,"112000":-1.0,"112096":-8.0,"112192":-15.0,"112288":-6.5},"tachibana-redrawn-stand.webp":{"0":4.0,"128":-0.5,"256":2.0,"384":0.0,"144000":4.0,"144128":1.0,"144256":-1.0,"144384":2.5},"jessica-redrawn-stand.webp":{"0":4.0,"128":3.5,"256":2.0,"384":-0.5,"144000":4.5,"144128":1.0,"144256":0.0,"144384":-1.5},"nameless-redrawn-stand.webp":{"0":2.0,"128":2.5,"256":5.0,"384":3.0,"144000":-1.0,"144128":-1.5,"144256":-3.0,"144384":-1.5},"nanashi-redrawn-stand.webp":{"0":2.0,"128":4.5,"256":5.5,"384":2.5,"144000":1.0,"144128":-2.0,"144256":-4.5,"144384":-3.5},"cage-redrawn-stand.webp":{"0":1.0,"128":2.5,"256":1.5,"384":4.0,"144000":1.0,"144128":-3.0,"144256":-0.5,"144384":-1.5},"kakuri-redrawn-stand.webp":{"0":4.0,"128":5.0,"256":5.5,"384":0.5,"144000":-3.0,"144128":-1.5,"144256":-7.0,"144384":1.0},"algernon-redrawn-stand.webp":{"0":0.5,"128":3.5,"256":5.5,"384":0.0,"144000":2.5,"144128":-2.5,"144256":-4.5,"144384":0.5},"hellor-redrawn-stand.webp":{"0":7.0,"128":-0.5,"256":3.5,"384":-1.0,"144000":6.0,"144128":2.0,"144256":-3.0,"144384":1.0},"redraw-front-v1.webp":{"0":-4.5,"128":0.0,"256":1.5,"384":0.5,"512":0.5,"640":0.5,"768":-2.5},"mage-field-idle-walk.webp":{"0":0.0},"rain-field-body.webp":{"0":1.0,"128":4.5,"256":4.5,"384":3.0,"512":1.5,"640":-1.5,"768":-5.0,"896":-1.5},"active-chibi-roza.webp":{"128000":0.0,"128128":0.5,"128256":0.5,"128384":0.5,"128512":0.5,"128640":0.5,"128768":0.5,"128896":0.5},"active-chibi-mage.webp":{"128000":0.0,"128128":0.5,"128256":0.5,"128384":0.0,"128512":0.5,"128640":0.5,"128768":0.5,"128896":0.5},"recast-pursuer-close.webp":{"0":-0.5,"128":-0.5,"256":-0.5,"384":0.0,"144000":0.0,"144128":0.0,"144256":0.5,"144384":0.0},"recast-pursuer-ranged.webp":{"0":-0.5,"128":-0.5,"256":-0.5,"384":0.5,"144000":0.5,"144128":-0.5,"144256":-0.5,"144384":0.0},"recast-pursuer-heavy.webp":{"0":0.0,"128":0.0,"256":-0.5,"384":0.0,"144000":-0.5,"144128":0.5,"144256":-0.5,"144384":-0.5},"recast-rift-enemy.webp":{"0":0.0,"128":-0.5,"256":0.0,"384":0.5,"144000":0.0,"144128":0.5,"144256":-0.5,"144384":-0.5},"recast-giant-arcane-machine.webp":{"0":-0.5,"128":-0.5,"256":0.0,"384":0.0,"144000":-0.5,"144128":0.0,"144256":0.5,"144384":0.0},"recast-martial-officer.webp":{"0":-0.5,"128":0.0,"256":0.0,"384":0.0,"144000":0.0,"144128":0.5,"144256":0.0,"144384":0.0},"recast-executive-01.webp":{"0":0.0,"128":0.0,"256":0.0,"384":0.0,"144000":0.0,"144128":0.0,"144256":0.0,"144384":0.0},"recast-executive-02.webp":{"0":0.5,"128":0.0,"256":-0.5,"384":0.0,"144000":-0.5,"144128":0.0,"144256":-0.5,"144384":0.5},"recast-executive-03.webp":{"0":-0.5,"128":1.0,"256":1.5,"384":-0.5,"144000":0.5,"144128":0.0,"144256":-2.5,"144384":-0.5},"recast-executive-04.webp":{"0":0.5,"128":1.0,"256":1.0,"384":0.5,"144000":-0.5,"144128":-1.0,"144256":-0.5,"144384":-0.5},"recast-executive-05.webp":{"0":0.0,"128":0.5,"256":1.0,"384":0.0,"144000":0.0,"144128":0.0,"144256":0.0,"144384":0.0},"recast-pierrot.webp":{"0":0.5,"128":-0.5,"256":-0.5,"384":0.5,"144000":0.0,"144128":0.5,"144256":0.0,"144384":-0.5},"recast-patze-redraw-battle.webp":{"0":0.5,"128":0.0,"256":0.5,"384":0.0,"144000":0.5,"144128":0.0,"144256":0.0,"144384":-0.5},"recast-ange-redraw-battle.webp":{"0":-0.5,"128":0.0,"256":0.0,"384":0.5,"144000":-0.5,"144128":0.0,"144256":0.5,"144384":0.0},"recast-practice-dummy-redraw-battle.webp":{"0":0.0,"128":0.0,"256":0.5,"384":-0.5,"144000":0.0,"144128":0.0,"144256":0.5,"144384":0.0},"recast-test-dummy-redraw-battle.webp":{"0":0.0,"128":0.0,"256":0.5,"384":0.0,"144000":0.5,"144128":0.5,"144256":0.0,"144384":0.0},"recast-torturer-redraw-battle.webp":{"0":0.5,"128":0.0,"256":0.0,"384":0.5,"144000":0.0,"144128":0.5,"144256":-0.5,"144384":0.0},"recast-robed-figure-redraw-battle.webp":{"0":0.0,"128":-0.5,"256":-1.0,"384":-3.5,"144000":-0.5,"144128":3.0,"144256":3.0,"144384":0.5},"recast-wayne-redraw-battle.webp":{"0":-0.5,"128":-0.5,"256":0.0,"384":0.0,"144000":0.5,"144128":0.5,"144256":0.5,"144384":0.0},"recast-mari-redraw-battle.webp":{"0":-0.5,"128":-0.5,"256":0.0,"384":0.0,"144000":0.5,"144128":-0.5,"144256":0.5,"144384":-0.5},"recast-tatol-redraw-battle.webp":{"0":0.5,"128":0.0,"256":0.0,"384":0.5,"144000":0.5,"144128":0.5,"144256":0.5,"144384":-0.5},"recast-balbalad-redraw-battle.webp":{"0":0.0,"128":-0.5,"256":-0.5,"384":0.0,"144000":0.0,"144128":0.0,"144256":0.5,"144384":0.0},"recast-redraw-geo-1220.webp":{"0":0.0,"128":1.5,"256":4.0,"384":3.5,"144000":0.5,"144128":-2.5,"144256":-4.0,"144384":-1.5},"recast-redraw-nina-1220.webp":{"0":0.5,"128":4.0,"256":4.5,"384":4.0,"144000":-1.0,"144128":-3.0,"144256":-5.5,"144384":-5.0},"recast-redraw-hilda-1220.webp":{"0":4,"128":12,"256":9,"384":-2.5,"144000":-1,"144128":0,"144256":-5.5,"144384":-1.5},"recast-redraw-victor-1220.webp":{"0":0.0,"128":2.5,"256":0.0,"384":3.5,"144000":0.0,"144128":-1.5,"144256":-2.0,"144384":-2.5},"recast-redraw-tamer-1220.webp":{"0":0.0,"128":1.5,"256":0.0,"384":2.0,"144000":0.0,"144128":-2.5,"144256":-3.5,"144384":-3.0},"recast-redraw-advisor-1220.webp":{"0":0.5,"128":2.0,"256":5.0,"384":2.5,"144000":-0.5,"144128":-4.0,"144256":-5.0,"144384":-0.5},"recast-redraw-chair-1220.webp":{"0":-0.5,"128":3.5,"256":6.5,"384":2.5,"144000":0.0,"144128":-4.5,"144256":-4.0,"144384":-3.0},"recast-redraw-mei-1220.webp":{"0":0.0,"128":-3.5,"256":-5.0,"384":-4.0,"144000":-1.0,"144128":4.0,"144256":4.5,"144384":3.5},"recast-redraw-koro-1220.webp":{"0":-0.5,"128":-2.0,"256":-3.5,"384":-3.0,"144000":-0.5,"144128":2.5,"144256":2.0,"144384":0.5},"recast-series-45.webp":{"0":0.0,"128":0.0,"256":0.0,"384":-0.5,"144000":0.0,"144128":0.0,"144256":-0.5,"144384":-0.5},"recast-series-46.webp":{"0":0.5,"128":-0.5,"256":0.0,"384":-0.5,"144000":-0.5,"144128":0.0,"144256":0.0,"144384":0.0},"recast-series-47.webp":{"0":0.5,"128":0.5,"256":-0.5,"384":-0.5,"144000":-0.5,"144128":-0.5,"144256":0.0,"144384":0.0},"recast-series-48.webp":{"0":0.0,"128":0.0,"256":-0.5,"384":-0.5,"144000":0.5,"144128":0.0,"144256":0.0,"144384":0.5},"recast-series-49-round.webp":{"0":0.0,"128":-0.5,"256":-0.5,"384":0.0,"144000":0.0,"144128":-0.5,"144256":0.0,"144384":0.0},"recast-series-50-round.webp":{"0":-0.5,"128":0.5,"256":0.0,"384":0.0,"144000":0.0,"144128":-0.5,"144256":0.0,"144384":0.5},"recast-series-51-round.webp":{"0":0.0,"128":0.0,"256":-0.5,"384":0.5,"144000":-0.5,"144128":-0.5,"144256":0.5,"144384":0.0},"recast-series-52-round.webp":{"0":0.5,"128":0.5,"256":0.0,"384":-0.5,"144000":0.0,"144128":0.0,"144256":0.5,"144384":0.5},"recast-series-53-round.webp":{"0":0.0,"128":0.5,"256":0.5,"384":0.5,"144000":0.0,"144128":0.0,"144256":0.0,"144384":0.0},"recast-series-54.webp":{"0":0.0,"128":0.0,"256":-0.5,"384":-0.5,"144000":-0.5,"144128":0.5,"144256":0.5,"144384":-0.5},"recast-nina-young-1220.webp":{"0":0.0,"128":1.5,"256":3.5,"384":2.5,"144000":-0.5,"144128":-2.0,"144256":-4.0,"144384":-2.0},"recast-roster-ukai.webp":{"0":-0.5,"128":0.5,"256":0.0,"384":0.5,"144000":0.0,"144128":0.5,"144256":0.0,"144384":-0.5},"recast-roster-doppel.webp":{"0":0.0,"128":-0.5,"256":0.5,"384":0.0,"144000":-0.5,"144128":-0.5,"144256":0.0,"144384":0.0},"recast-roster-zenda.webp":{"0":0.5,"128":0.0,"256":0.5,"384":-0.5,"144000":0.5,"144128":0.5,"144256":0.0,"144384":0.0},"recast-chilt-redraw-battle.webp":{"0":-0.5,"128":-0.5,"256":0.0,"384":-0.5,"144000":-0.5,"144128":-0.5,"144256":-0.5,"144384":0.0},"recast-kira-redraw-battle.webp":{"0":-0.5,"128":0.5,"256":0.0,"384":0.0,"144000":0.5,"144128":0.0,"144256":0.0,"144384":-0.5}};
// Only fighters that actually have a stand atlas wait for it. Legacy-only fighters never wait.
const authoredNames=new Set(['メイジ','ロザ','レイン','那由多','タチバナ','ジェシカ','ネームレス','ナナシ','CAGE','空絶のカクリ','アルゲノン','ヘルオル','M-AGE','MAGE','那由他','カクリ']);
const hasAuthoredStand=name=>typeof name==='string'&&(authoredNames.has(name.normalize('NFKC'))||!!recastFrom(name));
const usableFrame=f=>f&&typeof f.file==='string'&&/^[a-zA-Z0-9_.-]+\.webp$/.test(f.file)
 &&Number.isInteger(f.x)&&Number.isInteger(f.y)&&Number.isInteger(f.w)&&Number.isInteger(f.h)&&f.x>=0&&f.y>=0&&f.w>0&&f.h>0&&f.w<=320&&f.h<=320;
const frontBodyHeights=Object.freeze({"メイジ":104,"レイン":103,"ロザ":104,"タチバナ":104,"ジェシカ":104,"CAGE":103,"空絶のカクリ":105});
function bodyHeight(measure,img,f,cache){
 const key=[f.file,f.x,f.y,f.w,f.h,f.pivotY].join(':');
 if(cache.has(key))return cache.get(key);
 let height=0;
 try{
  if(measure){
   measure.clearRect(0,0,f.w,f.h);measure.drawImage(img,f.x,f.y,f.w,f.h,0,0,f.w,f.h);
   const data=measure.getImageData(0,0,f.w,f.h).data,pivot=bound(f.pivotY,0,f.h,f.h);
   for(let y=0;y<pivot&&!height;y++){
    let pixels=0;
    for(let x=0;x<f.w;x++)if(data[(y*f.w+x)*4+3]>90&&++pixels>=4){height=pivot-y;break;}
   }
  }
 }catch{}
 cache.set(key,height);
 return height;
}
function paint(ctx,img,f,fit=1,widthFactor=1){
 if(!usableFrame(f)||f.x+f.w>img.naturalWidth||f.y+f.h>img.naturalHeight)return false;
 const scale=.99*fit, scaleX=scale*widthFactor;
 const footX=standingFootX[f.file]?.[f.y*1000+f.x]??0;
 const x=PX-(bound(f.pivotX,0,f.w,Math.floor(f.w/2))+footX)*scaleX,y=PY-bound(f.pivotY,0,f.h,f.h)*scale;
 if(x<-30||y<-30||x+f.w*scaleX>C+30||y+f.h*scale>C+30)return false;
 ctx.clearRect(0,0,C,C);ctx.imageSmoothingEnabled=false;
 ctx.drawImage(img,f.x,f.y,f.w,f.h,x,y,f.w*scaleX,f.h*scale);
 return true;
}
/** @param {Document} doc @param {Window} win */
export function createBattleSpriteDeck(doc=document,win=window){
 const planes=new WeakMap(),waiting=new Set(), images=new Map(),bodyHeights=new Map();
 // One reusable measurement canvas. Only sample each atlas cell on its first use.
 let measure=null;
 try{const frame=doc.createElement('canvas');frame.width=320;frame.height=320;measure=frame.getContext('2d',{willReadFrequently:true});}catch{}
 let manifest=standManifest,loading=null,manifestFinished=false;
 const warmed=new Set();
 const ensureManifest=()=>{
  if(!loading){
   loading=win.fetch(manifestURL,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(m=>{
    if(m?.schemaVersion===1&&m.actors)manifest=m;
   }).catch(()=>{}).finally(()=>{manifestFinished=true;const ready=[...waiting];waiting.clear();for(const p of ready)redraw(p);});
  }
 };
 function imageFor(file,state,low=false){
  if(typeof file!=='string'||!/^[a-zA-Z0-9_.-]+\.webp$/.test(file))return null;
  if(!images.has(file)){
   const img=new win.Image(),entry={img,ready:false,failed:false,waiting:new Set()};
   const finish=ok=>{entry.ready=ok;entry.failed=!ok;const q=[...entry.waiting];entry.waiting.clear();for(const p of q)redraw(p);};
   img.onload=()=>finish(true);img.onerror=()=>finish(false);img.decoding='async';
   if(low)img.fetchPriority='low';
   images.set(file,entry);img.src=file===rainFacingFile?rainFacingURL.href:(file.startsWith('recast-')||file===mageFieldFront||file==='redraw-front-v1.webp'||activeID({file}))?new URL(file,deformedPath).href:new URL(file,manifestURL).href;
  }
  const entry=images.get(file);
  if(entry.ready)return entry.img;
  if(state&&!entry.failed){entry.img.fetchPriority="auto";entry.waiting.add(state);}
  return null;
 }
 function warmActions(resolved,state){
  if(warmed.has(resolved.key))return;
  warmed.add(resolved.key);
  const work=()=>{
   if(!state.node.isConnected||!state.req?.enabled||spriteActor(manifest,state.req.name)?.key!==resolved.key){
    warmed.delete(resolved.key);return;
   }
   const files=new Set();
   const finish=modernVictory[resolved.key];if(finish)files.add('active-chibi-victory-'+finish+'.webp');
   for(const action of Object.values(resolved.actor.actions??{})){
    for(const frame of action.frames??[])if(usableFrame(frame))files.add(frame.file);
   }
   for(const file of files)imageFor(file,null,true);
  };
  if(typeof win.requestIdleCallback==='function')win.requestIdleCallback(work,{timeout:1400});
  else win.setTimeout(work,200);
 }
 function plane(node){
  if(planes.has(node))return planes.get(node);
  const canvas=doc.createElement('canvas');canvas.className='authored-battle-sprite';canvas.width=C;canvas.height=C;
  canvas.setAttribute('aria-hidden','true');canvas.hidden=true;
  node.append(canvas);
  const state={node,canvas,ctx:canvas.getContext('2d'),req:null,clock:0,from:null,eventKey:null,raf:0,dir:'S',active:false,painted:'',standTimer:null,legacyLocked:false};
  planes.set(node,state);return state;
 }
 function clearPending(state){
  state.node.removeAttribute('data-authored-pending');
  if(state.standTimer!==null){win.clearTimeout?.(state.standTimer);state.standTimer=null;}
 }
 function waitForStand(state){
  if(state.active||state.node.dataset.authoredPending)return;
  // Slow requests are not a reason to switch to old graphics. Stop waiting
  // only on an explicit image error, after trying another high quality frame.
  state.node.dataset.authoredPending='true';
 }
 function inactive(state){
  clearPending(state);
  state.canvas.hidden=true;state.canvas.removeAttribute('data-clip');
  state.node.removeAttribute('data-authored');state.node.removeAttribute('data-authored-dir');state.node.removeAttribute('data-authored-action');state.node.removeAttribute('data-authored-variant');state.node.removeAttribute('data-authored-frame');
  state.active=false;state.painted='';
 }
 function visible(state,hit,view,logical,readyImg,frameIndex=0){
  const key=[hit.file,hit.x,hit.y,view,logical].join(':');
  const actor=state.character;
  let target=actor?.actor.targetHeight??frontBodyHeights[actor?.key];
  if(!target){
   const canonical=actor?.actor.facing?.S;
   const canonicalImage=usableFrame(canonical)&&imageFor(canonical.file,state);
   if(canonicalImage)target=bodyHeight(measure,canonicalImage,canonical,bodyHeights);
  }
  const actual=usableFrame(hit)&&bodyHeight(measure,readyImg,hit,bodyHeights);
  // Set size from the canonical body, not the source tile's dimensions. Allow only
  // a small safe adjustment; bigger action graphics keep a bounded canvas crop.
  const fit=target&&actual>=35?bound(target/actual,.88,1.2,1):bound(hit.scale,.95,1.08,1);
  const widthFactor=bodyWidthFactor(actor?.key,view,hit,logical);
  const paintedKey=key+":"+fit+":"+widthFactor;
  if(state.painted!==paintedKey){
   if(!paint(state.ctx,readyImg,hit,fit,widthFactor)&&!paint(state.ctx,readyImg,hit,1,widthFactor))return false;
   state.painted=paintedKey;
  }
  clearPending(state);state.canvas.hidden=false;state.node.dataset.authored='true';state.node.dataset.authoredDir=view;
  state.node.dataset.authoredAction=logical;state.node.dataset.authoredVariant=isFront(hit)?'new-portrait':hit.file===mageFieldFront?'field-front':activeID(hit)?'deformed-active':'directional';state.node.dataset.authoredFrame=String(frameIndex);state.active=true;return true;
 }
 const clock=()=>win.performance?.now?.()??Date.now();
 const schedule=state=>{if(!state.raf)state.raf=win.requestAnimationFrame(()=>{state.raf=0;redraw(state)});};
 function bodyAccent(state,r){
  state.bodyMotion?.cancel?.();state.bodyMotion=null;
  if(r.reduced||!(state.character?.actor.recast||frontFrames[state.character?.key])||r.action==='victory'||r.down||!state.canvas.animate)return;
  const k=r.action,v=r.heading||{},len=Math.hypot(v.x||0,v.y||0)||1;
  const dir=[(v.x||0)/len,(v.y||0)/len];
  const duration=attackBodyTimes[k]||300;
  let y=0,rot=0;
  // Keep the sprite's sole inside its own cell even on a tiny board. Root slide
  // and thrust are represented by frame changes and separate attack effects.
  const lift=Math.min(3,(state.node.clientHeight||0)*.1);
  if(k==='jump'||k==='jumpSlash')y=-lift;
  else if(k==='move'||k==='walk')y=-lift*.55;
  else if(k==='dodge'||k==='hit')rot=-dir[0]*5;
  else if(k==='guard'||k==='charge')rot=dir[0]*2;
  else if(k==='analyzer')y=-lift*.3;
  else if(['quick','heavy','fire','rush','magnet'].includes(k))rot=dir[0]*(r.name==='レイン'?1:5);
  else return;
  state.bodyMotion=state.canvas.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 '+y+'px',rotate:rot+'deg',offset:.35},{translate:'0 0',rotate:'0deg'}],
   {duration,easing:'ease-out'});
 }
 function redraw(state){
  const r=state.req;
  if(!r?.enabled||!state.node.isConnected||!state.ctx){inactive(state);return false;}
  if(!hasAuthoredStand(r.name)){inactive(state);return false;}
  if(!manifestFinished){waiting.add(state);ensureManifest();}
  const resolved=spriteActor(manifest,r.name);
  if(!resolved){inactive(state);return false;}
  state.character=resolved;
  const {actor}=resolved, stand=actor.facing?.[state.dir], front=frontFrames[resolved.key];
  const steady=adjustedStand(resolved.key,state.dir);
  if(!usableFrame(stand)){inactive(state);return false;}
  if(state.scaleActor!==resolved.key){
   state.scaleActor=resolved.key;
   state.canvas.style?.setProperty("--authored-actor-scale",String(bound(actor.displayScale,.8,1.8,1)));
  }
  if(r.clearAction){state.eventKey=null;state.clip=null;}
  const newEvent=r.event&&state.eventKey!==r.event;
  if(newEvent) {
   state.from=clock();state.eventKey=r.event;
   bodyAccent(state,r);
   state.clip=r.action?battlePresentationClip(resolved.key,actor,r.action,state.dir):null;
  }
  if(r.event&&r.action&&!state.clip&&manifestFinished)state.clip=battlePresentationClip(resolved.key,actor,r.action,state.dir);
  const clip=state.clip, down=r.down;
  // KO uses the same original-scale art. Rotate the existing canvas in CSS
  // instead of switching to a differently cropped small KO or legacy sprite.
  if(down){
   if(state.active){state.node.dataset.authoredAction='down';return true;}
   const ko=steady||front||stand,img=imageFor(ko.file,state);
   if(img&&visible(state,ko,ko===front?'S':state.dir,'down',img))return true;
   if(!images.get(ko.file)?.failed){waitForStand(state);return false;}
   if(front){const back=imageFor(stand.file,state);
    if(back&&visible(state,stand,state.dir,'down',back))return true;
    if(!images.get(stand.file)?.failed){waitForStand(state);return false;}
   }
   inactive(state);return false;
  }
  let f=stand,logical='stand',playing=false;
  if(clip&&(down||clip.hold||!r.reduced)){
   const elapsed=Math.max(0,clock()-(state.from??clock()));
   let duration=0,next=null;
   for(const frame of clip.frames){
    duration+=bound(frame.ms,16,1000,80);
    if(!next&&elapsed<duration)next=frame;
   }
   if(next||down||clip.hold){
    f=r.reduced||!next?clip.frames.at(-1):next;logical=clip.key;
    playing=!!next&&!r.reduced&&clip.frames.length>1;
   }
  }
  // Active redraws use their own eight views. Keep battle effects and unit movement
  // already scheduled by the engine; this deck affects only body presentation.
  if(front){
   const source=activeIndex?.actors?.[resolved.key];
   if(validFacingRecord(source))imageFor(source.file,null,true);
   else if(resolved.key==='レイン'){imageFor(rainFacingFile,null,true);imageFor('rain-active-shot.webp',null,true);}
   if(r.action&&r.action!=='victory'||r.down){
    const direction=state.dir,elapsed=Math.max(0,clock()-(state.from??clock()));
    const frame=poseFor(activeIndex,resolved.key,direction,r.action,elapsed,r.reduced)||front;
    const img=imageFor(frame.file,state);
    const resting=steady||front;
    const fallback=frame!==resting&&!img?imageFor(resting.file,state):null;
    if(!r.reduced&&!r.down&&elapsed<(attackBodyTimes[r.action]??300))schedule(state);
    if(img&&visible(state,frame,frame===front?'S':direction,r.down?'down':r.action,img,Math.floor(elapsed/80)))return true;
    if(fallback&&visible(state,resting,steady?state.dir:'S',r.down?'down':r.action,fallback))return true;
    // Do not flash the thin old artwork while the replacement loads.
    if(!images.get(front.file)?.failed){waitForStand(state);return state.active;}
   }
  }
  if(front&&!r.action&&!playing&&!r.down&&logical==='stand'){
   const idle=steady||front, img=imageFor(idle.file,state);
   if(img&&visible(state,idle,steady?state.dir:'S','stand',img)){warmActions(resolved,state);return true;}
   if(!images.get(idle.file)?.failed){if(!state.active)waitForStand(state);return state.active;}
   const original=imageFor(front.file,state);
   if(original&&visible(state,front,'S','stand',original)){warmActions(resolved,state);return true;}
  }
  // Never substitute the retired narrow victory sheet while the new one loads.
  if(front&&r.action==='victory'&&modernVictory[resolved.key]){
   const ready=usableFrame(f)&&imageFor(f.file,state);
   if(playing)schedule(state);
   if(logical==='victory'&&ready&&visible(state,f,state.dir,'victory',ready,clip?.frames.indexOf(f)??0))return true;
   const resting=steady||front, original=imageFor(resting.file,state);
   if(original&&visible(state,resting,steady?state.dir:'S','victory',original))return true;
   if(!images.get(resting.file)?.failed){waitForStand(state);return state.active;}
  }
  // Directional stand remains the action-loading and compatibility fallback.
  const standby=imageFor(stand.file,state);
  if(!standby){
   if(images.get(stand.file)?.failed){if(!state.active)inactive(state);}
   else waitForStand(state);
   return state.active;
  }
  const ready=usableFrame(f)&&imageFor(f.file,state);
  const drawn=ready&&visible(state,f,state.dir,logical,ready,clip&&f!==stand?clip.frames.indexOf(f):0);
  if(playing)schedule(state);
  if(!drawn&&f!==stand){
   if(visible(state,stand,state.dir,'stand',standby)){warmActions(resolved,state);return true;}
  }
  if(!drawn){if(!state.active)inactive(state);return state.active;}
  warmActions(resolved,state);
  return true;
 }
 function update(node,req){
  let p=planes.get(node);
  if(!req?.enabled){
   if(p){
    p.req=null;p.clip=null;p.eventKey=null;if(p.raf){win.cancelAnimationFrame(p.raf);p.raf=0;}
    inactive(p);
   }
   return false;
  }
  p=p||plane(node);
  if(p.req?.name!==req.name||req.reset){
   p.bodyMotion?.cancel?.();p.bodyMotion=null;
   inactive(p);p.legacyLocked=false;p.eventKey=null;p.clip=null;p.from=null;p.dir='S';p.painted='';
   if(p.raf){win.cancelAnimationFrame(p.raf);p.raf=0;}
  }
  const dir=directionFromVector(req.heading,p.dir);
  if(dir!==p.dir){p.clip=null;p.eventKey=null;}
  p.dir=dir;p.req=req;
  return redraw(p);
 }
 return Object.freeze({update});
}
