/* Production 1.9. Separate from v1.6.54 and the non-saving trial. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouRainGate=api;})(globalThis,()=>{
 // Only an explicit QA query opts in; ordinary users use the unchanged production keys.
 const qa=typeof location!=='undefined'&&new URLSearchParams(location.search).get('qa')==='1',scope=qa?'.qa':'';
 const PREVIOUS='gedou.shakudo.production.v1.8.two-part.record.v1'+scope,OLD='gedou.shakudo.production.v1.6.56.two-part.record.v1'+scope,LEGACY='gedou.shakudo.production.v1.6.56.record.v1'+scope,SAVE='gedou.shakudo.production.v1.9.two-part.record.v1'+scope,RUN='gedou.shakudo.production.v1.9.two-part.run.v1'+scope,SCHEMA='gedou.shakudo.production.v1.6.56';
 // Current author timeline revision 43 (max index is the chapter-end checkpoint).
 const bounds=[12,39,45,41,64,74,73,77,152,50,47,109,18,41,42];
 // Earlier chapter 5 versions retained two dialogue rows now removed.
 const maxIndex=s=>s.c===2&&(typeof s.timelineRev!=='number'||s.timelineRev<41)?46:s.c===4&&(typeof s.timelineRev!=='number'||s.timelineRev<42)?61:s.c===4&&s.timelineRev===42?62:s.c===5&&(typeof s.timelineRev!=='number'||s.timelineRev<26)?76:s.c===7&&(typeof s.timelineRev!=='number'||s.timelineRev<29)?74:s.c===7&&s.timelineRev===34?80:s.c===9&&(typeof s.timelineRev!=='number'||s.timelineRev<33)?54:s.c===8&&(typeof s.timelineRev!=='number'||s.timelineRev<34)?150:s.c===14&&(typeof s.timelineRev!=='number'||s.timelineRev<37)?39:s.c===14&&(typeof s.timelineRev==='number'&&s.timelineRev<39)?41:s.c===13&&(typeof s.timelineRev!=='number'||s.timelineRev<38)?35:bounds[s.c];
 const memories=new Set(['レイン','ロザ','那由多','パッツェ','タチバナ','ジェシカ','アンジェ','メイ','コロ','ヘルオル','ナナシ','アルゲノン','四谷吏理']);
 function progress(s){
  if(!s||typeof s!=='object'||!Number.isInteger(s.c)||s.c<1||s.c>14||!Number.isInteger(s.i)||s.i<0||s.i>maxIndex(s)||!Number.isInteger(s.point)||s.point<0||s.point>9999||typeof s.slot!=='string'||s.slot.length>100||!Array.isArray(s.lost)||s.lost.some(x=>!memories.has(x))||typeof s.complete!=='boolean'||(s.complete&&(s.c!==14||s.i!==maxIndex(s))))return null;
  if(!s.choice||typeof s.choice!=='object'||Array.isArray(s.choice))return null;
  const choice={};for(const [k,v] of Object.entries(s.choice)){if(!/^\d{1,2}-\d{1,3}$/.test(k)||typeof v!=='string'||v.length>300)return null;choice[k]=v;}
  const clean={c:s.c,i:s.i,point:s.point,lost:[...new Set(s.lost)],slot:s.slot,choice,complete:s.complete};
  if(s.burnedChoices!==undefined){
    const allowed=new Set(["rain","roza","nayuta","tachibana","jessica","patze","riri","ange-mei-koro","hellor","nanashi","algenon","ear","vision","balance",...Array.from({length:11},(_,i)=>"ep"+String(i+1).padStart(2,"0"))]);
    if(!Array.isArray(s.burnedChoices)||s.burnedChoices.some(x=>!allowed.has(x)))return null;clean.burnedChoices=[...new Set(s.burnedChoices)];
  }
  if(s.lostEpisodes!==undefined){if(!Array.isArray(s.lostEpisodes)||s.lostEpisodes.some(x=>!Number.isInteger(x)||x<1||x>11))return null;clean.lostEpisodes=[...new Set(s.lostEpisodes)];}
  if(s.finalBurnRainLosses!==undefined){if(!Number.isInteger(s.finalBurnRainLosses)||s.finalBurnRainLosses<0||s.finalBurnRainLosses>2)return null;clean.finalBurnRainLosses=s.finalBurnRainLosses;}
  if(s.giftConsumed===true)clean.giftConsumed=true;
  if(s.finalBitePresented===true)clean.finalBitePresented=true;
  if(['number','string'].includes(typeof s.timelineRev))clean.timelineRev=s.timelineRev;
  return clean;
 }
 function empty(){return {schema:SCHEMA,cleared:false,progress:null,rainProgress:null,rainCleared:false,savedAt:null}}
 function validateRecord(r){
  if(!r||r.schema!==SCHEMA||typeof r.cleared!=='boolean')return null;
  const p=r.progress===null?null:progress(r.progress);
  if(r.progress!==null&&!p)return null;
  const rain=r.rainProgress==null?null:progress(r.rainProgress);
  if(r.rainProgress!=null&&(!rain||![11,14].includes(rain.c)))return null;
  return {schema:SCHEMA,cleared:r.cleared,progress:p,rainProgress:rain,rainCleared:r.rainCleared===true,savedAt:typeof r.savedAt==='string'?r.savedAt:null};
 }
 function record(storage){try{const txt=storage.getItem(SAVE),old=txt===null?(storage.getItem(PREVIOUS)??storage.getItem(OLD)??storage.getItem(LEGACY)):null;return txt?validateRecord(JSON.parse(txt))||empty():old?validateRecord(JSON.parse(old))||empty():empty()}catch{return empty()}}
 function write(storage,r){const clean=validateRecord(r);if(!clean)return false;try{storage.setItem(SAVE,JSON.stringify(clean));return true}catch{return false}}
 function save(storage,s){const p=progress(s);if(!p)return false;const r=record(storage);r.progress=p;r.savedAt=new Date().toISOString();return write(storage,r)}
 function read(storage){return record(storage).progress}
 function cleared(storage){return record(storage).cleared}
 function start(session,token){try{session.setItem(RUN,token);return true}catch{return false}}
 function claim(session,token,c,i){if(!token||c!==1||i!==0)return false;try{if(session.getItem(RUN)!==token)return false;session.removeItem(RUN);return true}catch{return false}}
 function finish(storage,live,s,end){const p=progress(s);if(!live||!p||p.c!==14||p.i!==end||!p.complete)return false;return write(storage,{...record(storage),schema:SCHEMA,cleared:true,progress:p,savedAt:new Date().toISOString()})}
 function readRain(storage){return record(storage).rainProgress}
 function saveRain(storage,s){const p=progress(s),r=record(storage);if(!r.cleared||!p||![11,14].includes(p.c))return false;r.rainProgress=p;r.savedAt=new Date().toISOString();return write(storage,r)}
 function finishRain(storage,s,end){const p=progress(s),r=record(storage);if(!r.cleared||!p||p.c!==14||p.i!==end||!p.complete)return false;r.rainProgress=p;r.rainCleared=true;r.savedAt=new Date().toISOString();return write(storage,r)}
 function exportRecord(storage){return JSON.stringify(record(storage),null,2)}
 function importRecord(storage,raw){if(typeof raw!=='string'||raw.length>200000)return false;try{const validated=validateRecord(JSON.parse(raw));if(!validated)return false;return write(storage,validated)}catch{return false}}
 return Object.freeze({SCHEMA,SAVE,RUN,qa,cleared,start,claim,finish,save,read,record,exportRecord,importRecord,validateRecord,readRain,saveRain,finishRain});
});

