/* Dedicated character art only. No simulation, balance, audio or input state. */
(function(root){
"use strict";
const data={"メイジ":{"file":"story-assets/mage-growth-techniques-0101.webp","moves":[["growthQuick","牽制打","story-assets/mage-growth-quick-cutin-0101.webp",[65,65,80,110]],["growthHeavy","速撃掌","story-assets/mage-growth-heavy-cutin-0101.webp",[95,90,100,130]],["bountyPalm","迎撃掌","story-assets/mage-bounty-palm-cutin-0101.webp",[75,80,95,115]]]},"ロザ":{"file":"story-assets/roza-growth-0101.webp","moves":[["growthQuick","先読み斬り","story-assets/roza-growth-quick-0101.webp",[60,65,90,65]],["growthHeavy","双閃","story-assets/roza-growth-heavy-0101.webp",[75,100,110,95]],["rozaThrust","閃突","story-assets/roza-thrust-0101.webp",[60,80,100,70],"story-assets/roza-thrust-combat-0101.webp",0]]},"レイン":{"file":"rain-bun/growth-skills-0101.webp","moves":[["growthQuick","牽制射撃","rain-bun/growth-quick-cutin-0101.webp",[65,80,105,70]],["growthHeavy","速式コアショット","rain-bun/growth-heavy-cutin-0101.webp",[95,115,145,95]],["magicMarksman","魔弾の射手","rain-bun/magic-marksman-cutin-0101.webp",[95,125,140,100]]]},"那由多":{"file":"assets/battle/nayuta-growth-0101.webp","moves":[["growthQuick","狐火掌","assets/battle/nayuta-growth-quick-cut-in-0101.webp",[100,90,110,100]],["growthHeavy","炎爪","assets/battle/nayuta-growth-heavy-cut-in-0101.webp",[150,120,140,130]]]},"タチバナ":{"file":"story-assets/tachibana-technique-atlas-0101.webp","moves":[["tachibanaCounter","カウンター","story-assets/tachibana-counter-cutin-0101.webp",[140,100,160,120]],["wireTrap","ワイヤートラップ","story-assets/tachibana-wire-trap-cutin-0101.webp",[140,100,160,120]]]}};
const npcFile="story-assets/npc-detailed-combat-0101.webp",npcNames=["torturer","pursuer-close","pursuer-heavy","pursuer-ranged"],atlasPaths=new Map(),skills=new Map();
const basename=x=>x.slice(x.lastIndexOf('/')+1);
for(const [actor,set] of Object.entries(data)){const file=basename(set.file);atlasPaths.set(file,set.file);set.moves.forEach(([id,name,cutin,times,moveAtlas,moveRow],row)=>{const path=moveAtlas||set.file,asset=basename(path);atlasPaths.set(asset,path);skills.set(actor+':'+id,Object.freeze({actor,id,name,cutin,file:asset,row:moveRow??row,times:Object.freeze(times),duration:times.reduce((a,b)=>a+b,0)}))})}
atlasPaths.set(basename(npcFile),npcFile);
const dedicated=(key,opts={})=>({atlas:`story-assets/${key}-combat-0101.webp`,face:`story-assets/${key}-face-0101.webp`,faceW:352,faceH:352,bust:`story-assets/${key}-portrait-0101.webp`,bustW:768,bustH:1152,rows:2,ready:0,attack:0,hit:0,targetHeight:104,nominal:112,layout:"two-row",pivotY:136,...opts});
const gapNpcArt=(key)=>dedicated(key,{atlas:`story-assets/${key}-combat-0103.webp`,face:`story-assets/${key}-face-0103.webp`,bust:`story-assets/${key}-portrait-0103.webp`,rows:3,attack:1,hit:2,pivotY:132,layout:"three-row"});
const special={
 "初老の剣士":gapNpcArt("old-swordsman"),
 "逃し屋":gapNpcArt("escape-guide"),
 "災厄の懐刀":{atlas:"story-assets/calamity-blade-combat-proportions-0102.webp",face:"story-assets/calamity-blade-face-0102.webp",faceW:352,faceH:352,bust:"story-assets/calamity-blade-standing-0102.webp",bustW:768,bustH:1152,rows:3,ready:0,attack:0,hit:2,pivotY:118,targetHeight:104,nominal:110},
 "鉄牙のガルド":dedicated("gald",{rows:3,attack:1,hit:2,pivotY:132,layout:"three-row"}),
 "灰掌のヴァルク":dedicated("valk"),
 "蒼眼のリゼル":dedicated("risel",{rows:3,attack:1,hit:2,pivotY:132,layout:"three-row"}),
 "錆王のバルグ":dedicated("balg",{targetHeight:118,nominal:115}),
 "パウロ":{atlas:"story-assets/paulo-actions-0101.webp",face:"story-assets/paulo-face-0101.webp",faceW:512,faceH:512,bust:"story-assets/paulo-standing-0101.webp",bustW:720,bustH:1080,rows:3,ready:0,attack:1,hit:2,targetHeight:104,nominal:84},
 "ワガハイ":{atlas:"story-assets/wagahai-combat-0101.webp",face:"story-assets/wagahai-face-0101.webp",faceW:352,faceH:352,bust:"story-assets/wagahai-portrait-0101.webp",bustW:768,bustH:1152,rows:2,ready:0,attack:0,hit:1,targetHeight:80,nominal:105}
};
const wagahaiCloak={...special["ワガハイ"],atlas:"story-assets/wagahai-cloaked-combat-0101.webp",face:"story-assets/wagahai-cloaked-face-0101.webp",bust:"story-assets/wagahai-cloaked-portrait-0101.webp",rows:1,ready:0,attack:0,hit:0,pivotY:136,nominal:128};
for(const v of [...Object.values(special),wagahaiCloak])atlasPaths.set(basename(v.atlas),v.atlas);
const calamityWalkFile="calamity-blade-walk-proportions-0102.webp";atlasPaths.set(calamityWalkFile,"story-assets/"+calamityWalkFile);
const calamitySpec=Object.freeze({actor:"災厄の懐刀",id:"magePierce",name:"灼紅閃",cutin:"story-assets/calamity-blade-pierce-0102.webp",file:"calamity-blade-combat-proportions-0102.webp",row:1,times:[130,140,120,100],duration:490});skills.set("災厄の懐刀:magePierce",calamitySpec);
const disrobeFile="wagahai-disrobe-grid-0101.webp";atlasPaths.set(disrobeFile,"story-assets/"+disrobeFile);
const chibiFrame=(row,col,dir)=>({file:chibiFile,x:(west(dir)?7-col:col)*128,y:row*128,w:128,h:128,pivotX:64,pivotY:[124,122,124,122,122,116][row],index:col});
let chibiImage=null;
function chibiPaint(ctx,row,col,dir,x,sole,height){
 if(!chibiImage&&typeof Image==='function'){chibiImage=new Image();chibiImage.decoding='async';chibiImage.src=new URL('./story-assets/'+chibiFile,root.location.href).href;}
 if(!chibiImage?.complete||chibiImage.naturalWidth!==1024||chibiImage.naturalHeight!==768)return false;
 const f=chibiFrame(row,col,dir),z=height/[109,110,109,112,115,106][row];
 ctx.drawImage(chibiImage,f.x,f.y,f.w,f.h,x-f.pivotX*z,sole-f.pivotY*z,f.w*z,f.h*z);return true;
}
const chibiPose=(action,elapsed,reduced)=>['move','rush','dodge'].includes(action)?(reduced?1:[1,0,2,0][Math.floor(elapsed/90)%4]):['quick','heavy','fire','jumpSlash','guard','barrier','victory'].includes(action)||action?.startsWith?.('extra:')?(reduced||elapsed>=100?3:0):action==='hit'?1:0;
const personFrame=(person,row,col,dir)=>({...frame(basename(person.atlas),row,col,dir),pivotY:person.pivotY||118});
function dedicatedPose(action,elapsed,reduced){
 const attacking=["quick","heavy","fire","jumpSlash"].includes(action)||action?.startsWith?.("extra:");
 if(attacking&&(reduced||elapsed<420))return {row:0,col:reduced?2:elapsed<100?1:2,duration:420};
 if(action==="hit"&&(reduced||elapsed<380))return {row:0,col:3,duration:380};
 if(["guard","barrier"].includes(action))return {row:1,col:2,duration:0};
 if(action==="victory")return {row:1,col:3,duration:0};
 if(["move","rush","dodge"].includes(action)&&(reduced||elapsed<400))return {row:1,col:reduced?0:Math.floor(elapsed/100)%2,duration:400};
 return {row:0,col:0,duration:0};
}
const skill=(actor,id)=>actor==='ワガハイ'&&id==='disrobe'?{actor,id,name:'脱衣',cutin:'story-assets/wagahai-disrobe-cutin-0101.webp',file:disrobeFile,row:0,duration:850,times:[120,100,100,100,100,110,110,110]}:skills.get(actor+':'+id)||null;
const atlases=actor=>actor==='ワガハイ'?[chibiFile,basename(special[actor].atlas),basename(wagahaiCloak.atlas),disrobeFile]:special[actor]?[...(Object.hasOwn(chibiRows,actor)?[chibiFile]:[]),basename(special[actor].atlas)]:data[actor]?[...new Set(forActor(actor).map(x=>x.file))]:npcRow(actor)>=0?[basename(npcFile)]:[];
const forActor=actor=>[...skills.values()].filter(x=>x.actor===actor);
const chibiFile='bounty-chibi-atlas-0102.webp';
const chibiRows={'鉄牙のガルド':0,'蒼眼のリゼル':1,'灰掌のヴァルク':2,'錆王のバルグ':3,'ワガハイ':5};
const chibiKeys={'鉄牙のガルド':'gald','蒼眼のリゼル':'risel','灰掌のヴァルク':'valk','錆王のバルグ':'balg','ワガハイ':'wagahai'};
atlasPaths.set(chibiFile,'story-assets/'+chibiFile);
const atlasPath=file=>atlasPaths.get(file)||null;
const west=dir=>["W","NW","SW"].includes(dir);
const frame=(file,row,col,dir)=>({file,x:(col+(west(dir)?4:0))*128,y:row*144,w:128,h:144,pivotX:64,pivotY:118,index:col});
function extraFrame(actor,action,dir,elapsed,reduced=false){
 if(actor==="災厄の懐刀"&&action==="extra:magePierce"){if(!reduced&&elapsed>=calamitySpec.duration)return null;return {...personFrame(special[actor],1,reduced||elapsed>=150?2:1,dir),duration:calamitySpec.duration};}
 if(actor==="ワガハイ"&&action==="extra:disrobe"){if(!reduced&&elapsed>=850)return null;const i=reduced?7:Math.min(7,Math.floor(elapsed*8/850));return {file:disrobeFile,x:i*192,y:west(dir)?192:0,w:192,h:192,pivotX:96,pivotY:184,index:i,duration:850};}
 if(!action?.startsWith("extra:"))return null;const spec=skill(actor,action.slice(6));if(!spec||!reduced&&elapsed>=spec.duration)return null;
 let col=2;if(!reduced){let t=0;col=0;for(let i=0;i<spec.times.length;i++){t+=spec.times[i];col=i;if(elapsed<t)break}}
 return {...frame(spec.file,spec.row,col,dir),duration:spec.duration};
}
function npcRow(name,role){
 // The original helmeted pursuer is deliberately anonymous; keep its existing art.
 if(name==="追手")return -1;
 if(["拷問者","拷問官"].includes(name))return 0;
 if(role==="runner"||name==="近接型"||/^(追手|災厄部隊)・近接型$/.test(name||""))return 1;
 if(role==="heavy"||name==="重装型"||/^(追手|災厄部隊)・重装型$/.test(name||""))return 2;
 if(role==="shooter"||name==="射撃型"||name==="監視兵"||name==="先遣隊"||/^(追手|災厄部隊)・射撃型$/.test(name||""))return 3;
 return -1;
}
function calamityPose(action,elapsed,reduced=false){
 const end=(ms)=>reduced||elapsed<ms;
 if(action==='down')return {row:2,col:3,duration:0};
 if(action==='hit'&&end(300))return {row:2,col:0,duration:300};
 if(['guard','barrier'].includes(action))return {row:1,col:3,duration:0};
 if(['quick','mageOneTwo','punch'].includes(action)&&end(290))return {row:0,col:reduced||elapsed>=100?2:1,duration:290};
 if(['heavy','mageAxeKick','low','kick'].includes(action)&&end(420))return {row:reduced||elapsed>=170?1:0,col:reduced||elapsed>=170?0:3,duration:420};
 if(['fire','fan','magePierce','beam','extra:magePierce'].includes(action)&&end(490))return {row:1,col:reduced||elapsed>=150?2:1,duration:490};
 if(action==='charge')return {row:1,col:1,duration:0};
 if(['rush','jumpSlash','dodge','move','climb'].includes(action)&&end(400))return {row:2,col:action==='dodge'?1:2,duration:400};
 return {row:0,col:0,duration:0};
}
function npcFrame(actor,action,dir,elapsed,reduced=false){
 if(actor==="災厄の懐刀"){const p=calamityPose(action,elapsed,reduced);return {...personFrame(special[actor],p.row,p.col,dir),duration:p.duration};}
 if(Object.hasOwn(chibiRows,actor)){const row=actor==='ワガハイ'&&action==='cloak'?4:chibiRows[actor],col=chibiPose(action,elapsed,reduced);return {...chibiFrame(row,col,dir),duration:action?450:0};}
 if(actor==="ワガハイ"&&action==="cloak")return {...personFrame(wagahaiCloak,0,0,dir),duration:0};const person=special[actor];if(person?.layout==="three-row"){let row=0,col=0,duration=0;const attack=["quick","heavy","fire","jumpSlash"].includes(action)||action?.startsWith?.("extra:");if(attack&&(reduced||elapsed<450)){row=1;col=reduced?2:Math.min(3,Math.floor(elapsed/110));duration=450;}else if(action==="hit"&&(reduced||elapsed<380)){row=2;col=1;duration=380;}else if(["guard","barrier"].includes(action)){row=2;col=2;}else if(action==="victory"){row=2;col=3;}else if(["move","rush","dodge"].includes(action)&&(reduced||elapsed<400)){col=reduced?1:Math.floor(elapsed/100)%4;duration=400;}return {...personFrame(person,row,col,dir),duration};}if(person?.layout==="two-row"){const p=dedicatedPose(action,elapsed,reduced);return {...personFrame(person,p.row,p.col,dir),duration:p.duration};}if(person){let row=person.ready,col=0,duration=0;const attack=["quick","heavy","fire","jumpSlash"].includes(action)||action?.startsWith?.("extra:");if(attack&&(reduced||elapsed<450)){row=person.attack;col=reduced?2:elapsed<90?0:elapsed<190?1:elapsed<310?2:3;duration=450;}else if(action==="hit"&&(reduced||elapsed<460)){row=person.hit;col=reduced?1:elapsed<80?0:elapsed<180?1:elapsed<310?2:3;duration=460;}else if(["move","rush","dodge"].includes(action)&&!reduced&&elapsed<400){col=Math.min(3,Math.floor(elapsed/100));duration=400;}else if(action==="guard"){col=1;}return {...personFrame(person,row,col,dir),duration};}
 const row=npcRow(actor);if(row<0)return null;
 const attack=["quick","heavy","fire","jumpSlash"].includes(action);
 if(attack&& (reduced||elapsed<360)){const i=reduced?2:elapsed<75?0:elapsed<165?1:elapsed<300?2:0;return {...frame(basename(npcFile),row,i,dir),duration:360}}
 if(action==="hit"&&(reduced||elapsed<285))return {...frame(basename(npcFile),row,3,dir),duration:285};
 if(action==="guard"&&(reduced||elapsed<285))return {...frame(basename(npcFile),row,1,dir),duration:285};
 if(!action&&["E","W"].includes(dir))return {...frame(basename(npcFile),row,0,dir),duration:0};
 return null;
}
const specialImages=new Map();function specialImage(person){if(!specialImages.has(person.atlas)&&typeof Image==="function"){const im=new Image();im.decoding="async";im.src=new URL("./"+person.atlas,root.location.href).href;specialImages.set(person.atlas,im);}const im=specialImages.get(person.atlas);return im?.complete&&im.naturalWidth===1024&&im.naturalHeight===person.rows*144?im:null;}
function specialPaint(ctx,person,row,col,dir,x,sole,height){const im=specialImage(person);if(!im)return false;const f=personFrame(person,row,col,dir),z=height/person.nominal;ctx.drawImage(im,f.x,f.y,f.w,f.h,x-f.pivotX*z,sole-f.pivotY*z,f.w*z,f.h*z);return true;}
function actorFor(name){const v=special[name],row=npcRow(name);
 if(Object.hasOwn(chibiRows,name)){const r=chibiRows[name];return {key:name,actor:{facing:Object.fromEntries(['S','SE','E','NE','N','NW','W','SW'].map(dir=>[dir,chibiFrame(r,0,dir)])),targetHeight:v.targetHeight,displayScale:1,recast:true}};}
if(!v&&row<0)return null;const file=v?basename(v.atlas):basename(npcFile),ready=v?v.ready:row;return {key:name,actor:{facing:Object.fromEntries(["S","SE","E","NE","N","NW","W","SW"].map(dir=>[dir,v?personFrame(v,ready,0,dir):frame(file,ready,0,dir)])),targetHeight:v?.targetHeight||104,displayScale:1,recast:true}};}
function specialGraphics(name){if(Object.hasOwn(chibiKeys,name))return {mode:'layered',width:44,height:56,columns:8,rows:1,directionFrames:[0,0,0,0,7,7,7,7],order:['cast'],layers:{cast:new URL('./story-assets/'+chibiKeys[name]+'-chibi-field-0102.webp',root.location.href).href}};const v=special[name];return v?{mode:"layered",width:44,height:56,columns:8,rows:v.rows,directionFrames:[0,0,0,0,4,4,4,4],order:["cast"],layers:{cast:new URL("./"+v.atlas,root.location.href).href}}:null;}
let calamityWalkImage=null;
function drawCalamityField(ctx,dir,x,sole,height,moving,time,action,elapsed=0){
 const person=special["災厄の懐刀"];
 if(action){const p=calamityPose(action,Math.max(0,elapsed));if(p.duration&&elapsed<p.duration)return specialPaint(ctx,person,p.row,p.col,dir,x,sole,height);}
 if(!calamityWalkImage&&typeof Image==='function'){calamityWalkImage=new Image();calamityWalkImage.decoding='async';calamityWalkImage.src=new URL('./story-assets/'+calamityWalkFile,root.location.href).href;}
 if(!calamityWalkImage?.complete||calamityWalkImage.naturalWidth!==512||calamityWalkImage.naturalHeight!==576)return specialPaint(ctx,person,0,0,dir,x,sole,height);
 const row=dir==='N'?3:['NW','W','SW'].includes(dir)?1:['NE','E','SE'].includes(dir)?2:0,col=moving?Math.floor(time/110)%4:0,z=height/110;
 ctx.drawImage(calamityWalkImage,col*128,row*144,128,144,x-64*z,sole-118*z,128*z,144*z);return true;
}
let npcImage=null;function image(){if(!npcImage&&typeof Image==="function"){npcImage=new Image();npcImage.decoding="async";npcImage.src=new URL("./"+npcFile,root.location.href).href;}return npcImage?.complete&&npcImage.naturalWidth===1024&&npcImage.naturalHeight===576?npcImage:null;}
function paint(ctx,im,row,col,dir,x,sole,height){const f=frame(basename(npcFile),row,col,dir),z=height/110;ctx.drawImage(im,f.x,f.y,f.w,f.h,x-f.pivotX*z,sole-f.pivotY*z,f.w*z,f.h*z);return true;}
function drawNpcField(ctx,e,size,elapsed=0){const bountyName=e.visualName||e.bountyName||e.label,cr=chibiRows[bountyName];if(cr!==undefined){const row=bountyName==='ワガハイ'&&e.sparOnly?4:cr,col=e.combat?.flash>0?1:e.windup||e.pose?3:e.moving?[1,0,2,0][Math.floor(Math.max(0,elapsed)*9)%4]:0;const height=56*(bountyName==='錆王のバルグ'?1.17:bountyName==='ワガハイ'?.88:1);if(chibiPaint(ctx,row,col,e.facing||'E',e.x,e.y+9,height))return true;}let person=special[e.visualName]||special[e.label]||special[e.bountyName];if(person===special["ワガハイ"]&&e.sparOnly)person=wagahaiCloak;if(person?.layout==="three-row"){let row=0,col=0;if(e.offering){row=2;col=1;}else if(e.carryingFlowers){row=2;col=0;}else if(e.combat?.flash>0){row=2;col=1;}else if(e.windup){row=1;col=0;}else if(e.pose){row=1;col=e.pose.life>.15?2:3;}else if(e.moving){col=Math.floor(Math.max(0,elapsed)*9)%4;}return specialPaint(ctx,person,row,col,e.facing||"E",e.x,e.y+9*size,50*size);}if(person?.layout==="two-row"){let row=0,col=0;if(e.combat?.flash>0)col=3;else if(e.windup)col=1;else if(e.pose)col=2;else if(e.moving){row=1;col=Math.floor(Math.max(0,elapsed)*9)%2;}return specialPaint(ctx,person,row,col,e.facing||"E",e.x,e.y+9*size,50*size);}if(person){let row=person.ready,col=0;if(e.combat?.flash>0){row=person.hit;col=1;}else if(e.windup){row=person.attack;col=e.windup.elapsed/e.windup.duration>.15?1:0;}else if(e.pose){row=person.attack;col=e.pose.life>.10?2:3;}else if(e.moving)col=Math.floor(Math.max(0,elapsed)*9)%4;return specialPaint(ctx,person,row,col,e.facing||"E",e.x,e.y+9*size,50*size);}const row=npcRow(e.visualName||e.label,e.role);if(row<0||e.type==="boss"||e.noiseForm||e.dormant||e.anchorSwarm||e.alarmSpawn||e.hundred)return false;const im=image();if(!im)return false;let col;if(e.combat?.flash>0)col=3;else if(e.windup)col=e.windup.elapsed/e.windup.duration>.15?1:0;else if(e.pose)col=e.pose.life>.10?2:0;else return false;return paint(ctx,im,row,col,e.facing||"E",e.x,e.y+9*size,50*size);}
function storyRow(name,chapter){return name==="追手"?-1:name==="拷問者"||name==="拷問官"?0:npcRow(name);}
function drawNpcStory(ctx,name,chapter,x,sole,height,cue,facing=''){if(Object.hasOwn(chibiRows,name)&&chibiPaint(ctx,name==='ワガハイ'?4:chibiRows[name],0,facing||'E',x,sole,height*(name==='ワガハイ'?.77:name==='錆王のバルグ'?1.04:.95)))return true;const person=name==="ワガハイ"?wagahaiCloak:special[name];if(person)return specialPaint(ctx,person,person.ready,0,facing||"E",x,sole,height*.83);const row=storyRow(name,chapter);if(row<0)return false;const im=image();if(!im)return false;return paint(ctx,im,row,0,facing||(row===0?"W":"E"),x,sole,height*.83);}
function portrait(name,kind,context){const person=name==="ワガハイ"&&context?.nonBattle?wagahaiCloak:special[name];if(person){const bust=kind==="bust",file=bust?person.bust:person.face,w=bust?person.bustW:person.faceW,h=bust?person.bustH:person.faceH;return {src:new URL("./"+file,root.location.href).href,width:w,height:h,x:0,y:0,w,h,transparent:bust};}const row=storyRow(name,context?.chapter);if(row<0)return null;const n=npcNames[row],base={src:new URL("./story-assets/"+n+"-portrait-0101.webp",root.location.href).href,width:619,height:619,transparent:true};return kind==="bust"?{...base,x:0,y:0,w:619,h:619}:{...base,x:148,y:0,w:370,h:370};}
root.GedouDetailedCombatArt=Object.freeze({skill,forActor,atlases,atlasPath,extraFrame,npcFrame,drawNpcField,drawNpcStory,drawCalamityField,portrait,npcRow,actorFor,specialGraphics});
})(globalThis);
