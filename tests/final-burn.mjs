// Run from the repository root: node tests/grid-stability.mjs
// No browser, network, game save, or external packages required. Exercise the
// exact rules factories that the shipped encounter HTML uses; the DOM and
// asset URL construction are stubbed. UI rendering and live peers need a
// separate browser test.
import {readFileSync} from 'node:fs';
const game=new URL('../docs/v1.7/v1.6.56/',import.meta.url);
const html=readFileSync(new URL('two-part-encounter.html',game),'utf8');
const deps=readFileSync(new URL('battle-deps.js',game),'utf8');
const H=new Function("DEPS","return "+"(html,bridge,query={})=>{\nconst U=class {constructor(v,base){this.href='https://test/'+String(v);this.pathname=String(v);this.searchParams={get:k=>query[k]??null}}};\nconst P=class{get(k){return query[k]??null}};\nconst window={},location={href:\"https://test/two-part-encounter.html\",search:\"\"};\nconst dep=new Function(\"window\",\"location\",\"URL\",DEPS+\";return GedouBattleDeps;\")(window,location,U);\nconst depDecl=html.slice(html.indexOf(\"  const {isFinalClash\"),html.indexOf(\"  if(self===parent||!parent.shakudo)return;\"));\nconst p=html.slice(html.indexOf(\"// Emergency dodge is\"),html.indexOf(\"const authorBridge=parent.shakudo;\"));\nconst body=html.slice(html.indexOf(\"// Ver1.7 only: Rain\"),html.indexOf('use(\"next/battle/entry.js\");'));\nconst source=depDecl+p+body+\"\\nreturn {r:use('battle/rules.js'),g:use('battle/grid-rules.js'),actorName,characterCommand,MAX_STAMINA,emergencyDodgeRemaining,EMERGENCY_DODGE_COST,magneticForecasts:use('battle/rules.js').magneticForecasts,FINAL_BURNS,initializeFinalBurn,commitFinalBurn,finalBurnCanChoose,finalBurnComplete,finalBurnFactor,applyFinalBurnHits,finalBurnState,finalBurnRecovery};\";\nreturn new Function(\"dependencies\",\"window\",\"location\",\"URL\",\"URLSearchParams\",\"Image\",\"parent\",source)(dep,window,location,U,P,class{}, {shakudo:bridge});\n}")(deps);

const bridge={c:13,event:["アルゲノン",145,"メイジ",1,"last"]};
const {r,g,FINAL_BURNS,initializeFinalBurn,commitFinalBurn,finalBurnCanChoose,finalBurnComplete,finalBurnFactor,applyFinalBurnHits,finalBurnState,finalBurnRecovery}=H(html,bridge);
let checks=0;const check=(v,m)=>{if(!v)throw Error(m);checks++;console.log("PASS",m)};
function setup(){const b=r.createBattle(true,{}, {players:1,enemies:1,columns:5,rows:5,automatic:{player:false},manualEnemySides:["enemy"]});b.player.hp=b.player.maxHp=220;b.enemy.hp=b.enemy.maxHp=145;b.grid.enemyName="アルゲノン";b.grid.elevation=Array.from({length:5},()=> "ggggg");b.grid.player={x:1,y:2};b.grid.enemy={x:2,y:2};b.enemy.actions=[];b.player.actions=[];initializeFinalBurn(b);r.startBattle(b);return b}
const b=setup(),ids=FINAL_BURNS.map(c=>c.id),rain=ids.at(-1);
check(ids.length===14&&rain==="rain","14 options, Rain last");
check(!commitFinalBurn(b,rain),"Rain rejects initial choice");
check(b.enemy.hp===1450&&b.player.hp===220,"boss x10 HP, Mage unbuffed");
const startEnemyHit={from:"enemy",to:"player",damage:26,multiplier:1};applyFinalBurnHits(b,[startEnemyHit]);
check(startEnemyHit.damage===780&&startEnemyHit.damage>b.player.hp,"ordinary Mage dies from one torrent");
for(let i=0;i<5;i++)check(!!commitFinalBurn(b,ids[i]),"opening burn "+(i+1));
check(!commitFinalBurn(b,ids[5]),"sixth opening burn locked until next slot");
check(b.player.maxHp===Math.round(220*1.2**5)&&b.player.finalBurnStamina===Math.round(12*1.2**5*100)/100,"HP/ST compound without rounding drift");
check(!commitFinalBurn(b,ids[0]),"a consumed option cannot repeat");
check(!commitFinalBurn(b,rain),"Rain still refuses");
const hit={from:"enemy",to:"player",damage:26,multiplier:1};applyFinalBurnHits(b,[hit]);
check(hit.damage<b.player.hp,"five opening burns survive torrent");
for(let i=5;i<13;i++){b.tick++;check(!!commitFinalBurn(b,ids[i]),"burn "+(i+1));}
check(!finalBurnComplete(b),"not yet complete without Rain");
b.enemy.hp=1;const before={from:"player",to:"enemy",damage:100,multiplier:1};
check(applyFinalBurnHits(b,[before])&&before.damage===0,"cannot kill while any memory remains");
b.tick++;check(!!commitFinalBurn(b,rain)&&finalBurnComplete(b),"Rain accepted after all others");
check(Math.abs(b.player.finalBurnPower-12.839184645488634)<1e-9,"exact 12.839x compound multiplier");
check(b.player.maxHp===2825&&b.player.finalBurnStamina===154.07,"final maxima 2825 HP / 154.07 ST");
const after={from:"player",to:"enemy",damage:26,multiplier:1};check(!applyFinalBurnHits(b,[after])&&after.damage===334,"last memory breaks killing barrier");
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
const real2=setup();for(let i=0;i<5;i++)commitFinalBurn(real2,ids[i]);real2.enemy.actions=[];real2.player.actions=[];r.reserve(real2,"enemy","fire",undefined,"player");while(real2.tick<3&&real2.phase==="running")r.advanceBattle(real2);
console.log("Actual five burns",real2.phase,real2.player.hp,real2.player.maxHp,real2.events.slice(0,5));
check(real2.phase==="running"&&real2.player.hp>0,"real rules: five burns survive");
console.log(checks+" final burn assertions passed.");
