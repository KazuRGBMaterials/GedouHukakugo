/* Game-only maintenance: CacheStorage is separate from save records and preferences. */
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else{root.GedouTitleMaintenance=api;api.mount();}})(globalThis,root=>{
'use strict';
const Q=[
['スマートフォンでの操作は？','左スティックで移動。A＝決定・会話、B＝ジャンプ、X/Y＝技。メニューで持ち物や地図を確認できます。'],
['PCでの操作は？','探索・会話：矢印キーで移動・選択、Shiftでダッシュ。画面Y/B/X/Aは物理キーA/Z/S/X。マス目戦闘：物理Aは攻撃、Xは守備。Mは移動、Tは対象、Pは一時停止・再開。F4＝全画面、F9＝音、F10＝表題へ。'],
['ジェシカの戦闘訓練は？','序盤の探索で訓練モニターを調べ、戦闘訓練へ。初めての方は初級編がおすすめ。章別試遊からも練習できますが、本編のセーブやクリア記録は変わりません。'],
['戦闘の技はどう選ぶ？','光ったマスで移動を予約し、攻撃・守備ボタンを方向へフリック（PCではAまたはXを押して方向キー）。行動ベルトの★とHIT予定マスで、技を放つ枠と場所を確認できます。待機で発動枠を調整し、戦闘開始を押します。'],
['技の色の相性は？','赤は黄、黄は青、青は赤に有利です。三すくみ図の矢印は勝つ側から先細りする方向です。'],
['探索中の会話・メニューは安全？','会話やメニュー表示中は敵・罠・回復の時間が停止します。音楽は継続します。対戦などの通信プレイは別です。'],
['正式にセーブしたい','フィールドのトリイを調べます。オートセーブは一時復帰用、正式保存は100枠です。タイトルのセーブデータから再開できます。'],
['セーブを整理したい','プレイヤー名・ラベルは後から編集可能。章・キャラ・ラベル・お気に入りで絞り込み、上書き保護を設定できます。'],
['別のiPhone・Android・PCへ引き継ぎたい','正式セーブを選び、暗号化ファイルまたは引継ぎURLを共有します。別端末で開き、パスフレーズで復号して任意の枠に取り込みます。長い記録はファイル方式を使ってください。パスフレーズは別に保管してください。'],
['オフラインでも遊べる？','本編オフラインパックを事前にダウンロードすると本編を遊べます。対戦・通信機能などはオンラインが必要です。Wi-Fi推奨です。'],
['キャッシュクリアで記録は消える？','ゲーム内のキャッシュクリアは素材・オフラインパックだけを削除します。セーブや設定は残ります。ブラウザやOSのサイトデータ削除に備え、暗号化した外部バックアップも残してください。'],
['最新版はどこから？','固定の最新版URLから公開済みの最新ビルドを開けます。古いタブは閉じ、更新が反映されない場合はゲーム内のキャッシュをクリアして再読込してください。'],
['どの端末で遊べる？','スマートフォン・PCのブラウザを対象としています。実際の動作は端末やブラウザーによって異なります。JavaScriptとサイト内の保存機能を有効にしてください。全機種での動作を保証するものではありません。'],
['本編を初めて遊ぶ方へ','はじめからを選ぶと物語を順に楽しめます。章別試遊・素材図鑑・対戦・サウンドテストには終盤のネタバレが含まれる場合があります。'],
['不具合が起きたら？','版番号、端末・OS・ブラウザ、画面の縦横、章・場面番号、発生直前の操作と再現頻度を記録してください。必要に応じエラー画面を添えてください。セーブのパスフレーズは公開しないでください。']
];
function cacheNames(keys,base,media,offline){
 const medium=media?.cacheName?.(base),meta=offline?.metaCache?.(base),prefix=typeof meta==='string'&&meta.endsWith(':meta')?meta.slice(0,-4):null;
 return [...new Set(keys)].filter(name=>name===medium||(prefix&&name.startsWith(prefix)&&(name===meta||offline.goodId(name.slice(prefix.length)))));
}
async function clearScoped(cacheStore,base,media,offline){
 if(!cacheStore?.keys||!cacheStore?.delete)throw Error('このブラウザーはゲームキャッシュ管理に対応していません。');
 const names=cacheNames(await cacheStore.keys(),base,media,offline),out=[];
 for(const n of names)if(await cacheStore.delete(n))out.push(n);
 return out;
}
function faq(){
 const doc=root.document;let d=doc.getElementById('gedou-faq-panel');if(d){d.showModal?.();return d}
 d=doc.createElement('dialog');d.id='gedou-faq-panel';d.setAttribute('aria-labelledby','gedou-faq-title');d.innerHTML='<header><h2 id="gedou-faq-title">Q&A</h2><button type="button" aria-label="閉じる">✕</button></header><p class="faq-note">操作や便利な機能について。シナリオのネタバレはありません。</p><section class="faq-list"></section>';
 const list=d.querySelector('.faq-list');for(const [q,a] of Q){const row=doc.createElement('details'),summary=doc.createElement('summary'),answer=doc.createElement('p');summary.textContent=q;answer.textContent=a;row.append(summary,answer);list.append(row);}
 d.querySelector('header button').onclick=()=>d.close();
 const style=doc.createElement('style');style.textContent='#gedou-faq-panel{max-width:min(96vw,650px);width:100%;max-height:83dvh;padding:12px;background:#14222f;color:#fff0cf;border:1px solid #a18e70;border-radius:10px;overflow:auto;box-sizing:border-box}#gedou-faq-panel::backdrop{background:#080d14c9}#gedou-faq-panel header{display:flex;justify-content:space-between;align-items:center;gap:8px}#gedou-faq-panel h2{font-size:19px;margin:0}#gedou-faq-panel header button{min-width:38px;padding:5px}#gedou-faq-panel .faq-note{font-size:12px;color:#d4dce5;margin:7px 0}#gedou-faq-panel details{margin:6px 0;border:1px solid #516578;border-radius:6px;background:#213242;padding:6px 9px}#gedou-faq-panel summary{cursor:pointer;font-weight:700;line-height:1.45}#gedou-faq-panel details p{font-size:14px;line-height:1.65;margin:8px 0 0;color:#ecdcc9}';
 doc.head.append(style);doc.body.append(d);d.showModal?.();return d;
}
function mount(){
 const doc=root.document,clear=doc.getElementById('cache-clear-entry'),help=doc.getElementById('title-faq-entry'),status=doc.getElementById('cache-clear-status');if(help)help.addEventListener('click',faq);
 if(!clear)return;
 if(root.location.pathname.includes('/__offline__/')){clear.hidden=true;return;}
 const base=new URL('./',doc.currentScript.src),setStatus=t=>{if(status){status.hidden=false;status.textContent=t;}};
 clear.addEventListener('click',async()=>{
  if(clear.disabled)return;
  if(!root.confirm('このゲームの素材キャッシュと本編オフラインパックを削除しますか？\nセーブデータや設定は残ります。削除した素材は再ダウンロードが必要です。'))return;
  clear.disabled=true;setStatus('記録を保護し、ゲームのキャッシュを整理しています…');
  try{
   if(root.GedouDurableSave?.protect&&root.GedouRainGate?.ready?.()){
    try{await root.GedouDurableSave.protect(root.GedouRainGate,root.localStorage,{persist:true});}catch(e){console.warn('標準記録の別バックアップを更新できませんでした',e);}
   }
   const deleted=await clearScoped(root.caches,base,root.GedouAssetCache,root.GedouOffline);
   const sw=root.navigator?.serviceWorker?.controller;sw?.postMessage({type:'gedou-offline-refresh'});sw?.postMessage({type:'gedou-media-refresh'});
   setStatus('ゲームキャッシュをクリアしました。セーブと設定はそのままです。最新版を開きます。');
   const url=new URL('../../',base);url.searchParams.set('refresh',String(Date.now()));if(new URLSearchParams(root.location.search).get('qa')==='1')url.searchParams.set('qa','1');
   if(deleted.length||root.confirm('削除対象のキャッシュはありませんでした。最新版を読み直しますか？'))root.location.replace(url.href);
  }catch(e){setStatus('キャッシュクリアに失敗しました。セーブは削除していません。 '+e.message);}
  finally{clear.disabled=false;}
 });
}
return Object.freeze({Q,cacheNames,clearScoped,mount});
});
