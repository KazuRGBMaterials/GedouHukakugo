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
const {data:D}=build();
const s=boot;
const helper=s.slice(s.indexOf('function appearanceVersionId('),s.indexOf('window.GedouCharacterAppearanceId='));
const functions=[
 ['function mageBeforeScarf','// The bed portrait'],
 ['function rozaCaptivityScene','// Childhood memory'],
 ['function childhoodPlantRecall','const childhoodRainFace='],
 ['function nayutaHasKanzashi','function nayutaTrainingComplete']
].map(([a,b])=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))).join('\n');
const scarfPutOn=D[2].events[4];
const get=new Function('data','scarfPutOn',functions+'\nconst nanashiBattleAt=data[6].events.findIndex(e=>e.startsWith("!ナナシ｜")),nanashiExitAt=data[6].events.indexOf("時系列｜アジトを脱出した後");const nanashiDownAfterBattle=(c,i)=>c===6&&nanashiBattleAt>=0&&i>nanashiBattleAt&&(nanashiExitAt<0||i<nanashiExitAt);\n'+helper+'\nreturn appearanceVersionId;')(D,scarfPutOn);
const cases=[
 ['メイジ',1,23,'mage','メイジ_01'],['メイジ',1,24,'mage','メイジ_02'],['メイジ',2,3,'mage','メイジ_02'],['メイジ',2,4,'mage','メイジ_03'],['メイジ',10,46,'mage','メイジ_04'],['メイジ',11,20,'mage','メイジ_03'],['メイジ',11,30,'mage','メイジ_04'],['メイジ',13,11,'mage','メイジ_04'],['メイジ',13,12,'mage','メイジ_05'],['メイジ',13,34,'mage','メイジ_06'],['メイジ',14,69,'mage','メイジ_06'],
 ['レイン',8,129,'mage','レイン_01'],['レイン',10,30,'mage','レイン_03'],['レイン',11,85,'rain','レイン_04'],['レイン',11,109,'rain','レイン_05'],['レイン',14,53,'rain','レイン_07'],
 ['ロザ',8,10,'mage','ロザ_01'],['ロザ',8,11,'mage','ロザ_02'],['ロザ',8,38,'mage','ロザ_02'],['ロザ',8,39,'mage','ロザ_03'],['ロザ',8,63,'mage','ロザ_04'],['ロザ',11,101,'rain','ロザ_04'],['ロザ',11,102,'rain','ロザ_05'],['ロザ',11,109,'rain','ロザ_06'],['ロザ',14,8,'rain','ロザ_07'],
 ['那由多',7,24,'mage','那由多_01'],['那由多',7,25,'mage','那由多_02'],['那由多',11,91,'rain','那由多_03'],['那由多',11,109,'rain','那由多_04'],['那由多',14,12,'rain','那由多_05'],
 ['ジェシカ',9,14,'mage','ジェシカ_02'],['改造機体',9,46,'mage','ジェシカ_03'],['パッツェ',10,27,'mage','パッツェ_02'],['パッツェ',10,32,'mage','パッツェ_03'],['ヒルダ（幼少期）',14,41,'rain','ヒルダ_01'],['ヒルダ',14,55,'rain','ヒルダ_02'],['ローブの人影',14,70,'mage','テイマー_02'],['ニナ',14,72,'mage','ニナ_02']
];
for(const [n,c,i,r,x] of cases)assert.equal(get(n,c,i,r),x,JSON.stringify([n,c,i,r]));
const ledger=JSON.parse(source('character-appearance-ledger.json'));
const root=require('node:path').resolve(__dirname,'../../..'); const exists=p=>require('node:fs').existsSync(require('node:path').join(root,p.slice(5)));
for (const [id,v] of Object.entries(ledger.variants)){assert.equal(id,v.id);for(const a of [v.start,v.endExclusive].filter(Boolean)){assert.equal(D[a.chapter].events[a.rowZeroBased],a.text,id+' anchor');}for(const a of v.assets){assert(a.startsWith('docs/')&&!a.includes('..')&&(process.env.GEDOU_SPARSE_QA==='1'||exists(a)),id+' missing asset '+a)}} 
for(const ch of D){const cast=ch.timelineCast;for(const [i,row] of Object.entries(cast)){if(!Array.isArray(row))continue;for(const n of row){let name=n;if(n==='武人')name='グスタフ';const id=get(name,ch.id,Number(i),ch.id===11||ch.id===14?'rain':'mage');assert(ledger.variants[id],id+' missing at '+ch.id+':'+i);}}}
console.log('PASS:',cases.length,'boundary cases,',Object.keys(ledger.variants).length,'ledger IDs, actual cast/asset/anchor references');
