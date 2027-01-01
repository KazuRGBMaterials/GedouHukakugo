/* Manual save slots are independent copies of the established two-part save. */
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouManualSaves=api;})(globalThis,root=>{
'use strict';
const COUNT=15,VERSION=1,copy=x=>JSON.parse(JSON.stringify(x));
const validIndex=n=>Number.isInteger(n)&&n>=1&&n<=COUNT;
const key=(gate,n)=>validIndex(n)?gate.SAVE+'.manual.'+String(n).padStart(2,'0'):null;
const available=r=>!!(r?.progress||r?.rainProgress||r?.cleared);
const partSlots=r=>new Set([r?.progress?.slot,r?.rainProgress?.slot].filter(Boolean));
function validField(raw){if(typeof raw!=='string'||raw.length>8000)return false;try{const x=JSON.parse(raw);return x?.schema==='gedo-field-save'&&x.version===1&&x.mode==='main'&&typeof x.mapFingerprint==='string'&&/^[0-9a-f]{8}$/.test(x.mapFingerprint)&&Number.isFinite(x.x)&&Number.isFinite(x.y)&&['N','NE','E','SE','S','SW','W','NW'].includes(x.facing)&&Number.isInteger(x.skill)&&x.skill>=0&&x.skill<4&&(x.xSkill===undefined||Number.isInteger(x.xSkill)&&x.xSkill>=0&&x.xSkill<4)&&typeof x.savedAt==='string'&&x.savedAt.length<=40;}catch{return false;}}
function fieldPrefix(gate,prefix){return (gate.qa?/^qa-shakudo17map2-\d+-\d+-$/ : /^shakudo17map2-\d+-\d+-$/).test(prefix);}
function cleanFields(gate,record,rows){const slots=partSlots(record),seen=new Set();return (Array.isArray(rows)?rows:[]).slice(0,256).filter(x=>{if(!x||!slots.has(x.slot)||typeof x.prefix!=='string'||!fieldPrefix(gate,x.prefix)||!validField(x.raw)||seen.has(x.prefix+x.slot))return false;seen.add(x.prefix+x.slot);return true;}).map(({slot,prefix,raw})=>({slot,prefix,raw}));}
function collectFields(gate,storage,r){const rows=[];try{for(let i=0;i<storage.length&&rows.length<256;i++){const k=storage.key(i);if(typeof k!=='string')continue;for(const slot of partSlots(r)){if(!k.endsWith(slot))continue;const prefix=k.slice(0,-slot.length);if(!fieldPrefix(gate,prefix))continue;const raw=storage.getItem(k);if(validField(raw))rows.push({slot,prefix,raw});}}}catch{}return cleanFields(gate,r,rows);}
function read(gate,storage,n){if(!validIndex(n))return null;try{const raw=storage.getItem(key(gate,n));if(raw===null)return null;const p=JSON.parse(raw);if(p.version!==VERSION||!['mage','rain'].includes(p.route)||!Number.isFinite(Date.parse(p.savedAt)))return null;const record=gate.validateRecord(p.record);return available(record)?{version:VERSION,route:p.route,savedAt:p.savedAt,record,fields:cleanFields(gate,record,p.fields)}:null;}catch{return null;}}
function occupied(gate,storage,n){try{return validIndex(n)&&storage.getItem(key(gate,n))!==null;}catch{return true;}}
function list(gate,storage){return Array.from({length:COUNT},(_,i)=>{const index=i+1,slot=read(gate,storage,index);return {index,slot,occupied:occupied(gate,storage,index)};});}
function snapshot(gate,storage){
 const record=gate.record(storage);if(!available(record))return null;
 for(const p of [record.progress,record.rainProgress])if(p?.slot&&root.GedouRpgGrowth)p.growth=root.GedouRpgGrowth.read(storage,p.slot,p.growth);
 const clean=gate.validateRecord(record);return clean?{...clean,manualFields:collectFields(gate,storage,clean)}:null;
}
function save(gate,storage,n,record,route='mage',{overwrite=false}={}){
 if(!validIndex(n)||!['mage','rain'].includes(route)||gate.blockedByNewerSave?.(storage))return false;
 let clean;try{clean=gate.validateRecord(copy(record));}catch{return false;}if(!available(clean)||!clean[route==='rain'?'rainProgress':'progress'])return false;
 if(occupied(gate,storage,n)&&!overwrite)return false;
 try{storage.setItem(key(gate,n),JSON.stringify({version:VERSION,route,savedAt:new Date().toISOString(),record:clean,fields:cleanFields(gate,clean,record.manualFields)}));return true;}catch{return false;}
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
 const created=[];try{for(const f of entry.fields){const slot=mapping.get(f.slot);if(!slot)continue;const k=f.prefix+slot;if(storage.getItem(k)!==null)throw Error('manual branch already exists');storage.setItem(k,f.raw);created.push(k);}storage.setItem(gate.SAVE,JSON.stringify(record));return {route:entry.route,record};}catch{for(const k of created)try{storage.removeItem(k);}catch{}return null;}
}
function open({gate,storage,mode='load',route='mage',beforeSave=()=>{},isAllowed=()=>true,chapterLabel=(p)=>'第'+p.c+'章',onDone=()=>{},onClose=()=>{}}){
 if(!['load','save'].includes(mode)||!gate?.ready?.()||!isAllowed())return false;
 let dialog=document.getElementById('gedou-manual-save-dialog');if(dialog?.open)return false;if(dialog)dialog.remove();
 const trigger=document.activeElement;dialog=document.createElement('dialog');dialog.id='gedou-manual-save-dialog';dialog.setAttribute('aria-labelledby','gedou-manual-title');
 const style=document.createElement('style');style.textContent=`
#gedou-manual-save-dialog{box-sizing:border-box;width:min(680px,calc(100vw - 24px));max-height:calc(100dvh - 22px);margin:auto;padding:14px;background:#182330;color:#ffecd1;border:1px solid #b58b5d;border-radius:10px;overflow:hidden;z-index:99999;box-shadow:0 8px 48px #000b}
#gedou-manual-save-dialog::backdrop{background:#050a12b5}
#gedou-manual-save-dialog h2{font:700 20px/1.3 system-ui;margin:0 0 6px}
#gedou-manual-save-dialog p{color:#d5d6d6;font:13px/1.45 system-ui;margin:4px 0}
#gedou-manual-save-dialog .manual-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;overflow:auto;max-height:calc(100dvh - 205px);padding:6px 2px;overscroll-behavior:contain}
#gedou-manual-save-dialog button{font:inherit;min-height:44px;color:inherit;border:1px solid #637183;border-radius:7px;background:#27384b;padding:7px 8px;cursor:pointer;text-align:left;white-space:normal}
#gedou-manual-save-dialog .manual-slot{min-width:0;display:flex;flex-direction:column;gap:3px}
#gedou-manual-save-dialog .manual-slot small{display:block;font-size:12px;line-height:1.35;color:#d2d5db;overflow-wrap:anywhere}
#gedou-manual-save-dialog button:focus-visible{outline:3px solid #ffd18a;outline-offset:1px}
#gedou-manual-save-dialog button:disabled{opacity:.4;cursor:default}
#gedou-manual-save-dialog .manual-bottom{display:flex;gap:8px;align-items:center;justify-content:space-between}
#gedou-manual-save-dialog .manual-bottom button{text-align:center;min-width:70px}
@media(max-width:650px){#gedou-manual-save-dialog .manual-slots{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:350px){#gedou-manual-save-dialog .manual-slots{grid-template-columns:1fr}}
`;dialog.append(style);
 const title=document.createElement('h2');title.id='gedou-manual-title';title.textContent=mode==='save'?'シントーシュライン　1〜15':'手動セーブから再開';
 const help=document.createElement('p');help.textContent=mode==='save'?'鳥居のセーブポイントで、現在の進行を正式に記録します。一時記録（オートセーブ）とは別の15枠です。':'セーブポイントで記録した手動枠を選びます。その時点の二部構成・成長・累計時間を復元します。';
 const rows=document.createElement('div');rows.className='manual-slots';
 const bottom=document.createElement('div');bottom.className='manual-bottom';
 const status=document.createElement('p');status.setAttribute('role','status');
 const close=document.createElement('button');close.type='button';close.textContent='× 閉じる';close.onclick=()=>dialog.close();bottom.append(status,close);
 dialog.append(title,help,rows,bottom);document.body.append(dialog);
 function fill(){
  rows.replaceChildren();
  for(const {index,slot,occupied:has} of list(gate,storage)){
   const b=document.createElement('button');b.type='button';b.className='manual-slot';b.dataset.slot=String(index);
   const name=document.createElement('strong');name.textContent='FILE '+String(index).padStart(2,'0');
   const detail=document.createElement('small');
   if(slot){const p=slot.record[slot.route==='rain'?'rainProgress':'progress'];const chapter=p?chapterLabel(p,slot.route):'クリア記録';detail.textContent=(slot.route==='rain'?'第二部':'第一部')+' ／ '+chapter+(p?.complete?'（クリア）':'')+'\n'+gate.formatPlayTime(slot.record.totalPlayMs)+'\n'+new Date(slot.savedAt).toLocaleString('ja-JP');detail.style.whiteSpace='pre-line';}
   else detail.textContent=has?'読み込めないデータ':'空き';
   b.append(name,detail);b.disabled=mode==='load'&&!slot;
   b.onclick=()=>{
    if(!isAllowed()){status.textContent='現在はセーブできません。';return;}
    if(mode==='save'){
     if(has&&!root.confirm('FILE '+String(index).padStart(2,'0')+' を上書きしますか？'))return;
     if(beforeSave()===false){status.textContent='セーブポイントを記録できませんでした。安全な場所を確認してください。';return;}const record=snapshot(gate,storage);
     if(!record||!save(gate,storage,index,record,route,{overwrite:has})){status.textContent='保存できませんでした。空き容量・保存設定をご確認ください。';return;}
     status.textContent='FILE '+String(index).padStart(2,'0')+' に保存しました。';onDone(index);fill();rows.querySelector('[data-slot="'+index+'"]')?.focus({preventScroll:true});
    }else{
     if(!root.confirm('FILE '+String(index).padStart(2,'0')+' から再開しますか？\n現在のオートセーブを置き換えます。手動枠はそのまま残ります。'))return;
     const loaded=restore(gate,storage,index);if(!loaded){status.textContent='読み込めませんでした。現在の記録は変更していません。';return;}
     dialog.close();onDone(loaded,index);
    }
   };rows.append(b);
  }
 }
 function keys(e){
  if(!dialog.open||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' ','Escape','x','X','z','Z'].includes(e.key))return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat&&!e.key.startsWith('Arrow'))return;
  if(['Escape','z','Z'].includes(e.key)){dialog.close();return;}
  const all=[...rows.querySelectorAll('button:not(:disabled)'),close];let i=all.indexOf(document.activeElement);
  if(['Enter',' ','x','X'].includes(e.key)){(all[i]||all[0])?.click();return;}
  const n=all.length,delta=e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1;const next=all[(i<0?0:(i+delta+n)%n)];next?.focus({preventScroll:true});next?.scrollIntoView?.({block:'nearest'});
 }
 // Capture on window before the shared device-input handler intercepts X/Z.
 root.addEventListener('keydown',keys,true);
 dialog.addEventListener('close',()=>{root.removeEventListener('keydown',keys,true);dialog.remove();trigger?.focus?.({preventScroll:true});onClose();},{once:true});
 fill();try{dialog.showModal();}catch{dialog.remove();root.removeEventListener('keydown',keys,true);return false;}
 (rows.querySelector('button:not(:disabled)')||close).focus();return true;
}
return Object.freeze({COUNT,key,read,occupied,list,snapshot,save,restore,open});
});
