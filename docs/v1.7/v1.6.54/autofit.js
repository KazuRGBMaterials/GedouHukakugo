(() => {
 const root=document.documentElement, vv=window.visualViewport;
 const buttons=[...document.querySelectorAll('[data-full-fit]')];
 let fallback=false, raf=0, nativePending=false;
 const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const sync=()=>{
  const active=!!full()||fallback;
  for(const button of buttons){
   const text=active?'全画面を戻す':'全画面';
   button.setAttribute('aria-pressed',String(active));
   button.setAttribute('aria-label',text);
   button.title=text;
   button.querySelector('span').textContent=' '+text;
  }
  root.classList.toggle('fit-expanded',active);
  for(const frame of document.querySelectorAll('#host iframe[src*="field.html"],#host iframe[src*="field-sound-fit.html"]')){
   try{
    const doc=frame.contentDocument;
    if(!doc?.getElementById('app'))continue;
    if(!doc.getElementById('outer-fit-style')){
      const s=doc.createElement('style');s.id='outer-fit-style';
      s.textContent='html.fit-expanded #app:not(.game-expanded) .topbar,html.fit-expanded #app:not(.game-expanded) .footer{display:none}html.fit-expanded #app:not(.game-expanded) .game-area{padding:0}html.fit-expanded #app:not(.game-expanded) .game-frame{border-radius:0;border-width:0}';
      doc.head.append(s);
    }
    doc.documentElement.classList.toggle('fit-expanded',active);
   } catch {}
  }
 };
 function resize(){
  cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
   if(vv&&Math.abs(vv.scale-1)<.02){
    root.style.setProperty('--fit-visible-height',Math.floor(vv.height)+'px');
    root.style.setProperty('--fit-width',Math.floor(vv.width)+'px');
    root.style.setProperty('--fit-top',Math.round(vv.offsetTop)+'px');
    root.style.setProperty('--fit-left',Math.round(vv.offsetLeft)+'px');
   }else for(const key of ['visible-height','width','top','left'])root.style.removeProperty('--fit-'+key);
  });
 }
 function nativeChange(){ if(full())fallback=false;sync();resize() }
 for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,nativeChange);
 document.addEventListener('load',event=>{if(event.target?.tagName==='IFRAME')sync()},true);
 for(const button of buttons)button.addEventListener('click',async()=>{
  if(nativePending)return;
  if(full()){
   try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}
  }else if(fallback){fallback=false}
  else{
   const request=root.requestFullscreen||root.webkitRequestFullscreen;
   if(request&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??true)){
    nativePending=true;
    try{
     const result=request.call(root);
     if(result?.then)await result;else await new Promise(resolve=>setTimeout(resolve,160));
     fallback=!full();
    }catch{fallback=true}
    finally{nativePending=false}
   }else fallback=true;
  }
  sync();resize();
 });
 window.addEventListener('resize',resize,{passive:true});
 vv?.addEventListener('resize',resize,{passive:true});vv?.addEventListener('scroll',resize,{passive:true});
 resize();sync();
})();
