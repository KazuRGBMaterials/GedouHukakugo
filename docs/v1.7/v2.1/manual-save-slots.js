/* Manual save slots are independent copies of the established two-part save. */
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouManualSaves=api;})(globalThis,root=>{
'use strict';
const COUNT=100,PAGE_SIZE=10,OVERWRITE_HOLD_MS=1500,VERSION=1,copy=x=>JSON.parse(JSON.stringify(x));
const validIndex=n=>Number.isInteger(n)&&n>=1&&n<=COUNT;
const key=(gate,n)=>validIndex(n)?gate.SAVE+'.manual.'+String(n).padStart(2,'0'):null;
const available=r=>!!(r?.progress||r?.rainProgress||r?.cleared);
const partSlots=r=>new Set([r?.progress?.slot,r?.rainProgress?.slot].filter(Boolean));
function validField(raw){if(typeof raw!=='string'||raw.length>8000)return false;try{const x=JSON.parse(raw);return x?.schema==='gedo-field-save'&&x.version===1&&x.mode==='main'&&typeof x.mapFingerprint==='string'&&/^[0-9a-f]{8}$/.test(x.mapFingerprint)&&Number.isFinite(x.x)&&Number.isFinite(x.y)&&['N','NE','E','SE','S','SW','W','NW'].includes(x.facing)&&Number.isInteger(x.skill)&&x.skill>=0&&x.skill<4&&(x.xSkill===undefined||Number.isInteger(x.xSkill)&&x.xSkill>=0&&x.xSkill<4)&&typeof x.savedAt==='string'&&x.savedAt.length<=40;}catch{return false;}}
function fieldPrefix(gate,prefix){return (gate.qa?/^qa-shakudo17map2-\d+-\d+-$/ : /^shakudo17map2-\d+-\d+-$/).test(prefix);}
function cleanFields(gate,record,rows){const slots=partSlots(record),seen=new Set();return (Array.isArray(rows)?rows:[]).slice(0,256).filter(x=>{if(!x||!slots.has(x.slot)||typeof x.prefix!=='string'||!fieldPrefix(gate,x.prefix)||!validField(x.raw)||seen.has(x.prefix+x.slot))return false;seen.add(x.prefix+x.slot);return true;}).map(({slot,prefix,raw})=>({slot,prefix,raw}));}
function collectFields(gate,storage,r){const rows=[];try{for(let i=0;i<storage.length&&rows.length<256;i++){const k=storage.key(i);if(typeof k!=='string')continue;for(const slot of partSlots(r)){if(!k.endsWith(slot))continue;const prefix=k.slice(0,-slot.length);if(!fieldPrefix(gate,prefix))continue;const raw=storage.getItem(k);if(validField(raw))rows.push({slot,prefix,raw});}}}catch{}return cleanFields(gate,r,rows);}
const HEROES=['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','アンジェ','メイ','テイマー','ヒルダ','タチバナ','コロ'];
const cleanText=(v,max)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max):'';
function cleanMeta(record,route,raw={}){
 const p=record?.[route==='rain'?'rainProgress':'progress'];let fallback={};try{fallback=(root.GedouSaveMetaFor||root.parent?.GedouSaveMetaFor)?.(p,route)||{};}catch{}const names=Array.isArray(raw?.party)?raw.party.map(x=>typeof x==='string'?x:x?.name):Array.isArray(fallback.party)?fallback.party:[];
 const hero=HEROES.includes(raw?.hero)?raw.hero:HEROES.includes(fallback.hero)?fallback.hero:route==='rain'?'レイン':'メイジ';
 const party=[...new Set([hero,...names.filter(x=>HEROES.includes(x))])].slice(0,6);
 return {hero,party:party.map(name=>({name,level:Math.max(1,Math.min(10,root.GedouRpgGrowth?.info(p?.growth,name)?.level||1))})),chapter:cleanText(raw?.chapter||fallback.chapter,80),place:cleanText(raw?.place||fallback.place,80)||'記録地点不明',playerName:cleanText(raw?.playerName,40),label:cleanText(raw?.label,80),favorite:raw?.favorite===true,protected:raw?.protected===true,legacy:raw?.legacy===true||!raw?.hero};
}
function cleanEntry(gate,p){if(!p||p.version!==VERSION||!['mage','rain'].includes(p.route)||!Number.isFinite(Date.parse(p.savedAt)))return null;const record=gate.validateRecord(p.record);return available(record)&&record[p.route==='rain'?'rainProgress':'progress']?{version:VERSION,route:p.route,savedAt:p.savedAt,record,fields:cleanFields(gate,record,p.fields),meta:cleanMeta(record,p.route,p.meta)}:null;}
const oldKey=(gate,n)=>gate.PREVIOUS&&validIndex(n)?gate.PREVIOUS+'.manual.'+String(n).padStart(2,'0'):null;
function rawSlot(gate,storage,n){const own=storage.getItem(key(gate,n));const old=oldKey(gate,n);return own!==null?own:old?storage.getItem(old):null;}
// Named-slot persistence is independent from the standard story cursor. The
// legacy localStorage entries are never deleted. An IndexedDB transaction is
// verified through a separate read transaction before reporting success.
function createSlotStorage(gate,native){
 const prefix=gate.SAVE+'.manual.', legacyPrefix=gate.PREVIOUS?gate.PREVIOUS+'.manual.':null;
 const records=new Map(),pending=new Map(),conflicts=new Set();
 let db=null,initError='',backend='localStorage',lastError='',unsafeDB=false;
 const keys=Array.from({length:COUNT},(_,i)=>key(gate,i+1));
 const manual=k=>typeof k==='string'&&keys.includes(k);
 const localRaw=k=>{try{return native.getItem(k)??(legacyPrefix?native.getItem(legacyPrefix+k.slice(prefix.length)):null);}catch{return null;}};
 const req=r=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('IndexedDB request timeout')),10000);r.onsuccess=()=>{clearTimeout(timer);resolve(r.result);};r.onerror=()=>{clearTimeout(timer);reject(r.error||Error('IndexedDB request failed'));};});
 const txDone=t=>new Promise((resolve,reject)=>{const timer=setTimeout(()=>{try{t.abort()}catch{};reject(Error('IndexedDB transaction timeout'));},10000);t.oncomplete=()=>{clearTimeout(timer);resolve();};t.onabort=t.onerror=()=>{clearTimeout(timer);reject(t.error||Error('IndexedDB transaction failed'));};});
 function openDB(){return new Promise((resolve,reject)=>{let finished=false;const timer=setTimeout(()=>{finished=true;reject(Error('IndexedDB open timeout'));},3500);try{const r=root.indexedDB.open('gedou-shakudo-named-saves',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('slots'))r.result.createObjectStore('slots');};r.onsuccess=()=>{clearTimeout(timer);if(finished){r.result.close();return;}finished=true;resolve(r.result);};r.onerror=()=>{clearTimeout(timer);if(!finished){finished=true;reject(r.error||Error('IndexedDB open failed'));}};r.onblocked=()=>{clearTimeout(timer);if(!finished){finished=true;reject(Error('IndexedDB blocked'));}};}catch(e){clearTimeout(timer);reject(e);}});}
 function localChanged(k,row){const l=localRaw(k);return l!==row?.baseLocal&&l!==row?.raw&&l!==null;}
 function inspectConflict(k,row){if(row&&localChanged(k,row)){conflicts.add(k);return true;}conflicts.delete(k);return false;}
 async function refresh(){if(!db)return false;try{const t=db.transaction('slots','readonly'),done=txDone(t),s=t.objectStore('slots');const [rows]=await Promise.all([Promise.all(keys.map(k=>req(s.get(k)))),done]);for(let i=0;i<keys.length;i++){const k=keys[i],r=rows[i];if(r&&typeof r.raw==='string'){records.set(k,r);inspectConflict(k,r);}else{records.delete(k);conflicts.delete(k);}}return true;}catch(e){lastError='IDB_READ:'+String(e?.name||e?.message||e);return false;}}
 // Only promote absent DB keys. Copy the exact old bytes; don't overwrite
 // a newer DB row, nor remove localStorage even if copying succeeds.
 async function migrate(){const candidates=keys.filter(k=>!records.has(k)).map(k=>[k,localRaw(k)]).filter(([k,raw])=>{if(raw===null)return false;try{return !!cleanEntry(gate,JSON.parse(raw));}catch{return false;}});
  if(!candidates.length)return true;
  try{const t=db.transaction('slots','readwrite'),done=txDone(t),s=t.objectStore('slots');
   for(const [k,raw] of candidates){const q=s.get(k);q.onsuccess=()=>{if(q.result===undefined&&localRaw(k)===raw)s.put({raw,baseLocal:raw,stamp:Date.now(),previousRaw:null},k);};}
   await done;return refresh();
  }catch(e){lastError='IDB_MIGRATE:'+String(e?.name||e?.message||e);return false;}
 }
 async function init(){try{if(!root.indexedDB)throw Error('IndexedDB unavailable');db=await openDB();db.onversionchange=()=>{db.close();db=null;};if(!await refresh()){unsafeDB=true;throw Error(lastError);}await migrate();backend='IndexedDB';return true;}catch(e){initError='IDB_OPEN:'+String(e?.name||'Error')+':'+String(e?.message||'').slice(0,100);if(db)try{db.close()}catch{}db=null;return false;}}
 function getItem(k){if(!manual(k))return native.getItem(k);if(pending.has(k))return pending.get(k).raw;const row=records.get(k);if(row){inspectConflict(k,row);return row.raw;}return native.getItem(k);}
 function setItem(k,v){if(!manual(k))return native.setItem(k,v);const row=records.get(k);pending.set(k,{raw:String(v),expectedDB:row?.raw??null,expectedLocal:localRaw(k)});}
 function removeItem(k){if(manual(k)){pending.delete(k);throw Error('named slot deletion is disabled');}return native.removeItem(k);}
 function abort(){pending.clear();}
 const error=(code,e,bytes)=>({ok:false,code:code+(e?':'+String(e.name||'Error')+':'+String(e.message||'').slice(0,100):''),bytes,backend});
 async function flush(){if(pending.size!==1){abort();return error('NO_STAGED_SLOT',null,0);}const [[k,p]]=pending;pending.clear();const bytes=new TextEncoder().encode(p.raw).length;
  if(conflicts.has(k)||localRaw(k)!==p.expectedLocal){await refresh();return error('SLOT_CHANGED',null,bytes);}
  if(!db){if(unsafeDB||records.has(k))return error('IDB_UNAVAILABLE_PREVIOUS_PRESERVED',null,bytes);
   try{native.setItem(k,p.raw);if(native.getItem(k)!==p.raw)return error('LS_READBACK_MISMATCH',null,bytes);return {ok:true,backend:'localStorage',bytes,notice:initError};}
   catch(e){return error('LS_WRITE'+(initError?' / '+initError:''),e,bytes);}
  }
  try{const t=db.transaction('slots','readwrite'),done=txDone(t),s=t.objectStore('slots');let rejected=false;
   const q=s.get(k);q.onsuccess=()=>{const prev=q.result;if((prev?.raw??null)!==p.expectedDB||localRaw(k)!==p.expectedLocal||prev&&localChanged(k,prev)){rejected=true;try{t.abort()}catch{};return;}
    try{s.put({raw:p.raw,baseLocal:p.expectedLocal,stamp:Date.now(),previousRaw:prev?.raw??p.expectedLocal},k);}catch{try{t.abort()}catch{}}};
   try{await done;}catch(e){if(rejected){await refresh();return error('SLOT_CHANGED',null,bytes);}throw e;}
   const rt=db.transaction('slots','readonly'),rd=txDone(rt),[row]=await Promise.all([req(rt.objectStore('slots').get(k)),rd]);
   if(row?.raw!==p.raw){await refresh();return error('IDB_READBACK_MISMATCH',null,bytes);}
   records.set(k,row);conflicts.delete(k);
   // LocalStorage is a compatibility mirror only, after durable verification.
   // Never delete to make space. If quota is full the DB remains authoritative.
   let mirror=true;try{if(localRaw(k)!==p.expectedLocal)mirror=false;else {native.setItem(k,p.raw);mirror=native.getItem(k)===p.raw;}}catch{mirror=false;}
   return {ok:true,backend:'IndexedDB',bytes,mirrored:mirror};
  }catch(e){const fresh=await refresh();if(fresh&&!records.has(k)&&p.expectedDB===null&&localRaw(k)===p.expectedLocal){try{native.setItem(k,p.raw);if(native.getItem(k)===p.raw)return {ok:true,backend:'localStorage',bytes,notice:'IDB_WRITE_FAILED'};}catch(localError){return error('IDB_WRITE_AND_LS_WRITE',localError,bytes);}}return error('IDB_WRITE',e,bytes);}
 }
 const view={get length(){return native.length;},key:i=>native.key(i),getItem,setItem,removeItem};
 return {view,init,refresh,flush,abort,conflict:n=>conflicts.has(key(gate,n)),diagnostic:()=>({backend,initError,lastError}),close(){if(db)try{db.close()}catch{}db=null;}};
}

function read(gate,storage,n){if(!validIndex(n))return null;try{const raw=rawSlot(gate,storage,n);return raw===null?null:cleanEntry(gate,JSON.parse(raw));}catch{return null;}}
function occupied(gate,storage,n){try{return validIndex(n)&&rawSlot(gate,storage,n)!==null;}catch{return true;}}
function writable(gate,storage,n){const e=read(gate,storage,n);return validIndex(n)&&!gate.blockedByNewerSave?.(storage)&&(!occupied(gate,storage,n)||!!e&&!e.meta.protected);}
function list(gate,storage){return Array.from({length:COUNT},(_,i)=>{const index=i+1,slot=read(gate,storage,index);return {index,slot,occupied:occupied(gate,storage,index)};});}
function filterSlots(entries,{chapter='',character='',label='',favorites=false}={}){const needle=cleanText(label,80).toLocaleLowerCase();return entries.filter(e=>{const m=e.slot?.meta;if(!chapter&&!character&&!needle&&!favorites)return true;if(!m)return false;const c=e.slot.record[e.slot.route==='rain'?'rainProgress':'progress']?.c;return (!chapter||String(c)===String(chapter)||m.chapter===chapter)&&(!character||m.party.some(x=>x.name===character))&&(!needle||m.label.toLocaleLowerCase().includes(needle))&&(!favorites||m.favorite);});}
function snapshot(gate,storage){
 const record=gate.record(storage);if(!available(record))return null;
 for(const p of [record.progress,record.rainProgress])if(p?.slot&&root.GedouRpgGrowth)p.growth=root.GedouRpgGrowth.read(storage,p.slot,p.growth);
 const clean=gate.validateRecord(record);return clean?{...clean,manualFields:collectFields(gate,storage,clean)}:null;
}
// setItem can fail, or a stale browser storage view can silently ignore a write.
// Only exact readback from the actual destination (not the legacy fallback) counts.
let lastSaveFailure='';
function writeSlotVerified(gate,storage,n,entry){
 const k=key(gate,n);if(!k){lastSaveFailure='INVALID_SLOT';return false;}
 try{const raw=JSON.stringify(entry);if(!cleanEntry(gate,JSON.parse(raw))){lastSaveFailure='ENTRY_INVALID';return false;}
  storage.setItem(k,raw);const ok=storage.getItem(k)===raw&&!!read(gate,storage,n);lastSaveFailure=ok?'':'STAGE_READBACK';return ok;
 }catch(e){lastSaveFailure='STAGE_WRITE:'+String(e?.name||e?.message||e);return false;}
}
function save(gate,storage,n,record,route='mage',{overwrite=false,meta={}}={}){
 lastSaveFailure='SAVE_PRECONDITION';if(!validIndex(n)||!['mage','rain'].includes(route)||gate.blockedByNewerSave?.(storage))return false;
 let clean;try{clean=gate.validateRecord(copy(record));}catch(e){lastSaveFailure='RECORD_VALIDATE:'+String(e?.name||e?.message||e);return false;}if(!available(clean)||!clean[route==='rain'?'rainProgress':'progress']){lastSaveFailure='RECORD_INVALID';return false;}
 const previous=read(gate,storage,n);if(!writable(gate,storage,n)||(occupied(gate,storage,n)&&!overwrite)){lastSaveFailure='SLOT_NOT_WRITABLE';return false;}
 const names={playerName:previous?.meta.playerName||'',label:previous?.meta.label||'',favorite:previous?.meta.favorite===true,protected:false};
 return writeSlotVerified(gate,storage,n,{version:VERSION,route,savedAt:new Date().toISOString(),record:clean,fields:cleanFields(gate,clean,record.manualFields),meta:cleanMeta(clean,route,{...names,...meta})});
}
// Loading a snapshot starts a separate growth branch. Older autosave/slot XP
// keys are never overwritten, so future play cannot enrich a historical snapshot.
function fork(gate,record){
 const result=copy(record),mapping=new Map(),seed=root.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 for(const p of [result.progress,result.rainProgress])if(p?.slot){if(!mapping.has(p.slot))mapping.set(p.slot,'manual-'+seed+'-'+mapping.size);p.slot=mapping.get(p.slot);}
 result.savedAt=new Date().toISOString();return {record:gate.validateRecord(result),mapping};
}
function restore(gate,storage,n){
 if(!validIndex(n)||gate.blockedByNewerSave?.(storage))return null;
 const entry=read(gate,storage,n);if(!entry)return null;
 const {record,mapping}=fork(gate,entry.record);if(!available(record))return null;
 const created=[];try{for(const f of entry.fields){const slot=mapping.get(f.slot);if(!slot)continue;const k=f.prefix+slot;if(storage.getItem(k)!==null)throw Error('manual branch already exists');storage.setItem(k,f.raw);if(storage.getItem(k)!==f.raw)throw Error('Field restore readback failed');created.push(k);}if(!(gate.writeRecord?gate.writeRecord(storage,record):gate.importRecord(storage,JSON.stringify(record))))throw Error('primary write failed');return {route:entry.route,record};}catch{for(const k of created)try{storage.removeItem(k);}catch{}return null;}
}
function edit(gate,storage,n,changes,{unlock=false}={}){const entry=read(gate,storage,n);if(gate.blockedByNewerSave?.(storage)||!entry||!changes||entry.meta.protected&&changes.protected===false&&!unlock)return false;const meta=entry.meta={...entry.meta,playerName:cleanText(changes.playerName??entry.meta.playerName,40),label:cleanText(changes.label??entry.meta.label,80),favorite:typeof changes.favorite==='boolean'?changes.favorite:entry.meta.favorite,protected:typeof changes.protected==='boolean'?changes.protected:entry.meta.protected};return writeSlotVerified(gate,storage,n,entry);}
function importEntry(gate,storage,n,p,{overwrite=false}={}){if(!validIndex(n)||gate.blockedByNewerSave?.(storage))return false;const existing=read(gate,storage,n);if(!writable(gate,storage,n)||occupied(gate,storage,n)&&!overwrite)return false;const clean=cleanEntry(gate,p);if(!clean)return false;return writeSlotVerified(gate,storage,n,clean);}
const ENCRYPTED='GEDOU-SHAKUDO-ENCRYPTED',CRYPT_VERSION=1,ROUNDS=600000,MAX_PLAIN=4*1024*1024,MAX_FILE=6*1024*1024;
const cryptAvailable=()=>!!root.crypto?.subtle&&typeof root.crypto.getRandomValues==='function'&&typeof TextEncoder!=='undefined';
const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));return btoa(s);};
function unb64(s,min,max){if(typeof s!=='string'||s.length>Math.ceil(max/3)*4||s.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('invalid encrypted format');const raw=atob(s);if(raw.length<min||raw.length>max)throw Error('invalid encrypted size');return Uint8Array.from(raw,c=>c.charCodeAt(0));}
const textBytes=s=>new TextEncoder().encode(s);
const header=()=>({format:ENCRYPTED,version:CRYPT_VERSION,kdf:'PBKDF2-SHA256',iterations:ROUNDS,cipher:'AES-256-GCM'});
const aad=()=>textBytes(JSON.stringify(header()));
const passValid=p=>typeof p==='string'&&p.length>=12&&p.length<=1024;
async function derive(pass,salt){const basis=await root.crypto.subtle.importKey('raw',textBytes(pass),{name:'PBKDF2'},false,['deriveKey']);return root.crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ROUNDS,hash:'SHA-256'},basis,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
async function encryptEntry(entry,pass){if(!cryptAvailable())throw Error('暗号化を利用できないブラウザーです。');if(!passValid(pass))throw Error('パスフレーズは12文字以上で入力してください。');const plain=textBytes(JSON.stringify(entry));if(plain.length>MAX_PLAIN)throw Error('書き出し容量の上限を超えています。');const salt=root.crypto.getRandomValues(new Uint8Array(16)),iv=root.crypto.getRandomValues(new Uint8Array(12)),key=await derive(pass,salt),cipher=new Uint8Array(await root.crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(),tagLength:128},key,plain));return JSON.stringify({...header(),salt:b64(salt),iv:b64(iv),data:b64(cipher)});}
async function decryptEntry(raw,pass){if(!cryptAvailable())throw Error('暗号化を利用できないブラウザーです。');if(typeof raw!=='string'||raw.length>MAX_FILE||!passValid(pass))throw Error('暗号化ファイルかパスフレーズが不正です。');let env;try{env=JSON.parse(raw);}catch{throw Error('暗号化セーブファイルではありません。');}const h=header();if(!env||Object.entries(h).some(([k,v])=>env[k]!==v))throw Error('対応する暗号化セーブファイルではありません。');try{const salt=unb64(env.salt,16,16),iv=unb64(env.iv,12,12),cipher=unb64(env.data,16,MAX_PLAIN+16),key=await derive(pass,salt),plain=await root.crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad(),tagLength:128},key,cipher);return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(plain));}catch{throw Error('パスフレーズが違うか、ファイルが破損・改変されています。');}}
// Portable links contain an authenticated, encrypted binary envelope only.
// Version byte and encoding byte are authenticated alongside salt/IV; the
// URL fragment is never sent to the hosting server. The passphrase is separate.
const SHARE_PREFIX='#gedou-save=',SHARE_MAX_URL=6000,SHARE_ROOT='https://kazurgbmaterials.github.io/GedouHukakugo/',SHARE_VERSION=1;
const shareAad=codec=>textBytes('GEDOU-SHAKUDO-SHARE|1|PBKDF2-SHA256|600000|AES-256-GCM|'+codec);
const base64url=bytes=>b64(bytes).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function shareBytes(hash){
 if(typeof hash!=='string'||!hash.startsWith(SHARE_PREFIX)||hash.length+SHARE_ROOT.length>SHARE_MAX_URL)throw Error('セーブ共有URLが正しくないか長すぎます。');
 const tok=hash.slice(SHARE_PREFIX.length);if(!/^[A-Za-z0-9_-]+$/.test(tok)||tok.length%4===1)throw Error('セーブ共有URLが壊れています。');
 const raw=unb64(tok.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-tok.length%4)%4),46,SHARE_MAX_URL);
 if(base64url(raw)!==tok||raw[0]!==SHARE_VERSION||![0,1].includes(raw[1]))throw Error('未対応のセーブ共有URLです。');return raw;
}
async function streamBytes(bytes,stream,limit){
 const reader=new Blob([bytes]).stream().pipeThrough(stream).getReader();const chunks=[];let size=0;
 try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>limit)throw Error('セーブデータが大きすぎます。');chunks.push(value);}}
 catch(e){try{await reader.cancel();}catch{}throw e;}finally{reader.releaseLock();}
 const out=new Uint8Array(size);let at=0;for(const c of chunks){out.set(c,at);at+=c.length;}return out;
}
async function encryptShare(entry,pass){
 if(!cryptAvailable()||!passValid(pass))throw Error('12文字以上のパスフレーズを入力してください。');
 const plain=textBytes(JSON.stringify(entry));if(plain.length>MAX_PLAIN)throw Error('書き出し容量の上限を超えています。');
 let payload=plain,codec=0;
 if(typeof root.CompressionStream==='function'){try{const compressed=await streamBytes(plain,new root.CompressionStream('gzip'),MAX_PLAIN);if(compressed.length<plain.length){payload=compressed;codec=1;}}catch{}}
 // Avoid expensive encryption if even the smallest envelope cannot fit.
 if(Math.ceil((payload.length+46)*4/3)+SHARE_ROOT.length+SHARE_PREFIX.length>SHARE_MAX_URL)return null;
 const salt=root.crypto.getRandomValues(new Uint8Array(16)),iv=root.crypto.getRandomValues(new Uint8Array(12)),key=await derive(pass,salt);
 const cipher=new Uint8Array(await root.crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:shareAad(codec),tagLength:128},key,payload));
 const packed=new Uint8Array(30+cipher.length);packed.set([SHARE_VERSION,codec]);packed.set(salt,2);packed.set(iv,18);packed.set(cipher,30);
 const url=SHARE_ROOT+SHARE_PREFIX+base64url(packed);return url.length<=SHARE_MAX_URL?url:null;
}
async function decryptShare(hash,pass){
 if(!cryptAvailable()||!passValid(pass))throw Error('12文字以上のパスフレーズを入力してください。');
 const packed=shareBytes(hash),codec=packed[1];if(codec===1&&typeof root.DecompressionStream!=='function')throw Error('このブラウザーでは圧縮共有URLを読めません。送信元から暗号化ファイルを受け取ってください。');
 try{const key=await derive(pass,packed.slice(2,18));let plain=new Uint8Array(await root.crypto.subtle.decrypt({name:'AES-GCM',iv:packed.slice(18,30),additionalData:shareAad(codec),tagLength:128},key,packed.slice(30)));
 if(codec===1)plain=await streamBytes(plain,new root.DecompressionStream('gzip'),MAX_PLAIN);if(plain.length>MAX_PLAIN)throw Error('oversize');
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(plain));}
 catch{throw Error('パスフレーズが違うか、共有URLが破損・改変されています。');}
}
const isShareHash=hash=>typeof hash==='string'&&hash.startsWith(SHARE_PREFIX);
const PORTRAITS={
 'メイジ':['story-assets/adopted-mage-1220.webp',352,352,0,0,352],
 'ロザ':['story-assets/adopted-roza-1220.webp',352,352,0,0,352],
 'レイン':['rain-bun/neutral.webp',352,352,0,0,352],
 '那由多':['story-assets/adopted-nayuta-1220.webp',352,352,0,0,352],
 'パッツェ':['../v1.3/art/birth.webp',768,960,230,280,220],
 'ジェシカ':['../v1.3/art/awakening.webp',768,960,307,0,155],
 'メイ':['../v1.3/art/awakening.webp',768,960,596,405,135],
 'アンジェ':["data:image/webp;base64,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",170,155,66,0,104],
 'タチバナ':['../v1.5/art/tachibana.webp',400,400,0,0,400]
};
function face(name,level){
 const el=document.createElement('span');el.className='manual-face';el.title=name+' Lv'+level;el.setAttribute('aria-label',el.title);
 const art=PORTRAITS[name];if(art){const [url,w,h,x,y,crop]=art;const img=document.createElement('img');img.alt=name;img.loading='lazy';img.src=url.startsWith('data:')?url:new URL(url,root.location.href).href;Object.assign(img.style,{position:'absolute',width:w/crop*100+'%',height:h/crop*100+'%',left:-x/crop*100+'%',top:-y/crop*100+'%'});img.onerror=()=>{img.remove();el.textContent=name[0];};el.append(img);}else el.textContent=name[0]||'?';
 return el;
}
// A destructive write waits for two visible, red warnings. The original
// record is never changed during warning, encryption, download or cancellation.
function backupSnapshot(gate,storage,preferred='mage'){
 const snap=snapshot(gate,storage);if(!snap)return null;
 const route=preferred==='rain'&&snap.rainProgress?'rain':snap.progress?'mage':snap.rainProgress?'rain':null;if(!route)return null;
 const record=gate.validateRecord(snap);if(!record)return null;
 return cleanEntry(gate,{version:VERSION,route,savedAt:new Date().toISOString(),record,fields:snap.manualFields,meta:cleanMeta(record,route,{})});
}
// In-game saving only replaces a selected, unprotected slot. A lighter
// confirmation is appropriate; the critical external-import guard is separate.
function confirmOrdinary({label,watch=()=>null}={}){
 return new Promise(resolve=>{
  if(typeof document==='undefined'||document.getElementById('gedou-overwrite-dialog')?.open){resolve(false);return;}
  let original;try{original=watch();}catch{resolve(false);return;}
  const trigger=document.activeElement,d=document.createElement('dialog');d.id='gedou-overwrite-dialog';d.setAttribute('aria-labelledby','gedou-ordinary-heading');
  const style=document.createElement('style');style.textContent='#gedou-overwrite-dialog{box-sizing:border-box;width:min(90vw,450px);max-height:90dvh;overflow:auto;background:#182330;color:#ffecd1;border:1px solid #b58b5d;border-radius:10px;padding:14px}#gedou-overwrite-dialog::backdrop{background:#050a12b5}#gedou-overwrite-dialog h2{font:bold 17px/1.4 system-ui}#gedou-overwrite-dialog p{font:14px/1.5 system-ui}#gedou-overwrite-dialog .ordinary-red{color:#ff7373;font-weight:700}#gedou-overwrite-dialog button{padding:9px;min-height:40px;margin:5px 4px;background:#293c4d;border:1px solid #6f8496;color:#ffecd1;border-radius:7px}#gedou-overwrite-dialog :focus-visible{outline:2px solid #ffd18a;outline-offset:2px}';
  const title=document.createElement('h2');title.id='gedou-ordinary-heading';title.textContent='確認';
  const what=document.createElement('p');what.textContent=label;
  const question=document.createElement('p'),red=document.createElement('strong');red.className='ordinary-red';red.textContent='上書き';question.append(red,'します。よろしいですか？');
  const yes=document.createElement('button'),no=document.createElement('button');yes.type=no.type='button';yes.textContent='はい';no.textContent='キャンセル';
  let answer=false;yes.onclick=()=>{try{if(watch()!==original){what.textContent='記録が変更されたため、中止しました。';yes.disabled=true;return;}}catch{return;}answer=true;d.close();};no.onclick=()=>d.close();
  function keys(e){if(!d.open)return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();(document.activeElement===yes?no:yes).focus();}else if(['x','X','z','Z'].includes(e.key)&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();if(['z','Z'].includes(e.key))no.click();else(document.activeElement===yes?yes:no).click();}}
  d.append(style,title,what,question,yes,no);document.body.append(d);root.addEventListener('keydown',keys,true);d.addEventListener('close',()=>{root.removeEventListener('keydown',keys,true);d.remove();trigger?.focus?.();resolve(answer);},{once:true});
  try{d.showModal();no.focus();}catch{root.removeEventListener('keydown',keys,true);d.remove();resolve(false);}
 });
}
function confirmOverwrite({label,backup=null,watch=()=>null,filename='GEDOU-SHAKUDO-BACKUP.gedou'}={}){
 return new Promise(resolve=>{
  if(typeof document==='undefined'||document.getElementById('gedou-overwrite-dialog')?.open){resolve(false);return;}
  let original;try{original=watch();}catch{resolve(false);return;}
  const trigger=document.activeElement,d=document.createElement('dialog');d.id='gedou-overwrite-dialog';d.setAttribute('aria-labelledby','gedou-overwrite-heading');
  const style=document.createElement('style');style.textContent='#gedou-overwrite-dialog{box-sizing:border-box;max-width:min(92vw,540px);width:100%;max-height:90dvh;overflow:auto;color:#fff;background:#2a151a;border:2px solid #ff6b6b;border-radius:10px;padding:16px;z-index:100000}#gedou-overwrite-dialog::backdrop{background:#170007b9}#gedou-overwrite-dialog .overwrite-red{color:#ff8c8c;font:bold 17px/1.5 system-ui}#gedou-overwrite-dialog h2{font:bold 20px/1.4 system-ui;color:#ff8c8c}#gedou-overwrite-dialog p{font:14px/1.45 system-ui}#gedou-overwrite-dialog button,#gedou-overwrite-dialog a{display:block;width:100%;margin:8px 0;padding:10px;box-sizing:border-box;border:1px solid #a67a7a;background:#493139;color:#fff;text-align:center;border-radius:7px;text-decoration:none;font:600 14px/1.3 system-ui}#gedou-overwrite-dialog .overwrite-danger{background:#8b212d;border-color:#ff7575}#gedou-overwrite-dialog label{display:grid;gap:5px;margin:8px 0}#gedou-overwrite-dialog input{min-width:0;min-height:36px;padding:6px;box-sizing:border-box}#gedou-overwrite-dialog button:disabled{opacity:.4}#gedou-overwrite-dialog :focus-visible{outline:2px solid #ffe0bc;outline-offset:2px}#gedou-overwrite-dialog .overwrite-hold{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}#gedou-overwrite-dialog .overwrite-hold::after{content:"";position:absolute;bottom:0;left:0;height:5px;width:0;background:#ffe0bc;pointer-events:none}#gedou-overwrite-dialog .overwrite-hold[data-holding=true]::after{animation:gedou-overwrite-hold 1.5s linear forwards}@keyframes gedou-overwrite-hold{to{width:100%}}';
  const body=document.createElement('div'),warning='先に外部出力をしないと、あなたの大切なデータが消えます。';
  d.append(style,body);document.body.append(d);
  let answer=false,url=null,working=false;
  const btn=(text,fn,danger=false)=>{const b=document.createElement('button');b.type='button';b.textContent=text;if(danger)b.className='overwrite-danger';b.onclick=fn;return b;};
  const holds=new Set();
  function holdBtn(text,fn,danger=true){
   const b=btn(text+'（1.5秒長押し）',()=>{},danger);b.classList.add('overwrite-hold');b.setAttribute('aria-label',text+'、1.5秒長押し');b.dataset.holdPress='true';
   let timer=null,source=null,completed=false;
   const stop=()=>{if(timer!==null)clearTimeout(timer);timer=null;source=null;delete b.dataset.holding;};
   const start=kind=>{if(timer!==null||b.disabled||completed||!d.open||!b.isConnected)return false;source=kind;b.dataset.holding='true';timer=setTimeout(()=>{if(!d.open||!b.isConnected||b.disabled||source!==kind){stop();return;}completed=true;stop();fn();},OVERWRITE_HOLD_MS);return true;};
   b._gedouHoldStart=start;b._gedouHoldStop=stop;holds.add(stop);
   b.addEventListener('pointerdown',ev=>{if(ev.button!==0||!ev.isPrimary)return;ev.preventDefault();b.focus();if(start('p'+ev.pointerId))try{b.setPointerCapture(ev.pointerId);}catch{}});
   b.addEventListener('pointermove',ev=>{if(source!=='p'+ev.pointerId)return;const r=b.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)stop();});
   for(const type of ['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(type,stop);
   b.addEventListener('contextmenu',e=>e.preventDefault());
   b.addEventListener('click',ev=>{ev.preventDefault();ev.stopImmediatePropagation();});
   b.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ev.stopPropagation();if(!ev.repeat)start('key'+ev.key);}});
   b.addEventListener('keyup',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();ev.stopPropagation();stop();}});
   return b;
  }
  const cancelHolds=()=>{for(const stop of holds)stop();};root.addEventListener('blur',cancelHolds);root.addEventListener('pagehide',cancelHolds);
  const para=(text,red=false)=>{const p=document.createElement('p');p.textContent=text;if(red)p.className='overwrite-red';return p;};
  const heading=text=>{const h=document.createElement('h2');h.id='gedou-overwrite-heading';h.textContent=text;return h;};
  const cancel=()=>{answer=false;d.close();};
  const unchanged=()=>{try{return watch()===original;}catch{return false;}};
  function first(){
   const exp=btn('先に外部出力しますか？（暗号化バックアップ）',prepare);exp.disabled=!backup||!cryptAvailable();
   const next=holdBtn('外部出力せず次へ',()=>last(false),true),stop=btn('キャンセル',cancel);
   body.replaceChildren(heading('警告 1 / 2：セーブ上書き'),para(label+' の元の記録が上書きされます。'),para(warning,true),exp,...(exp.disabled?[para('この記録は暗号化出力できません。キャンセルして元の記録を確認することを推奨します。')]:[]),next,stop);
   (exp.disabled?stop:exp).focus();
  }
  function last(exported){
   const yes=holdBtn('上書きする（元の記録を置き換える）',()=>{
    if(!unchanged()){body.replaceChildren(heading('中止：記録が変更されました'),para('別の画面で記録が更新されたため、何も上書きしません。',true),btn('閉じる',cancel));return;}
    answer=true;d.close();
   },true),stop=btn('キャンセル',cancel);
   body.replaceChildren(heading('最終警告 2 / 2'),para(label+' の上書きを実行します。',true),para(warning,true),para(exported?'外部出力を保存できたことを確認してから実行してください。':'外部出力を行っていません。上書き後、元の記録を復元できない場合があります。'),yes,stop);stop.focus();
  }
  function prepare(){
   if(!backup||!cryptAvailable())return;
   const pass=document.createElement('input'),again=document.createElement('input');for(const x of [pass,again]){x.type='password';x.autocomplete='new-password';x.maxLength=1024;}
   const f=(text,el)=>{const l=document.createElement('label');l.append(text,el);return l;};
   const status=para('12文字以上。パスフレーズを忘れると復元できません。');status.setAttribute('role','status');
   const go=btn('暗号化する',async()=>{if(working)return;const secret=pass.value;if(!passValid(secret)||again.value!==secret){status.textContent='12文字以上の同じパスフレーズを入力してください。';return;}working=true;go.disabled=true;pass.value='';again.value='';
    try{const encoded=await encryptEntry(backup,secret);if(!d.open)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob([encoded],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download=filename;link.textContent='暗号化バックアップを保存';const next=holdBtn('保存できたので最終確認へ',()=>last(true),false);next.disabled=true;link.addEventListener('click',()=>{next.disabled=false;});body.replaceChildren(heading('暗号化バックアップ'),para('先にファイルを保存し、保存先を確認してください。まだ上書きは行っていません。'),link,next,btn('キャンセル',cancel));link.focus();}
    catch(err){status.textContent=err.message||'暗号化できませんでした。記録は変更していません。';}
    finally{working=false;go.disabled=false;}
   });
   body.replaceChildren(heading('上書き前の外部出力'),para(warning,true),status,f('パスフレーズ',pass),f('確認入力',again),go,btn('戻る',()=>{if(!working)first();}),btn('キャンセル',cancel));pass.focus();
  }
  function keys(ev){
   if(!d.open||ev.target?.matches?.('input,textarea,select'))return;
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','x','X','z','Z'].includes(ev.key))return;
   ev.preventDefault();ev.stopImmediatePropagation();if(['z','Z'].includes(ev.key)){cancel();return;}
   const controls=[...body.querySelectorAll('button:not(:disabled),a[href]')];const i=controls.indexOf(document.activeElement);
   if(['x','X'].includes(ev.key)){const target=controls[Math.max(0,i)];if(target?._gedouHoldStart){if(!ev.repeat)target._gedouHoldStart('keyX');}else target?.click();return;}
   const direction=['ArrowUp','ArrowLeft'].includes(ev.key)?-1:1;controls[(i+direction+controls.length)%controls.length]?.focus();
  }
  const releaseKey=ev=>{if(['x','X'].includes(ev.key))cancelHolds();};root.addEventListener('keyup',releaseKey,true);
  d.addEventListener('close',()=>{cancelHolds();root.removeEventListener('keydown',keys,true);root.removeEventListener('keyup',releaseKey,true);root.removeEventListener('blur',cancelHolds);root.removeEventListener('pagehide',cancelHolds);if(url)URL.revokeObjectURL(url);d.remove();trigger?.focus?.();resolve(answer);},{once:true});
  root.addEventListener('keydown',keys,true);
  try{d.showModal();first();}catch{root.removeEventListener('keydown',keys,true);root.removeEventListener('keyup',releaseKey,true);root.removeEventListener('blur',cancelHolds);root.removeEventListener('pagehide',cancelHolds);d.remove();resolve(false);}
 });
}
// These stroke icons are decorative; action names remain normal button text.
const MANUAL_ACTION_PATHS={
 save:['M4 3h13l4 4v14H3V3h1Z','M7 3v7h10V4','M7 21v-7h10v7'],
 resume:['M3 4h11v16H3Z','M9 12h12','m17 8 4 4-4 4'],
 edit:['M4 20l4.3-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z','m13.5 7.5 3 3'],
 export:['M4 10h10v10H4Z','M7 10V6a3 3 0 0 1 6 0v4','M15 14h7','m19 11 3 3-3 3'],
 import:['M10 10h10v10H10Z','M13 10V6a3 3 0 0 1 6 0v4','M2 14h7','m6 11 3 3-3 3'],
 share:['M10 13.5a4 4 0 0 0 5.7.1l4-4a4 4 0 0 0-5.7-5.7l-2.1 2.1','M14 10.5a4 4 0 0 0-5.7-.1l-4 4A4 4 0 0 0 10 20.1l2.1-2.1'],
 close:['m6 6 12 12M18 6 6 18']
};
function decorateManualAction(button,kind){
 const ns='http://www.w3.org/2000/svg',icon=document.createElementNS(ns,'svg');
 icon.setAttribute('class','manual-action-icon');icon.setAttribute('aria-hidden','true');icon.setAttribute('focusable','false');icon.setAttribute('viewBox','0 0 24 24');
 icon.setAttribute('fill','none');icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','1.8');icon.setAttribute('stroke-linecap','round');icon.setAttribute('stroke-linejoin','round');
 for(const d of MANUAL_ACTION_PATHS[kind]){const path=document.createElementNS(ns,'path');path.setAttribute('d',d);icon.append(path);}
 const label=document.createElement('span');label.className='manual-action-label';label.textContent=button.textContent;button.classList.add('manual-action');button.replaceChildren(icon,label);return button;
}
function open({gate,storage,mode='load',route='mage',beforeSave=()=>{},liveSnapshot=()=>null,isAllowed=()=>true,describe=()=>({}),chapterLabel=p=>'第'+p.c+'章',onDone=()=>{},onClose=()=>{},sharedHash='',onShareImported=()=>{}}){
 if(!['load','save'].includes(mode)||!gate?.ready?.()||!isAllowed())return false;
 const nativeStorage=storage,slotStore=createSlotStorage(gate,nativeStorage);storage=slotStore.view;let initializing=true,slotChannel=null;try{if(typeof root.BroadcastChannel==='function')slotChannel=new root.BroadcastChannel('gedou-named-saves:'+gate.SAVE);}catch{}
 let dialog=document.getElementById('gedou-manual-save-dialog');if(dialog?.open)return false;if(dialog)dialog.remove();
 const trigger=document.activeElement;dialog=document.createElement('dialog');dialog.id='gedou-manual-save-dialog';dialog.setAttribute('aria-labelledby','gedou-manual-title');
 const style=document.createElement('style');style.textContent=`
#gedou-manual-save-dialog{box-sizing:border-box;width:min(1120px,calc(100vw - 18px));max-height:calc(100dvh - 18px);padding:12px;background:#182330;color:#ffecd1;border:1px solid #b58b5d;border-radius:10px;overflow:auto;z-index:99999;box-shadow:0 8px 48px #000b}
#gedou-manual-save-dialog::backdrop{background:#050a12b5}
#gedou-manual-save-dialog [hidden]{display:none!important}
#gedou-manual-save-dialog h2{font:700 20px/1.3 system-ui;margin:0 0 4px}
#gedou-manual-save-dialog p{color:#d5d6d6;font:12px/1.45 system-ui;margin:3px 0}
#gedou-manual-save-dialog .manual-slots{display:flex;flex-direction:column;align-items:stretch;gap:6px;overflow:auto;max-height:clamp(120px,48dvh,500px);padding:5px 2px;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch}
#gedou-manual-save-dialog button,#gedou-manual-save-dialog a.manual-download{font:600 13px/1.3 system-ui;min-height:38px;color:inherit;border:1px solid #637183;border-radius:7px;background:#27384b;padding:6px 8px;cursor:pointer;text-align:center;white-space:normal;text-decoration:none}
#gedou-manual-save-dialog .manual-slot{flex:0 0 auto;align-self:stretch;min-width:0;width:100%;height:auto;max-height:none;box-sizing:border-box;display:grid;grid-auto-rows:max-content;align-content:start;overflow:visible;grid-template-columns:5.6rem minmax(0,1.15fr) minmax(0,1.6fr) minmax(0,1fr);grid-template-areas:'file story party stamp' 'file meta meta meta';column-gap:10px;row-gap:5px;align-items:start;text-align:left;min-height:76px;padding:9px 10px;white-space:normal;overflow-wrap:anywhere}
#gedou-manual-save-dialog .manual-slot[aria-selected=true]{background:#473922;border-color:#eac18a;box-shadow:inset 0 0 0 1px #eac18a}
#gedou-manual-save-dialog .manual-slot small{min-width:0;font:12px/1.45 system-ui;color:#d2d5db;overflow-wrap:anywhere}
#gedou-manual-save-dialog .manual-file-name{grid-area:file;align-self:start;min-width:0;overflow-wrap:anywhere;font:700 14px/1.25 system-ui;color:#ffe4b0}
#gedou-manual-save-dialog .manual-slot-story{grid-area:story;min-width:0;display:grid;gap:3px}
#gedou-manual-save-dialog .manual-slot .manual-chapter{font-size:13px;font-weight:700;color:#fff0db}
#gedou-manual-save-dialog .manual-slot-meta{grid-area:meta;min-width:0;display:flex;gap:4px 12px;flex-wrap:wrap}
#gedou-manual-save-dialog .manual-slot-meta small{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;word-break:normal}
#gedou-manual-save-dialog .manual-slot-stamp{grid-area:stamp;min-width:0;display:grid;gap:2px;align-content:center}
#gedou-manual-save-dialog .manual-slot[data-empty=yes]{grid-template-columns:5.6rem minmax(0,1fr);grid-template-areas:'file story';align-items:center;min-height:46px}
#gedou-manual-save-dialog .manual-slot .manual-badge{display:block;font:600 11px/1.25 system-ui;color:#ffdc9a;margin-top:3px}
#gedou-manual-save-dialog .manual-party{grid-area:party;min-width:0;display:flex;align-items:center;gap:5px 10px;flex-wrap:wrap}
#gedou-manual-save-dialog .manual-person{min-width:0;max-width:100%;display:flex;align-items:center;gap:4px;font:11px/1.35 system-ui;color:#ffe3b0;white-space:normal;overflow-wrap:anywhere}
#gedou-manual-save-dialog .manual-person>span:not(.manual-face){min-width:0;overflow-wrap:anywhere}
#gedou-manual-save-dialog .manual-face{position:relative;display:inline-grid;place-items:center;width:34px;height:34px;flex:none;overflow:hidden;border:1px solid #b6a27c;border-radius:50%;background:#19212b;font-weight:bold}
#gedou-manual-save-dialog button:focus-visible,#gedou-manual-save-dialog input:focus-visible,#gedou-manual-save-dialog select:focus-visible{outline:2px solid #ffd18a;outline-offset:1px}
#gedou-manual-save-dialog button:disabled{opacity:.38;cursor:default}
#gedou-manual-save-dialog .manual-bottom,#gedou-manual-save-dialog .manual-pagination,#gedou-manual-save-dialog .manual-toolbar,#gedou-manual-save-dialog .manual-filters{display:flex;gap:6px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:5px 0}
#gedou-manual-save-dialog .manual-toolbar button{min-width:0;min-height:42px}
#gedou-manual-save-dialog button.manual-action{display:flex;align-items:center;justify-content:center;gap:5px;min-width:0;text-align:center}
#gedou-manual-save-dialog .manual-action-icon{width:19px;height:19px;flex:0 0 19px;pointer-events:none}
#gedou-manual-save-dialog .manual-action-label{min-width:0;max-width:100%;overflow-wrap:anywhere;pointer-events:none}
@media(max-width:620px){#gedou-manual-save-dialog .manual-toolbar button.manual-action{flex-direction:column;gap:2px;min-height:46px}#gedou-manual-save-dialog .manual-action-icon{width:17px;height:17px;flex-basis:17px}}
@media(max-width:620px) and (max-height:480px){#gedou-manual-save-dialog .manual-toolbar button.manual-action{flex-direction:row;gap:3px;min-height:34px}#gedou-manual-save-dialog .manual-action-icon{width:16px;height:16px;flex-basis:16px}}
#gedou-manual-save-dialog .manual-toolbar button:first-child{border-color:#c2a374;background:#4a3c29;color:#ffdfaf}
#gedou-manual-save-dialog .manual-pagination button{min-width:64px}
#gedou-manual-save-dialog .manual-filters select,#gedou-manual-save-dialog input{box-sizing:border-box;min-height:36px;font:14px system-ui;border:1px solid #718198;border-radius:4px;background:#121f2a;color:#fff2dc;padding:5px}
#gedou-manual-save-dialog .manual-filter-fields{display:grid;grid-template-columns:1fr 1fr;gap:5px}
#gedou-manual-save-dialog .manual-filter-fields input:not([type=checkbox]){width:100%}
#gedou-manual-save-dialog .manual-form{display:grid;gap:9px;margin:8px 0}
#gedou-manual-save-dialog .manual-form label{display:grid;gap:3px}
#gedou-manual-save-dialog .manual-form input[type=checkbox]{min-height:0;width:20px;height:20px}
#gedou-manual-save-dialog .manual-form .manual-check{display:flex;align-items:center}
@media(max-width:760px){#gedou-manual-save-dialog{padding:9px}#gedou-manual-save-dialog .manual-slot{grid-template-columns:5.4rem minmax(0,1fr);grid-template-areas:'file story' 'party party' 'meta meta' 'stamp stamp';column-gap:8px;row-gap:6px;min-height:90px;padding:8px 9px}#gedou-manual-save-dialog .manual-slot-stamp{display:flex;flex-wrap:wrap;gap:2px 10px}#gedou-manual-save-dialog .manual-party{gap:5px 10px}#gedou-manual-save-dialog .manual-slot[data-empty=yes]{grid-template-columns:5.4rem minmax(0,1fr);grid-template-areas:'file story'}}
/* File browsing is the only scrolling area; page and action controls remain fixed. */
#gedou-manual-save-dialog[open]{display:flex;flex-direction:column;gap:3px;height:min(730px,calc(100dvh - 18px - env(safe-area-inset-top) - env(safe-area-inset-bottom)));max-height:calc(100dvh - 18px - env(safe-area-inset-top) - env(safe-area-inset-bottom));overflow:hidden}
#gedou-manual-save-dialog h2,#gedou-manual-save-dialog>p{flex:none;padding-right:74px}
#gedou-manual-save-dialog .manual-main,#gedou-manual-save-dialog .manual-file-window{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;gap:4px}
#gedou-manual-save-dialog .manual-main>details{flex:none;max-height:28dvh;overflow-y:auto}
#gedou-manual-save-dialog .manual-file-window{border:1px solid #53677b;border-radius:9px;padding:5px;background:#101b27;box-shadow:inset 0 1px 6px #0006}
#gedou-manual-save-dialog .manual-pagination,#gedou-manual-save-dialog .manual-toolbar{flex:none;margin:2px 0}
#gedou-manual-save-dialog .manual-slots{flex:1;min-height:0;max-height:none;overflow-y:auto;align-content:start;justify-content:flex-start}
#gedou-manual-save-dialog .manual-toolbar{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid #647082;padding-top:4px}
#gedou-manual-save-dialog .manual-bottom{flex:none;flex-wrap:nowrap;position:relative;margin:2px 0 0;padding:4px 0 0;border-top:1px solid #647082}
#gedou-manual-save-dialog .manual-bottom p.manual-save-error{color:#ff9a9a;font-weight:bold}
#gedou-manual-save-dialog .manual-bottom p{flex:1;min-width:0;overflow-wrap:anywhere;max-height:54px;overflow-y:auto}
#gedou-manual-save-dialog .manual-bottom button{flex:none;min-width:92px;background:#3a4d5e}
#gedou-manual-save-dialog .manual-bottom button[data-saved=yes]{border-color:#f4d18d;background:#5b4931;box-shadow:0 0 0 1px #f4d18d}
#gedou-manual-save-dialog .manual-form{flex:1;min-height:0;overflow-y:auto;align-content:start}
@media(max-width:620px){#gedou-manual-save-dialog .manual-toolbar{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}#gedou-manual-save-dialog .manual-toolbar button{grid-column:span 2;min-height:42px;padding:5px;font-size:12px}#gedou-manual-save-dialog .manual-toolbar button:nth-child(-n+2){grid-column:span 3}#gedou-manual-save-dialog .manual-bottom button{min-width:90px;min-height:42px}#gedou-manual-save-dialog .manual-face{width:30px;height:30px}#gedou-manual-save-dialog .manual-filter-fields select{min-width:0;width:100%}}
@media(max-height:480px){#gedou-manual-save-dialog[open]{padding:6px;gap:1px}#gedou-manual-save-dialog h2{font-size:15px;margin:0}#gedou-manual-save-dialog>p{font-size:10px;margin:0}#gedou-manual-save-dialog .manual-toolbar{gap:3px;padding-top:2px}#gedou-manual-save-dialog .manual-toolbar button,#gedou-manual-save-dialog .manual-pagination button,#gedou-manual-save-dialog .manual-bottom button{min-height:29px;padding:3px;font-size:11px}#gedou-manual-save-dialog .manual-file-window{padding:2px}#gedou-manual-save-dialog .manual-bottom{padding-top:2px;gap:3px}#gedou-manual-save-dialog .manual-slot{min-height:72px;padding:6px 8px}#gedou-manual-save-dialog .manual-slot[data-empty=yes]{min-height:36px}#gedou-manual-save-dialog .manual-toolbar button,#gedou-manual-save-dialog .manual-pagination button,#gedou-manual-save-dialog .manual-bottom button{min-height:32px}}
`;dialog.append(style);
 const title=document.createElement('h2');title.id='gedou-manual-title';title.textContent=mode==='save'?'シントーシュライン　1〜100':'セーブデータ　1〜100';
 const help=document.createElement('p');help.textContent=mode==='save'?'鳥居で正式に記録します。選択したファイルへ保存してください。保存できない時は現在の進行を暗号化退避できます。':'ファイルを選択し、再開・編集・暗号化出力／読込を行います。';
 const main=document.createElement('div'),form=document.createElement('div');main.className='manual-main';form.className='manual-form';form.hidden=true;
 const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b;};
 const filters=document.createElement('details');const summary=document.createElement('summary');summary.textContent='絞り込み（章・キャラ・ラベル）';filters.append(summary);
 const filterbox=document.createElement('div');filterbox.className='manual-filter-fields';
 const chapterSelect=document.createElement('select'),charSelect=document.createElement('select'),labelFilter=document.createElement('input'),favoriteFilter=document.createElement('input');
 chapterSelect.setAttribute('aria-label','章で絞り込み');charSelect.setAttribute('aria-label','キャラで絞り込み');labelFilter.type='search';labelFilter.placeholder='ラベル検索';labelFilter.maxLength=80;labelFilter.setAttribute('aria-label','ラベル検索');
 favoriteFilter.type='checkbox';const favoriteLabel=document.createElement('label');favoriteLabel.append(favoriteFilter,' お気に入りのみ');
 filterbox.append(chapterSelect,charSelect,labelFilter,favoriteLabel);filters.append(filterbox);
 const rows=document.createElement('div');rows.className='manual-slots';
 const pagination=document.createElement('div');pagination.className='manual-pagination';
 const pageLabel=document.createElement('strong');const previous=btn('‹ 前',()=>{page--;fill();}),next=btn('次 ›',()=>{page++;fill();});pagination.append(previous,pageLabel,next);
 const toolbar=document.createElement('div');toolbar.className='manual-toolbar';
 const primary=btn(mode==='save'?'保存':'再開',()=>commit()),editBtn=btn('名前・ラベル',()=>editForm()),exportBtn=btn('暗号化出力',()=>passwordForm('export')),importBtn=btn('暗号化読込',()=>pickFile()),shareBtn=btn('共有URL',()=>passwordForm('share'));toolbar.append(decorateManualAction(primary,mode==='save'?'save':'resume'),decorateManualAction(editBtn,'edit'),decorateManualAction(exportBtn,'export'),decorateManualAction(importBtn,'import'),decorateManualAction(shareBtn,'share'));
 const choose=document.createElement('input');choose.type='file';choose.accept='.gedou,.json,application/json';choose.hidden=true;
 const bottom=document.createElement('div');bottom.className='manual-bottom';const status=document.createElement('p');status.setAttribute('role','status');
 const close=decorateManualAction(btn('閉じる',()=>{if(!committing&&!busy)dialog.close();}),'close');bottom.append(status,close);
 const rescue=btn(mode==='save'?'現在の進行を暗号化退避':'現在の一時記録を暗号化出力',()=>passwordForm('backup'));rescue.className='manual-backup-current';rescue.style.cssText='flex:none;width:100%;min-height:36px';main.append(rescue);let lastPersistence=null,capacityNote='';try{root.navigator?.storage?.estimate?.().then(v=>{if(Number.isFinite(v.usage)&&Number.isFinite(v.quota)&&v.quota>0)capacityNote=' ／ ブラウザー全体 '+Math.ceil(v.usage/1048576)+'/'+Math.ceil(v.quota/1048576)+' MB（目安）';}).catch(()=>{});}catch{}const saveInfo=document.createElement('small');saveInfo.style.cssText='flex:none;color:#c2dce5;font-size:11px;line-height:1.3';main.append(saveInfo);
 const fileWindow=document.createElement('section');fileWindow.className='manual-file-window';fileWindow.setAttribute('aria-label','セーブファイル一覧・ページ送り');fileWindow.append(pagination,rows);main.append(filters,fileWindow,toolbar,choose);dialog.append(title,help,main,form,bottom);document.body.append(dialog);
 const all=list(gate,storage);let selected=(mode==='save'?all.find(e=>!e.occupied):all.find(e=>e.slot))?.index||1,page=Math.floor((selected-1)/PAGE_SIZE),downloadURL=null,busy=false,lastRenderedPage=-1;
 function refreshOptions(entries){const ch=chapterSelect.value,who=charSelect.value,chapters=new Map(),chars=new Set();for(const e of entries){if(!e.slot)continue;const p=e.slot.record[e.slot.route==='rain'?'rainProgress':'progress'];chapters.set(String(p.c),e.slot.meta.chapter||chapterLabel(p,e.slot.route));for(const x of e.slot.meta.party)chars.add(x.name);}
  function opts(select,label,values,prior){select.replaceChildren();for(const [value,text] of [['',label],...values]){const o=document.createElement('option');o.value=value;o.textContent=text;select.append(o);}if([...select.options].some(o=>o.value===prior))select.value=prior;}
  opts(chapterSelect,'すべての章',[...chapters].sort((a,b)=>Number(a[0])-Number(b[0])),ch);opts(charSelect,'すべてのキャラ',[...chars].map(c=>[c,c]),who);
 }
 const current=()=>read(gate,storage,selected);
 function fill(){
  const entries=list(gate,storage);refreshOptions(entries);const filtered=filterSlots(entries,{chapter:chapterSelect.value,character:charSelect.value,label:labelFilter.value,favorites:favoriteFilter.checked});
  const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));page=Math.max(0,Math.min(pages-1,page));const slice=filtered.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE);
  if(!slice.some(e=>e.index===selected))selected=slice[0]?.index||0;
  if(lastRenderedPage!==page){rows.scrollTop=0;lastRenderedPage=page;}rows.replaceChildren();pageLabel.textContent=(page+1)+' / '+pages+' ページ　'+filtered.length+'枠';previous.disabled=page===0;next.disabled=page>=pages-1;
  if(!slice.length){const p=document.createElement('p');p.textContent='該当するセーブデータがありません。';rows.append(p);}
  for(const {index,slot,occupied:has} of slice){const b=btn('',()=>{selected=index;fill();rows.querySelector('[data-slot="'+index+'"]')?.focus({preventScroll:true});});b.className='manual-slot';b.dataset.slot=String(index);b.setAttribute('aria-selected',String(index===selected));
   const n=document.createElement('strong');n.className='manual-file-name';n.textContent='FILE '+String(index).padStart(2,'0');b.append(n);
   if(slot){const p=slot.record[slot.route==='rain'?'rainProgress':'progress'],meta=slot.meta;
    if(meta.favorite||meta.protected){const badge=document.createElement('small');badge.className='manual-badge';badge.textContent=[meta.favorite?'★ お気に入り':'',meta.protected?'🔒 保護中':''].filter(Boolean).join(' / ');n.append(badge);}
    const story=document.createElement('span');story.className='manual-slot-story';const caption=document.createElement('small');caption.className='manual-chapter';caption.textContent=(slot.route==='rain'?'第二部':'第一部')+' · '+(meta.chapter||chapterLabel(p,slot.route))+(p.complete?'（クリア）':'');story.append(caption);
    const place=document.createElement('small');place.textContent=meta.place;story.append(place);b.append(story);
    const party=document.createElement('span');party.className='manual-party';for(const member of meta.party){const span=document.createElement('span'),label=document.createElement('span');span.className='manual-person';label.textContent=member.name+' Lv'+member.level;span.append(face(member.name,member.level),label);party.append(span);}b.append(party);
    const details=document.createElement('span');details.className='manual-slot-meta';for(const [name,value] of [['プレイヤー',meta.playerName],['ラベル',meta.label]])if(value){const label=document.createElement('small');label.textContent=name+'：'+value;details.append(label);}if(details.childElementCount)b.append(details);
    const stamp=document.createElement('span');stamp.className='manual-slot-stamp';const duration=document.createElement('small');duration.textContent=gate.formatPlayTime(slot.record.totalPlayMs);const date=document.createElement('small');date.textContent=new Date(slot.savedAt).toLocaleString('ja-JP');stamp.append(duration,date);b.append(stamp);
   }else{b.dataset.empty='yes';const detail=document.createElement('small');detail.className='manual-slot-story';detail.textContent=has?'読み込めないデータ（保護のため上書き不可）':'空き';b.append(detail);}rows.append(b);
  }
  const slot=current(),blocked=gate.blockedByNewerSave?.(storage),canWrite=!initializing&&selected&&!slotStore.conflict(selected)&&writable(gate,storage,selected);
  rescue.disabled=!cryptAvailable()||(!available(gate.record(storage))&&mode!=='save');primary.disabled=initializing||committing||!selected||blocked||(mode==='load'?!slot||slotStore.conflict(selected):!canWrite);editBtn.disabled=initializing||!slot||blocked||slotStore.conflict(selected);exportBtn.disabled=initializing||!slot||!cryptAvailable();shareBtn.disabled=initializing||!slot||!cryptAvailable();importBtn.disabled=!canWrite||!cryptAvailable();saveInfo.textContent=initializing?'保存領域を確認中…':'保存先：'+(lastPersistence?.backend||slotStore.diagnostic().backend)+(lastPersistence?' ／ '+Math.ceil(lastPersistence.bytes/1024)+' KB'+(lastPersistence.mirrored===false?'（従来領域は容量不足等。別領域に保存済み）':''):'')+(slotStore.conflict(selected)?' ／ 別タブで更新されたデータを検出。上書き・再開を停止しました。':'');
 }
 for(const el of [chapterSelect,charSelect,favoriteFilter])el.addEventListener('change',()=>{page=0;fill();});labelFilter.addEventListener('input',()=>{page=0;fill();});
 function msg(text){status.textContent=text;status.classList.toggle('manual-save-error',/失敗|保存できません|中止しました|読み戻せません|記録できません/.test(text));if(!/に保存しました。$/.test(text))delete close.dataset.saved;}
 let committing=false;
 const failureText=(code,bytes=0)=>'保存に失敗しました。診断：'+code+(bytes?' ／ '+Math.ceil(bytes/1024)+' KB':'') +capacityNote+'。既存の正式ファイルの削除は行いません。現在の記録を暗号化出力できます。';
 async function persistSlot(){const result=await slotStore.flush();if(result.ok){lastPersistence=result;try{slotChannel?.postMessage('saved');}catch{}saveInfo.textContent='保存先：'+result.backend+' ／ '+Math.ceil(result.bytes/1024)+' KB'+(result.mirrored===false?'（従来領域には保存できませんが、別の領域に保存済み）':'');return result;}lastPersistence=null;msg(failureText(result.code,result.bytes));return null;}
 async function commit(){if(committing||initializing)return;committing=true;primary.disabled=true;close.disabled=true;
  try{await commitSelected();}catch(error){msg('セーブ領域を確認できませんでした。保存成功として扱いません。データを削除せず、現在の一時記録を暗号化出力してください。');}
  finally{committing=false;close.disabled=false;if(dialog.open)fill();}
 }
 async function commitSelected(){
  if(!selected)return;if(!isAllowed()){msg('現在の場面・記録状態では保存／再開できません。データを確認し、必要なら一時記録を外部出力してください。');return;}const visible=rawSlot(gate,storage,selected);await slotStore.refresh();if(!dialog.open)return;if(rawSlot(gate,storage,selected)!==visible||slotStore.conflict(selected)){msg('別タブで記録が変わったため中止しました。内容を確認して再選択してください。');return;}const slot=current();
  if(mode==='save'){
   if(slotStore.conflict(selected)||!writable(gate,storage,selected)){msg('保護中、読み取れない枠、または新しい版の記録のため保存できません。元のデータは保持しています。');return;}
   const target=selected,has=occupied(gate,storage,target),prior=rawSlot(gate,storage,target);if(has&&!await confirmOrdinary({label:'FILE '+String(target).padStart(2,'0'),watch:()=>rawSlot(gate,storage,target)}))return;
   if(!dialog.open)return;if(!isAllowed()||selected!==target||rawSlot(gate,storage,target)!==prior){msg('記録状態が変わったため保存を中止しました。既存のファイルは変更していません。');fill();return;}
   let standardOK=false;try{standardOK=beforeSave()!==false;}catch{}
   const record=liveSnapshot()||(standardOK?snapshot(gate,storage):null);
   if(!record){msg(failureText(standardOK?'SNAPSHOT_INVALID':'STANDARD_WRITE_FAILED'));return;}
   if(!save(gate,storage,target,record,route,{overwrite:has,meta:describe()})){slotStore.abort();msg(failureText(lastSaveFailure||'RECORD_INVALID',JSON.stringify(record).length));fill();return;}
   const result=await persistSlot();if(!result){fill();return;}
   fill();if(!read(gate,storage,target)){msg(failureText('SLOT_READBACK_INVALID'));return;}msg('FILE '+String(target).padStart(2,'0')+' に保存しました。');onDone(target);if(!standardOK)msg('FILE '+String(target).padStart(2,'0')+' に保存しました。正式ファイルに退避済み。一時記録の保存はできませんでした。');else close.dataset.saved='yes';close.focus({preventScroll:true});
  }else{
   if(!slot)return;const rec=gate.record(storage);if(available(rec)){if(!await confirmOrdinary({label:'FILE '+String(selected).padStart(2,'0')+' から再開すると現在の一時記録が置き換わります。正式セーブは残ります。',watch:()=>storage.getItem(gate.SAVE)}))return;}else if(!root.confirm('FILE '+String(selected).padStart(2,'0')+' から再開しますか？'))return;if(!dialog.open||!isAllowed())return;
   let loaded=restore(gate,storage,selected);
   if(!loaded&&root.GedouRecoveryStorage?.begin){const e=read(gate,storage,selected);if(e){const next=fork(gate,e.record);if(available(next.record)){msg('通常の保存領域を使用できないため、別の一時記録領域へ復元しています。正式ファイルはそのままです。');loaded=await root.GedouRecoveryStorage.begin(gate,{...e,record:next.record},next.mapping);}}}
   if(!loaded){msg('復元できませんでした（通常・代替の一時記録領域とも書込不可）。正式ファイルは保持しています。');return;}
   if(!loaded.recovery)try{(root.GedouDurableSave||root.parent?.GedouDurableSave)?.schedule(gate,nativeStorage);}catch{}const index=selected;dialog.close();onDone(loaded,index);
  }
 }
 function cleanDownload(){if(downloadURL){URL.revokeObjectURL(downloadURL);downloadURL=null;}}
 function showMain(){cleanDownload();form.replaceChildren();form.hidden=true;main.hidden=false;busy=false;fill();}
 function showForm(){form.replaceChildren();form.hidden=false;main.hidden=true;}
 function fieldLabel(label,field){const l=document.createElement('label');l.append(label,field);return l;}
 function checkbox(label,on){const x=document.createElement('input');x.type='checkbox';x.checked=on;const l=fieldLabel(label,x);l.className='manual-check';return [x,l];}
 function editForm(){const slot=current();if(!slot)return;showForm();const name=document.createElement('input'),label=document.createElement('input');name.value=slot.meta.playerName;name.maxLength=40;label.value=slot.meta.label;label.maxLength=80;const [fav,favLabel]=checkbox('お気に入り',slot.meta.favorite),[lock,lockLabel]=checkbox('上書き保護',slot.meta.protected);
  form.append(fieldLabel('プレイヤー名（任意）',name),fieldLabel('ラベル（任意）',label),favLabel,lockLabel,btn('変更を保存',async()=>{if(busy||initializing)return;const unlock=slot.meta.protected&&!lock.checked;if(unlock&&!root.confirm('このファイルの上書き保護を解除しますか？'))return;if(!edit(gate,storage,selected,{playerName:name.value,label:label.value,favorite:fav.checked,protected:lock.checked},{unlock})){slotStore.abort();msg('変更できませんでした。既存データは保持されています。');return;}busy=true;try{if(!await persistSlot())return;msg('名前・ラベル・保護設定を更新しました。');showMain();}finally{busy=false;}}),btn('戻る',showMain));name.focus();}
 function pickFile(){if(!selected||!writable(gate,storage,selected)){msg('保護中または読み取れない枠には上書きできません。');return;}choose.value='';choose.click();}
 choose.onchange=async()=>{const f=choose.files?.[0];if(!f)return;if(f.size>MAX_FILE){msg('ファイルが大きすぎます。');return;}try{const raw=await f.text();if(dialog.open)passwordForm('import',raw);}catch{msg('ファイルを読み込めません。');}};
 function backupCurrent(){const live=mode==='save'?liveSnapshot():null;if(live){const clean=gate.validateRecord(live);if(clean)return cleanEntry(gate,{version:VERSION,route,savedAt:new Date().toISOString(),record:clean,fields:live.manualFields,meta:describe()});}return backupSnapshot(gate,storage,route);}
 function passwordForm(action,raw=''){
  const backup=action==='backup',sending=action==='export'||action==='share'||backup;if(backup&&!backupCurrent()||sending&&!backup&&!current()||action==='import'&&!writable(gate,storage,selected))return;
  showForm();const target=selected,pass=document.createElement('input');pass.type='password';pass.autocomplete=sending?'new-password':'current-password';pass.maxLength=1024;
  const note=document.createElement('p');note.textContent='12文字以上のパスフレーズ。忘れると復元できません。端末やファイルにパスフレーズは保存しません。';form.append(note,fieldLabel('パスフレーズ',pass));
  let repeat=null;if(sending){repeat=document.createElement('input');repeat.type='password';repeat.autocomplete='new-password';repeat.maxLength=1024;form.append(fieldLabel('確認入力',repeat));}
  const go=btn(sending?(action==='share'?'共有URLを作成':'暗号化する'):'復号して確認',async()=>{
   if(busy)return;const secret=pass.value;if(!passValid(secret)||repeat&&repeat.value!==secret){msg('12文字以上のパスフレーズを正しく入力してください。');return;}
   busy=true;go.disabled=true;pass.value='';if(repeat)repeat.value='';
   try{
    if(action==='share'){
     const entry=read(gate,storage,target);if(!entry)throw Error('セーブデータがありません。');const url=await encryptShare(entry,secret);if(!dialog.open)return;
     if(!url){const enc=await encryptEntry(entry,secret);if(!dialog.open)return;cleanDownload();downloadURL=URL.createObjectURL(new Blob([enc],{type:'application/json'}));const link=document.createElement('a');link.href=downloadURL;link.download='GEDOU-SHAKUDO-FILE-'+String(target).padStart(2,'0')+'.gedou';link.textContent='暗号化ファイルを保存';form.replaceChildren(link,btn('戻る',showMain));msg('URLの安全な長さを超えたため、ファイルで移行してください。');return;}
     const field=document.createElement('textarea');field.readOnly=true;field.rows=3;field.value=url;field.setAttribute('aria-label','暗号化共有URL');
     const copyUrl=btn('URLをコピー',async()=>{try{await root.navigator.clipboard.writeText(url);msg('コピーしました。パスフレーズは別の手段で伝えてください。');}catch{field.focus();field.select();msg('選択したURLをコピーしてください。');}});
     const native=btn('端末の共有メニュー',async()=>{try{await root.navigator.share({title:'灼道 セーブ引き継ぎ',url});msg('共有しました。パスフレーズは別の手段で伝えてください。');}catch(e){if(e?.name!=='AbortError')msg('共有できませんでした。URLのコピーをお試しください。');}});
     const warning=document.createElement('p');warning.textContent='URLだけでは復号できません。パスフレーズはURLと別の方法で伝え、信頼できる相手だけに共有してください。';
     form.replaceChildren(warning,field,copyUrl,...(typeof root.navigator?.share==='function'?[native]:[]),btn('戻る',showMain));msg('共有URLを作成しました。');copyUrl.focus();
    }else if(action==='shared-import'){
     const entry=cleanEntry(gate,await decryptShare(raw,secret));if(!dialog.open)return;if(!entry)throw Error('この版では復元できないセーブです。');sharedDestination(entry);
    }else if(action==='export'||backup){
     const entry=backup?backupCurrent():read(gate,storage,target);if(!entry)throw Error('セーブデータがありません。');const enc=await encryptEntry(entry,secret);if(!dialog.open)return;cleanDownload();downloadURL=URL.createObjectURL(new Blob([enc],{type:'application/json'}));const link=document.createElement('a');link.className='manual-download';link.href=downloadURL;link.download=backup?'GEDOU-SHAKUDO-CURRENT-BACKUP.gedou':'GEDOU-SHAKUDO-FILE-'+String(target).padStart(2,'0')+'.gedou';link.textContent='暗号化ファイルを保存';form.replaceChildren(link,btn('戻る',showMain));msg('暗号化しました。ファイルを保存できます。');
    }else{
     const entry=cleanEntry(gate,await decryptEntry(raw,secret));if(!dialog.open)return;if(!entry)throw Error('この版では復元できないセーブです。');if(!writable(gate,storage,target))throw Error('保護中または読み取れない枠には上書きできません。');const has=occupied(gate,storage,target),p=entry.record[entry.route==='rain'?'rainProgress':'progress'],label=entry.meta.label||entry.meta.chapter||chapterLabel(p,entry.route);if(has?!await confirmOverwrite({label:'FILE '+String(target).padStart(2,'0')+'（暗号化データ：'+label+'）',backup:read(gate,storage,target),watch:()=>rawSlot(gate,storage,target),filename:'GEDOU-SHAKUDO-FILE-'+String(target).padStart(2,'0')+'-BACKUP.gedou'}):!root.confirm('暗号化データ（'+label+'）を FILE '+String(target).padStart(2,'0')+' に読み込みますか？')){msg('読み込みを取り消しました。');showMain();return;}if(!dialog.open)return;
     if(!importEntry(gate,storage,target,entry,{overwrite:has})){slotStore.abort();throw Error('読み込めませんでした。既存データは保持されています。');}if(!await persistSlot())return;msg('FILE '+String(target).padStart(2,'0')+' に読み込みました。一時記録は変更していません。');showMain();
    }
   }catch(error){if(dialog.open)msg(error.message||'処理できませんでした。');}finally{busy=false;go.disabled=false;}
  });form.append(go,btn('戻る',()=>{if(!busy)showMain();}));pass.focus();
 }
 function sharedDestination(entry){
  showForm();const note=document.createElement('p'),select=document.createElement('select');const p=entry.record[entry.route==='rain'?'rainProgress':'progress'];
  note.textContent='復号成功：'+(entry.meta.label||entry.meta.chapter||chapterLabel(p,entry.route))+'。読み込み先を選んでください。正式セーブへの保存のみで一時記録は変更しません。';
  const blocked=gate.blockedByNewerSave?.(storage);let firstFree=null,firstAllowed=null;for(const e of list(gate,storage)){const o=document.createElement('option');o.value=String(e.index);const locked=blocked||e.slot?.meta.protected===true||e.occupied&&!e.slot;o.disabled=locked;o.textContent='FILE '+String(e.index).padStart(2,'0')+' — '+(locked?'🔒 上書き不可':e.slot?(e.slot.meta.label||e.slot.meta.chapter||'保存済み'):e.occupied?'読み込めないデータ':'空き');select.append(o);if(!locked&&firstAllowed===null)firstAllowed=e.index;if(!locked&&!e.occupied&&firstFree===null)firstFree=e.index;}
  const chosen=firstFree??firstAllowed;if(chosen!==null)select.value=String(chosen);
  const accept=btn('選んだ枠へ読み込む',async()=>{if(busy)return;const n=Number(select.value);if(!writable(gate,storage,n)){msg('上書き保護中の枠には保存できません。');return;}
   const has=occupied(gate,storage,n);if(has?!await confirmOverwrite({label:'FILE '+String(n).padStart(2,'0')+'（共有セーブ）',backup:read(gate,storage,n),watch:()=>rawSlot(gate,storage,n),filename:'GEDOU-SHAKUDO-FILE-'+String(n).padStart(2,'0')+'-BACKUP.gedou'}):!root.confirm('共有セーブを FILE '+String(n).padStart(2,'0')+' に読み込みますか？'))return;if(!dialog.open)return;
   if(!importEntry(gate,storage,n,entry,{overwrite:has})){slotStore.abort();msg('読み込めませんでした。既存データは保持されています。');return;}busy=true;try{if(!await persistSlot())return;}finally{busy=false;}
   sharedHash='';onShareImported(n);selected=n;page=Math.floor((n-1)/PAGE_SIZE);showMain();msg('FILE '+String(n).padStart(2,'0')+' に読み込みました。選択して再開できます。');
  });accept.disabled=chosen===null;form.append(note,fieldLabel('読み込み先（保護中の枠は選択不可）',select),accept,btn('戻る',showMain));select.focus();
 }
 function keys(e){if(document.getElementById('gedou-overwrite-dialog')?.open)return;if(!dialog.open||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' ','Escape','x','X','z','Z'].includes(e.key))return;if(e.target?.matches?.('input,select,textarea')&&e.key!=='Escape')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat&&!e.key.startsWith('Arrow'))return;if(['Escape','z','Z'].includes(e.key)){if(committing||busy)return;if(!form.hidden&&!busy)showMain();else dialog.close();return;}
 const scope=form.hidden?main:form,all=[...scope.querySelectorAll('button:not(:disabled),a[href],summary,input:not([type=file]):not([type=hidden]),select')].filter(x=>x.getClientRects().length),list=[...all,close];let i=list.indexOf(document.activeElement);if(['Enter',' ','x','X'].includes(e.key)){(list[i]||list[0])?.click();return;}const n=list.length,delta=e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1;const el=list[(i<0?0:(i+delta+n)%n)];el?.focus({preventScroll:true});el?.scrollIntoView?.({block:'nearest'});}
 root.addEventListener('keydown',keys,true);
 dialog.addEventListener('cancel',e=>{if(committing||busy)e.preventDefault();});
 dialog.addEventListener('close',()=>{root.removeEventListener('keydown',keys,true);slotStore.close();try{slotChannel?.close()}catch{}cleanDownload();dialog.remove();trigger?.focus?.({preventScroll:true});onClose();},{once:true});
 fill();try{dialog.showModal();}catch{dialog.remove();root.removeEventListener('keydown',keys,true);return false;}
 if(slotChannel)slotChannel.onmessage=async()=>{if(initializing||committing||busy||!dialog.open)return;await slotStore.refresh();if(dialog.open&&!committing&&!busy)fill();};
 slotStore.init().then(()=>{if(!dialog.open){slotStore.close();return;}initializing=false;const all=list(gate,storage);selected=(mode==='save'?all.find(e=>!e.occupied):all.find(e=>e.slot))?.index||1;page=Math.floor((selected-1)/PAGE_SIZE);fill();if(isShareHash(sharedHash)){try{shareBytes(sharedHash);passwordForm('shared-import',sharedHash);}catch(e){msg(e.message||'共有URLを読み込めません。');}}else (rows.querySelector('[aria-selected=true]')||close).focus();});
 return true;
}
return Object.freeze({COUNT,PAGE_SIZE,OVERWRITE_HOLD_MS,key,read,createSlotStorage,occupied,writable,list,filterSlots,snapshot,backupSnapshot,confirmOverwrite,confirmOrdinary,save,restore,edit,importEntry,cryptAvailable,encryptEntry,decryptEntry,encryptShare,decryptShare,isShareHash,open});
});
