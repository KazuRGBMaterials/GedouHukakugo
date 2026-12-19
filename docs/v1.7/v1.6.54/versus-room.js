import {makeRoomCode,normalizeRoomCode} from "../next/cloud/identity.js";

export function createVersusRoom({connection,engine,onState=()=>{},onMembers=()=>{},onStatus=()=>{}}){
 const {lobby,prepareBattle,beginBattle,tickBattle,applyIntent,cleanIntent}=engine;
 const {api,db,uid}=connection;
 let active=null;
 const ref=(code,part)=>api.ref(db,"beltRooms/"+code+"/"+part);
 const status=message=>onStatus(message);
 async function stage(label,fn){
  try{return await fn();}catch(e){
   const detail=String(e?.message||e),permission=/permission.denied|permission_denied|permission denied/i.test(detail+" "+(e?.code||""));
   throw Error(label+"："+detail+(permission?" ｜ Realtime Database の beltRooms ルールが公開済みか確認してください":""));
  }
 }
 const memberLabel=label=>String(label||"プレイヤー").trim().slice(0,16)||"プレイヤー";
 async function leave(){
  const old=active;active=null;
  if(!old)return;
  clearTimeout(old.timer);clearInterval(old.fieldTimer);old.unsubs.forEach(fn=>fn());
  try{await api.remove(ref(old.code,"members/"+uid));await api.onDisconnect(ref(old.code,"members/"+uid)).cancel();}catch{}
  status("退出しました");
 }
 function publish(s,strict=false){
  if(active!==s||!s.host)return Promise.resolve();
  const payload=JSON.stringify(s.state);
  if(payload.length>120000){status("同期データが大きすぎます");return Promise.resolve();}
  onState(s.state,s);
  const value={revision:s.state.revision,payload,updatedAt:api.serverTimestamp()};
  s.tail=s.tail.catch(()=>{}).then(()=>{
   if(active!==s)return;
   return api.set(ref(s.code,"state"),value);
  }).catch(e=>{if(strict)throw e;status("戦闘状態の送信エラー："+e.message);});
  return s.tail;
 }
 async function enter(code,meta,label,host){
  const s={code,meta,host,state:host?lobby(meta.mode):null,members:{},unsubs:[],timer:null,tail:Promise.resolve(),seen:new Set(),pending:new Map(),draining:false,drainAgain:false};
  const member=ref(code,"members/"+uid);
  // Deletion of an existing member is owner-authorized; register after creation.
  await stage("参加者登録（beltRooms/members）",()=>api.set(member,{label:memberLabel(label),joinedAt:api.serverTimestamp()}));
  try{await stage("切断時の退出予約（beltRooms/members）",()=>api.onDisconnect(member).remove());}catch(e){try{await api.remove(member);}catch{}throw e;}
  active=s;
  const error=e=>{if(active===s)status("同期エラー："+e.message);};
  s.unsubs.push(api.onValue(ref(code,"members"),snap=>{
   if(active!==s)return;s.members=snap.val()||{};onMembers(s.members,s);
   if(host&&engine.reconcileTeam?.(s.state,s.members)){s.state.revision++;void publish(s);}
   if(!s.members[meta.owner])status("ホストが接続していません。ホスト不在時は進行が止まります");
  },error));
  if(host){
   await stage('初期戦闘状態の登録（beltRooms/state）',()=>publish(s,true));
   async function drain(){
    if(s.draining){s.drainAgain=true;return;}
    s.draining=true;
    try{
     do{
      s.drainAgain=false;
      const pending=[...s.pending.values()].sort((a,b)=>a.id.localeCompare(b.id));
      const processed=[];
      for(const {sender,id,input} of pending){
       if(active!==s)return;
       const key=sender+"/"+id;
       if(s.seen.has(key)){processed.push(key);continue;}
       // Membership and assignment are authoritative on the host; every
       // message gets an explicit acknowledgement, including rejections.
       if(!s.members[sender]){const latest=await api.get(ref(code,"members"));s.members=latest.val()||{};}
       const accepted=!!s.members[sender]&&applyIntent(s.state,sender,input,s.members);
       s.state.acks??={};
       s.state.acks[sender]={id,accepted,message:accepted?(s.state.feedback[sender]||"入力を受理しました"):(s.state.feedback[sender]||"参加者登録が確認できません")};
       s.state.revision++;
       s.seen.add(key);processed.push(key);
      }
      if(processed.length){
       await publish(s,true); // Retain seen keys on failure: retries must never reserve twice.
       for(const key of processed){await api.remove(ref(code,"inputs/"+key));s.pending.delete(key);}
      }
     }while(s.drainAgain&&active===s);
    }catch(e){error(e);}
    finally{s.draining=false;}
   }
   s.unsubs.push(api.onValue(ref(code,"inputs"),snap=>{
    if(active!==s)return;
    const rows=snap.val()||{},next=new Map();
    for(const [sender,items] of Object.entries(rows))
     for(const [id,input] of Object.entries(items||{}))next.set(sender+"/"+id,{sender,id,input});
    for(const key of s.seen)if(!next.has(key))s.seen.delete(key);
    s.pending=next;void drain();
   },error));
   // Keep the authoritative turn clock paused for every one-second cut-in.
   const clock=()=>{
    s.timer=null;
    if(active!==s||document.hidden)return;
    if(s.pending.size)void drain();
    let delay=1600;
    if(s.members[uid]&&tickBattle(s.state,s.members)){
     const b=s.state.battle,keys=new Set();
     for(const hit of b?.grid?.roundHits||[]){
      if(!hit||hit.tick!==b.tick||!(hit.damage>0)||hit.evading||!hit.from)continue;
      const id=s.state.processed?.[hit.from]?.commandId||hit.attack?.id;
      const who=s.state.roster?.[hit.from];const core=id==='heavy'&&(who?.character==='レイン'||who?.name==='レイン'||who?.label==='レイン'||who==='レイン');
      if(id!=='jumpSlash'&&hit.attack?.color!=='red'&&!core)continue;
      keys.add(hit.from+'|'+(hit.attack?.area==='blast'?'blast':id||hit.attack?.name||'red'));
     }
     for(const entry of b?.grid?.rainAnalyzerCutins||[])if(entry.tick===b.tick)keys.add(entry.side+'|analyzer');
     for(const entry of b?.grid?.mageCutins||[])if(entry.tick===b.tick)keys.add(entry.side+'|'+entry.id);
     delay+=1000*keys.size;
     publish(s);
    }
    s.timer=setTimeout(clock,delay);
   };
   function syncVisibility(hidden){
    if(active!==s)return;
    clearTimeout(s.timer);s.timer=null;
    engine.clearFieldInput?.();
    if(s.state.phase==='running'&&s.state.hostAway!==hidden){
     s.state.hostAway=hidden;s.state.revision++;void publish(s);
    }
    if(!hidden)s.timer=setTimeout(clock,1600);
   }
   const visibility=()=>syncVisibility(document.hidden),pagehide=e=>{if(e.persisted)syncVisibility(true);};
   const pageshow=()=>{if(s.timer===null||s.state.hostAway)visibility();};
   document.addEventListener('visibilitychange',visibility);
   window.addEventListener('pagehide',pagehide);window.addEventListener('pageshow',pageshow);
   s.unsubs.push(()=>{document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',pagehide);window.removeEventListener('pageshow',pageshow);});
   visibility();
   let fieldDirty=false,fieldPublishing=false;
   s.fieldTimer=setInterval(()=>{
    if(active!==s||!s.members[uid]||document.hidden)return;
    if(!s.state.field){fieldDirty=false;return;}
    if(engine.tickField?.(s.state,s.members))fieldDirty=true;
    if(!fieldDirty||fieldPublishing)return;
    fieldDirty=false;fieldPublishing=true;
    void publish(s).finally(()=>{fieldPublishing=false;});
   },100);
  }else{
   s.unsubs.push(api.onValue(ref(code,"state"),snap=>{
    if(active!==s)return;
    const data=snap.val();if(!data||typeof data.payload!=="string")return;
    try{
     const next=JSON.parse(data.payload);
     if(next.protocol!==(engine.protocol||"gedou-versus-2")){status("旧通信ルームです。新しい対戦モードでルームを作成してください");return;}
     if(next.schemaVersion!==1||next.mode!==meta.mode||!Number.isSafeInteger(next.revision)||next.revision<(s.state?.revision??-1))return;
     s.state=next;onState(next,s);
    }catch{status("戦闘状態を読み込めません");}
   },error));
  }
  status("ROOM "+code+" · "+(host?"ホスト":"参加者")+" · "+(meta.mode==="coop"?"協力":"対戦"));
  return code;
 }
 async function create(mode,label){
  if(!["coop","versus"].includes(mode))throw Error("不正なモード");
  await leave();
  for(let i=0;i<5;i++){
   const code=makeRoomCode(),meta={owner:uid,mode,createdAt:api.serverTimestamp()};
   // The 12-character random code is checked first. Rules allow metadata
   // creation only when absent, so even a rare concurrent collision is safe.
   const metaRef=ref(code,"meta");
   const existing=await stage("ルームコード確認（beltRooms/meta 読込）",()=>api.get(metaRef));
   if(existing.exists())continue;
   await stage("ルーム作成（beltRooms/meta 書込）",()=>api.set(metaRef,meta));
   return enter(code,meta,label,true);
  }
  throw Error("ルームを作成できません");
 }
 async function join(raw,label){
  const code=normalizeRoomCode(raw);
  if(!code)throw Error("招待コードは12文字です");
  await leave();
  const snap=await stage("ルーム確認（beltRooms/meta 読込）",()=>api.get(ref(code,"meta")));
  if(!snap.exists())throw Error("ルームが見つかりません");
  const meta=snap.val();if(!["coop","versus"].includes(meta.mode))throw Error("不正なルーム");
  if(meta.owner===uid)throw Error("ホストと同じ認証IDです。別端末または別ブラウザのプライベートウィンドウから参加してください");
  return enter(code,meta,label,false);
 }
 async function send(raw){
  const s=active;if(!s?.state)throw Error("未接続");
  const input=cleanIntent(raw);if(!input)throw Error("不正な入力");
  if(s.host){
   const accepted=applyIntent(s.state,uid,input,s.members);
   // Analog input only updates the host's input buffer. The simulated frame
   // carries those results, so a pile of movement writes cannot delay rematch.
   if(!(accepted&&s.state.field&&['landing','reserve'].includes(input.kind)))await publish(s,true);
   return {accepted,local:true};
  }
  const node=api.push(ref(s.code,"inputs/"+uid));
  try{await stage("ゲスト操作送信（beltRooms/inputs）",()=>api.set(node,{...input,at:api.serverTimestamp()}));}
  catch(e){
   if(!/permission.denied|permission_denied|permission denied/i.test(e.message))throw e;
   let membership="確認不可";
   try{const members=await api.get(ref(s.code,"members"));membership=members.val()?.[uid]?"登録済み":"未登録";}catch{}
   const currentUid=connection.auth?.currentUser?.uid;
   const identity=currentUid&&currentUid!==uid?"認証ID変更あり":"認証ID変更なし／未確認";
   throw Error(e.message+" ｜ 参加者："+membership+" ｜ "+identity+" ｜ 種別："+input.kind+" / 技："+(input.command||"なし")+" / 対象："+(input.target||"なし"));
  }
  return {id:node.key,local:false};
 }
 async function prepare(options){
  const s=active;if(!s?.host)throw Error("ホストのみ実行できます");
  if(s.preparing||s.state.phase!=='lobby')throw Error('ロビーに戻ってから開始してください');
  // The room already subscribes to current membership; don't block a rematch
  // on an extra read that can hang when the browser has just resumed.
  if(Object.keys(s.members).length<2)throw Error('2人以上が接続すると開始できます');
  s.preparing=true;
  try{
   if(!await prepareBattle(s.state,s.members,uid,options))throw Error('対戦を開始できませんでした。ロビーで設定を確認してください');
   if(active!==s)throw new DOMException('ルームを退出しました','AbortError');
   // A write is queued for the live connection. UI transitions immediately
   // through onState, even when the previous write has not been acknowledged.
   void publish(s);
  }finally{s.preparing=false;}
 }
 async function start(){
  const s=active;if(!s?.host)throw Error("ホストのみ実行できます");
  if(beginBattle(s.state))await publish(s);
 }
 return Object.freeze({create,join,leave,send,prepare,start,getSession:()=>active,getUid:()=>uid});
}
