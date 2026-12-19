// Nested encounter keeps the original field, enemies, position and story bridge alive.
export function createFieldBattlePort({doc= document,win=window,onFinish=()=>{},onFail=()=>{}}={}){
 let active=null;
 function close(result,reason){
  const session=active;if(!session)return;active=null;clearTimeout(session.timeout);
  session.overlay.remove();if(win.shakudo===session.bridge)win.shakudo=null;
  if(reason==='error')onFail(session.payload);
  else onFinish(session.payload,result,reason);
 }
 return {
  get active(){return !!active;},
  open(payload){
   if(active)return false;
   const overlay=doc.createElement('section');overlay.className='field-battle-overlay';overlay.setAttribute('aria-label','近接戦闘');
   const top=doc.createElement('div');top.className='field-battle-toolbar';
   const title=doc.createElement('strong');title.textContent=payload.map.name;
   const button=doc.createElement('button');button.type='button';button.textContent='離脱';
   const frame=doc.createElement('iframe');frame.title='近接戦闘';frame.allow='autoplay; fullscreen';
   top.append(title,button);overlay.append(top,frame);
   const bridge={
    event:[payload.enemyName,payload.enemyHP,payload.hero,1,'field',1],c:payload.chapter||0,i:0,revisit:true,scenarioTitle:'フィールド近接戦',giftAvailable:false,
    fieldEncounter:payload,fieldResult:null,
    hint(message){if(active?.bridge!==bridge)return;clearTimeout(active.timeout);title.textContent=payload.map.name+'｜'+message;
      if(bridge.fieldResult?.phase==='finished')button.textContent='フィールドへ戻る';},
    done(){close(bridge.fieldResult,'finished');},
    fail(){close(null,'error');}
   };
   active={payload,overlay,bridge,timeout:setTimeout(()=>close(null,'error'),20000)};
   button.onclick=()=>close(bridge.fieldResult,bridge.fieldResult?.phase==='finished'?'finished':'retreat');
   win.shakudo=bridge;
   frame.src=new URL('./encounter.html?grid=1&motion4=1&rozaFast=1&rev=battleRestore1219',win.location.href).href;
   frame.addEventListener('error',()=>close(null,'error'),{once:true});doc.body.append(overlay);frame.addEventListener('load',()=>frame.focus(),{once:true});
   return true;
  }
 };
}
