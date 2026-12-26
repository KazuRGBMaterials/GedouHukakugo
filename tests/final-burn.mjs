// Run from the repository root: node tests/grid-stability.mjs
// No browser, network, game save, or external packages required. Exercise the
// exact rules factories that the shipped encounter HTML uses; the DOM and
// asset URL construction are stubbed. UI rendering and live peers need a
// separate browser test.
import {readFileSync} from 'node:fs';
const game=new URL('../docs/v1.7/v1.6.56/',import.meta.url);
const html=readFileSync(new URL('two-part-encounter.html',game),'utf8');
const deps=readFileSync(new URL('battle-deps.js',game),'utf8');
const H=new Function("DEPS","return "+"(html,bridge,query={})=>{\nconst U=class {constructor(v,base){this.href='https://test/'+String(v);this.pathname=String(v);this.searchParams={get:k=>query[k]??null}}};\nconst P=class{get(k){return query[k]??null}};\nconst window={},location={href:\"https://test/two-part-encounter.html\",search:\"\"};\nconst dep=new Function(\"window\",\"location\",\"URL\",DEPS+\";return GedouBattleDeps;\")(window,location,U);\nconst depDecl=html.slice(html.indexOf(\"  const {isFinalClash\"),html.indexOf(\"  if(self===parent||!parent.shakudo)return;\"));\nconst p=html.slice(html.indexOf(\"// Emergency dodge is\"),html.indexOf(\"const authorBridge=parent.shakudo;\"));\nconst body=html.slice(html.indexOf(\"// Ver1.7 only: Rain\"),html.indexOf('use(\"next/battle/entry.js\");'));\nconst source=depDecl+p+body+\"\\nreturn {r:use('battle/rules.js'),g:use('battle/grid-rules.js'),actorName,characterCommand,MAX_STAMINA,emergencyDodgeRemaining,EMERGENCY_DODGE_COST,magneticForecasts:use('battle/rules.js').magneticForecasts,FINAL_BURNS,initializeFinalBurn,commitFinalBurn,finalBurnCanChoose,finalBurnComplete,finalDuelNearFinish,finalBurnRetryCheckpoint,rememberFinalBurnRetry,finalBurnFactor,finalBurnWeight,applyFinalBurnHits,finalBurnState,finalBurnRecovery,burnDisplayCount,emptyMemoryMessage,canUseRozaGift,useRozaGift,rozaGiftName,burnLossMessage,burnBeforeMessage,burnAfterMessage,rejectRainDestination,forgottenFighterName,forgottenCombatText,scarfRecognition,ALL_BURNED_LINE,finalTiltCamera,finalTiltMageCamera,finalBurnIncomingMultiplier,advanceFinalWear,ALGENON_FINAL_SPEECH,initializeRainFinalBattle};\";\nreturn new Function(\"dependencies\",\"window\",\"location\",\"URL\",\"URLSearchParams\",\"Image\",\"parent\",source)(dep,window,location,U,P,class{}, {shakudo:bridge});\n}")(deps);

const bridge={c:13,event:["アルゲノン",145,"メイジ",1,"last"]};
const {r,g,FINAL_BURNS,initializeFinalBurn,commitFinalBurn,finalBurnCanChoose,finalBurnComplete,finalBurnFactor,finalBurnWeight,applyFinalBurnHits,finalBurnState,finalBurnRecovery}=H(html,bridge);
let checks=0;const check=(v,m)=>{if(!v)throw Error(m);checks++;console.log("PASS",m)};
function setup(){const b=r.createBattle(true,{}, {players:1,enemies:1,columns:5,rows:5,automatic:{player:false},manualEnemySides:["enemy"]});b.player.hp=b.player.maxHp=220;b.enemy.hp=b.enemy.maxHp=145;b.grid.enemyName="アルゲノン";b.grid.elevation=Array.from({length:5},()=> "ggggg");b.grid.player={x:1,y:2};b.grid.enemy={x:2,y:2};b.enemy.actions=[];b.player.actions=[];initializeFinalBurn(b);r.startBattle(b);return b}
const b=setup(),ids=[...FINAL_BURNS.filter(c=>!["rain","riri"].includes(c.id)).map(c=>c.id),"riri"],rain="rain";
check(ids.length===24&&FINAL_BURNS[0].id==="rain"&&FINAL_BURNS.findIndex(x=>x.id==="riri")+1===FINAL_BURNS.findIndex(x=>x.id==="patze")&&!FINAL_BURNS.some(x=>x.id==="pierrot"),"25 options, Riri displayed before Patze, no Pierrot");
check(!commitFinalBurn(b,rain),"Rain rejects initial choice");const ririOpening=setup();check(!!commitFinalBurn(ririOpening,"riri")&&ririOpening.grid.finalBurn.used.join()==="riri","Riri can be consumed immediately");
check(b.enemy.hp===1800&&b.player.hp===220,"boss HP1800, Mage unbuffed");
const startEnemyHit={from:"enemy",to:"player",damage:26,multiplier:1};applyFinalBurnHits(b,[startEnemyHit]);
check(startEnemyHit.damage===3154&&startEnemyHit.damage>b.player.hp,"ordinary Mage dies from a vastly stronger torrent");
for(let i=0;i<5;i++)check(!!commitFinalBurn(b,ids[i]),"opening burn "+(i+1));
check(finalBurnCanChoose(b,ids[5]),"sixth opening burn remains available");
check(b.player.maxHp===Math.round(220*finalBurnWeight("roza")**5)&&b.player.finalBurnStamina===Math.round(12*finalBurnWeight("roza")**5*100)/100,"HP/ST compound without rounding drift");
check(!commitFinalBurn(b,ids[0]),"a consumed option cannot repeat");
check(!commitFinalBurn(b,rain),"Rain still refuses");
const hit={from:"enemy",to:"player",damage:26,multiplier:1};applyFinalBurnHits(b,[hit]);
check(hit.damage>b.player.hp,"five ally burns are no longer enough to tank torrent");
for(let i=5;i<24;i++){b.tick++;check(!!commitFinalBurn(b,ids[i]),"burn "+(i+1));}
check(!finalBurnComplete(b),"not yet complete without Rain");
check(Math.abs(b.player.finalBurnPower-(20/finalBurnWeight("rain")))<1e-9,"all 24 non-Rain choices reach expected adjusted power");
check(finalBurnWeight("rain")>finalBurnWeight("ear")&&finalBurnWeight("ear")>finalBurnWeight("roza")&&finalBurnWeight("roza")>finalBurnWeight("hellor")&&finalBurnWeight("hellor")>finalBurnWeight("ep01"),"Rain highest, senses and allies exceed enemies and EPs");
b.enemy.hp=1;const before={from:"player",to:"enemy",damage:100,multiplier:1};
check(applyFinalBurnHits(b,[before])&&before.damage===0,"cannot kill while any memory remains");
b.tick++;check(!!commitFinalBurn(b,rain)&&finalBurnComplete(b),"Rain accepted after all others");
check(b.player.finalBurnPower===20,"exact 20x compound multiplier");
const spec=FINAL_BURNS.find(c=>c.id==="rain"),art=H(html,bridge);
check(art.burnBeforeMessage(spec)==="初めて私を名前で呼んでくれた人。……レイン。"&&art.burnAfterMessage(spec)==="","author's exact Rain before and animation-only after");
const rozaSpec=FINAL_BURNS.find(c=>c.id==="roza"),tachibanaSpec=FINAL_BURNS.find(c=>c.id==="tachibana");
check(art.burnBeforeMessage(rozaSpec)==="震えながら、守るために立ち続けた男。"&&art.burnAfterMessage(rozaSpec)==="友と呼んだ男の背中が煤けていった。","author's exact Roza pre and post");
check(art.burnBeforeMessage(tachibanaSpec)==="私に未来を託していった男。"&&art.burnAfterMessage(tachibanaSpec)==="あの男の言葉も、姿も、遠のいていく。","author's exact Tachibana pre and post");
check(html.includes("if(!used)album.select?.(preview,chosen)"),"selection gesture invoked on unburned candidate before confirmation");
check(b.events[0]==="私には忘れてはならないものがあった気がする","final line stays after all memories");
const possible=FINAL_BURNS.filter(c=>c.id!=="rain");
const seen=new Set(Array.from({length:10},(_,i)=>art.rejectRainDestination(FINAL_BURNS,"rain",()=>i/10).id));
check(seen.size===10&&!seen.has("rain")&&[...seen].every(id=>!id.startsWith("ep")),"rejection selects random other people rather than adjacent only");
check(art.rejectRainDestination([spec,possible.find(x=>x.id==="ep01")],"rain",()=>0).id==="ep01","rejection fallback when all other people already lost");
check(b.player.maxHp===4400&&b.player.finalBurnStamina===240,"final maxima at 20x");
const powerHit={from:"enemy",to:"player",damage:26,multiplier:1};applyFinalBurnHits(b,[powerHit]);check(powerHit.damage===832,"Algenon remains dangerous even after all 25 sacrifices");
const wear=H(html,bridge),wearBattle=wear.r.createBattle(true,{}, {players:1,enemies:1});wearBattle.player.hp=wearBattle.player.maxHp=220;wearBattle.enemy.hp=wearBattle.enemy.maxHp=145;wear.initializeFinalBurn(wearBattle);wear.advanceFinalWear(wearBattle,[{side:"player",damage:26}],[],1);check(wearBattle.grid.finalWear.score===2,"own missed attack wears Mage");wear.advanceFinalWear(wearBattle,[{side:"enemy",damage:26}],[{to:"player",damage:100}],2);check(wearBattle.grid.finalWear.score>=5,"Algenon attack and hit deepen damage");const beforeWear=wearBattle.grid.finalWear.score;wear.advanceFinalWear(wearBattle,[{side:"enemy",damage:26}],[],2);check(wearBattle.grid.finalWear.score===beforeWear,"wear only increments once per slot");wear.advanceFinalWear(wearBattle,[],[],3);check(wearBattle.grid.finalWear.score===beforeWear,"no wear on idle slot");
check(wear.ALGENON_FINAL_SPEECH.includes("守ってみろよ英雄ッ"),"author original monologue included");
const after={from:"player",to:"enemy",damage:26,multiplier:1};check(!applyFinalBurnHits(b,[after])&&after.damage===520,"last memory breaks killing barrier");
b.player.stamina=80;b.player.recoveryReserved=0; b.player.actions=[];
check(r.reserve(b,"player","guard"),"enhanced stamina supports reservation");
const st=b.player.stamina;check(!!r.undoReservation(b,"player")&&b.player.stamina>st&&b.player.stamina>12,"undo does not clamp enlarged stamina");
check(finalBurnRecovery(b.player,null).gain>2,"boosted recovery uses enlarged stamina");
const reset=setup();check(reset.grid.finalBurn.used.length===0&&reset.player.finalBurnPower===1&&!finalBurnComplete(reset),"restart restores all options");
const other=H(html,{...bridge,c:11,event:["巨大魔法機械",145,"メイジ",1,"last"]});const x=other.r.createBattle(true,{},{});other.initializeFinalBurn(x);check(!x.grid.finalBurn,"unrelated battle unaffected");
const real=setup();real.enemy.actions=[];real.player.actions=[];r.reserve(real,"enemy","fire",undefined,"player");
while(real.tick<3&&real.phase==="running")r.advanceBattle(real);
console.log("Actual unburnt",real.phase,real.outcome,real.player.hp,real.events.slice(0,5));
check(real.phase==="finished"&&real.outcome==="敗北","real rules: unburnt opening lethal");
const real2=setup();for(const id of [...ids].sort((a,b)=>finalBurnWeight(b)-finalBurnWeight(a)).slice(0,12))commitFinalBurn(real2,id);real2.enemy.actions=[];real2.player.actions=[];r.reserve(real2,"enemy","fire",undefined,"player");while(real2.tick<3&&real2.phase==="running")r.advanceBattle(real2);
console.log("Actual twelve burns",real2.phase,real2.player.hp,real2.player.maxHp,real2.events.slice(0,5));
check(real2.phase==="running"&&real2.player.hp>0,"real rules: twelve higher-weight opening burns survive torrent");
console.log(checks+" final burn assertions passed.");
const full=setup();full.enemy.actions=[];full.player.actions=[];
for(let i=0;i<5;i++)commitFinalBurn(full,ids[i]);
function waitEnemy(){if(!full.enemy.actions.length)r.reserve(full,"enemy","wait");}
for(let i=5;i<25;i++){waitEnemy();r.advanceBattle(full);if(i<24)commitFinalBurn(full,ids[i]);}
full.enemy.hp=1;full.player.actions=[];full.enemy.actions=[];
r.reserve(full,"player","quick",undefined,"enemy");waitEnemy();r.advanceBattle(full);
check(full.enemy.hp===1&&full.phase==="running","actual grid damage cannot finish before Rain");
check(!!commitFinalBurn(full,"rain"),"actual battle accepts Rain after all others");
full.player.actions=[];full.enemy.actions=[];
r.reserve(full,"player","quick",undefined,"enemy");waitEnemy();r.advanceBattle(full);
check(full.enemy.hp===1&&full.phase==="running"&&full.grid.finalBiteReady&&full.grid.finalSpeechTick===full.tick&&full.grid.finalWear.score===16,"normal lethal hit starts surge from 1 HP and unlocks final choices");
full.enemy.hp=500; // the interactive surge narration raises HP, then freezes when advanced.
check(r.canReserve(full,"player","finalFight")&&!r.canReserve(full,"player","finalBite")&&!r.canReserve(full,"player","quick"),"only 戦う available before final rush");
check(r.reserve(full,"player","finalFight",undefined,"enemy"),"manually reserve 戦う");
r.advanceBattle(full);r.advanceBattle(full);check(full.enemy.hp===500&&full.phase==="running","戦う waits two turns, surge stops at the chosen HP");
r.advanceBattle(full);check(full.phase==="running"&&full.enemy.hp===1&&full.player.hp===1&&full.player.stamina===0&&full.enemy.stamina===0&&full.grid.finalRushTick===full.tick&&!full.grid.finalBiteTick,"戦う resolves into rush, both exhausted and no victory");
check(r.canReserve(full,"player","finalBite")&&r.reserve(full,"player","finalBite",undefined,"enemy"),"食らいつく requires explicit manual selection after rush");r.advanceBattle(full);r.advanceBattle(full);check(full.player.hp===1&&full.enemy.hp===1&&full.player.stamina===0&&full.enemy.stamina===0&&full.phase==="running","exhaustion remains without recovery before second bite");r.advanceBattle(full);check(full.enemy.hp===0&&full.outcome==="勝利"&&full.grid.finalBiteTick===full.tick,"only the second bite wins on third slot");
const sixBridge={giftAvailable:true,c:13,event:["六幹部",32,"メイジ",6,"six"]};
const sx=H(html,sixBridge),rr=sx.r,gg=sx.g;
function sixSetup(auto=false){if(!gg.FOE_SIDES.includes("enemy5"))gg.FOE_SIDES.push("enemy5","enemy6");
 const z=rr.createBattle(true,{}, {players:1,enemies:4,columns:5,rows:5,automatic:{player:auto}});z.player.hp=z.player.maxHp=310;z.enemy5=structuredClone(z.enemy);z.enemy6=structuredClone(z.enemy);z.grid.enemy5={x:2,y:1};z.grid.enemy6={x:2,y:3};z.grid.manualEnemySides=[];gg.settleGridSpawnsOrFallback(z);
 for(const id of gg.FOE_SIDES)if(z[id])z[id].hp=z[id].maxHp=32;z.grid.enemyName="六幹部";sx.initializeFinalBurn(z);rr.startBattle(z);return z;}
const sixInitial=sixSetup();check(sixInitial.player.hp===310&&sixInitial.player.maxHp===310,"six: Mage starts at 310");
check(gg.FOE_SIDES.map(id=>sixInitial[id]?.maxHp).join(",")==="180,155,210,165,190,160","six: six distinct high HP enemies");
const mixed=sixSetup();for(const id of ["ep01","ep02","ep03","ep04","ear"]){mixed.player.hp-=10;const before=mixed.player.hp,cap=mixed.player.maxHp;sx.commitFinalBurn(mixed,id);check(mixed.player.hp-before===mixed.player.maxHp-cap,"six: current HP gains exactly the maximum increase "+id);}
check(mixed.player.maxHp===Math.round(310*sx.finalBurnWeight("ep01")**4*sx.finalBurnWeight("ear"))&&mixed.player.hp===mixed.player.maxHp-50,"six: four episodes and one sense yield approximately HP 500, preserve 50 damage");
const raw={from:"player",to:"enemy",damage:20,multiplier:1};sx.applyFinalBurnHits(mixed,[raw]);check(raw.damage===Math.round(20*sx.finalBurnWeight("ep01")**4*sx.finalBurnWeight("ear")*4.25),"six: offensive scaling catches up with executives");
const sixTest=sixSetup();check(sixTest.grid.finalBurn.allowed.length===14&&!sx.finalBurnCanChoose(sixTest,"rain")&&!sx.finalBurnCanChoose(sixTest,"roza"),"six: only episodes and senses allowed");
for(const id of ["ep01","ep02","ear","vision","balance"])check(!!sx.commitFinalBurn(sixTest,id),"six burn "+id);
sixTest.tick++;
check(!sx.finalBurnCanChoose(sixTest,"ep03")&&!sx.commitFinalBurn(sixTest,"ep03"),"six rejects sixth even after new turn");
check(sixTest.events.some(e=>e.includes("……これ以上、失うことはできない")),"six fifth burn refusal line");
const foeHit={from:"player",to:"enemy2",damage:12,multiplier:1};check(!sx.applyFinalBurnHits(sixTest,[foeHit])&&foeHit.damage>12,"six boosted attack on second enemy, no final HP lock");
const carried=H(html,{...bridge,burnedChoices:[...sixTest.grid.finalBurn.used]});
const cb=carried.r.createBattle(true,{}, {players:1,enemies:1});cb.player.hp=cb.player.maxHp=220;cb.enemy.hp=cb.enemy.maxHp=145;carried.initializeFinalBurn(cb);carried.r.startBattle(cb);
check(cb.grid.finalBurn.used.length===5&&cb.grid.finalBurn.used.includes("ear")&&cb.player.maxHp===Math.round(220*sixTest.player.finalBurnPower),"same sacrifice state, senses and compounded power carried across battle");
check(!carried.finalBurnCanChoose(cb,"ep01")&&carried.finalBurnCanChoose(cb,"roza"),"carried episodes locked; people newly unlocked");
for(const count of [0,3,5]){
 let z=sixSetup(true);
 for(const id of ["ear","vision","balance","ep01","ep02"].slice(0,count))sx.commitFinalBurn(z,id);
 while(z.tick<160&&z.phase==="running"){rr.prepareInterruptAI(z);rr.advanceBattle(z)}
 console.log("SIX AI",count,z.phase,z.outcome,"ticks",z.tick,"hp",z.player.hp,"enemies left",gg.FOE_SIDES.filter(id=>z[id]?.hp>0).length);if(count===0)check(z.outcome==="敗北","six without sacrifices loses under CPU trial");else check(z.player.hp>0&&gg.FOE_SIDES.filter(id=>z[id]?.hp>0).length<6,"six with "+count+" sacrifices survives and defeats multiple enemies under CPU trial");
}

const tiltMage=sx.finalTiltMageCamera({width:350,height:350,viewportWidth:350,viewportHeight:350,columns:5,rows:5,player:{x:0,y:4}});check(tiltMage.scale>1.6&&tiltMage.x<0&&Math.abs(tiltMage.y)<.01,"final tilt follows Mage and magnifies 3x3 rather than fitting both");
const all=sixSetup();const candidates=all.grid.finalBurn.allowed;for(const id of candidates){const fresh=sixSetup();check(!!sx.commitFinalBurn(fresh,id),"all 14 eligible individually: "+id);}for(const id of candidates.slice(-5))check(!!sx.commitFinalBurn(all,id),"five selectable within same turn: "+id);check(all.grid.finalBurn.used.length===5&&!sx.finalBurnCanChoose(all,"rain")&&!sx.commitFinalBurn(all,candidates[0]),"limit five; no people and no sixth");
check(sx.burnLossMessage(sx.FINAL_BURNS.find(c=>c.id==="ep04"))==="メイジは勇気の意味を失った。","courage loss wording");
for(const choice of sx.FINAL_BURNS){check(sx.burnBeforeMessage(choice).length>0&&sx.burnBeforeMessage(choice)!==sx.burnLossMessage(choice),"separate before/after messages: "+choice.id);}
const gift=sixSetup();gift.tick=6;for(const side of gg.FOE_SIDES.filter(id=>gift[id])){gift[side].actions=[];rr.reserve(gift,side,"quick",undefined,"player");}
check(sx.canUseRozaGift(gift),"gift available midfight");const held=sx.useRozaGift(gift);check(held.length===5&&gift.enemy.giftStunUntil===undefined,"only five executives stunned");check(held.every(id=>gift[id].actions.length===0&&gift[id].giftStunUntil===16),"existing reservations cancelled, 10 slots");check(gift.giftReaction.line==="こんなカスみたいな兵器ッ！"&&gift.events.some(e=>e.includes(gift.giftReaction.line)),"six: opponent reaction line");check(!sx.canUseRozaGift(gift),"single use");for(let i=6;i<16;i++){gift.tick=i;check(held.every(id=>!rr.canReserve(gift,id,"wait")),"hard stun tick "+i);}
gift.tick=16;check(held.every(id=>rr.canReserve(gift,id,"wait")),"after 10 slots, actions available again");
const fx=H(html,{...bridge,giftAvailable:true});const finalGift=fx.r.createBattle(true,{}, {players:1,enemies:1,columns:5,rows:5});finalGift.player.hp=finalGift.player.maxHp=220;finalGift.enemy.hp=finalGift.enemy.maxHp=145;fx.initializeFinalBurn(finalGift);fx.r.startBattle(finalGift);finalGift.tick=7;const beforeGiftHp=finalGift.enemy.hp;check(fx.canUseRozaGift(finalGift),"unspent gift available against Algenon");check(fx.useRozaGift(finalGift).length===1&&finalGift.enemy.giftStunUntil===12&&finalGift.enemy.hp===beforeGiftHp&&finalGift.giftReaction.line==="……！","Algenon reacts and is stunned five turns, no damage");for(let i=7;i<12;i++){finalGift.tick=i;check(!fx.r.canReserve(finalGift,"enemy","wait"),"Algenon hard stun tick "+i);}finalGift.tick=12;check(fx.r.canReserve(finalGift,"enemy","wait")&&!fx.canUseRozaGift(finalGift),"Algenon recovers after five, gift only once");
const spent=H(html,{...bridge,giftAvailable:false});check(!spent.canUseRozaGift(finalGift),"spent gift not restored");
// Check every distinct actor pair on the seven by three final battle field on three viewport ratios.
for(const [width,height,viewportWidth,viewportHeight] of [[360,165,360,165],[600,400,600,400],[320,140,320,140]]){
 const columns=7,rows=3,k=Math.SQRT1_2,oldScale=Math.min(1,viewportWidth/((width+height)*k),viewportHeight/((width+height)*k))*.95;
 let maxZoom=0;
 for(let x=0;x<columns;x++)for(let y=0;y<rows;y++)for(let x2=0;x2<columns;x2++)for(let y2=0;y2<rows;y2++){
  if(x===x2&&y===y2)continue;
  const player={x,y},enemy={x:x2,y:y2};
  const c=sx.finalTiltCamera({width,height,viewportWidth,viewportHeight,columns,rows,player,enemy});
  for(const p of [player,enemy]){
   const px=(p.x+.5)*width/columns-width/2,py=(p.y+.5)*height/rows-height/2;
   const bx=(px-py)*k*c.scale-c.x,by=(px+py)*k*c.scale-c.y,ext=(width/columns+height/rows)*k*c.scale/2;
   if(Math.abs(bx)+ext>viewportWidth/2+.001||Math.abs(by)+ext>viewportHeight/2+.001)throw Error("actor clipped");
  }
  if(Math.abs(x-x2)+Math.abs(y-y2)===1)maxZoom=Math.max(maxZoom,c.scale/oldScale);
 }
 check(maxZoom>2,"tilt camera keeps both fighters in frame and magnifies adjacent positions "+width+"x"+height);
}
const rainBridge={c:11,event:["巨大魔法機械",135,"レイン,那由多,ロザ",1],rainFinale:true,scenarioTitle:"私たちの世界",nayutaTrained:true};
const rx=H(html,rainBridge),R=rx.r,G=rx.g;
function groundBossSetup(){const z=R.createBattle(true,{}, {players:3,enemies:1,columns:7,rows:5,automatic:{player:false,ally:false,ally2:false},manualEnemySides:["enemy"]});z.grid.player={x:1,y:2};z.grid.ally={x:1,y:1};z.grid.ally2={x:2,y:2};z.grid.enemy={x:3,y:1,span:3};z.grid.elevation=Array.from({length:5},()=>Array(7).fill(0));z.player.hp=z.player.maxHp=105;z.ally.hp=z.ally.maxHp=90;z.ally2.hp=z.ally2.maxHp=90;rx.initializeRainFinalBattle(z);return z;}
const gb=groundBossSetup();check(gb.enemy.hp===920&&gb.enemy.stamina===12&&gb.grid.rainFinalDefense.shield===40&&gb.grid.rainFinalDefense.barrier===40,"ground finale: stronger HP, stamina and two defenses");
const otherRain=H(html,{...rainBridge,rainFinale:false});const ox=otherRain.r.createBattle(true,{}, {players:3,enemies:1});otherRain.initializeRainFinalBattle(ox);check(!ox.grid.rainFinalDefense&&ox.enemy.hp===100,"ground boss tuning does not leak to other modes");
check(rx.characterCommand("巨大魔法機械","fire",R.COMMANDS.fire,"enemy").damage===57,"ground boss fire strengthened");
check(rx.characterCommand("巨大魔法機械","heavy",R.COMMANDS.heavy,"enemy").damage===53,"ground boss heavy strengthened");
function tripleHits(tick,analyzed=true){return [{from:"player",to:"enemy",tick,damage:analyzed?56:28,rainCoreOwnDamage:analyzed?56:undefined,analyzed,attack:{id:"heavy",color:"blue"},multiplier:1},{from:"ally2",to:"enemy",tick,damage:analyzed?16:8,attack:{id:"heavy",color:"blue"},multiplier:1},{from:"ally",to:"enemy",tick,damage:analyzed?132:66,attack:{id:"fire",color:"red"},multiplier:1}]}
const actions={player:{commandId:"heavy"},ally:{commandId:"fire"},ally2:{commandId:"heavy"}};
const trial=groundBossSetup(),tr=tripleHits(13);
trial.grid.teamCombos=[{tick:13,to:"enemy",from:["player","ally2","ally"],bonus:40}];tr[0].comboBonus=40;tr[0].damage+=40;
R.rainFinalDefense(trial,tr,actions,13);
check(tr.map(hit=>hit.from).join(",")==="ally,ally2,player"&&trial.grid.rainTriple.multiplier===3,"actual triple ordered Nayuta Roza Rain and 3x");
check(trial.grid.teamCombos.length===0,"triple replaces generic bonus without double counting");
check(trial.grid.rainFinalDefense.shield===0&&trial.grid.rainFinalDefense.barrier===0&&tr[2].damage===168,"same slot opens both defenses before core shot");
check(trial.grid.rainFinalQuotes.some(q=>q.speaker==="ロザ"&&q.line==="ガラ空きになったぞ！レイン！決めてくれーーッ！"),"Roza quote for actual heavy");
const notTriple=groundBossSetup();const insufficient=tripleHits(2).filter(h=>h.from!=="ally2");R.rainFinalDefense(notTriple,insufficient,actions,2);check(!notTriple.grid.rainTriple,"two attackers never receive triple multiplier");
const fin=groundBossSetup();fin.enemy.hp=310;const finalHits=tripleHits(13);R.rainFinalDefense(fin,finalHits,actions,13);check(fin.grid.rainFinalDefense.finished?.chain===true&&fin.grid.rainFinalDefense.finished.damage===112&&finalHits.at(-1).from==="player","triple precedes exact doubled Blood Analyzer Core Shot finisher");
// Exercise actual reservations and damage resolver, including queued analyzed party strikes.
const live=groundBossSetup();check(R.reserve(live,"player","analyzer",undefined,"enemy"),"reserve Blood Tear Analyzer");R.startBattle(live);
while(live.tick<5)R.advanceBattle(live);
check(R.reserve(live,"ally","fire",undefined,"enemy"),"reserve Nayuta's nine-flame strike for tick 13");
while(live.tick<10)R.advanceBattle(live);
check(R.reserve(live,"player","heavy",undefined,"enemy"),"reserve analyzed Core Shot for tick 13");
while(live.tick<12)R.advanceBattle(live);
check(R.reserve(live,"ally2","heavy",undefined,"enemy"),"reserve Roza's Instant Life Flash for tick 13");
R.advanceBattle(live);
console.log("ground actual",live.tick,live.enemy.hp,live.grid.rainTriple,live.grid.rainFinalQuotes,live.events.slice(0,8));
check(live.grid.rainTriple?.tick===13&&live.grid.rainTriple.order.map(x=>x.side).join(",")==="ally,ally2,player","actual three simultaneous reservations resolve in requested order");
check(live.grid.rainFinalQuotes.some(q=>q.line==="ロザ！つないで！")&&live.grid.rainFinalQuotes.some(q=>q.line==="ガラ空きになったぞ！レイン！決めてくれーーッ！"),"actual chained skill dialogue both appear");

const wearLevelFn=new Function(html.match(/function mageWearLevel\(score\)\{[^}]+\}/)[0]+";return mageWearLevel")();check([0,1,4,5,8,9,12,13,16,99].map(wearLevelFn).join(",")==="0,1,1,2,2,3,3,4,4,4","five cut-in damage stages, clamped at stage four");

check(!html.includes("焚べる前：")&&!html.includes("焚べた後："),"sacrifice captions contain no explicit before/after labels");

const patze=FINAL_BURNS.find(x=>x.id==="patze");check(patze&&patze.lost.join()==="パッツェ"&&!FINAL_BURNS.find(x=>x.id==="ep08").lost&&!FINAL_BURNS.find(x=>x.id==="ep10").lost,"Patze person memory independent of episode, shared lost-name marker");
const mem=setup();check(commitFinalBurn(mem,"patze")&&finalBurnState(mem).used.includes("patze")&&!finalBurnState(mem).used.includes("ep08")&&!finalBurnState(mem).used.includes("ep10"),"burning Patze does not silently consume episode memories");

check(art.burnBeforeMessage(FINAL_BURNS.find(x=>x.id==="nayuta"))==="かつて敵だった少女が、同じ食卓に座っていた。"&&art.burnAfterMessage(FINAL_BURNS.find(x=>x.id==="nayuta"))==="彼女はかんざしを大切にしていた。","author Nayuta after line with farewell animation");

const jess=FINAL_BURNS.find(x=>x.id==="jessica"),family=FINAL_BURNS.find(x=>x.id==="ange-mei-koro");check(art.burnBeforeMessage(jess)==="何も分からなかった私に、戦い方を教えてくれた。"&&art.burnAfterMessage(jess)==="彼女は戦士としての見本だった。","author Jessica text with new post-sacrifice message");check(art.burnBeforeMessage(family)==="姉妹の笑顔と、小さな犬の鳴き声。私たちの日常を作ってくれた。"&&art.burnAfterMessage(family)==="もう、何も思い出せない。","author Ange Mei Koro exact before/after");

const hellor=FINAL_BURNS.find(x=>x.id==="hellor"),nanashi=FINAL_BURNS.find(x=>x.id==="nanashi"),algenon=FINAL_BURNS.find(x=>x.id==="algenon");
check(art.burnBeforeMessage(hellor)==="仲間を脅かし、私たちの前に立ちはだかった男。"&&art.burnAfterMessage(hellor)==="あの男の顔が、記憶の中で崩れていく。","author Hellor exact before/after");
check(art.burnBeforeMessage(nanashi)==="強敵だった。私と同じ、作られた男。"&&art.burnAfterMessage(nanashi)==="この男と私、何が違うのだろう。","author Nanashi exact before/after");
check(art.burnBeforeMessage(algenon)==="今、私の眼前に立つ者の名。"&&art.burnAfterMessage(algenon)==="名前はいらない。倒すべき相手。","author Algenon exact before/after");

const pp=FINAL_BURNS.find(x=>x.id==="patze"),pb=setup(),pr=setup(),pe=setup(),pu=setup();
check(art.burnBeforeMessage(pp,pb)==="私たちの、娘。"&&art.burnAfterMessage(pp)==="にっこりと笑い消えていった。","author exact Patze before/after");
commitFinalBurn(pr,"roza");commitFinalBurn(pe,"ep08");commitFinalBurn(pu,"ep07");
check(art.burnBeforeMessage(pp,pr)==="誰かが、私たちの娘のようだと言っていた。"&&art.burnBeforeMessage(pp,pe)==="ロザが、彼女は私とレインの娘のようだと言っていた。","Patze before distinguishes Roza loss and happiness loss");
check(art.burnBeforeMessage(pp,pu)==="私たちの、娘。","unrelated episode does not change Patze before");

commitFinalBurn(pe,"roza");check(art.burnBeforeMessage(pp,pe)==="誰かが、私たちの娘のようだと言っていた。","Patze Roza-loss wording takes precedence when both memories are lost");

const lastRain=setup();for(const id of ids)commitFinalBurn(lastRain,id);check(art.burnBeforeMessage(spec,lastRain)==="レイン。忘れたくない。","last Rain wording takes precedence over loss of name");const earlyRain=setup();commitFinalBurn(earlyRain,"patze");check(art.burnBeforeMessage(spec,earlyRain)==="初めて私を名前で呼んでくれた人。……レイン。","earlier Rain wording stays intact");

check(art.burnDisplayCount(lastRain)==="24/25"&&art.burnDisplayCount(b)==="0/0","UI counts reset to zero only after all memories, mechanics preserve 25");
check(art.emptyMemoryMessage(true)==="私には忘れてはならないものがあった気がする"&&art.emptyMemoryMessage(false)==="まだ、火に焚べる記憶がない","first empty screen differs from reopened empty screen");
check(html.includes('preview.replaceChildren();preview.removeAttribute("data-ash")')&&html.includes('const empty=finalBurnComplete(battle)&&!burning'),"blank final display only after last animation");
check(html.includes('(!empty&&!FINAL_BURNS.some(x=>finalBurnCanChoose(battle,x.id)))'),"burn command remains selectable after memory erasure");

const forgetGift=H(html,{...bridge,giftAvailable:true}),fg=forgetGift.r.createBattle(true,{}, {players:1,enemies:1,columns:5,rows:5});forgetGift.initializeFinalBurn(fg);forgetGift.r.startBattle(fg);
check(forgetGift.rozaGiftName(fg)==="ロザの餞別","gift name remembers Roza initially");forgetGift.commitFinalBurn(fg,"roza");
check(forgetGift.rozaGiftName(fg)==="スタングレネード"&&forgetGift.rozaGiftName(fg,true)==="スタングレネード","gift loses Roza name after sacrifice");
check(forgetGift.canUseRozaGift(fg),"stun still available after Roza loss");const beforeFG=fg.enemy.hp;forgetGift.useRozaGift(fg);check(fg.gift&&fg.enemy.giftStunUntil===5&&fg.enemy.hp===beforeFG&&fg.giftReaction.effect==="スタングレネード！ アルゲノンが5ターン怯んだ。","renamed grenade retains original effect and use");

check(html.includes('rozaGiftButton.hidden=finished||!bridge.giftAvailable||!!algenonBurnUI?.isOpen()')&&html.includes('&&!giftDialog?.open&&!algenonBurnUI?.isOpen()'),"stun grenade hidden and unavailable while burn modal open");
check(html.includes('cursor=0;refresh();dialog.showModal();showIntro();scroll.scrollTop=0;render();'),"open modal rerenders external gift controls immediately");

const riri=FINAL_BURNS.find(x=>x.id==="riri");check(art.burnBeforeMessage(riri)==="レインを守ってくれた男。彼が死んだ日、私は生まれた。"&&art.burnAfterMessage(riri)==="私は彼をまた殺すのか。","Riri exact messages");check(art.finalBurnCanChoose(setup(),"riri"),"Riri selectable freely in the final duel");check(art.finalBurnWeight("rain")>art.finalBurnWeight("riri")&&art.finalBurnWeight("riri")>art.finalBurnWeight("roza"),"Riri high, Rain highest");const lostNamesBattle=setup();check(art.forgottenFighterName(lostNamesBattle,"player")===null&&art.forgottenFighterName(lostNamesBattle,"enemy")===null,"normal names before loss");commitFinalBurn(lostNamesBattle,"algenon");check(art.forgottenFighterName(lostNamesBattle,"enemy")==="Unknown"&&art.forgottenFighterName(lostNamesBattle,"player")===null,"only Algenon renamed after loss");commitFinalBurn(lostNamesBattle,"ep01");check(art.forgottenFighterName(lostNamesBattle,"player")==="[Null]"&&art.burnBeforeMessage(spec,lostNamesBattle)==="初めて私を名前で呼んでくれた人。……私の名前は……","Mage name lost and Rain message changes");check(art.forgottenCombatText(lostNamesBattle,"メイジがアルゲノンに攻撃") === "[Null]がUnknownに攻撃","combat display conversion");check(art.actorName("player")==="メイジ"&&art.actorName("enemy")==="アルゲノン","mechanical identities stay unchanged");check(!art.finalBurnCanChoose(lastRain,"riri")&&art.finalBurnCanChoose(lastRain,"rain"),"Riri consumed, Rain last");

check(html.includes('heading.textContent="炎のさだめ　"+(forgottenFighterName(battle,"player")||"["+fighterName(battle,"player")+"]")'),"memory heading uses live forgotten name");

const scarfBattle=setup();check(art.scarfRecognition(scarfBattle)==="赤いマフラー","scarf recognized before EP02");commitFinalBurn(scarfBattle,"ep02");check(art.scarfRecognition(scarfBattle)==="バリア装置"&&art.forgottenCombatText(scarfBattle,"赤いマフラーを使った")==="バリア装置を使った","after compassion loss only barrier device");check(art.burnAfterMessage(FINAL_BURNS.find(x=>x.id==="ep02"))==="メイジは思いやりの意味を失った。\nバリア装置。それ以上のものではない。","EP02 keeps loss statement followed by recognition");

check(html.includes('#roza-gift[data-long-label] .gift-label{font-size:clamp(8px,calc(100cqi / 8.4),11px)}')&&html.includes('overflow-wrap:anywhere')&&html.includes('rozaGiftButton.firstElementChild.textContent=label'),"gift label fits width and wraps rather than overflowing");

check(Math.abs(finalBurnWeight("rain")-20/(1.07**11*1.10**3*1.17**6*1.23**3))<1e-12,"Rain retains original pre-Riri multiplier");check(FINAL_BURNS.reduce((p,c)=>p*finalBurnWeight(c.id),1)>19.999999999&&FINAL_BURNS.reduce((p,c)=>p*finalBurnWeight(c.id),1)<20.000000001,"actual multiplication of all 25 weights remains 20");check(!sx.finalBurnCanChoose(sixSetup(),"riri"),"Six executives still forbid person memories");

check(html.includes("const occupant = forgottenFighterName(battle,id) ??"),"grid occupancy display uses forgotten name before ordinary enemy labels");

check(art.forgottenCombatText(lostNamesBattle,"メイジ MAGE ［メイジ］ [M-AGE]") === "[Null] [Null] [Null] [Null]","all Japanese/English name variants converted without duplicate brackets");check(art.forgottenCombatText(setup(),"メイジ MAGE")==="メイジ MAGE","fresh battle names stay unchanged");

check(art.forgottenCombatText(lostNamesBattle,"IMAGE MAGE")==="IMAGE [Null]","English name replacement does not change unrelated words");

check(html.includes("applyForgottenLabels(battle,dialog);"),"burn animation card and captions refresh forgotten names immediately");

const priorLoss=setup();priorLoss.phase="finished";priorLoss.outcome="敗北";check(art.finalBurnRetryCheckpoint(priorLoss)===null,"defeat before Rain uses ordinary retry");const checkpointBattle=setup();for(const id of ids)commitFinalBurn(checkpointBattle,id);commitFinalBurn(checkpointBattle,"rain");check(art.finalBurnRetryCheckpoint(checkpointBattle)===null,"no checkpoint before actual defeat");checkpointBattle.phase="finished";checkpointBattle.outcome="勝利";check(art.finalBurnRetryCheckpoint(checkpointBattle)===null,"victory is not a retry checkpoint");checkpointBattle.outcome="敗北";let saved=0,counts=[],retryBridge={...bridge,burnedChoices:[],saveFinalBurnRetryCount(n){counts.push(n)},saveFinalBurnRetry(c){saved++;check(c.used.length===24&&!c.used.includes("rain")&&!c.lost.includes("レイン"),"checkpoint restores Rain only")}};check(!art.rememberFinalBurnRetry(checkpointBattle,retryBridge)&&!art.rememberFinalBurnRetry(checkpointBattle,retryBridge)&&saved===0&&counts.join()==="1"&&retryBridge.burnedChoices.length===0,"first qualifying defeat counts exactly once, ordinary second attempt");const secondLoss=setup();for(const id of ids)commitFinalBurn(secondLoss,id);commitFinalBurn(secondLoss,"rain");secondLoss.phase="finished";secondLoss.outcome="敗北";check(art.rememberFinalBurnRetry(secondLoss,retryBridge)&&art.rememberFinalBurnRetry(secondLoss,retryBridge)&&saved===1&&counts.join()==="1,2","second qualifying defeat saves checkpoint exactly once for third attempt");const retryEngine=H(html,retryBridge);const retryBattle=retryEngine.r.createBattle(true,{}, {players:1,enemies:1});retryBattle.player.hp=retryBattle.player.maxHp=220;retryBattle.enemy.hp=retryBattle.enemy.maxHp=145;retryEngine.initializeFinalBurn(retryBattle);retryEngine.r.startBattle(retryBattle);check(retryBattle.grid.finalBurn.used.length===24&&retryBattle.player.hp===Math.round(220*20/finalBurnWeight("rain"))&&retryBattle.enemy.hp===1800,"retry restarts duel with full boosted HP and full boss");check(retryEngine.finalBurnCanChoose(retryBattle,"rain")&&retryEngine.commitFinalBurn(retryBattle,"rain")&&retryEngine.finalBurnComplete(retryBattle)&&retryBattle.player.finalBurnPower===20,"only Rain remains and can be re-burned");

check(html.includes("if(restoredLastMemory)launch();"),"third-attempt battle opens the memory selection via standard launch");

check(html.includes('bossArt.src=new URL(ALGENON_SPEECH_ART,location.href).href')&&!html.includes('const bossArt=cutinArt("アルゲノン")'),"high resolution portrait replaces procedural vector");check(html.includes('if(entry.biteOnly){bite();return;}if(entry.rushOnly){rush();return;}')&&html.includes('stage.dataset.moment="rush-aftermath"'),"rush returns to battle, second manually chosen bite starts separate cinematic");

check(art.ALGENON_FINAL_SPEECH[0]==="Unknownのエネルギー出力が増大していく……！"&&art.ALGENON_FINAL_SPEECH[1].startsWith("昔昔"),"energy-rising narration precedes original final speech");check(html.includes('name.hidden=surge'),"narration is not attributed to Unknown as dialogue");

const surgeFn=new Function(html.match(/function algenonSurgeHP[^\n]+/)[0]+";return algenonSurgeHP")();check(surgeFn(0,1,1800)===1&&surgeFn(850,1,1800)===500&&surgeFn(1850,1,1800)===580&&surgeFn(18000,1,1800)===1800,"integer count reaches 500 quickly and full HP only if left waiting");check(html.includes("data-final-rush-battered")&&html.includes("final-rush-worn"),"actual grid shows battered sprites after the rush");

check(html.includes('finalFight: { name:"戦う"')&&html.includes('finalBite: { name:"食らいつく"'),"distinct first and second player-facing commands");

check(html.includes('stage.dataset.moment!=="energy-surge"')&&html.includes('battle.enemy.hp=value')&&html.includes('if(value>=mark)next.disabled=false'),"surge updates actual HP, unlocks next at 500, stops on advancing");

check(html.includes('const rushBattered=!!finalBurnState(battle)?.duel')&&!html.includes('const rushBattered=finalDuel')&&!html.includes('unit.rushWorn.style.backgroundImage=`url("${new URL(ALGENON_RUSH_ATLAS'),"grid-motion factory uses shared battle state and local asset path, never entry-only variables");

const near=setup();for(const id of ids)commitFinalBurn(near,id);commitFinalBurn(near,"rain");near.enemy.hp=240;check(art.finalDuelNearFinish(near),"one ordinary attack of 20x power triggers finale before actual zero HP");near.enemy.hp=241;check(!art.finalDuelNearFinish(near),"above one-hit threshold ordinary combat continues");near.grid.roundHits=[{from:"player",to:"enemy",damage:520}];near.enemy.hp=500;check(art.finalDuelNearFinish(near),"one more attack matching actual previous damage is sufficient");const beforeAll=setup();beforeAll.enemy.hp=1;check(!art.finalDuelNearFinish(beforeAll),"all memories still required before final sequence");

check(retryEngine.burnBeforeMessage(spec,{grid:{finalBurn:{used:retryBridge.burnedChoices}}})==="レイン。忘れたくない。","third-attempt checkpoint also restores the exact final Rain wording");

check(html.includes("ALGENON_RUSH_CHOREOGRAPHY")&&html.includes("mage-rush-strikes.webp")&&html.includes("mage-rush-transitions.webp")&&html.includes("algenon-rush-variety.webp"),"distinct enriched motion assets are wired into final cinematic");

check(html.includes('intro.textContent="人間性を火に焚べて、力に変えろ"')&&html.includes("dialog.showModal();showIntro();")&&html.includes("introTimer=setTimeout(hideIntro,1950)")&&html.includes("if(finalBurnComplete(battle))return;intro.hidden=false"),"temporary burn opening line without punctuation; does not appear on final empty memory screen");

check(!html.includes("finalBurnWeight(chosen.id).toFixed(2)")&&!html.includes("nextPower.toFixed(2)")&&html.includes("攻防・HP・ST ×${power.toFixed(2)}")&&html.includes("finalBurnFactor(f.used).toFixed(2)"),"no individual or projected multiplier leak; actual cumulative stays visible");

check((html.match(/algenon-final-bite-balanced-1227\.webp\?v=1227/g)||[]).length===2,"style-consistent final bite artwork is preloaded and used at the last manual hit");

const supplySource=html.slice(html.indexOf("const supplyRules=(()=>"),html.indexOf("const finalSupplyEnabled="));
const supplyAPI=new Function("PARTY_SIDES",supplySource+";return supplyRules")(["player","ally1","ally2","ally3"]);
const supplyFixture=(tick,damaged=true)=>({phase:"running",tick,grid:{player:{},ally1:{},ally2:{},ally3:{retired:true}},enemy:{hp:900,maxHp:1000},player:{hp:damaged?30:100,maxHp:100,stamina:damaged?2:12},ally1:{hp:damaged?45:120,maxHp:120,stamina:damaged?4:12},ally2:{hp:damaged?0:100,maxHp:damaged?101:100,stamina:damaged?0:12,actions:[{end:17}],recoveryReserved:4},ally3:{hp:50,maxHp:100,stamina:1}});
check(supplyAPI.resolve(supplyFixture(8),12)===null,"Rain support starts no earlier than turn 9");
const support=supplyFixture(9),delivery=supplyAPI.resolve(support,12);
check(delivery.hp===196&&delivery.stamina===30&&support.player.hp===100&&support.player.stamina===12&&support.ally1.hp===120&&support.ally1.stamina===12,"Ange Mei Koro full HP/ST recovery for active living party");
check(support.ally2.hp===51&&support.ally2.stamina===12&&support.ally2.actions.length===0&&support.ally2.recoveryReserved===0&&delivery.received.find(x=>x.side==="ally2").revived&&support.ally3.hp===50&&supplyAPI.resolve(support,12)===null,"downed character revives at half HP and full stamina; retired not revived; fires once");
check(supplyAPI.resolve(supplyFixture(15,false),12)===null&&supplyAPI.resolve(supplyFixture(16,false),12)!==null,"late unconditional fallback at turn 16");
check(html.includes('sprite("コロ","rescue-koro.webp"')&&html.includes('["コロ","ワン！"]')&&html.includes("アンジェ・メイ・コロの補給"),"Koro sprite arrives with Ange and Mei and dog line is attributed correctly");

for(const manual of ["player","ally","ally2"]){
 const z=groundBossSetup();
 for(const s of ["player","ally","ally2"])z[s].automatic=s!==manual;
 if(manual==="player")check(R.reserve(z,"player","analyzer",undefined,"enemy"),"manual Rain analyzer reserved");
 R.startBattle(z);
 let planned=null,booked=false;
 const id=manual==="ally"?"fire":"heavy",impact=manual==="ally"?8:manual==="ally2"?1:3;
 for(let i=0;i<30;i++){
  const p=z.grid.rainChainPlan;
  if(p?.tick>z.tick&&p.tick-z.tick===impact&&!booked){planned=p.tick;check(R.reserve(z,manual,id,undefined,"enemy"),"manual "+manual+" can join visible CPU chain");booked=true;}
  R.advanceBattle(z);
  if(z.grid.rainTriple&&z.grid.rainTriple.tick===planned)break;
 }
 check(booked&&z.grid.rainTriple?.tick===planned&&z.grid.rainTriple.order.map(x=>x.side).join(",")==="ally,ally2,player","CPU pair coordinates with "+manual+" in real battle");
}
const noAssist=groundBossSetup();R.startBattle(noAssist);R.advanceBattle(noAssist);check(!noAssist.grid.rainChainPlan,"fully manual party receives no automatic reservations");
const suspended=groundBossSetup();suspended.ally.hp=0;R.rainFinalDefense(suspended,[],{},1);check(suspended.grid.rainFinalDefense.suspended&&!suspended.grid.rainFinalDefense.disabled,"downed ally temporarily suspends special finish");suspended.ally.hp=45;R.rainFinalDefense(suspended,[],{},2);check(!suspended.grid.rainFinalDefense.suspended&&!suspended.grid.rainFinalDefense.disabled,"revival enables special finish again");
const erased=groundBossSetup();erased.ally.hp=0;erased.grid.ally.retired=true;R.rainFinalDefense(erased,[],{},1);check(erased.grid.rainFinalDefense.disabled,"removed ally still disables special finish");

const approach=groundBossSetup();approach.ally.automatic=true;approach.ally2.automatic=true;approach.grid.ally2={x:0,y:0};R.reserve(approach,"player","analyzer",undefined,"enemy");R.startBattle(approach);
for(let i=0;i<12&&!approach.grid.rainChainPlan;i++)R.advanceBattle(approach);
check(approach.grid.ally2.x>0&&approach.grid.rainChainPlan?.tick>approach.tick,"CPU Roza approaches into attack range before announcing chain");
