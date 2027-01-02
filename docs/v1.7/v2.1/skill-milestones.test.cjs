'use strict';
// The real canonical boot computes current c/i, historical save migrations and
// the public derived flags; this test deliberately stops before media/UI setup.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),source=read('two-part-boot.js'),gateSource=read('two-part-gate.js'),direction=read('direction.js'),battle=read('two-part-encounter.html'),progression=read('mage-progression.js');
let checks=0;
const check=(v,label)=>{assert.ok(v,label);checks++;};
const equal=(a,b,label)=>{assert.deepEqual(a,b,label);checks++;};
function build(src){
 const location={search:'',pathname:'/v2.1/two-part-index.html',href:'https://example.test/v2.1/two-part-index.html',origin:'https://example.test'};
 const module={exports:{}};
 new Function('module','location','URLSearchParams',gateSource)(module,location,URLSearchParams);
 const gate=module.exports;
 let config,derived;
 const window={location,GedouRainGate:{...gate,configure(...args){config=args;return gate.configure(...args);}},GedouStoryFlags:{configureDerived(rows){derived=Object.fromEntries(rows.map(row=>[row.id,row.read]));}}};
 new Function('window',direction)(window);
 const document={baseURI:location.href,currentScript:{hasAttribute:k=>k==='data-save-model-only'},getElementById(){throw Error('Model read UI')},querySelector(){throw Error('Model read UI')}};
 const Forbidden=class{constructor(){throw Error('Model created media')}};
 const storage={getItem(){throw Error('Model accessed storage')}};
 const console={error(e){throw e},warn(){}};
 new Function('window','location','document','Image','Audio','URLSearchParams','URL','localStorage','sessionStorage','performance','matchMedia','console',src)(window,location,document,Forbidden,Forbidden,URLSearchParams,URL,storage,storage,{now:()=>0},()=>({matches:false}),console);
 check(gate.ready()&&!!config&&!!derived,'real title-only model and derived flags load without browser storage');
 return {gate,data:config[0],rev:config[1],migrate:config[2],limit:config[3],routes:config[4],derived};
}
function find(model,c,id){
 const rows=model.data[c].milestoneSources||{},hits=Object.entries(rows).filter(([,x])=>x===id).map(([i])=>Number(i));
 equal(hits.length,1,'semantic ID unique '+id);
 check(Number.isInteger(hits[0])&&hits[0]>=0&&hits[0]<model.data[c].events.length,'semantic ID mapped to real row');
 return hits[0];
}
const canonical=build(source);
const STANCE='mage-output-allocation-learned',PATZE='mage-patze-core-transfer';
const stance=find(canonical,7,STANCE),patze=find(canonical,10,PATZE);
check(canonical.data[7].events[stance].startsWith('道中｜'),'stance milestone remains a narration event');
check(canonical.data[10].events[patze].startsWith('ラボ｜'),'core transfer remains a lab narrative event');
const kakuri=canonical.data[10].events.findIndex(x=>x.startsWith('!空絶のカクリ｜')),six=canonical.data[13].events.findIndex(x=>x.startsWith('!六幹部｜'));
check(kakuri>=0&&kakuri<patze&&six>=0,'Kakuri encounter precedes transfer; Six exists');
const mutation=source.replace(/(\{text:")[^"]*(",eventId:"mage-patze-core-transfer"\})/,'$1ラボ｜新しい左腕の準備が整った。$2').replace(/(\{text:')[^']*(',eventId:'mage-output-allocation-learned'\})/,'$1道中｜制御の仕方を教わった。$2');
check(mutation!==source,'source generator display lines actually rewritten');
const rewritten=build(mutation);
// Optional verification against the pre-change release. The normal test is
// standalone; maintainers can supply the original boot to prove exact parity.
if(process.env.SKILL_BASE_BOOT){
 const old=build(fs.readFileSync(process.env.SKILL_BASE_BOOT,'utf8'));
 equal(old.data.map(c=>c.events),canonical.data.map(c=>c.events),'baseline story words and positions identical');
 equal(old.routes,canonical.routes,'baseline route ranges identical');
 equal(old.rev,canonical.rev,'timeline revision unchanged');
 for(let c=1;c<old.data.length;c++)for(let i=0;i<=old.data[c].events.length;i++){
  const progress={c,i};
  equal(old.derived.mageStanceLearned(progress),canonical.derived.mageStanceLearned(progress),'baseline stance '+c+':'+i);
  equal(old.derived.patzeCoreTransplanted(progress),canonical.derived.patzeCoreTransplanted(progress),'baseline transfer '+c+':'+i);
 }
}

equal(find(rewritten,7,STANCE),stance,'stance position does not depend on wording');
equal(find(rewritten,10,PATZE),patze,'transfer position does not depend on wording');
check(rewritten.data[7].events[stance]!==canonical.data[7].events[stance]&&rewritten.data[10].events[patze]!==canonical.data[10].events[patze],'both display rows differ while IDs remain');
equal(rewritten.routes,canonical.routes,'route visibility does not change');
equal(rewritten.data.map(c=>c.events.length),canonical.data.map(c=>c.events.length),'no event added/removed');
const p=(c,i)=>({c,i,point:0,lost:[],choice:{},complete:false,slot:'skill-id-qa'});
for(let c=1;c<canonical.data.length;c++)for(let i=0;i<=canonical.data[c].events.length;i++){
 const state=p(c,i),expectStance=c>7||c===7&&i>stance,expectPatze=c>10||c===10&&i>patze;
 equal(canonical.derived.mageStanceLearned(state),expectStance,'canonical stance boundary '+c+':'+i);
 equal(canonical.derived.patzeCoreTransplanted(state),expectPatze,'canonical transfer boundary '+c+':'+i);
 equal(rewritten.derived.mageStanceLearned(state),expectStance,'new wording stance unchanged '+c+':'+i);
 equal(rewritten.derived.patzeCoreTransplanted(state),expectPatze,'new wording transfer unchanged '+c+':'+i);
}
// Every valid historical coordinate through the two chapters uses the actual
// save migration tables, with identical derived skill state after rewording.
const record=progress=>({schema:canonical.gate.SCHEMA,cleared:false,progress,rainProgress:null,rainCleared:false});
for(let rev=1;rev<canonical.rev;rev++)for(const c of [7,10,11,13]){
 const limit=canonical.limit(rev,c);for(let i=0;i<=limit;i++){
  const saved={...p(c,i),timelineRev:rev},a=canonical.gate.validateRecord(record(saved))?.progress,b=rewritten.gate.validateRecord(record(saved))?.progress;
  equal(Boolean(a),Boolean(b),'legacy validity unchanged '+rev+':'+c+':'+i);
  if(a){equal([a.c,a.i],[b.c,b.i],'legacy scene migration unchanged');
   equal(canonical.derived.mageStanceLearned(a),rewritten.derived.mageStanceLearned(b),'legacy stance condition unchanged');
   equal(canonical.derived.patzeCoreTransplanted(a),rewritten.derived.patzeCoreTransplanted(b),'legacy core condition unchanged');
  }
 }
}
const lines=names=>names.map(name=>{
 const line=battle.split('\n').find(l=>l.startsWith('const '+name+'='));
 check(!!line,'real battle predicate found: '+name);return line;
}).join('\n');
const balanceStart=battle.indexOf('function mageBalanceLost('),balanceEnd=battle.indexOf('\nconst mageStanceEnabled=',balanceStart);
const predicates=lines(['mageLike','mageSkillsSealed','versusVariant','mageAzureLimited'])+'\n'+battle.slice(balanceStart,balanceEnd)+'\n'+lines(['mageStanceEnabled','magePierceEnabled']);
const world={};
new Function('globalThis',progression)(world);
function unlocked(model,c,i,extra={},name='メイジ',side='player'){
 const save=p(c,i),bridge={...save,mageStanceLearned:model.derived.mageStanceLearned(save),patzeCoreTransplanted:model.derived.patzeCoreTransplanted(save),...extra};
 return new Function('parent','window','actorName',predicates+'\nreturn [mageStanceEnabled('+JSON.stringify(name)+',{},'+JSON.stringify(side)+'),magePierceEnabled('+JSON.stringify(name)+','+JSON.stringify(side)+')];')({shakudo:bridge},world,()=>name);
}
for(const model of [canonical,rewritten]){
 for(const trial of [false,true]){
  equal(unlocked(model,10,kakuri,{trial}),[true,false],'Kakuri cannot use 灼紅閃');
  equal(unlocked(model,10,patze,{trial}),[true,false],'transfer page not yet complete');
  equal(unlocked(model,10,patze+1,{trial}),[true,true],'immediately after transfer both skills available');
  equal(unlocked(model,13,six,{trial}),[true,true],'Six encounter has both skills');
  equal(unlocked(model,7,stance,{trial}),[false,false],'stance cannot be used before lesson complete');
  equal(unlocked(model,7,stance+1,{trial}),[true,false],'stance available directly after lesson');
 }
 equal(unlocked(model,13,six,{burnedChoices:['balance']}),[false,true],'burning balance disables learned stance only');
 equal(unlocked(model,13,six,{revisit:true,revisitBattleContext:{}}),[true,true],'later free exploration inherits milestone flags');
 equal(unlocked(model,6,0,{revisit:true,revisitBattleContext:{}}),[false,false],'earlier free exploration preserves lock');
 equal(unlocked(model,1,0,{freeVersus:true,practice:true}),[true,true],'offline practice keeps established independent skills');
 equal(unlocked(model,1,0,{freeVersus:true,networkVersus:true,versusVariants:{player:'early'}}),[false,false],'network early variant restricted');
 equal(unlocked(model,1,0,{freeVersus:true,networkVersus:true,versusVariants:{player:'middle'}}),[true,false],'network middle stance only');
 equal(unlocked(model,1,0,{freeVersus:true,networkVersus:true,versusVariants:{player:'late'}}),[true,true],'network late allows both');
 equal(unlocked(model,1,0,{freeVersus:true,networkVersus:true,versusVariants:{player:'burn'}}),[false,true],'network burn sacrifices stance');
 equal(unlocked(model,1,0,{freeVersus:true,networkVersus:true},'災厄の懐刀'),[false,true],'hidden boss remains burn-equivalent');
 equal(unlocked(model,13,six,{},'レイン'),[false,false],'non-Mage remains excluded');
}
check(source.includes('mageStanceLearned:mageStanceLearned(data,state)')&&source.includes('patzeCoreTransplanted:patzeCoreTransplanted(data,state)'),'the actual normal/revisit battle bridges derive skills from semantic ID');
check(source.includes('if(storyMilestoneReached(data,{c,i},10,SKILL_MILESTONE.patze,true)'),'appearance stage follows the same ID on the transfer row');
// Corrupt duplicate/missing metadata cannot prematurely unlock, even late.
const savedId=canonical.data[10].milestoneSources[patze];
canonical.data[10].milestoneSources[patze-1]=savedId;
equal(canonical.derived.patzeCoreTransplanted(p(13,six)),false,'duplicate ID fails closed');
delete canonical.data[10].milestoneSources[patze-1];delete canonical.data[10].milestoneSources[patze];
equal(canonical.derived.patzeCoreTransplanted(p(13,six)),false,'missing ID fails closed');
console.log('PASS '+checks+' skill milestone tests; stance ch7:'+stance+', core ch10:'+patze+', Kakuri ch10:'+kakuri+', Six ch13:'+six);
