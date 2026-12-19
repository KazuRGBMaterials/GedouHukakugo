import {mapNames,campaignMap,drawCampaignGround} from '../v1.6.9/field-maps.js?v=1';
const $=id=>document.getElementById(id),api=window.GedouAuthorProject,schema=window.GedouAuthorFields,T=schema.TILE;
const copy=x=>JSON.parse(JSON.stringify(x));
const say=(message,error=false)=>{$('status').textContent=message;$('status').dataset.error=String(error)};
const found=new Map();
const specialRunway='滑走路・加速';
let name,tool='view',base,pending,project,section={},history=[],activeFrame=null,dirty=false;
let oldMapOrder=[];
function derive(project){
 const rows=project?.story?.chapters??project?.scenario?.chapters??[];
 for(const [c,chapter] of rows.entries())for(const [i,r] of (chapter.rows??[]).entries()){
  if(typeof r.text!=='string'||!r.text.startsWith('@'))continue;
  const parts=r.text.slice(1).split('｜');if(parts.length<3)continue;
  const [n,leader,list,kind]=parts;if(!mapNames.includes(n))continue;
  const goals=list.split(',');
  try{campaignMap(n,goals);if(!found.has(n))found.set(n,{c,i,leader,goals,kind:kind||'探索',origin:r.origin})}catch{}
 }
}
function figure(n){
 let v=found.get(n);
 if(!v)for(let count=0;count<=15;count++){
  const goals=Array.from({length:count},(_,i)=>'目標 '+(i+1));
  try{campaignMap(n,goals);v={c:0,i:0,leader:'メイジ',goals,kind:'探索'};break}catch{}
 }
 if(!v)throw Error('基本マップから地点を読み込めません：'+n);
 return v;
}
function checkData(value){
 const res=schema.validate(value);
 for(const [n,edit] of Object.entries(res)){
  if(!mapNames.includes(n))throw Error('既存の本編フィールドにない名前です：'+n);
  if(n===specialRunway&&(edit.tiles||edit.targets))throw Error('専用の滑走路演出では開始地点だけ編集できます');
  schema.apply(campaignMap(n,figure(n).goals),edit);
 }
 return res;
}
function attachPending(n,initial=false){
 if(!initial&&dirty&&!confirm('保存していない編集を破棄してフィールドを切り替えますか？')){$('maps').value=name;return;}
 stopPreview();
 name=n;base=campaignMap(name,figure(n).goals);pending=copy(section[name]??{});history=[];dirty=false;$('maps').value=name;
 const runway=name===specialRunway; 
 for(const b of $('tools').querySelectorAll('button[data-tool]'))b.disabled=runway&&!['view','spawn'].includes(b.dataset.tool);
 if(runway&&!['view','spawn'].includes(tool))tool='view';
 for(const b of $('tools').querySelectorAll('button[data-tool]'))b.setAttribute('aria-pressed',String(tool===b.dataset.tool));
 $('mapNote').hidden=!runway;
 $('mapNote').textContent=runway?'この場面は専用の滑走路演出で壁と目標の配置が上書きされるため、開始地点だけ編集できます。':'';
 let scene;
 try{scene=schema.apply(base,pending)}catch(e){say('保存済みの差分を適用できません：'+e.message,true);scene=base;}
 $('target').replaceChildren(...scene.targets.map((t,i)=>new Option((i+1)+'：'+t.name,i)));$('target').disabled=runway||!scene.targets.length;
 render(scene);
}
function render(scene=schema.apply(base,pending)){
 const board=$('board'),width=Math.round(scene.width/T),height=Math.round(scene.height/T),buttons=document.createDocumentFragment();
 board.style.setProperty('--cols',width);
 $('size').textContent=width+' × '+height+' マス';
 const canvas=document.createElement('canvas');canvas.id='mapArt';canvas.width=scene.width;canvas.height=scene.height;
 try{drawCampaignGround(canvas.getContext('2d'),scene);}catch(e){console.warn('Map editor paint fallback',e)}
 buttons.appendChild(canvas);
 const marker=(t,x,y)=>Math.floor(t.x/T)===x&&Math.floor(t.y/T)===y;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const key=x+','+y,b=document.createElement('button'),p={x:x*T+T/2,y:y*T+T/2};
  b.className='tile';b.type='button';b.dataset.cell=key;
  const strong=scene.world.obstacles.some(o=>p.x>=o.x&&p.x<o.x+o.w&&p.y>=o.y&&p.y<o.y+o.h);
  const start=+marker(scene.spawn,x,y),visits=scene.targets.flatMap((t,i)=>marker(t,x,y)?[i]:[]),edit=pending.tiles?.[key];
  if(start)b.dataset.mark='spawn';else if(visits.length)b.dataset.mark='target';else if(edit)b.dataset.mark=edit;
  b.textContent=start?'始':visits.length?visits.map(i=>i+1).join('/'):edit==='wall'?'■':edit==='open'?'○':'';
  const text=(x+1)+'列 '+(y+1)+'行・'+(strong?'通行不可':'通行可')+(start?'・開始地点':'')+visits.map(i=>'・'+scene.targets[i].name).join('');
  b.title=text;b.setAttribute('aria-label',text);
  b.addEventListener('click',()=>{ $('cellInfo').textContent=text; editCell(x,y); });
  buttons.appendChild(b);
 }
 board.replaceChildren(buttons);
 $('undo').disabled=!history.length;
}
function editCell(x,y){
 if(tool==='view'||name===specialRunway&&tool!=='spawn')return;
 const p={x:x*T+T/2,y:y*T+T/2},key=x+','+y,val=copy(pending);
 if(tool==='wall'||tool==='open'){val.tiles??={};val.tiles[key]=tool}
 else if(tool==='spawn')val.spawn=p;
 else if(tool==='target'){
   if(!$('target').options.length)return;
   val.targets??={};val.targets[$('target').value]=p;
 }else if(tool==='reset'){if(val.tiles)delete val.tiles[key];}
 try{const next=schema.validate({[name]:val})[name]??{},scene=schema.apply(base,next);
  if(JSON.stringify(next)===JSON.stringify(pending))return;
  history.push(pending);if(history.length>70)history.shift();pending=next;dirty=true;render(scene);
  say('未保存の編集案。保存または試遊で反映します。');
  $('board').querySelector('[data-cell="'+key+'"]')?.focus({preventScroll:true});
 }catch(e){say(e.message,true)}
}
async function persist(){
 const fresh=await api.getWorkspace(),fields=schema.validate(fresh.fields??{});
 const edit=schema.validate({[name]:pending})[name];
 if(edit)fields[name]=edit;else delete fields[name];
 const next=await api.setSection('fields',checkData(fields));
 if(!next)throw Error('編集案の保存結果を確認できません');
 section=schema.validate(next.fields??{});
 if(JSON.stringify(section[name]??{})!==JSON.stringify(edit??{}))throw Error('端末の保存内容が一致しません');
 dirty=false;return next;
}
function stopPreview(){
 $('host').replaceChildren();activeFrame=null;window.shakudo=null;$('play').hidden=true;$('stop').hidden=true;
}
async function preview(){
 await persist();
 stopPreview();
 const f=figure(name),iframe=document.createElement('iframe'),hint=$('playHint'),stamp=Date.now().toString(36);
 iframe.className='previewFrame';iframe.title='本編フィールド試遊';iframe.allow='autoplay; fullscreen';
 let slot='author-field-'+stamp;
 window.shakudo={event:[name,f.leader,f.goals.join(','),f.kind],c:f.c,i:f.i,point:0,slot,origin:f.origin,
   storyPreview:true,giftAvailable:false,objectDialogue:goal=>goal+'（フィールド制作の試遊）',
   hint:(msg)=>{if(activeFrame===iframe)hint.textContent=msg},authorWarning:msg=>say('指定の編集案が使えません：'+msg,true),
   fail:msg=>say('試遊エラー：'+msg,true),reached:()=>{},done:()=>{hint.textContent='全目的地を確認しました。試遊を閉じて編集に戻れます。';}
 };
 activeFrame=iframe;
 iframe.src='./field-sound-fit.html?draft=1&t='+stamp+((f.c===11&&name==='滑走路・加速')?'&runway=2':'');
 $('host').replaceChildren(iframe);$('play').hidden=false;$('stop').hidden=false;hint.textContent='本編フィールドを読み込み中…';$('play').scrollIntoView({block:'start'});
}
$('board').addEventListener('keydown',e=>{
 const moves={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
 const step=moves[e.key],key=e.target.dataset?.cell;if(!step||!key)return;
 const [x,y]=key.split(',').map(Number);
 const b=$('board').querySelector('[data-cell="'+(x+step[0])+','+(y+step[1])+'"]');
 if(b){e.preventDefault();b.focus()}
});
$('tools').addEventListener('click',e=>{const n=e.target.closest('button[data-tool]');if(!n)return;tool=n.dataset.tool;for(const b of $('tools').querySelectorAll('button[data-tool]'))b.setAttribute('aria-pressed',String(b===n));});
$('maps').onchange=e=>attachPending(e.target.value);
$('undo').onclick=()=>{if(!history.length)return;pending=history.pop();dirty=true;render();say('直前の編集を取り消しました。')};
$('restore').onclick=()=>{if(!confirm('このマップに加えた変更だけを初期値に戻しますか？'))return;history.push(pending);pending={};dirty=true;render();say('初期状態に戻しました。まだ保存していません。')};
$('save').onclick=async()=>{try{await persist();say('端末の制作データに保存しました。')}catch(e){say(e.message,true)}};
$('preview').onclick=async()=>{try{await preview();say('編集案を保存しました。')}catch(e){say(e.message,true)}};
$('stop').onclick=()=>{stopPreview();say('試遊を閉じました。通常セーブに変更はありません。')};
$('export').onclick=async()=>{try{
 const all=schema.validate((await api.getWorkspace()).fields??{}),p=schema.validate({[name]:pending})[name];
 if(p)all[name]=p;else delete all[name];
 const val={schema:'gedou.author-fields',version:1,fields:checkData(all)},link=document.createElement('a');
 const u=URL.createObjectURL(new Blob([JSON.stringify(val,null,2)+'\n'],{type:'application/json'}));
 link.href=u;link.download='灼道_本編フィールド編集.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
 say('フィールド編集案JSONを書き出しました。');
 }catch(e){say(e.message,true)}};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files?.[0];e.target.value='';if(!f)return;try{
 if(f.size>2000000)throw Error('ファイルは2MB以下を指定してください');
 const raw=JSON.parse(await f.text());if(raw?.schema!=='gedou.author-fields'||raw.version!==1||!Object.hasOwn(raw,'fields'))throw Error('本編フィールド編集JSON（v1）を指定してください');
 const edit=checkData(raw.fields);
 if(!confirm('現在のフィールド編集案を読み込み内容で置き換えますか？ 通常セーブには影響しません。'))return;
 const newProject=await api.setSection('fields',edit);section=schema.validate(newProject.fields??{});attachPending(name,true);say('JSONを読み込んで端末に保存しました。');
 }catch(e){say(e.message,true)}};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
try{
 if(!api)throw Error('制作データの管理機能を読み込めません');
 project=await api.getWorkspace();derive(project);
 if(found.size<mapNames.length){
  const response=await fetch('./story-data.json',{cache:'no-cache'});if(response.ok)derive({story:await response.json()});
 }
 section=schema.validate(project.fields??{});oldMapOrder=[...mapNames];
 $('maps').replaceChildren(...oldMapOrder.map(n=>new Option(n,n)));
 const wanted=new URLSearchParams(location.search).get('map');attachPending(mapNames.includes(wanted)?wanted:mapNames[0],true);
 say('公開中のフィールドを読み込みました。');
}catch(e){say(e.message,true)}
