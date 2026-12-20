const $=id=>document.getElementById(id);
const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
const pageSize=30, root=new URL('../../',location.href);
const allowedMime=/^(?:image\/(?:png|jpeg|webp|gif|avif|svg\+xml)|audio\/(?:wav|wave|x-wav|mpeg|ogg|mp4|webm|midi)|video\/(?:mp4|webm))$/i;
const aliases={'メイジ':'mage','レイン':'rain','ロザ':'roza','那由多':'nayuta','ジェシカ':'jessica','アンジェ':'ange','ヘルオル':'hellor','灼紅砲':'fire'};
const labels={selected:'採用確認済み',rejected:'没・不採用',unjudged:'採否未判定'};
const observerUrls=new Map();
const catalog=[];let page=0, filtered=[], ready=false;
const names=new Intl.Collator('ja',{numeric:true,sensitivity:'base'});
const pagers=[...document.querySelectorAll('.pager')].map(nav=>({
 nav,buttons:nav.querySelector('[data-page-buttons]'),count:nav.querySelector('[data-page-count]'),
 prev:nav.querySelector('[data-page-step="-1"]'),next:nav.querySelector('[data-page-step="1"]'),
 jump:nav.querySelector('[data-page-jump]'),jumpInput:nav.querySelector('[data-page-jump] input')
}));
const pageCount=()=>Math.ceil(filtered.length/pageSize);
const compareVersion=(a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2];
function firstKnownRelease(paths){
 // Prefer the innermost version in a path such as v1.7/v1.6.9/asset.webp.
 const versions=paths.flatMap(path=>{
  const v=[...path.matchAll(/(?:^|\/)v(\d+)\.(\d+)(?:\.(\d+))?(?=\/)/g)].at(-1);
  return v?[[Number(v[1]),Number(v[2]),Number(v[3]||0)]]:[];
 });
 return versions.sort(compareVersion)[0]||null;
}
function compareRelease(a,b,direction){
 if(!a.release||!b.release)return (a.release?0:1)-(b.release?0:1);
 return direction*compareVersion(a.release,b.release);
}
function safeUrl(p){
 if(typeof p!=='string'||!p||p.split('/').some(s=>!s||s==='.'||s==='..'))throw Error('素材のパスが無効です');
 return new URL(p.split('/').map(encodeURIComponent).join('/'),root).href;
}
async function get(url){const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status);return r;}
function sniff(bytes){
 const sig=String.fromCharCode(...bytes.subarray(0,12));
 if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'image/jpeg';
 if(bytes[0]===137&&sig.slice(1,4)==='PNG')return 'image/png';
 if(sig.startsWith('RIFF')&&sig.slice(8,12)==='WEBP')return 'image/webp';
 if(sig.startsWith('GIF8'))return 'image/gif';
 throw Error('未対応の分割画像形式');
}
function joinChunks(parts){
 const chunks=parts.map(part=>Uint8Array.from(atob(part),c=>c.charCodeAt(0)));
 const bytes=new Uint8Array(chunks.reduce((n,p)=>n+p.length,0));let offset=0;
 for(const part of chunks){bytes.set(part,offset);offset+=part.length;}
 return bytes;
}
async function previewUrl(a){
 if(a.mode==='file')return safeUrl(a.paths[0]);
 if(a.mode==='chunks'){
  const parts=await Promise.all(a.parts.map(async p=>(await (await get(safeUrl(p))).text()).replace(/\s/g,'')));
  const bytes=joinChunks(parts);
  return URL.createObjectURL(new Blob([bytes],{type:sniff(bytes)}));
 }
 if(a.mode==='inline'){
  const src=await (await get(safeUrl(a.paths[0]))).text();
  const re=/data:([a-z0-9.+-]+\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]{32,})/gi;
  const m=[...src.matchAll(re)].filter(k=>allowedMime.test(k[1]))[a.index];
  if(!m)throw Error('埋め込み素材を読み込めません');
  return m[0];
 }
 throw Error('未対応の素材');
}
function card(a){
 const box=el('article');box.className='card';const thumb=el('div');thumb.className='thumb';
 const info=el('div');info.className='info';
 info.append(el('strong',a.label),Object.assign(el('small',labels[a.verdict]),{className:'tag'}));
 const paths=el('details'), ul=el('ul');ul.className='paths';paths.append(el('summary',a.paths.length>1?'収録先 '+a.paths.length+'件':'収録先'),ul);
 for(const name of a.paths)ul.append(el('li',name));
 info.append(paths);
 function load(){
  const loading=el('small','読み込み中…');thumb.replaceChildren(loading);
  previewUrl(a).then(url=>{
   if(!box.isConnected){if(url.startsWith('blob:'))URL.revokeObjectURL(url);return;}
   if(a.type==='data'){const open=el('a','データを開く');open.href=url;open.target='_blank';open.rel='noopener';thumb.replaceChildren(open);return;}
   const media=el(a.type==='image'?'img':a.type);media.src=url; if(url.startsWith('blob:')){const old=observerUrls.get(box);if(old)URL.revokeObjectURL(old);observerUrls.set(box,url);}
   if(a.type==='image'){media.alt=a.label;media.decoding='async';media.loading='lazy';}
   else{media.controls=true;media.preload='none';}
   media.addEventListener('error',()=>{if(box.isConnected)thumb.replaceChildren(el('small','プレビューを表示できません'));},{once:true});
   thumb.replaceChildren(media);
   const save=el('a','素材を保存');save.href=url;save.download=a.mode==='chunks'?a.label+'.'+(a.parts[0].includes('/cutin-hd/')?'png':'jpg'):a.download;info.append(save);
  }).catch(()=>{if(box.isConnected)thumb.replaceChildren(el('small','プレビューを表示できません'));});
 }
 box.append(thumb,info);
 if(a.mode==='file')queueMicrotask(load);
 else{const start=el('button','プレビュー');start.type='button';start.onclick=load;thumb.append(start);}
 return box;
}
// Keep a short button row on large catalogues. Both ends and the current page
// stay visible, and the jump box can target any number omitted by the window.
function pageNumbers(current,total){
 if(total<=9)return Array.from({length:total},(_,i)=>i+1);
 const start=Math.max(2,Math.min(current-2,total-5));
 const middle=Array.from({length:5},(_,i)=>start+i);
 return [1,...(start>2?[null]:[]),...middle,...(start+4<total-1?[null]:[]),total];
}
function changePage(target){
 if(!ready||!Number.isInteger(target))return;
 const next=Math.max(0,Math.min(target,pageCount()-1));
 if(next===page)return;
 page=next;render();$('status').scrollIntoView({block:'start'});
}
function pageControls(total){
 for(const p of pagers){
  const oldFocus=document.activeElement,fromNumbers=p.buttons.contains(oldFocus);
  p.nav.hidden=total<2;if(total<2)continue;
  const current=page+1;
  const focusTarget=pageNumbers(current,total).map(n=>{
   if(n===null){const gap=el('span','…');gap.className='page-gap';gap.setAttribute('aria-hidden','true');return gap;}
   const b=el('button',String(n));b.type='button';b.setAttribute('aria-label',n+'ページ');
   if(n===current)b.setAttribute('aria-current','page');
   b.onclick=()=>changePage(n-1);return b;
  });
  p.buttons.replaceChildren(...focusTarget);
  p.count.textContent=current+' / '+total;p.prev.disabled=current<=1;p.next.disabled=current>=total;
  p.jump.hidden=total<=9;p.jumpInput.max=String(total);p.jumpInput.value=String(current);
  if(fromNumbers||(oldFocus===p.prev&&p.prev.disabled)||(oldFocus===p.next&&p.next.disabled))
   p.buttons.querySelector('[aria-current="page"]').focus({preventScroll:true});
 }
}
function render(){
 if(!ready)return;
 const pages=pageCount();page=Math.max(0,Math.min(page,pages-1));
 for(const url of observerUrls.values())URL.revokeObjectURL(url);observerUrls.clear();
 $('grid').replaceChildren(...filtered.slice(page*pageSize,(page+1)*pageSize).map(card));
 $('status').textContent=filtered.length+'件 / 全'+catalog.length+'件'+(filtered.length?' （'+(page+1)+' / '+pages+'ページ）':'。条件に一致する素材はありません。');
 pageControls(pages);
}
function filter(){
 const terms=$('search').value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
 const type=$('type').value, verdict=$('verdict').value;
 filtered=catalog.filter(a=>(!type||a.type===type)&&(!verdict||a.verdict===verdict)&&terms.every(t=>a.search.includes(t)||(aliases[t]&&a.search.includes(aliases[t]))));
 const order=$('sort').value;
 if(order==='name')filtered.sort((a,b)=>names.compare(a.label.normalize('NFKC'),b.label.normalize('NFKC')));
 if(order==='release-new'||order==='release-old')filtered.sort((a,b)=>compareRelease(a,b,order==='release-old'?1:-1));
 page=0;render();
}
$('search').addEventListener('input',filter);
for(const id of ['type','verdict','sort'])$(id).addEventListener('change',filter);
for(const p of pagers){
 p.prev.onclick=()=>changePage(page-1);p.next.onclick=()=>changePage(page+1);
 p.jump.addEventListener('submit',e=>{e.preventDefault();if(p.jump.reportValidity())changePage(p.jumpInput.valueAsNumber-1);});
}
get('./assets-catalog.json').then(r=>r.json()).then(data=>{for(const item of data.items){item.release=firstKnownRelease(item.paths);item.search=[item.label,...item.paths].join(' ').normalize('NFKC').toLowerCase();catalog.push(item);}ready=true;filter();}).catch(()=>{$('status').textContent='素材一覧を読み込めませんでした。ページを開き直してください。';});
