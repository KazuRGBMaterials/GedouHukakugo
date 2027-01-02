/* Gesture groups are a view of the existing command buttons; no combat rule is duplicated. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouBattleTouchGroups=api;})(globalThis,()=>{
'use strict';
const DEFINITIONS=Object.freeze([
 {key:'attack',label:'攻撃',down:'quick',right:'heavy',up:'fire',left:'magePierce',leftAlt:'rozaThrust',leftAlt2:'panjandrum',upAlt:'finalFight',upAlt2:'finalBite'},
 {key:'defense',label:'守備',down:'guard',right:'dodge',up:'emergency',left:'barrier'},
 {key:'motion',label:'機動',down:'jump',right:'jumpSlash',up:'foxRelease',upAlt:'foxReturn'},
 {key:'magnet',label:'磁力／技巧',down:'magnet',right:'repel',up:'growthQuick',upAlt:'nanashiHarvest',left:'growthHeavy',downRight:'bountyPalm',upRight:'wireTrap',upLeft:'magicMarksman',downLeft:'tachibanaCounter',leftAlt:'analyzer'},
 {key:'item',label:'アイテム',down:'healItem',right:'stunItem',up:'grenadeItem',left:'splashItem'}
]);
const CARDINAL_DIRECTIONS=['down','right','up','left'];
const DIAGONAL_DIRECTIONS=['downRight','upRight','upLeft','downLeft'];
const DIRECTIONS=[...CARDINAL_DIRECTIONS,...DIAGONAL_DIRECTIONS];
const definitionIds=def=>DIRECTIONS.flatMap(k=>[def[k],def[k+'Alt'],def[k+'Alt2']]).filter(Boolean);
const GLYPH={down:'↓',right:'→',up:'↑',left:'←',downRight:'↘',upRight:'↗',upLeft:'↖',downLeft:'↙'};
const WORD={down:'下フリック',right:'右フリック',up:'上フリック',left:'左フリック',downRight:'右下フリック',upRight:'右上フリック',upLeft:'左上フリック',downLeft:'左下フリック'};
const KEY_LABEL={up:'X',right:'A',down:'B',left:'Y'};
const PHYSICAL_KEY_LABEL=typeof globalThis.matchMedia==='function'&&globalThis.matchMedia('(pointer:coarse)').matches?KEY_LABEL:{up:'S',right:'X',down:'Z',left:'A'};
const KEY_DIRECTION={KeyS:'up',KeyX:'right',KeyZ:'down',KeyA:'left'};
const ARROW_DIRECTION={ArrowUp:'up',ArrowRight:'right',ArrowDown:'down',ArrowLeft:'left'};
const VECTOR={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0],downRight:[Math.SQRT1_2,Math.SQRT1_2],upRight:[Math.SQRT1_2,-Math.SQRT1_2],upLeft:[-Math.SQRT1_2,-Math.SQRT1_2],downLeft:[-Math.SQRT1_2,Math.SQRT1_2]};
// Keep ordinary choices on the button's four axes. Compress only a card's
// travel/size near a boundary; never move a cardinal choice into a diagonal.
// The belt remains outside bounds. A real fifth choice may use a diagonal.
function spreadLayout(bounds,x,y,directions,anchor=null){
 const left=bounds.left,top=bounds.top,W=bounds.right-left,H=bounds.bottom-top,pad=5;
 const clamp=(v,a,b)=>a>b?(a+b)/2:Math.max(a,Math.min(b,v));
 const w=Math.min(88,Math.max(64,W*.24)),h=Math.min(56,Math.max(42,H*.20));
 const dirs=[...new Set(directions)].filter(d=>VECTOR[d]&&(directions.length>4||CARDINAL_DIRECTIONS.includes(d)));
 const cardinal=dirs.filter(d=>CARDINAL_DIRECTIONS.includes(d)),placed={},axes={};
 const minX=dirs.includes('left')?Math.min(66,W/3):4,maxX=dirs.includes('right')?Math.min(66,W/3):4;
 const minY=dirs.includes('up')?Math.min(52,H/3):4,maxY=dirs.includes('down')?Math.min(52,H/3):4;
 // Touch coordinates still determine the actual gesture. The card axes are
 // aligned to the button centre (or the second-stage pivot).
 const ax=clamp(anchor?.x??x,left+minX,bounds.right-maxX),ay=clamp(anchor?.y??y,top+minY,bounds.bottom-maxY);
 const room={up:ay-top,right:bounds.right-ax,down:bounds.bottom-ay,left:ax-left};
 for(const dir of cardinal){
  const [dx,dy]=VECTOR[dir],horizontal=!!dx,nominal=horizontal?w:h,small=horizontal?44:28;
  const extent=Math.max(1,room[dir]-pad);
  const fingerAlong=(x-ax)*dx+(y-ay)*dy;
  const desiredGap=Math.max(32+fingerAlong,(horizontal?94:86)-nominal/2,18);
  // Prefer a generous separation. At an edge preserve the axial direction
  // by making this one card compact, instead of sliding it sideways.
  const gap=Math.max(0,Math.min(desiredGap,extent-Math.min(small,extent)));
  const size=Math.max(1,Math.min(nominal,extent-gap));
  axes[dir]={dx,dy,gap,size,cross:horizontal?h:w};
 }
 for(const dir of cardinal){
  const a=axes[dir];if(!a.dx)continue;
  for(const vd of ['up','down']){
   const v=axes[vd];if(!v)continue;
   if(a.gap<v.cross/2+3 && v.gap<a.cross/2+3)a.cross=Math.max(12,Math.min(a.cross,2*Math.max(6,v.gap-3)));
  }
 }
 for(const dir of cardinal){
  const {dx,dy,gap,size,cross}=axes[dir],ww=dx?size:Math.min(cross,W-pad*2),hh=dy?size:Math.min(cross,H-pad*2);
  const cx=dx?ax+dx*(gap+size/2):clamp(ax,left+pad+ww/2,bounds.right-pad-ww/2);
  const cy=dy?ay+dy*(gap+size/2):clamp(ay,top+pad+hh/2,bounds.bottom-pad-hh/2);
  placed[dir]={x:cx-ww/2,y:cy-hh/2,w:ww,h:hh};
 }
 // Only when there are at least five choices, place the explicitly assigned
 // diagonal choices in their real quadrants after the four axial cards.
 const rects=Object.values(placed);
 const separation=(a,b)=>Math.hypot(Math.max(a.x-b.x-b.w,b.x-a.x-a.w,0),Math.max(a.y-b.y-b.h,b.y-a.y-a.h,0));
 const distance=r=>Math.hypot(Math.max(r.x-x,x-r.x-r.w,0),Math.max(r.y-y,y-r.y-r.h,0));
 for(const dir of dirs.filter(d=>DIAGONAL_DIRECTIONS.includes(d))){
  const [dx,dy]=VECTOR[dir];let best=null,score=Infinity;
  for(const scale of [1,.85,.70,.55])for(const reach of [88,105,130,155,190])for(const slide of [0,-20,20,-42,42]){
   const ww=Math.min(w*scale,W-2*pad),hh=Math.min(h*scale,H-2*pad);
   const cx=clamp(ax+dx*reach-dy*slide,left+pad+ww/2,bounds.right-pad-ww/2);
   const cy=clamp(ay+dy*reach+dx*slide,top+pad+hh/2,bounds.bottom-pad-hh/2);
   const r={x:cx-ww/2,y:cy-hh/2,w:ww,h:hh};
   const overlap=rects.reduce((sum,o)=>sum+Math.max(0,5-separation(r,o))**2+Math.max(0,Math.min(r.x+r.w,o.x+o.w)-Math.max(r.x,o.x))*Math.max(0,Math.min(r.y+r.h,o.y+o.h)-Math.max(r.y,o.y)),0);
   const wrong=Math.max(0,12-(cx-ax)*Math.sign(dx))+Math.max(0,12-(cy-ay)*Math.sign(dy));
   const rank=overlap*2000+wrong**2*1800+Math.max(0,30-distance(r))**2*180+(cx-ax-dx*105)**2+(cy-ay-dy*105)**2+(1-scale)*600;
   if(rank<score){score=rank;best=r;}
  }
  if(best){placed[dir]=best;rects.push(best);}
 }
 return {cards:placed,center:{x:ax,y:ay},bounds:{left,top,W,H}};
}
const KEY='gedou.battle-touch-groups.v3';
const CATEGORY_ROUTE={left:'attack',right:'defense',up:'motion',down:'magnet'};
const installed=new WeakMap();
function classify(dx,dy,allowDiagonal=false){
 const x=Math.abs(dx),y=Math.abs(dy),d=Math.max(x,y);
 if(d<28)return null;
 if(dx>=28&&x>=y*1.25)return 'right';
 if(dy<=-28&&y>=x*1.25)return 'up';
 if(dx<=-28&&x>=y*1.25)return 'left';
 if(dy>=28&&y>=x*1.25)return 'down';
 if(allowDiagonal&&x>=22&&y>=22)return dy<0?(dx>0?'upRight':'upLeft'):(dx>0?'downRight':'downLeft');
 return null; // diagonals are inactive for four or fewer visible choices
}
const COLOR_DIRECTION={red:'up',blue:'right',yellow:'down'};
function routesFor(def,buttons){
 const entries=DIRECTIONS.flatMap(k=>[def[k],def[k+'Alt'],def[k+'Alt2']].filter(id=>id&&buttons.has(id)&&!buttons.get(id).hidden).map(id=>{const b=buttons.get(id);return {id,b,original:k,color:['red','blue','yellow'].find(c=>b.classList.contains(c))||''};}));
 if(!entries.length)return null;
 const routes={},ids={},assigned=new Set(),hasColor=entries.some(e=>e.color);
 const assign=(e,k)=>{routes[k]=e.b;ids[k]=e.id;assigned.add(e);};
 // Defense is muscle-memory based, not attack-affinity based. Keep empty
 // directions empty when the corresponding technique is not available.
 if(def.key==='defense'){
  for(const e of entries){if(CARDINAL_DIRECTIONS.includes(e.original)||entries.length>=5)assign(e,e.original);}
  Object.defineProperty(routes,'ids',{value:ids,enumerable:false});return Object.keys(routes).length?routes:null;
 }
 // Red/blue/yellow always get first claim on up/right/down. A duplicate
 // keeps its authored matching slot first; no mapping jumps when ST changes.
 for(const color of ['red','blue','yellow']){
  const k=COLOR_DIRECTION[color],matches=entries.filter(e=>e.color===color);
  const first=matches.find(e=>e.original===k)||matches[0];if(first)assign(first,k);
 }
 for(const e of entries.filter(e=>!assigned.has(e))){
  // Neutral and repeated colours occupy free cardinals before diagonals.
  // The neutral-only magnetic group keeps the familiar authored directions.
  const originalCardinal=CARDINAL_DIRECTIONS.includes(e.original)?[e.original]:[];
  const order=[...(hasColor?['left']:originalCardinal),...originalCardinal,'left','down','right','up',...(entries.length>=5?[...(DIAGONAL_DIRECTIONS.includes(e.original)?[e.original]:[]),...DIAGONAL_DIRECTIONS]:[])];
  const k=order.find(k=>k&&!routes[k]&&(entries.length>=5||CARDINAL_DIRECTIONS.includes(k)));
  if(k)assign(e,k);
 }
 Object.defineProperty(routes,'ids',{value:ids,enumerable:false});return Object.keys(routes).length?routes:null;
}
function gestureKind(def,dx,dy,routes=null){
 const count=routes?Object.keys(routes).length:DIRECTIONS.filter(k=>def[k]).length,k=classify(dx,dy,count>=5),id=routes?.ids?.[k]??def[k];
 return id==='emergency'&&Math.max(Math.abs(dx),Math.abs(dy))<42?null:k;
}
function slotBlocked(b){return b?.dataset?.reservationBlock==="true";}
function unavailable(b){return !b||b.hidden||b.disabled||slotBlocked(b);}
function available(routes,kind){const b=routes?.[kind];return unavailable(b)?null:b;}
function canOpen(b){return !!b&&!b.hidden&&(!b.disabled||slotBlocked(b));}
// Keep the keyboard banner state-based; show only controls useful now.
function keyboardGuideText({board=null,group=null,categoryOpen=false,categories=[],move=false,target=false,pause=false,list=false}={}){
 if(board)return [board==="target"?"対象選択":"移動／着地選択","矢印で移動","X 決定","Z／Esc 取消"].join("　");
 if(group)return [group+"：矢印を離すと予約／ASZXで予約","Esc 取消"].join("　");
 if(categoryOpen)return ["ASZXで系統選択","Esc 取消"].join("　");
 const parts=[...categories];if(categories.length)parts.push("→ 矢印で技");
 if(list)parts.push("Tab／Enter で技");
 if(move)parts.push("M 移動");
 if(target)parts.push("T 対象");
 if(pause)parts.push("P ポーズ／再開");
 return parts.join("　");
}
const ICONS={
 foxRelease:'M3 4l6 4h6l6-4-3 12-6 5-6-5zM9 13h1m4 0h1',
 foxReturn:'M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c0-6 4-8 8-8s8 2 8 8',
 panjandrum:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 3v18M3 12h18M6 6l12 12M18 6L6 18',
 healItem:'M12 4v16M4 12h16M5 5h14v14H5z',
 stunItem:'M8 4h8v4H8zM10 4V2h4M7 8h10l3 5v6H4v-6zM10 10v7M14 10v7',
 grenadeItem:'M12 3v4m-2-4h4M5 15a7 7 0 1 0 14 0a7 7 0 0 0-14 0zM8 9h8',
 splashItem:'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM12 2v3M12 19v3M2 12h3m14 0h3M5 5l2 2m10 10l2 2M5 19l2-2M17 7l2-2',
 two:'M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4',
 analyzer:'M3 3h18v18H3zM6 15l4-5 3 3 5-6M15 7h3v3',
 wait:'M5 4h14M5 20h14M7 4v4l5 4 5-4V4M7 20v-4l5-4 5 4v4',
 quick:'M5 19l3-3m0 0 2 2m-2-2 9-10 2-1-1 3-10 10',
 heavy:'M3 16l7-7m-2-3 7-3 5 5-3 7-4-4m-6 8 4-4',
 magePierce:'M3 18L21 6M3 12L15 6M9 21L21 9',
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
function install({commands,buttons,header,tutorial=false,win=window,onPreview=()=>{},onBlocked=()=>{},getEquipment=()=>null,onUnequipEquipment=()=>false,onEquipEquipment=()=>false}){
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
 const keyboardHelp=doc.createElement("small");keyboardHelp.className="battle-keyboard-help";header.append(keyboardHelp);
 const groups=[];let scheduled=0;
 const main=doc.getElementById('battle-main'),viewport=doc.getElementById('grid-viewport');
 function positionFloat(){if(!main||!viewport||main.dataset.floatingCommands!=='true')return;const r=viewport.getBoundingClientRect(),m=main.getBoundingClientRect(),lesson=tutorial?doc.getElementById('jessica-lesson-dialog'):null;const lessonTop=lesson&&!lesson.hidden&&lesson.getClientRects().length?lesson.getBoundingClientRect().top-m.top-4:Infinity;if(r.height>0){const belt=doc.querySelector('.battle-compact-belt:not([hidden])'),beltRect=belt?.getBoundingClientRect(),hasWheel=!!commands.querySelector('.battle-gesture-group:not([hidden])');const beltLimit=hasWheel&&beltRect?.height>0?beltRect.top-m.top-55:Infinity;const top=Math.max(48,Math.round(Math.min(r.bottom-m.top-4,m.height-64,lessonTop,beltLimit)))+'px';if(commands.style.getPropertyValue('--floating-bottom')!==top)commands.style.setProperty('--floating-bottom',top);}}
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
 function previewChoice(def,kind,actor){const live=routesFor(def,buttons),same=actor===commands.getAttribute('aria-label')&&kind,b=same?available(live,kind):null;onPreview(b?live.ids[kind]:null);if(same&&slotBlocked(live?.[kind]))onBlocked();}
 function clearPreview(){onPreview(null);}
 function activate(group,kind,actor){
  if(!kind||(currentMode()!=='group'&&group.def.key!=='item')||group.card.hidden||!group.card.isConnected||commands.getAttribute('aria-label')!==actor)return false;
  const live=routesFor(group.def,buttons),b=available(live,kind);
  if(!b||!group.card.getClientRects().length){if(slotBlocked(live?.[kind]))onBlocked();return false;}
  b.click();return true;
 }
 for(const def of DEFINITIONS){
  const anchorId=definitionIds(def).find(id=>buttons.has(id));if(!anchorId)continue;
  const card=doc.createElement('button');card.type='button';card.className='battle-gesture-group';card.hidden=true;
  card.dataset.gestureGroup=def.key;card.dataset.faceKey=def.key==='item'?'I':PHYSICAL_KEY_LABEL[Object.keys(CATEGORY_ROUTE).find(k=>CATEGORY_ROUTE[k]===def.key)]||'';
  const cap=doc.createElement('span');cap.className='gesture-group-heading';cap.textContent=def.label;
  const body=doc.createElement('span');body.className='gesture-group-options';card.append(cap,body);const icon=makeIcon(doc,def.down);icon.classList.add('battle-round-icon');card.append(icon);
  const group={def,card,body,cap,routes:null,key:'',gesture:null,ignoreClickUntil:0};
  groups.push(group);
  const anchor=buttons.get(anchorId);commands.insertBefore(card,anchor);
  card.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||card.disabled||card.hidden)return;
   closeKeyboard();clearPreview();group.gesture={id:e.pointerId,x:e.clientX,y:e.clientY,actor:commands.getAttribute('aria-label')};
   try{card.setPointerCapture(e.pointerId)}catch{}
   e.preventDefault();card.dataset.gesturePressed='true';showWheel(group,e.clientX,e.clientY);
  });
  card.addEventListener('pointermove',e=>{
   const g=group.gesture;if(!g||g.id!==e.pointerId)return;
   const kind=gestureKind(group.def,e.clientX-g.x,e.clientY-g.y,routesFor(group.def,buttons));
   if(kind){card.dataset.gesturePreview=kind;if(group.wheel)group.wheel.dataset.gesturePreview=kind;}else{delete card.dataset.gesturePreview;if(group.wheel)delete group.wheel.dataset.gesturePreview;}previewChoice(group.def,kind,g.actor);
  });
  function cancel(){
   if(group.gesture){group.ignoreClickUntil=Date.now()+600;clearPreview();}
   group.gesture=null;group.wheel?.remove();group.wheel=null;delete card.dataset.gesturePressed;delete card.dataset.gesturePreview;
  }
  card.addEventListener('pointerup',e=>{
   const g=group.gesture;if(!g||g.id!==e.pointerId)return;
   const kind=gestureKind(group.def,e.clientX-g.x,e.clientY-g.y,routesFor(group.def,buttons));cancel();e.preventDefault();
   if(e.pointerType==="mouse"&&!kind&&Math.max(Math.abs(e.clientX-g.x),Math.abs(e.clientY-g.y))<12){openKeyboardGroup(group);return;}
   activate(group,kind,g.actor);
  });
  card.addEventListener('pointercancel',cancel);
  card.addEventListener('lostpointercapture',cancel);
  card.addEventListener('click',e=>{
   e.preventDefault();
   if(Date.now()<group.ignoreClickUntil)return;
   // Enter/Space on a focused category opens the same wheel. ASZX then chooses a direction.
   if(e.detail===0)openKeyboardGroup(group);
  });
  win.addEventListener('gedou-viewport-reset',cancel);
 }

 // Item and equipment controls stay beside the command groups, including in two-stage mode.
 const itemGroup=groups.find(g=>g.def.key==='item');if(itemGroup)commands.append(itemGroup.card);
 const equip=doc.createElement('button');equip.type='button';equip.className='battle-gesture-group';equip.dataset.gestureGroup='equipment';equip.dataset.roundGroup='equipment';equip.dataset.faceKey='E';equip.setAttribute('aria-label','装備（効果を確認）');equip.title='装備確認（E）';
 const equipCap=doc.createElement('span');equipCap.className='gesture-group-heading';equipCap.textContent='装備';
 const equipBody=doc.createElement('span');equipBody.className='gesture-group-options';const equipIcon=makeIcon(doc,'guard');equipIcon.classList.add('battle-round-icon');equip.append(equipCap,equipBody,equipIcon);commands.append(equip);
 const equipDialog=doc.createElement('dialog');equipDialog.className='battle-equip-dialog';equipDialog.setAttribute('aria-label','装備確認');const equipTitle=doc.createElement('h2'),equipList=doc.createElement('div'),equipClose=doc.createElement('button');equipClose.type='button';equipClose.textContent='閉じる';equipClose.addEventListener('click',()=>equipDialog.close());equipDialog.append(equipTitle,equipList,equipClose);doc.body.append(equipDialog);
 let equipSig='';function showEquipmentInfo(open=false){const info=getEquipment();if(!info)return false;const rows=Array.isArray(info.rows)?info.rows:[],choices=Array.isArray(info.choices)?info.choices:[],sig=JSON.stringify([info.hero,rows,choices,info.choiceDescription]);if(sig!==equipSig){equipSig=sig;equipTitle.textContent=info.hero+'の装備';equipList.replaceChildren();if(!rows.length){const empty=doc.createElement('p');empty.textContent='装備なし';equipList.append(empty);}for(const r of rows){const row=doc.createElement('p'),name=doc.createElement('strong');name.textContent=r.name;row.append(name,doc.createElement('br'),doc.createTextNode(r.description||''));if(r.removable){const remove=doc.createElement('button');remove.type='button';remove.textContent='バリア装置を外す';remove.addEventListener('click',()=>{if(onUnequipEquipment(r.id)){equipSig='';showEquipmentInfo();}});row.append(doc.createElement('br'),remove);}equipList.append(row);}if(choices.length){const sub=doc.createElement('p');sub.textContent=info.choiceDescription||'装備品を付け替える';equipList.append(sub);for(const c of choices){const option=doc.createElement('button');option.type='button';option.textContent=c.label;option.style.minHeight='44px';option.addEventListener('click',()=>{if(onEquipEquipment(c)){equipSig='';showEquipmentInfo();}});equipList.append(option);}}const hint=doc.createElement('small');hint.textContent=choices.length?'ここで取得した装備品を付け替えられます。戦闘開始後は変更不可。':rows.some(r=>r.removable)?'装備の変更はできませんが、この装備は外せます。':'戦闘中は付け替えできません。';equipList.append(hint);equipBody.textContent=rows.length+'/2';}if(open&&!equipDialog.open)equipDialog.showModal();return true;}
 equip.addEventListener('click',()=>{closeKeyboard();clearPreview();showEquipmentInfo(true);});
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
 function placeWheel(wheel,x,y,dirs,bounds,anchor=null){const layout=spreadLayout(bounds,x,y,dirs,anchor);const {left,top,W,H}=layout.bounds;wheel.dataset.spread='true';Object.assign(wheel.style,{left:left+'px',top:top+'px',width:W+'px',height:H+'px'});for(const option of wheel.querySelectorAll('.gesture-wheel-option')){const c=layout.cards[option.dataset.direction];if(c){Object.assign(option.style,{left:(c.x-left)+'px',top:(c.y-top)+'px',width:c.w+'px',height:c.h+'px'});option.dataset.compactCard=String(c.w<62||c.h<40);}}const center=wheel.querySelector('.gesture-wheel-center');if(center)Object.assign(center.style,{left:(layout.center.x-left)+'px',top:(layout.center.y-top)+'px'});}
 function categoryWheel(x,y){
  const wheel=doc.createElement('div');wheel.className='battle-gesture-wheel';wheel.setAttribute('aria-hidden','true');
  const {dialog,bounds}=wheelBounds();
  const center=doc.createElement('div');center.className='gesture-wheel-center';center.textContent='① 系統を選ぶ\n指は離さない';wheel.append(center);
  for(const [k,g] of Object.entries(categories())){const cell=doc.createElement('div');cell.className='gesture-wheel-option';cell.dataset.direction=k;cell.dataset.unavailable=String(!Object.values(routesFor(g.def,buttons)).some(canOpen));
   const row=doc.createElement('span');row.className='gesture-wheel-icon';const arrow=doc.createElement('b');arrow.textContent=GLYPH[k]+(PHYSICAL_KEY_LABEL[k]?' '+PHYSICAL_KEY_LABEL[k]:'');row.append(arrow,makeIcon(doc,g.def.down));const label=doc.createElement('span');label.className='gesture-wheel-name';label.textContent=g.cap.textContent;cell.append(row,label);wheel.append(cell);}
  (dialog||doc.body).append(wheel);placeWheel(wheel,x,y,Object.keys(categories()),bounds,keyOrigin(two));return wheel;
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
   if(!g||!Object.values(routesFor(g.def,buttons)).some(canOpen))return;
   s.wheel.remove();s.group={def:g.def,wheel:null};s.x=e.clientX;s.y=e.clientY;
   showWheel(s.group,s.x,s.y);s.wheel=s.group.wheel;
   const center=s.wheel?.querySelector('.gesture-wheel-center');if(center)center.textContent='② '+g.def.label+'の技\nフリックして離す';
   return; // selection and execution can never occur on the same move
  }
  const k=gestureKind(s.group.def,e.clientX-s.x,e.clientY-s.y,routesFor(s.group.def,buttons));
  if(s.wheel){if(k)s.wheel.dataset.gesturePreview=k;else delete s.wheel.dataset.gesturePreview;}previewChoice(s.group.def,k,s.actor);
 });
 two.addEventListener('pointerup',e=>{
  const s=session;if(!s||s.id!==e.pointerId)return;
  const k=s.group&&gestureKind(s.group.def,e.clientX-s.x,e.clientY-s.y,routesFor(s.group.def,buttons)),b=s.group&&available(routesFor(s.group.def,buttons),k);
  const valid=b&&currentMode()==='two'&&!two.hidden&&!two.disabled&&two.isConnected&&two.getClientRects().length&&s.actor===commands.getAttribute('aria-label');
  const blocked=s.group&&s.actor===commands.getAttribute("aria-label")&&slotBlocked(routesFor(s.group.def,buttons)?.[k]);const mouseClick=e.pointerType==="mouse"&&!s.group&&Math.max(Math.abs(e.clientX-s.x),Math.abs(e.clientY-s.y))<12;closeTwo();e.preventDefault();if(valid)b.click();else if(blocked)onBlocked();else if(mouseClick)openKeyboardCategories();
 });
 two.addEventListener('pointercancel',closeTwo);two.addEventListener('lostpointercapture',closeTwo);win.addEventListener('gedou-viewport-reset',closeTwo);
 two.addEventListener('click',e=>{e.preventDefault();if(Date.now()<ignoreTwoUntil)return;if(e.detail===0)openKeyboardCategories();});

 // Each arrow points from the winning color to the color it defeats.
 let briefChart=null,briefTimer=0;
 function clearBriefChart(){if(briefTimer)win.clearTimeout(briefTimer);briefTimer=0;briefChart?.remove();briefChart=null;}
 function showColorChart(wheel=null){
  clearBriefChart();
  if(doc.documentElement.hasAttribute("data-burn-vision"))return;
  const chart=doc.createElement('div');chart.className='battle-color-guide';
  chart.setAttribute('role','img');chart.setAttribute('aria-label','三すくみ：黄は青に、青は赤に、赤は黄に有利');
  chart.innerHTML='<svg viewBox="0 0 116 100" aria-hidden="true"><defs><linearGradient id="battle-affinity-r" x2=".2" y2="1"><stop stop-color="#ff838b"/><stop offset="1" stop-color="#a61d3b"/></linearGradient><linearGradient id="battle-affinity-y" x2=".2" y2="1"><stop stop-color="#fff6a9"/><stop offset="1" stop-color="#e6a719"/></linearGradient><linearGradient id="battle-affinity-b" x2=".2" y2="1"><stop stop-color="#82d8ff"/><stop offset="1" stop-color="#1356bb"/></linearGradient><marker id="battle-affinity-arrow" markerWidth="5" markerHeight="5" refX="4.3" refY="2.5" orient="auto"><path d="M0 0L5 2.5 0 5Z" fill="#f4f6fe"/></marker></defs><g font-family="system-ui,sans-serif" text-anchor="middle" dominant-baseline="central" font-weight="bold"><text x="58" y="8" font-size="9" fill="#eaf0fa" letter-spacing="1">技の相性</text><path d="M58 20L24 77H92Z" fill="#101b2c" fill-opacity=".56" stroke="#9ab2d0" stroke-opacity=".32" stroke-width=".7"/><g stroke="#f4f6fe" stroke-opacity=".85" stroke-width=".65" stroke-linejoin="round"><path data-winner="red" data-loser="yellow" fill="url(#battle-affinity-r)" d="M43 35L49 43Q36 51 30 57L34 57L26 62L25 52L27 55Q32 44 43 35Z"/><path data-winner="yellow" data-loser="blue" fill="url(#battle-affinity-y)" d="M41 73Q58 80 68 77L67 73L76 78L67 84L68 80Q55 86 41 83Z"/><path data-winner="blue" data-loser="red" fill="url(#battle-affinity-b)" d="M91 59L82 63Q79 49 72 44L70 48L68 38L78 40L74 42Q85 47 91 59Z"/></g><text x="58" y="62" font-size="8" fill="#e5efff">勝つ方向</text><g><circle cx="58" cy="29" r="17.5" fill="#050a13" fill-opacity=".7"/><circle cx="58" cy="28" r="16" fill="url(#battle-affinity-r)" stroke="#f4f6fe" stroke-width="1.15"/><circle cx="58" cy="28" r="12.7" fill="none" stroke="#fff" stroke-opacity=".27" stroke-width=".8"/><path d="M49 18Q58 13 67 18" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/><text x="58" y="28" fill="#fff" font-size="15">赤</text></g><g><circle cx="24" cy="78" r="17.5" fill="#050a13" fill-opacity=".7"/><circle cx="24" cy="77" r="16" fill="url(#battle-affinity-y)" stroke="#f4f6fe" stroke-width="1.15"/><circle cx="24" cy="77" r="12.7" fill="none" stroke="#fff" stroke-opacity=".27" stroke-width=".8"/><path d="M15 67Q24 62 33 67" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/><text x="24" y="77" fill="#332403" font-size="15">黄</text></g><g><circle cx="92" cy="78" r="17.5" fill="#050a13" fill-opacity=".7"/><circle cx="92" cy="77" r="16" fill="url(#battle-affinity-b)" stroke="#f4f6fe" stroke-width="1.15"/><circle cx="92" cy="77" r="12.7" fill="none" stroke="#fff" stroke-opacity=".27" stroke-width=".8"/><path d="M83 67Q92 62 101 67" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/><text x="92" y="77" fill="#fff" font-size="15">青</text></g></g></svg>';
  const dialog=commands.closest('dialog[open]');
  (wheel||dialog||doc.body).append(chart);
  // Stay at the top of the visible game, not the bottom of the field.
  const bounds=dialog?.getBoundingClientRect()||{left:0,top:0,right:win.innerWidth,bottom:win.innerHeight};
  const width=win.innerHeight<400?92:112,height=Math.round(width*100/116);
  const left=Math.max(5,bounds.left+5),top=Math.max(5,bounds.top+5),right=Math.max(left,Math.min(win.innerWidth-5,bounds.right-5)-width);
  const corners=[[left,top],[right,top]];
  const obstructions=wheel?[...wheel.querySelectorAll('.gesture-wheel-option')].map(el=>el.getBoundingClientRect()):[];
  // PC: keep the compact chart near the top, but do not cover the current status or command guide.
  if(!dialog){
   const status=doc.getElementById('battle-status'),header=doc.querySelector('#battle-main .battle-head, #battle-main .page-header');
   const occupied=[status?.getBoundingClientRect(),header?.getBoundingClientRect()].filter(Boolean);
   obstructions.push(...occupied);
   const lower=Math.min(bounds.bottom-height-5,Math.max(top,...occupied.map(r=>r.bottom+5)));
   if(lower>top)corners.push([left,lower],[right,lower]);
  }
  const lesson=tutorial?doc.getElementById('jessica-lesson-dialog'):null;
  const lessonBox=lesson&&!lesson.hidden?lesson.getBoundingClientRect():null;
  const overlap=(x,y,r)=>r?Math.max(0,Math.min(x+width,r.right)-Math.max(x,r.left))*Math.max(0,Math.min(y+height,r.bottom)-Math.max(y,r.top)):0;
  const occlusion=p=>obstructions.reduce((n,r)=>n+overlap(...p,r),0)+2*overlap(...p,lessonBox);
  corners.sort((a,b)=>occlusion(a)-occlusion(b));
  const [x,y]=corners[0];
  Object.assign(chart.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
  if(!wheel){briefChart=chart;briefTimer=win.setTimeout(clearBriefChart,1600);}
 }
 const attackIds=definitionIds(DEFINITIONS.find(d=>d.key==='attack'));
 for(const id of attackIds){
  buttons.get(id)?.addEventListener('click',()=>showColorChart(),true);
 }
 for(const [id,b] of buttons){if(!attackIds.includes(id))b.addEventListener('click',clearBriefChart,true);}
 win.addEventListener('gedou-viewport-reset',clearBriefChart);
 win.addEventListener('resize',clearBriefChart);
 function showWheel(group,x,y){
  clearBriefChart();group.wheel?.remove();const live=routesFor(group.def,buttons);if(!live)return;
  const wheel=doc.createElement('div');wheel.className='battle-gesture-wheel';wheel.setAttribute('aria-hidden','true');
  const {dialog,bounds}=wheelBounds();
  const center=doc.createElement('div');center.className='gesture-wheel-center';center.textContent=(groups.find(g=>g.def.key===group.def.key)?.cap.textContent||group.def.label)+'\n動かさず離すと取消';wheel.append(center);
  for(const k of DIRECTIONS){const b=live[k];if(!b)continue;const line=doc.createElement('div');line.className='gesture-wheel-option '+(['yellow','blue','red'].find(c=>b.classList.contains(c))||'');line.dataset.direction=k;line.dataset.commandId=live.ids[k];line.dataset.unavailable=String(unavailable(b));if(slotBlocked(b))line.dataset.reservationBlock="true";
   const row=doc.createElement('span');row.className='gesture-wheel-icon';const arrow=doc.createElement('b');arrow.textContent=GLYPH[k]+(PHYSICAL_KEY_LABEL[k]?' '+PHYSICAL_KEY_LABEL[k]:'');row.append(arrow,makeIcon(doc,live.ids[k]));
   const name=doc.createElement('span');name.className='gesture-wheel-name';name.textContent=displayName(b);
   line.append(row,name);
   const cost=b.querySelector(".command-cost-compact")?.textContent||"";
   const simple=cost.match(/★\d+/)?.[0]||"",st=cost.match(/SC(\d+(?:\.\d+)?)/)?.[1]||"";
   if(simple&&st){const meta=doc.createElement("small");meta.className="gesture-wheel-meta";meta.textContent=simple+" / ST−"+st;line.append(meta);}
   wheel.append(line);
  }
  const parent=dialog||doc.body;parent.append(wheel);placeWheel(wheel,x,y,Object.keys(live),bounds,group.card?keyOrigin(group.card):null);group.wheel=wheel;if(group.def.key==='attack')showColorChart(wheel);
 }
 // Keyboard uses the same Nintendo-style face-button directions:
 // X above, A right, B below, Y left. No input bypasses the original buttons.
 let keyboardSession=null,boardSession=null;
 function syncKeyboardHelp(){
  const availableGroups=categories();
  const cats=activeMode()?["left","right","up","down"].filter(k=>availableGroups[k]&&Object.values(routesFor(availableGroups[k].def,buttons)||{}).some(canOpen)).map(k=>({left:"A",right:"X",up:"S",down:"Z"})[k]+" "+availableGroups[k].cap.textContent):[];
  if(itemGroup&&!itemGroup.card.hidden&&activeMode())cats.push("I アイテム");if(!equip.hidden)cats.push("E 装備");
  const run=doc.getElementById("start"),pause=!!run&&!run.hidden&&!run.disabled&&/ポーズ|再開/.test(run.textContent);
  const text=keyboardGuideText({board:boardSession?.kind,group:keyboardSession?.group?groups.find(g=>g.def.key===keyboardSession.group.def.key)?.cap.textContent:null,categoryOpen:!!keyboardSession&&!keyboardSession.group,categories:cats,move:choices("move").length>0,target:choices("target").length>0,pause,list:!activeMode()&&[...buttons.values()].some(canOpen)});
  if(keyboardHelp.textContent!==text)keyboardHelp.textContent=text;
  keyboardHelp.hidden=!text;
  if(boardSession||keyboardSession)keyboardHelp.dataset.keyboardActive=boardSession?.kind||"skill";else delete keyboardHelp.dataset.keyboardActive;
 }
 function closeBoard(){if(!boardSession)return;boardSession.cell?.removeAttribute("data-keyboard-cursor");boardSession=null;delete main.dataset.keyboardBoard;syncKeyboardHelp();}
 function closeKeyboard(){if(keyboardSession){if(keyboardSession.held||keyboardSession.hover)clearPreview();keyboardSession.wheel?.remove();keyboardSession=null;syncKeyboardHelp();}}
 function pointerPick(wheel){
  wheel.dataset.pointerPick="true";
  wheel.addEventListener("pointerover",e=>{
   if(e.pointerType!=="mouse"||keyboardSession?.wheel!==wheel||!keyboardSession.group)return;
   const card=e.target.closest(".gesture-wheel-option");if(!card||card.contains(e.relatedTarget))return;
   keyboardSession.hover=true;wheel.dataset.gesturePreview=card.dataset.direction;previewChoice(keyboardSession.group.def,card.dataset.direction,keyboardSession.actor);
  });
  wheel.addEventListener("pointerout",e=>{
   if(e.pointerType!=="mouse"||keyboardSession?.wheel!==wheel||!keyboardSession.hover)return;
   const card=e.target.closest(".gesture-wheel-option");if(!card||card.contains(e.relatedTarget))return;
   keyboardSession.hover=false;delete wheel.dataset.gesturePreview;clearPreview();
  });
  wheel.addEventListener("click",e=>{
   const card=e.target.closest(".gesture-wheel-option");if(!card||keyboardSession?.wheel!==wheel)return;
   if(keyboardSession.actor!==commands.getAttribute("aria-label")){closeKeyboard();return;}
   const key=card.dataset.direction;e.preventDefault();e.stopPropagation();
   if(keyboardSession.group){const live=routesFor(keyboardSession.group.def,buttons),b=available(live,key);if(!b){if(slotBlocked(live?.[key]))onBlocked();return;}closeKeyboard();b.click();}
   else{const g=categories()[key];if(g)openKeyboardGroup(g);}
  });
 }
 function gridPoint(cell){const label=cell?.querySelector(".grid-cell-coord")?.textContent||"";const m=label.match(/^([A-Z]+)(\d+)$/);if(!m)return null;return {x:[...m[1]].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0)-1,y:Number(m[2])-1};}
 function choices(kind){const board=doc.getElementById("grid-board");if(!board)return [];const selector=kind==="target"?".grid-targetable":board.querySelector(".grid-landing-option:not(:disabled)")?".grid-landing-option":'[data-move-ready="true"]';return [...board.querySelectorAll("button"+selector)].filter(b=>!b.disabled&&!b.hidden&&gridPoint(b));}
 function showBoardCell(cell){
  boardSession.cell?.removeAttribute("data-keyboard-cursor");boardSession.cell=cell;
  if(cell){cell.dataset.keyboardCursor=boardSession.kind;cell.scrollIntoView?.({block:"nearest",inline:"nearest"});}
 }
 function openBoard(kind){
  const candidates=choices(kind);if(!candidates.length)return false;closeKeyboard();closeBoard();const board=doc.getElementById("grid-board");
  const origin=kind==="target"?board.querySelector(".grid-aimed")||board.querySelector(".grid-controlled"):board.querySelector('.grid-booked[aria-label*="移動予定"]')||board.querySelector(".grid-controlled");
  boardSession={kind,actor:commands.getAttribute("aria-label"),cell:null,origin:gridPoint(origin)||gridPoint(candidates[0])};main.dataset.keyboardBoard=kind;keyboardHelp.dataset.keyboardActive=kind;
  showBoardCell(kind==="target"&&candidates.includes(origin)?origin:origin||candidates[0]);syncKeyboardHelp();return true;
 }
 function stepBoard(direction){
  const candidates=choices(boardSession.kind);if(!candidates.length){closeBoard();return;}
  const start=gridPoint(boardSession.cell)||boardSession.origin,[dx,dy]=VECTOR[direction];
  const ranked=candidates.map(c=>{const p=gridPoint(c),x=p.x-start.x,y=p.y-start.y;return {c,along:x*dx+y*dy,cross:Math.abs(x*dy-y*dx),dist:Math.abs(x)+Math.abs(y)};}).filter(v=>v.along>0).sort((a,b)=>a.cross-b.cross||a.dist-b.dist||a.along-b.along);
  if(ranked.length)showBoardCell(ranked[0].c);
 }
 function finishBoard(){const c=boardSession?.cell,ok=boardSession&&choices(boardSession.kind).includes(c);closeBoard();if(ok)c.click();}
 doc.addEventListener("pointerdown",e=>{if(e.target?.closest?.('.battle-gesture-wheel[data-pointer-pick="true"]>.gesture-wheel-option'))return;closeBoard();closeKeyboard();},true);
 function keyOrigin(card){const r=card?.getBoundingClientRect();return r&&r.width>0?{x:r.left+r.width/2,y:r.top+r.height/2}:{x:win.innerWidth/2,y:win.innerHeight*.57};}
 function openKeyboardGroup(g){
  if(!activeMode()||!g||!routesFor(g.def,buttons)||!Object.values(routesFor(g.def,buttons)).some(canOpen))return false;
  closeKeyboard();const anchor=g.card.hidden?two:g.card,pos=keyOrigin(anchor),group={def:g.def,wheel:null,card:anchor};
  showWheel(group,pos.x,pos.y);if(!group.wheel)return false;
  const c=group.wheel.querySelector('.gesture-wheel-center');if(c)c.textContent=g.cap.textContent+'\nクリック／矢印／ASZX\nEsc 取消';
  keyboardSession={group,wheel:group.wheel,actor:commands.getAttribute('aria-label')};pointerPick(group.wheel);syncKeyboardHelp();return true;
 }
 function openKeyboardCategories(){
  if(!activeMode()||!Object.keys(categories()).length)return false;
  closeKeyboard();const pos=keyOrigin(two),wheel=categoryWheel(pos.x,pos.y),c=wheel.querySelector('.gesture-wheel-center');if(c)c.textContent='系統を選ぶ\nクリック／ASZX';
  keyboardSession={group:null,wheel,actor:commands.getAttribute('aria-label')};pointerPick(wheel);syncKeyboardHelp();return true;
 }
 doc.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.('input,textarea,select,[contenteditable=true]'))return;
  if(e.key==='Escape'&&(keyboardSession||boardSession)){closeKeyboard();closeBoard();e.preventDefault();return;}
  // Never intercept controls in a burn, stance, or other modal.
  const dialog=doc.querySelector('dialog[open]');if(dialog&&!dialog.contains(commands))return;
  if(doc.getElementById('battle-cutin')?.hidden===false||doc.getElementById('mage-stance-tap-layer'))return;
  if(session||groups.some(g=>g.gesture))return;
  if(boardSession&&boardSession.actor!==commands.getAttribute('aria-label'))closeBoard();
  if(e.code==='KeyN'){const b=['foxRelease','foxReturn'].map(id=>buttons.get(id)).find(b=>b&&!b.hidden&&!b.disabled);if(b){closeKeyboard();closeBoard();b.click();e.preventDefault();}return;}
  if(e.code==='KeyI'&&activeMode()&&itemGroup&&!itemGroup.card.hidden){if(openKeyboardGroup(itemGroup))e.preventDefault();return;}if(e.code==='KeyE'&&!equip.hidden){equip.click();e.preventDefault();return;}
  if(e.code==='KeyM'||e.code==='KeyT'){if(openBoard(e.code==='KeyM'?'move':'target'))e.preventDefault();return;}
  const arrow=ARROW_DIRECTION[e.code];
  if(boardSession){if(arrow){stepBoard(arrow);e.preventDefault();return;}if(e.code==='Enter'||e.code==='KeyX'){finishBoard();e.preventDefault();return;}if(e.code==='KeyZ'){closeBoard();e.preventDefault();return;}if(KEY_DIRECTION[e.code])closeBoard();else return;}
  const direction=KEY_DIRECTION[e.code]||(keyboardSession?arrow:null);if(!direction||!activeMode())return;
  if(keyboardSession?.actor!==undefined&&keyboardSession.actor!==commands.getAttribute('aria-label'))closeKeyboard();
  if(keyboardSession?.hover){keyboardSession.hover=false;clearPreview();}
  if(keyboardSession?.group){
   const b=available(routesFor(keyboardSession.group.def,buttons),direction);
   if(!b){if(slotBlocked(routesFor(keyboardSession.group.def,buttons)?.[direction]))onBlocked();e.preventDefault();return;}
   if(arrow){keyboardSession.held={direction,code:e.code};keyboardSession.wheel.dataset.gesturePreview=direction;previewChoice(keyboardSession.group.def,direction,keyboardSession.actor);e.preventDefault();return;}
   closeKeyboard();e.preventDefault();b.click();return;
  }
  const g=categories()[direction];
  if(g&&openKeyboardGroup(g))e.preventDefault();
 },false);
 doc.addEventListener('keyup',e=>{
  const s=keyboardSession;if(!s?.held||s.held.code!==e.code)return;
  const b=s.actor===commands.getAttribute('aria-label')&&activeMode()?available(routesFor(s.group.def,buttons),s.held.direction):null;
  closeKeyboard();e.preventDefault();if(b)b.click();
 });
 win.addEventListener('gedou-viewport-reset',()=>{closeKeyboard();closeBoard()});win.addEventListener('resize',()=>{closeKeyboard();closeBoard()});
 const cancelKeyboardInput=()=>{closeKeyboard();closeBoard();clearPreview();};win.addEventListener('blur',cancelKeyboardInput);win.addEventListener('pagehide',cancelKeyboardInput);win.addEventListener('gedou-input-cancel',cancelKeyboardInput);doc.addEventListener('visibilitychange',()=>{if(doc.hidden)cancelKeyboardInput();});doc.addEventListener('keydown',e=>{if(e.key==='Tab')cancelKeyboardInput();},true);
 function displayName(b){const caption=b.querySelector('.command-name')||b.firstElementChild||b;return [...caption.childNodes].filter(n=>n.nodeType!==1||!n.hidden).map(n=>n.textContent||'').join('').trim();}
 function shortName(name,id){const replacements={'通常攻撃':'攻撃','ジャンプ斬り':'跳斬','ジャンプ':'跳躍','力溜め':'溜め','バリア開放':'開放','バリア装置':'開放','緊急回避':'緊急','高域バリア':'高域','磁力引き寄せ':'引寄','磁力排斥':'排斥','コアショット':'コア','コアショット改':'コア','リップルレーザー':'波レーザー'};return replacements[name]||([...name].length>4?[...name].slice(0,3).join('')+'…':name);}

 function sync(){
  if(boardSession&&(!boardSession.cell?.isConnected||boardSession.actor!==commands.getAttribute('aria-label')))closeBoard();
  const mode=currentMode(),enabled=activeMode();let count=0,possible=0;
  for(const g of groups){
   const live=routesFor(g.def,buttons);if(live)possible++;
   const use=!!live&&enabled;
   const routeChanged=g.routes&&JSON.stringify(g.routes.ids)!==JSON.stringify(live?.ids);
   if(routeChanged&&session?.group?.def===g.def)closeTwo();
   if(routeChanged&&keyboardSession?.group?.def===g.def)closeKeyboard();
   g.routes=use?live:null;
   if(g.def.key==='magnet')g.cap.textContent=live&&Object.values(live.ids).some(id=>id==='magnet'||id==='repel')?'磁力':'技巧';
   for(const id of definitionIds(g.def)){const b=buttons.get(id);if(b){if(use&&Object.values(live).includes(b))b.dataset.gestureMember='true';else delete b.dataset.gestureMember;}}
   g.card.hidden=!use||(mode==='two'&&g.def.key!=='item');
   if(!use){g.key='';g.wheel?.remove();g.wheel=null;if(g.gesture)clearPreview();g.gesture=null;continue;}count++;
   const state=DIRECTIONS.filter(k=>live[k]).map(k=>{
    const b=live[k];return {k,id:live.ids[k],name:displayName(b),color:['yellow','blue','red'].find(c=>b.classList.contains(c))||'',disabled:unavailable(b),slotBlocked:slotBlocked(b),detail:b.getAttribute('aria-label')||'',cost:b.querySelector('.command-cost-compact')?.textContent||''};
   });
   const key=JSON.stringify(state);
   g.card.disabled=!state.some(v=>!v.disabled||v.slotBlocked);
   g.card.dataset.roundGroup=g.def.key;
   if(g.gesture&&(routeChanged||g.card.disabled||g.gesture.actor!==commands.getAttribute('aria-label'))){g.wheel?.remove();g.wheel=null;g.gesture=null;g.ignoreClickUntil=Date.now()+600;clearPreview();}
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
    g.card.setAttribute('aria-label',g.cap.textContent+'：'+state.map(v=>WORD[v.k]+' '+v.detail+(v.disabled?' 使用不可':'')).join('、'));
    g.card.title='キーボード：'+(Object.keys(CATEGORY_ROUTE).find(k=>CATEGORY_ROUTE[k]===g.def.key)?PHYSICAL_KEY_LABEL[Object.keys(CATEGORY_ROUTE).find(k=>CATEGORY_ROUTE[k]===g.def.key)]:'')+'で系統を開く\n'+state.map(v=>WORD[v.k]+(PHYSICAL_KEY_LABEL[v.k]?' / '+PHYSICAL_KEY_LABEL[v.k]:'')+'：'+v.name+' '+v.cost+(v.disabled?'（使用不可）':'')).join('\n');
   }
  }
  equip.hidden=tutorial||!getEquipment();if(!equip.hidden)showEquipmentInfo();two.hidden=mode!=='two'||!count;
  two.disabled=!Object.values(categories()).some(g=>Object.values(routesFor(g.def,buttons)).some(canOpen));
  if(session&&(two.hidden||two.disabled||session.actor!==commands.getAttribute('aria-label')))closeTwo();
  if(keyboardSession&&(!enabled||keyboardSession.actor!==commands.getAttribute('aria-label')||keyboardSession.group&&!Object.values(routesFor(keyboardSession.group.def,buttons)||{}).some(canOpen)))closeKeyboard();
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
  syncKeyboardHelp();
 }
 toggle.addEventListener('click',()=>{preference=currentMode()==='two'?'group':currentMode()==='group'?'list':'two';try{win.localStorage.setItem(KEY,preference)}catch{}sync();});
 media.addEventListener?.('change',requestSync);
 const observer=new win.MutationObserver(requestSync);
 if(main)observer.observe(main,{attributes:true,attributeFilter:['class']});observer.observe(doc.body,{attributes:true,attributeFilter:['class']});
 const start=doc.getElementById("start");if(start)observer.observe(start,{attributes:true,attributeFilter:["hidden","disabled"],childList:true,characterData:true,subtree:true});
 for(const b of buttons.values())observer.observe(b,{attributes:true,attributeFilter:['hidden','disabled','aria-label','class','title','data-reservation-block'],subtree:true,childList:true,characterData:true});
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
  ['stance',ui?.tutorial?null:doc.getElementById('mage-stance-open')],
  ['shift',doc.getElementById('shift')],
  ['reset',doc.getElementById('reset')]
 ];
 const label=(id,b)=>id==='wait'?'待機（ST回復）':['healItem','stunItem','grenadeItem','splashItem'].includes(id)?b.firstElementChild?.textContent?.trim()+' '+(b.querySelector('.command-cost-compact')?.textContent||''):id==='stance'?(b.firstElementChild?.textContent?.trim()||'構え'):(b.textContent.trim()||id);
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
return Object.freeze({DEFINITIONS,definitionIds,classify,gestureKind,routesFor,available,spreadLayout,keyboardGuideText,install,organizeSecondaryControls});
});
