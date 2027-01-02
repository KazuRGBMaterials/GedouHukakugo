/* Production 2.1. Separate from v1.6.54 and the non-saving trial. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouRainGate=api;})(globalThis,()=>{
 // Only an explicit QA query opts in; ordinary users use the unchanged production keys.
 const qa=typeof location!=='undefined'&&new URLSearchParams(location.search).get('qa')==='1',scope=qa?'.qa':'';
 const offline=typeof location!=='undefined'&&location.pathname.includes('/__offline__/');
 const PREVIOUS='gedou.shakudo.production.v2.0.two-part.record.v1'+scope,PRIOR='gedou.shakudo.production.v1.9.two-part.record.v1'+scope,OLDER='gedou.shakudo.production.v1.8.two-part.record.v1'+scope,OLD='gedou.shakudo.production.v1.6.56.two-part.record.v1'+scope,LEGACY='gedou.shakudo.production.v1.6.56.record.v1'+scope,SAVE='gedou.shakudo.production.v2.1.two-part.record.v1'+scope,RUN='gedou.shakudo.production.v2.1.two-part.run.v1'+scope,SCHEMA='gedou.shakudo.production.v1.6.56';
 // The exact chapter bounds and historical migration are supplied by two-part-boot.js.
 // This module never guesses a current save limit and never writes on read.
 let model=null,session=null;
 function configure(data,revision,migrate,limit,routes,scarf=null){
  if(!Array.isArray(data)||data.length<2||!Number.isInteger(revision)||revision<1||typeof migrate!=='function'||typeof limit!=='function'||data.some((c,i)=>c.id!==i||!Array.isArray(c.events)||!c.events.length))return false;
  const bounds=data.map(c=>c.events.length),last=bounds.length-1;
  const rainChapters=new Set(Object.keys(routes?.rain||{}).map(Number));
  if(!rainChapters.size||!rainChapters.has(last)||[...rainChapters].some(c=>!Number.isInteger(c)||c<1||c>last))return false;
  const ends=new Set([bounds[last]]);
  for(let rev=1;rev<revision;rev++){const n=limit(rev,last);if(Number.isInteger(n)&&n>=0)ends.add(n);}
  model={bounds,last,revision,migrate,limit,ends,rainChapters,fieldNames:data.map(c=>c.events.map(row=>typeof row==='string'&&row.startsWith('@')?row.slice(1).split('｜')[0]:null)),scarf:typeof scarf==='function'?scarf:null};globalThis.GedouStoryFlags?.configure(data,routes);return true;
 }
 const ready=()=>!!model;
 function parseRevision(value){
  if(value===undefined||value===null)return null;
  if(typeof value==='string'&&/^\d+$/.test(value))value=Number(value);
  return Number.isInteger(value)&&value>=1&&value<=model.revision?value:NaN;
 }
 function validPosition(c,i,revision,complete=false){
  if(!model||!Number.isInteger(c)||c<1||c>model.last||!Number.isInteger(i)||i<0)return false;
  const end=revision===null||revision===model.revision?model.bounds[c]:model.limit(revision,c);
  if(!Number.isInteger(end)||end<0)return false;
  if(complete)return c===model.last&&(revision===null?model.ends.has(i):i===end);
  return i<=end;
 }
 function choiceValid(choice,revision){
  if(!choice||typeof choice!=='object'||Array.isArray(choice))return false;
  return Object.entries(choice).every(([k,v])=>{if(!/^\d{1,2}-\d{1,3}$/.test(k)||typeof v!=='string'||v.length>300)return false;const [c,i]=k.split('-').map(Number);if(c<0||c>model.last)return false;const end=revision===null||revision===model.revision?model.bounds[c]:model.limit(revision,c);return Number.isInteger(end)&&i<=end;});
 }
 const memories=new Set(['レイン','ロザ','那由多','パッツェ','タチバナ','ジェシカ','アンジェ','メイ','コロ','ヘルオル','ナナシ','アルゲノン','四谷吏理']);
 function progress(s){
  if(!model||!s||typeof s!=='object'||!Number.isInteger(s.c)||!Number.isInteger(s.i)||!Number.isInteger(s.point)||s.point<0||s.point>9999||typeof s.slot!=='string'||s.slot.length>100||!Array.isArray(s.lost)||s.lost.some(x=>!memories.has(x))||typeof s.complete!=='boolean')return null;
  const revision=parseRevision(s.timelineRev);
  if(Number.isNaN(revision)||!validPosition(s.c,s.i,revision,s.complete)||!choiceValid(s.choice,revision))return null;
  // Numbered historical saves migrate first. Untagged legacy saves retain their
  // previous raw positions; a known historical completion is moved to today's end.
  let moved={...s,choice:{...s.choice},timelineRev:model.revision};
  if(revision!==null&&revision!==model.revision){moved=model.migrate({...s,timelineRev:revision});if(!moved)return null;}
  if(s.complete)moved={...moved,i:model.bounds[model.last]};
  if(!validPosition(moved.c,moved.i,model.revision,moved.complete)||!choiceValid(moved.choice,model.revision))return null;
  const clean={c:moved.c,i:moved.i,point:moved.point,lost:[...new Set(s.lost)],slot:s.slot,choice:{...moved.choice},complete:s.complete,timelineRev:model.revision};
  if(moved.legacyRecovery!==undefined){
   const origin=moved.legacyRecovery,r=origin?.timelineRev;
   if(!origin||typeof origin!=='object'||!Number.isInteger(r)||r<1||r>=model.revision||!validPosition(origin.c,origin.i,r)||!Number.isInteger(origin.point)||origin.point<0||origin.point>9999)return null;
   clean.legacyRecovery={c:origin.c,i:origin.i,timelineRev:r,point:origin.point};
  }
  if(s.burnedChoices!==undefined){
    const allowed=new Set(["rain","roza","nayuta","tachibana","jessica","patze","riri","ange-mei-koro","hellor","nanashi","algenon","ear","vision","balance",...Array.from({length:11},(_,i)=>"ep"+String(i+1).padStart(2,"0"))]);
    if(!Array.isArray(s.burnedChoices)||s.burnedChoices.some(x=>!allowed.has(x)))return null;clean.burnedChoices=[...new Set(s.burnedChoices)];
  }
  if(s.lostEpisodes!==undefined){if(!Array.isArray(s.lostEpisodes)||s.lostEpisodes.some(x=>!Number.isInteger(x)||x<1||x>11))return null;clean.lostEpisodes=[...new Set(s.lostEpisodes)];}
  if(s.finalBurnRainLosses!==undefined){if(!Number.isInteger(s.finalBurnRainLosses)||s.finalBurnRainLosses<0||s.finalBurnRainLosses>2)return null;clean.finalBurnRainLosses=s.finalBurnRainLosses;}
  if(s.growth!==undefined){const growth=globalThis.GedouRpgGrowth;if(growth)clean.growth=growth.normalize(s.growth);else if(s.growth&&typeof s.growth==='object'&&!Array.isArray(s.growth)&&JSON.stringify(s.growth).length<=180000)clean.growth=JSON.parse(JSON.stringify(s.growth));}
  if(s.inventory!==undefined){
   const inventory=globalThis.GedouInventory;
   if(inventory)clean.inventory=inventory.normalize(s.inventory);
   else if(s.inventory&&typeof s.inventory==='object'&&!Array.isArray(s.inventory)&&JSON.stringify(s.inventory).length<=350000)clean.inventory=JSON.parse(JSON.stringify(s.inventory));
  }
  if(model.scarf&&globalThis.GedouInventory?.withScarf)clean.inventory=globalThis.GedouInventory.withScarf(clean.inventory,model.scarf(clean),globalThis.GedouInventory.scarfMemoryLost(clean));
  if(s.flags!==undefined){const registry=globalThis.GedouStoryFlags;if(!registry)return null;const flags=registry.normalize(s.flags);if(!flags)return null;clean.flags=flags;}
  // A revisit is a checkpoint location, not a story cursor. Invalid optional metadata never invalidates the main save.
  const loc=s.revisitLocation;
  if(!s.complete&&loc&&typeof loc==='object'&&!Array.isArray(loc)&&Number.isInteger(loc.c)&&loc.c>=1&&loc.c<=moved.c&&Number.isInteger(loc.i)&&loc.i>=0&&typeof loc.name==='string'&&loc.name.length<=80){
   const rows=model.fieldNames[loc.c]||[], anchorName=loc.c===1&&loc.name==='ラボ裏'&&clean.flags?.entries?.jessica_training_advanced?.value===true?'ラボ・歩行試験':loc.name, candidates=rows.map((name,i)=>name===anchorName?i:-1).filter(i=>i>=0);
   const i=rows[loc.i]===anchorName?loc.i:revision!==model.revision&&candidates.length===1?candidates[0]:-1;
   if(i>=0&&(loc.c<moved.c||i<moved.i)){
    const r={c:loc.c,i,name:loc.name};
    if(Number.isFinite(loc.x)&&Number.isFinite(loc.y)&&loc.x>=0&&loc.y>=0&&loc.x<=100000&&loc.y<=100000&&typeof loc.mapFingerprint==='string'&&/^[0-9a-f]{8}$/.test(loc.mapFingerprint)&&['N','NE','E','SE','S','SW','W','NW'].includes(loc.facing)&&Number.isInteger(loc.skill)&&loc.skill>=0&&loc.skill<=3&&Number.isInteger(loc.xSkill)&&loc.xSkill>=0&&loc.xSkill<=3)Object.assign(r,{x:loc.x,y:loc.y,mapFingerprint:loc.mapFingerprint,facing:loc.facing,skill:loc.skill,xSkill:loc.xSkill});
    if(typeof loc.hero==='string'&&['メイジ','レイン','ロザ','那由多','パッツェ','タチバナ','ジェシカ'].includes(loc.hero)&&!clean.lost.includes(loc.hero))r.hero=loc.hero;
    clean.revisitLocation=r;
   }
  }
  if(s.toriiIntroduced!==undefined){if(typeof s.toriiIntroduced!=='boolean')return null;clean.toriiIntroduced=s.toriiIntroduced;}
  if(s.giftConsumed!==undefined){if(typeof s.giftConsumed!=='boolean')return null;clean.giftConsumed=s.giftConsumed;}
  if(s.finalBitePresented!==undefined){if(typeof s.finalBitePresented!=='boolean')return null;clean.finalBitePresented=s.finalBitePresented;}
  return clean;
 }
 function empty(){return {schema:SCHEMA,cleared:false,progress:null,rainProgress:null,rainCleared:false,savedAt:null,totalPlayMs:0}}
 function validateRecord(r){
  if(!model||!r||r.schema!==SCHEMA||typeof r.cleared!=='boolean')return null;
  const p=r.progress===null?null:progress(r.progress);
  if(r.progress!==null&&!p)return null;
  const rain=r.rainProgress==null?null:progress(r.rainProgress);
  if(r.rainProgress!=null&&(!rain||!model.rainChapters.has(rain.c)))return null;
  return {schema:SCHEMA,cleared:r.cleared,progress:p,rainProgress:rain,rainCleared:r.rainCleared===true,savedAt:typeof r.savedAt==='string'?r.savedAt:null,totalPlayMs:Number.isSafeInteger(r.totalPlayMs)&&r.totalPlayMs>=0?r.totalPlayMs:0,...(typeof r.writeEpoch==='string'&&/^[a-zA-Z0-9-]{1,100}$/.test(r.writeEpoch)?{writeEpoch:r.writeEpoch}:{})};
 }
 function blockedByNewerSave(storage){
  let raw;try{raw=storage.getItem(SAVE);}catch{return true;}
  if(raw===null||raw==='')return false;
  try{const r=JSON.parse(raw);return [r?.progress,r?.rainProgress].some(s=>Number(s?.timelineRev)>(model?.revision??73));}
  catch{return offline;} // Online recovery may use an intact older record, but must preserve unreadable bytes before writing.
 }
 function preserveUnreadable(storage){
  const raw=storage.getItem(SAVE);if(raw===null)return true;
  try{if(validateRecord(JSON.parse(raw)))return true;}catch{}
  let hash=2166136261;for(let i=0;i<raw.length;i++)hash=Math.imul(hash^raw.charCodeAt(i),16777619);
  const base=SAVE+'.recovery.unreadable.'+(hash>>>0).toString(16);
  for(let i=0;i<32;i++){const k=base+(i?'.'+i:''),old=storage.getItem(k);if(old===raw)return true;if(old===null){storage.setItem(k,raw);return storage.getItem(k)===raw;}}
  return false;
 }
 function record(storage){if(blockedByNewerSave(storage))return empty();
  if(!model)return empty();
  // Invalid or unreadable newer data never hides an intact older save. Reading
  // does not delete, repair or write any of these versioned keys.
  for(const key of [SAVE,PREVIOUS,PRIOR,OLDER,OLD,LEGACY])try{const txt=storage.getItem(key);if(txt!==null){const valid=validateRecord(JSON.parse(txt));if(valid)return valid;}}catch{}
  return empty();
 }
 function write(storage,r){if(blockedByNewerSave(storage))return false;const clean=validateRecord(r);if(!clean)return false;try{if(!preserveUnreadable(storage))return false;const raw=JSON.stringify(clean);storage.setItem(SAVE,raw);if(storage.getItem(SAVE)!==raw)return false;try{globalThis.GedouDurableSave?.schedule(api,storage);}catch{}return true}catch{return false}}
 // Each running story document binds to the standard save branch it opened.
 // A replacement (manual/JSON restore, new game/route) changes the epoch atomically
 // with the record. Stale tabs must never write old progress or playtime over it.
 const routeKey=route=>route==='rain'?'rainProgress':'progress';
 const epoch=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2);
 function bindSession(storage,route,slot,options={}){
  const replace=options.replace===true;
  if(!model||!['mage','rain'].includes(route)||typeof slot!=='string'||!slot||blockedByNewerSave(storage))return false;
  const r=record(storage),expectedSlot=r[routeKey(route)]?.slot??null;
  if(!replace&&slot!==expectedSlot||Object.prototype.hasOwnProperty.call(options,'expectedEpoch')&&options.expectedEpoch!==r.writeEpoch)return false;
  // Claim exclusive ownership before resuming even the same saved slot.
  // Otherwise two independent continue tabs share the same generation and
  // an older tab can overwrite progress made by the newer one.
  if(!replace){r.writeEpoch=epoch();if(!write(storage,r))return false;}
  session={storage,route,slot,expectedSlot,epoch:r.writeEpoch,replace:!!replace};return true;
 }
 function sessionCurrent(storage,r){
  if(blockedByNewerSave(storage))return false;
  if(!session)return true;
  if(session.storage!==storage)return false;
  const current=r||record(storage);
  return current.writeEpoch===session.epoch&&(current[routeKey(session.route)]?.slot??null)===session.expectedSlot;
 }
 function writeRecord(storage,r){return write(storage,{...r,writeEpoch:epoch()});}
 function commitProgress(storage,p,route,finish=false){
  const r=record(storage),key=routeKey(route);
  if(route==='rain'&&(!r.cleared||!model.rainChapters.has(p.c)))return false;
  if(session&&(!sessionCurrent(storage,r)||session.route!==route||session.slot!==p.slot))return false;
  if(session?.replace||r[key]?.slot!==p.slot)r.writeEpoch=epoch();
  r[key]=p;r.savedAt=new Date().toISOString();
  if(finish){if(route==='rain')r.rainCleared=true;else r.cleared=true;}
  if(!write(storage,r))return false;
  if(session){session.expectedSlot=p.slot;session.epoch=r.writeEpoch;session.replace=false;}
  return true;
 }
 function save(storage,s){const p=progress(s);return !!p&&commitProgress(storage,p,'mage');}
 function addPlayTime(storage,ms){if(!model||!Number.isSafeInteger(ms)||ms<=0||ms>604800000||session?.replace||!sessionCurrent(storage))return false;const r=record(storage);r.totalPlayMs=Math.min(Number.MAX_SAFE_INTEGER,r.totalPlayMs+ms);return write(storage,r);}
 function formatPlayTime(ms){const sec=Math.floor(Math.max(0,Number(ms)||0)/1000),h=Math.floor(sec/3600),m=Math.floor(sec/60)%60,s=sec%60;return h+'時間'+String(m).padStart(2,'0')+'分'+String(s).padStart(2,'0')+'秒';}
 function read(storage){return record(storage).progress}
 function cleared(storage){return record(storage).cleared}
 const runBaseline=storage=>{const r=record(storage);return JSON.stringify([r.writeEpoch??null,r.progress?.slot??null,r.rainProgress?.slot??null]);};
 function start(session,token,storage=typeof localStorage==='undefined'?null:localStorage){if(storage&&blockedByNewerSave(storage))return false;try{if(storage)session.setItem(RUN+'.baseline',runBaseline(storage));else session.removeItem(RUN+'.baseline');session.setItem(RUN,token);return true}catch{return false}}
 function claim(session,token,c,i,storage=typeof localStorage==='undefined'?null:localStorage){if(storage&&blockedByNewerSave(storage))return false;if(!token||c!==1||i!==0)return false;try{if(session.getItem(RUN)!==token)return false;const baseline=session.getItem(RUN+'.baseline');session.removeItem(RUN);session.removeItem(RUN+'.baseline');return baseline===null||!!storage&&baseline===runBaseline(storage)}catch{return false}}
 function finish(storage,live,s,end){const p=progress(s);if(!live||!p||p.c!==model.last||p.i!==end||!p.complete)return false;return commitProgress(storage,p,'mage',true);}
 function readRain(storage){return record(storage).rainProgress}
 function saveRain(storage,s){const p=progress(s);return !!p&&commitProgress(storage,p,'rain');}
 function finishRain(storage,s,end){const p=progress(s);if(!p||p.c!==model.last||p.i!==end||!p.complete)return false;return commitProgress(storage,p,'rain',true);}
 function exportRecord(storage){return JSON.stringify(record(storage),null,2)}
 function importRecord(storage,raw){if(typeof raw!=='string'||raw.length>200000)return false;try{const validated=validateRecord(JSON.parse(raw));if(!validated)return false;return writeRecord(storage,validated)}catch{return false}}
 const api=Object.freeze({SCHEMA,SAVE,RUN,PREVIOUS,qa,configure,ready,revision:()=>model?.revision,cleared,start,claim,finish,save,read,record,bindSession,sessionCurrent,writeRecord,restoreRecord:write,exportRecord,importRecord,validateRecord,readRain,saveRain,finishRain,blockedByNewerSave,addPlayTime,formatPlayTime});return api;
});

