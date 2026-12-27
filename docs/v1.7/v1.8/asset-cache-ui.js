/* Manual pack download for the existing title menu. No save data is touched. */
(function(){
  'use strict';
  const button=document.getElementById('asset-cache-entry');
  if(!button)return;
  const base=new URL('./',document.currentScript.src),core=window.GedouAssetCache;
  const dialog=document.createElement('dialog');
  dialog.id='asset-cache-panel';dialog.setAttribute('aria-labelledby','asset-cache-title');
  dialog.innerHTML=`<header class="cache-heading"><h2 id="asset-cache-title">ゲーム素材を事前ダウンロード</h2><button type="button" data-id="close" aria-label="閉じる">閉じる</button></header>
  <p>いつものWeb版で遊ぶための画像と音声を、このブラウザー内に保存します。本編・セーブは今まで通りです。未保存の素材は必要時にWebから取得します。</p>
  <p class="cache-help">Wi-Fi推奨。保存量は目安です。端末容量やブラウザー設定によって保存が消える場合があります。ゲーム本体はオンラインでの利用が必要です。</p>
  <div class="cache-list" data-id="packs" aria-label="素材パック"></div>
  <div data-id="storage" class="cache-info" role="status"></div>
  <p data-id="selection"></p>
  <progress data-id="progress" value="0" max="1" hidden aria-label="素材の保存進捗"></progress>
  <p data-id="note" role="status" aria-live="polite"></p>
  <div class="cache-buttons"><button type="button" data-id="download" disabled>選んだ素材を保存・更新</button><button type="button" data-id="stop" hidden>中断</button><button type="button" data-id="refresh">素材一覧を再確認</button></div>
  <details class="cache-maint"><summary>保存先・削除について</summary>
  <p>更新時は内容が変わった素材だけを取り直します。保存済みの音楽は再生位置も利用できます。未保存の音楽のストリーミングは通信する場合があります。</p>
  <p>この素材保存はブラウザーの同じサイト内で有効です。別のホスティング先や端末では素材の再取得が必要です。移行前は表題の「その他」からセーブをJSONに書き出し、新しいサイトで読み込んでください。</p>
  <button type="button" data-id="prune">不要になった旧素材を整理</button>
  <button type="button" data-id="clear">このゲームの保存素材を削除</button>
  <p>この操作でセーブ・他のサイトのデータは消えません。次回以降のプレイでは素材を再取得します。</p>
  </details>`;
  document.body.append(dialog);
  const $=key=>dialog.querySelector('[data-id="'+key+'"]');
  const supported=!!(core&&window.isSecureContext&&'serviceWorker' in navigator&&'caches' in window&&window.crypto?.subtle);
  const state={catalog:null,present:new Set(),busy:false,controller:null,online:false,lastRefresh:0};
  const size=n=>!Number.isFinite(n)?'不明':n>=1e9?(n/1e9).toFixed(2)+' GB':n>=1e6?(n/1e6).toFixed(1)+' MB':Math.round(n/1e3)+' KB';
  const status=message=>{$('note').textContent=message;};
  const selection=()=>core.uniqueEntries(state.catalog?.entries.filter(e=>e.pack&&dialog.querySelector('input[data-pack="'+e.pack+'"]')?.checked)||[]);
  function drawSelection(){
    const list=selection(),missing=list.filter(e=>!state.present.has(e.sha));
    $('selection').textContent=list.length?'選択 '+list.length+'種類 / '+size(list.reduce((s,e)=>s+e.size,0))+'（追加取得 '+size(missing.reduce((s,e)=>s+e.size,0))+'）':'素材パックを選んでください。';
    $('download').disabled=state.busy||!state.catalog||!state.online||!missing.length;
    if(list.length&&!missing.length&&!state.busy)$('selection').textContent+='　保存済み';
    return missing;
  }
  function setBusy(busy){
    state.busy=busy;
    for(const k of ['refresh','clear'])$(k).disabled=busy;
    $('prune').disabled=busy||!state.online;
    $('close').disabled=busy;$('stop').hidden=!busy||!state.controller;$('stop').disabled=!busy||!state.controller;
    for(const input of dialog.querySelectorAll('input[data-pack]'))input.disabled=busy;
    drawSelection();
    if(!busy)$('progress').hidden=true;
  }
  function renderPacks(){
    const previous=new Map([...dialog.querySelectorAll('input[data-pack]')].map(i=>[i.dataset.pack,i.checked]));
    const list=$('packs'); list.replaceChildren();
    for(const p of state.catalog.packs){
      const entries=core.uniqueEntries(state.catalog.entries.filter(e=>e.pack===p.id));
      if(!entries.length)continue;
      const missing=entries.filter(e=>!state.present.has(e.sha));
      const label=document.createElement('label');label.className='cache-pack';
      const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.dataset.pack=p.id;checkbox.checked=previous.get(p.id)??(p.id==='common');checkbox.disabled=state.busy;checkbox.addEventListener('change',drawSelection);
      const copy=document.createElement('span');
      const title=document.createElement('strong');title.textContent=p.label+'　'+size(entries.reduce((s,e)=>s+e.size,0));
      const desc=document.createElement('small');desc.textContent=(p.description?p.description+'　':'')+(missing.length?entries.length-missing.length+'/'+entries.length+'保存済・残り'+size(missing.reduce((s,e)=>s+e.size,0)):'すべて保存済み');
      copy.append(title,desc);label.append(checkbox,copy);list.append(label);
    }
  }
  async function inspect(){
    if(!state.catalog)return;
    const report=await core.inspect(base,state.catalog);
    state.present=report.present;
    let estimate='';
    try{const q=await navigator.storage?.estimate();if(q&&Number.isFinite(q.quota)&&Number.isFinite(q.usage))estimate=' / このサイトの空き目安 '+size(Math.max(0,q.quota-q.usage));}catch{}
    $('storage').textContent='端末内の本素材 '+size(report.currentBytes)+(report.staleBytes?'（旧素材 '+size(report.staleBytes)+'）':'')+estimate;
    renderPacks();drawSelection();
  }
  async function refresh(showStatus=true){
    if(state.busy)return;
    setBusy(true);
    if(showStatus)status('素材一覧を確認中…');
    try{
      const result=await core.readCatalog(base);
      state.catalog=result.data;state.online=result.online;state.lastRefresh=Date.now();
      await inspect();
      navigator.serviceWorker.controller?.postMessage({type:'gedou-media-refresh'});
      if(showStatus)status(result.online?'使用するパックを選択できます。':'保存済み一覧です。更新・追加取得にはインターネット接続が必要です。');
    }catch(err){
      status('素材一覧を確認できませんでした。インターネット接続後、再確認してください。');
      state.online=false;
    }finally{setBusy(false);}
  }
  button.addEventListener('click',()=>{
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
    if(!supported){status('このブラウザーでは素材の端末保存が使えません。ゲームはそのままプレイできます。');for(const k of ['download','refresh','clear','prune'])$(k).disabled=true;return;}
    status('端末保存の機能を確認中…');
    void (async()=>{
      const reg=await (window.GedouAssetCacheReady||Promise.resolve(null));
      if(!reg){status('素材を保存する機能を開始できませんでした。通常プレイは引き続き利用できます。');for(const k of ['download','clear','prune'])$(k).disabled=true;return;}
      await refresh();
    })();
  });
  $('close').addEventListener('click',()=>{if(!state.busy){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}});
  dialog.addEventListener('cancel',event=>{if(state.busy)event.preventDefault();});
  $('refresh').addEventListener('click',()=>void refresh());
  $('stop').addEventListener('click',()=>{state.controller?.abort();$('stop').disabled=true;status('中断しています。保存済み素材は残ります。');});
  $('download').addEventListener('click',async()=>{
    if(!supported||state.busy||!state.catalog)return;
    // The request is initiated from a real button gesture. Persistence is best-effort.
    void navigator.storage?.persist?.().catch(()=>{});
    state.controller=new AbortController();setBusy(true);
    const signal=state.controller.signal, selected=selection();
    try{
      const latest=await core.readCatalog(base);
      if(!latest.online)throw Error('ネット接続が必要です');
      if(latest.data.version!==state.catalog.version){
        state.catalog=latest.data;await inspect();
        status('素材一覧が更新されました。選択と容量を確認してから、もう一度保存してください。');return;
      }
      const report=await core.inspect(base,state.catalog), todo=selected.filter(e=>!report.present.has(e.sha));
      const available=await navigator.storage?.estimate?.().catch(()=>null);
      const need=todo.reduce((s,e)=>s+e.size,0);
      if(available&&Number.isFinite(available.quota)&&Number.isFinite(available.usage)&&available.quota-available.usage<need)throw Error('空き容量が不足しています。パックを減らすか、古い素材を整理してください。');
      let complete=0, bytes=0;const errors=[];
      const bar=$('progress');bar.hidden=false;bar.max=Math.max(need,1);bar.value=0;
      status('ダウンロードを開始します（'+todo.length+'種類）');
      let cursor=0;
      async function work(){
        while(cursor<todo.length&&!signal.aborted){
          const entry=todo[cursor++];
          try{await core.downloadEntry(base,report.cache,entry,signal);complete++;bytes+=entry.size;bar.value=bytes;}
          catch(err){if(!signal.aborted)errors.push({path:entry.path,message:err.name==='QuotaExceededError'?'端末の空き容量不足':err.message});}
          if(!signal.aborted)status(complete+'/'+todo.length+'種類 保存済み（'+size(bytes)+' / '+size(need)+'）'+(errors.length?'・失敗 '+errors.length+'件':''));
          if(errors.some(e=>e.message==='端末の空き容量不足')){state.controller.abort();break;}
        }
      }
      await Promise.all([work(),work()]);
      await inspect();
      if(errors.length)status('保存できなかった素材 '+errors.length+'件：'+errors[0].message+'。保存済み分は残っています。再試行できます。');
      else if(signal.aborted)status('中断しました。続きは「選んだ素材を保存・更新」で再開できます。');
      else status('選択した素材を保存しました。通常通りゲームを開始できます。');
      navigator.serviceWorker.controller?.postMessage({type:'gedou-media-refresh'});
    }catch(err){status('保存を完了できませんでした：'+err.message);}
    finally{state.controller=null;setBusy(false);}
  });
  $('prune').addEventListener('click',async()=>{
    if(!state.catalog||state.busy||!state.online)return;
    setBusy(true);try{const result=await core.readCatalog(base);if(!result.online)throw Error('オンラインで再確認してください');state.catalog=result.data;const n=await core.removeObsolete(base,state.catalog);await inspect();status('旧素材 '+n+'件を整理しました。');}
    catch{status('旧素材を整理できませんでした。');}finally{setBusy(false);}
  });
  $('clear').addEventListener('click',async()=>{
    if(state.busy||!confirm('このゲームのダウンロード済み素材を削除しますか？ セーブは削除されません。'))return;
    setBusy(true);try{await caches.delete(core.cacheName(base));await inspect();status('ゲームの保存素材を削除しました。');}
    catch{status('素材を削除できませんでした。');}finally{setBusy(false);}
  });
})();
