/* Load an optional data-only project before starting the familiar game. */
(function(){
 'use strict';
 const own=document.currentScript,src=own?.dataset.boot;
 if(!/^\.\/boot-(?:fit|sound)\.js\?v=\d+$/.test(src||'')){
  window.__gedouBootFail?.('起動ファイルの指定が不正です');return;
 }
 const start=()=>{
  const script=document.createElement('script');
  script.src=new URL(src,own.src).href;
  script.onerror=()=>window.__gedouBootFail?.('ゲーム本体を読み込めませんでした');
  document.body.appendChild(script);
 };
 const params=new URLSearchParams(location.search);
 const promise=params.get('studioPreview')==='workspace'?window.GedouAuthorProject?.readRuntime():null;
 if(params.get('stage')==='published'){
  const timeout=new AbortController(),timer=setTimeout(()=>timeout.abort(),6000);
  fetch(new URL('./gedou-stage-approved.json',own.src),{cache:'no-cache',signal:timeout.signal}).then(async r=>{
   if(r.status===404)throw Error('公開用の承認版はまだ配置されていません。');
   if(!r.ok)throw Error('公開用承認データを開けません。');
   const text=await r.text();if(text.length>120000)throw Error('公開用承認データが大きすぎます。');
   window.__GEDOU_STAGE_PUBLISHED=window.GedouStage.validateRelease(JSON.parse(text)).data;
  }).catch(e=>{window.__GEDOU_STAGE_PUBLISH_ERROR=e.message;}).finally(()=>{clearTimeout(timer);start();});
  return;
 }
 if(!promise){start();return;}
 promise.then(p=>{window.__GEDOU_AUTHOR_ACTIVE=p;},err=>{console.warn('標準データで起動します:',err);}).finally(start);
})();
