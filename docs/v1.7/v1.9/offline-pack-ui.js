/* Main-story offline download. Online assets and saves remain separate. */
(()=>{'use strict';
const core=window.GedouOffline,base=new URL('./',document.currentScript.src),pinned=location.pathname.includes('/__offline__/');
const title=document.querySelector('.title-actions');if(!title||!core)return;
const info=document.createElement('p');info.id='offline-story-info';info.setAttribute('role','status');
if(pinned){
 info.textContent='本編オフラインプレイ。対戦・通信ロビー・素材図鑑・サウンドテスト・エディター・戦闘練習・旧版は利用できません。本編・第二部・章別試遊は保存版で遊べます。';
 title.prepend(info);
 const deny=['versus-entry','asset-entry','sound-entry','editor-entry','practice-entry','author-release-entry','asset-cache-entry','title-download-nudge'];
 for(const id of deny){const e=document.getElementById(id);if(e){e.setAttribute('aria-disabled','true');e.style.setProperty('display','none','important');}}
 for(const e of document.querySelectorAll('.asset-cache-title-note,.footer a[href]'))if(!e.closest('#saved-tools'))e.style.setProperty('display','none','important');
 const protect=()=>{if(!window.GedouRainGate?.blockedByNewerSave?.(localStorage))return;info.textContent='この保存版より新しいセーブがあります。オンラインに戻り、本編オフラインパックを更新してください。セーブは変更しません。';for(const id of ['start','continue','rain-entry','latest-trial','export','import']){const e=document.getElementById(id);if(e){e.setAttribute('aria-disabled','true');if('disabled'in e)e.disabled=true;else e.removeAttribute('href');}}};
 protect();addEventListener('pageshow',protect);addEventListener('storage',protect);document.addEventListener('click',e=>{if(window.GedouRainGate?.blockedByNewerSave?.(localStorage)&&e.target.closest('#start,#continue,#rain-entry,#latest-trial,#export,#import')){e.preventDefault();e.stopImmediatePropagation();protect();}},true);return;
}
const entry=document.createElement('button');entry.type='button';entry.id='offline-story-entry';entry.textContent='本編をオフライン用にダウンロード';
const media=document.getElementById('asset-cache-entry'),titleStatus=document.getElementById('title-offline-status');if(media){if(titleStatus){media.after(entry);titleStatus.append(info);}else media.after(entry,info);}else title.append(entry,info);
const dialog=document.createElement('dialog');dialog.id='offline-story-panel';dialog.innerHTML='<header><h2>本編オフラインパック</h2><button type="button" data-id="close" aria-label="閉じる" title="閉じる">×</button></header><p>本編・第二部・章別試遊を通信なしで遊ぶための保存版です。対戦・通信ロビー・素材図鑑・サウンドテスト・エディター・戦闘練習・旧版は対象外です。</p><p>大容量です。Wi-Fiでの取得を推奨します。この端末に必要な空き容量があることをご確認ください。ブラウザーやiPhoneの設定、空き容量によって保存が消える場合があります。セーブはJSONで別途バックアップしてください。</p><p data-id="amount"></p><p data-id="space"></p><p data-id="installed"></p><label><input type="checkbox" data-id="agree"> 容量と通信量を確認し、この端末への保存に同意する</label><progress data-id="progress" max="1" value="0" hidden></progress><p data-id="note" role="status" aria-live="polite"></p><div class="offline-buttons"><button type="button" data-id="download" disabled>ダウンロード・再開／更新</button><button type="button" data-id="stop" hidden>中断</button><a data-id="play" hidden>保存版で本編を開く</a></div><p data-id="bookmark" hidden>機内モードで遊ぶ場合は「保存版で本編を開く」のリンク先をブックマークしてください。通常の正式トップは通信が必要です。</p><details><summary>保存版の確認・削除</summary><p>削除対象は選んだ本編オフラインパックだけです。セーブ・旧版・素材の事前保存は削除しません。</p><div data-id="packs"></div></details>';
 document.body.append(dialog);const $=k=>dialog.querySelector('[data-id="'+k+'"]'),fmt=n=>(n/1e6).toFixed(1)+' MB';let current=null,running=false,abort=null;
const setNote=s=>$('note').textContent=s;
const supported=!!(navigator.serviceWorker&&window.caches&&crypto.subtle);
async function installed(){const a=await core.active(base),list=await core.manifests(base),pending=await core.readMeta(base,'pending');$('play').hidden=true;$('bookmark').hidden=true;info.textContent='本編オフラインパック：未保存。';$('installed').textContent='完成済み保存版なし。';
 if(a){const c=await core.complete(base,a.id);if(c){const cache=await caches.open(core.packCache(base,a.id));const keys=await cache.keys();const available=[...c.blobs.values()].filter(e=>keys.some(k=>k.url===core.blobKey(base,e.sha))).length;if(available===c.blobs.size){$('play').href=core.startURL(base,a.id)+(new URLSearchParams(location.search).get('qa')==='1'?'?qa=1':'');$('play').hidden=false;$('bookmark').hidden=false;$('installed').textContent='保存完了：'+fmt(c.size)+'／'+c.data.id;info.textContent='本編オフラインパック：保存済み。オプションのボタンから保存版を開けます。';}else $('installed').textContent='保存版のデータが一部消えています。再ダウンロードしてください。';}}
 if(pending&&pending.id!==a?.id){const c=await caches.open(core.packCache(base,pending.id));const keys=new Set((await c.keys()).map(x=>x.url)),p=core.validate(pending);const saved=[...p.blobs.values()].filter(e=>keys.has(core.blobKey(base,e.sha))).reduce((n,e)=>n+e.size,0);$('installed').textContent+=' 未完了：'+fmt(saved)+' / '+fmt(p.size)+'（再開できます）。';}
 const packs=$('packs');packs.replaceChildren();for(const x of [...list,...(pending&&!list.some(z=>z.id===pending.id)?[pending]:[])]){const b=document.createElement('button');b.type='button';b.textContent='削除：'+x.id+(x.id===a?.id?'（現行の保存版）':'');b.disabled=running;b.onclick=async()=>{if(running||!confirm('この本編オフラインパックだけを削除しますか？ セーブは残ります。'))return;await core.remove(base,x.id);navigator.serviceWorker.controller?.postMessage({type:'gedou-offline-refresh'});await installed();};packs.append(b);}
}
async function refresh(){if(!supported){setNote('このブラウザーは本編のオフライン保存に対応していません。');return;}
 try{await installed();}catch(e){setNote('保存状態を確認できません：'+e.message);}
 try{current=await core.manifest(base);const c=await caches.open(core.packCache(base,current.data.id));const keys=new Set((await c.keys()).map(x=>x.url));const remain=[...current.blobs.values()].filter(e=>!keys.has(core.blobKey(base,e.sha))).reduce((n,x)=>n+x.size,0);$('amount').textContent='完成版の容量：'+fmt(current.size)+'（同一素材を重複保存しない計算）／未保存の最大容量：'+fmt(remain);let est=await navigator.storage?.estimate?.();$('space').textContent=est?.quota?'ブラウザー保存枠の空き目安：'+fmt(Math.max(0,est.quota-est.usage))+'。完成済み旧パックは更新後も保持します。':'空き容量は端末でご確認ください。';$('download').disabled=!$('agree').checked||running;setNote('通信状態と容量を確認してください。');}catch(e){current=null;$('download').disabled=true;setNote('一覧を取得できません。通信を確認してください。保存済みの版は維持します。');}}
entry.onclick=()=>{dialog.showModal();void refresh();};$('close').onclick=()=>{if(!running)dialog.close();};dialog.addEventListener('cancel',e=>{if(running)e.preventDefault();});$('agree').onchange=()=>$('download').disabled=!current||!$('agree').checked||running;
$('stop').onclick=()=>abort?.abort();
$('download').onclick=async()=>{if(!current||running||!$('agree').checked)return;running=true;abort=new AbortController();$('download').disabled=true;$('close').disabled=true;$('stop').hidden=false;$('progress').hidden=false;try{
 const reg=await window.GedouAssetCacheReady;if(!reg)throw Error('オフライン機能を有効にできません。');await navigator.storage?.persist?.().catch(()=>false);let last=0;await core.download(base,current,abort.signal,x=>{$('progress').max=x.total;$('progress').value=x.done;if(x.count===x.totalCount||Date.now()-last>150){last=Date.now();setNote('取得・検証済み '+fmt(x.done)+' / '+fmt(x.total)+'（'+x.count+' / '+x.totalCount+'）');}});
 navigator.serviceWorker.controller?.postMessage({type:'gedou-offline-refresh'});setNote('全データの検証が完了しました。保存版で本編を開けます。');
 }catch(e){setNote(e.name==='AbortError'?'中断しました。次回続きから再開できます。':e.name==='QuotaExceededError'?'容量が不足しています。空き容量を増やし、再開してください。':'保存・検証が完了しませんでした：'+e.message+'。再開してください。完成済み旧版は維持します。');}
 finally{running=false;$('close').disabled=false;$('stop').hidden=true;$('download').disabled=!current||!$('agree').checked;try{await installed();}catch{}}
 };
 if(supported)installed().catch(()=>{});
})();
