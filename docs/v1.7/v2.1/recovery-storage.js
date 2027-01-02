/* An explicit capacity-recovery branch. Original localStorage saves and
   official IndexedDB slots remain untouched. Session storage has a separate
   browser quota, and is backed up in a branch-specific durable IDB envelope. */
(function(root){'use strict';
 if(root.GedouRecoveryStorage)return;
 const qa=typeof location!=='undefined'&&new URLSearchParams(location.search).get('qa')==='1';
 const pointer='gedou.recovery-session.active.v1'+(qa?'.qa':'');
 const marker='gedou.recovery-session.v1.';
 let native,session;try{native=root.localStorage;}catch{}try{session=root.sessionStorage;}catch{}
 function safeGet(store,k){try{return store?.getItem(k)??null;}catch{return null;}}
 const tokenOK=t=>typeof t==='string'&&/^[a-zA-Z0-9-]{8,80}$/.test(t);
 function scoped(k){return typeof k==='string'&&(/^(?:qa-)?shakudo17(?:map2|revisit|special)-/.test(k)||k.startsWith('gedou.field.xp.v1.')||/^gedou\.shakudo\.production\..*\.record\.v1(?:\.qa)?$/.test(k));}
 const token=()=>root.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 function verified(store,k,v){store.setItem(k,v);if(store.getItem(k)!==v)throw Error('readback mismatch');}
 function make(t){
  const base=marker+t+'.',map=k=>base+'value.'+k;
  const ownKeys=()=>{const result=[];for(let i=0;i<session.length;i++){const k=session.key(i);if(k?.startsWith(base+'value.'))result.push(k.slice((base+'value.').length));}return result;};
  const keys=()=>{const result=new Set(ownKeys());for(let i=0;i<native.length;i++){const k=native.key(i);if(k!==null&&!scoped(k))result.add(k);}return [...result];};
  return Object.freeze({__gedouRecoveryToken:t,get __gedouRecoveryScope(){return t+'.'+(safeGet(session,base+'epoch')||'initial');},get length(){return keys().length;},key:i=>keys()[i]??null,
   getItem:k=>scoped(k)?session.getItem(map(k)):native.getItem(k),
   setItem(k,v){v=String(v);if(!scoped(k))return native.setItem(k,v);verified(session,map(k),v);if(/^gedou\.shakudo\.production\..*\.record\.v1(?:\.qa)?$/.test(k)){try{const epoch=JSON.parse(v).writeEpoch;if(tokenOK(epoch))verified(session,base+'epoch',epoch);}catch{}}},
   removeItem(k){if(scoped(k))session.removeItem(map(k));else native.removeItem(k);}
  });
 }
 let storage=null;
 // The parent story owns the active branch and shares the exact same storage
 // adapter with its game iframe; don't create another epoch or storage view.
 try{const parentPort=root.parent!==root&&root.parent.GedouRecoveryStorage;if(parentPort?.active){storage=parentPort.storage;native=parentPort.nativeStorage;}}catch{}
 if(!storage){const active=safeGet(session,pointer);if(tokenOK(active)&&native&&session)storage=make(active);}
 function install(port){if(!port)return false;try{Object.defineProperty(root,'localStorage',{configurable:true,enumerable:true,get:()=>port});return root.localStorage===port;}catch{return false;}}
 if(storage&&!install(storage)){storage=null;}
 async function begin(gate,entry,mapping){
  if(!session||!native||!gate?.ready?.()||!entry?.record)return null;
  const t=token(),port=make(t),record=gate.validateRecord({...entry.record,writeEpoch:token()});if(!record)return null;
  let activated=false,installed=false;const descriptor=Object.getOwnPropertyDescriptor(root,'localStorage');try{
   for(const row of entry.fields||[]){const slot=mapping?.get(row.slot);if(slot)port.setItem(row.prefix+slot,row.raw);}
   port.setItem(gate.SAVE,JSON.stringify(record));
   if(port.getItem(gate.SAVE)!==JSON.stringify(record))throw Error('standard readback mismatch');
   // Publish pointer only after every byte is present. Each attempt uses a
   // new namespace so a failed attempt cannot replace a previous active one.
   if(!install(port))throw Error('recovery storage unavailable');installed=true;verified(session,pointer,t);activated=true;
   try{await root.GedouDurableSave?.protect(gate,port);}catch{}
   return {route:entry.route,record,recovery:true};
  }catch(e){if(!activated){if(installed&&descriptor)try{Object.defineProperty(root,'localStorage',descriptor);}catch{}try{const base=marker+t+'.';const keys=[];for(let i=0;i<session.length;i++){const k=session.key(i);if(k?.startsWith(base))keys.push(k);}for(const k of keys)session.removeItem(k);}catch{}}return null;}
 }
 async function resumeBackup(gate,backup){
 const valid=gate.validateRecord(backup?.record);if(!valid)return null;const mapping=new Map();
 for(const part of [valid.progress,valid.rainProgress])if(part?.slot){if(!mapping.has(part.slot))mapping.set(part.slot,'recovery-'+token());part.slot=mapping.get(part.slot);}
 const route=valid.cleared&&valid.rainProgress&&!valid.rainProgress.complete?'rain':'mage';
 if(!(route==='rain'?valid.rainProgress:valid.progress))return null;
 return begin(gate,{route,record:valid,fields:backup.fields||[]},mapping);
}
function leave(){try{session.removeItem(pointer);return safeGet(session,pointer)===null;}catch{return false;}}
 root.GedouRecoveryStorage=Object.freeze({active:!!storage,storage,nativeStorage:native,begin,resumeBackup,leave});
})(globalThis);
