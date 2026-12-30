/* Registration is optional/nonblocking; unsupported browsers keep their normal game. */
(function(){
  'use strict';
  if(location.pathname.includes('/__offline__/'))return;
  if(!('serviceWorker' in navigator)||!window.isSecureContext)return;
  const base=new URL('./',document.currentScript.src);
  const worker=new URL('asset-cache-worker.js?v=offline1231a',base);
  window.GedouAssetCacheReady=navigator.serviceWorker.register(worker,{scope:base.href,updateViaCache:'none'}).then(reg=>{
    function refresh(){(navigator.serviceWorker.controller||reg.active)?.postMessage({type:'gedou-media-refresh'});}
    refresh();navigator.serviceWorker.addEventListener('controllerchange',refresh,{once:true});return reg;
  }).catch(err=>{console.warn('素材キャッシュは利用できません（通常プレイで継続）',err);return null;});
})();
