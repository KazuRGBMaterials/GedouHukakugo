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
 if(!promise){start();return;}
 promise.then(p=>{window.__GEDOU_AUTHOR_ACTIVE=p;},err=>{console.warn('標準データで起動します:',err);}).finally(start);
})();
