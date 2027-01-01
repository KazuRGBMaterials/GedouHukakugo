/* A read-only, in-memory replay of observed battle slots. No battle state,
 * save files, network packets, hidden reservations or game clock are changed. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouBattleReplay=api;})(globalThis,()=>{
'use strict';
const MAX_FRAMES=1000,MAX_ACTORS=12,MAX_HITS=96;
const number=(n,f=0)=>Number.isFinite(n)?Math.round(n*100)/100:f,txt=(s,n=70)=>String(s??'').slice(0,n),sideOK=s=>typeof s==='string'&&/^(player|ally[234]?|enemy[23456]?)$/.test(s),sameTeam=(a,b)=>a==='player'||a.startsWith('ally')?b==='player'||b.startsWith('ally'):b==='enemy'||b.startsWith('enemy');
const ownFor=(ids,p,ffa=false)=>ids.filter(s=>ffa?s===p:sameTeam(s,p));
function snapshot(state,{sides=[],own=[],name=s=>s}={}){
 const safe=sides.filter(s=>sideOK(s)&&state?.[s]).slice(0,MAX_ACTORS),grid=state?.grid;
 const actors=safe.map(id=>{const a=state[id],p=grid?.[id];return {id,name:txt(name(id)),hp:Math.max(0,number(a.hp)),max:Math.max(1,number(a.maxHp,1)),st:own.includes(id)?Math.max(0,number(a.stamina)):null,cell:p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&!p.retired?{x:number(p.x),y:number(p.y),span:Math.max(1,Math.min(4,number(p.span,1)))}:null};});
 return {tick:Math.max(0,number(state?.tick)),actors,columns:Math.max(0,Math.min(31,number(grid?.columns))),rows:Math.max(0,Math.min(31,number(grid?.rows)))};
}
function confirmedHits(state,tick,label){
 const grid=state?.grid,raw=grid?grid.roundHits:Object.entries(state?.lastHits||{}).map(([to,h])=>h&&({...h,to:h.to||to,from:h.from||(to==='player'?'enemy':'player')}));
 return (Array.isArray(raw)?raw:[]).filter(h=>h&&h.tick===tick&&sideOK(h.from)&&sideOK(h.to)).slice(0,MAX_HITS).map(h=>({from:h.from,to:h.to,tech:txt(label(h)),damage:Math.max(0,number(h.damage)),absorbed:Math.max(0,number(h.absorbed)),evading:!!h.evading,guardKnown:Number.isFinite(h.guardFactor),guard:typeof h.guardFactor==='number'&&h.guardFactor<1,clash:!!h.clashWin,multiplier:Number.isFinite(h.multiplier)?number(h.multiplier):null,afterImpact:!!h.afterImpact}));
}
function actualActions(processed,tick,own,label){
 return Object.entries(processed||{}).filter(([side,a])=>sideOK(side)&&a&&a.start<=tick&&a.status!=='pending'&&(a.impact===tick||own.includes(side)&&a.status==='stopped'&&a.end>=tick)).slice(0,MAX_ACTORS).map(([id,a])=>({id,key:id+':'+txt(a.id??[a.start,a.impact,a.commandId].join(':'),50),tech:txt(label(id,a)),status:a.status==='stopped'?'中断':'発動',cost:own.includes(id)&&Number.isFinite(a.spec?.sc)?number(a.spec.sc):null,interrupt:!!a.interrupt}));
}
function aggregate(hits){const map=new Map();for(const h of hits){const key=[h.tick,h.from,h.to,h.tech].join('|'),prior=map.get(key);if(prior){prior.damage+=h.damage;prior.count++;}else map.set(key,{...h,count:1});}return [...map.values()];}
function analysis(frames,own,timeExpired=false){
 const incoming=frames.flatMap(f=>f.hits.filter(h=>own.includes(h.to)).map(h=>({...h,tick:f.tick}))),actual=incoming.filter(h=>h.damage>0),max=aggregate(actual).reduce((a,h)=>!a||h.damage>a.damage?h:a,null);
 const falls=[];for(const f of frames)for(const a of f.after.actors){const before=f.before?.actors.find(x=>x.id===a.id);if(own.includes(a.id)&&a.hp===0&&before?.hp>0)falls.push({id:a.id,tick:f.tick,hpBefore:before.hp,st:before.st,hits:aggregate(f.hits.filter(h=>h.to===a.id&&h.damage>0).map(h=>({...h,tick:f.tick})))});}
 const last=falls.at(-1)||null;
 const totals={damage:actual.reduce((n,h)=>n+h.damage,0),hits:actual.length,unguarded:actual.filter(h=>h.guardKnown&&!h.guard).length,unknown:actual.filter(h=>!h.guardKnown).length,guarded:incoming.filter(h=>h.guard&&!h.evading).length,evading:incoming.filter(h=>h.evading).length,clashes:actual.filter(h=>h.clash).length};
 return {last,finalFalls:last?falls.filter(f=>f.tick===last.tick):[],max,totals,timeExpired};
}
class Recorder{
 constructor(){this.reset();}
 reset(){this.key=null;this.frames=[];this.gaps=0;this.dropped=0;this.origin=null;this.seenActions=new Set();}
 sync(key,initial){if(this.key!==key){this.reset();this.key=key;this.origin=initial;this.gaps=initial?.tick||0;}else if(!this.frames.length&&initial?.tick===0)this.origin=initial;}
 add(key,before,after,state,processed,opts){
  const first=this.key!==key;this.sync(key,before||after);if(first&&!before&&after.tick>0)this.gaps=Math.max(0,after.tick-1);
  if(after.tick<=0||this.frames.at(-1)?.tick===after.tick||this.frames.at(-1)?.tick>after.tick)return false;
  const expected=(this.frames.at(-1)?.tick??this.origin?.tick??0)+1;
  if(after.tick>expected)this.gaps+=after.tick-expected;
  // A missing intermediary state must not be attributed to this slot.
  const prior=before?.tick===after.tick-1?before:null;
  const actions=actualActions(processed,after.tick,opts.own,opts.actionLabel).filter(a=>{if(this.seenActions.has(a.key))return false;this.seenActions.add(a.key);return true;});
  this.frames.push({tick:after.tick,before:prior,after,hits:confirmedHits(state,after.tick,opts.hitLabel),actions});
  if(this.frames.length>MAX_FRAMES){const lost=this.frames.shift();for(const a of lost.actions)this.seenActions.delete(a.key);this.dropped++;}
  return true;
 }
}
function create(doc,win){
 const recorder=new Recorder();let getPresentation=null,playTimer=null,index=0;
 const button=doc.createElement('button');button.id='battle-replay-open';button.type='button';button.textContent='敗因分析・リプレイ';button.hidden=true;button.setAttribute('aria-haspopup','dialog');
 button.style.cssText='position:fixed;right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));z-index:2100;min-height:38px;padding:8px 12px;max-width:46vw;background:#142840;color:#f8ddb0;border:1px solid #cead74;border-radius:7px;font:700 12px/1.15 system-ui;box-shadow:0 4px 15px #0009;touch-action:manipulation';
 doc.body.append(button);
 const dialog=doc.createElement('dialog');dialog.id='battle-replay-dialog';dialog.setAttribute('aria-label','敗因分析と戦闘リプレイ');dialog.innerHTML='<header><b>戦闘リプレイ / 敗因分析</b><button type="button" data-close aria-label="閉じる">×</button></header><p class="br-note" data-note></p><section class="br-summary" data-summary></section><div class="br-controls"><button type="button" data-first aria-label="最初の枠">|‹</button><button type="button" data-prev aria-label="前の枠">‹</button><button type="button" data-play>再生</button><button type="button" data-next aria-label="次の枠">›</button><button type="button" data-last aria-label="最後の枠">›|</button><output data-count></output></div><input type="range" data-range min="0" value="0" aria-label="振り返る枠"><div class="br-visual"><div class="br-board" data-board role="img" aria-label="枠終了時のキャラ位置"></div><div class="br-actors" data-actors></div></div><section class="br-events" data-events></section><p class="br-note">記録した確定結果を再表示しています。再戦・セーブには影響しません。</p>';
 const style=doc.createElement('style');style.textContent=`
#battle-replay-open[hidden]{display:none!important}
#battle-replay-dialog{box-sizing:border-box;width:min(760px,96vw);max-width:none;max-height:94dvh;overflow-y:auto;overscroll-behavior:contain;margin:auto;padding:10px 12px;background:#111c29;color:#f4e9d5;border:1px solid #ab966e;border-radius:11px;box-shadow:0 15px 80px #000;line-height:1.4;font:13px/1.4 system-ui,sans-serif;touch-action:pan-y}
#battle-replay-dialog::backdrop{background:#02070ddc}
#battle-replay-dialog header{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;color:#ffdc9e;gap:5px}
#battle-replay-dialog button{min-width:34px;min-height:34px;padding:4px 8px;background:#29384e;color:#ffe9c8;border:1px solid #687a95;border-radius:5px;font:700 13px system-ui;touch-action:manipulation}
#battle-replay-dialog button:disabled{opacity:.35}
#battle-replay-dialog .br-note{font-size:11px;color:#a9bdd2;line-height:1.3;margin:5px 0}
#battle-replay-dialog .br-summary{background:#1d2b38;border-left:3px solid #d0ac67;border-radius:5px;padding:6px 9px;margin:5px 0}
#battle-replay-dialog h3{font-size:13px;line-height:1.2;color:#f4dda6;margin:4px 0}
#battle-replay-dialog p{margin:3px 0}
#battle-replay-dialog .br-controls{display:flex;align-items:center;justify-content:center;gap:5px;margin-top:8px;flex-wrap:wrap}
#battle-replay-dialog output{white-space:nowrap;font-weight:bold;padding:0 3px}
#battle-replay-dialog input[type=range]{display:block;width:100%;height:22px;accent-color:#e9c683}
#battle-replay-dialog .br-visual{display:grid;grid-template-columns:minmax(120px,1fr) minmax(128px,1fr);gap:8px;align-items:start}
#battle-replay-dialog .br-board{display:grid;position:relative;width:100%;max-height:28vh;min-height:75px;aspect-ratio:var(--br-ratio);background:#253b44;border:1px solid #607b85;background-image:linear-gradient(#7b8b972c 1px,transparent 1px),linear-gradient(90deg,#7b8b972c 1px,transparent 1px);background-size:calc(100% / var(--br-cols)) calc(100% / var(--br-rows));border-radius:5px;overflow:hidden}
#battle-replay-dialog .br-marker{display:grid;place-items:center;min-width:0;max-width:100%;min-height:0;overflow:hidden;background:#88a9d7c4;color:#101b2b;border:1px solid #dcf0ff;align-self:stretch;margin:1px;border-radius:4px;font:bold clamp(8px,2.6vw,13px) system-ui}
#battle-replay-dialog .br-marker[data-foe]{background:#da9a91ca;border-color:#ffd6bc}
#battle-replay-dialog[data-anonymous] .br-board,#battle-replay-dialog[data-anonymous] .br-actors{filter:grayscale(1)}
#battle-replay-dialog .br-marker[data-down]{opacity:.35;filter:grayscale(1)}
#battle-replay-dialog .br-actors{display:grid;gap:3px}
#battle-replay-dialog .br-actor{display:grid;grid-template-columns:1fr auto;gap:3px;font-size:11px;line-height:1.05}
#battle-replay-dialog .br-hp{grid-column:1/-1;height:4px;background:#263a50;border-radius:3px;overflow:hidden}
#battle-replay-dialog .br-hp i{display:block;background:#8edbad;height:100%}
#battle-replay-dialog .br-events{margin-top:7px;padding-top:5px;border-top:1px solid #496078}
#battle-replay-dialog .br-hit{padding:3px 0;border-bottom:1px solid #ffffff14;font-size:12px}
#battle-replay-dialog .br-hit[data-incoming]{color:#ffbcab}
@media(max-height:450px) and (orientation:landscape){#battle-replay-dialog{padding:5px 10px;max-height:95dvh}#battle-replay-dialog .br-summary{padding:4px}#battle-replay-dialog .br-visual{grid-template-columns:1fr 1fr}#battle-replay-dialog .br-board{max-height:34vh}}
`;doc.head.append(style);doc.body.append(dialog);
 const q=k=>dialog.querySelector('[data-'+k+']'),names=new Map();
 const stop=()=>{if(playTimer!==null){win.clearInterval(playTimer);playTimer=null;}q('play').textContent='再生';};
 const close=()=>{stop();if(dialog.open){if(dialog.close)dialog.close();else dialog.open=false;}button.focus?.();};
 dialog.addEventListener('close',stop);dialog.addEventListener('cancel',stop);
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop();});win.addEventListener('pagehide',stop);
 function draw(){
  const frames=recorder.frames,p=getPresentation?.();if(!p||!frames.length)return;
  dialog.toggleAttribute('data-anonymous',!!p.anonymous);
  const f=frames[Math.min(index,frames.length-1)],own=p.own||[],mask=v=>p.mask?.(v)||v,who=id=>mask(p.anonymous?((own.includes(id)?'味方':'敵')+' '+(id==='player'||id==='enemy'?1:id.startsWith('ally')?(Number(id.match(/\d+$/)?.[0])||1)+1:Number(id.match(/\d+$/)?.[0])||2)):(names.get(id)||id));
  for(const row of frames)for(const item of row.after.actors)names.set(item.id,item.name);
  const label=t=>p.anonymous?'技':mask(t||'攻撃');
  const summary=analysis(frames,own,p.timeExpired),out=q('summary');out.replaceChildren();
  const para=(parent,value,tag='p')=>{const el=doc.createElement(tag);el.textContent=value;parent.append(el);return el;};
  para(out,'確定した事実','h3');
  if(summary.timeExpired)para(out,'敗北条件：制限枠に到達（時間切れ）。');
  for(const l of summary.finalFalls){para(out,'戦闘不能：'+l.tick+'枠目・'+who(l.id)+'（直前HP '+l.hpBefore+'）'+(l.hits.length?'。この枠の被弾 '+l.hits.map(h=>label(h.tech)+' '+h.damage+(h.count>1?'（'+h.count+'連撃合計）':'')).join(' ／ '):'。原因を個別の技に特定できる記録なし。'));}
  if(summary.max)para(out,'最大被弾：'+summary.max.tick+'枠目　'+who(summary.max.from)+' → '+who(summary.max.to)+'　'+label(summary.max.tech)+' '+summary.max.damage+'ダメージ'+(summary.max.count>1?'（同じ枠の'+summary.max.count+'連撃合計）':'')+'。');
  const t=summary.totals;para(out,'記録内 被弾 '+t.hits+'回（非防御 '+t.unguarded+(t.unknown?'・防御情報なし '+t.unknown:'')+'）／ 防御 '+t.guarded+' ／ 回避 '+t.evading+' ／ 競り負け被弾 '+t.clashes+'。');
  para(out,'改善候補（推定）','h3');
  if(summary.max){const h=summary.max;para(out,h.guard?'防御しても大きく被弾。前の枠で範囲外への移動か回避を予約する手を試す。':h.clash?'技がかち合った枠を確認し、タイミング・技Lv・相性を見直す。':'大きく被弾した'+h.tick+'枠目に、防御・回避・範囲外への移動を合わせられるか試す。');}
  else para(out,'HP・位置・残り枠を確認し、次回の行動順を検討する。');
  if(summary.last?.st!==null&&summary.last?.st!==undefined)para(out,'戦闘不能直前の表示ST '+summary.last.st+'。予約と回復の枠を見直す材料に。');
  q('note').textContent=(p.anonymous?'喪った記憶や色は名称表示を省略。 ':'')+(recorder.gaps||recorder.dropped?'観測できなかった／保持上限を超えた枠があります（'+(recorder.gaps+recorder.dropped)+'枠）。確定できる記録のみ表示。':'観測できた全枠を記録。');
  q('count').textContent=f.tick+'枠目（'+(index+1)+'/'+frames.length+'）';
  const range=q('range');range.max=String(Math.max(0,frames.length-1));range.value=String(index);q('first').disabled=q('prev').disabled=index===0;q('last').disabled=q('next').disabled=index===frames.length-1;
  const board=q('board'),actors=q('actors');board.replaceChildren();actors.replaceChildren();board.hidden=!f.after.columns||!f.after.rows;
  if(!board.hidden){board.style.gridTemplateColumns='repeat('+f.after.columns+',1fr)';board.style.gridTemplateRows='repeat('+f.after.rows+',1fr)';board.style.setProperty('--br-cols',f.after.columns);board.style.setProperty('--br-rows',f.after.rows);board.style.setProperty('--br-ratio',f.after.columns+' / '+f.after.rows);}
  for(const item of f.after.actors){if(item.cell&&!board.hidden){const mark=doc.createElement('span');mark.className='br-marker';mark.textContent=who(item.id).slice(0,3);mark.title=who(item.id);mark.toggleAttribute('data-foe',!own.includes(item.id));mark.toggleAttribute('data-down',item.hp===0);mark.style.gridColumn=(item.cell.x+1)+' / span '+item.cell.span;mark.style.gridRow=(item.cell.y+1)+' / span '+item.cell.span;board.append(mark);}
   const el=doc.createElement('div');el.className='br-actor';para(el,who(item.id),'span');const old=f.before?.actors.find(a=>a.id===item.id);const hp='HP '+item.hp+'/'+item.max+(old&&old.hp!==item.hp?' ('+(item.hp-old.hp>0?'+':'')+(item.hp-old.hp)+')':'');para(el,hp+(own.includes(item.id)&&item.st!==null?' ST '+item.st+(old&&old.st!==null&&old.st!==item.st?' ('+(item.st-old.st>0?'+':'')+number(item.st-old.st)+')':''):''),'span');const bar=doc.createElement('div');bar.className='br-hp';const ink=doc.createElement('i');ink.style.width=Math.min(100,item.hp/item.max*100)+'%';bar.append(ink);el.append(bar);actors.append(el);
  }
  const events=q('events');events.replaceChildren();para(events,'この枠の確定結果','h3');
  for(const a of f.actions){para(events,who(a.id)+'：'+label(a.tech)+' '+a.status+(a.interrupt?'（割込）':'')+(own.includes(a.id)&&a.cost!==null?' / SC '+a.cost:''));}
  for(const h of f.hits){const line=para(events,who(h.from)+' → '+who(h.to)+'　'+label(h.tech)+'　'+(h.evading?'回避成功':h.damage+' ダメージ')+(h.guard?'・防御':'')+(h.absorbed?'・吸収 '+h.absorbed:'')+(h.clash?'・かち合い勝利':'')+(!p.anonymous&&h.multiplier!==null&&h.multiplier!==1?'・倍率 '+h.multiplier:''));line.className='br-hit';line.toggleAttribute('data-incoming',own.includes(h.to));}
  if(!f.actions.length&&!f.hits.length)para(events,'確定した技・被弾の記録なし（移動・回復などのHP/ST/位置変化は上に表示）。');
  if(!f.before)para(events,'直前枠を観測できなかったため、HP変化の原因は断定しません。');
 }
 function set(n){index=Math.max(0,Math.min(recorder.frames.length-1,n));draw();}
 function toggle(){if(playTimer!==null){stop();return;}if(index>=recorder.frames.length-1)set(0);q('play').textContent='停止';playTimer=win.setInterval(()=>{if(index>=recorder.frames.length-1){stop();return;}set(index+1);},450);}
 button.onclick=()=>{if(!recorder.frames.length)return;index=recorder.frames.length-1;names.clear();draw();if(!dialog.open&&dialog.showModal)dialog.showModal();else dialog.open=true;q('range').focus();};
 q('close').onclick=close;q('first').onclick=()=>{stop();set(0);};q('prev').onclick=()=>{stop();set(index-1);};q('play').onclick=toggle;q('next').onclick=()=>{stop();set(index+1);};q('last').onclick=()=>{stop();set(recorder.frames.length-1);};q('range').oninput=()=>{stop();set(Number(q('range').value));};
 // Modal keyboard events cannot reach the live game's shortcuts.
 dialog.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close();}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();set(index+(e.key==='ArrowLeft'?-1:1));}});
 return {recorder,sync(key,initial){if(recorder.key!==key&&dialog.open)close();recorder.sync(key,initial);},record:(...args)=>recorder.add(...args),show(available,presentation){getPresentation=presentation;button.hidden=!available||!recorder.frames.length;if(button.hidden&&dialog.open)close();},close};
}
return Object.freeze({MAX_FRAMES,snapshot,confirmedHits,actualActions,analysis,Recorder,ownFor,create});
});