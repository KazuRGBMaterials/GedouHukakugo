(function(g){
'use strict';
const VERSION=1, DRAFT='gedou.studio.verify.v1', RELEASE='gedou.studio.release.v1', PREVIOUS='gedou.studio.previous.v1', TEST='gedou.studio.receipts.v1';
const actors=['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ'];
const blank=()=>({version:1,maps:[],links:[],rules:{}});
const read=(key)=>{const raw=g.localStorage.getItem(key);return raw===null?null:JSON.parse(raw);};
const write=(key,data)=>g.localStorage.setItem(key,JSON.stringify(data));
const fail=m=>{throw Error(m)};
const int=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const point=(p,w,h)=>p&&int(p.x,0,w-1)&&int(p.y,0,h-1);
const eq=(a,b)=>a.x===b.x&&a.y===b.y;
const idOf=v=>typeof v==='string'&&/^[a-z][a-z0-9-]{0,29}$/.test(v);
const mins={turnLimit:1,enemyOpeningDelay:1},maxs={turnLimit:120,enemyOpeningDelay:12};
function map(raw){
  if(!raw||!idOf(raw.id)||typeof raw.name!=='string'||!raw.name.trim()||raw.name.length>60||/[\u0000-\u001f<>｜,]/.test(raw.name))fail('マップIDまたは名前を確認してください。');
  const {width:w,height:h,tiles,spawn,exit}=raw;
  if(!int(w,5,15)||!int(h,5,15)||!Array.isArray(tiles)||tiles.length!==h||tiles.some(r=>typeof r!=='string'||r.length!==w||!/^[gruhs#]+$/.test(r)))fail('マップは縦横5〜15マスです。');
  const pass=p=>point(p,w,h)&&tiles[p.y][p.x]!=='#';
  if(!pass(spawn)||!pass(exit)||eq(spawn,exit))fail('開始と出口は別々の通路にしてください。');
  let found=false;const todo=[spawn],seen=new Set([spawn.x+','+spawn.y]);
  for(let i=0;i<todo.length;i++){
    const p=todo[i];if(eq(p,exit)){found=true;break;}
    for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){const q={x:p.x+dx,y:p.y+dy},k=q.x+','+q.y;if(pass(q)&&!seen.has(k)){seen.add(k);todo.push(q);}}
  }
  if(!found)fail('開始から出口へ歩けるようにしてください。');
  return {id:raw.id,name:raw.name.trim(),width:w,height:h,tiles:[...tiles],spawn:{x:spawn.x,y:spawn.y},exit:{x:exit.x,y:exit.y}};
}
function validate(raw){
  if(!raw||raw.version!==VERSION||!Array.isArray(raw.maps)||!Array.isArray(raw.links)||raw.maps.length>12||raw.links.length>24||!raw.rules||typeof raw.rules!=='object'||Array.isArray(raw.rules))fail('制作データの形式が不正です。');
  const maps=raw.maps.map(map), ids=new Set(maps.map(m=>m.id));if(ids.size!==maps.length)fail('マップIDが重複しています。');
  const anchors=new Set();const links=raw.links.map(l=>{
    if(!l||!int(l.chapter,1,14)||!int(l.index,0,2999)||typeof l.match!=='string'||!l.match||l.match.length>1500||!ids.has(l.map)||!actors.includes(l.actor))fail('マップの接続先が不正です。');
    const key=l.chapter+':'+l.index;if(anchors.has(key))fail('同じイベントの後に置ける出口付きマップは1件です。');anchors.add(key);
    if(typeof l.message!=='string'||!l.message.trim()||l.message.length>200)fail('出口のメッセージは1〜200文字にしてください。');
    return {chapter:l.chapter,index:l.index,match:l.match,map:l.map,actor:l.actor,message:l.message.trim()};
  });
  const rules={};for(const k of Object.keys(raw.rules)){
    if(k==='noInterrupts'&&raw.rules[k]===true)rules[k]=true;
    else if(Object.hasOwn(mins,k)&&int(raw.rules[k],mins[k],maxs[k]))rules[k]=raw.rules[k];
    else fail('戦闘ルールが不正です。');
  }
  return {version:VERSION,maps,links,rules};
}
function keyFor(link){return link.chapter+':'+link.index;}
function missing(cfg,story){return cfg.links.filter(l=>story[l.chapter]?.events?.[l.index]!==l.match);}
function fingerprint(cfg){
  const s=JSON.stringify(validate(cfg));let a=2166136261;for(let i=0;i<s.length;i++)a=Math.imul(a^s.charCodeAt(i),16777619);
  return (a>>>0).toString(36)+'-'+s.length;
}
function draft(){return validate(read(DRAFT)||blank());}
function save(cfg){const c=validate(cfg);write(DRAFT,c);return c;}
function rulesFor(cfg,local){return Object.keys(cfg.rules).length?{version:1,...cfg.rules,...(local||{})}:local;}
function find(cfg,ch,i,text){return cfg.links.find(l=>l.chapter===ch&&l.index===i&&l.match===text)??null;}
function userMap(cfg,link){const m=cfg.maps.find(x=>x.id===link.map);return {schema:'gedou.map',version:1,id:m.id,name:m.name,width:m.width,height:m.height,tiles:m.tiles,spawn:{player:m.spawn,dummy:m.exit},exit:m.exit};}
function released(){const now=read(RELEASE);return now?{...now,data:validate(now.data)}:null;}
function receipt(cfg,key){const id=fingerprint(cfg),last=read(TEST)||{};write(TEST,{[id]:{...(last[id]||{}),[key]:true}});}
function tested(cfg){const all=read(TEST)||{};return all[fingerprint(cfg)]||{};}
function promote(cfg,story){
 const c=validate(cfg);if(missing(c,story).length)fail('接続先の本文が変わりました。行を選び直してください。');
 const pass=tested(c);
 if(c.links.some(l=>!pass[keyFor(l)]))fail('すべてのマップで出口まで試遊してください。');
 if(Object.keys(c.rules).length&&!pass.battle)fail('共通ルールを変更したら、戦闘画面を検証版で開いてください。');
 const before=released();if(before)write(PREVIOUS,before);
 const now={id:fingerprint(c),approvedAt:new Date().toISOString(),data:c};write(RELEASE,now);return now;
}
function rollback(){const old=read(PREVIOUS);if(!old)fail('ひとつ前の承認版はありません。');const data=validate(old.data),current=released();write(RELEASE,{...old,data});if(current)write(PREVIOUS,current);return released();}
function validateRelease(r){if(!r||typeof r.approvedAt!=='string'||!Number.isFinite(Date.parse(r.approvedAt)))fail('承認版データが不正です。');const data=validate(r.data);if(r.id!==fingerprint(data))fail('承認時とデータが一致しません。');return {...r,data};}
function exportRelease(){const r=released();if(!r)fail('承認済みデータがありません。');return JSON.stringify(r,null,2)+'\n';}
g.GedouStage=Object.freeze({actors,blank,map,validate,keyFor,missing,fingerprint,draft,save,rulesFor,find,userMap,released,receipt,tested,promote,rollback,exportRelease,validateRelease});
})(window);
