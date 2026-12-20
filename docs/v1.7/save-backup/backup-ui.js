import {MAX_FILE,STORY_KEY,capture,validate,restore,recovery,label} from './backup-core.js';
import {CLOUD_ENABLED} from './cloud-status.js';
const el=id=>document.getElementById(id),msg=(text)=>{el('status').textContent=text;};
const storage=window.localStorage;
const cloudButtons=['cloud-save','cloud-load','cloud-delete'];
let busy=false,store=null,revision=null;
function display(){
 const current=capture(storage);
 el('current').textContent='このブラウザの本編：'+label(current);
 el('export').disabled=!current;
 el('recovery').disabled=!recovery(storage);
 return current;
}
function run(fn){return async ()=>{
 if(busy)return;busy=true;
 try{await fn();}catch(e){
  if(e?.name==='SaveConflictError'){msg('クラウドのデータが更新されました。クラウドから読み直し、内容を確認してください。');}
  else msg(e?.message||'操作に失敗しました。');
 }finally{busy=false;}
};}
function download(a){
 if(!a)throw Error('本編のセーブがありません。本編と同じブラウザで開いてください。');
 const url=URL.createObjectURL(new Blob([JSON.stringify(a)],{type:'application/json'}));
 const aEl=document.createElement('a');
 aEl.href=url;aEl.download='gedou-campaign-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(aEl);aEl.click();aEl.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
 msg('JSON書き出しを開始しました。ブラウザのダウンロード先を確認してください。');
}
function restoreLocal(candidate){
 validate(candidate);
 const old=storage.getItem(STORY_KEY),current=capture(storage);
 if(!confirm('復元元：'+label(candidate)+'\n現在：'+label(current)+'\n\n本編を開いている他のタブを閉じましたか？ 復元を実行しますか？'))return;
 restore(storage,candidate,old);display();
 msg('本編セーブを復元しました。「本編を開く」から続きへ進めます。');
}
el('export').onclick=run(()=>download(capture(storage)));
el('recovery').onclick=run(()=>download(recovery(storage)));
el('import').onclick=()=>{if(!busy)el('file').click();};
el('file').onchange=run(async ()=>{
 const file=el('file').files?.[0];el('file').value='';
 if(!file)return;
 if(file.size>MAX_FILE)throw Error('1MBを超えるファイルは読み込めません。');
 let candidate;try{candidate=JSON.parse(await file.text());}catch{throw Error('JSONファイルを読み込めません。');}
 restoreLocal(candidate);
});
const slot='campaign-v1654';
el('cloud-connect').disabled=!CLOUD_ENABLED;
if(CLOUD_ENABLED)el('availability').textContent='押したときだけFirebaseへ接続します。';
el('cloud-connect').onclick=run(async ()=>{
 if(!CLOUD_ENABLED)return;
 msg('Firebaseに接続中…');
 const [{createFirebaseGateway},{createCloudSaveStore}]=await Promise.all([
  import('../next/cloud/firebase-service.js?v=4'),import('./cloud-store.js')
 ]);
 const service=await createFirebaseGateway().connect('firestore'),candidate=createCloudSaveStore(service);
 const record=await candidate.load(slot);
 store=candidate;revision=record?.revision??null;
 el('cloud-connect').disabled=true;for(const id of cloudButtons)el(id).disabled=false;
 msg(record?'クラウドにバックアップがあります。':'クラウドにバックアップはありません。');
});
el('cloud-save').onclick=run(async ()=>{
 if(!store)return;
 const a=capture(storage);
 if(!a)throw Error('バックアップする本編セーブがありません。');
 if(revision!==null&&!confirm('クラウドの控えを '+label(a)+' で上書きしますか？'))return;
 const r=await store.save(slot,a,revision);revision=r.revision;
 msg('Firebaseにバックアップしました。端末内のセーブはそのままです。');
});
el('cloud-load').onclick=run(async ()=>{
 if(!store)return;
 const r=await store.load(slot);revision=r?.revision??null;
 if(!r){msg('クラウドにバックアップがありません。');return;}
 msg('クラウド：'+label(validate(r.data)));
 restoreLocal(r.data);
});
el('cloud-delete').onclick=run(async ()=>{
 if(!store||revision===null){msg('削除するクラウドバックアップがありません。');return;}
 if(!confirm('Firebaseのバックアップだけを削除しますか？ このブラウザの本編セーブは残ります。'))return;
 await store.remove(slot,revision);revision=null;
 msg('クラウドのバックアップを削除しました。端末内のセーブはそのままです。');
});
function refresh(){try{display();}catch(e){msg(e?.message||'ブラウザ内のセーブにアクセスできません。');}}
window.addEventListener('storage',refresh);window.addEventListener('pageshow',refresh);
refresh();
