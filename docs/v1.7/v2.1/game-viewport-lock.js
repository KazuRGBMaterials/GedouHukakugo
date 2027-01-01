(function(){'use strict';
const root=document.documentElement;if(!root.hasAttribute('data-game-lock'))return;
const vv=window.visualViewport;
let start=null,raf=0,lastW=0,lastH=0,lastAngle=null;
const surfaceSelector='#duel-canvas,#joystick,.joystick,.stick,.field,.control-panel,.action-panel,#field-controls,canvas';
const scrollable=(el,axis)=>{const r=axis==='x'?'scrollWidth':'scrollHeight',c=axis==='x'?'clientWidth':'clientHeight',p=axis==='x'?'overflowX':'overflowY';return el&&el!==document.body&&el!==root&&el[r]>el[c]+2&&/(auto|scroll)/.test(getComputedStyle(el)[p])};
const gameSurface=el=>el instanceof Element&&!!el.closest(surfaceSelector);
const nativeInput=el=>el instanceof Element&&!!el.closest('input,textarea,select,[contenteditable=true]');
function reset(){start=null;window.dispatchEvent(new Event('gedou-viewport-reset'))}
function size(){
 raf=0;
 // At normal browser zoom, visualViewport captures browser chrome/keyboard
 // clipping. In an iframe innerWidth/innerHeight is the actual allotted area.
 // A deliberate pinch is not a layout change; don't resize to the zoomed view.
 const w=Math.floor(window.innerWidth||root.clientWidth),h=Math.floor(window.innerHeight||root.clientHeight);
 const normal=vv&&Math.abs(vv.scale-1)<.025;
 const width=Math.max(1,Math.floor(normal&&vv.width>0?Math.min(w,vv.width):w)),height=Math.max(1,Math.floor(normal&&vv.height>0?Math.min(h,vv.height):h));
 root.style.setProperty('--gedou-visible-width',width+'px');root.style.setProperty('--gedou-visible-height',height+'px');
 const angle=screen.orientation?.angle??window.orientation??null;
 if(lastW&&(Math.abs(width-lastW)>25||Math.abs(height-lastH)>35||(angle!==null&&lastAngle!==null&&angle!==lastAngle)))reset();
 lastW=width;lastH=height;lastAngle=angle;
}
function schedule(){if(!raf)raf=requestAnimationFrame(size)}
document.addEventListener('touchstart',e=>{
 const t=e.touches[0];if(e.touches.length===1&&t)start={x:t.clientX,y:t.clientY,prevX:t.clientX,prevY:t.clientY,target:e.target,id:t.identifier,axis:null};
},{passive:true});
document.addEventListener('touchmove',e=>{
 if(!start||!e.cancelable)return;
 if(e.touches.length!==1){if(gameSurface(start.target))e.preventDefault();return}
 const t=[...e.touches].find(t=>t.identifier===start.id);if(!t)return;
 const dx=t.clientX-start.x,dy=t.clientY-start.y;
 const stepX=t.clientX-start.prevX,stepY=t.clientY-start.prevY;start.prevX=t.clientX;start.prevY=t.clientY;
 // Allow native sliders, text fields and select menus. Game surfaces never
 // scroll the document, even on engines that don't honor CSS touch-action.
 if(nativeInput(start.target))return;
 if(gameSurface(start.target)){if(Math.max(Math.abs(dx),Math.abs(dy))>=7)e.preventDefault();return}
 if(!start.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;start.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'}
 const axis=start.axis,delta=axis==='x'?(stepX||dx):(stepY||dy);
 for(let el=start.target;el instanceof Element&&el!==document.body;el=el.parentElement){
  if(!scrollable(el,axis))continue;
  const pos=axis==='x'?el.scrollLeft:el.scrollTop,max=axis==='x'?el.scrollWidth-el.clientWidth:el.scrollHeight-el.clientHeight;
  if(delta<0?pos<max-1:pos>1)return;
 }
 e.preventDefault();
},{passive:false});
window.addEventListener('orientationchange',()=>{reset();schedule()},{passive:true});
window.addEventListener('resize',schedule,{passive:true});
vv?.addEventListener('resize',schedule,{passive:true});
vv?.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('pageshow',schedule,{passive:true});
document.addEventListener('contextmenu',e=>{if(e.target?.closest?.('button,#field-controls,#duel-canvas,.grid-board,.stick,.action-panel'))e.preventDefault()},{capture:true});
// The story and playable prologue use rapid taps as input, not browser zoom.
 // iOS webviews sometimes ignore the CSS touch-action hint. Cancel only a
 // stationary second tap, and keep a second tap on a native game button usable.
 if(['yard','story'].includes(root.dataset.gameLock)){
  let lastTap=null;
  document.addEventListener('touchend',e=>{
   if(!start||e.touches.length||e.changedTouches.length!==1||nativeInput(start.target)){lastTap=null;return;}
   const t=e.changedTouches[0];if(t.identifier!==start.id||Math.hypot(t.clientX-start.x,t.clientY-start.y)>10||start.axis){lastTap=null;return;}
   const now=Date.now(),target=start.target,prior=lastTap;
   lastTap={time:now,x:t.clientX,y:t.clientY};
   if(!prior||now-prior.time>350||Math.hypot(t.clientX-prior.x,t.clientY-prior.y)>28||!e.cancelable)return;
   e.preventDefault();
   const control=target instanceof Element?target.closest('button,a[href]'):null;
   if(control&&!control.disabled&&control.getAttribute('aria-disabled')!=='true'&&control.isConnected)control.click();
  },{capture:true,passive:false});
  document.addEventListener('touchcancel',()=>{lastTap=null;},{passive:true});
  document.addEventListener('dblclick',e=>{if(!nativeInput(e.target)&&e.cancelable)e.preventDefault();},{capture:true,passive:false});
 }
const end=e=>{if(!start||!e.touches?.length||![...e.touches].some(t=>t.identifier===start.id))start=null};
document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',end,{passive:true});
size();
})();