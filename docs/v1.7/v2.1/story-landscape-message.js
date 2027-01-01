(()=>{'use strict';
const ui=document.getElementById('ui'),main=ui?.parentElement;if(!ui||!main)return;
const mq=matchMedia('(orientation:landscape) and (max-height:550px) and (pointer:coarse)');
const handle=document.createElement('button');handle.id='landscape-message-handle';handle.type='button';handle.textContent='↕';handle.title='タップで上下移動・ドラッグで位置調整';handle.setAttribute('aria-label','メッセージウインドウの位置を移動');
ui.append(handle); // panel() continues to replace only the first child (section).
let position=null,drag=null,lastPointer=0,raf=0;
const enabled=()=>mq.matches&&document.body.dataset.storyMode==='dialogue'&&!main.classList.contains('opening-playing')&&!main.hidden&&!!ui.querySelector('#line')&&!main.querySelector('#art')?.hidden&&document.getElementById('game')?.hidden;
function bounds(){const box=main.getBoundingClientRect(),panel=ui.getBoundingClientRect();const top=Math.min(46,Math.max(0,box.height-panel.height-5));const bottom=Math.max(top,box.height-panel.height-5);return {box,panel,top,bottom}}
function layout(){
 raf=0;if(!enabled()||position===null){ui.removeAttribute('data-landscape-floating');ui.style.removeProperty('--landscape-message-y');return}
 const {top,bottom}=bounds();ui.style.setProperty('--landscape-message-y',Math.round(top+(bottom-top)*position)+'px');ui.setAttribute('data-landscape-floating','');
}
function schedule(){if(!raf)raf=requestAnimationFrame(layout)}
function toggle(){if(!enabled())return;position=position===null||position>.5?0:1;schedule()}
handle.addEventListener('pointerdown',e=>{
 if(!enabled()||e.button!==0)return;const {box,panel}=bounds();drag={id:e.pointerId,start:e.clientY,offset:e.clientY-panel.top,origin:position,boxTop:box.top,moved:false};
 try{handle.setPointerCapture(e.pointerId)}catch{}
 e.preventDefault();
});
handle.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(!drag.moved&&Math.abs(e.clientY-drag.start)<5)return;drag.moved=true;
 const {box,top,bottom}=bounds(),y=Math.max(top,Math.min(bottom,e.clientY-box.top-drag.offset));
 position=bottom>top?(y-top)/(bottom-top):0;schedule();e.preventDefault();
});
handle.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return;const moved=drag.moved;drag=null;lastPointer=performance.now();
 if(!moved)toggle();e.preventDefault();
});
handle.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId){position=drag.origin;drag=null;schedule()}});
handle.addEventListener('click',e=>{e.preventDefault();if(performance.now()-lastPointer>350)toggle()}); // keyboard and assistive taps
mq.addEventListener?.('change',()=>{drag=null;schedule()});window.addEventListener('resize',schedule,{passive:true});window.visualViewport?.addEventListener('resize',schedule,{passive:true});
if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(schedule);ro.observe(ui);ro.observe(main)}
new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-story-mode']});
// The story clears and rebuilds #ui for a new dialogue. Reattach the same
// control (and its listeners), never duplicate it or alter the section.
new MutationObserver(()=>{if(handle.parentElement!==ui)ui.append(handle);schedule()}).observe(ui,{childList:true});
schedule();
})();
