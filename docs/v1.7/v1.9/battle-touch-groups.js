/* Gesture groups are a view of the existing command buttons; no combat rule is duplicated. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouBattleTouchGroups=api;})(globalThis,()=>{
'use strict';
const DEFINITIONS=Object.freeze([
 {key:'attack',label:'攻撃',down:'quick',right:'heavy',up:'fire'},
 {key:'defense',label:'守備',down:'guard',right:'dodge',up:'emergency',left:'barrier'},
 {key:'motion',label:'機動',down:'jump',right:'jumpSlash'},
 {key:'magnet',label:'磁力',down:'magnet',right:'repel'}
]);
const DIRECTIONS=['down','right','up','left'];
const GLYPH={down:'↓',right:'→',up:'↑',left:'←'};
const WORD={down:'下フリック',right:'右フリック',up:'上フリック',left:'左フリック'};
const KEY_LABEL={up:'X',right:'A',down:'B',left:'Y'};
const KEY_DIRECTION={KeyX:'up',KeyA:'right',KeyB:'down',KeyY:'left'};
const VECTOR={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]};
// Lay out each card with a real finger-sized exclusion zone at the actual
// touch point. Near a screen edge, slide the constrained card sideways rather
// than covering the finger or drawing the label outside the visible screen.
function spreadLayout(bounds,x,y,directions){
 const left=bounds.left,top=bounds.top,W=bounds.right-left,H=bounds.bottom-top;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const w=Math.min(88,Math.max(64,W*.24)),h=Math.min(56,Math.max(42,H*.20)),pad=5;
 const px=clamp(x,left+4,bounds.right-4),py=clamp(y,top+4,bounds.bottom-4);
 const room={up:py-top,right:bounds.right-px,down:bounds.bottom-py,left:px-left};
 const placed={},rects=[];
 const gap=(a,b)=>Math.hypot(Math.max(a.x-b.x-b.w,b.x-a.x-a.w,0),Math.max(a.y-b.y-b.h,b.y-a.y-a.h,0));
 const distance=r=>Math.hypot(Math.max(r.x-px,px-r.x-r.w,0),Math.max(r.y-py,py-r.y-r.h,0));
 for(const dir of [...directions].sort((a,b)=>room[a]-room[b])){
  const [dx,dy]=VECTOR[dir],radius=dx?122:108;let best=null,score=Infinity;
  for(const length of [radius,radius+28,radius+58,radius+90,0,-70,-130])for(const slide of [0,-55,55,-95,95,-140,140,-185,185,-240,240,-300,300]){
   const cx=clamp(px+dx*length-dy*slide,left+pad+w/2,bounds.right-pad-w/2),cy=clamp(py+dy*length+dx*slide,top+pad+h/2,bounds.bottom-pad-h/2);
   const r={x:cx-w/2,y:cy-h/2,w,h};
   const violation=Math.max(0,44-distance(r));
   const crowd=rects.reduce((sum,o)=>sum+Math.max(0,7-gap(r,o))**2+Math.max(0,Math.min(r.x+r.w,o.x+o.w)-Math.max(r.x,o.x))*Math.max(0,Math.min(r.y+r.h,o.y+o.h)-Math.max(r.y,o.y)),0);
   const wrong=Math.max(0,-(cx-px)*dx-(cy-py)*dy);
   const rank=violation**2*150+crowd*1800+wrong**2*12+(cx-px-dx*radius)**2+(cy-py-dy*radius)**2;
   if(rank<score){score=rank;best=r;}
  }
  if(best){placed[dir]=best;rects.push(best);}
 }
 return {cards:placed,center:{x:px,y:py},bounds:{left,top,W,H}};
}
const KEY='gedou.battle-touch-groups.v3';
const CATEGORY_ROUTE={left:'attack',right:'defense',up:'motion',down:'magnet'};
const installed=new WeakMap();
function classify(dx,dy){
 const x=Math.abs(dx),y=Math.abs(dy),d=Math.max(x,y);
 if(d<28)return null;
 if(dx>=28&&x>=y*1.25)return 'right';
 if(dy<=-28&&y>=x*1.25)return 'up';
 if(dx<=-28&&x>=y*1.25)return 'left';
 if(dy>=28&&y>=x*1.25)return 'down';
 return null; // short and ambiguous diagonal motions never reserve a skill
}
function routesFor(def,buttons){
 const routes={};for(const k of DIRECTIONS){const b=buttons.get(def[k]);if(b&&!b.hidden)routes[k]=b;}
 return routes.down&&Object.keys(routes).length>=2?routes:null;
}
function gestureKind(def,dx,dy){const k=classify(dx,dy);return def[k]==='emergency'&&Math.abs(dy)<42?null:k;}
function available(routes,kind){const b=routes?.[kind];return b&&!b.hidden&&!b.disabled?b:null;}
const ICONS={
 two:'M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4',
 analyzer:'M3 3h18v18H3zM6 15l4-5 3 3 5-6M15 7h3v3',
 wait:'M5 4h14M5 20h14M7 4v4l5 4 5-4V4M7 20v-4l5-4 5 4v4',
 quick:'M5 19l3-3m0 0 2 2m-2-2 9-10 2-1-1 3-10 10',
 heavy:'M3 16l7-7m-2-3 7-3 5 5-3 7-4-4m-6 8 4-4',
 fire:'M12 21c-5 0-8-3-8-7 0-3 2-5 4-7 0 3 2 4 2 4 3-5 3-8 3-8 5 4 7 7 7 11 0 4-3 7-8 7z',
 guard:'M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z',
 dodge:'M3 15h12m-5-5 6 5-6 5M17 4l4 4-4 4',
 emergency:'M12 4l7 3v5c0 4-3 7-7 9-4-2-7-5-7-9V7zM12 8l-3 5h4l-2 4',
 barrier:'M2 18a10 10 0 0 1 20 0M2 18h20M12 6v3m-6 2-2-2m14 2 2-2',
 jump:'M12 20V4m-6 6 6-6 6 6',
 jumpSlash:'M3 16l7-7m-1 8 10-10m-4 0h4v4',
 magnet:'M5 3v12a7 7 0 0 0 14 0V3h-5v12a2 2 0 0 1-4 0V3zM5 8h5m4 0h5',
 repel:'M3 12h8m2 0h8M7 7l-5 5 5 5m10-10 5 5-5 5'
};
function makeIcon(doc,id){
 const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg'),path=doc.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('gesture-icon');
 path.setAttribute('d',ICONS[id]||ICONS.quick);path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','2');path.setAttribute('stroke-linejoin','round');path.setAttribute('stroke-linecap','round');svg.append(path);return svg;
}
function install({commands,buttons,header,tutorial=false,win=window,onPreview=()=>{}}){
 if(!commands||!buttons||!header||commands.dataset.gestureInstalled)return null;
 commands.dataset.gestureInstalled='true';
 const doc=commands.ownerDocument,media=win.matchMedia('(pointer:coarse), (max-width:600px)');
 let preference=null;
 try{const value=win.localStorage.getItem(KEY);if(['group','list','two'].includes(value))preference=value;else if(win.localStorage.getItem('gedou.battle-touch-groups.v2')==='list'||(!win.localStorage.getItem('gedou.battle-touch-groups.v2')&&win.localStorage.getItem('gedou.battle-touch-groups.v1')==='list'))preference='list';}catch{}
 const currentMode=()=>preference||'group';
 const activeMode=()=>currentMode()!=='list';
 const toggle=doc.createElement('button');toggle.type='button';toggle.className='battle-gesture-toggle';toggle.hidden=true;
 toggle.setAttribute('aria-label','戦闘コマンドのフリック表示切替');
 header.append(toggle);
 const groups=[];let scheduled=0;
 const main=doc.getElementById('battle-main'),viewport=doc.getElementById('grid-viewport');
 function positionFloat(){if(!main||!viewport||main.dataset.floatingCommands!=='true')return;const r=viewport.getBoundingClientRect(),m=main.getBoundingClientRect(),lesson=tutorial?doc.getElementById('jessica-lesson-dialog'):null;const lessonTop=lesson&&!lesson.hidden&&lesson.getClientRects().length?lesson.getBoundingClientRect().top-m.top-4:Infinity;if(r.height>0){const top=Math.max(48,Math.round(Math.min(r.bottom-m.top-4,m.height-64,lessonTop)))+'px';if(commands.style.getPropertyValue('--floating-bottom')!==top)commands.style.setProperty('--floating-bottom',top);}}
 function floatCommands(enabled){if(!main)return;const compact=doc.body.classList.contains('battle-compact');const snug=main.classList.contains('battle-snug'),sheet=doc.getElementById('battle-skill-sheet');const use=compact&&enabled;
 if(use){main.dataset.floatingCommands='true';if(commands.parentNode!==main){if(sheet?.open)sheet.close();main.append(commands);}positionFloat();}
 else{delete main.dataset.floatingCommands;if(snug&&sheet&&commands.parentNode!==sheet)sheet.append(commands);commands.style.removeProperty('--floating-bottom');}
 }
 let floatFrame=0;
 function scheduleFloat(){if(!floatFrame)floatFrame=win.requestAnimationFrame(()=>{floatFrame=0;positionFloat();});}
 if(main&&win.ResizeObserver){const ro=new win.ResizeObserver(scheduleFloat);ro.observe(main);if(viewport)ro.observe(viewport);const lesson=tutorial?doc.getElementById('jessica-lesson-dialog'):null;if(lesson)ro.observe(lesson);}
 win.addEventListener('resize',scheduleFloat);
 // Add inert icons without replacing the original captions, costs, or handlers.
 for(const [id,b] of buttons){if(!ICONS[id]||b.dataset.roundIcon)continue;b.dataset.roundIcon=id;const icon=makeIcon(doc,id);icon.classList.add('battle-round-icon');b.append(icon);}
 function requestSync(){if(!scheduled)scheduled=win.requestAnimationFrame(()=>{scheduled=0;sync();});}
 function previewChoice(def,kind,actor){const b=actor===commands.getAttribute('aria-label')&&kind?available(routesFor(def,buttons),kind):null;onPreview(b?def[kind]:null);}
 function clearPreview(){onPreview(null);}
 function activate(group,kind,actor){
  if(!kind||currentMode()!=='group'||group.card.hidden||!group.card.isConnected||commands.getAttribute('aria-label')!==actor)return false;
  const live=routesFor(group.def,buttons),b=available(live,kind);
  if(!b||!group.card.getClientRects().length)return false;
  b.click();return true;
 }
 for(const def of DEFINITIONS){
  if(!buttons.has(def.down)||!DIRECTIONS.slice(1).some(k=>buttons.has(def[k])))continue;
  const card=doc.createElement('button');card.type='button';card.className='battle-gesture-group';card.hidden=true;
  card.dataset.gestureGroup=def.key;card.dataset.faceKey=KEY_LABEL[Object.keys(CATEGORY_ROUTE).find(k=>CATEGORY_ROUTE[k]===def.key)]||'';
  const cap=doc.createElement('span');cap.className='gesture-group-heading';cap.textContent=def.label;
  const body=doc.createElement('span');body.className='gesture-group-options';card.append(cap,body);const icon=makeIcon(doc,def.down);icon.classList.add('battle-round-icon');card.append(icon);
  const group={def,card,body,routes:null,key:'',gesture:null,ignoreClickUntil:0};
  groups.push(group);
  const anchor=buttons.get(def.down);commands.insertBefore(card,anchor);
  card.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||card.disabled||card.hidden)return;
   closeKeyboard();clearPreview();group.gesture={id:e.pointerId,x:e.clientX,y:e.clientY,actor:commands.getAttribute('aria-label')};
   try{card.setPointerCapture(e.pointerId)}catch{}
   e.preventDefault();card.dataset.gesturePressed='true';showWheel(group,e.clientX,e.clientY);
  });
  card.addEventListener('pointermove',e=>{
   const g=group.gesture;if(!g||g.id!==e.pointerId)return;
   const kind=gestureKind(group.def,e.clientX-g.x,e.clientY-g.y);
   if(kind){card.dataset.gesturePreview=kind;if(group.wheel)group.wheel.dataset.gesturePreview=kind;}else{delete card.dataset.gesturePreview;if(group.wheel)delete group.wheel.dataset.gesturePreview;}previewChoice(group.def,kind,g.actor);
  });
  function cancel(){
   if(group.gesture){group.ignoreClickUntil=Date.now()+600;clearPreview();}
   group.gesture=null;group.wheel?.remove();group.wheel=null;delete card.dataset.gesturePressed;delete card.dataset.gesturePreview;
  }
  card.addEventListener('pointerup',e=>{
   const g=group.gesture;if(!g||g.id!==e.pointerId)return;
   const kind=gestureKind(group.def,e.clientX-g.x,e.clientY-g.y);cancel();e.preventDefault();
   activate(group,kind,g.actor);
  });
  card.addEventListener('pointercancel',cancel);
  card.addEventListener('lostpointercapture',cancel);
  card.addEventListener('click',e=>{
   e.preventDefault();
   if(Date.now()<group.ignoreClickUntil)return;
   // Enter/Space on a focused category opens the same wheel. ABXY then chooses a direction.
   if(e.detail===0)openKeyboardGroup(group);
  });
  win.addEventListener('gedou-viewport-reset',cancel);
 }

 // Optional two-stage gesture: the first displacement picks a category,
 // the second is measured from that pivot. Releasing before stage two cancels.
 const two=doc.createElement('button');two.type='button';two.className='battle-gesture-group battle-two-stage';two.hidden=true;
 two.dataset.gestureGroup='two';two.setAttribute('aria-label','技：二段フリック');two.title='一段目：系統、二段目：技。指を離さず操作。';
 const twoIcon=makeIcon(doc,'two');twoIcon.classList.add('battle-round-icon');two.append(twoIcon);
 const twoLabel=doc.createElement('span');twoLabel.className='gesture-group-heading';twoLabel.textContent='技';two.append(twoLabel);
 commands.insertBefore(two,commands.firstChild);
 let session=null,ignoreTwoUntil=0;
 function categories(){const list={};for(const k of DIRECTIONS){const g=groups.find(g=>g.def.key===CATEGORY_ROUTE[k]);if(g&&routesFor(g.def,buttons))list[k]=g;}return list;}
 function closeTwo(){if(session){ignoreTwoUntil=Date.now()+600;session.wheel?.remove();session=null;clearPreview();}delete two.dataset.gesturePressed;}
 function wheelBounds(){const dialog=commands.closest('dialog[open]');const b=dialog?.getBoundingClientRect();let bounds=b||{left:0,top:0,right:win.innerWidth,bottom:win.innerHeight,width:win.innerWidth,height:win.innerHeight};if(!dialog){const belt=doc.querySelector('.battle-compact-belt:not([hidden])');const r=belt?.getBoundingClientRect();if(r&&r.width>0&&r.height>0&&r.top-bounds.top>=150&&r.top<bounds.bottom){const bottom=r.top-4;bounds={left:bounds.left,top:bounds.top,right:bounds.right,bottom,width:bounds.width,height:bottom-bounds.top};}}return {dialog,bounds};}
 function placeWheel(wheel,x,y,dirs,bounds){const layout=spreadLayout(bounds,x,y,dirs);const {left,top,W,H}=layout.bounds;wheel.dataset.spread='true';Object.assign(wheel.style,{left:left+'px',top:top+'px',width:W+'px',height:H+'px'});for(const option of wheel.querySelectorAll('.gesture-wheel-option')){const c=layout.cards[option.dataset.direction];if(c)Object.assign(option.style,{left:(c.x-left)+'px',top:(c.y-top)+'px',width:c.w+'px',height:c.h+'px'});}const center=wheel.querySelector('.gesture-wheel-center');if(center)Object.assign(center.style,{left:(layout.center.x-left)+'px',top:(layout.center.y-top)+'px'});}
 function categoryWheel(x,y){
  const wheel=doc.createElement('div');wheel.className='battle-gesture-wheel';wheel.setAttribute('aria-hidden','true');
  const {dialog,bounds}=wheelBounds();
  const center=doc.createElement('div');center.className='gesture-wheel-center';center.textContent='① 系統を選ぶ\n指は離さない';wheel.append(center);
  for(const [k,g] of Object.entries(categories())){const cell=doc.createElement('div');cell.className='gesture-wheel-option';cell.dataset.direction=k;cell.dataset.unavailable=String(!Object.values(routesFor(g.def,buttons)).some(b=>!b.disabled));
   const row=doc.createElement('span');row.className='gesture-wheel-icon';const arrow=doc.createElement('b');arrow.textContent=GLYPH[k]+' '+KEY_LABEL[k];row.append(arrow,makeIcon(doc,g.def.down));const label=doc.createElement('span');label.className='gesture-wheel-name';label.textContent=g.def.label;cell.append(row,label);wheel.append(cell);}
  (dialog||doc.body).append(wheel);placeWheel(wheel,x,y,Object.keys(categories()),bounds);return wheel;
 }
 two.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||two.disabled||two.hidden||currentMode()!=='two')return;
  closeKeyboard();closeTwo();clearPreview();session={id:e.pointerId,x:e.clientX,y:e.clientY,actor:commands.getAttribute('aria-label'),group:null,wheel:categoryWheel(e.clientX,e.clientY)};
  try{two.setPointerCapture(e.pointerId)}catch{}e.preventDefault();two.dataset.gesturePressed='true';
 });
 two.addEventListener('pointermove',e=>{
  const s=session;if(!s||s.id!==e.pointerId)return;
  if(!s.group){
   const k=classify(e.clientX-s.x,e.clientY-s.y),g=categories()[k];
   if(!g||!Object.values(routesFor(g.def,buttons)).some(b=>!b.disabled))return;
   s.wheel.remove();s.group={def:g.def,wheel:null};s.x=e.clientX;s.y=e.clientY;
   showWheel(s.group,s.x,s.y);s.wheel=s.group.wheel;
   const center=s.wheel?.querySelector('.gesture-wheel-center');if(center)center.textContent='② '+g.def.label+'の技\nフリックして離す';
   return; // selection and execution can never occur on the same move
  }
  const k=gestureKind(s.group.def,e.clientX-s.x,e.clientY-s.y);
  if(s.wheel){if(k)s.wheel.dataset.gesturePreview=k;else delete s.wheel.dataset.gesturePreview;}previewChoice(s.group.def,k,s.actor);
 });
 two.addEventListener('pointerup',e=>{
  const s=session;if(!s||s.id!==e.pointerId)return;
  const k=s.group&&gestureKind(s.group.def,e.clientX-s.x,e.clientY-s.y),b=s.group&&available(routesFor(s.group.def,buttons),k);
  const valid=b&&currentMode()==='two'&&!two.hidden&&!two.disabled&&two.isConnected&&two.getClientRects().length&&s.actor===commands.getAttribute('aria-label');
  closeTwo();e.preventDefault();if(valid)b.click();
 });
 two.addEventListener('pointercancel',closeTwo);two.addEventListener('lostpointercapture',closeTwo);win.addEventListener('gedou-viewport-reset',closeTwo);
 two.addEventListener('click',e=>{e.preventDefault();if(Date.now()<ignoreTwoUntil)return;if(e.detail===0)openKeyboardCategories();});

 // Each row reads from the color that wins this matchup to the color it defeats.
 let briefChart=null,briefTimer=0;
 function clearBriefChart(){if(briefTimer)win.clearTimeout(briefTimer);briefTimer=0;briefChart?.remove();briefChart=null;}
 function showColorChart(wheel=null){
  clearBriefChart();
  const chart=doc.createElement('div');chart.className='battle-color-guide';
  chart.setAttribute('role','img');chart.setAttribute('aria-label','三すくみ：黄は青に、青は赤に、赤は黄に有利');
  chart.innerHTML='<svg viewBox="0 0 116 100" aria-hidden="true"><g font-family="system-ui,sans-serif" font-weight="bold" text-anchor="middle" dominant-baseline="central"><text x="58" y="8" fill="#f4f7fc" font-size="10">技の相性</text><text x="31" y="21" fill="#f4f7fc" font-size="10">勝ち</text><text x="85" y="21" fill="#f4f7fc" font-size="10">負け</text><g stroke="#e9eff8" stroke-width="1"><rect x="15" y="28" width="32" height="20" rx="8" fill="#f6ce48"/><rect x="69" y="28" width="32" height="20" rx="8" fill="#267dcc"/><rect x="15" y="52" width="32" height="20" rx="8" fill="#267dcc"/><rect x="69" y="52" width="32" height="20" rx="8" fill="#c83845"/><rect x="15" y="76" width="32" height="20" rx="8" fill="#c83845"/><rect x="69" y="76" width="32" height="20" rx="8" fill="#f6ce48"/></g><g font-size="15"><text x="31" y="38" fill="#172333">黄</text><text x="85" y="38" fill="#fff">青</text><text x="31" y="62" fill="#fff">青</text><text x="85" y="62" fill="#fff">赤</text><text x="31" y="86" fill="#fff">赤</text><text x="85" y="86" fill="#172333">黄</text></g><g font-size="19" fill="#fff"><text x="58" y="38">›</text><text x="58" y="62">›</text><text x="58" y="86">›</text></g></g></svg>';
  const dialog=commands.closest('dialog[open]');
  (wheel||dialog||doc.body).append(chart);
  // Stay at the top of the visible game, not the bottom of the field.
  const bounds=dialog?.getBoundingClientRect()||{left:0,top:0,right:win.innerWidth,bottom:win.innerHeight};
  const width=win.innerHeight<400?92:112,height=Math.round(width*100/116);
  const left=Math.max(5,bounds.left+5),top=Math.max(5,bounds.top+5),right=Math.max(left,Math.min(win.innerWidth-5,bounds.right-5)-width);
  const corners=[[left,top],[right,top]];
  const obstructions=wheel?[...wheel.querySelectorAll('.gesture-wheel-option')].map(el=>el.getBoundingClientRect()):[];
  const lesson=tutorial?doc.getElementById('jessica-lesson-dialog'):null;
  const lessonBox=lesson&&!lesson.hidden?lesson.getBoundingClientRect():null;
  const overlap=(x,y,r)=>r?Math.max(0,Math.min(x+width,r.right)-Math.max(x,r.left))*Math.max(0,Math.min(y+height,r.bottom)-Math.max(y,r.top)):0;
  const occlusion=p=>obstructions.reduce((n,r)=>n+overlap(...p,r),0)+2*overlap(...p,lessonBox);
  corners.sort((a,b)=>occlusion(a)-occlusion(b));
  const [x,y]=corners[0];
  Object.assign(chart.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
  if(!wheel){briefChart=chart;briefTimer=win.setTimeout(clearBriefChart,1600);}
 }
 for(const id of ['quick','heavy','fire']){
  buttons.get(id)?.addEventListener('click',()=>showColorChart(),true);
 }
 for(const [id,b] of buttons){if(!['quick','heavy','fire'].includes(id))b.addEventListener('click',clearBriefChart,true);}
 win.addEventListener('gedou-viewport-reset',clearBriefChart);
 win.addEventListener('resize',clearBriefChart);
 function showWheel(group,x,y){
  clearBriefChart();group.wheel?.remove();const live=routesFor(group.def,buttons);if(!live)return;
  const wheel=doc.createElement('div');wheel.className='battle-gesture-wheel';wheel.setAttribute('aria-hidden','true');
  const {dialog,bounds}=wheelBounds();
  const center=doc.createElement('div');center.className='gesture-wheel-center';center.textContent=group.def.label+'\n動かさず離すと取消';wheel.append(center);
  for(const k of DIRECTIONS){const b=live[k];if(!b)continue;const line=doc.createElement('div');line.className='gesture-wheel-option '+(['yellow','blue','red'].find(c=>b.classList.contains(c))||'');line.dataset.direction=k;line.dataset.commandId=group.def[k];line.dataset.unavailable=String(b.disabled);
   const row=doc.createElement('span');row.className='gesture-wheel-icon';const arrow=doc.createElement('b');arrow.textContent=GLYPH[k]+' '+KEY_LABEL[k];row.append(arrow,makeIcon(doc,group.def[k]));
   const name=doc.createElement('span');name.className='gesture-wheel-name';name.textContent=displayName(b);
   line.append(row,name);wheel.append(line);
  }
  const parent=dialog||doc.body;parent.append(wheel);placeWheel(wheel,x,y,Object.keys(live),bounds);group.wheel=wheel;if(group.def.key==='attack')showColorChart(wheel);
 }
 // Keyboard uses the same Nintendo-style face-button directions:
 // X above, A right, B below, Y left. No input bypasses the original buttons.
 let keyboardSession=null;
 function closeKeyboard(){if(keyboardSession){keyboardSession.wheel?.remove();keyboardSession=null;}}
 function keyOrigin(card){const r=card?.getBoundingClientRect();return r&&r.width>0?{x:r.left+r.width/2,y:r.top+r.height/2}:{x:win.innerWidth/2,y:win.innerHeight*.57};}
 function openKeyboardGroup(g){
  if(!activeMode()||!g||!routesFor(g.def,buttons)||!Object.values(routesFor(g.def,buttons)).some(b=>!b.disabled))return false;
  closeKeyboard();const pos=keyOrigin(g.card),group={def:g.def,wheel:null};
  showWheel(group,pos.x,pos.y);if(!group.wheel)return false;
  const c=group.wheel.querySelector('.gesture-wheel-center');if(c)c.textContent=g.def.label+'\nABXYで選択・Escで取消';
  keyboardSession={group,wheel:group.wheel,actor:commands.getAttribute('aria-label')};return true;
 }
 function openKeyboardCategories(){
  if(!activeMode()||!Object.keys(categories()).length)return false;
  closeKeyboard();const pos=keyOrigin(two),wheel=categoryWheel(pos.x,pos.y),c=wheel.querySelector('.gesture-wheel-center');if(c)c.textContent='系統を選ぶ\nABXY';
  keyboardSession={group:null,wheel,actor:commands.getAttribute('aria-label')};return true;
 }
 doc.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;
  if(e.key==='Escape'&&keyboardSession){closeKeyboard();e.preventDefault();return;}
  const direction=KEY_DIRECTION[e.code];if(!direction||!activeMode()||session||groups.some(g=>g.gesture))return;
  // Avoid hijacking modal dialogue/stance/burn/cut-in controls.
  const dialog=doc.querySelector('dialog[open]');if(dialog&&!dialog.contains(commands))return;
  if(doc.getElementById('battle-cutin')?.hidden===false)return;
  if(keyboardSession?.actor!==undefined&&keyboardSession.actor!==commands.getAttribute('aria-label'))closeKeyboard();
  if(keyboardSession?.group){
   const b=available(routesFor(keyboardSession.group.def,buttons),direction);
   if(!b){e.preventDefault();return;}
   closeKeyboard();e.preventDefault();b.click();return;
  }
  const g=categories()[direction];
  if(g&&openKeyboardGroup(g))e.preventDefault();
 },false);
 win.addEventListener('gedou-viewport-reset',closeKeyboard);win.addEventListener('resize',closeKeyboard);
 win.addEventListener('blur',clearPreview);win.addEventListener('pagehide',clearPreview);doc.addEventListener('visibilitychange',()=>{if(doc.hidden)clearPreview();});
 function displayName(b){return b.querySelector('.command-name')?.textContent?.trim()||b.firstElementChild?.textContent?.trim()||b.textContent.trim();}
 function shortName(name,id){const replacements={'通常攻撃':'攻撃','ジャンプ斬り':'跳斬','ジャンプ':'跳躍','力溜め':'溜め','バリア開放':'開放','バリア装置':'開放','緊急回避':'緊急','高域バリア':'高域','磁力引き寄せ':'引寄','磁力排斥':'排斥','コアショット':'コア','コアショット改':'コア','リップルレーザー':'波レーザー'};return replacements[name]||([...name].length>4?[...name].slice(0,3).join('')+'…':name);}

 function sync(){
  const mode=currentMode(),enabled=activeMode();let count=0,possible=0;
  for(const g of groups){
   const live=routesFor(g.def,buttons);if(live)possible++;
   const use=!!live&&enabled;
   g.routes=use?live:null;
   for(const k of DIRECTIONS){const b=buttons.get(g.def[k]);if(b){if(use&&live[k]===b)b.dataset.gestureMember='true';else delete b.dataset.gestureMember;}}
   g.card.hidden=!use||mode==='two';
   if(!use){g.key='';g.wheel?.remove();g.wheel=null;if(g.gesture)clearPreview();g.gesture=null;continue;}count++;
   const state=DIRECTIONS.filter(k=>live[k]).map(k=>{
    const b=live[k];return {k,id:g.def[k],name:displayName(b),color:['yellow','blue','red'].find(c=>b.classList.contains(c))||'',disabled:b.disabled,detail:b.getAttribute('aria-label')||'',cost:b.querySelector('.command-cost-compact')?.textContent||''};
   });
   const key=JSON.stringify(state);
   g.card.disabled=!state.some(v=>!v.disabled);
   g.card.dataset.roundGroup=g.def.key;
   if(g.gesture&&(g.card.disabled||g.gesture.actor!==commands.getAttribute('aria-label'))){g.wheel?.remove();g.wheel=null;g.gesture=null;g.ignoreClickUntil=Date.now()+600;clearPreview();}
   if(key!==g.key){
    g.key=key;g.body.replaceChildren();
    for(const item of state){
     const line=doc.createElement('span');line.className='gesture-option '+item.color;line.dataset.direction=item.k;line.dataset.commandId=item.id;line.dataset.unavailable=String(item.disabled);
     const row=doc.createElement('span');row.className='gesture-icon-row';
     const arrow=doc.createElement('b');arrow.className='gesture-arrow';arrow.textContent=GLYPH[item.k];
     const icon=makeIcon(doc,item.id);row.append(arrow,icon);
     const name=doc.createElement('span');name.className='gesture-name';name.textContent=shortName(item.name,item.id);
     line.append(row,name);g.body.append(line);
    }
    g.card.setAttribute('aria-label',g.def.label+'：'+state.map(v=>WORD[v.k]+' '+v.detail+(v.disabled?' 使用不可':'')).join('、'));
    g.card.title='キーボード：'+(Object.keys(CATEGORY_ROUTE).find(k=>CATEGORY_ROUTE[k]===g.def.key)?KEY_LABEL[Object.keys(CATEGORY_ROUTE).find(k=>CATEGORY_ROUTE[k]===g.def.key)]:'')+'で系統を開く\n'+state.map(v=>WORD[v.k]+' / '+KEY_LABEL[v.k]+'：'+v.name+' '+v.cost+(v.disabled?'（使用不可）':'')).join('\n');
   }
  }
  two.hidden=mode!=='two'||!count;
  two.disabled=!Object.values(categories()).some(g=>Object.values(routesFor(g.def,buttons)).some(b=>!b.disabled));
  if(session&&(two.hidden||two.disabled||session.actor!==commands.getAttribute('aria-label')))closeTwo();
  if(keyboardSession&&(!enabled||keyboardSession.actor!==commands.getAttribute('aria-label')||keyboardSession.group&&!Object.values(routesFor(keyboardSession.group.def,buttons)||{}).some(b=>!b.disabled)))closeKeyboard();
  commands.dataset.gestureLayout=count?'true':'false';
  commands.dataset.roundMode=enabled?'true':'false';
  floatCommands(enabled);
  const compact=doc.body.classList.contains('battle-compact');
  const visible=[...commands.children].filter(b=>b.tagName==='BUTTON'&&!b.hidden&&b.dataset.gestureMember!=='true'&&(!compact||b.dataset.backCommand!=='true')).length;
  commands.dataset.gestureRows=String(Math.max(1,Math.min(2,Math.ceil(visible/3))));
  toggle.hidden=!possible;
  toggle.textContent=mode==='two'?'操作：二段フリック → 一段へ':mode==='group'?'操作：一段フリック → 一覧へ':'操作：通常一覧 → 二段へ';
  toggle.title='二段フリック／一段フリック／通常一覧を切り替え';
  toggle.setAttribute('aria-pressed',String(enabled));
 }
 toggle.addEventListener('click',()=>{preference=currentMode()==='two'?'group':currentMode()==='group'?'list':'two';try{win.localStorage.setItem(KEY,preference)}catch{}sync();});
 media.addEventListener?.('change',requestSync);
 const observer=new win.MutationObserver(requestSync);
 if(main)observer.observe(main,{attributes:true,attributeFilter:['class']});observer.observe(doc.body,{attributes:true,attributeFilter:['class']});
 for(const b of buttons.values())observer.observe(b,{attributes:true,attributeFilter:['hidden','disabled','aria-label','class','title'],subtree:true,childList:true,characterData:true});
 sync();
 const api={sync,toggle,groups,buttons,tutorial,header,commands};installed.set(doc,api);return api;
}
function organizeSecondaryControls(doc){
 const main=doc.getElementById('battle-main'),sheet=doc.querySelector('#battle-compact-sheet .battle-compact-sheet-body'),ui=installed.get(doc);
 if(!main||!sheet||sheet.querySelector('.touch-secondary-proxy'))return;
 const section=doc.createElement('section');section.className='touch-secondary-proxy';
 const title=doc.createElement('b');title.textContent='裏コマンド';section.append(title);
 const pairs=[];
 const candidates=[
  ['wait',ui?.tutorial?null:ui?.buttons.get('wait')],
  ['stance',ui?.tutorial?null:doc.getElementById('mage-stance-open')],
  ['shift',doc.getElementById('shift')],
  ['reset',doc.getElementById('reset')]
 ];
 const label=(id,b)=>id==='wait'?'待機（ST回復）':id==='stance'?(b.firstElementChild?.textContent?.trim()||'構え'):(b.textContent.trim()||id);
 for(const [id,original] of candidates){
  if(!original)continue;
  const p=doc.createElement('button');p.type='button';p.textContent=label(id,original);
  p.addEventListener('click',()=>{if(!original.disabled&&!original.hidden){const parent=sheet.closest('dialog');if(parent?.open)parent.close();original.click();}});
  // Stance is a learned combat skill. Keep its primary control visible;
  // the menu proxy is an additional way to reach the same gauge.
  pairs.push([original,p,id]);if(id==='stance')delete original.dataset.backCommand;else original.dataset.backCommand='true';section.append(p);
 }
 const openMenu=main.querySelector('.battle-compact-tools button[aria-controls="battle-compact-sheet"]:not([aria-label="割り込み行動"])');
 if(openMenu){openMenu.textContent='メニュー';openMenu.setAttribute('aria-label','戦闘メニュー');}
 const heading=doc.getElementById('battle-compact-title');if(heading)heading.textContent='戦闘メニュー';
 if(ui?.toggle)ui.toggle.addEventListener('click',()=>{const parent=sheet.closest('dialog');if(parent?.open)parent.close();});
 const sync=()=>{
   for(const [b,p,id] of pairs){p.hidden=b.hidden;p.disabled=b.disabled;p.title=b.title||'';const text=label(id,b);if(p.textContent!==text)p.textContent=text;}
   const compact=doc.body.classList.contains('battle-compact');
   if(ui?.toggle){const parent=compact?section:ui.header;if(ui.toggle.parentNode!==parent)parent.append(ui.toggle);}
   section.hidden=pairs.every(([b])=>b.hidden)&&(!ui?.toggle||ui.toggle.hidden);
   ui?.sync();
 };
 const observer=new doc.defaultView.MutationObserver(sync);
 for(const [b] of pairs)observer.observe(b,{attributes:true,attributeFilter:['hidden','disabled','title','aria-label'],subtree:true,childList:true,characterData:true});
 observer.observe(doc.body,{attributes:true,attributeFilter:['class']});
 sheet.prepend(section);main.dataset.touchSecondaryReady='true';sync();
}
return Object.freeze({DEFINITIONS,classify,gestureKind,routesFor,available,spreadLayout,install,organizeSecondaryControls});
});
