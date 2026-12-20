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
  grid-template-columns:minmax(64px,20%) minmax(0,1fr);
  grid-template-rows:24px 30px 54px auto minmax(0,1fr);
  grid-template-areas:"header header" "status control" "command command" "belt belt" "field field";
  gap:2px; padding-block:1px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.page-header{
  height:24px; min-height:24px; max-height:24px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.page-header button{
  height:24px;min-height:24px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.controls{
  height:30px;min-height:30px;min-width:0;margin:0;gap:2px;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.controls :is(button,#start,#undo-reservation){
  box-sizing:border-box;height:30px;min-height:30px;min-width:0;padding:0 1px;
  font-size:9px;line-height:1.08;overflow-wrap:anywhere;
 }
 html[data-tutorial-fit] body.battle-compact #battle-main:not(.battle-snug)>.battle-status{
  height:26px;min-height:0;max-height:26px;margin:0;align-self:center;
  font-size:9px;line-height:11px;overflow-wrap:anywhere;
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
  style.textContent+=`
/* Put move confirmations in the one-line log, not over the portrait or board. */
html[data-tutorial-fit] #battle-main .battle-log-bar>.grid-move-feedback:not([hidden]){
 position:static!important; inset:auto!important; transform:none!important; z-index:auto;
 grid-area:1 / 1; width:100%; min-width:0; max-width:100%; margin:0; text-align:left; border:0;
 padding:0 2px; box-sizing:border-box; font-size:10px; line-height:11px;
 max-height:22px; overflow:auto; overflow-wrap:anywhere; scrollbar-width:none;
}
html[data-tutorial-fit] #battle-main .battle-log-bar:has(>.grid-move-feedback:not([hidden]))>#battle-log-latest{
 display:none;
}
html[data-tutorial-fit] #battle-main .battle-log-bar>#battle-log-open{grid-area:1 / 2}
html[data-tutorial-fit] #battle-main #commands>button>span[data-training-charge]{
 display:block;text-align:center;font-size:0;line-height:10px;white-space:nowrap;
 min-width:0;max-width:100%;letter-spacing:0;
}
html[data-tutorial-fit] #battle-main #commands>button>span[data-training-charge]::before{
 content:attr(data-training-charge);font-size:9px;line-height:10px;
}
html[data-tutorial-fit] #battle-main #commands>button>span[data-training-charge]::after{
 content:"溜";display:inline-block;font-size:7px;line-height:9px;margin-inline-start:2px;
 border-radius:2px;padding:0 1px;background:#6b4b29;color:#fff1bc;vertical-align:1px;
}
@media (max-width:600px) and (orientation:portrait){
 /* Keep the message and history above the board, away from Safari's bottom bar. */
 html[data-tutorial-fit] body.battle-compact #battle-main>.grid-panel>.grid-layout{order:1}
 html[data-tutorial-fit] body.battle-compact #battle-main>.grid-panel .grid-layout>.grid-info{order:-1}
 html[data-tutorial-fit] body.battle-compact #battle-main>.battle-status{
  height:auto;max-height:28px;font-size:10px;line-height:12px;
  overflow:hidden;overflow-wrap:normal;
 }
}
`;
  style.textContent+=`
html[data-tutorial-fit] body.battle-compact #battle-main[data-fixed-intro] .battle-intro-lane{
 flex-basis:36px;height:36px;
}
html[data-tutorial-fit] body.battle-compact #battle-main[data-fixed-intro] #battle-intro-quip:not([hidden]){
 height:100%;padding-block:2px;
}
`;
  inner.head.append(style);inner.documentElement.dataset.tutorialFit='';
  const status=inner.getElementById('battle-status');
  if(status){
   const conciseStatus=()=>{
    const line=status.textContent;
    if(line==='予約受付中'||/^(一時停止|戦闘中) · \d+枠$/.test(line))return;
    const paused=line.match(/^一時停止中 · (\d+) 枠経過 · 予約できます$/);
    const running=line.match(/^戦闘中 · (\d+) 枠経過$/);
    const short=line.startsWith('技や移動を予約し、準備ができたら')?'予約受付中':
      paused?`一時停止 · ${paused[1]}枠`:running?`戦闘中 · ${running[1]}枠`:'';
    if(short){status.title=line;status.textContent=short;}
    else status.removeAttribute('title');
   };
   new win.MutationObserver(conciseStatus).observe(status,{childList:true,characterData:true,subtree:true});
   conciseStatus();
  }
  const commands=inner.getElementById('commands');
  if(commands){
   const markCharge=()=>{
    for(const label of commands.querySelectorAll('button > span:first-child')){
     const name=label.textContent.match(/^(通常攻撃|強打|防御)（溜め）$/)?.[1];
     if(name){if(label.dataset.trainingCharge!==name)label.dataset.trainingCharge=name;}
     else if(label.hasAttribute('data-training-charge'))label.removeAttribute('data-training-charge');
    }
   };
   new win.MutationObserver(markCharge).observe(commands,{childList:true,characterData:true,subtree:true});
   markCharge();
  }
  function dockMoveFeedback(){
   const feedback=inner.querySelector('.grid-move-feedback');
   const log=inner.querySelector('.battle-log-bar');
   if(!feedback||!log)return false;
   log.prepend(feedback);
   return true;
  }
  if(!dockMoveFeedback()){
   const observer=new win.MutationObserver(()=>{if(dockMoveFeedback())observer.disconnect();});
   observer.observe(inner.getElementById('battle-main')??inner.body,{childList:true,subtree:true});
   win.setTimeout(()=>observer.disconnect(),15000);
  }
 }
 function markTutorial(on){try{win.frameElement?.toggleAttribute('data-gedou-training',on);}catch{}}
 function close(result,reason,detail){
  const session=active;if(!session)return;active=null;win.clearTimeout(session.timeout);
  if(session.payload.tutorial)markTutorial(false);session.fitObserver?.disconnect();session.overlay.remove();if(win.shakudo===session.bridge)win.shakudo=null;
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
  const url=new URL('../v1.6.55/encounter-fit.html',win.location.href);
  url.search=new URLSearchParams({grid:'1',motion4:'1',rozaFast:'1',rev:payload.tutorial?'jessicaViewport1220':'fieldViewport1220'});
  if(attempt)url.searchParams.set('retry',String(Date.now()));
  frame.src=url.href;
  frame.addEventListener('error',()=>fail('戦闘ページに接続できませんでした。'),{once:true});
  frame.addEventListener('load',()=>{if(isCurrent()){if(payload.tutorial)fitTrainingFrame(frame);frame.focus();}},{once:true});
  session.timeout=win.setTimeout(()=>fail('戦闘画面の準備がタイムアウトしました。'),attempt?25000:17000);
  if(prior)prior.replaceWith(frame);else overlay.append(frame);
  // WebKit nested frames can ignore a grid item's percentage height. Size the
  // actual frame to the remaining overlay height after the toolbar.
  session.fitObserver?.disconnect();
  const fit=()=>{
   if(session.frame!==frame||active!==session)return;
   const padding=parseFloat(win.getComputedStyle(overlay).paddingBottom)||0;
   const height=Math.max(1,Math.floor(overlay.clientHeight-overlay.firstElementChild.offsetHeight-padding));
   if(frame.style.height!==height+'px')frame.style.height=height+'px';
  };
  if(win.ResizeObserver){session.fitObserver=new win.ResizeObserver(fit);session.fitObserver.observe(overlay);session.fitObserver.observe(overlay.firstElementChild);}
  fit();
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
