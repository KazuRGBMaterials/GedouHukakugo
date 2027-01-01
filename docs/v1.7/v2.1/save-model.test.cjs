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
 return {data,getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value),removeItem:key=>data.delete(key)};
}
const {gate,data,rev,migrate,limit,routes}=build(),qa=build(true).gate,counts=data.map(c=>c.events.length),last=data.length-1;
const seed=(c,i,r=rev,extra={})=>({c,i,point:7,lost:[],slot:'test',choice:{},complete:false,timelineRev:r,...extra});
const record=(s,extra={})=>({schema:gate.SCHEMA,cleared:false,progress:s,rainProgress:null,rainCleared:false,...extra});
for(let c=1;c<=last;c++){
 for(let i=0;i<=counts[c];i++)check(gate.validateRecord(record(seed(c,i)))?.progress.i===i,'current row '+c+':'+i);
 for(const i of [-1,counts[c]+1,9999,0.5])check(!gate.validateRecord(record(seed(c,i))),'invalid row '+c+':'+i);
}
for(let r=1;r<rev;r++)for(let c=1;c<=last;c++){
 const max=limit(r,c);
 for(let i=0;i<=max;i++){
  const s=seed(c,i,r),expected=migrate(s),actual=gate.validateRecord(record(s));
  if(expected&&Number.isInteger(expected.i)&&expected.i>=0&&expected.i<=counts[c])check(actual?.progress.i===expected.i&&actual.progress.point===expected.point,'migration '+r+':'+c+':'+i);
  else check(!actual,'reject unavailable mapping '+r+':'+c+':'+i);
 }
 check(!gate.validateRecord(record(seed(c,max+1,r))),'old max+1 '+r+':'+c);
}
for(let r=1;r<rev;r++){
 const end=limit(r,last),old=record(seed(last,end,r,{complete:true}),{cleared:true}),v=gate.validateRecord(old);
 check(v?.cleared&&v.progress.complete&&v.progress.i===counts[last],'historical completion '+r);
}
for(const r of [1,2]){
 const s=seed(4,34,r),p=gate.validateRecord(record(s))?.progress;
 check(p&&p.i<counts[4]&&p.point===0&&p.legacyRecovery?.i===34&&p.legacyRecovery.timelineRev===r,'recover missing historic mapping '+r);
}
check(!gate.validateRecord(record(seed(0,0))),'prologue outside production slots');
check(!gate.validateRecord(record(seed(last+1,0))),'nonexistent chapter');
check(!gate.validateRecord(record(seed(last,counts[last]-1,rev,{complete:true}))),'premature completion');
check(!gate.validateRecord(record(seed(last-1,counts[last-1],rev,{complete:true}))),'wrong chapter complete');
check(!gate.validateRecord(record(seed(2,1,rev+1))),'future revision');
check(!gate.validateRecord(record(seed(2,1,'invalid'))),'invalid revision');
check(!gate.validateRecord(record(seed(2,1,rev,{point:-1}))),'negative point');
check(!gate.validateRecord(record(seed(2,1,rev,{lost:['bad']}))),'invalid memory');
check(!gate.validateRecord(record(seed(2,1,rev,{choice:{'999-1':'x'}}))),'invalid choice');
check(gate.validateRecord(record(seed(5,95,String(rev),{choice:{'5-12':'x'}})))?.progress.timelineRev===rev,'numeric string revision and choice');
const st=memory(),prev='gedou.shakudo.production.v1.8.two-part.record.v1',old='gedou.shakudo.production.v1.6.56.two-part.record.v1',legacy='gedou.shakudo.production.v1.6.56.record.v1';
const oldJson=JSON.stringify(record(seed(5,99)));
const v20=memory();v20.setItem(gate.PREVIOUS,oldJson);check(gate.read(v20)?.i===99,'v2.0 base is inherited');check(gate.save(v20,seed(5,100))&&v20.getItem(gate.PREVIOUS)===oldJson&&gate.read(v20)?.i===100,'new v2.1 writes leave v2.0 base intact');
st.setItem(prev,oldJson);
check(gate.read(st)?.i===99,'fallback v1.8 late row');
check(!st.data.has(gate.SAVE)&&st.getItem(prev)===oldJson,'read is non-mutating');
st.setItem(gate.SAVE,'{bad');
check(gate.read(st)?.i===99&&st.getItem(gate.SAVE)==='{bad','corrupt current leaves older fallback intact');
check(gate.save(st,seed(8,155))&&gate.read(st)?.i===155,'save late chapter');
check(st.getItem(prev)===oldJson,'normal save does not overwrite old version key');
const older=memory();
older.setItem(old,JSON.stringify(record(seed(5,70,28))));
check(gate.read(older)?.timelineRev===rev,'v1.6.56 two-part fallback');
older.removeItem(old);older.setItem(legacy,JSON.stringify(record(seed(5,70,20))));
check(gate.read(older)?.timelineRev===rev,'v1.6.56 original fallback');
check(!gate.finish(st,false,seed(last,counts[last],rev,{complete:true}),counts[last]),'trial cannot finish');
check(gate.finish(st,true,seed(last,counts[last],rev,{complete:true}),counts[last]),'first clear');
check(gate.cleared(st)&&gate.read(st).complete,'first clear unlocks second part');
const rainFirst=Math.min(...Object.keys(routes.rain).map(Number));
check(gate.saveRain(st,seed(rainFirst,counts[rainFirst]-1))&&gate.readRain(st)?.i===counts[rainFirst]-1,'second part save');
check(!gate.saveRain(st,seed(1,0)),'cannot store unrelated second part chapter');
check(gate.finishRain(st,seed(last,counts[last],rev,{complete:true}),counts[last])&&gate.record(st).rainCleared,'second part clear');
check(gate.read(st).complete,'first clear retained');
const copy=memory(),json=gate.exportRecord(st);
check(gate.importRecord(copy,json)&&gate.record(copy).rainCleared,'JSON round trip');
check(!gate.importRecord(copy,JSON.stringify(record(seed(5,counts[5]+1)))),'out-of-range import rejected');
check(!gate.importRecord(copy,'{bad')&&gate.record(copy).rainCleared,'corrupt import leaves current record');
const raw=JSON.stringify(record(seed(last,limit(63,last),63,{complete:true}),{cleared:true}));
check(gate.importRecord(copy,raw)&&gate.read(copy).i===counts[last]&&gate.cleared(copy),'old JSON completion restore');
const prod=st.getItem(gate.SAVE);
check(!qa.read(st)&&!qa.cleared(st),'QA separate reads');
check(qa.save(st,seed(5,98))&&qa.read(st).i===98&&st.getItem(gate.SAVE)===prod,'QA separate writes');
check(gate.start(st,'test')&&gate.claim(st,'test',1,0)&&!gate.claim(st,'test',1,0),'one-use start token');
check(title.includes('data-save-model-only')&&title.indexOf('data-save-model-only')<title.indexOf('function show(){'),'title loads actual save model before read');
check(title.match(/two-part-boot\.js\?v=([^"]+)/)?.[1]===story.match(/two-part-boot\.js\?v=([^"]+)/)?.[1],'title and story use same revisioned source');
check(boot.includes("if(trialMode){$('save').textContent='試遊中・セーブなし';return;}"),'trial story does not write saves');
console.log('OK '+checks+' save regression assertions; canonical chapter bounds: '+counts.join(','));
