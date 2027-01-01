import {BASE_CHARACTERS,parseDefinition,validateText} from '../v1.6.54/content-core.js?v=terrain1';
import {discoverContent,assetURL} from '../v1.6.54/content-catalog.js?v=terrain1';
import {EXTRA_BATTLE_CHARACTERS} from '../v1.6.54/extra-battle-characters.js?v=1';
const $=id=>document.getElementById(id);
const maps=new Map(),characters=new Map(),local=new Map(),images=new Map();
const KEY='gedou.user-content.schema1';
const defaultMap=()=>({schema:'gedou.map',version:1,id:'my-map',name:'自作マップ',width:9,height:7,tiles:Array(7).fill('g'.repeat(9)),spawn:{player:{x:1,y:3},dummy:{x:7,y:3}},traps:[],enemies:[]});
const terrainTraining=()=>parseDefinition({...defaultMap(),id:'terrain-training',name:'氷とぬかるみ・訓練場',tiles:['ggggggggg','ggggggggg','gggiggggg','ggiigmmgg','gggggmmgg','ggggggggg','ggggggggg']});
let edit=defaultMap(),brush='g',lastSession=null,epoch=0;
const status=(id,msg,bad=false)=>{$(id).textContent=msg;$(id).classList.toggle('error',bad)};
function updateSelects(preferred,preferredCharacter){
 const m=$('map').value,c=$('character').value;
 $('map').replaceChildren(...Array.from(maps.values(),d=>new Option(d.name,d.id)));
 $('character').replaceChildren(...[...new Set([...BASE_CHARACTERS,...EXTRA_BATTLE_CHARACTERS,'タチバナ'])].map(n=>new Option(n,'base:'+n)),...Array.from(characters.values(),d=>new Option(d.name,'custom:'+d.id)));
 if(maps.has(preferred||m))$('map').value=preferred||m;
 if(Array.from($('character').options).some(o=>o.value===(preferredCharacter||c)))$('character').value=preferredCharacter||c;
 $('start').disabled=$('walk').disabled=!maps.size;
}
function saveLocal(){try{localStorage.setItem(KEY,JSON.stringify([...local.values()]));return true}catch{return false}}
function addLocal(d,replace=false){const target=d.schema==='gedou.map'?maps:characters,k=d.schema+':'+d.id;if(target.has(d.id)&&!replace)throw Error('IDが重複しています: '+d.id);target.set(d.id,d);local.set(k,d);return saveLocal()}
try{for(const raw of JSON.parse(localStorage.getItem(KEY)||'[]')){const d=parseDefinition(raw);local.set(d.schema+':'+d.id,d);}}catch{}
async function reload(){
 const current=$('map').value||new URLSearchParams(location.search).get('map')||'';$('reload').disabled=true;status('catalog-status','公開素材を確認中…');
 try{const found=await discoverContent();maps.clear();characters.clear();for(const d of found.maps)maps.set(d.id,d);for(const d of found.characters)characters.set(d.id,d);
 for(const d of local.values()){const target=d.schema==='gedou.map'?maps:characters;if(!target.has(d.id))target.set(d.id,d);}
 // Always have one usable fallback if offline or the index is temporarily unavailable.
 if(!maps.size){const d=parseDefinition({...defaultMap(),id:'offline-training',name:'基本訓練場（予備）'});maps.set(d.id,d)}
 const training=terrainTraining();maps.set(training.id,training);
 updateSelects(current);status('catalog-status','マップ '+maps.size+' 件 ／ 追加キャラクター '+characters.size+' 件'+(found.notes.length?'\n'+found.notes.join('\n'):''));
 }catch(e){const d=parseDefinition(defaultMap()),training=terrainTraining();maps.set(d.id,d);maps.set(training.id,training);updateSelects(current);status('catalog-status','素材取得エラー：'+e.message,true)}finally{$('reload').disabled=false}
}
function getConfig(kind){
 const map=maps.get($('map').value);if(!map)throw Error('マップを選んでください');
 const selection=$('character').value,custom=selection.startsWith('custom:')?characters.get(selection.slice(7)):null;
 const base=custom?.base||selection.slice(5),dummyHP=Number($('hp').value);
 if(!Number.isInteger(dummyHP)||dummyHP<1||dummyHP>9999)throw Error('ダミーHPは1〜9999です');
 return {kind,map,base,character:custom?{...custom}:null,mode:$('behavior').value,dummyHP,unlimited:$('unlimited').checked}
}
async function spriteFor(d){
 if(!d?.sprite)return null;
 const spec=d.sprite;const src=images.get(spec.path)||images.get(spec.path.split('/').at(-1))||assetURL(spec.path);
 await new Promise((resolve,reject)=>{const im=new Image();const timer=setTimeout(()=>reject(Error('画像の読み込みがタイムアウトしました')),5000);im.onload=()=>{clearTimeout(timer);if(im.naturalWidth!==spec.frameWidth*4||im.naturalHeight!==spec.frameHeight*2)reject(Error('画像は4列×2行の指定サイズで作成してください'));else resolve()};im.onerror=()=>{clearTimeout(timer);reject(Error('画像が見つかりません: '+spec.path))};im.src=src;});
 return {src,width:spec.frameWidth,height:spec.frameHeight};
}
async function launch(config){
 const token=++epoch;$('start').disabled=$('walk').disabled=true;
 try{
  const character=config.character?{...config.character}:null;
  if(character&&config.kind==='battle')character.graphics=await spriteFor(character);
  if(token!==epoch)return;
  lastSession=config;const f=document.createElement('iframe');f.title=config.kind==='battle'?'戦闘練習':'マップ試歩行';f.allow='autoplay; fullscreen';
  const common={c:0,i:0,point:0,slot:'user-content-'+config.map.id,hint:()=>{},done:(...a)=>status('session-status','終了：設定に戻るか、再開できます'),fail:()=>status('session-status','終了：再開できます'),reached:()=>{},giftAvailable:false};
  if(config.kind==='battle'){
   window.shakudo={...common,event:['練習ダミー',config.dummyHP,config.base,1,'versus',1],freeVersus:true,versusMode:'duel',versusRoster:{player:character?.name||config.base,enemy:'練習ダミー'},versusHumans:['player'],practice:{map:config.map,mode:config.mode,dummyHP:config.dummyHP,unlimited:config.unlimited,character}};
   f.src='../v2.0/two-part-encounter.html?grid=1&rozaFast=1&motion4=1&rev=angesurprise0101&t='+Date.now();
  }else{
   window.shakudo={...common,event:[config.map.name,config.base,'探索','自由探索'],revisit:true,allowedNPCs:[],userMap:config.map};
   f.src='./field.html?userContent=1&rev=terrain1220&t='+Date.now();
  }
  $('host').replaceChildren(f);$('session').hidden=false;$('settings').hidden=$('editor').hidden=$('imports').hidden=true;status('session-status',config.map.name+' ／ '+(character?.name||config.base));$('session').scrollIntoView({block:'start'});
 }catch(e){status('catalog-status',e.message,true);status('session-status',e.message,true)}finally{if(token===epoch)$('start').disabled=$('walk').disabled=false}
}
for(const [id,kind] of [['start','battle'],['walk','field']])$(id).onclick=()=>{try{launch(getConfig(kind))}catch(e){status('catalog-status',e.message,true)}};
$('back').onclick=()=>{epoch++;$('host').replaceChildren();window.shakudo=null;$('session').hidden=true;$('settings').hidden=$('editor').hidden=$('imports').hidden=false;$('start').disabled=$('walk').disabled=!maps.size};
$('restart').onclick=()=>{if(lastSession)launch(lastSession)};
function syncEditor(){for(const key of ['id','name','width','height'])$(key).value=edit[key];renderBoard()}
function renderBoard(){
 $('board').style.gridTemplateColumns='repeat('+edit.width+',minmax(0,1fr))';const frag=document.createDocumentFragment();
 for(let y=0;y<edit.height;y++)for(let x=0;x<edit.width;x++){
  const t=edit.tiles[y][x],b=document.createElement('button'),at=p=>p.x===x&&p.y===y;
  b.className='tile-'+(t==='#'?'wall':t);const trap=(edit.traps||[]).find(at),enemy=(edit.enemies||[]).some(at);b.textContent=at(edit.spawn.player)?'自':at(edit.spawn.dummy)?'敵':trap?({E:'→',W:'←',N:'↑',S:'↓'}[trap.direction]):enemy?'兵':t==='#'?'■':t==='i'?'氷':t==='m'?'泥':t==='h'?'高':t==='s'?'坂':'';
  b.setAttribute('aria-label',(x+1)+'列'+(y+1)+'行 '+(b.textContent||t));b.onclick=()=>{
   const p={x,y};edit.traps??=[];edit.enemies??=[];if(['T','E','X'].includes(brush)){if(brush==='X'){edit.traps=edit.traps.filter(q=>!at(q));edit.enemies=edit.enemies.filter(q=>!at(q));}else if(t!=='#'&&!at(edit.spawn.player)&&!at(edit.spawn.dummy)){if(brush==='T'){edit.traps=edit.traps.filter(q=>!at(q));edit.traps.push({type:'arrow',x,y,direction:$('direction').value,range:4,damage:8,cooldown:2.6});}else if(!edit.enemies.some(at))edit.enemies.push(p)}renderBoard();return;}if(brush==='P'||brush==='D'){const side=brush==='P'?'player':'dummy',other=brush==='P'?'dummy':'player';if(at(edit.spawn[other]))return;edit.spawn[side]=p;edit.enemies=edit.enemies.filter(q=>!at(q));edit.traps=edit.traps.filter(q=>!at(q));if(t==='#')edit.tiles[y]=edit.tiles[y].slice(0,x)+'g'+edit.tiles[y].slice(x+1)}
   else{if(brush==='#'&&(at(edit.spawn.player)||at(edit.spawn.dummy)))return;if(brush==='#'){edit.traps=edit.traps.filter(q=>!at(q));edit.enemies=edit.enemies.filter(q=>!at(q));}edit.tiles[y]=edit.tiles[y].slice(0,x)+brush+edit.tiles[y].slice(x+1)}renderBoard()
  };frag.append(b)
 }$('board').replaceChildren(frag)
}
$('brushes').onclick=e=>{if(e.target.dataset.brush){brush=e.target.dataset.brush;for(const b of $('brushes').children)b.classList.toggle('selected',b.dataset.brush===brush)}};
$('new-map').onclick=()=>{edit=defaultMap();syncEditor();status('editor-status','新規マップを作成しました')};
$('edit-selected').onclick=()=>{const d=maps.get($('map').value);if(!d)return;edit=JSON.parse(JSON.stringify(d));edit.id=d.id.slice(0,43)+'-copy';edit.name=d.name.slice(0,56)+'（複製）';syncEditor()};
$('resize').onclick=()=>{const w=Number($('width').value),h=Number($('height').value);if(![w,h].every(n=>Number.isInteger(n)&&n>=5&&n<=15))return status('editor-status','サイズは5〜15です',true);
 edit.tiles=Array.from({length:h},(_,y)=>(edit.tiles[y]||'').slice(0,w).padEnd(w,'g'));edit.width=w;edit.height=h;edit.traps=(edit.traps||[]).filter(p=>p.x<w&&p.y<h);edit.enemies=(edit.enemies||[]).filter(p=>p.x<w&&p.y<h);
 for(const side of ['player','dummy']){const p=edit.spawn[side];p.x=Math.min(w-1,p.x);p.y=Math.min(h-1,p.y)}
 if(edit.spawn.player.x===edit.spawn.dummy.x&&edit.spawn.player.y===edit.spawn.dummy.y)edit.spawn.dummy={x:(edit.spawn.player.x+1)%w,y:edit.spawn.player.y};for(const p of Object.values(edit.spawn))if(edit.tiles[p.y][p.x]==='#')edit.tiles[p.y]=edit.tiles[p.y].slice(0,p.x)+'g'+edit.tiles[p.y].slice(p.x+1);
 renderBoard();status('editor-status','サイズを反映しました')
};
function edited(){return parseDefinition({...edit,id:$('id').value.trim(),name:$('name').value.trim()})}
$('register').onclick=()=>{try{const d=edited(),k=d.schema+':'+d.id;if(maps.has(d.id)&&!local.has(k))throw Error('公開済みのIDは変更できません。別IDを指定してください');const saved=addLocal(d,true);updateSelects(d.id);status('editor-status',d.name+' を登録しました。'+(saved?'端末に保存済み。':'端末保存不可。JSONを保存してください。'))}catch(e){status('editor-status',e.message,true)}};
$('export').onclick=()=>{try{const d=edited(),u=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=d.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);status('editor-status','JSONの保存を開始しました')}catch(e){status('editor-status',e.message,true)}};
async function importFiles(list){
 const notes=[];let count=0;
 for(const file of list){if(/\.(png|webp|jpe?g)$/i.test(file.name)&&file.size<=8*1024*1024){const path=file.webkitRelativePath||file.name,at=path.indexOf('assets/'),k=at>=0?path.slice(at):file.name;const url=URL.createObjectURL(file);if(images.has(k))URL.revokeObjectURL(images.get(k));images.set(k,url);notes.push('画像：'+file.name)}}
 for(const file of list)if(/\.json$/i.test(file.name)){try{if(file.size>100000)throw Error('100KB以下');const d=validateText(await file.text());const saved=addLocal(d);count++;notes.push('登録：'+d.name+(saved?'':'（一時登録）'))}catch(e){notes.push(file.name+'：'+e.message)}}
 updateSelects();status('import-status',count+' 件追加\n'+notes.join('\n'))
}
for(const id of ['files','directory'])$(id).onchange=e=>{importFiles([...e.target.files]);e.target.value=''};
$('reload').onclick=reload;syncEditor();reload();
