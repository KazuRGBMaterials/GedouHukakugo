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
// Fullscreen is a session intent owned by the outer game document, rather
// than a separate mode on every field/battle iframe. Keep its CSS fallback
// across document navigation; native fullscreen is restored on the next
// trusted user activation where the browser allows it.
const controls='[data-full-fit],#fullscreen,#battle-fullscreen,#opening-fullscreen,button[data-gedou-fullscreen]';
const keyName='gedou.v19.fullscreen.intent';
const native=()=>document.fullscreenElement||document.webkitFullscreenElement;
const visible=e=>e&&e.isConnected&&e.getClientRects().length&&!e.disabled&&getComputedStyle(e).visibility!=='hidden';
const outer=()=>{try{if(window.parent!==window&&window.parent.GedouPageViewport?.version===2)return window.parent.GedouPageViewport}catch{}return null};
const read=()=>{try{return sessionStorage.getItem(keyName)||'off'}catch{return 'off'}};
let intent=read(),pending=false,wasNative=false,leaving=false,revive=intent==='native',button=null,fieldReturn=null,modalObserver=null,scheduled=false;
if(intent!=='native'&&intent!=='viewport')intent='off';
function persist(mode){intent=mode;try{sessionStorage.setItem(keyName,mode)}catch{}}
function state(){const parent=outer();return parent?parent.state():{active:intent!=='off'||!!native(),native:!!native()}}
function label(b,active){const text=active?'全画面を戻す':'全画面',span=b.querySelector('span');
  b.setAttribute('aria-pressed',String(active)); b.title=text+' / Alt+Enter';b.setAttribute('aria-label',text);
  if(span){if(span.textContent!==' '+text)span.textContent=' '+text}
  else if(b.textContent!==((active?'⤢ ':'⛶ ')+text))b.textContent=(active?'⤢ ':'⛶ ')+text;
}
function sync(){
  const {active,native:nativeActive}=state();
  root.classList.toggle('gedou-page-expanded',active);
  root.dataset.gedouFullscreenState=active?(nativeActive?'native':'viewport'):'off';
  if(document.querySelector('[data-full-fit]'))root.classList.toggle('fit-expanded',active);
  const battle=document.getElementById('battle-main');if(battle)battle.classList.toggle('battle-expanded',active);
  const app=root.dataset.gameLock==='field'?document.getElementById('app'):null;
  if(app){app.classList.toggle('game-expanded',active);if(fieldReturn)fieldReturn.hidden=!active}
  for(const b of document.querySelectorAll(controls))label(b,active);
  for(const frame of document.querySelectorAll('iframe'))try{const controller=frame.contentWindow.GedouPageViewport;if(controller?.version===2)controller.sync()}catch{}
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;sync()})}
function canRequest(){return !!(root.requestFullscreen||root.webkitRequestFullscreen)&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??true)}
async function enterNative(){
  if(pending||!canRequest()||native())return;
  pending=true;revive=false;
  try{
    const request=root.requestFullscreen||root.webkitRequestFullscreen;
    const result=request.call(root);
    if(result?.then)await result;else await new Promise(resolve=>setTimeout(resolve,200));
    if(native()){wasNative=true;persist('native')}else persist('viewport');
  }catch{persist('viewport')}
  finally{pending=false;sync();schedule()}
}
async function toggle(){
  const parent=outer();if(parent)return parent.toggle();
  if(pending)return;
  if(state().active){
    revive=false;persist('off');wasNative=false;sync();
    if(native()){
      const exit=document.exitFullscreen||document.webkitExitFullscreen;
      if(exit){pending=true;try{await exit.call(document)}catch{}finally{pending=false;sync();schedule()}}
    }
  }else{
    persist('viewport');sync();await enterNative();
  }
}
function restoreNative(){
  const parent=outer();if(parent)return parent.restoreNative();
  if(revive&&intent==='native'&&!leaving&&!native()){revive=false;void enterNative()}
}
function create(){
  const b=document.createElement('button');b.type='button';b.dataset.gedouFullscreen='';return b;
}
function setup(){
  if(!document.body)return;
  if(!document.querySelector(controls)){
    button=create();
    const header=document.querySelector('body>main>header,body>header,#setup>header');
    if(header){button.classList.add('gedou-full-header');header.append(button)}
    else{button.classList.add('gedou-full-float');document.body.append(button)}
  }
  if(document.getElementById('setup')&&document.querySelector('[data-full-fit]')&&!button){
    button=create();button.classList.add('gedou-full-header');
    const setup=document.getElementById('setup'),anchor=setup.querySelector('#select-audio,h1');
    if(anchor)anchor.after(button);else setup.prepend(button);
  }
  // A field's native expansion hides the former top bar. Keep an explicit
  // exit control available on that same surface, including on touch devices.
  if(root.dataset.gameLock==='field'&&document.getElementById('app')){
    fieldReturn=create();fieldReturn.classList.add('gedou-full-float');fieldReturn.hidden=true;document.body.append(fieldReturn);
  }
  const updateModals=()=>{
    for(const d of document.querySelectorAll('dialog[open]')){
      if(d.querySelector('[data-gedou-fullscreen]'))continue;
      const b=create(),header=d.querySelector(':scope>header');if(header){b.classList.add('gedou-full-header');header.append(b)}else{b.classList.add('gedou-full-modal');d.append(b)}
    }
    sync();
  };
  modalObserver=new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'&&r.target.matches?.('dialog')||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('dialog[open],iframe')||n.querySelector?.('dialog[open],iframe')))))updateModals()});
  modalObserver.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
  updateModals();schedule();requestAnimationFrame(sync);
}
// Capture before old per-feature click handlers, so one tap never toggles
// twice and cannot accidentally request native fullscreen on a child iframe.
document.addEventListener('click',e=>{
  const control=e.target instanceof Element&&e.target.closest(controls);
  if(control){
    e.preventDefault();e.stopImmediatePropagation();if(!control.disabled)void toggle();return;
  }
  if(e.isTrusted&&!nativeInput(e.target)&&!e.target?.closest?.('a[href]'))restoreNative();
},true);
function key(e){
  if(e.defaultPrevented||nativeInput(e.target))return;
  if(e.altKey&&e.key==='Enter'&&!e.repeat){
    e.preventDefault();e.stopImmediatePropagation();void toggle();
  }else if(e.key==='Escape'){
    // Escape still belongs to the game if native fullscreen is unavailable.
    // Legacy field/battle handlers may change their own class: restore intent.
    schedule();
  }else if(e.isTrusted&&!e.repeat)restoreNative();
}
document.addEventListener('keydown',key,true);
document.addEventListener('load',e=>{if(e.target?.tagName==='IFRAME')schedule()},true);
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,()=>{
  if(!outer()){
    const now=!!native();
    if(now){wasNative=true;revive=false;persist('native')}
    else if(wasNative){
      wasNative=false;
      // A browser's exit button/Escape is an explicit exit. An unload or
      // cross-document navigation is not: retain intent for the next page.
      if(!leaving&&!document.hidden){revive=false;persist('off')}
      else if(intent!=='off'){revive=true;persist('native')}
    }
  }
  sync();schedule();
});
try{window.navigation?.addEventListener('navigate',e=>{if(!e.destination?.sameDocument){leaving=true;setTimeout(()=>{if(!document.hidden)leaving=false},1500)}})}catch{}
window.addEventListener('beforeunload',()=>{leaving=true});
window.addEventListener('pagehide',()=>{leaving=true});
window.addEventListener('pageshow',()=>{leaving=false;if(!outer()){intent=read();revive=intent==='native'&&!native();if(native())wasNative=true}sync();schedule()});
window.GedouPageViewport={version:2,toggle,sync,state,restoreNative};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
