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
const late5=Math.max(0,counts[5]-2),next5=late5+1;
const oldJson=JSON.stringify(record(seed(5,late5)));
const v20=memory();v20.setItem(gate.PREVIOUS,oldJson);check(gate.read(v20)?.i===late5,'v2.0 base is inherited');check(gate.save(v20,seed(5,next5))&&v20.getItem(gate.PREVIOUS)===oldJson&&gate.read(v20)?.i===next5,'new v2.1 writes leave v2.0 base intact');
st.setItem(prev,oldJson);
check(gate.read(st)?.i===late5,'fallback v1.8 late row');
check(!st.data.has(gate.SAVE)&&st.getItem(prev)===oldJson,'read is non-mutating');
st.setItem(gate.SAVE,'{bad');
check(gate.read(st)?.i===late5&&st.getItem(gate.SAVE)==='{bad','corrupt current leaves older fallback intact');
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
check(qa.save(st,seed(5,late5))&&qa.read(st).i===late5&&st.getItem(gate.SAVE)===prod,'QA separate writes');
check(gate.start(st,'test')&&gate.claim(st,'test',1,0)&&!gate.claim(st,'test',1,0),'one-use start token');
const parallel=memory(),oldTab=build().gate,newTab=build().gate;
const mageOld=seed(4,20,rev,{slot:'old-tab'}),mageNew=seed(8,20,rev,{slot:'new-tab'});
check(oldTab.save(parallel,mageOld)&&oldTab.bindSession(parallel,'mage',mageOld.slot),'active old tab binds standard branch');
check(oldTab.save(parallel,{...mageOld,i:21})&&oldTab.addPlayTime(parallel,1000),'same-slot autosave and clock');
check(newTab.bindSession(parallel,'mage',mageNew.slot,{replace:true})&&newTab.save(parallel,mageNew),'new game rotates generation');
const afterNew=parallel.getItem(gate.SAVE);
check(!oldTab.sessionCurrent(parallel)&&!oldTab.save(parallel,{...mageOld,i:22})&&!oldTab.addPlayTime(parallel,1000)&&!oldTab.finish(parallel,true,seed(last,counts[last],rev,{slot:mageOld.slot,complete:true}),counts[last]),'stale old tab cannot save, finish or add playtime');
check(parallel.getItem(gate.SAVE)===afterNew,'new game bytes remain unchanged');
// Two independently opened 'continue' pages on the same branch must not
// both accept writes. The newly opened page owns the standard save.
const resumed=memory(),resumeA=build().gate,resumeB=build().gate;
check(resumeA.save(resumed,mageOld)&&resumeA.bindSession(resumed,'mage',mageOld.slot),'same-slot first tab');
check(resumeB.bindSession(resumed,'mage',mageOld.slot)&&resumeB.save(resumed,{...mageOld,i:25}),'same-slot second tab advances');
const resumeLatest=resumed.getItem(gate.SAVE);
check(!resumeA.sessionCurrent(resumed)&&!resumeA.save(resumed,{...mageOld,i:21})&&!resumeA.addPlayTime(resumed,1000)&&resumed.getItem(gate.SAVE)===resumeLatest,'same-slot stale tab cannot regress a continued game');
check(resumeB.save(resumed,{...mageOld,i:26}),'newest resumed tab keeps save ownership');
// The owner retains the same epoch across ordinary narrative movement,
 // child field/battle callbacks, and playtime updates within one document.
const ownedEpoch=resumeB.record(resumed).writeEpoch;
check(resumeB.save(resumed,{...mageOld,i:24})&&resumeB.save(resumed,seed(5,0,rev,{slot:mageOld.slot})),'same document rewind and next chapter remain writable');
check(resumeB.save(resumed,seed(5,1,rev,{slot:mageOld.slot,giftConsumed:true}))&&resumeB.addPlayTime(resumed,1500)&&resumeB.sessionCurrent(resumed)&&resumeB.record(resumed).writeEpoch===ownedEpoch,'same document field callback and clock keep ownership');
const resumedReload=build().gate,reloaded=resumeB.record(resumed);
check(resumedReload.bindSession(resumed,'mage',mageOld.slot,{expectedEpoch:reloaded.writeEpoch})&&resumedReload.save(resumed,{...reloaded.progress,i:2}),'normal reload can reclaim owner and save');
check(!resumeB.sessionCurrent(resumed),'previous document is stale after reload');
const failClaim=memory(),claimTab=build().gate;
check(claimTab.save(failClaim,mageOld),'claim write failure fixture');
const beforeClaim=failClaim.getItem(gate.SAVE);failClaim.setItem=()=>{throw Error('QuotaExceededError');};
check(!claimTab.bindSession(failClaim,'mage',mageOld.slot)&&failClaim.getItem(gate.SAVE)===beforeClaim,'ownership claim storage failure preserves original save');
check((boot.match(/gate\.bindSession\(/g)||[]).length===3&&boot.slice(boot.indexOf('function resumeSavedRevisit(){'),boot.indexOf('function visitField(place){')).includes('visitField(place)'),'only fresh main entry and route boot bind session; revisit resumes through parent');
const importTab=build().gate;
check(newTab.save(parallel,{...mageNew,i:21}),'new tab continues after rotation');
check(importTab.importRecord(parallel,JSON.stringify(record(mageNew))),'JSON import with same slot explicitly replaces record');
const afterImport=parallel.getItem(gate.SAVE);
check(!newTab.sessionCurrent(parallel)&&!newTab.save(parallel,{...mageNew,i:22})&&parallel.getItem(gate.SAVE)===afterImport,'same-slot JSON import invalidates old epoch');
check(importTab.bindSession(parallel,'mage',mageNew.slot)&&importTab.save(parallel,{...mageNew,i:23}),'fresh tab can continue imported branch');
const readRaceTab=build().gate,epochBefore=readRaceTab.record(parallel).writeEpoch,prologue=memory();
check(readRaceTab.start(prologue,'yard-token',parallel),'new game prologue captures confirmed standard generation');
check(importTab.importRecord(parallel,JSON.stringify(record(mageNew))),'same-slot replacement while prologue is running');
check(!readRaceTab.bindSession(parallel,'mage',mageNew.slot,{expectedEpoch:epochBefore}),'continue race cannot bind newer generation to stale read');
check(!readRaceTab.claim(prologue,'yard-token',1,0,parallel),'old prologue cannot overwrite a replacement made while it was open');
const rainTab=build().gate,replaceTab=build().gate,mageDone=seed(last,counts[last],rev,{slot:'mage-done',complete:true}),rainOld=seed(rainFirst,0,rev,{slot:'old-rain'});
check(replaceTab.writeRecord(parallel,record(mageDone,{cleared:true,rainProgress:rainOld}))&&rainTab.bindSession(parallel,'rain',rainOld.slot),'second part begins');
check(rainTab.saveRain(parallel,{...rainOld,i:1}),'current second part save');
check(replaceTab.writeRecord(parallel,record(mageDone,{cleared:true,rainProgress:{...rainOld,slot:'restored-rain'}})),'manual restore rotates epoch for both routes');
const afterRestore=parallel.getItem(gate.SAVE);
check(!rainTab.saveRain(parallel,{...rainOld,i:2})&&!rainTab.finishRain(parallel,seed(last,counts[last],rev,{slot:rainOld.slot,complete:true}),counts[last])&&!rainTab.addPlayTime(parallel,1000),'stale second part cannot save, finish, or add playtime');
check(parallel.getItem(gate.SAVE)===afterRestore,'restored second part bytes unchanged');
const freshRain=build().gate;
check(freshRain.bindSession(parallel,'rain','restored-rain')&&freshRain.saveRain(parallel,{...rainOld,slot:'restored-rain',i:3}),'restored second part remains playable');
check(title.includes('data-save-model-only')&&title.indexOf('data-save-model-only')<title.indexOf('function show(){'),'title loads actual save model before read');
check(title.match(/two-part-boot\.js\?v=([^"]+)/)?.[1]===story.match(/two-part-boot\.js\?v=([^"]+)/)?.[1],'title and story use same revisioned source');
check(boot.includes("if(trialMode){$('save').textContent='試遊中・セーブなし';return;}"),'trial story does not write saves');
console.log('OK '+checks+' save model regression assertions; canonical chapter bounds: '+counts.join(','));

// Added save-safety checks. The production functions themselves use isolated
// memory stores; no browser or player storage is read or changed.
async function saveSafety(){
 const M=require('./manual-save-slots.js'),G=globalThis.GedouRpgGrowth=require('./rpg-growth.js'),I=globalThis.GedouInventory=require('./inventory.js'),F=globalThis.GedouStoryFlags=require('./story-flags.js');
 F.configure(data,routes);
 const T=require('./title-maintenance.js');require('./asset-cache-core.js');require('./offline-pack-core.js');
 const {webcrypto}=require('node:crypto');if(!globalThis.crypto?.subtle)Object.defineProperty(globalThis,'crypto',{value:webcrypto});
 const initialChecks=checks,store=memory(),fresh=memory(),progress=seed(8,Math.min(114,counts[8]-1),rev,{
  slot:'qa-original-mage',point:23,choice:{'2-18':'ワームとは？'},lost:['パッツェ'],burnedChoices:['patze','vision'],lostEpisodes:[1,3],finalBurnRainLosses:1,toriiIntroduced:true,giftConsumed:true,finalBitePresented:true,
  flags:{version:1,entries:{wanted_bounty_wagahai:{label:'賞金首撃破：ワガハイ',type:'switch',defaultValue:false,value:true},testCounter:{label:'検証カウンタ',type:'number',defaultValue:0,value:47},testName:{label:'検証文字列',type:'string',defaultValue:'',value:'日本語・絵文字🔥'}}},
  growth:{heroes:{'メイジ':90,'ロザ':60,'レイン':35,'那由多':15},techniques:{'メイジ':{quick:12,magePierce:8},'ロザ':{rozaThrust:2}},awarded:{'battle:quest1':true}},
  inventory:{credits:153500,items:['medicalKit','grenade','splashBomb'],rewarded:['battle:quest1'],gearOwned:{gioWatch:1,firewall:1,gritBand:1},equipment:{'ロザ':['gioWatch','firewall'],'レイン':['gritBand']},scarfReceived:true}
 });
 const rainProgress=seed(rainFirst,Math.max(0,counts[rainFirst]-1),rev,{slot:'qa-original-rain',point:2,toriiIntroduced:true,growth:{heroes:{'レイン':165},techniques:{'レイン':{quick:20}},awarded:{'battle:rain':true}}});
 const completeRecord=record(progress,{cleared:true,rainProgress,savedAt:new Date(2026,0,1).toISOString(),totalPlayMs:9876543});
 const normalized=gate.validateRecord(completeRecord);
 check(!!normalized,'valid rich record');
 const raceStore=memory(),raceOld=build().gate,raceLoad=build().gate;
 check(raceOld.writeRecord(raceStore,normalized)&&raceOld.bindSession(raceStore,'mage',progress.slot),'manual restore race fixture');
 check(M.save(raceLoad,raceStore,1,normalized,'mage'),'manual restore race slot');
 const restoredRace=M.restore(raceLoad,raceStore,1),restoredRaw=raceStore.getItem(gate.SAVE);
 check(!!restoredRace&&restoredRace.record.progress.slot!==progress.slot,'actual manual restore forks old branch');
 check(!raceOld.save(raceStore,{...progress,i:Math.min(progress.i+1,counts[8]-1)})&&raceStore.getItem(gate.SAVE)===restoredRaw,'actual manual restore survives stale tab autosave');
 check(gate.writeRecord(store,completeRecord),'write rich record');
 const coordinate=JSON.stringify({schema:'gedo-field-save',version:1,mode:'main',mapFingerprint:'0123abcd',x:321,y:654,facing:'NE',skill:2,xSkill:1,savedAt:'2027-01-01T00:00:00.000Z'});
 store.setItem('shakudo17map2-8-5-'+progress.slot,coordinate);
 store.setItem('shakudo17map2-11-3-'+rainProgress.slot,coordinate);
 store.setItem('unrelated-data','untouched');store.setItem('gedo-field-sound-enabled-v1','off');
 check(G.write(store,progress.slot,{heroes:{'メイジ':125},techniques:{'メイジ':{quick:21}},awarded:{'field:test':true}}),'field growth checkpoint');
 const snap=M.snapshot(gate,store);check(!!snap,'capture standard');check(snap.manualFields.length===2,'both route field records collected');check(snap.progress.growth.heroes['メイジ']===125&&snap.progress.growth.techniques['メイジ'].quick===21,'growth merged at snapshot');
 const primaryBefore=store.getItem(gate.SAVE),origKeys=[...store.data.entries()];
 for(let n=1;n<=100;n++){check(M.save(gate,store,n,snap,n%2?'mage':'rain',{meta:{playerName:'テスト🔥',label:'確認-'+n,hero:n%2?'メイジ':'レイン',party:['ロザ','那由多'],chapter:'検証章',place:'テスト地点',favorite:n===100,protected:n===1}}),'manual save '+n);check(M.read(gate,store,n)?.record.totalPlayMs===9876543,'round trip play time '+n);}
 check(M.list(gate,store).filter(e=>e.occupied).length===100&&M.PAGE_SIZE===10,'100 independent slots / 10 per page');
 check(store.getItem(gate.SAVE)===primaryBefore,'manual slots do not rewrite autosave');check(origKeys.every(([k,v])=>store.getItem(k)===v),'manual saves preserve all original keys');
 const oneRaw=store.getItem(M.key(gate,1)),twoRaw=store.getItem(M.key(gate,2));
 // Fault injection: some storage adapters accept setItem without persisting bytes.
 const failed=memory(),blocked=memory();
 check(M.save(gate,failed,2,snap,'mage'),'silent write fixture existing slot');
 const oldSlot=failed.getItem(M.key(gate,2)), oldEntry=M.read(gate,failed,2);
 failed.setItem=()=>{};
 check(!M.save(gate,failed,3,snap,'mage')&&failed.getItem(M.key(gate,3))===null,'silent empty write never reports success');
 check(!M.save(gate,failed,2,snap,'mage',{overwrite:true,meta:{label:'NEW'}})&&failed.getItem(M.key(gate,2))===oldSlot,'silent overwrite preserves existing bytes');
 check(!M.edit(gate,failed,2,{label:'NEW'})&&failed.getItem(M.key(gate,2))===oldSlot,'silent edit never reports success');
 check(!M.importEntry(gate,failed,3,oldEntry)&&failed.getItem(M.key(gate,3))===null,'silent import never reports success');
 blocked.setItem=()=>{throw new DOMException('Quota exceeded','QuotaExceededError')};
 check(!M.save(gate,blocked,1,snap,'mage')&&!M.importEntry(gate,blocked,1,oldEntry),'quota error never reports success');
 const faultGate=build().gate;const faultStore=memory();check(faultGate.writeRecord(faultStore,completeRecord),'standard fault fixture');
 const originalPrimary=faultStore.getItem(faultGate.SAVE);faultStore.setItem=()=>{};
 check(!faultGate.writeRecord(faultStore,completeRecord)&&faultStore.getItem(faultGate.SAVE)===originalPrimary,'unverified standard write preserves original and returns false');
 check(!faultGate.bindSession(faultStore,'mage',progress.slot),'unverified epoch acquisition never succeeds');
 check(!!M.backupSnapshot(gate,store),'existing standard can export regardless of free slot');
 // An unavailable IndexedDB is not a license to lie about localStorage.
 const adapterStore=memory(),adapter=M.createSlotStorage(gate,adapterStore);
 await adapter.init();
 check(M.save(gate,adapter.view,1,snap,'mage'),'adapter stages named record');
 check(adapterStore.getItem(M.key(gate,1))===null,'stage never writes before flush');
 const flushed=await adapter.flush();
 check(flushed.ok&&M.read(gate,adapter.view,1)?.record.progress.c===snap.progress.c,'adapter readback success');
 const adapterOld=adapterStore.getItem(M.key(gate,1));adapterStore.setItem=()=>{};
 check(M.save(gate,adapter.view,1,snap,'mage',{overwrite:true,meta:{label:'uncommitted'}}),'adapter stages overwrite without modifying previous');
 check(!(await adapter.flush()).ok&&adapterStore.getItem(M.key(gate,1))===adapterOld,'both unavailable storage writes do not report success');
 adapter.close();
 // Recovery-mode activation is atomic and isolated from native standard saves.
 const recoveryNative=memory(),recoverySession=memory(),recoveryLoc={search:'',pathname:'/v2.1/two-part-index.html'};
 check(gate.writeRecord(recoveryNative,normalized),'recovery original primary fixture');
 const recoveryOriginal=recoveryNative.getItem(gate.SAVE);
 function recoveryRoot(session=recoverySession){const root={localStorage:recoveryNative,sessionStorage:session,crypto:globalThis.crypto};root.parent=root;new Function('globalThis','location',readFileSync(require('node:path').join(__dirname,'recovery-storage.js'),'utf8'))(root,recoveryLoc);return root;}
 const recovery=recoveryRoot(),forkRecord=copyForTest(normalized),map=new Map();
 function copyForTest(x){return JSON.parse(JSON.stringify(x));}
 for(const p of [forkRecord.progress,forkRecord.rainProgress])if(p?.slot){const old=p.slot;p.slot='recovery-test-'+map.size;map.set(old,p.slot);}
 const recoveryEntry={record:forkRecord,route:'mage',fields:[]};
 const activated=await recovery.GedouRecoveryStorage.begin(gate,recoveryEntry,map);
 check(activated?.recovery&&recoveryNative.getItem(gate.SAVE)===recoveryOriginal,'alternate start preserves the original standard bytes');
 check(gate.record(recovery.localStorage).progress.slot===forkRecord.progress.slot,'alternate standard can be read through gate');
 const resumedRecovery=recoveryRoot();
 check(resumedRecovery.GedouRecoveryStorage.active&&gate.record(resumedRecovery.localStorage).progress.slot===forkRecord.progress.slot,'same-tab startup hydrates alternate branch');
 check(resumedRecovery.GedouRecoveryStorage.leave()&&recoveryNative.getItem(gate.SAVE)===recoveryOriginal,'leaving alternate mode preserves original standard');
 const deniedSession=memory();deniedSession.setItem=()=>{};const deniedRoot=recoveryRoot(deniedSession);
 check(!await deniedRoot.GedouRecoveryStorage.begin(gate,recoveryEntry,map)&&deniedSession.data.size===0,'silent session write fails before switching active pointer');



 check(!M.save(gate,store,1,snap,'mage',{overwrite:true}),'protected slot cannot be overwritten');
 check(!M.importEntry(gate,store,1,M.read(gate,store,2),{overwrite:true}),'protected slot rejects import');
 check(!M.edit(gate,store,1,{protected:false}),'protected slot cannot be silently unlocked');
 check(store.getItem(M.key(gate,1))===oneRaw,'protected bytes unchanged');
 check(!M.save(gate,store,2,snap,'mage'),'occupied slot needs confirmation');
 check(!M.importEntry(gate,store,2,M.read(gate,store,1)),'occupied import needs confirmation');
 check(store.getItem(M.key(gate,2))===twoRaw,'unapproved overwrite byte-invariant');
 for(const n of [0,101,-1,1.1])check(!M.save(gate,store,n,snap),'out of range '+n);
 check(M.edit(gate,store,100,{label:'確認・大切なデータ',playerName:'ABC',favorite:true}),'editable labels');
 check(M.filterSlots(M.list(gate,store),{label:'大切',favorites:true}).length===1,'label plus favorites');
 const corrupted='{"broken":';store.setItem(M.key(gate,3),corrupted);
 check(M.occupied(gate,store,3)&&!M.read(gate,store,3)&&!M.writable(gate,store,3),'unreadable slot stays occupied and protected');
 check(!M.save(gate,store,3,snap,'mage',{overwrite:true})&&!M.importEntry(gate,store,3,M.read(gate,store,2),{overwrite:true}),'bad slot rejects explicit overwrite');
 check(store.getItem(M.key(gate,3))===corrupted,'bad slot raw data retained');
 const altered=M.read(gate,store,4);altered.record.progress.timelineRev=rev+1;store.setItem(M.key(gate,4),JSON.stringify(altered));
 check(!M.writable(gate,store,4)&&!M.save(gate,store,4,snap,'mage',{overwrite:true}),'future manual revision blocked');
 const source=M.read(gate,store,5),pure=JSON.stringify(source),pass='QA-only-2027-safe🔐';
 const enc=await M.encryptEntry(source,pass),enc2=await M.encryptEntry(source,pass);
 check(enc!==enc2&&!enc.includes('テスト🔥')&&!enc.includes('検証カウンタ'),'authenticated encryption randomized and no readable fields');
 check(JSON.stringify(await M.decryptEntry(enc,pass))===pure,'encrypted file lossless round trip');
 for(const [raw,key] of [[enc,'wrong-passphrase-1234'],[enc.slice(0,-3),pass],[JSON.stringify({...JSON.parse(enc),iterations:1}),pass],[JSON.stringify({...JSON.parse(enc),data:JSON.parse(enc).data.replace(/^./,JSON.parse(enc).data[0]==='A'?'B':'A')}),pass]]){
  let rejected=false;try{await M.decryptEntry(raw,key);}catch{rejected=true;}check(rejected,'wrong password or modified/truncated encrypted file rejected');
 }
 check(M.importEntry(gate,fresh,17,await M.decryptEntry(enc,pass)),'import encrypted file into blank storage');
 check(!fresh.getItem(gate.SAVE),'external import changes only formal slot');
 check(JSON.stringify(M.read(gate,fresh,17))===pure,'import preserves all fields and metadata');
 const url=await M.encryptShare(source,pass);check(url&&url.startsWith('https://')&&url.includes('#gedou-save=')&&url.length<=6000,'encrypted share URL');
 const hash=new URL(url).hash;check(JSON.stringify(await M.decryptShare(hash,pass))===pure,'URL lossless round trip');
 let invalidShare=false;try{await M.decryptShare(hash,'wrong-passphrase-1234');}catch{invalidShare=true;}check(invalidShare,'wrong URL passphrase rejected');
 check(M.importEntry(gate,fresh,18,await M.decryptShare(hash,pass)),'URL imported into independent blank slot');
 check(JSON.stringify(M.read(gate,fresh,18))===pure,'URL restored same snapshot');
 const result=M.restore(gate,fresh,17);check(!!result,'manual restore from external file');check(result.record.progress.slot!==source.record.progress.slot&&result.record.rainProgress.slot!==source.record.rainProgress.slot,'new branch IDs for both routes');
 const restored=gate.record(fresh);
 for(const k of ['c','i','point','choice','lost','burnedChoices','lostEpisodes','finalBurnRainLosses','flags','toriiIntroduced','giftConsumed','finalBitePresented','inventory','growth'])check(JSON.stringify(restored.progress[k])===JSON.stringify(source.record.progress[k]),'restored field '+k);
 check(restored.totalPlayMs===source.record.totalPlayMs&&restored.cleared===source.record.cleared&&restored.rainCleared===source.record.rainCleared,'play clock and clear flags restored');
 check(fresh.getItem('shakudo17map2-8-5-'+restored.progress.slot)===coordinate&&fresh.getItem('shakudo17map2-11-3-'+restored.rainProgress.slot)===coordinate,'restores field positions under new branch IDs');
 G.write(fresh,restored.progress.slot,{heroes:{'メイジ':999}});check(JSON.stringify(M.read(gate,fresh,17))===pure,'playing restored branch cannot change saved snapshot');
 const rollback=memory();check(M.importEntry(gate,rollback,1,source),'rollback fixture');const rawBefore=JSON.stringify(normalized);rollback.setItem(gate.SAVE,rawBefore);
 const origSet=rollback.setItem;rollback.setItem=(k,v)=>{if(k===gate.SAVE)throw Error('QuotaExceededError');origSet(k,v);};
 const keysBefore=JSON.stringify([...rollback.data.entries()]);check(!M.restore(gate,rollback,1),'quota failure reports restore failure');check(JSON.stringify([...rollback.data.entries()])===keysBefore,'failed restore removes partial field records');
 const future=memory(),futureRaw=JSON.stringify(record(seed(8,1,rev+1)));future.setItem(gate.SAVE,futureRaw);check(gate.blockedByNewerSave(future),'online outdated runtime detects newer save');check(!gate.save(future,seed(2,1))&&!gate.importRecord(future,JSON.stringify(normalized))&&!M.importEntry(gate,future,1,source),'newer standard blocks all old writes');check(!gate.start(memory(),'test',future),'new game cannot erase future progress');check(future.getItem(gate.SAVE)===futureRaw,'newer data untouched');
 const bad=memory();bad.setItem(gate.SAVE,'{broken');check(gate.writeRecord(bad,normalized),'recovery can save while preserving bad raw data');check([...bad.data.entries()].some(([k,v])=>k.startsWith(gate.SAVE+'.recovery.unreadable.')&&v==='{broken'),'unreadable standard bytes retained in quarantine');
 const badFull=memory();badFull.setItem(gate.SAVE,'{broken');badFull.setItem=()=>{throw Error('QuotaExceededError');};check(!gate.writeRecord(badFull,normalized)&&badFull.getItem(gate.SAVE)==='{broken','reject repair if raw backup cannot be written');
 const full=memory();full.setItem(M.key(gate,1),pure);full.setItem=()=>{throw Error('QuotaExceededError');};check(!M.importEntry(gate,full,1,source,{overwrite:true})&&full.getItem(M.key(gate,1))===pure,'quota failure keeps old slot');
 const base=new URL('https://example.test/GedouHukakugo/v1.7/v2.1/'),media=globalThis.GedouAssetCache,offline=globalThis.GedouOffline;
 const gameCache=media.cacheName(base),offlineMeta=offline.metaCache(base),offlineName=offline.packCache(base,'v21-test-1234'),keys=new Set([gameCache,offlineMeta,offlineName,'other-site-cache','gedou-saves-indexeddb']);
 const beforeCache=JSON.stringify([...fresh.data.entries()]);const deleted=await T.clearScoped({keys:async()=>[...keys],delete:async k=>keys.delete(k)},base,media,offline);
 check(deleted.length===3&&keys.has('other-site-cache')&&keys.has('gedou-saves-indexeddb'),'cache reset deletes only game media/offline caches');check(JSON.stringify([...fresh.data.entries()])===beforeCache,'cache reset preserves all save/local data');

 // Test the IndexedDB backup contract using an isolated asynchronous transaction double.
 // Real browsers use their native IDB; the model intentionally injects write/abort failures.
 const DB=new Map();let failDB=false,opened=false;
 const fakeDB={objectStoreNames:{contains:()=>opened},createObjectStore(){opened=true;},close(){},transaction(_name,mode){
  if(failDB)throw Error('IDB unavailable');
  const tx={error:null,aborted:false,abort(){this.aborted=true;this.error=Error('aborted');queueMicrotask(()=>this.onabort?.());},objectStore(){return {
   get(key){const req={};queueMicrotask(()=>{if(tx.aborted)return;req.result=DB.get(key);req.onsuccess?.();queueMicrotask(()=>{if(!tx.aborted)tx.oncomplete?.();});});return req;},
   put(value,key){if(tx.aborted||mode!=='readwrite')throw Error('no write');DB.set(key,structuredClone(value));}
  };}};return tx;
 }};
 const fakeIndexedDB={open(){const req={result:fakeDB};queueMicrotask(()=>{if(!opened)req.onupgradeneeded?.();req.onsuccess?.();});return req;}};
 const durableStore=memory(),originalLS=Object.getOwnPropertyDescriptor(globalThis,'localStorage'),originalIDB=Object.getOwnPropertyDescriptor(globalThis,'indexedDB'),originalBackup=globalThis.GedouDurableSave;
 Object.defineProperty(globalThis,'localStorage',{value:durableStore,configurable:true});Object.defineProperty(globalThis,'indexedDB',{value:fakeIndexedDB,configurable:true});
 const D=globalThis.GedouDurableSave=require('./durable-standard-save.js');
 try{
  check(gate.writeRecord(durableStore,normalized),'durable standard fixture saved');
  durableStore.setItem('shakudo17map2-8-5-'+progress.slot,coordinate);
  const pr=await D.protect(gate,durableStore);check(pr.ok&&DB.has(gate.SAVE),'IDB backup updated');
  const durableRaw=durableStore.getItem(gate.SAVE);durableStore.removeItem(gate.SAVE);durableStore.removeItem('shakudo17map2-8-5-'+progress.slot);
  const recovery=await D.recover(gate,durableStore);check(recovery.ok&&recovery.recovered&&durableStore.getItem(gate.SAVE)===durableRaw,'missing primary restored exactly');
  check(durableStore.getItem('shakudo17map2-8-5-'+progress.slot)===coordinate,'backup restores missing field coordinate');
  durableStore.setItem(gate.SAVE,'{damaged');
  const damagedRecovery=await D.recover(gate,durableStore);check(damagedRecovery.ok&&damagedRecovery.recovered,'corrupt primary recovered from durable backup');
  check([...durableStore.data.values()].includes('{damaged'),'durable recovery preserves damaged raw data');
  const newer=JSON.stringify(record(seed(8,1,rev+1)));durableStore.setItem(gate.SAVE,newer);
  const newerRecovery=await D.recover(gate,durableStore);check(!newerRecovery.ok&&durableStore.getItem(gate.SAVE)===newer,'durable recovery never replaces future primary');
  durableStore.setItem(gate.SAVE,durableRaw);failDB=true;const failedProtection=await D.protect(gate,durableStore);check(!failedProtection.ok&&durableStore.getItem(gate.SAVE)===durableRaw,'IDB failure leaves valid primary exactly intact');failDB=false;
 }finally{
  globalThis.GedouDurableSave=originalBackup;if(originalLS)Object.defineProperty(globalThis,'localStorage',originalLS);else delete globalThis.localStorage;
  if(originalIDB)Object.defineProperty(globalThis,'indexedDB',originalIDB);else delete globalThis.indexedDB;
 }
 console.log('OK '+(checks-initialChecks)+' manual save/export/recovery/cache safety assertions; '+checks+' total');
 // Optional fixture for isolated browser end-to-end QA. No personal data.
 if(process.env.GEDOU_QA_FIXTURE_DIR){const fs=require('node:fs'),path=require('node:path');fs.mkdirSync(process.env.GEDOU_QA_FIXTURE_DIR,{recursive:true});
  const b=M.read(gate,store,5);b.fields=b.fields.map(f=>({...f,prefix:'qa-'+f.prefix}));const testStorage=memory();check(M.importEntry(qa,testStorage,1,b),'construct QA isolated scope fixture');const e=M.read(qa,testStorage,1);
  fs.writeFileSync(path.join(process.env.GEDOU_QA_FIXTURE_DIR,'qa-test.gedou'),await M.encryptEntry(e,pass));fs.writeFileSync(path.join(process.env.GEDOU_QA_FIXTURE_DIR,'qa-share.txt'),await M.encryptShare(e,pass));}
}
saveSafety().catch(e=>{console.error(e);process.exitCode=1;});
