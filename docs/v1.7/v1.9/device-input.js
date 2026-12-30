/* Independent input adapter: no game rules, save writes or device-specific assumptions. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.GedouDeviceInput=api;api.install(root);}})(globalThis,()=>{
'use strict';
const dirs=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
const axes={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
const edit='input,textarea,select,[contenteditable=true]';
const control='button,a[href],input:not([type=hidden]),select,textarea,summary,[role=button][tabindex],[role=radio][tabindex],[role=checkbox][tabindex],#grid-viewport,.timeline,#burn-scroll';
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
 const fieldDialogue=()=>shown('#field-dialogue');
 const fieldOptions=n=>[...n.querySelectorAll('.dialogue-controls button,.dialogue-controls [role=button]')].filter(e=>vis(e)&&e.tabIndex>=0);
 const fieldDefault=n=>fieldOptions(n).find(e=>e.id==='dialogue-advance')||fieldOptions(n)[0];
 // Dialogue text stays available to assistive technology and mouse/touch scrolling,
 // but it is not a selectable menu item or keyboard focus stop.
 const normaliseFieldDialogue=()=>{const p=qs('#dialogue-text');if(p&&p.tabIndex!==-1)p.tabIndex=-1;};
 normaliseFieldDialogue();
 const fieldTextStyle=doc.createElement('style');fieldTextStyle.textContent='#field-dialogue h2,#field-dialogue p,#field-dialogue .dialogue-copy{user-select:none!important;-webkit-user-select:none!important}';
 (doc.head||doc.documentElement).append(fieldTextStyle);
 const restricted=e=>!!e.closest('[data-full-fit],#fullscreen,#battle-fullscreen,#opening-fullscreen,[data-gedou-fullscreen],#home,#exit,#travel,#travel-field')||/^(表題へ|正式トップへ|試遊一覧|変更前の試遊版|前の絵柄で遊ぶ|一枚絵版を見る|導入を飛ばして)/.test(e.textContent.trim());
 const activePlay=()=>battle()||field()||!!shown('#line')||!!shown('#host iframe');
 const navigationElements=()=>elements().filter(e=>!activePlay()||!restricted(e));
 const useful=e=>e&&e!==doc.body&&e!==doc.documentElement&&vis(e);
 function setFocus(e,byPad=false){if(!e)return false;if(byPad){doc.documentElement.dataset.gedouPadFocus='true';qs('[data-gedou-pad-current]')?.removeAttribute('data-gedou-pad-current');e.dataset.gedouPadCurrent='true';}
 e.focus({preventScroll:true});e.scrollIntoView?.({block:'nearest',inline:'nearest'});return true;}
 function step(d,byPad=false){
  const list=navigationElements(),from=active();if(!list.length)return false;
  if(!list.includes(from))return setFocus(list[0],byPad);
  const r=from.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,[dx,dy]=axes[d];
  const rank=list.filter(e=>e!==from).map(e=>{const q=e.getBoundingClientRect(),x=q.left+q.width/2-cx,y=q.top+q.height/2-cy;return {e,along:x*dx+y*dy,cross:Math.abs(x*dy-y*dx)};}).filter(v=>v.along>2).sort((a,b)=>(a.along+a.cross*2)-(b.along+b.cross*2));
  return setFocus(rank[0]?.e||list[(list.indexOf(from)+(d==='ArrowUp'||d==='ArrowLeft'?-1:1)+list.length)%list.length],byPad);
 }
 const dialogueNav=()=>shown('#line')&&!modal()&&!cutin()&&!field()&&!battle()?shown('#nav'):null;
 const navChoices=n=>[...n.querySelectorAll('button,a[href]')].filter(e=>vis(e)&&e.tabIndex>=0);
 const autoNav=n=>{const list=navChoices(n);if(!list.length)return null;const gold=list.find(e=>e.classList.contains('gold')&&/^(次へ|戦闘|フィールドへ|オープニングへ|戦いへ|次章へ|覚醒へ|表題へ)/.test(e.textContent.trim()));return gold||list[0];};
 function navFocus(e){if(!e)return false;e.focus({preventScroll:true});return true;}
 function navStep(n,d){const list=navChoices(n);if(!list.length)return false;const i=list.indexOf(active());const delta=d==='ArrowLeft'||d==='ArrowUp'?-1:1;return navFocus(i<0?autoNav(n):list[(i+delta+list.length)%list.length]);}
 let lastNav=null,navPending=false;
 const navSync=()=>{navPending=false;normaliseFieldDialogue();const fd=fieldDialogue();const n=fd||dialogueNav();if(!n){lastNav=null;return;}const b=fd?fieldDefault(fd):autoNav(n);if(!b)return;const current=active();const desktop=win.matchMedia?.('(pointer:fine)').matches;
 if(desktop&&!current?.closest?.(edit)&&(n!==lastNav||!useful(current)||n.contains(current))&&(!(fd?fieldOptions(fd).includes(current):n.contains(current))||!vis(current)))navFocus(b);
 lastNav=n;};
 const queueNav=()=>{if(navPending)return;navPending=true;win.requestAnimationFrame(navSync);};
 const navObserver=new win.MutationObserver(records=>{if(records.some(m=>m.type==='attributes'?m.target===lastNav||m.target.closest?.('#nav,#line,#field-dialogue'):m.target.closest?.('#nav,#ui,#field-dialogue')||[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches?.('#nav,#line,#field-dialogue')||n.querySelector?.('#nav,#line,#field-dialogue')))))queueNav();});
 if(doc.body)navObserver.observe(doc.body,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','hidden','inert']});
 queueNav();
 function titleExit(e){return e?.matches?.('#home,#exit')||e?.matches?.('a[href]')&&(/^(正式トップへ|表題へ|タイトルへ)/.test(e.textContent.trim())||activePlay()&&/(?:two-part-index|rain-finale-index)\.html(?:[?#]|$)/.test(e.getAttribute('href')||''));}
 function findTitleExit(d=doc){return [...d.querySelectorAll('#home,#exit,a[href]')].find(e=>titleExit(e)&&!e.hidden&&!e.disabled&&e.getClientRects().length);}
 function returnTitle(){let target=findTitleExit();if(!target)try{if(win.parent!==win)target=findTitleExit(win.parent.document);}catch{}if(target){target.click();return true;}if(activePlay()){if(win.confirm('表題へ戻りますか？\n保存されていない進行が失われることがあります。'))win.location.assign(new URL('two-part-index.html',win.location.href).href);return true;}return false;}
 doc.addEventListener('click',e=>{const b=e.target?.closest?.('button,a[href]');if(titleExit(b)&&!win.confirm('表題へ戻りますか？\n保存されていない進行が失われることがあります。')){e.preventDefault();e.stopImmediatePropagation();}},true);
 function click(e){if(!vis(e))return false;if(titleExit(e)){e.click();return true;}if(e.matches('a[href]')&&!e.hasAttribute('download')&&(!e.target||e.target==='_self')&&typeof e.onclick!=='function'){try{const u=new URL(e.href,win.location.href);if(u.origin===win.location.origin){win.location.assign(u.href);return true;}}catch{}}e.click();return true;}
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
 const bc={b0:'KeyZ',b1:'KeyX',b2:'KeyA',b3:'KeyS',b4:'KeyT',b5:'KeyM',b8:'Enter',b9:'KeyP'};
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
 win.addEventListener('keydown',e=>{
  if(!e.isTrusted||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.(edit))return;
  const n=dialogueNav(),m=modal(),cut=cutin(),c=e.code,current=active(),game=field()||battle(),gallery=shown('#roza-gallery');
  if(e.key==='F10'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)returnTitle();return;}
  if(gallery){if(c==='KeyX'||c==='KeyZ'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){if(c==='KeyX')key('Space',true);else pulse('Escape');}}return;}
  const fd=fieldDialogue();
  if(fd&&(dirs.includes(e.key)||e.key==='Tab')){
    e.preventDefault();e.stopImmediatePropagation();const list=fieldOptions(fd),i=list.indexOf(current),delta=e.key==='ArrowLeft'||e.key==='ArrowUp'||e.key==='Tab'&&e.shiftKey?-1:1;
    if(list.length)navFocus(i<0?fieldDefault(fd):list[(i+delta+list.length)%list.length]);return;
  }
  if(fd&&(c==='KeyX'||c==='KeyZ'||((c==='Enter'||c==='Space')&&!e.repeat))){
    e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;const list=fieldOptions(fd);
    if(c==='KeyZ'){const close=list.find(b=>b.id==='dialogue-close');if(close)click(close);}
    else click(list.includes(current)?current:fieldDefault(fd));return;
  }
  if(n&&dirs.includes(e.key)){if(navStep(n,e.key)){e.preventDefault();e.stopImmediatePropagation();return;}}
  if(n&&(c==='KeyX'||((c==='Enter'||c==='Space')&&(!useful(current)||n.contains(current)||current===doc.body)))){
    e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){const list=navChoices(n);click(list.includes(current)?current:autoNav(n));}return;
  }
  if((c==='KeyX'||c==='KeyZ')&&(m||cut||!game)){
    e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
    delete doc.documentElement.dataset.gedouPadFocus;cancelPad(true);
    if(c==='KeyX'){if(cut&&!m){const b=[...cut.querySelectorAll('button')].find(vis);if(b)click(b);}else if(!activePlay()||!restricted(current))actFocused();else if(n)click(autoNav(n));}
    else if(!closeEscape()&&m?.matches('dialog[open]'))pulse('Escape');
  }
 },true);
 win.addEventListener('keyup',e=>{if(e.isTrusted&&e.code==='KeyX'&&shown('#roza-gallery')){e.preventDefault();e.stopImmediatePropagation();key('Space',false);}},true);
 win.addEventListener('blur',()=>cancelPad(true));win.addEventListener('pagehide',()=>cancelPad(true));win.addEventListener('gamepaddisconnected',()=>cancelPad(true));win.addEventListener('gedou-viewport-reset',()=>cancelPad(true));
 doc.addEventListener('pointerdown',()=>{delete doc.documentElement.dataset.gedouPadFocus;cancelPad(true);},true);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)cancelPad(true);});
 if(win.navigator?.getGamepads)win.requestAnimationFrame(poll);
 const h=doc.createElement('p');h.className='gedou-device-help';h.textContent='PC：矢印 / Tabで選択、Xで決定（画面A）、Zで戻る（画面B）、A/Sで画面Y/X、F4全画面、F10表題へ、F6画面と操作欄切替。ゲームパッド：十字／左スティック、右のボタンで決定、下のボタンで戻る。';
 // No new controls and no layout impact on the battle board or mobile.
 if(!battle()&&!field()&&!/encounter|field-(story|sound)-fit|yard\.html/.test(win.location.pathname)){const main=qs('main');if(main){const header=main.querySelector('header');if(header)header.insertAdjacentElement('afterend',h);else main.prepend(h);}}
}
return {install,padState};
});