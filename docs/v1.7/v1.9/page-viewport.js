(() => {
'use strict';
if(window.GedouPageViewport)return;
const root=document.documentElement;
const nativeInput=e=>e instanceof Element&&!!e.closest('input,textarea,select,[contenteditable=true]');
const block=e=>{if(e.cancelable)e.preventDefault()};
for(const type of ['gesturestart','gesturechange','gestureend'])document.addEventListener(type,block,{capture:true,passive:false});
let multi=false;
document.addEventListener('touchstart',e=>{if(e.touches.length>1){multi=true}},{capture:true,passive:true});
document.addEventListener('touchmove',e=>{if(e.touches.length>1){multi=true;block(e)}},{capture:true,passive:false});
document.addEventListener('touchend',e=>{if(multi){if(!e.touches.length)multi=false;}},{capture:true,passive:true});
document.addEventListener('touchcancel',()=>{multi=false},{capture:true,passive:true});
// No synthetic extra action for the already guarded story/yard pages.
// Other pages use pan-only CSS and Safari's gesture cancellation. Native single
// finger input, scrolling, pointer events and form inputs aren't intercepted.
document.addEventListener('dblclick',e=>{if(!nativeInput(e.target))block(e)},{capture:true,passive:false});
// WebKit can disregard the viewport declaration. For stationary repeated
// taps on ordinary controls, suppress its zoom default but deliver the same
// second click. Pointer-driven play surfaces already use touch-action:none.
if(!['story','yard'].includes(root.dataset.gameLock)){
 let start=null,last=null;
 document.addEventListener('touchstart',e=>{const t=e.touches[0];start=e.touches.length===1&&t?{x:t.clientX,y:t.clientY,id:t.identifier,target:e.target}:null;if(!start)last=null},{capture:true,passive:true});
 document.addEventListener('touchcancel',()=>{start=last=null},{capture:true,passive:true});
 document.addEventListener('touchend',e=>{
   const a=start,t=e.changedTouches[0];start=null;
   if(!a||multi||e.touches.length||!t||t.identifier!==a.id||Math.hypot(t.clientX-a.x,t.clientY-a.y)>10||nativeInput(a.target)){last=null;return}
   const prior=last;last={x:t.clientX,y:t.clientY,time:Date.now()};
   if(!prior||last.time-prior.time>350||Math.hypot(last.x-prior.x,last.y-prior.y)>28||!e.cancelable)return;
   const control=a.target instanceof Element&&a.target.closest('button,a[href]');
   if(!control||control.disabled||control.closest('canvas,.grid-board,.stick,.control-panel,.action-panel,[data-gedou-touch-group]'))return;
   e.preventDefault();if(control.isConnected&&control.getAttribute('aria-disabled')!=='true')control.click();
 },{capture:true,passive:false});
}
const controls='[data-full-fit],#fullscreen,#battle-fullscreen,#opening-fullscreen,button[data-gedou-fullscreen]';
const native=()=>document.fullscreenElement||document.webkitFullscreenElement;
const visible=e=>e&&e.isConnected&&e.getClientRects().length&&!e.disabled&&getComputedStyle(e).visibility!=='hidden';
let fallback=false,pending=false,button=null,modalObserver=null;
function sync(){
  const active=!!native()||fallback||document.querySelector('#battle-main.battle-expanded,#app.game-expanded')!==null||root.classList.contains('fit-expanded');
  root.classList.toggle('gedou-page-expanded',active);
  root.dataset.gedouFullscreenState=native()?'native':fallback?'viewport':'off';
  for(const b of document.querySelectorAll('button[data-gedou-fullscreen]')){
    b.setAttribute('aria-pressed',String(active));
    b.textContent=active?'⤢ 戻す':'⛶ 全画面';
    const label=active?'全画面表示を戻す':'全画面表示（対応外のブラウザは表示領域内で拡大）';
    b.title=label+' / Alt+Enter';b.setAttribute('aria-label',label);
  }
}
async function toggle(){
  if(pending)return;
  pending=true;
  try{
    if(native()){
      const exit=document.exitFullscreen||document.webkitExitFullscreen;
      if(exit)await exit.call(document);
      fallback=false;
    }else if(fallback){fallback=false}
    else{
      const request=root.requestFullscreen||root.webkitRequestFullscreen;
      if(request&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??true)){
        try{await request.call(root);fallback=!native()}catch{fallback=true}
      }else fallback=true;
    }
  }finally{pending=false;sync()}
}
function create(delegate=false){
  const b=document.createElement('button');b.type='button';b.dataset.gedouFullscreen='';
  b.addEventListener('click',e=>{e.stopPropagation();const existing=delegate&&[...document.querySelectorAll('[data-full-fit],#fullscreen,#battle-fullscreen')].find(b=>visible(b));if(existing){existing.click();requestAnimationFrame(sync)}else void toggle()});return b;
}
function setup(){
  if(!document.body)return;
  // Existing feature-specific full screen controls retain their interaction.
  if(!document.querySelector(controls)){
    button=create();
    const header=document.querySelector('body>main>header,body>header,#setup>header');
    if(header){button.classList.add('gedou-full-header');header.append(button)}
    else{button.classList.add('gedou-full-float');document.body.append(button)}
  }
  // The setup screen hides its play toolbar before combat begins.
  if(document.getElementById('setup')&&document.querySelector('[data-full-fit]')&&!button){
    button=create();button.classList.add('gedou-full-header');
    const setup=document.getElementById('setup'),anchor=setup.querySelector('#select-audio,h1');
    if(anchor)anchor.after(button);else setup.prepend(button);
  }
  // Native modal dialogs cover the surrounding header. Give these overlays
  // a small return/expand control without changing their contents or state.
  const updateModals=()=>{
    for(const d of document.querySelectorAll('dialog[open]')){
      if(d.querySelector('[data-gedou-fullscreen]'))continue;
      const b=create(true);const header=d.querySelector(':scope>header');if(header){b.classList.add('gedou-full-header');header.append(b)}else{b.classList.add('gedou-full-modal');d.append(b)}
    }
    sync();
  };
  modalObserver=new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'&&r.target.matches?.('dialog')||[...r.addedNodes].some(n=>n.nodeType===1&&n.matches?.('dialog[open]'))))updateModals()});
  modalObserver.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
  updateModals();
}
function key(e){
  if(e.defaultPrevented||nativeInput(e.target))return;
  if(e.altKey&&e.key==='Enter'&&!e.repeat){
    e.preventDefault();e.stopImmediatePropagation();
    const b=[...document.querySelectorAll(controls)].find(visible);
    if(b)b.click();else void toggle();
  }else if(e.key==='Escape'&&fallback&&!native()){
    fallback=false;sync();
  }
}
document.addEventListener('keydown',key,true);
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,()=>{if(native())fallback=false;sync()});
window.GedouPageViewport={toggle,sync};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
