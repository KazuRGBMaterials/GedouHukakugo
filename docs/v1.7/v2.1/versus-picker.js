/* Face-grid presentation for versus. Legacy selects remain the sole roster source. */
// Authored canvases have a common foot anchor, not a common head position.
// Measure the painted alpha bounds instead of zooming into a fixed canvas coordinate.
export function spriteCrop(pixels,w,h,full){
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pixels[(y*w+x)*4+3]>32){
  x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
 }
 if(x1<x0||y1<y0)return null;
 const bw=x1-x0+1,bh=y1-y0+1;
 if(full)return {x:x0,y:y0,w:bw,h:bh};
 // Find the actual horizontal center of the upper silhouette (including ears/hair).
 const depth=Math.max(4,Math.round(bh*.34));let weight=0,sum=0;
 for(let y=y0;y<=Math.min(y1,y0+depth);y++)for(let x=x0;x<=x1;x++){
  const a=pixels[(y*w+x)*4+3];if(a>32){sum+=a*x;weight+=a}
 }
 const center=weight?sum/weight:(x0+x1)/2;
 const side=Math.min(w,h,Math.max(20,Math.round(bh*.54),Math.round(Math.min(bw,bh)*.54)));
 const x=Math.max(0,Math.min(w-side,Math.round(center-side/2)));
 const y=Math.max(0,Math.min(h-side,y0-Math.round(side*.05)));
 return {x,y,w:side,h:side};
}

export function createVersusPicker(root,groups){
 const node=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const seats=node('div','vp-seats'),body=node('div','vp-layout'),preview=node('aside','vp-preview'),name=node('h2','vp-current'),figure=node('div','vp-art'),status=node('p','vp-note'),catalog=node('div','vp-catalog'),filter=node('input','vp-search');
 filter.type='search';filter.placeholder='キャラクター名で探す';filter.setAttribute('aria-label','キャラクター名で探す');
 seats.setAttribute('aria-label','選択する対戦枠');status.setAttribute('aria-live','polite');
 const sub=node('div','vp-suboptions'),variantToggle=node('button','vp-variant-toggle'),variantList=node('div','vp-variant-list'),powerLabel=node('label','vp-power-label','強さ'),powerSelect=node('select','vp-power-select'),powerNote=node('small','vp-power-note');
 variantToggle.type='button';variantToggle.setAttribute('aria-expanded','false');variantToggle.setAttribute('aria-label','キャラクターのバージョンを切り替える');
 variantList.setAttribute('role','group');variantList.setAttribute('aria-label','バージョン選択');variantList.hidden=true;
 powerSelect.setAttribute('aria-label','キャラクターの強さ');powerLabel.append(powerSelect);sub.append(variantToggle,variantList,powerLabel,powerNote);
 preview.append(name,figure,status,sub);body.append(preview,catalog);root.append(seats,filter,body);
 const deps=globalThis.GedouBattleDeps,studio=globalThis.GedouPortraitStudio;
 const standing={
  'レイン':'./rain-bun/versus-standing.webp?v=1226',
  'メイジ':'../v1.6.25/cutin-assets/mage/standing.jpg',
  'ロザ':'../v1.6.25/cutin-assets/roza/standing.jpg',
  '那由多':'../v1.6.25/cutin-assets/nayuta/standing.webp'
 };
 const baseIds={'メイジ':'mage-base-1','レイン':'rain-base-1','ロザ':'roza-base-1','那由多':'nayuta-base-1'};
 // Use the existing authored battle renderer, including its separated weapon layers.
 // The picker does not need to preload attack/victory clips.
 const renderWindow={fetch:window.fetch.bind(window),Image:window.Image,performance:window.performance,
  requestIdleCallback:()=>0,setTimeout:window.setTimeout.bind(window),clearTimeout:window.clearTimeout.bind(window),
  requestAnimationFrame:window.requestAnimationFrame.bind(window),cancelAnimationFrame:window.cancelAnimationFrame.bind(window)};
 const deck=deps?.createBattleSpriteDeck(document,renderWindow);
 const sprites=new Map(),buttons=new Map(),sections=[];
 let records=[],active='',scope='',shown='',seatKey='',variantOpen=false,subKey='';
 function cropCanvas(box,full){
  const source=box.querySelector?.('canvas.authored-battle-sprite');
  if(!source||source.hidden||box.dataset.authored!=='true')return false;
  try{
   const ctx=source.getContext('2d',{willReadFrequently:true});
   const r=spriteCrop(ctx.getImageData(0,0,source.width,source.height).data,source.width,source.height,full);
   if(!r)return false;
   let out=box.querySelector('canvas.vp-crop');
   if(!out){out=node('canvas','vp-crop');out.setAttribute('aria-hidden','true');box.append(out);}
   out.width=full?220:112;out.height=full?280:112;
   const oc=out.getContext('2d');const scale=full?Math.min(out.width*.93/r.w,out.height*.94/r.h):out.width/r.w;
   const dw=r.w*scale,dh=r.h*scale;
   oc.imageSmoothingEnabled=true;
   oc.drawImage(source,r.x,r.y,r.w,r.h,(out.width-dw)/2,(out.height-dh)/2,dw,dh);
   box.dataset.cropped='true';return true;
  }catch{return false;}
 }
 function sprite(box,who,full){
  const img=node('img','vp-fallback');img.alt='';img.decoding='async';
  const bountyNames=['災厄の懐刀','ワガハイ','パウロ','鉄牙のガルド','灰掌のヴァルク','蒼眼のリゼル','錆王のバルグ'];
  const portrait=bountyNames.includes(who)?globalThis.GedouDetailedCombatArt?.portrait(who,full?'bust':'face',{nonBattle:true}):null;
  if(portrait?.src){img.className=full?'vp-standing':'vp-fallback';img.src=portrait.src;img.onerror=()=>{img.remove();renderSprite(box,who,full);};box.append(img);return;}
  // Verified standing illustrations: Roza with his sword; Mage and Nayuta fight without a physical weapon.
  if(full&&standing[who]){
   img.className='vp-standing';img.src=new URL(standing[who],import.meta.url).href;
   img.onerror=()=>{img.remove();renderSprite(box,who,true);};box.append(img);return;
  }
  renderSprite(box,who,full);
 }
 function renderSprite(box,who,full){
  const img=node('img','vp-fallback');img.alt='';img.decoding='async';
  if(full&&who==='レイン'){
   img.src=new URL('./rain-bun/core.webp',import.meta.url).href;
   img.classList.add('vp-loading');window.setTimeout(()=>img.classList.remove('vp-loading'),5000);
  }else img.src=deps?.standingUrl(who)||'';
  box.append(img);
  if(!deck)return;
  const pose=full&&['ヘルオル','レイン'].includes(who)?{x:1,y:0}:{x:0,y:1};
  const observer=typeof MutationObserver==='function'?new MutationObserver(()=>{
   if(cropCanvas(box,full))observer.disconnect();
  }):null;
  observer?.observe(box,{attributes:true,attributeFilter:['data-authored','data-authored-frame']});
  deck.update(box,{enabled:true,name:who,heading:pose,reduced:true});
  if(cropCanvas(box,full))observer?.disconnect();
  // Never keep observers for an unsupported fallback actor indefinitely.
  if(observer)window.setTimeout(()=>observer.disconnect(),12000);
 }

 const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){const who=sprites.get(e.target);if(who){sprite(e.target,who,false);sprites.delete(e.target)}io.unobserve(e.target)}
 },{rootMargin:'140px'}):null;
 for(const [group,names] of groups){
  const section=node('section','vp-group'),heading=node('h3','',group),grid=node('div','vp-grid');section.append(heading,grid);catalog.append(section);sections.push({section,grid});
  for(const who of names){
   const btn=node('button','vp-card'),face=node('span','vp-face'),caption=node('span','vp-caption',who);btn.type='button';btn.setAttribute('aria-label',who+'を選ぶ');btn.append(face,caption);
   if(who==='ランダム'){face.textContent='？';face.style.cssText='display:grid;place-items:center;font-size:2.4em;font-weight:bold';}
   else if(!(baseIds[who]&&studio?.render(face,baseIds[who],who,{lazy:true}))){
    face.classList.add('vp-sprite-face');if(io){sprites.set(face,who);io.observe(face)}else sprite(face,who,false);
   }
   btn.onclick=()=>{
    const record=records.find(r=>r.id===active);
    if(!record||record.select.disabled)return;
    if(record.select.value!==who){variantOpen=false;record.select.value=who;record.select.dispatchEvent(new Event('change',{bubbles:true}));}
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
  const selectedVariant=who?record?.getVariant?.(who):null,variants=record?.variantChoices?.(who)||[];
  const selectedPower=who?record?.getPower?.(who):null,powers=record?.powerChoices?.(who)||[];
  const variantLabel=variants.find(x=>x[0]===selectedVariant)?.[1]||'';
  const key=JSON.stringify(records.map(r=>[r.id,r.label,r.select.value,r.select.disabled,active===r.id,r.getVariant?.(r.select.value),r.getPower?.(r.select.value)]));
  if(key!==seatKey){
   seatKey=key;seats.replaceChildren(...records.map(r=>{
    const b=node('button','vp-seat');b.type='button';const v=r.variantChoices?.(r.select.value)?.find(x=>x[0]===r.getVariant?.(r.select.value));b.append(node('small','',r.label),node('strong','',r.select.value));if(v)b.append(node('small','vp-seat-variant',v[1]));
    b.setAttribute('aria-pressed',String(r.id===active));b.setAttribute('aria-label',r.label+' '+r.select.value+'を表示');
    if(r.select.disabled)b.dataset.readonly='true';
    b.onclick=e=>{if(active!==r.id)variantOpen=false;active=r.id;draw();if(e.detail===0)seats.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});};return b;
   }));
  }
  if(shown!==who){
   shown=who;deck?.update(figure,{enabled:false});figure.replaceChildren();figure.removeAttribute('data-authored');
   // Keep preview node identity separate from old renderer canvases.
   const fresh=node('div','vp-art-sprite');figure.append(fresh);if(who==='ランダム'){fresh.textContent='？';fresh.style.cssText='display:grid;place-items:center;font-size:5em;font-weight:bold';}else if(who)sprite(fresh,who,true);
   name.textContent=who||'キャラクター選択';
  }
  name.textContent=who?(variantLabel?who+'｜'+variantLabel:who):'キャラクター選択';
  status.textContent=who==='ランダム'&&!record?.select.disabled?'対戦開始時にキャラクターを抽選します。':record?.select.disabled?'この枠は他の参加者の設定です。':record?'顔グラをタップして '+record.label+' を変更':'対戦枠を選択してください。';
  for(const [v,b] of buttons){b.setAttribute('aria-pressed',String(v===who));b.disabled=!record||record.select.disabled;}
  sub.hidden=!variants.length&&!powers.length;
  variantToggle.hidden=variants.length<2;variantToggle.disabled=!record||record.select.disabled;
  variantToggle.textContent='バージョン：'+(variantLabel||'標準')+' ▾';
  variantToggle.setAttribute('aria-expanded',String(variantOpen&&variants.length>1));
  variantList.hidden=!variantOpen||variants.length<2;
  const sk=JSON.stringify([active,who,variants,selectedVariant,powers,selectedPower,record?.select.disabled,variantOpen]);
  if(sk!==subKey){
   subKey=sk;
   variantList.replaceChildren(...variants.map(([id,title,detail])=>{const b=node('button','vp-variant-choice',title);b.type='button';b.disabled=!record||record.select.disabled;b.setAttribute('aria-pressed',String(id===selectedVariant));if(detail)b.title=detail;b.onclick=()=>{record.setVariant?.(who,id);variantOpen=false;draw();};return b;}));
   powerSelect.replaceChildren(...powers.map(([id,title])=>new Option(title,id)));if(selectedPower)powerSelect.value=selectedPower;
   powerSelect.disabled=!record||record.select.disabled;
   powerLabel.hidden=!powers.length;powerNote.hidden=!powers.length;
   powerSelect.onchange=()=>{record.setPower?.(who,powerSelect.value);draw();};
  }
  powerNote.textContent=record?.powerNote?.(who,selectedPower)||'';
 }
 variantToggle.onclick=()=>{variantOpen=!variantOpen;draw();};
 function sync(next,newScope){
  records=next;
  if(scope!==newScope){active='';scope=newScope;seatKey='';variantOpen=false;subKey='';}
  root.hidden=!records.length;
  if(!records.length)return;
  if(!records.some(r=>r.id===active))active=records.find(r=>!r.select.disabled)?.id||records[0].id;
  draw();
 }
 return {sync};
}
