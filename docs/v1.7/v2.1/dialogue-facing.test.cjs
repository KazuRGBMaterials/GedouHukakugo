/* Regression test for the production save contract. Run: node save-model.test.cjs */
'use strict';
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const source=name=>readFileSync(require('node:path').join(__dirname,name),'utf8');
const boot=source('two-part-boot.js'),gateSource=source('two-part-gate.js'),direction=source('direction.js'),title=source('two-part-index.html'),story=source('two-part-story.html');
let checks=0;
const check=(condition,label)=>{checks++;assert.ok(condition,label);};
function build(qa=false){
 const location={search:qa?'?qa=1':'',pathname:'/v2.1/two-part-index.html',href:'https://example.test/v2.1/two-part-index.html',origin:'https://example.test'};
 const module={exports:{}};
 new Function('module','location','URLSearchParams',gateSource)(module,location,URLSearchParams);
 const gate=module.exports;
 let state=null;
 const window={location,GedouRainGate:{...gate,configure(...args){state=args;return gate.configure(...args);}}};
 new Function('window',direction)(window);
 const document={baseURI:location.href,currentScript:{hasAttribute:k=>k==='data-save-model-only'},getElementById(){throw Error('Model read UI')},querySelector(){throw Error('Model read UI')}};
 const Forbidden=class{constructor(){throw Error('Model created media')}};
 const storage={getItem(){throw Error('Model accessed storage')}};
 const console={error(e){throw e},warn(){}};
 new Function('window','location','document','Image','Audio','URLSearchParams','URL','localStorage','sessionStorage','performance','matchMedia','console',boot)(window,location,document,Forbidden,Forbidden,URLSearchParams,URL,storage,storage,{now:()=>0},()=>({matches:false}),console);
 check(gate.ready()&&!!state,'title-only build configures gate without UI, media or storage');
 return {gate,data:state[0],rev:state[1],migrate:state[2],limit:state[3],routes:state[4]};
}
function memory(){
 const data=new Map;
 return {data,get length(){return data.size;},key:i=>[...data.keys()][i]??null,getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,String(value)),removeItem:key=>data.delete(key)};
}
const directionSource=boot;
const helper=eval('('+directionSource.slice(directionSource.indexOf('function neutralDialogueFacing'),directionSource.indexOf('function cast(t){'))+')');
const pair=['メイジ','ロザ'];for(const speaker of pair){assert.equal(helper(pair,'メイジ',speaker,'',2),'E');assert.equal(helper(pair,'ロザ',speaker,'',2),'W');}
const group=['メイジ','ロザ','レイン'];assert.equal(helper(group,'ロザ','ロザ','……レイン。',3),'E');assert.equal(helper(group,'ロザ','ロザ','メイジ。',3),'W');
assert.equal(helper(group,'メイジ','レイン','',3),'E');assert.equal(helper(group,'レイン','メイジ','',3),'W');assert.equal(helper(group,'ロザ','ロザ','',3),'');
assert.equal(helper(group,'メイジ','ナレーション','',3),'');
assert.equal(helper(['メイジ','コロ'],'メイジ','メイジ','',2),'');
assert.equal(helper(['メイジ','ロザ','コロ'],'コロ','ロザ','',3),'');
const {data}=build();
let rows=0,turns=0,total=0,pairs=0,counts={};
for(const chapter of data)for(const [i,names] of Object.entries(chapter.timelineCast||{})){
 const [speaker,line]=chapter.events[i].split('｜');
 if(names.length<2||names.length>4||!names.includes(speaker))continue;
 let changes=0;total++;if(names.length===2)pairs++;
 for(const n of names){const facing=helper(names,n,speaker,line,names.length);if(facing)assert(['E','W'].includes(facing));if(facing==='E'&&['メイジ','ロザ','ジェシカ','レイン','サイボーグ','ネームレス','ナナシ','アルゲノン','ヘルオル','追手','監視兵','追撃隊','先遣隊'].includes(n)||facing==='W'&&n==='アンジェ')changes++;}
 if(changes){rows++;turns+=changes;counts[chapter.id]=(counts[chapter.id]||0)+1;}
}
console.log({eligibleExplicitTimelineRows:total,pairs,rowsWithPotentialCorrection:rows,turns,counts});
const cast=directionSource.slice(directionSource.indexOf('function cast(t){'),directionSource.indexOf('function cast(t){')+40000);
for(const x of ['streetLayout','warningExit','rainProtectFormation','nayutaMeeting','afterNayutaFight','jessicaComedy','riding','departure','farewellFlame','koroNameDialogue','rozaJobDialogue','rozaDogTogether','explicitGreeting','epilogueFacesRight','proposalRozaRight','postwarRozaFacesRain','sceneRow','cue','turnAway'])assert(cast.indexOf('const '+x)>=0&&cast.indexOf('const '+x)<cast.indexOf('const authoredBlocking'),x);
for(const x of ['koroRescueBeat','geoCarryBeat','rozaCaptivityScene','nayutaNineTailScene','finalMageWearStage','rozaWhiteHairActive'])assert(directionSource.includes('function '+x+'(')||directionSource.includes('const '+x+'='),x);
assert(cast.includes('jessicaComedy&&n===\'メイジ\'?(data[c].events[state.i]===oilMageReply?\'E\':\'W\')'));
assert(cast.includes('if(paintGeoDiscovery()||paintRehabHand(t))return;'));
assert(cast.includes('jessicaComedy||riding'));
console.log('all helper/scope/authored-priority assertions passed');
