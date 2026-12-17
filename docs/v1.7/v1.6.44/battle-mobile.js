/** Reparent live nodes, never clone controls or attach a second battle controller. */
export function installCompactBattle(doc=document,win=window){
 const main=doc.getElementById('battle-main'),board=doc.getElementById('grid-viewport'),field=doc.getElementById('grid-playfield');
 if(!main||!board||!field||!win.matchMedia)return null;
 const mq=win.matchMedia('(max-width:600px),(orientation:landscape) and (max-height:530px)');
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
 const compactVitals=doc.createElement('p');compactVitals.className='battle-compact-vitals';compactVitals.hidden=true;$('.grid-layout').before(compactVitals);
 function vitals(){
  const pick=$('.party-select[aria-pressed=true]'),key=pick?.id.replace(/-select$/,'')||'player';
  const row=doc.getElementById(key+'-resources');
  const value=row?.textContent.match(/HP\s+[^·]+·\s*スタミナ\s+[\d.]+/)?.[0]?.trim();
  const name=pick?.textContent?.trim()||'味方';
  const result=value?name+'　'+value:'';
  if(result!==compactVitals.textContent)compactVitals.textContent=result;
 }
 const sources=['#online-room','.arena','.timeline','.battle-settings','.feedback','.battle-notes:not(#online-room)','#grid-defeat','#interrupt-panel'];
 const moves=sources.map(s=>$(s)).filter(Boolean).map(el=>({el,marker:doc.createComment('battle-detail')}));
 const input=doc.getElementById('input-status');
 let anchor=null,on=false,frame=0;
 function cleanup(){
  if(anchor){anchor.setAttribute('aria-expanded','false');if(on)anchor.focus({preventScroll:true});anchor=null}
 }
 function hide(){
  if(sheet.open){if(typeof sheet.close==='function')sheet.close();else{sheet.removeAttribute('open');cleanup()}}
 }
 function show(button,quick){
  if(!on||sheet.open)return;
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
 function size(){
  if(!on||!board.clientHeight)return;
  const rowCount=Number(field.style.getPropertyValue('--grid-rows'))||5;
  const colCount=Number(field.style.getPropertyValue('--grid-columns'))||5;
  // Standard boards fit. Very wide custom boards keep minimum tap size and pan inside the board only.
  const width=Math.max(board.clientWidth,colCount*29),height=Math.max(23,Math.min(66,Math.floor(board.clientHeight/rowCount)));
  const scale=Math.max(.54,Math.min(.9,height/52));
  field.style.width=width+'px';
  field.style.setProperty('--compact-cell',height+'px');
  field.style.setProperty('--compact-actor-scale',scale.toFixed(3));
 }
 const refresh=()=>{win.cancelAnimationFrame(frame);frame=win.requestAnimationFrame(size)};
 function update(){
  const toggle=doc.body.classList.contains('grid-mode')&&!doc.body.classList.contains('online-lobby')&&mq.matches;
  if(toggle===on)return;
  on=toggle;doc.body.classList.toggle('battle-compact',on);
  feedback.hidden=!on;compactVitals.hidden=!on;if(on)vitals();feedback.textContent=input?.textContent||'';
  if(on){for(const {el,marker} of moves){el.before(marker);contents.append(el)};if(input)input.hidden=true;}
  else{
   hide();for(const {el,marker} of moves)if(marker.parentNode)marker.replaceWith(el);
   if(input)input.hidden=false;
   field.style.removeProperty('width');field.style.removeProperty('--compact-cell');field.style.removeProperty('--compact-actor-scale');
  }
  refresh();
 }
 mq.addEventListener?.('change',update);
 win.addEventListener('resize',refresh);
 if(win.ResizeObserver)new win.ResizeObserver(refresh).observe(board);
 if(win.MutationObserver){
  new win.MutationObserver(update).observe(doc.body,{attributes:true,attributeFilter:['class']});
  new win.MutationObserver(refresh).observe(field,{attributes:true,attributeFilter:['data-expanded']});
  const liveVitals=new win.MutationObserver(vitals);const arena=$('.arena');if(arena)liveVitals.observe(arena,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']});
  if(input)new win.MutationObserver(()=>{feedback.textContent=input.textContent}).observe(input,{childList:true,subtree:true,characterData:true});
 }
 update();
 return {update};
}
if(typeof document!=='undefined')installCompactBattle();
