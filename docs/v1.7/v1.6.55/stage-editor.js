(async function(){
'use strict';
const S=window.GedouStage,$=id=>document.getElementById(id);
let cfg=S.blank(),story=[],map;
function say(m,bad=false){$('status').textContent=m;$('status').toggleAttribute('data-error',bad);}
const run=fn=>async()=>{try{await fn();}catch(e){say(e.message,true);}};
const list=(el,items,selected='')=>{el.replaceChildren(...items.map(([v,t])=>new Option(t,v)));if(items.some(x=>String(x[0])===String(selected)))el.value=selected;};
function nextMap(){let i=1;while(cfg.maps.some(m=>m.id==='map-'+i))i++;
return {id:'map-'+i,name:'新しいマップ '+i,width:8,height:6,tiles:Array.from({length:6},(_,y)=>y===0||y===5?'########':'#gggggg#'),spawn:{x:1,y:2},exit:{x:6,y:2}};}
function selectMap(m){
 map=JSON.parse(JSON.stringify(m));$('name').value=map.name;$('width').value=map.width;$('height').value=map.height;paint();
}
function paint(){
 $('grid').style.gridTemplateColumns='repeat('+map.width+',minmax(0,1fr))';
 const cells=map.tiles.flatMap((r,y)=>[...r].map((tile,x)=>{const b=document.createElement('button');b.type='button';
 const start=map.spawn.x===x&&map.spawn.y===y,exit=map.exit.x===x&&map.exit.y===y;
 b.className=start?'start':exit?'exit':tile==='#'?'wall':'';
 b.textContent=start?'始':exit?'出':tile==='#'?'■':'·';b.setAttribute('aria-label',(x+1)+'列 '+(y+1)+'行 '+(start?'開始':exit?'出口':tile==='#'?'壁':'通路'));
 b.onclick=()=>{const brush=$('brush').value;if(brush==='start'||brush==='exit'){if(tile==='#'){say('開始や出口の前に通路を置いてください。',true);return;}if(brush==='start')map.spawn={x,y};else map.exit={x,y};}else{if(brush==='#'&&(start||exit)){say('開始・出口を移してから壁を置いてください。',true);return;}map.tiles[y]=r.slice(0,x)+brush+r.slice(x+1);}paint();};return b;}));
 $('grid').replaceChildren(...cells);
}
function chapter(){return story[+$('chapter').value];}
function events(){
 const c=chapter();if(!c)return;list($('event'),c.events.map((text,i)=>[i,String(i+1).padStart(3,'0')+' '+text.slice(0,62)]),$('event').value);
}
function url(stage,c,i){return './?stage='+stage+'&c='+c+'&i='+i;}
function refresh(){
 cfg=S.draft();list($('maps'),[['','（選択）'],...cfg.maps.map(m=>[m.id,m.name])],map?.id);list($('map-link'),cfg.maps.map(m=>[m.id,m.name]),map?.id);
 const tested=S.tested(cfg);$('links').replaceChildren(...cfg.links.map(l=>{
  const div=document.createElement('div');div.className='item';const s=document.createElement('span');s.textContent=(tested[S.keyFor(l)]?'✓ ':'未検証 ')+'第'+l.chapter+'章 '+(l.index+1)+'行の後：'+cfg.maps.find(m=>m.id===l.map).name;
  const a=document.createElement('a');a.href=url('verify',l.chapter,l.index);a.target='_blank';a.rel='noopener';a.textContent='この接続を検証 ↗';
  const del=document.createElement('button');del.textContent='接続解除';del.onclick=run(()=>{if(confirm('この接続を外しますか？ マップは残ります。')){S.save({...cfg,links:cfg.links.filter(x=>S.keyFor(x)!==S.keyFor(l))});refresh();}});
  div.append(s,a,del);return div;}));
 $('limit').value=cfg.rules.turnLimit??'';$('delay').value=cfg.rules.enemyOpeningDelay??'';$('interrupt').checked=!!cfg.rules.noInterrupts;
 const battle=story.flatMap(c=>c.events.map((e,i)=>({c:c.id,i,e}))).find(x=>x.c===4&&x.e.startsWith('!サイボーグ'));
 if(battle){$('test-battle').href=url('verify',battle.c,battle.i);$('test-battle').target='_blank';$('test-battle').rel='noopener';}
 const rr=S.released(),testedMaps=cfg.links.filter(l=>tested[S.keyFor(l)]).length;
 $('checks').textContent='検証版：接続 '+testedMaps+'/'+cfg.links.length+' 件通過 ／ 戦闘画面 '+(tested.battle?'起動確認済み':'未確認')+'　　承認版：'+(rr?new Date(rr.approvedAt).toLocaleString('ja-JP'):'なし');
 $('approved').hidden=!rr;
}
function saveMap(){map={...map,name:$('name').value};const value=S.map(map);const maps=cfg.maps.filter(m=>m.id!==value.id).concat(value);S.save({...cfg,maps});refresh();say('マップを検証データに保存しました。');}
function resize(){const w=+$('width').value,h=+$('height').value;if(w<5||w>15||h<5||h>15||!Number.isInteger(w)||!Number.isInteger(h))throw Error('縦横は5〜15マスです。');map.name=$('name').value;map.tiles=Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>map.tiles[y]?.[x]||'g').join(''));map.width=w;map.height=h;for(const [k,d] of [['spawn',{x:1,y:1}],['exit',{x:w-2,y:h-2}]])if(map[k].x>=w||map[k].y>=h){map[k]=d;const r=map.tiles[d.y];map.tiles[d.y]=r.slice(0,d.x)+'g'+r.slice(d.x+1);}paint();}
try{
 const response=await fetch('./portrait-studio-story.json',{cache:'no-cache'});if(!response.ok)throw Error('本編のシナリオを読めません。');
 story=(await response.json()).chapters.map(c=>({id:c.id,title:c.title,events:c.rows.map(r=>r.text)}));
 list($('chapter'),story.slice(1).map(c=>[c.id,c.title]),2);list($('actor'),S.actors.map(a=>[a,a]));events();refresh();selectMap(cfg.maps[0]??nextMap());
 $('chapter').onchange=events;$('new').onclick=run(()=>selectMap(nextMap()));$('resize').onclick=run(resize);$('save-map').onclick=run(saveMap);
 $('maps').onchange=()=>{const x=cfg.maps.find(m=>m.id===$('maps').value);if(x)selectMap(x);};
 $('save-link').onclick=run(()=>{
  const c=chapter(),index=+$('event').value,link={chapter:c.id,index,match:c.events[index],map:$('map-link').value,actor:$('actor').value,message:$('exit-message').value};
  S.save({...cfg,links:cfg.links.filter(l=>S.keyFor(l)!==S.keyFor(link)).concat(link)});refresh();say('接続を保存しました。「この接続を検証」から、出口を通って次のイベントへ進めるか確認してください。');
 });
 $('save-rules').onclick=run(()=>{const rules={};if($('limit').value!=='')rules.turnLimit=+$('limit').value;if($('delay').value!=='')rules.enemyOpeningDelay=+$('delay').value;if($('interrupt').checked)rules.noInterrupts=true;S.save({...cfg,rules});refresh();say('共通戦闘ルールを保存しました。');});
 $('sample').onclick=run(()=>{
  if(cfg.links.some(l=>l.chapter===2&&l.index===2))throw Error('確認用の場面にはすでに接続があります。');
  const m=nextMap();m.name='確認用・連絡通路';m.exit={x:3,y:2};
  const link={chapter:2,index:2,match:story[2].events[2],map:m.id,actor:'メイジ',message:'連絡通路を出て、本編へ戻る。'};
  S.save({...cfg,maps:cfg.maps.concat(m),links:cfg.links.concat(link)});selectMap(m);refresh();say('確認用の例を検証版だけに作りました。');
 });
 $('promote').onclick=run(()=>{if(!confirm('検証した内容を、このブラウザーの承認版に反映しますか？ 公開版は変更しません。'))return;S.promote(cfg,story);refresh();say('この端末の承認版に反映しました。');});
 $('rollback').onclick=run(()=>{if(!confirm('この端末の承認版だけをひとつ前に戻しますか？'))return;S.rollback();refresh();say('承認版をひとつ前に戻しました。');});
 $('export').onclick=run(()=>{const a=document.createElement('a'),o=URL.createObjectURL(new Blob([S.exportRelease()],{type:'application/json'}));a.href=o;a.download='gedou-stage-approved.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(o),1200);});
 window.addEventListener('storage',()=>{try{refresh();}catch(e){say(e.message,true);}});
 window.addEventListener('pageshow',()=>{try{refresh();}catch(e){say(e.message,true);}});
}catch(e){say(e.message,true);}
})();