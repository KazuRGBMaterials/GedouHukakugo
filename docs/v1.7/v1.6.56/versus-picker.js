/* Face-grid presentation for versus. Legacy selects remain the sole roster source. */
export function createVersusPicker(root,groups){
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const seats=node('div','vp-seats'),body=node('div','vp-layout'),preview=node('aside','vp-preview'),name=node('h2','vp-current'),figure=node('div','vp-art'),status=node('p','vp-note'),catalog=node('div','vp-catalog'),filter=node('input','vp-search');
 filter.type='search';filter.placeholder='キャラクター名で探す';filter.setAttribute('aria-label','キャラクター名で探す');
 seats.setAttribute('aria-label','選択する対戦枠');status.setAttribute('aria-live','polite');
 preview.append(name,figure,status);body.append(preview,catalog);root.append(seats,filter,body);
 const deps=globalThis.GedouBattleDeps,studio=globalThis.GedouPortraitStudio;
 const baseIds={'メイジ':'mage-base-1','レイン':'rain-base-1','ロザ':'roza-base-1','那由多':'nayuta-base-1'};
 // Use the existing authored battle renderer, including its separated weapon layers.
 // The picker does not need to preload attack/victory clips.
 const renderWindow={fetch:window.fetch.bind(window),Image:window.Image,performance:window.performance,
  requestIdleCallback:()=>0,setTimeout:window.setTimeout.bind(window),clearTimeout:window.clearTimeout.bind(window),
  requestAnimationFrame:window.requestAnimationFrame.bind(window),cancelAnimationFrame:window.cancelAnimationFrame.bind(window)};
 const deck=deps?.createBattleSpriteDeck(document,renderWindow);
 const sprites=new Map(),buttons=new Map(),sections=[];
 let records=[],active='',scope='',shown='',seatKey='';
 function sprite(box,who,full){
  const img=node('img','vp-fallback');img.alt='';img.decoding='async';img.src=deps?.standingUrl(who)||'';
  box.append(img);
  if(!deck)return;
  const pose=full&&['ヘルオル','レイン'].includes(who)?{x:1,y:0}:{x:0,y:1};
  deck.update(box,{enabled:true,name:who,heading:pose,reduced:true});
 }
 const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){const who=sprites.get(e.target);if(who){sprite(e.target,who,false);sprites.delete(e.target)}io.unobserve(e.target)}
 },{rootMargin:'140px'}):null;
 for(const [group,names] of groups){
  const section=node('section','vp-group'),heading=node('h3','',group),grid=node('div','vp-grid');section.append(heading,grid);catalog.append(section);sections.push({section,grid});
  for(const who of names){
   const btn=node('button','vp-card'),face=node('span','vp-face'),caption=node('span','vp-caption',who);btn.type='button';btn.setAttribute('aria-label',who+'を選ぶ');btn.append(face,caption);
   if(!(baseIds[who]&&studio?.render(face,baseIds[who],who,{lazy:true}))){
    face.classList.add('vp-sprite-face');if(io){sprites.set(face,who);io.observe(face)}else sprite(face,who,false);
   }
   btn.onclick=()=>{
    const record=records.find(r=>r.id===active);
    if(!record||record.select.disabled)return;
    if(record.select.value!==who){record.select.value=who;record.select.dispatchEvent(new Event('change',{bubbles:true}));}
    draw();
   };
   grid.append(btn);buttons.set(who,btn);
  }
 }
 filter.oninput=()=>{
  const q=filter.value.normalize('NFKC').toLowerCase().trim();
  for(const [who,b] of buttons)b.hidden=!!q&&!who.normalize('NFKC').toLowerCase().includes(q);
  for(const {section,grid} of sections)section.hidden=Array.from(grid.children).every(b=>b.hidden);
 };
 function draw(){
  const record=records.find(r=>r.id===active),who=record?.select.value||'';
  const key=JSON.stringify(records.map(r=>[r.id,r.label,r.select.value,r.select.disabled,active===r.id]));
  if(key!==seatKey){
   seatKey=key;seats.replaceChildren(...records.map(r=>{
    const b=node('button','vp-seat');b.type='button';b.append(node('small','',r.label),node('strong','',r.select.value));
    b.setAttribute('aria-pressed',String(r.id===active));b.setAttribute('aria-label',r.label+' '+r.select.value+'を表示');
    if(r.select.disabled)b.dataset.readonly='true';
    b.onclick=()=>{active=r.id;draw()};return b;
   }));
  }
  if(shown!==who){
   shown=who;deck?.update(figure,{enabled:false});figure.replaceChildren();figure.removeAttribute('data-authored');
   // Keep preview node identity separate from old renderer canvases.
   const fresh=node('div','vp-art-sprite');figure.append(fresh);if(who)sprite(fresh,who,true);
   name.textContent=who||'キャラクター選択';
  }
  status.textContent=record?.select.disabled?'この枠は他の参加者の設定です。':record?'顔グラをタップして '+record.label+' を変更':'対戦枠を選択してください。';
  for(const [v,b] of buttons){b.setAttribute('aria-pressed',String(v===who));b.disabled=!record||record.select.disabled;}
 }
 function sync(next,newScope){
  records=next;
  if(scope!==newScope){active='';scope=newScope;seatKey='';}
  root.hidden=!records.length;
  if(!records.length)return;
  if(!records.some(r=>r.id===active))active=records.find(r=>!r.select.disabled)?.id||records[0].id;
  draw();
 }
 return {sync};
}
