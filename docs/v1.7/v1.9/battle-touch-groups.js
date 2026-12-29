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
const KEY='gedou.battle-touch-groups.v1';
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
function install({commands,buttons,header,tutorial=false,win=window}){
 if(!commands||!buttons||!header||commands.dataset.gestureInstalled)return null;
 commands.dataset.gestureInstalled='true';
 const doc=commands.ownerDocument,media=win.matchMedia('(pointer:coarse), (max-width:600px)');
 let preference=null;
 try{const value=win.localStorage.getItem(KEY);if(value==='group'||value==='list')preference=value;}catch{}
 const activeMode=()=>preference?preference==='group':media.matches&&!tutorial;
 const toggle=doc.createElement('button');toggle.type='button';toggle.className='battle-gesture-toggle';toggle.hidden=true;
 toggle.setAttribute('aria-label','戦闘コマンドのフリック表示切替');
 header.append(toggle);
 const groups=[];let scheduled=0;
 function requestSync(){if(!scheduled)scheduled=win.requestAnimationFrame(()=>{scheduled=0;sync();});}
 function activate(group,kind,actor){
  if(!kind||!activeMode()||group.card.hidden||!group.card.isConnected||commands.getAttribute('aria-label')!==actor)return false;
  const live=routesFor(group.def,buttons),b=available(live,kind);
  if(!b||!group.card.getClientRects().length)return false;
  b.click();return true;
 }
 for(const def of DEFINITIONS){
  if(!buttons.has(def.down)||!DIRECTIONS.slice(1).some(k=>buttons.has(def[k])))continue;
  const card=doc.createElement('button');card.type='button';card.className='battle-gesture-group';card.hidden=true;
  card.dataset.gestureGroup=def.key;
  const cap=doc.createElement('span');cap.className='gesture-group-heading';cap.textContent=def.label;
  const body=doc.createElement('span');body.className='gesture-group-options';card.append(cap,body);
  const group={def,card,body,routes:null,key:'',gesture:null,ignoreClickUntil:0};
  groups.push(group);
  const anchor=buttons.get(def.down);commands.insertBefore(card,anchor);
  card.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||card.disabled||card.hidden)return;
   group.gesture={id:e.pointerId,x:e.clientX,y:e.clientY,actor:commands.getAttribute('aria-label')};
   try{card.setPointerCapture(e.pointerId)}catch{}
   e.preventDefault();card.dataset.gesturePressed='true';showWheel(group,e.clientX,e.clientY);
  });
  card.addEventListener('pointermove',e=>{
   const g=group.gesture;if(!g||g.id!==e.pointerId)return;
   const kind=gestureKind(group.def,e.clientX-g.x,e.clientY-g.y);
   if(kind){card.dataset.gesturePreview=kind;if(group.wheel)group.wheel.dataset.gesturePreview=kind;}else{delete card.dataset.gesturePreview;if(group.wheel)delete group.wheel.dataset.gesturePreview;}
  });
  function cancel(){
   if(group.gesture)group.ignoreClickUntil=Date.now()+600;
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
   // Keyboard users can switch to the individual buttons; a gentle touch never reserves a skill.
   if(e.detail===0){preference='list';try{win.localStorage.setItem(KEY,preference)}catch{}sync();buttons.get(group.def.down)?.focus?.({preventScroll:true});}
  });
  win.addEventListener('gedou-viewport-reset',cancel);
 }
 function showWheel(group,x,y){
  group.wheel?.remove();const live=routesFor(group.def,buttons);if(!live)return;
  const wheel=doc.createElement('div');wheel.className='battle-gesture-wheel';wheel.setAttribute('aria-hidden','true');
  const dialog=commands.closest('dialog[open]');const bounds=dialog?.getBoundingClientRect()||{left:0,top:0,right:win.innerWidth,bottom:win.innerHeight,width:win.innerWidth,height:win.innerHeight};
  const cw=Math.max(90,Math.min(252,bounds.width-10)),ch=Math.max(70,Math.min(186,bounds.height-10));
  const cx=Math.max(bounds.left+cw/2+5,Math.min(bounds.right-cw/2-5,x)),cy=Math.max(bounds.top+ch/2+5,Math.min(bounds.bottom-ch/2-5,y));
  wheel.style.width=cw+'px';wheel.style.height=ch+'px';wheel.style.left=(cx-cw/2)+'px';wheel.style.top=(cy-ch/2)+'px';
  const center=doc.createElement('div');center.className='gesture-wheel-center';center.textContent=group.def.label+'\n動かさず離すと取消';wheel.append(center);
  for(const k of DIRECTIONS){const b=live[k];if(!b)continue;const line=doc.createElement('div');line.className='gesture-wheel-option '+(['yellow','blue','red'].find(c=>b.classList.contains(c))||'');line.dataset.direction=k;line.dataset.unavailable=String(b.disabled);
   const row=doc.createElement('span');row.className='gesture-wheel-icon';const arrow=doc.createElement('b');arrow.textContent=GLYPH[k];row.append(arrow,makeIcon(doc,group.def[k]));
   const name=doc.createElement('span');name.className='gesture-wheel-name';name.textContent=displayName(b);
   line.append(row,name);wheel.append(line);
  }
  const parent=dialog||doc.body;parent.append(wheel);group.wheel=wheel;
 }
 function displayName(b){return b.querySelector('.command-name')?.textContent?.trim()||b.firstElementChild?.textContent?.trim()||b.textContent.trim();}
 function shortName(name,id){const replacements={'通常攻撃':'攻撃','ジャンプ斬り':'跳斬','ジャンプ':'跳躍','力溜め':'溜め','バリア開放':'開放','バリア装置':'開放','緊急回避':'緊急','高域バリア':'高域','磁力引き寄せ':'引寄','磁力排斥':'排斥','コアショット':'コア','コアショット改':'コア','リップルレーザー':'波レーザー'};return replacements[name]||([...name].length>4?[...name].slice(0,3).join('')+'…':name);}

 function sync(){
  const enabled=activeMode();let count=0,possible=0;
  for(const g of groups){
   const live=routesFor(g.def,buttons);if(live)possible++;
   const use=!!live&&enabled;
   g.routes=use?live:null;
   for(const k of DIRECTIONS){const b=buttons.get(g.def[k]);if(b){if(use&&live[k]===b)b.dataset.gestureMember='true';else delete b.dataset.gestureMember;}}
   g.card.hidden=!use;
   if(!use){g.key='';g.wheel?.remove();g.wheel=null;g.gesture=null;continue;}count++;
   const state=DIRECTIONS.filter(k=>live[k]).map(k=>{
    const b=live[k];return {k,id:g.def[k],name:displayName(b),color:['yellow','blue','red'].find(c=>b.classList.contains(c))||'',disabled:b.disabled,detail:b.getAttribute('aria-label')||'',cost:b.querySelector('.command-cost-compact')?.textContent||''};
   });
   const key=JSON.stringify(state);
   g.card.disabled=!state.some(v=>!v.disabled);
   if(g.gesture&&(g.card.disabled||g.gesture.actor!==commands.getAttribute('aria-label'))){g.wheel?.remove();g.wheel=null;g.gesture=null;g.ignoreClickUntil=Date.now()+600;}
   if(key!==g.key){
    g.key=key;g.body.replaceChildren();
    for(const item of state){
     const line=doc.createElement('span');line.className='gesture-option '+item.color;line.dataset.direction=item.k;line.dataset.unavailable=String(item.disabled);
     const row=doc.createElement('span');row.className='gesture-icon-row';
     const arrow=doc.createElement('b');arrow.className='gesture-arrow';arrow.textContent=GLYPH[item.k];
     const icon=makeIcon(doc,item.id);row.append(arrow,icon);
     const name=doc.createElement('span');name.className='gesture-name';name.textContent=shortName(item.name,item.id);
     line.append(row,name);g.body.append(line);
    }
    g.card.setAttribute('aria-label',g.def.label+'：'+state.map(v=>WORD[v.k]+' '+v.detail+(v.disabled?' 使用不可':'')).join('、'));
    g.card.title=state.map(v=>WORD[v.k]+'：'+v.name+' '+v.cost+(v.disabled?'（使用不可）':'')).join('\n');
   }
  }
  commands.dataset.gestureLayout=count?'true':'false';
  const compact=doc.body.classList.contains('battle-compact');
  const visible=[...commands.children].filter(b=>b.tagName==='BUTTON'&&!b.hidden&&b.dataset.gestureMember!=='true'&&(!compact||b.dataset.backCommand!=='true')).length;
  commands.dataset.gestureRows=String(Math.max(1,Math.min(2,Math.ceil(visible/3))));
  toggle.hidden=!possible;
  toggle.textContent=enabled?'操作：通常一覧へ':'操作：フリックへ';
  toggle.title=enabled?'すべての技を個別ボタンで表示':'類似する技をまとめてフリック操作';
  toggle.setAttribute('aria-pressed',String(enabled));
 }
 toggle.addEventListener('click',()=>{preference=activeMode()?'list':'group';try{win.localStorage.setItem(KEY,preference)}catch{}sync();});
 media.addEventListener?.('change',requestSync);
 const observer=new win.MutationObserver(requestSync);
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
  pairs.push([original,p,id]);original.dataset.backCommand='true';section.append(p);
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
return Object.freeze({DEFINITIONS,classify,gestureKind,routesFor,available,install,organizeSecondaryControls});
});
