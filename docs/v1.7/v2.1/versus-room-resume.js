import {makeRoomCode,normalizeRoomCode} from "../next/cloud/identity.js";

// Idle is not a disconnect. A missing connection pauses authoritative progression,
// retains the room and is described as recoverable for up to a minute.
export const HOST_RECOVERY_GRACE_MS=60000;
const IDLE_HEARTBEAT_MS=5000,GUEST_POLL_MS=1250,GUEST_STALE_MS=2500,REPAIR_RETRY_MS=2500;

// Reconnectable host-authoritative room. Existing RTDB paths and protocol are unchanged.
export function createVersusRoom({connection,engine,onState=()=>{},onMembers=()=>{},onStatus=()=>{}}){
 const {lobby,prepareBattle,beginBattle,tickBattle,applyIntent,cleanIntent}=engine;
 const {api,db,uid}=connection;
 let active=null;
 const ref=(code,part)=>api.ref(db,"beltRooms/"+code+"/"+part);
 const status=message=>onStatus(message);
 const memberLabel=label=>String(label||"プレイヤー").trim().slice(0,16)||"プレイヤー";
 const protocol=engine.protocol||"gedou-versus-2";
 const clone=x=>JSON.parse(JSON.stringify(x));
 const present=s=>!!s.members[s.meta.owner];
 const newLease=()=>makeRoomCode()+"-"+Date.now().toString(36);
 const running=s=>active===s&&!s.leaving&&s.initialized&&!s.leaseLost&&s.connected&&s.registered&&s.host&&present(s)&&!document.hidden&&!s.state?.hostAway&&!s.resuming;
 const awayText="ホストが一時離脱中です。復帰すると続きから再開します";
 const waitingText="接続を確認中です（60秒の猶予・自動復帰待ち）。試合は保持されています";
 async function stage(label,fn){
  try{return await fn();}catch(e){
   const detail=String(e?.message||e),permission=/permission.denied|permission_denied|permission denied/i.test(detail+" "+(e?.code||""));
   throw Error(label+"："+detail+(permission?" ｜ Realtime Database の beltRooms ルールが公開済みか確認してください":""));
  }
 }
 function parseState(value,meta){
  if(!value||typeof value.payload!=="string")return null;
  try{const x=JSON.parse(value.payload);
   return x.protocol===protocol&&x.schemaVersion===1&&x.mode===meta.mode&&Number.isSafeInteger(x.revision)&&x.revision>=0&&x.revision===value.revision&&["lobby","planning","running","finished"].includes(x.phase)&&x.settings&&typeof x.settings==="object"&&x.roster&&typeof x.roster==="object"&&(x.phase==="lobby"||!!(x.field||x.battle))?x:null;
  }catch{return null;}
 }
 function showGuest(s){
  if(active!==s||!s.state||s.leaving)return;
  const away=!s.connected||(s.membersReady&&!present(s))||s.awaitingHost||!!s.state.hostAway;
  const reason=s.state.hostAwayReason;
  const explicit=reason==="manual"||reason==="pageexit"||reason==="lease";
  // Actual transport interruption still pauses the match; never destroy the room
  // or falsely declare a short interruption to be a permanent disconnect.
  if(!away){s.graceSince=null;clearTimeout(s.graceTimer);s.graceTimer=null;}
  else if(s.graceSince===null)s.graceSince=Date.now();
  const remaining=away&&!explicit?HOST_RECOVERY_GRACE_MS-(Date.now()-s.graceSince):0;
  const recovering=remaining>0;
  if(recovering&&s.graceTimer===null)s.graceTimer=setTimeout(()=>{s.graceTimer=null;showGuest(s);},remaining+1);
  if(!recovering){clearTimeout(s.graceTimer);s.graceTimer=null;}
  try{onState({...s.state,hostAway:away,hostRecovering:recovering},s);}catch(e){status('参加者の画面更新エラー：'+e.message);}
  if(away)status(recovering?waitingText:awayText);
 }
 function clearClock(s){clearTimeout(s.timer);s.timer=null;engine.clearFieldInput?.();}
 function clearRepair(s){clearTimeout(s.repairTimer);s.repairTimer=null;}
 function emitHost(s){if(active===s&&!s.leaving)try{const recovering=s.state.hostAway&&["visibility","network","presence"].includes(s.state.hostAwayReason);onState(recovering?{...s.state,hostRecovering:true}:s.state,s);}catch(e){status('対戦画面の更新エラー：'+e.message);}}
 function publish(s,strict=false,emit=true){
  if(active!==s||!s.host||!s.state||!s.connected||s.leaseLost)return strict?Promise.reject(Error("通信が切断されています")):Promise.resolve(false);
  const payload=JSON.stringify(s.state);
  if(payload.length>120000){status("同期データが大きすぎます");return strict?Promise.reject(Error("同期データが大きすぎます")):Promise.resolve(false);}
  const value={revision:s.state.revision,payload,updatedAt:api.serverTimestamp()};
  if(emit)emitHost(s);
  s.pendingPublishes++;
  const task=s.tail.catch(()=>{}).then(async()=>{
   if(active!==s||!s.connected||s.leaseLost)return false;
   // Never overwrite a newer checkpoint with an old queued write after reconnect.
   if(typeof api.runTransaction==="function"){
    const result=await bounded(api.runTransaction(ref(s.code,"state"),previous=>{
     const prior=previous?parseState(previous,s.meta):null;
     if(prior?.ownerLease&&prior.ownerLease!==s.ownerLease&&!(s.takeoverRevision===prior.revision&&s.takeoverLease===prior.ownerLease))return;
     if(previous&&Number.isSafeInteger(previous.revision)&&previous.revision>=value.revision){
      if(previous.revision===value.revision&&previous.payload===value.payload)return previous;
      // An already acknowledged newer snapshot of this same host is not a lost lease.
      if(previous.revision>value.revision&&prior?.ownerLease===s.ownerLease)return previous;
      return;
     }
     return value;
    },{applyLocally:false}),5500);
    if(!result.committed)throw Error("新しい同期状態が存在します。ルームに再参加してください");
    s.takeoverRevision=null;s.takeoverLease=null;
   }else await bounded(api.set(ref(s.code,"state"),value),5500);
   s.lastPublishAck=Date.now();return true;
  }).finally(()=>{s.pendingPublishes=Math.max(0,s.pendingPublishes-1);});
  s.tail=task;
  return task.catch(e=>{
   if(active===s&&!s.leaving){if(/新しい同期状態/.test(e.message)){s.leaseLost=true;clearClock(s);clearRepair(s);s.state.hostAway=true;s.state.hostAwayReason="lease";void api.onDisconnect(ref(s.code,"members/"+uid)).cancel().catch(()=>{});emitHost(s);}status("戦闘状態の送信エラー："+e.message);}
   if(strict)throw e;return false;
  });
 }
 function bounded(p,ms=3500){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error("通信応答待ち")),ms);Promise.resolve(p).then(v=>{clearTimeout(timer);resolve(v);},e=>{clearTimeout(timer);reject(e);});});}
 async function leave(){
  const s=active;if(!s||s.leaving)return;
  s.leaving=true;clearClock(s);clearRepair(s);clearTimeout(s.graceTimer);clearTimeout(s.refreshTimer);clearInterval(s.fieldTimer);s.unsubs.forEach(fn=>fn());s.unsubs=[];
  if(s.host&&s.state&&s.connected&&!s.leaseLost){
   s.state.hostAway=true;s.state.hostAwayReason="manual";delete s.state.transition;s.state.revision++;
   try{await bounded(publish(s,true,false));}catch{/* Last acknowledged server checkpoint remains recoverable. */}
  }
  if(active!==s)return;
  active=null;
  if(s.connected&&!s.leaseLost)try{
   await bounded(api.remove(ref(s.code,"members/"+uid)));
   await bounded(api.onDisconnect(ref(s.code,"members/"+uid)).cancel());
  }catch{/* retain server-side disconnect cleanup */}
  status(s.host?"一時退出しました。同じ招待コードで復帰できます":"退出しました");
 }
 function pageExit(){
  const s=active;if(!s||s.leaving)return;
  if(!s.host){void leave();return;}
  // pagehide is best-effort only. RTDB onDisconnect is the fallback if the page is killed.
  clearClock(s);
  if(s.host&&s.state&&s.connected&&!s.leaseLost){s.state.hostAway=true;s.state.hostAwayReason="pageexit";delete s.state.transition;s.state.revision++;void publish(s,false,false);}
 }
 async function enter(code,meta,label,host,restored=null){
  const s={code,meta,host,state:host?(restored?clone(restored):lobby(meta.mode)):null,members:{},membersReady:false,unsubs:[],timer:null,fieldTimer:null,tail:Promise.resolve(),seen:new Set(restored?.transportSeen||[]),pending:new Map(),draining:false,drainAgain:false,connected:true,resuming:!!(host&&restored),leaving:false,awaitingHost:false,missingRevision:-1,lastStateAt:0,guestRefreshing:false,refreshTimer:null,graceSince:null,graceTimer:null,repairTimer:null,pendingPublishes:0,lastPublishAck:0,registered:false,registration:null,leaseStamp:null,leaseLost:false,initialized:false,label:memberLabel(label),ownerLease:host?newLease():null,takeoverRevision:restored?.revision??null,takeoverLease:restored?.ownerLease??null};
  if(host){s.state.ownerLease=s.ownerLease;if(restored&&s.state.phase==='lobby')delete s.state.transition;}
  const member=ref(code,"members/"+uid);
  active=s;
  const error=e=>{if(active===s&&!s.leaving)status("同期エラー："+e.message);};
  async function register(reconnecting=false){
   if(s.registration)return s.registration;
   s.registration=(async()=>{
    if(reconnecting&&host){const existing=(await bounded(api.get(member),10000)).val();if(existing&&s.leaseStamp!==null&&existing.joinedAt!==s.leaseStamp){s.leaseLost=true;throw Error("別の画面でホストが復帰しています");}}
    await stage("参加者登録（beltRooms/members）",()=>bounded(api.set(member,{label:s.label,joinedAt:api.serverTimestamp()}),10000));
    try{await stage("切断時の退出予約（beltRooms/members）",()=>bounded(api.onDisconnect(member).remove(),10000));}
    catch(e){try{await api.remove(member);}catch{}throw e;}
    const registered=(await bounded(api.get(member),10000)).val();if(!registered||!Number.isFinite(registered.joinedAt))throw Error("参加登録を確認できません");s.leaseStamp=registered.joinedAt;s.registered=true;
   })();
   try{await s.registration;}finally{s.registration=null;}
  }
  try{await register();}catch(e){if(active===s)active=null;throw e;}
  if(active!==s)return code;
  s.unsubs.push(api.onValue(ref(code,"members"),snap=>{
   if(active!==s||s.leaving)return;
   const previous=s.membersReady&&present(s);
   s.members=snap.val()||{};s.membersReady=true;onMembers(s.members,s);
   if(!host){
    if(!present(s)){s.awaitingHost=true;s.missingRevision=Math.max(s.missingRevision,s.state?.revision??-1);}
    // Only a newer server checkpoint, not presence alone, can resume a suspended match.
    if(present(s)&&s.awaitingHost&&s.state&&!s.state.hostAway&&s.state.revision>s.missingRevision)s.awaitingHost=false;
    showGuest(s);
   }else{
    if(!s.registration&&s.leaseStamp!==null&&s.members[uid]&&s.members[uid].joinedAt!==s.leaseStamp){s.leaseLost=true;clearClock(s);clearRepair(s);s.state.hostAway=true;s.state.hostAwayReason="lease";void api.onDisconnect(member).cancel().catch(()=>{});emitHost(s);status("別の画面でホストが復帰しています。この画面の対戦は停止しました");return;}
    if(!present(s)){const repair=s.connected&&s.initialized&&!s.leaseLost;clearClock(s);s.registered=false;if(repair)void repairPresence();return;}
    if(!s.resuming&&!s.state.hostAway&&engine.reconcileTeam?.(s.state,s.members)){s.state.revision++;void publish(s);}
    if(!previous&&s.resuming)void finishResume();
   }
  },error));
  // Reapply the latest server state even if the realtime listener missed a notification.
  // Same-revision redraws recover views after Safari has suspended a tab.
  function acceptGuestState(value,force=false){
   if(active!==s||s.leaving||host)return false;
   const next=parseState(value,meta);
   if(!next){if(value)status("対戦バージョンまたは同期データが異なります");return false;}
   if(next.revision<(s.state?.revision??-1))return false;
   s.lastStateAt=Date.now();
   if(next.revision===(s.state?.revision??-1)&&!force)return false;
   s.state=next;
   if(present(s)&&s.awaitingHost&&!next.hostAway&&next.revision>s.missingRevision)s.awaitingHost=false;
   showGuest(s);return true;
  }
  async function refreshGuestState(force=false){
   if(host||active!==s||s.leaving||!s.connected||document.hidden||s.guestRefreshing)return;
   s.guestRefreshing=true;
   try{const snap=await bounded(api.get(ref(code,"state")),4500);if(active===s&&!s.leaving&&s.connected)acceptGuestState(snap.val(),force);}
   catch(e){if(active===s&&!s.leaving&&s.connected)status("画面の再同期を待っています");}
   finally{s.guestRefreshing=false;}
  }
  let repairing=false;
  function retryPresence(){
   if(active!==s||s.leaving||s.leaseLost||!s.connected||s.repairTimer!==null)return;
   s.repairTimer=setTimeout(()=>{s.repairTimer=null;void repairPresence();},REPAIR_RETRY_MS);
  }
  async function repairPresence(){
   if(repairing||s.leaseLost||active!==s||s.leaving||!s.connected||!host)return;
   clearRepair(s);
   repairing=true;s.resuming=true;s.state.hostAway=true;s.state.hostAwayReason="presence";emitHost(s);
   let repaired=false;
   try{
    const next=parseState((await bounded(api.get(ref(code,"state")),8000)).val(),meta);
    if(active!==s||s.leaving||!s.connected)return;
    if(!next)throw Error("保存された対戦状態の確認待ち");
    if(next.ownerLease&&next.ownerLease!==s.ownerLease){s.leaseLost=true;clearRepair(s);s.state.hostAwayReason="lease";void api.onDisconnect(member).cancel().catch(()=>{});status("別の画面でホストが復帰しています");return;}
    s.state=clone(next);s.state.ownerLease=s.ownerLease;s.state.hostAway=true;s.state.hostAwayReason="presence";if(s.state.phase==='lobby')delete s.state.transition;s.state.revision++;s.seen=new Set(next.transportSeen||[]);
    await register(true);if(active!==s||s.leaving||!s.connected||s.leaseLost)return;
    if(!await publish(s,true))throw Error("復帰状態の送信待ち");
    repaired=true;void finishResume();schedule(400);
   }catch(e){error(e);}
   finally{repairing=false;if(!repaired)retryPresence();}
  }
  async function drain(){
   if(s.draining){s.drainAgain=true;return;}
   if(s.preparing||s.transitioning)return;
   if(active!==s||s.leaving||s.leaseLost||!s.connected||!present(s)||!host)return;
   s.draining=true;
   try{
    do{
     s.drainAgain=false;
     const pending=[...s.pending.values()].sort((a,b)=>a.id.localeCompare(b.id));
     const processed=[];let returned=false;
     for(const {sender,id,input} of pending){
      if(active!==s||s.leaving||!s.connected)return;
      const key=sender+"/"+id;
      const tickMatch=id.match(/~R([0-9]{1,16})~T([1-9][0-9]{0,15})$/);
      const actualInput=tickMatch?{...input,wireRound:Number(tickMatch[1]),wireTick:Number(tickMatch[2])}:input;
      if(s.seen.has(key)){processed.push(key);continue;}
      // Commands queued during a host absence are acknowledged but never replayed.
      if(running(s)&&!s.members[sender]){const latest=await api.get(ref(code,"members"));s.members=latest.val()||{};}
      const canApply=running(s);
      const phase=s.state.phase;
      const accepted=canApply&&!returned&&!!s.members[sender]&&applyIntent(s.state,sender,actualInput,s.members);
      if(accepted&&phase!=='lobby'&&s.state.phase==='lobby'){returned=true;s.transitioning=true;}
      s.state.acks??={};
      s.state.acks[sender]={id,accepted,message:accepted?(s.state.feedback[sender]||"入力を受理しました"):(!canApply?awayText:(s.state.feedback[sender]||"参加者登録が確認できません"))};
      s.state.revision++;s.seen.add(key);processed.push(key);
     }
     if(processed.length){
      s.state.transportSeen=[...s.seen].slice(-256);
      const ok=await publish(s,true,!s.leaving&&!returned);
      if(!ok)return;
      if(returned){s.transitioning=false;emitHost(s);}
      for(const key of processed){if(active!==s||s.leaving||!s.connected)return;await api.remove(ref(code,"inputs/"+key));s.pending.delete(key);}
     }
    }while(s.drainAgain&&active===s&&!s.leaving&&s.connected);
   }catch(e){error(e);}
   finally{s.draining=false;s.transitioning=false;}
  }
  const clock=()=>{
   s.timer=null;
   if(active!==s||s.leaving)return;
   if(s.resuming){void finishResume();schedule(400);return;}
   if(!running(s)||s.preparing||s.transitioning){if(!document.hidden)schedule(400);return;}
   if(s.pending.size)void drain();
   let delay=1600;
   if(tickBattle(s.state,s.members)){
    const b=s.state.battle,keys=new Set(),harvestKeys=new Set();
    for(const hit of b?.grid?.roundHits||[]){
     if(!hit||hit.tick!==b.tick||!(hit.damage>0)||hit.evading||!hit.from)continue;
     if(hit.harvestIndex){harvestKeys.add(hit.from);continue;}
     const id=s.state.processed?.[hit.from]?.commandId||hit.attack?.id;
     const who=s.state.roster?.[hit.from];const core=id==='heavy'&&(who?.character==='レイン'||who?.name==='レイン'||who?.label==='レイン'||who==='レイン');
     if(id!=='jumpSlash'&&hit.attack?.color!=='red'&&!core)continue;
     keys.add(hit.from+'|'+(hit.attack?.area==='blast'?'blast':id||hit.attack?.name||'red'));
    }
    for(const entry of b?.grid?.rainAnalyzerCutins||[])if(entry.tick===b.tick)keys.add(entry.side+'|analyzer');
    for(const entry of b?.grid?.mageCutins||[])if(entry.tick===b.tick)keys.add(entry.side+'|'+entry.id);
    delay+=1000*keys.size+3300*harvestKeys.size;void publish(s);
   }
   schedule(delay);
  };
  function schedule(ms=1600){if(active!==s||s.leaving||s.leaseLost||!host||document.hidden||s.timer!==null)return;s.timer=setTimeout(clock,ms);}
  let finishing=false;
  async function finishResume(){
   if(finishing||active!==s||s.leaving||!host||!s.initialized||s.leaseLost||!s.resuming||!s.connected||!s.registered||!present(s)||document.hidden||engine.canResume?.(s.state)===false)return;
   finishing=true;
   try{
    // Wait for the input subscription's current state before accepting new input.
    const snap=await api.get(ref(code,"inputs"));if(active!==s||s.leaving||!s.connected)return;
    const rows=snap.val()||{};for(const [sender,items] of Object.entries(rows))for(const [id,input] of Object.entries(items||{}))s.pending.set(sender+"/"+id,{sender,id,input});
    if(s.pending.size){await drain();if(s.draining||s.pending.size)return;}
    if(active!==s||s.leaving||!s.connected||!present(s)||document.hidden)return;
    engine.clearFieldInput?.();
    s.state.hostAway=false;delete s.state.hostAwayReason;s.state.revision++;
    if(await publish(s,true)){s.resuming=false;status("ホストが復帰しました。同じ試合を再開します");}
   }catch(e){if(active===s){s.state.hostAway=true;error(e);}}
   finally{finishing=false;schedule(400);}
  }
  if(host){
   if(restored){s.state.hostAway=true;s.state.hostAwayReason="presence";s.state.revision++;await stage("保存された対戦の復元",()=>publish(s,true));}
   else await stage("初期戦闘状態の登録（beltRooms/state）",()=>publish(s,true));
   s.initialized=true;
   s.unsubs.push(api.onValue(ref(code,"inputs"),snap=>{
    if(active!==s||s.leaving)return;
    const rows=snap.val()||{},next=new Map();
    for(const [sender,items] of Object.entries(rows))for(const [id,input] of Object.entries(items||{}))next.set(sender+"/"+id,{sender,id,input});
    for(const key of s.seen)if(!next.has(key))s.seen.delete(key);
    s.pending=next;
    if(!s.resuming)void drain();
   },error));
   function visibility(){
    if(active!==s||s.leaving||s.leaseLost)return;
    clearClock(s);
    if(document.hidden){
     // Do not continue simulating unseen, but short screen-lock/app-switch periods
     // are a recoverable pause, not a room disconnect.
     if(!s.state.hostAway){s.state.hostAway=true;s.state.hostAwayReason="visibility";s.state.revision++;void publish(s);}
    }else if(!s.registered||s.membersReady&&!present(s)){void repairPresence();}
    else if(s.state.hostAway){s.resuming=true;void finishResume();schedule(400);}
    else schedule();
   }
   const pagehide=e=>{if(e.persisted)visibility();else pageExit();};
   const pageshow=()=>visibility();
   document.addEventListener("visibilitychange",visibility);
   window.addEventListener("pagehide",pagehide);window.addEventListener("pageshow",pageshow);
   s.unsubs.push(()=>{document.removeEventListener("visibilitychange",visibility);window.removeEventListener("pagehide",pagehide);window.removeEventListener("pageshow",pageshow);});
   visibility();
   let fieldDirty=false,fieldPublishing=false,lastFieldAck=0,lastFieldAttempt=0;
   s.fieldTimer=setInterval(()=>{
    if(!running(s)||s.preparing||s.transitioning)return;
    const field=s.state.field;
    if(!field)fieldDirty=false;
    else if(engine.tickField?.(s.state,s.members))fieldDirty=true;
    const now=Date.now(),moving=!!field&&field.phase!=='finished';
    // Field updates retain the existing moving cadence. Lobby, grid planning,
    // user pauses and finished screens also send an input-independent heartbeat.
    const interval=moving&&!s.state.paused?1000:IDLE_HEARTBEAT_MS;
    const idleDue=now-Math.max(lastFieldAck,s.lastPublishAck)>=interval;
    if(fieldPublishing||now-lastFieldAttempt<90||(!fieldDirty&&(!idleDue||s.pendingPublishes)))return;
    const dirty=fieldDirty;if(!dirty)s.state.revision++;
    fieldDirty=false;fieldPublishing=true;lastFieldAttempt=now;
    void publish(s).then(ok=>{if(ok)lastFieldAck=Date.now();else if(dirty)fieldDirty=true;}).finally(()=>{fieldPublishing=false;});
   },100);
  }else{
   s.initialized=true;s.refreshGuest=refreshGuestState;
   s.unsubs.push(api.onValue(ref(code,"state"),snap=>acceptGuestState(snap.val()),error));
   // WebKit may suspend JS/network callbacks while an iPhone changes tabs or locks.
   const guestVisible=()=>{if(!document.hidden){showGuest(s);void refreshGuestState(true);}};
   document.addEventListener("visibilitychange",guestVisible);window.addEventListener("pageshow",guestVisible);
   s.unsubs.push(()=>{document.removeEventListener("visibilitychange",guestVisible);window.removeEventListener("pageshow",guestVisible);});
   // Poll missed real-time updates in lobby as well; the former lobby exclusion
   // could leave a guest waiting indefinitely until a later field heartbeat.
   s.fieldTimer=setInterval(()=>{if(Date.now()-s.lastStateAt>GUEST_STALE_MS)void refreshGuestState();},GUEST_POLL_MS);
  }
  // Firebase disconnect removes presence. Re-register on the same UID after the
  // transport reconnects, and restore the last server checkpoint before resuming.
  s.unsubs.push(api.onValue(api.ref(db,".info/connected"),snap=>{
   if(active!==s||s.leaving||s.leaseLost)return;
   const now=snap.val()===true;if(now===s.connected)return;
   s.connected=now;
   if(!now){
    s.registered=false;clearClock(s);
    if(host){clearRepair(s);s.resuming=true;s.state.hostAway=true;s.state.hostAwayReason="network";emitHost(s);}
    else showGuest(s);
    status("通信が切断されました。再接続を待っています");return;
   }
   if(host){void repairPresence();return;}
   void (async()=>{
    try{
     await register(true);if(active!==s||s.leaving||!s.connected||s.leaseLost)return;
     // A guest's own reconnection does not require the still-present host to publish.
     if(present(s)&&s.state&&!s.state.hostAway)s.awaitingHost=false;
     showGuest(s);void refreshGuestState(true);
    }catch(e){error(e);}
   })();
  },error));
  status("ROOM "+code+" · "+(host?"ホスト":"参加者")+" · "+(meta.mode==="coop"?"協力":"対戦")+(restored?"（復帰）":""));
  return code;
 }
 async function create(mode,label){
  if(!["coop","versus"].includes(mode))throw Error("不正なモード");
  await leave();
  for(let i=0;i<5;i++){
   const code=makeRoomCode(),meta={owner:uid,mode,createdAt:api.serverTimestamp()};
   const metaRef=ref(code,"meta");
   const existing=await stage("ルームコード確認（beltRooms/meta 読込）",()=>api.get(metaRef));
   if(existing.exists())continue;
   await stage("ルーム作成（beltRooms/meta 書込）",()=>api.set(metaRef,meta));
   return enter(code,meta,label,true);
  }
  throw Error("ルームを作成できません");
 }
 async function join(raw,label,{hostResume=true}={}){
  const code=normalizeRoomCode(raw);if(!code)throw Error("招待コードは12文字です");
  await leave();
  const snap=await stage("ルーム確認（beltRooms/meta 読込）",()=>api.get(ref(code,"meta")));
  if(!snap.exists())throw Error("ルームが見つかりません");
  const meta=snap.val();if(!["coop","versus"].includes(meta.mode))throw Error("不正なルーム");
  if(meta.owner===uid){
   if(!hostResume)throw Error("ホストと同じ認証IDのため参加できません。対戦参加者として再接続してください");
   const members=(await stage("ホスト接続確認",()=>api.get(ref(code,"members")))).val()||{};
   const value=(await stage("保存された対戦の読込",()=>api.get(ref(code,"state")))).val();
   const restored=parseState(value,meta);
   if(!restored)throw Error("保存された対戦状態がありません。元の部屋は上書きしません");
   if(members[uid]&&!restored.hostAway)throw Error("同じホストが接続中です。元の画面を一時退出してから復帰してください");
   return enter(code,meta,label,true,restored);
  }
  return enter(code,meta,label,false);
 }
 async function send(raw){
  const s=active;if(!s?.state)throw Error("未接続");
  if(s.leaving||s.leaseLost||!s.connected||!s.registered||s.state.hostAway||s.resuming||!present(s)||(!s.host&&s.awaitingHost))throw Error(awayText);
  const input=cleanIntent(raw);if(!input)throw Error("不正な入力");
  if(s.host){
   if(s.preparing||s.transitioning)throw Error("対戦の切替中です。少しお待ちください");
   const returning=input.kind==="shift"&&input.x===19;
   if(returning)s.transitioning=true;
   try{
    const accepted=applyIntent(s.state,uid,input,s.members);
    if(!(accepted&&s.state.field&&["landing","reserve"].includes(input.kind)))await publish(s,true,!returning);
    return {accepted,local:true};
   }finally{if(returning){s.transitioning=false;emitHost(s);}}
  }
  const pushed=api.push(ref(s.code,"inputs/"+uid));
  const {wireRound,wireTick,...payload}=input;
  const key=Number.isSafeInteger(wireTick)&&wireTick>0&&Number.isSafeInteger(wireRound)&&wireRound>=0?pushed.key+"~R"+wireRound+"~T"+wireTick:pushed.key;
  const node=key===pushed.key?pushed:ref(s.code,"inputs/"+uid+"/"+key);
  try{await stage("ゲスト操作送信（beltRooms/inputs）",()=>api.set(node,{...payload,at:api.serverTimestamp()}));}
  catch(e){
   if(!/permission.denied|permission_denied|permission denied/i.test(e.message))throw e;
   let membership="確認不可";
   try{const members=await api.get(ref(s.code,"members"));membership=members.val()?.[uid]?"登録済み":"未登録";}catch{}
   const currentUid=connection.auth?.currentUser?.uid;
   const identity=currentUid&&currentUid!==uid?"認証ID変更あり":"認証ID変更なし／未確認";
   throw Error(e.message+" ｜ 参加者："+membership+" ｜ "+identity+" ｜ 種別："+input.kind+" / 技："+(input.command||"なし")+" / 対象："+(input.target||"なし"));
  }
  if(input.kind==="shift"&&input.x===19&&s.refreshTimer===null){s.refreshTimer=setTimeout(()=>{s.refreshTimer=null;void s.refreshGuest?.();},500);}
  return {id:key,local:false};
 }
 async function prepare(options){
  const s=active;if(!s?.host||!running(s))throw Error("ホストの接続を確認してください");
  if(s.preparing||s.transitioning||s.state.phase!=="lobby")throw Error("ロビーに戻ってから開始してください");
  if(Object.keys(s.members).length<2)throw Error("2人以上が接続すると開始できます");
  s.preparing=true;const source=s.state;
  try{
   const onGridPrepare=notice=>{
    if(active!==s||s.leaving||s.state!==source||s.leaseLost||!s.connected||source.phase!=='lobby')return;
    // A lobby-only preview never advances simulation. The guest can begin its
    // own iframe loading concurrently while authoritative state remains on host.
    source.transition={kind:'grid',round:notice.round,rule:notice.rule,roster:clone(notice.roster),musicTrack:notice.musicTrack};source.revision++;
    void publish(s,false,false);
   };
   if(!await prepareBattle(source,s.members,uid,{...options,onGridPrepare}))throw Error("対戦を開始できませんでした。ロビーで設定を確認してください");
   if(active!==s||s.leaving||s.state!==source||s.leaseLost||!s.connected)throw new DOMException("以前の戦闘の読み込みを中止","AbortError");
   delete source.transition;await publish(s,true,false);
  }finally{
   s.preparing=false;
   if(active===s&&s.state===source&&source.transition){delete source.transition;source.revision++;void publish(s,false,false);}
   emitHost(s);
  }
 }
 async function start(){
  const s=active;if(!s?.host||!running(s))throw Error("ホストの接続を確認してください");
  if(beginBattle(s.state))await publish(s);
 }
 return Object.freeze({create,join,leave,pageExit,send,prepare,start,getSession:()=>active,getUid:()=>uid});
}
