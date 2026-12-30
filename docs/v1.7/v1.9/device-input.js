/* Independent input adapter: no game rules, save writes or device-specific assumptions. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.GedouDeviceInput=api;api.install(root);}})(globalThis,()=>{
'use strict';
const dirs=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
const axes={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
const edit='input,textarea,select,[contenteditable=true]';
const control='button,a[href],input:not([type=hidden]),select,textarea,summary,[tabindex]:not([tabindex="-1"])';
function padState(p,prior=new Set()){
 const a=Number(p?.axes?.[0])||0,b=Number(p?.axes?.[1])||0,pressed=i=>!!(p?.buttons?.[i]?.pressed||p?.buttons?.[i]?.value>=.55),out=new Set();
 for(let i=0;i<12;i++)if(pressed(i))out.add('b'+i);
 // Hysteresis prevents repeated activation on a noisy or resting stick.
 for(const [i,d] of dirs.entries()){const [dx,dy]=axes[d],t=prior.has(d)?.30:.48;if(pressed(12+i)||![12,13,14,15].some(pressed)&&a*dx+b*dy>=t)out.add(d);}
 return out;
}
function install(win){
 const doc=win.document;if(!doc||doc.documentElement.dataset.gedouDeviceInput)return;doc.documentElement.dataset.gedouDeviceInput='true';
 const style=doc.createElement('style');style.textContent=':is(button,a[href],input,select,textarea,summary,[tabindex]):focus-visible{outline:3px solid #ffe39b!important;outline-offset:-2px!important}html[data-gedou-pad-focus] [data-gedou-pad-current]{outline:3px solid #ffe39b!important;outline-offset:-2px!important}.gedou-device-help{font-size:11px;color:#f3ddb5;line-height:1.36;margin:2px 0;max-width:100%}main:has(#host>iframe)>.gedou-device-help{display:none!important}@media(pointer:coarse),(max-width:899px),(max-height:599px){.gedou-device-help{display:none!important}}';
 (doc.head||doc.documentElement).append(style);
 const qs=s=>doc.querySelector(s),vis=e=>!!(e&&!e.disabled&&!e.hidden&&!e.closest('[hidden],[inert],[aria-hidden=true]')&&e.getAttribute('aria-disabled')!=='true'&&e.getClientRects().length&&win.getComputedStyle(e).visibility!=='hidden');
 const shown=s=>{const v=qs(s);return vis(v)?v:null;};
 const modal=()=>shown('dialog[open]')||shown('#mage-stance-tap-layer')||shown('#field-dialogue')||shown('#game-menu')||shown('#field-menu')||shown('#roza-gallery')||shown('#algenon-offer-ending');
 const active=()=>doc.activeElement;
 const battle=()=>!!shown('#battle-main');
 const boardSession=()=>!!qs('#battle-main[data-keyboard-board],.battle-gesture-wheel');
 const field=()=>!!(shown('#joystick')||/yard\.html/.test(win.location.pathname));
 const cutin=()=>shown('#battle-cutin')||shown('#cyborg-intro')||shown('#jessica-lesson-overlay');
 const scope=()=>modal()||cutin()||doc;
 const elements=(s=scope())=>[...s.querySelectorAll(control)].filter(e=>vis(e)&&e.tabIndex>=0);
 const useful=e=>e&&e!==doc.body&&e!==doc.documentElement&&vis(e);
 function setFocus(e,byPad=false){if(!e)return false;if(byPad){doc.documentElement.dataset.gedouPadFocus='true';qs('[data-gedou-pad-current]')?.removeAttribute('data-gedou-pad-current');e.dataset.gedouPadCurrent='true';}
 e.focus({preventScroll:true});e.scrollIntoView?.({block:'nearest',inline:'nearest'});return true;}
 function step(d,byPad=false){
  const list=elements(),from=active();if(!list.length)return false;
  if(!list.includes(from))return setFocus(list[0],byPad);
  const r=from.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,[dx,dy]=axes[d];
  const rank=list.filter(e=>e!==from).map(e=>{const q=e.getBoundingClientRect(),x=q.left+q.width/2-cx,y=q.top+q.height/2-cy;return {e,along:x*dx+y*dy,cross:Math.abs(x*dy-y*dx)};}).filter(v=>v.along>2).sort((a,b)=>(a.along+a.cross*2)-(b.along+b.cross*2));
  return setFocus(rank[0]?.e||list[(list.indexOf(from)+(d==='ArrowUp'||d==='ArrowLeft'?-1:1)+list.length)%list.length],byPad);
 }
 function click(e){if(!vis(e))return false;if(e.matches('a[href]')&&!e.hasAttribute('download')&&(!e.target||e.target==='_self')&&typeof e.onclick!=='function'){try{const u=new URL(e.href,win.location.href);if(u.origin===win.location.origin){win.location.assign(u.href);return true;}}catch{}}e.click();return true;}
 function actFocused(byPad=false){
 const e=active();
 if(useful(e)&&elements().includes(e)){if(e.matches('select')){const count=e.options.length;if(count){e.selectedIndex=(e.selectedIndex+1)%count;e.dispatchEvent(new Event('change',{bubbles:true}));return true;}}return click(e);}
 return click(shown('#dialogue-advance')||shown('#nav button.gold')||elements()[0]);
 }
 function closeEscape(){
 const m=modal();if(m){const b=m.querySelector('#dialogue-close,#menu-close,#field-menu-close,[aria-label*="閉じる"]')||[...m.querySelectorAll('button')].find(e=>/^(戻る|閉じる|× 閉じる|✕ 閉じる)$/.test(e.textContent.trim()));if(click(b))return true;if(m.matches('dialog[open]'))return false;}
 const nav=shown('#nav');if(nav){const prev=[...nav.querySelectorAll('button')].find(b=>vis(b)&&/^(前の台詞|前へ|戻る|‹|←)/.test(b.textContent.trim()));if(click(prev))return true;}
 return false;
 }
 function switchFrame(){try{if(win.parent!==win&&win.parent.document!==doc){const p=win.parent.document,frame=win.frameElement,buttons=[...p.querySelectorAll('button,a[href]')].filter(e=>!e.disabled&&!e.hidden&&e.getClientRects().length);const target=buttons.find(e=>e.id==='act')||buttons.find(e=>e.id==='exit')||buttons[0];if(target){target.focus();return true;}}const frame=[...doc.querySelectorAll('iframe')].find(vis);if(frame){frame.contentWindow.focus();frame.contentDocument?.body?.focus();return true;}}catch{}return false;}
 doc.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
  if(e.isTrusted){delete doc.documentElement.dataset.gedouPadFocus;cancelPad(true);}
  if(e.key==='F6'&&!e.repeat&&switchFrame()){e.preventDefault();e.stopImmediatePropagation();return;}
  if(e.target?.closest?.(edit))return;
  if(!e.repeat&&(e.key==='Enter'||e.key===' ')&&e.target?.closest?.('a[href]')&&!e.defaultPrevented){const a=e.target.closest('a[href]');if(vis(a)){e.preventDefault();e.stopImmediatePropagation();click(a);return;}}
  if(e.target?.closest?.('#burn-scroll')&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))return;
  const m=modal();
  if(e.key==='Tab'&&m&&!m.matches('dialog[open]')){const list=elements(m);if(list.length){const i=list.indexOf(active()),step=e.shiftKey?-1:1;if(i<0||i===list.length-1&&step===1||i===0&&step===-1){setFocus(list[step===1?0:list.length-1]);e.preventDefault();e.stopImmediatePropagation();}return;}}
  if(e.key==='Escape'&&!e.defaultPrevented&&!boardSession()&&closeEscape()){e.preventDefault();e.stopImmediatePropagation();return;}
  if(dirs.includes(e.key)&&(m||!battle()&&!field())&&step(e.key)){e.preventDefault();e.stopImmediatePropagation();return;}
  if((e.key==='Enter'||e.key===' ')&&m&&!elements(m).includes(active())&&actFocused()){e.preventDefault();e.stopImmediatePropagation();}
 },true);
 function key(code,down){const k=code.startsWith('Key')?code.slice(3).toLowerCase():code==='Space'?' ':code;const ev=new win.KeyboardEvent(down?'keydown':'keyup',{key:k,code,bubbles:true,cancelable:true});(doc.body||doc.documentElement).dispatchEvent(ev);}
 const pulse=code=>{key(code,true);key(code,false);};
 const fc={b0:'KeyZ',b1:'KeyX',b2:'KeyA',b3:'KeyS',b4:'KeyQ',b5:'KeyW',b9:'KeyM'};
 const bc={b0:'KeyB',b1:'KeyA',b2:'KeyY',b3:'KeyX',b4:'KeyT',b5:'KeyM',b8:'Enter',b9:'KeyP'};
 let held=new Map(),prior=new Set(),padId=null,squelch=false,modeLast='',lastRepeat=0;
 function mode(){return shown('#roza-gallery')?'gallery':modal()||cutin()?'menu':battle()?'battle':field()?'field':'menu';}
 function cancelPad(cancel=false){if(!held.size&&!prior.size)return;if(cancel){if(modeLast==='battle'||modeLast==='field'||modeLast==='gallery')win.dispatchEvent(new Event('gedou-input-cancel'));}for(const c of held.values())key(c,false);held.clear();prior.clear();squelch=true;}
 function menuButton(a){
 if(dirs.includes(a)){const el=active();if(el?.matches?.('select')&&useful(el)){const delta=a==='ArrowUp'||a==='ArrowLeft'?-1:1,next=Math.max(0,Math.min(el.options.length-1,el.selectedIndex+delta));if(next!==el.selectedIndex){el.selectedIndex=next;el.dispatchEvent(new Event('change',{bubbles:true}));}return;}step(a,true);return;}
 if(a==='b1'||a==='b8'||a==='b9')actFocused(true);else if(a==='b0'){if(!closeEscape()&&shown('dialog[open]'))pulse('Escape');}
 }
 function handle(a,m){
 if(m==='menu'){menuButton(a);return;}
 if(m==='gallery'){if(a==='b0'){pulse('Escape');return;}if(a==='b4'||a==='b5'){const list=elements(shown('#roza-gallery')),i=list.indexOf(active());if(list.length)setFocus(list[(i+(a==='b5'?1:-1)+list.length)%list.length],true);return;}const c=dirs.includes(a)?a:a==='b1'?'Space':null;if(c){held.set(a,c);key(c,true);}return;}
 if(m==='battle'){
  if(a==='b9'){click(shown('#start'));return;}
  if(a==='b1'&&!boardSession()&&active()?.hasAttribute('data-gedou-pad-current')){const e=active();e.removeAttribute('data-gedou-pad-current');delete doc.documentElement.dataset.gedouPadFocus;click(e);return;}
  if(a==='b8'){if(boardSession())pulse('Enter');else click(shown('#undo-reservation'));return;}
  if(a==='b6'||a==='b7'){pulse('Escape');return;}
  if(boardSession()&&qs('#battle-main[data-keyboard-board]')&&a==='b1'){pulse('Enter');return;}
  if(boardSession()&&qs('#battle-main[data-keyboard-board]')&&a==='b0'){pulse('Escape');return;}
  if(dirs.includes(a)&&!boardSession()){step(a,true);return;}
 }
 if(m==='field'&&/yard\.html/.test(win.location.pathname)){if(a==='b1'){click(shown('#cinema-next')||shown('#act'));return;}if(!dirs.includes(a))return;}
 const c=dirs.includes(a)?a:(m==='battle'?bc:fc)[a];if(!c)return;held.set(a,c);key(c,true);
 }
 function poll(now=0){
  let pads=[];try{pads=win.navigator?.getGamepads?.()||[]}catch{}const p=[...pads].find(p=>p?.connected&&p.mapping==='standard');
  let focus=doc.hasFocus()&&!doc.hidden&&active()?.tagName!=='IFRAME';if(!p||!focus){cancelPad(true);padId=null;}
  else{
   const next=padState(p,prior),m=mode();if(padId!==p.index||modeLast&&modeLast!==m){cancelPad(true);squelch=true;padId=p.index;}
   modeLast=m;
   if(squelch){if(!next.size)squelch=false;prior=next;}
   else{
    for(const a of prior)if(!next.has(a)){if(held.has(a)){key(held.get(a),false);held.delete(a);}}
    for(const a of next)if(!prior.has(a))handle(a,m);
    if(m==='menu'&&now-lastRepeat>250){for(const a of next)if(dirs.includes(a)&&prior.has(a)){menuButton(a);break;}lastRepeat=now;}
    else if([...next].some(a=>!prior.has(a)))lastRepeat=now;
    prior=next;
   }
  }
  win.requestAnimationFrame(poll);
 }
 win.addEventListener('blur',()=>cancelPad(true));win.addEventListener('pagehide',()=>cancelPad(true));win.addEventListener('gamepaddisconnected',()=>cancelPad(true));win.addEventListener('gedou-viewport-reset',()=>cancelPad(true));
 doc.addEventListener('pointerdown',()=>{delete doc.documentElement.dataset.gedouPadFocus;cancelPad(true);},true);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)cancelPad(true);});
 if(win.navigator?.getGamepads)win.requestAnimationFrame(poll);
 const h=doc.createElement('p');h.className='gedou-device-help';h.textContent='PC：Tab / 矢印で選択、Enter / Spaceで決定、Escで戻る、F6でゲーム画面と操作欄を切替。ゲームパッド：十字／左スティック、右のボタンで決定、下のボタンで戻る。';
 // No new controls and no layout impact on the battle board or mobile.
 if(!battle()&&!field()&&!/encounter|field-(story|sound)-fit|yard\.html/.test(win.location.pathname)){const main=qs('main');if(main){const header=main.querySelector('header');if(header)header.insertAdjacentElement('afterend',h);else main.prepend(h);}}
}
return {install,padState};
});