const $=id=>document.getElementById(id);
const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
const pageSize=30, root=new URL('../../',location.href);
const allowedMime=/^(?:image\/(?:png|jpeg|webp|gif|avif|svg\+xml)|audio\/(?:wav|wave|x-wav|mpeg|ogg|mp4|webm|midi)|video\/(?:mp4|webm))$/i;
const aliases={'メイジ':'mage','レイン':'rain','ロザ':'roza','那由多':'nayuta','ジェシカ':'jessica','アンジェ':'ange','ヘルオル':'hellor','灼紅砲':'fire'};
const labels={selected:'採用確認済み',rejected:'没・不採用',unjudged:'採否未判定'};
const observerUrls=new Map();
const catalog=[];let page=0, filtered=[], ready=false;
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
function render(){
 if(!ready)return;
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(page,pages-1);
 for(const url of observerUrls.values())URL.revokeObjectURL(url);observerUrls.clear();
 $('grid').replaceChildren(...filtered.slice(page*pageSize,(page+1)*pageSize).map(card));
 $('status').textContent=filtered.length+'件 / 全'+catalog.length+'件'+(filtered.length?'':'。条件に一致する素材はありません。');
 $('page').textContent=(page+1)+' / '+pages;$('prev').disabled=page===0;$('next').disabled=page>=pages-1;
}
function filter(){const terms=$('search').value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
 const type=$('type').value, verdict=$('verdict').value;
 filtered=catalog.filter(a=>(!type||a.type===type)&&(!verdict||a.verdict===verdict)&&terms.every(t=>a.search.includes(t)||(aliases[t]&&a.search.includes(aliases[t]))));page=0;render();}
$('search').addEventListener('input',filter);$('type').addEventListener('change',filter);$('verdict').addEventListener('change',filter);
$('prev').onclick=()=>{page--;render();$('status').scrollIntoView({block:'start'});};$('next').onclick=()=>{page++;render();$('status').scrollIntoView({block:'start'});};
get('./assets-catalog.json').then(r=>r.json()).then(data=>{for(const item of data.items){item.search=[item.label,...item.paths].join(' ').normalize('NFKC').toLowerCase();catalog.push(item);}ready=true;filter();}).catch(()=>{$('status').textContent='素材一覧を読み込めませんでした。ページを開き直してください。';});
