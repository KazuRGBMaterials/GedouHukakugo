/* One standard recovery record, independent of CacheStorage and localStorage.
   IDB is origin-scoped; clearing all website data can still remove it. */
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouDurableSave=api;})(globalThis,root=>{
'use strict';
const DB='gedou.shakudo.standard-backup.v2',STORE='standard',VERSION=1,MAX=4*1024*1024;
let connection=null,tail=Promise.resolve(),bound=false;
function actual(storage){try{return storage===root.localStorage||!!storage?.__gedouRecoveryToken;}catch{return false;}}
function scopeFor(gate,storage,record=null){return storage?.__gedouRecoveryScope?gate.SAVE+'.recovery.'+(record?.writeEpoch?storage.__gedouRecoveryToken+'.'+record.writeEpoch:storage.__gedouRecoveryScope):gate.SAVE;}
function available(r){return !!(r&&(r.progress||r.rainProgress||r.cleared||r.totalPlayMs));}
function readRaw(storage,key){try{const raw=storage.getItem(key);return {ok:true,raw,value:raw===null?null:JSON.parse(raw)};}catch{try{return {ok:true,raw:storage.getItem(key),value:null};}catch{return {ok:false};}}}
function future(gate,record){return [record?.progress,record?.rainProgress].some(p=>Number(p?.timelineRev)>Number(gate.revision()));}
function primary(gate,storage){const s=readRaw(storage,gate.SAVE);return {...s,valid:s.value&&gate.validateRecord(s.value),future:future(gate,s.value)};}
function fieldValid(raw){if(typeof raw!=='string'||raw.length>8000)return false;try{const v=JSON.parse(raw);return v?.schema==='gedo-field-save'&&v.version===1&&v.mode==='main'&&/^[0-9a-f]{8}$/.test(v.mapFingerprint)&&Number.isFinite(v.x)&&Number.isFinite(v.y)&&['N','NE','E','SE','S','SW','W','NW'].includes(v.facing)&&Number.isInteger(v.skill)&&v.skill>=0&&v.skill<4&&(v.xSkill===undefined||Number.isInteger(v.xSkill)&&v.xSkill>=0&&v.xSkill<4)&&typeof v.savedAt==='string'&&v.savedAt.length<=40;}catch{return false;}}
function slots(r){return [...new Set([r?.progress?.slot,r?.rainProgress?.slot].filter(Boolean))];}
function cleanFields(gate,r,fields){const validSlots=slots(r),seen=new Set(),pattern=gate.qa?/^qa-shakudo17map2-\d+-\d+-$/:/^shakudo17map2-\d+-\d+-$/;return (Array.isArray(fields)?fields:[]).slice(0,256).filter(f=>f&&validSlots.includes(f.slot)&&typeof f.prefix==='string'&&pattern.test(f.prefix)&&fieldValid(f.raw)&&!seen.has(f.prefix+f.slot)&&!!seen.add(f.prefix+f.slot)).map(({slot,prefix,raw})=>({slot,prefix,raw}));}
function capture(gate,storage,allowLegacy=false){
 if(!gate?.ready()||gate.blockedByNewerSave?.(storage))return null;
 const p=primary(gate,storage);if(!p.ok||p.future)return null;
 const record=p.valid||(allowLegacy?gate.record(storage):null);if(!record)return null;
 if(!p.valid&&!available(record))return null;
 for(const part of [record.progress,record.rainProgress])if(part?.slot&&root.GedouRpgGrowth)part.growth=root.GedouRpgGrowth.read(storage,part.slot,part.growth);
 const clean=gate.validateRecord(record);if(!clean)return null;
 const rows=[];try{for(let i=0;i<storage.length&&rows.length<256;i++){const k=storage.key(i);if(typeof k!=='string')continue;for(const slot of slots(clean)){if(!k.endsWith(slot))continue;const prefix=k.slice(0,-slot.length),pattern=gate.qa?/^qa-shakudo17map2-\d+-\d+-$/:/^shakudo17map2-\d+-\d+-$/;if(pattern.test(prefix))rows.push({slot,prefix,raw:storage.getItem(k)});}}}catch{}
 return cleanEnvelope(gate,{version:VERSION,scope:gate.SAVE,writtenAt:Date.now(),record:clean,fields:cleanFields(gate,clean,rows)});
}
function cleanEnvelope(gate,v){try{if(!v||v.version!==VERSION||v.scope!==gate.SAVE||!Number.isSafeInteger(v.writtenAt)||v.writtenAt<0||JSON.stringify(v).length>MAX)return null;const record=gate.validateRecord(v.record);if(!record)return null;return {version:VERSION,scope:gate.SAVE,writtenAt:v.writtenAt,record,fields:cleanFields(gate,record,v.fields)};}catch{return null;}}
function open(){if(connection)return connection;connection=new Promise((resolve,reject)=>{let req,timer;let done=false;const fail=e=>{if(done)return;done=true;clearTimeout(timer);connection=null;reject(e);};try{if(!root.indexedDB)throw Error('IDB unavailable');req=root.indexedDB.open(DB,VERSION);timer=setTimeout(()=>fail(Error('IDB timeout')),3000);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(STORE))req.result.createObjectStore(STORE);};req.onerror=()=>fail(req.error);req.onblocked=()=>fail(Error('IDB blocked'));req.onsuccess=()=>{if(done){req.result.close();return;}done=true;clearTimeout(timer);const db=req.result;db.onversionchange=()=>{db.close();connection=null;};resolve(db);};}catch(e){fail(e);}});return connection;}
async function get(scope){const db=await open();return new Promise((resolve,reject)=>{let tx;try{tx=db.transaction(STORE,'readonly');const req=tx.objectStore(STORE).get(scope);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.onabort=()=>reject(tx.error);}catch(e){reject(e);}});}
async function put(gate,val,storage){const db=await open();return new Promise((resolve,reject)=>{let tx;try{tx=db.transaction(STORE,'readwrite');const store=tx.objectStore(STORE),scope=scopeFor(gate,storage,val.record),req=store.get(scope);req.onsuccess=()=>{if(future(gate,req.result?.record)){tx.abort();return;}if(!req.result||Number(req.result.writtenAt)<=val.writtenAt)store.put(val,scope);};req.onerror=()=>reject(req.error);tx.oncomplete=()=>resolve(true);tx.onabort=tx.onerror=()=>reject(tx.error);}catch(e){reject(e);}});}
function schedule(gate,storage){if(!actual(storage))return Promise.resolve(false);const val=capture(gate,storage);if(!val)return Promise.resolve(false);const work=tail.catch(()=>{}).then(()=>put(gate,val,storage)).catch(()=>false);tail=work;return work;}
function restore(gate,storage,v){if(!available(v.record))return false;const check=primary(gate,storage);if(!check.ok||check.valid||check.future||gate.blockedByNewerSave?.(storage))return false;
 const created=[];try{
  // Only write missing field records, never replace a valid coordinate record.
  for(const row of v.fields){const k=row.prefix+row.slot,old=storage.getItem(k);if(fieldValid(old))continue;storage.setItem(k,row.raw);if(storage.getItem(k)!==row.raw)throw Error('field restore verification failed');created.push([k,old]);}
  if(!(gate.restoreRecord?gate.restoreRecord(storage,v.record):gate.writeRecord?gate.writeRecord(storage,v.record):gate.importRecord(storage,JSON.stringify(v.record))))throw Error('primary restore failed');return true;
 }catch{for(const [k,old] of created)try{if(old===null)storage.removeItem(k);else storage.setItem(k,old);}catch{}return false;}
}
function listen(gate,storage){if(bound||!actual(storage)||typeof root.addEventListener!=='function')return;bound=true;root.addEventListener('storage',e=>{if(e.storageArea!==storage)return;const p=primary(gate,storage);if(!p.valid)return;const keys=slots(p.valid);if(e.key===gate.SAVE||keys.some(slot=>e.key==='gedou.field.xp.v1.'+slot||typeof e.key==='string'&&e.key.endsWith(slot)&&e.key.startsWith(gate.qa?'qa-shakudo17map2-':'shakudo17map2-')))schedule(gate,storage);});root.addEventListener('pagehide',()=>schedule(gate,storage));root.document?.addEventListener('visibilitychange',()=>{if(root.document.hidden)schedule(gate,storage);});}
async function recover(gate,storage){
 if(!actual(storage)||!gate?.ready())return {ok:false,reason:'not-ready'};
 listen(gate,storage);const first=primary(gate,storage);
 if(first.valid){schedule(gate,storage);return {ok:true,recovered:false};}
 if(!first.ok||first.future||gate.blockedByNewerSave?.(storage))return {ok:false,reason:'blocked'};
 try{const raw=await get(scopeFor(gate,storage)),backup=cleanEnvelope(gate,raw),now=primary(gate,storage);if(now.valid||now.future)return {ok:true,recovered:false};if(raw&&!backup)return {ok:false,reason:'invalid-backup'};
 if(backup&&available(backup.record)){
  const legacy=gate.record(storage);
  if(available(legacy)&&Date.parse(legacy.savedAt)>Date.parse(backup.record.savedAt))return {ok:true,recovered:false};
  const restored=restore(gate,storage,backup);return {ok:restored,recovered:restored};
 }
 // Existing legacy data stays untouched until the normal first write.
 return {ok:true,recovered:false};
 }catch{return {ok:false,reason:'storage-unavailable'};}
}
async function protect(gate,storage,{persist=false}={}){
 let persistence=Promise.resolve(false);
 if(persist)try{persistence=Promise.resolve(root.navigator?.storage?.persist?.()).then(Boolean).catch(()=>false);}catch{}
 if(!actual(storage)||!gate?.ready())return {ok:false,persisted:await persistence,reason:'not-ready'};
 await tail.catch(()=>{});const recovered=await recover(gate,storage);if(!recovered.ok&&!primary(gate,storage).valid)return {...recovered,persisted:await persistence};const val=capture(gate,storage,true);if(!val)return {ok:recovered.ok,persisted:await persistence,reason:recovered.reason||'no-save'};
 try{await tail.catch(()=>{});await put(gate,val,storage);return {ok:true,persisted:await persistence};}catch{return {ok:false,persisted:await persistence,reason:'storage-unavailable'};}
}
// Recovery branches never overwrite the normal backup. Return only the
// latest valid generation for each recovery token, for explicit title resume.
async function listRecovery(gate){
 if(!gate?.ready())return [];
 try{const db=await open(),prefix=gate.SAVE+'.recovery.';return await new Promise((resolve,reject)=>{const rows=new Map(),tx=db.transaction(STORE,'readonly'),range=root.IDBKeyRange?.bound(prefix,prefix+'\uffff'),req=tx.objectStore(STORE).openCursor(range);
  req.onsuccess=()=>{const c=req.result;if(!c)return;const k=String(c.key);if(k.startsWith(prefix)){const suffix=k.slice(prefix.length),token=suffix.split('.')[0],v=cleanEnvelope(gate,c.value);if(v&&available(v.record)&&(!rows.has(token)||rows.get(token).writtenAt<v.writtenAt))rows.set(token,v);}c.continue();};
  req.onerror=()=>reject(req.error);tx.onabort=()=>reject(tx.error);tx.oncomplete=()=>resolve([...rows.values()].sort((a,b)=>b.writtenAt-a.writtenAt));});
 }catch{return [];}
}
return Object.freeze({schedule,recover,protect,listRecovery});
});