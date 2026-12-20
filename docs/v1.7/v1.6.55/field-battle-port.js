// Nested encounter keeps the original field, enemies, position and story bridge alive.
export function createFieldBattlePort({doc=document,win=window,onFinish=()=>{},onFail=()=>{}}={}){
 let active=null;
 function fitTrainingFrame(frame){
  // This one same-origin practice iframe uses the original encounter engine.
  const inner=frame.contentDocument;
  if(!inner?.head)return;
  const style=inner.createElement('style');style.textContent=`
/* The live belts belong before the field in short portrait tutorial panes,
   so even browser controls covering the bottom cannot hide them. */
@media (max-width:600px) and (orientation:portrait) and (min-height:336px){
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug){
  grid-template-rows:24px 30px 14px 54px auto minmax(0,1fr);
  grid-template-areas:"header" "control" "status" "command" "belt" "field";
  gap:2px; padding-block:1px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.page-header{
  height:24px; min-height:24px; max-height:24px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.page-header button{
  height:24px;min-height:24px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.controls{
  height:30px;min-height:30px;margin:0;gap:3px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.controls :is(#start,#undo-reservation){
  height:30px;min-height:30px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.battle-status{
  height:14px;min-height:14px;max-height:14px;margin:0;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.commands{
  --fit-command-target:26px; height:54px; margin:0;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.battle-compact-belt{
  margin:0; --fit-belt-row:10px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.grid-panel{
  --fit-warning:13px;--fit-log:24px; margin:0;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.grid-panel>.battle-compact-inline-feedback:empty{
  display:none;
 }
}`;
  style.textContent+=`
@media (max-width:559px) and (orientation:portrait) and (min-height:201px){
 html[data-tutorial-fit] body.battle-compact #battle-main.battle-snug{
  grid-template-rows:24px 30px 22px auto minmax(0,1fr);
  grid-template-areas:"header header" "status control" "vitals vitals" "belt belt" "field field";
 }
 html[data-tutorial-fit] body.battle-compact #battle-main.battle-snug>.page-header{
  height:24px;min-height:24px;max-height:24px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main.battle-snug>.page-header button{
  height:24px;min-height:24px;
 }
}`;
  style.textContent+=`
@media (orientation:landscape) and (min-width:560px) and (min-height:201px) and (max-height:335px) {
 html[data-tutorial-fit] body.battle-compact #battle-main.battle-snug>.battle-snug-tray:not([hidden]){
  grid-template-rows:30px 11px auto minmax(0,1fr);
 }
 html[data-tutorial-fit] body.battle-compact #battle-main.battle-snug .battle-snug-tray>.battle-compact-belt{grid-row:3/4;align-self:start}
 html[data-tutorial-fit] body.battle-compact #battle-main.battle-snug .battle-snug-tray>.battle-compact-vitals{grid-row:4}
}`;
  inner.head.append(style);inner.documentElement.dataset.tutorialFit='';
 }
 function markTutorial(on){try{win.frameElement?.toggleAttribute('data-gedou-training',on);}catch{}}
 function close(result,reason,detail){
  const session=active;if(!session)return;active=null;win.clearTimeout(session.timeout);
  if(session.payload.tutorial)markTutorial(false);session.overlay.remove();if(win.shakudo===session.bridge)win.shakudo=null;
  if(reason==='error'){win.console?.warn('近接戦闘の起動に失敗',detail);onFail(session.payload,detail);}
  else onFinish(session.payload,result,reason);
 }
 function start(session,attempt){
  if(session!==active)return;
  const {overlay,title,payload}=session;
  win.clearTimeout(session.timeout);
  const frame=doc.createElement('iframe');frame.title=payload.tutorial?'戦闘訓練':'近接戦闘';frame.allow='autoplay; fullscreen';
  const isCurrent=()=>active===session&&session.bridge===bridge;
  function fail(detail){
   if(!isCurrent()||session.ready)return;
   if(attempt===0){start(session,1);return;}
   close(null,'error',detail);
  }
  const bridge={
   event:[payload.enemyName,payload.enemyHP,payload.hero,1,payload.tutorial?'tutorial':'field',1],c:payload.chapter||0,i:0,revisit:true,scenarioTitle:payload.tutorial?'シェルター外縁・戦闘訓練':'フィールド近接戦',giftAvailable:false,
   tutorial:payload.tutorial===true,tutorialPortrait:payload.tutorial?payload.tutorialPortrait:null,playerNameHidden:payload.playerNameHidden===true,
   fieldEncounter:payload.tutorial?null:payload,fieldResult:null,
   hint(message){
    if(!isCurrent())return;
    session.ready=true;win.clearTimeout(session.timeout);
    title.textContent=payload.tutorial?payload.map.name:payload.map.name+'｜'+message;
    if(bridge.fieldResult?.phase==='finished'){session.button.textContent=payload.tutorial?'外縁に戻る':'フィールドへ戻る';session.button.removeAttribute('aria-label');}
   },
   done(){if(isCurrent())close(bridge.fieldResult,'finished');},
   fail
  };
  const prior=session.frame;
  session.frame=frame;session.bridge=bridge;session.ready=false;
  win.shakudo=bridge;
  title.textContent=payload.map.name+(attempt?'｜戦闘を再読み込み中…':'｜戦闘を読み込み中…');
  const url=new URL('../v1.6.54/encounter-fit.html',win.location.href);
  url.search=new URLSearchParams({grid:'1',motion4:'1',rozaFast:'1',rev:payload.tutorial?'jessicaBelts1220':'fieldEncounter1220'});
  if(attempt)url.searchParams.set('retry',String(Date.now()));
  frame.src=url.href;
  frame.addEventListener('error',()=>fail('戦闘ページに接続できませんでした。'),{once:true});
  frame.addEventListener('load',()=>{if(isCurrent()){if(payload.tutorial)fitTrainingFrame(frame);frame.focus();}},{once:true});
  session.timeout=win.setTimeout(()=>fail('戦闘画面の準備がタイムアウトしました。'),attempt?25000:17000);
  if(prior)prior.replaceWith(frame);else overlay.append(frame);
 }
 return {
  get active(){return !!active;},
  open(payload){
   if(active)return false;
   const overlay=doc.createElement('section');overlay.className='field-battle-overlay';if(payload.tutorial)overlay.dataset.training='true';overlay.setAttribute('aria-label',payload.tutorial?'戦闘訓練':'近接戦闘');
   const top=doc.createElement('div');top.className='field-battle-toolbar';
   const title=doc.createElement('strong');
   const button=doc.createElement('button');button.type='button';button.textContent=payload.tutorial?'スキップ':'離脱';if(payload.tutorial)button.setAttribute('aria-label','訓練をスキップ');
   top.append(title,button);overlay.append(top);
   const session=active={payload,overlay,title,button,bridge:null,frame:null,timeout:null,ready:false};
   button.onclick=()=>{if(active!==session)return;const result=session.bridge?.fieldResult;close(result,result?.phase==='finished'?'finished':'retreat');};
   doc.body.append(overlay);if(payload.tutorial)markTutorial(true);start(session,0);
   return true;
  }
 };
}
