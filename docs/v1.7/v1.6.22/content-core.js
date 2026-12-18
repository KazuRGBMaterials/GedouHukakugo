// Versioned, data-only user content. No module imports or evaluation from community files.
export const SCHEMA=1;
export const BASE_CHARACTERS=Object.freeze(['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','ナナシ','ネームレス','ヘルオル','クロイツ','シス','ジェド','モスキ','ヨシト','エマ','キスケ']);
export const TILE_TYPES=Object.freeze({g:'grass',r:'rubble',u:'ruins','#':'wall'});
const idPattern=/^[a-z0-9][a-z0-9_-]{0,47}$/;
const fail=message=>{throw Error(message)};
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const point=(p,w,h)=>obj(p)&&integer(p.x,0,w-1)&&integer(p.y,0,h-1);
const key=p=>p.x+','+p.y;
const directions=[[1,0],[-1,0],[0,1],[0,-1]];
export function reachableStep(from,to,walkable,w,h){
 const todo=[{...from,first:null}],visited=new Set([key(from)]);
 for(let i=0;i<todo.length;i++){
  const p=todo[i];
  if(Math.max(Math.abs(p.x-to.x),Math.abs(p.y-to.y))<=1&&i>0)return p.first;
  for(const [dx,dy] of directions){const q={x:p.x+dx,y:p.y+dy};if(!point(q,w,h)||visited.has(key(q))||!walkable(q)||key(q)===key(to))continue;visited.add(key(q));todo.push({...q,first:p.first||q});}
 }
 return null;
}
export function parseDefinition(raw){
 if(!obj(raw)||raw.version!==SCHEMA||typeof raw.id!=='string'||!idPattern.test(raw.id)||typeof raw.name!=='string'||!raw.name.trim()||raw.name.length>60||/[\u0000-\u001f,｜]/.test(raw.name))fail('schema / version / id / name が不正です');
 const common={schema:raw.schema,version:SCHEMA,id:raw.id,name:raw.name.trim()};
 if(raw.schema==='gedou.map'){
  const {width:w,height:h,tiles,spawn}=raw;
  if(!integer(w,5,15)||!integer(h,5,15)||!Array.isArray(tiles)||tiles.length!==h||tiles.some(r=>typeof r!=='string'||r.length!==w||!/^[gru#]+$/.test(r)))fail('マップは5〜15マス、行ごとに g/r/u/# で定義してください');
  if(!obj(spawn)||!point(spawn.player,w,h)||!point(spawn.dummy,w,h)||key(spawn.player)===key(spawn.dummy)||[spawn.player,spawn.dummy].some(p=>tiles[p.y][p.x]==='#'))fail('開始位置2つは別々の通行可能マスに設定してください');
  const {player:a,dummy:b}=spawn;
  if(Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y))>1&&!reachableStep(a,b,p=>tiles[p.y][p.x]!=='#',w,h))fail('開始位置の間に通行可能な経路がありません');
  return {...common,width:w,height:h,tiles:[...tiles],spawn:{player:{x:a.x,y:a.y},dummy:{x:b.x,y:b.y}}};
 }
 if(raw.schema==='gedou.character'){
  if(!BASE_CHARACTERS.includes(raw.base)||!integer(raw.hp,1,9999))fail('base / hp が不正です');
  const damage={};
  if(raw.damage!==undefined){if(!obj(raw.damage))fail('damage はオブジェクトです');for(const cmd of ['quick','heavy','fire','jumpSlash'])if(raw.damage[cmd]!==undefined){if(!integer(raw.damage[cmd],1,300))fail('技威力は1〜300');damage[cmd]=raw.damage[cmd]}}
  let sprite;
  if(raw.sprite!==undefined){const s=raw.sprite;if(!obj(s)||typeof s.path!=='string'||!/^assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:webp|png|jpe?g)$/i.test(s.path)||!integer(s.frameWidth,16,512)||!integer(s.frameHeight,16,512))fail('sprite は assets/ 内の画像とフレームサイズを指定してください');sprite={path:s.path,frameWidth:s.frameWidth,frameHeight:s.frameHeight};}
  return {...common,base:raw.base,hp:raw.hp,damage,...(sprite?{sprite}:{})};
 }
 fail('未知の schema');
}
export function validateText(s){if(typeof s!=='string'||s.length>100000)fail('JSONは100KB以下');return parseDefinition(JSON.parse(s));}
export function terrainAtMap(map,x,y){return TILE_TYPES[map.tiles[y]?.[x]]||'wall';}
export function mapPassable(map,p){return !!map&&point(p,map.width,map.height)&&map.tiles[p.y][p.x]!=='#';}
export function makeFieldScene(map){
 const T=64,w=map.width*T,h=map.height*T,center=p=>({x:(p.x+.5)*T,y:(p.y+.5)*T});
 const obstacles=[];map.tiles.forEach((row,y)=>[...row].forEach((tile,x)=>{if(tile==='#')obstacles.push({type:'wall',x:x*T,y:y*T,w:T,h:T,solid:true});}));
 return {name:map.name,theme:'ruin',width:w,height:h,objects:obstacles,targets:[],route:[],paths:[],enemies:[],spawn:center(map.spawn.player),world:{width:w,height:h,obstacles},userTiles:map.tiles,revisit:true};
}
export function drawUserField(c,scene){const colors={g:'#415b45',r:'#71675b',u:'#4b5263','#':'#20283b'};for(const [y,row] of scene.userTiles.entries())for(const [x,t] of [...row].entries()){c.fillStyle=colors[t];c.fillRect(x*64,y*64,64,64);c.strokeStyle='#ffffff16';c.strokeRect(x*64+.5,y*64+.5,63,63);if(t==='#'){c.fillStyle='#8291a0';c.fillRect(x*64+3,y*64+3,58,6);c.fillStyle='#121a2b';c.fillRect(x*64+3,y*64+56,58,5);}}}
