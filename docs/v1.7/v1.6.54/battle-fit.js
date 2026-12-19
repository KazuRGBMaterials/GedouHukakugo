/** Reparent live nodes, never clone controls or attach a second battle controller. */
export function installCompactBattle(doc=document,win=window){
 const main=doc.getElementById('battle-main'),board=doc.getElementById('grid-viewport'),field=doc.getElementById('grid-playfield');
 if(!main||!board||!field||!win.matchMedia)return null;
 const mq=win.matchMedia('(min-width:0px)');
 const $=sel=>main.querySelector(sel);
 const tools=doc.createElement('div');tools.className='battle-compact-tools';
 const detail=doc.createElement('button'),interrupt=doc.createElement('button');
 for(const b of [detail,interrupt]){b.type='button';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','battle-compact-sheet');b.setAttribute('aria-expanded','false')}
 detail.textContent='詳細';interrupt.textContent='割込';interrupt.setAttribute('aria-label','割り込み');
 tools.append(interrupt,detail);$('.page-header')?.append(tools);
 const sheet=doc.createElement('dialog');sheet.className='battle-compact-sheet';sheet.id='battle-compact-sheet';sheet.setAttribute('aria-labelledby','battle-compact-title');
 const header=doc.createElement('header'),title=doc.createElement('strong'),close=doc.createElement('button'),contents=doc.createElement('div');
 title.id='battle-compact-title';title.textContent='戦闘の詳細';close.type='button';close.textContent='閉じる';contents.className='battle-compact-sheet-body';
 header.append(title,close);sheet.append(header,contents);main.append(sheet);
 const feedback=doc.createElement('p');feedback.className='battle-compact-inline-feedback';feedback.hidden=true;$('#grid-panel').append(feedback);
 const arena=$('.arena');
 const compactVitals=doc.createElement('section');compactVitals.className='battle-compact-vitals';compactVitals.hidden=true;
 compactVitals.setAttribute('aria-label','全キャラクターのHP');$('.grid-layout').before(compactVitals);
 let vitalsKey='';
 function vitals(){
  if(!on||!arena)return;
  const specs=[['player','ally','ally2','ally3'],['enemy','enemy2','enemy3','enemy4','enemy5','enemy6']];
  const teams=specs.map(team=>team.flatMap(side=>{
   const row=doc.getElementById(side+'-resources');
   if(!row||row.closest('.fighter')?.hidden)return [];
   const match=/HP\s+([\d.]+)\s*\/\s*([\d.]+)\s*·\s*スタミナ\s+([\d.]+)/.exec(row.textContent);
   if(!match)return [];
   const player=doc.getElementById(side+'-select'),opponent=doc.getElementById('battle-'+side+'-name');
   const name=(player||opponent)?.textContent.trim()||side;
   return [[side,name,...match.slice(1),player?.getAttribute('aria-pressed')==='true']];
  }));
  const key=JSON.stringify(teams);if(key===vitalsKey)return;vitalsKey=key;
  compactVitals.replaceChildren(...teams.map((entries,team)=>{
   const group=doc.createElement('div');group.className='compact-vitals-team';group.dataset.team=team?'enemy':'ally';
   group.setAttribute('aria-label',team?'敵':'味方');
   for(const [side,name,hp,max,st,active] of entries){
    const card=doc.createElement('div');card.className='compact-vitals-card';card.dataset.side=side;
    card.dataset.active=active;card.dataset.ko=Number(hp)===0;
    const label=doc.createElement('span');label.className='compact-vitals-name';label.textContent=name;
    const value=doc.createElement('span');value.className='compact-vitals-hp';const prefix=doc.createElement('span');prefix.className='compact-vitals-prefix';prefix.textContent='HP ';value.append(prefix,hp+'/'+max);
    const bar=doc.createElement('span');bar.className='compact-vitals-bar';bar.setAttribute('aria-hidden','true');
    bar.style.setProperty('--hp',Math.max(0,Math.min(100,Number(hp)/Math.max(1,Number(max))*100))+'%');
    card.title=name+'　HP '+hp+'/'+max+'　スタミナ '+st;
    card.append(label,value,bar);group.append(card);
   }
   return group;
  }));
 }
 const timeline=$('.timeline');
 const mini=doc.createElement('section');mini.className='battle-compact-belt';
 mini.setAttribute('aria-label','全キャラクターの行動ベルト');mini.hidden=true;
 main.insertBefore(mini,$('.commands'));
 const sides=['player','ally','ally2','ally3','enemy','enemy2','enemy3','enemy4','enemy5','enemy6'];
 let beltDraw=0,beltKey='';
 function drawBelt(){
  beltDraw=0;if(!on||!timeline)return;
  const axis=timeline.querySelector('#time-axis');
  const entries=sides.flatMap(side=>{
   const track=doc.getElementById(side+'-belt');if(!track||track.hidden||!track.children.length)return [];
   const label=doc.getElementById(side+'-belt-label')?.textContent.trim()||side;
   const hp=doc.getElementById(side+'-resources')?.textContent.match(/HP\s+([\d.]+)\s*\//);
   return [{side,track,label,ko:!!hp&&Number(hp[1])===0,active:track.classList.contains('party-belt')}];
  });
  const snap=track=>[...track.children].map(slot=>[slot.className,slot.textContent.trim(),slot.title]);
  const nextKey=JSON.stringify([axis&&snap(axis),entries.map(({side,track,label,ko,active})=>[side,label,ko,active,snap(track)])]);
  if(nextKey===beltKey)return;beltKey=nextKey;
  function rowFor(source,entry,repeat=false){
   const row=doc.createElement('div');row.className='compact-belt-row';
   if(entry){row.dataset.side=entry.side;row.dataset.team=entry.side.startsWith('enemy')?'enemy':'ally';row.dataset.active=entry.active;row.dataset.ko=entry.ko;}
   else{row.dataset.kind='枠';if(repeat){row.dataset.repeat='true';row.setAttribute('aria-hidden','true');}}
   const label=doc.createElement('span');label.className='compact-belt-label';
   label.textContent=entry?.label??'枠';label.title=label.textContent;
   if(entry?.ko)label.setAttribute('aria-label',entry.label+'（戦闘不能）');
   row.append(label);
   const beats=doc.createElement('div');beats.className='compact-belt-beats';
   const slotEls=[...source.children];beats.style.setProperty('--belt-columns',String(Math.max(1,slotEls.length)));
   for(const [i,slot] of slotEls.entries()){
    const beat=doc.createElement('span');beat.className='compact-belt-beat';
    for(const cls of ['yellow','blue','red','movement-slot','strike','imminent','interrupt-slot'])if(slot.classList.contains(cls))beat.classList.add(cls);
    const raw=slot.textContent.trim();beat.title=slot.title||raw;
    if(!entry)beat.textContent=raw;
    else{
     beat.textContent=raw.includes('★')?'★':raw.startsWith('待機')?'+':beat.classList.contains('movement-slot')?(raw.startsWith('跳')?'跳':'→'):raw.slice(0,1);
     if(/^[·–]$/.test(raw))beat.dataset.quiet='true';
     if(raw.includes('★'))beat.classList.add('mark');
    }
    if(i===0)beat.classList.add('next-slot');
    if(slot.title)beat.setAttribute('aria-label',slot.title);
    beats.append(beat);
   }
   row.append(beats);return row;
  }
  const split=entries.length>=5?Math.ceil(entries.length/2):entries.length;
  const result=doc.createDocumentFragment();
  for(const [col,group] of [entries.slice(0,split),entries.slice(split)].entries()){
   if(!group.length)continue;
   const block=doc.createElement('div');block.className='compact-belt-group';
   if(axis)block.append(rowFor(axis,null,col>0));
   for(const entry of group)block.append(rowFor(entry.track,entry));
   result.append(block);
  }
  mini.dataset.split=String(entries.length>=5);
  mini.replaceChildren(result);
 }
 function syncBelt(){if(on&&!beltDraw)beltDraw=win.requestAnimationFrame(drawBelt)}
 const sources=['#online-room','.arena','.timeline','.battle-settings','.feedback','.battle-notes:not(#online-room)','#grid-defeat','#interrupt-panel'];
 const moves=sources.map(s=>$(s)).filter(Boolean).map(el=>({el,marker:doc.createComment('battle-detail')}));
 const input=doc.getElementById('input-status');
 let anchor=null,on=false,frame=0,touch=null;
 // iOS older scroll engines do not fully enforce overscroll-behavior in an iframe.
 // Cancel document drags; preserve internal pan only while an allowed surface can scroll.
 doc.addEventListener('touchstart',ev=>{
  const t=ev.touches[0];touch=t?{x:t.clientX,y:t.clientY}:null;
 },{capture:true,passive:true});
 doc.addEventListener('touchmove',ev=>{
  if(!on||!ev.cancelable)return;
  const t=ev.touches[0],from=touch;if(!t||!from){ev.preventDefault();return}
  touch={x:t.clientX,y:t.clientY};
  const dx=from.x-touch.x,dy=from.y-touch.y,axis=Math.abs(dx)>Math.abs(dy)?'x':'y',delta=axis==='x'?dx:dy;
  const places=[...ev.composedPath()].filter(e=>e?.nodeType===1&&(e===board||e===sheet||e===commandSheet||commandSheet.open&&commandSheet.contains(e)||e.id==='grid-threat'||
     sheet.open&&sheet.contains(e)||e.closest?.('#battle-cutin')));
  const room=places.some(e=>{
   const style=win.getComputedStyle(e), vertical=axis==='y';
   if(!/(auto|scroll)/.test(vertical?style.overflowY:style.overflowX))return false;
   const pos=vertical?e.scrollTop:e.scrollLeft,end=(vertical?e.scrollHeight-e.clientHeight:e.scrollWidth-e.clientWidth);
   return end>1&&(delta>0?pos<end-1:delta<0?pos>1:true);
  });
  if(ev.touches.length!==1||!room)ev.preventDefault();
 },{capture:true,passive:false});
 function cleanup(){
  if(anchor){anchor.setAttribute('aria-expanded','false');if(on)anchor.focus({preventScroll:true});anchor=null}
 }
 function hide(){
  if(sheet.open){if(typeof sheet.close==='function')sheet.close();else{sheet.removeAttribute('open');cleanup()}}
 }
 function show(button,quick){
  if(!on||sheet.open)return;
  syncSnug();
  anchor=button;button.setAttribute('aria-expanded','true');
  if(typeof sheet.showModal==='function')sheet.showModal();else sheet.setAttribute('open','');
  if(quick){const panel=doc.getElementById('interrupt-panel');if(panel){panel.open=true;panel.scrollIntoView({block:'nearest'});panel.querySelector('summary')?.focus({preventScroll:true});}}
  else{sheet.scrollTop=0;close.focus({preventScroll:true})}
 }
 detail.onclick=()=>show(detail,false);interrupt.onclick=()=>show(interrupt,true);close.onclick=hide;
 sheet.addEventListener('close',cleanup);
 sheet.addEventListener('click',event=>{
  if(event.target!==sheet)return;const r=sheet.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)hide();
 });
 const commandPanel=$('#commands'), controls=$('.controls'), status=$('.battle-status'), plan=$('.grid-info'), result=$('#grid-result');
 const tray=doc.createElement('aside');tray.className='battle-snug-tray';tray.hidden=true;
 const skillButton=doc.createElement('button');skillButton.type='button';skillButton.className='battle-skill-menu';skillButton.textContent='技';
 const commandSheet=doc.createElement('dialog');commandSheet.className='battle-compact-sheet battle-skill-sheet';commandSheet.id='battle-skill-sheet';
 commandSheet.setAttribute('aria-label','戦闘の技');
 skillButton.setAttribute('aria-controls',commandSheet.id);skillButton.setAttribute('aria-haspopup','dialog');skillButton.setAttribute('aria-expanded','false');
 const cmdHead=doc.createElement('header'),cmdTitle=doc.createElement('strong'),cmdClose=doc.createElement('button');
 cmdTitle.textContent='戦闘の技';cmdClose.textContent='閉じる';cmdClose.type='button';cmdHead.append(cmdTitle,cmdClose);commandSheet.append(cmdHead);
 const controlsExtra=doc.createElement('div');controlsExtra.className='battle-snug-extra';
 const resetNodes=[$('#shift'),$('#reset')].filter(Boolean);
 const menuMoves=[
   [commandPanel,commandSheet],[status,tray],[compactVitals,tray],[mini,tray],[controls,tray],
   [plan,contents],[result,contents],[feedback,contents],...resetNodes.map(e=>[e,controlsExtra])
 ].filter(([el])=>el).map(([el,parent])=>({el,parent,marker:doc.createComment('fit-anchor')}));
 contents.append(controlsExtra);
 main.append(tray,commandSheet);controls.append(skillButton);
 let snug=false;
 const snugViewport=win.matchMedia('(max-height:335px),(max-width:359px) and (max-height:425px)');
 function closeCommands(){if(commandSheet.open){if(commandSheet.close)commandSheet.close();else commandSheet.removeAttribute('open')};skillButton.setAttribute('aria-expanded','false')}
 cmdClose.onclick=closeCommands;commandSheet.addEventListener('close',()=>skillButton.setAttribute('aria-expanded','false'));
 skillButton.onclick=()=>{syncSnug(true);if(!snug||commandSheet.open)return;skillButton.setAttribute('aria-expanded','true');if(commandSheet.showModal)commandSheet.showModal();else commandSheet.setAttribute('open','');commandSheet.scrollTop=0;cmdClose.focus({preventScroll:true})};
 doc.addEventListener('gedou-command-reserved',()=>{if(commandSheet.open)win.queueMicrotask(closeCommands)});
 commandSheet.addEventListener('click',event=>{if(event.target!==commandSheet)return;const r=commandSheet.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeCommands()});
 function syncSnug(fromTap=false){
  // Measure the battle iframe itself; the outer Safari chrome and safe areas can shrink it.
  // WebKit can defer an iframe window resize after its outer box has moved.
  let w=win.innerWidth,h=win.innerHeight;
  try{const r=win.frameElement?.getBoundingClientRect();if(r?.width&&r?.height){w=Math.min(w,r.width);h=Math.min(h,r.height);}}catch{}
  const next=on&&(snugViewport.matches||h<=335||w<360&&h<=425||(fromTap&&!!skillButton.getClientRects().length));
  if(next===snug)return;
  snug=next;main.classList.toggle('battle-snug',snug);tray.hidden=!snug;controlsExtra.hidden=!snug;
  if(snug){for(const {el,parent,marker} of menuMoves){el.before(marker);parent.append(el)}}
  else{closeCommands();for(const {el,marker} of menuMoves)if(marker.parentNode)marker.replaceWith(el)}
 }
 controlsExtra.hidden=true;
 let artViewport='',artScale=1;
 function size(){
  syncSnug();
  if(!on||!board.clientHeight)return;
  const rowCount=Number(field.style.getPropertyValue('--grid-rows'))||5;
  const colCount=Number(field.style.getPropertyValue('--grid-columns'))||5;
  // Standard boards fit. Very wide custom boards keep minimum tap size and pan inside the board only.
  const width=board.clientWidth,height=Math.max(1,Math.floor(Math.min((board.clientHeight-2)/rowCount,width/colCount,110)));
  // The board can reflow when a fighter falls or the restart UI appears.
  // Keep sprite scale keyed to the actual screen, not transient battle controls.
  let screenW=win.innerWidth,screenH=win.innerHeight;
  try{
   const outer=win.top;
   screenW=outer.visualViewport?.width||outer.innerWidth;
   screenH=outer.visualViewport?.height||outer.innerHeight;
  }catch{}
  const artKey=[Math.round(screenW),Math.round(screenH),rowCount,colCount].join(':');
  if(artViewport!==artKey){artViewport=artKey;artScale=Math.max(.28,Math.min(1.35,height/52));}
  field.style.width=width+'px';
  field.style.setProperty('--compact-cell',height+'px');
  field.style.setProperty('--compact-actor-scale',artScale.toFixed(3));
 }
 const refresh=()=>{win.cancelAnimationFrame(frame);frame=win.requestAnimationFrame(size)};
 function update(){
  const toggle=doc.body.classList.contains('grid-mode')&&!doc.body.classList.contains('online-lobby')&&mq.matches;
  if(toggle===on){refresh();return;}
  on=toggle;doc.body.classList.toggle('battle-compact',on);
  feedback.hidden=!on;compactVitals.hidden=!on;mini.hidden=!on;if(on){vitals();syncBelt();}feedback.textContent=input?.textContent||'';
  if(on){for(const {el,marker} of moves){el.before(marker);contents.append(el)};if(input)input.hidden=true;}
  else{
   syncSnug();hide();if(beltDraw){win.cancelAnimationFrame(beltDraw);beltDraw=0;}for(const {el,marker} of moves)if(marker.parentNode)marker.replaceWith(el);
   if(input)input.hidden=false;
   artViewport='';field.style.removeProperty('width');field.style.removeProperty('--compact-cell');field.style.removeProperty('--compact-actor-scale');
  }
  refresh();
 }
 mq.addEventListener?.('change',update);
 snugViewport.addEventListener?.('change',()=>{syncSnug();refresh();});
 win.addEventListener('resize',refresh);
 try{
  const iframe=win.frameElement, outer=iframe?.ownerDocument.defaultView;
  if(outer){
   const observer=outer.ResizeObserver?new outer.ResizeObserver(refresh):null;
   observer?.observe(iframe);outer.addEventListener('resize',refresh,{passive:true});
   outer.visualViewport?.addEventListener('resize',refresh,{passive:true});
   win.addEventListener('pagehide',()=>{observer?.disconnect();outer.removeEventListener('resize',refresh);outer.visualViewport?.removeEventListener('resize',refresh);},{once:true});
  }
 }catch{}
 if(win.ResizeObserver)new win.ResizeObserver(refresh).observe(board);
 if(win.MutationObserver){
  new win.MutationObserver(update).observe(doc.body,{attributes:true,attributeFilter:['class']});
  if(timeline)new win.MutationObserver(syncBelt).observe(timeline,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden','title']});
  new win.MutationObserver(refresh).observe(field,{attributes:true,attributeFilter:['data-expanded']});
  const liveVitals=new win.MutationObserver(vitals);if(arena)liveVitals.observe(arena,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed','hidden']});
  if(input)new win.MutationObserver(()=>{feedback.textContent=input.textContent}).observe(input,{childList:true,subtree:true,characterData:true});
 }
 update();
 return {update};
}
if(typeof document!=='undefined')installCompactBattle();
