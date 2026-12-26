// Run from the repository root: node tests/grid-stability.mjs
// No browser, network, game save, or external packages required. Exercise the
// exact rules factories that the shipped encounter HTML uses; the DOM and
// asset URL construction are stubbed. UI rendering and live peers need a
// separate browser test.
import {readFileSync} from 'node:fs';
const game=new URL('../docs/v1.7/v1.6.56/',import.meta.url);
const html=readFileSync(new URL('two-part-encounter.html',game),'utf8');
const deps=readFileSync(new URL('battle-deps.js',game),'utf8');
const H=new Function("DEPS","return "+"(html,bridge,query={})=>{\nconst U=class {constructor(v,base){this.href='https://test/'+String(v);this.pathname=String(v);this.searchParams={get:k=>query[k]??null}}};\nconst P=class{get(k){return query[k]??null}};\nconst window={},location={href:\"https://test/two-part-encounter.html\",search:\"\"};\nconst dep=new Function(\"window\",\"location\",\"URL\",DEPS+\";return GedouBattleDeps;\")(window,location,U);\nconst depDecl=html.slice(html.indexOf(\"  const {isFinalClash\"),html.indexOf(\"  if(self===parent||!parent.shakudo)return;\"));\nconst p=html.slice(html.indexOf(\"// Emergency dodge is\"),html.indexOf(\"const authorBridge=parent.shakudo;\"));\nconst body=html.slice(html.indexOf(\"// Ver1.7 only: Rain\"),html.indexOf('use(\"next/battle/entry.js\");'));\nconst source=depDecl+p+body+\"\\nreturn {r:use('battle/rules.js'),g:use('battle/grid-rules.js'),actorName,characterCommand,MAX_STAMINA,emergencyDodgeRemaining,EMERGENCY_DODGE_COST,magneticForecasts:use('battle/rules.js').magneticForecasts};\";\nreturn new Function(\"dependencies\",\"window\",\"location\",\"URL\",\"URLSearchParams\",\"Image\",\"parent\",source)(dep,window,location,U,P,class{}, {shakudo:bridge});\n}")(deps);
const bridge={freeVersus:true,versusMode:"team",versusRoster:{player:"メイジ",ally:"レイン",enemy:"ロザ",enemy2:"ナナシ"},versusHumans:["player","ally","enemy","enemy2"],c:0,event:["ロザ",100,"メイジ,レイン",2,"versus",1]};
const tests=(H,html,bridge)=>{
const {r,g,EMERGENCY_DODGE_COST}=H(html,bridge);const results=[];
function assert(q,m){if(!q)throw Error(m);results.push(m)}
function setup(){const b=r.createBattle(true,{}, {players:2,enemies:2,columns:7,rows:7,versusMode:"team",versusHumans:bridge.versusHumans});b.grid.elevation=Array.from({length:7},()=> "ggggggg");Object.assign(b.grid,{player:{x:1,y:3},ally:{x:1,y:5},enemy:{x:5,y:3},enemy2:{x:5,y:0}});return b}
const cell=(p,x,y)=>p.x===x&&p.y===y;
const reserve=(b,id,cmd,dst,target)=>{if(!r.reserve(b,id,cmd,dst,target))throw Error("reservation failed "+id+" "+cmd)};
function advance(b,t){if(b.phase==="planning")r.startBattle(b);while(b.tick<t&&b.phase==="running")r.advanceBattle(b)}
{
 const b=setup();b.grid.enemy={x:3,y:3};
 reserve(b,"player","move",{x:2,y:3});reserve(b,"player","fire",undefined,"enemy");
 reserve(b,"enemy","move",{x:3,y:2});reserve(b,"enemy","move",{x:2,y:2});
 const a=b.player.actions[1],p=g.plannedImpactBattle(b,a),cells=g.attackPreviewCells(p,"player",a);
 assert(cell(p.grid.player,2,3)&&cell(p.grid.enemy,2,2),"prior caster and target movement projected");
 assert(cell(b.grid.player,1,3)&&cell(b.grid.enemy,3,3),"projection leaves live state unchanged");
 assert(cells.some(p=>cell(p,2,2)),"fan forecast includes target at future position");
 advance(b,a.impact);
 assert(b.enemy.hp<100&&cell(b.grid.enemy,2,2),"fan actually hits forecast target after planned moves");
}
{
 const b=setup();b.grid.player={x:2,y:3};b.grid.enemy={x:4,y:3};
 reserve(b,"player","move",{x:3,y:3});reserve(b,"enemy","move",{x:3,y:3});
 const p=g.plannedImpactBattle(b,{impact:2});
 assert(cell(p.grid.player,2,3)&&cell(p.grid.enemy,4,3),"same-slot movement collision not falsely projected");
 advance(b,1);
 assert(cell(b.grid.player,2,3)&&cell(b.grid.enemy,4,3),"same-slot conflict leaves both actors in place");
}
{
 const b=setup();b.grid.enemy={x:3,y:2};
 b.player.mageChargeState={guardReady:true};
 reserve(b,"player","jumpSlash",undefined,"enemy");
 assert(r.setQueuedLanding(b,"player",{x:3,y:3}),"manual rush landing selected");
 reserve(b,"enemy","move",{x:3,y:3});
 advance(b,1);
 assert(cell(b.grid.player,1,3)&&cell(b.grid.enemy,3,2),"rush collision resolved once; no second retry movement");
}
{
 const b=setup();b.grid.enemy={x:3,y:3};
 reserve(b,"player","jump");reserve(b,"player","wait");reserve(b,"player","guard");
 reserve(b,"player","jumpSlash",undefined,"enemy");
 const a=b.player.actions.at(-1);
 advance(b,2);
 assert(b.player.mageChargeState?.guardReady===true,"charge completes");
 advance(b,4);
 assert(b.player.mageChargeState?.guardReady===false,"waiting and first guard retain offensive charge");
 advance(b,a.impact);
 assert(!b.player.mageChargeState,"rush consumes charge on impact");
 advance(b,a.end);reserve(b,"player","jump");
 const next=b.player.actions.at(-1);advance(b,next.end);
 assert(!!b.player.mageChargeState&&r.canReserve(b,"player","jumpSlash"),"charging again permits a second rush");
}
{
 const b=setup();reserve(b,"ally","barrier");const a=b.ally.actions[0];
 assert(a.spec.sc===3&&a.impact===3,"high barrier stays ST3 / third slot");
 advance(b,3);
 assert(b.player.barrier?.hp===20&&b.ally.barrier?.hp===20&&!b.enemy.barrier,"separate 20 HP barriers granted only to living team");
 advance(b,7);assert(!b.player.barrier&&!b.ally.barrier,"barrier expires after five slots");
 assert(EMERGENCY_DODGE_COST===9.6,"emergency cost remains 9.6");
 assert(r.reserveInterrupt(b,"player","dodge"),"emergency dodge accepted with sufficient stamina");
 advance(b,12);assert(!r.interruptOption(b,"player","dodge").ok,"second emergency dodge denied even after cooldown");
}
{
 const b=setup();b.grid.ally={x:1,y:4};b.grid.enemy={x:5,y:4};
 reserve(b,"ally","heavy",undefined,"enemy");reserve(b,"enemy","move",{x:5,y:3});reserve(b,"enemy","move",{x:4,y:3});
 const a=b.ally.actions[0],p=g.plannedImpactBattle(b,a);
 assert(g.attackPreviewCells(p,"ally",a).length===0,"single-target ranged preview drops an invalid future line");
 advance(b,a.impact);assert(b.enemy.hp===100,"invalid line actually misses");
}
{
 const b=setup();b.grid.player={x:2,y:3};b.grid.enemy={x:3,y:3};
 reserve(b,"player","quick",undefined,"enemy");reserve(b,"enemy","move",{x:4,y:3});
 const a=b.player.actions[0],p=g.plannedImpactBattle(b,a);
 assert(cell(p.grid.enemy,3,3),"normal movement in impact slot is not projected before hit");
 advance(b,1);assert(b.enemy.hp<100&&cell(b.grid.enemy,4,3),"actual attack precedes same-slot ordinary move");
}
{
 const b=setup();b.grid.player={x:1,y:3};b.grid.enemy={x:3,y:3};b.grid.enemy2={x:5,y:3};
 b.grid.magneticMarks={enemy2:{enemy:true}};
 // friendly marked actor isn't a legal target; use marked player instead
 b.grid.magneticMarks={enemy2:{player:true}};
 reserve(b,"enemy2","magnet",undefined,"player");
 reserve(b,"player","fire",undefined,"enemy");
 const a=b.player.actions[0],p=g.plannedImpactBattle(b,a);
 // Enemy occupies x3, so the magnetic pull stops at x2.
 assert(cell(p.grid.player,2,3),"magnetic movement booked before impact is projected");
 advance(b,1);assert(cell(b.grid.player,2,3),"actual magnetic movement agrees");
}
return results;};
const results=tests(H,html,bridge);
const versus=readFileSync(new URL('versus-fit.html',game),'utf8');
const start=versus.indexOf('function cleanIntent(raw){'),end=versus.indexOf('\nconst engine=',start);
if(start<0||end<0)throw Error('network intent sanitizer moved; update test extraction');
const clean=new Function('slotIds',versus.slice(start,end)+';return cleanIntent')(['player','ally','enemy','enemy2']);
for(const cmd of ['barrier','repel','climb']){
 if(clean({kind:'reserve',command:cmd,x:2,y:3,target:'enemy'})?.command!==cmd)throw Error('network rejected common command '+cmd);
 results.push('network accepts '+cmd+' for shared host validation');
}
if(clean({kind:'reserve',command:'climb',x:-1,y:2})!==null)throw Error('network accepts climb without valid destination');
results.push('network validates climb destination');
if(clean({kind:'reserve',command:'nanashiHarvest',x:2,y:3})!==null)throw Error('network leaks chapter-exclusive technique');
results.push('chapter-only technique remains unavailable over network');
for(const result of results)console.log('PASS',result);
console.log(results.length+' regression assertions passed.');
