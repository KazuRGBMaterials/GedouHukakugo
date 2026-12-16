// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.

import {createFirebaseGateway} from "../next/cloud/firebase-service.js?v=4";
import {createVersusRoom} from "./versus-room.js?v=net1";
import {shareInvite} from "../next/runtime/invite-share.js?v=1";
'use strict';
const $=id=>document.getElementById(id);
const groups=[
 ['主要キャラクター',['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','ナナシ','ヘルオル','ピエロ','アルゲノン','空絶のカクリ','タチバナ','アンジェ']],
 ['敵・兵器',['ネームレス','サイボーグ','巨大魔法機械','ＣＡＧＥ','狭間の敵','クリーチャー','侵入体','追手','監視兵','追撃隊','改造機体','先遣隊','武人','幹部1','幹部2','幹部3','幹部4','幹部5','拷問者','ローブの人影','敵']],
 ['その他の灼道登場人物（暫定性能）',['ウェイン','四谷','タトール','バルバラッド','ジオ','ニナ','ヒルダ','ヴィクトール','テイマー','諮問官','議長席','社会的責任担当','メイ','コロ']],
 ['蠢動・その他の設定済み人物（暫定性能）',['クロイツ','シス','ジェド','モスキ','ヨシト','エマ','リタ','モブル','ガンマ','キスケ']]
];
const A=['player','ally','ally2','ally3'],B=['enemy','enemy2','enemy3','enemy4'];
const defaults=['ロザ','レイン','ナナシ','メイジ','ヘルオル','那由多','パッツェ','ネームレス'];
const remembered={player:'ロザ',enemy:'ヘルオル'};
function fillNumbers(el,min,max,value){el.replaceChildren();for(let i=min;i<=max;i++){const o=document.createElement('option');o.value=o.textContent=i;el.append(o)}el.value=value}
function selection(){
 const rule=$('rule').value;
 if(rule==='duel')return {rule,a:A.slice(0,1),b:B.slice(0,1)};
 if(rule==='team')return {rule,a:A.slice(0,+$('count-a').value),b:B.slice(0,+$('count-b').value)};
 const n=+$('count-a').value,split=Math.ceil(n/2);return {rule,a:A.slice(0,split),b:B.slice(0,n-split)};
}
function redraw(){
 const {rule,a,b}=selection();$('counts').hidden=rule==='duel';$('b-label').hidden=rule!=='team';
 $('a-title').textContent=rule==='ffa'?'参加人数':'Aチーム人数';
 const local=$('mode').value==='local',network=$('mode').value==='network',ids=[...a,...b];$('fighters').replaceChildren();
 for(const [i,id] of ids.entries()){
  const label=document.createElement('label'),select=document.createElement('select');select.id='fighter-'+id;
  label.textContent=(rule==='ffa'?(i+1)+'P':rule==='duel'?(i+1)+'P':(a.includes(id)?'A'+(a.indexOf(id)+1):'B'+(b.indexOf(id)+1)))+'（'+(network?'通信枠':local||id==='player'||rule==='team'&&a.includes(id)?'手動':'CPU')+'）';
  for(const [name,names] of groups){const g=document.createElement('optgroup');g.label=name;for(const who of names){const o=document.createElement('option');o.value=o.textContent=who;g.append(o)}select.append(g)}
  select.value=remembered[id]||defaults[[...A,...B].indexOf(id)];select.onchange=()=>remembered[id]=select.value;label.append(select);$('fighters').append(label);
 }
 $('rule-help').textContent=rule==='ffa'?'最後の1人が優勝。全員が敵で、同じ色の表示でも味方ではありません。CPU戦では1Pが手動、残りはCPU。':rule==='team'?'最後まで生き残ったチームが勝利。味方にダメージ・技潰し・磁力は発生しません。CPU戦ではA側を切り替えて操作します。':'1対1。相手を倒せば勝利。';
 $('mode').options[2].textContent=rule==='team'?'1台でCPU対戦（A手動／B CPU）':'1台でCPU対戦（1P手動）';
 if(network)$('rule-help').textContent=(rule==='ffa'?'最後の1人が優勝。':rule==='team'?'味方への攻撃・磁力は無効。':'1対1。')+' 通信対戦は1人1端末。ホストが参加人数・キャラを決定。';
 updateNetworkUI();
}
function changeRule(){const rule=$('rule').value;fillNumbers($('count-a'),rule==='ffa'?3:1,rule==='ffa'?8:4,rule==='ffa'?4:2);fillNumbers($('count-b'),1,4,2);redraw()}
$('rule').onchange=changeRule;$('count-a').onchange=$('count-b').onchange=$('mode').onchange=redraw;
let generation=0,match=null;
function start(){
 if($('mode').value==='network'){prepareNetwork();return;}
 const g=++generation,{rule,a,b}=selection(),ids=[...a,...b],local=$('mode').value==='local';
 const roster=Object.fromEntries(ids.map(id=>[id,$('fighter-'+id).value]));
 const humans=local?ids:rule==='team'?a:['player'];match={rule,roster,ids,humans};
 $('setup').hidden=true;$('play').hidden=false;$('swap').hidden=humans.length<2;$('swap').disabled=true;$('status').textContent='読込中…';
 let ready=false;const watch=setTimeout(()=>{if(!ready&&g===generation)bridge.fail('戦闘画面の読み込み時間超過');},15000);
 const bridge={freeVersus:true,localVersus:local,versusMode:rule,versusRoster:roster,versusHumans:humans,c:0,event:[roster[b[0]],100,a.map(id=>roster[id]).join(','),b.length,'versus',1],giftAvailable:false,activeSide:'player',
 hint(message,finished){if(g!==generation)return;ready=true;clearTimeout(watch);const done=!!finished;
 $('status').textContent=done?(bridge.outcome==='相打ち'?'引き分け':rule==='ffa'?(bridge.winner?(ids.indexOf(bridge.winner)+1)+'P '+roster[bridge.winner]+' 優勝':'引き分け'):bridge.outcome==='勝利'?(rule==='team'?'Aチーム 勝利':'1P 勝利'):bridge.outcome==='敗北'?(rule==='team'?'Bチーム 勝利':'2P 勝利'):message):message;
 $('swap').disabled=done||!bridge.canSwitch;if(!done)$('status').textContent+=' ｜ 操作：'+roster[bridge.activeSide];
 },
 done(){if(g===generation)start()},fail(message){if(g!==generation)return;ready=true;clearTimeout(watch);$('status').textContent='読込エラー：'+String(message);$('swap').disabled=true;}
 };
 window.shakudo=bridge;
 $('frame').src='./encounter.html?grid=1&rozaFast=1&motion4=1&rev=1628interrupt&t='+Date.now();
}
$('launch').onclick=start;$('again').onclick=start;$('swap').onclick=()=>window.shakudo?.switchSide?.();
$('back').onclick=()=>{if(room){leaveNetwork();return;}closeFrame();};

const gateway=createFirebaseGateway();
let room=null,connection=null,session=null,members={},latest=null,netPort=null,loading=null,connecting=false,preparing=false,sending=false,waiting=null;
const networkStatus=msg=>{$('net-status').textContent=msg;if(!$('play').hidden)$('status').textContent=msg;};
const rosterSide=(state,uid)=>Object.keys(state?.roster||{}).find(id=>state.roster[id].uid===uid)||null;
function orderedMembers(rows,owner){return Object.keys(rows).sort((a,b)=>(a===owner?-1:b===owner?1:0)||((rows[a].joinedAt||0)-(rows[b].joinedAt||0))||a.localeCompare(b));}
function slotOrder(a,b,rule){if(rule==='ffa')return [...a,...b];const out=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])out.push(a[i]);if(b[i])out.push(b[i]);}return out;}
function updateNetworkUI(){
 const net=$('mode').value==='network',active=!!session,host=!!session?.host,locked=active&&!host;
 $('network-room').hidden=!net;$('mode').disabled=active||connecting;$('rule-box').hidden=net&&locked;$('fighters').hidden=net&&locked;$('rule-help').hidden=net&&locked;
 for(const id of ['net-create','net-join'])$(id).disabled=active||connecting||!gateway.realtimeConfigured;
 $('net-leave').disabled=!active||connecting;$('net-invite').hidden=!active;
 $('net-name').disabled=active;$('net-code').disabled=active;
 const n=Object.keys(members).length,slots=selection().a.length+selection().b.length;
 $('launch').textContent=net?'戦闘準備（ホスト）':'対戦開始';
 $('launch').hidden=net&&locked;
 $('launch').disabled=net&&(!host||preparing||latest?.phase!=='lobby'||n!==slots||n<2);
 $('net-members').textContent=active?'参加者 '+n+'人：'+orderedMembers(members,session.meta.owner).map(uid=>members[uid].label).join('、')+(host?' ／ 選択枠 '+slots+'人':''):'';
 if(active){const u=new URL(location.href);u.searchParams.set('room',session.code);$('net-url').value=u.href;$('net-code').value=session.code;}
}
function closeFrame(){generation++;$('frame').src='about:blank';window.shakudo=null;netPort=null;loading=null;$('play').hidden=true;$('setup').hidden=false;$('again').hidden=false;$('back').textContent='キャラ選択';}
function resultText(state){const b=state.battle;if(b.phase!=='finished')return null;if(b.outcome==='相打ち')return '引き分け';if(state.rule==='ffa'){const winner=state.roster[b.grid.versusWinner];return winner?winner.label+'（'+winner.character+'）優勝':'引き分け';}return b.outcome==='勝利'?(state.rule==='team'?'Aチーム 勝利':'1P 勝利'):(state.rule==='team'?'Bチーム 勝利':'2P 勝利');}
function mountNetwork(state,host){
 const g=++generation,ids=Object.keys(state.roster),a=A.filter(id=>ids.includes(id)),b=B.filter(id=>ids.includes(id)),roster=Object.fromEntries(ids.map(id=>[id,state.roster[id].character]));
 const side=rosterSide(state,connection.uid);netPort=null;
 $('setup').hidden=true;$('play').hidden=false;$('swap').hidden=true;$('again').hidden=true;$('back').textContent='退出';$('status').textContent='通信戦闘を読み込み中…';
 return new Promise((resolve,reject)=>{
  let ready=false;const timeout=setTimeout(()=>{if(!ready){ready=true;reject(Error('戦闘画面の読み込み時間超過'));}},20000);
  const bridge={freeVersus:true,networkVersus:true,networkSide:side,networkHost:host,localVersus:false,versusMode:state.rule,versusRoster:roster,versusHumans:ids,c:0,event:[roster[b[0]],100,a.map(id=>roster[id]).join(','),b.length,'versus',1],giftAvailable:false,activeSide:side,
   hint(message,finished){if(g!==generation)return;const result=latest?.battle&&resultText(latest);$('status').textContent=result||((side?'操作：'+roster[side]:'観戦')+' ｜ '+message);},
   networkReady(port){if(g!==generation||ready)return;ready=true;clearTimeout(timeout);netPort=port;resolve(port);},
   networkSend:sendNetwork,networkStart:()=>room?.start().catch(e=>networkStatus(e.message)),
   done(){},fail(message){if(g!==generation||ready)return;ready=true;clearTimeout(timeout);reject(Error(message));}
  };
  window.shakudo=bridge;$('frame').src='./encounter.html?grid=1&rozaFast=1&motion4=1&rev=1628interrupt&t='+Date.now();
 });
}
const engine={
 lobby:mode=>({schemaVersion:1,protocol:'gedou-versus-2',mode,phase:'lobby',revision:0,roster:{},feedback:{},acks:{},battle:null}),
 async prepareBattle(state,rows,owner,options){
  if(state.phase!=='lobby')return false;
  const {rule,a,b,characters}=options,ids=orderedMembers(rows,owner),slots=slotOrder(a,b,rule);
  if(ids.length!==slots.length||ids.length<2||ids.length>8)throw Error('参加者数と対戦枠数を一致させてください');
  const mapping=Object.fromEntries(slots.map((id,i)=>[id,{uid:ids[i],label:String(rows[ids[i]].label).slice(0,16),character:characters[id]}]));
  const roster=Object.fromEntries([...a,...b].map(id=>[id,mapping[id]])),draft={...state,rule,roster};
  const port=await mountNetwork(draft,true);if(!room)throw Error('ルームから退出しました');
  state.rule=rule;state.roster=roster;state.battle=port.initial();state.phase='planning';state.revision++;return true;
 },
 cleanIntent(raw){
  const kind=raw?.kind,command=String(raw?.command||'');
  if(!['reserve','shift','target','landing','interrupt'].includes(kind))return null;
  if(kind==='reserve'&&!['move','quick','heavy','fire','guard','dodge','jump','jumpSlash','analyzer','magnet','wait'].includes(command))return null;
  if(kind==='interrupt'&&(!['guard','dodge','move','counter','disrupt','cover'].includes(command)||!Number.isSafeInteger(raw.tick)||raw.tick<1))return null;
  const x=Number.isInteger(raw.x)&&raw.x>=0&&raw.x<=30?raw.x:-1,y=Number.isInteger(raw.y)&&raw.y>=0&&raw.y<=30?raw.y:-1;
  if((kind==='landing'||command==='move')&&(x<0||y<0))return null;
  const target=[...A,...B].includes(raw.target)?raw.target:'';
  return {kind,command:kind==='reserve'||kind==='interrupt'?command:'',x,y,target,...(kind==='interrupt'?{tick:raw.tick}:{})};
 },
 applyIntent(state,uid,raw){
  const side=rosterSide(state,uid),input=this.cleanIntent(raw);
  const accepted=!!(side&&input&&state.battle&&netPort?.apply(state.battle,side,input));
  state.feedback[uid]=accepted?'入力を受理しました':'予約条件を満たしていません';state.revision++;return accepted;
 },
 beginBattle(state){if(state.phase!=='planning'||!netPort)return false;netPort.begin(state.battle);state.phase=state.battle.phase;state.revision++;return true;},
 tickBattle(state){if(state.phase!=='running'||!netPort)return false;state.processed=netPort.tick(state.battle);state.phase=state.battle.phase;state.revision++;return true;}
};
// Transport destructures engine methods, so bind methods requiring their receiver.
engine.applyIntent=engine.applyIntent.bind(engine);
function onSnapshot(state,info){
 if(state.protocol!=='gedou-versus-2')return;
 latest=state;session=info;
 const ack=state.acks?.[connection.uid];if(waiting&&ack?.id===waiting){netPort?.status(ack.message);waiting=null;}
 updateNetworkUI();
 if(!state.battle)return;
 if(netPort){netPort.display(state.battle,state.processed);return;}
 if(!loading){loading=mountNetwork(state,info.host).then(port=>{if(latest?.battle)port.display(latest.battle,latest.processed);}).catch(e=>{networkStatus(e.message);closeFrame();}).finally(()=>loading=null);}
}
async function connectNetwork(kind){
 if(connecting||room)return;connecting=true;updateNetworkUI();networkStatus('Firebaseに接続しています…');
 try{
  connection=await gateway.connect('realtime');
  room=createVersusRoom({connection,engine,onState:onSnapshot,onMembers:(rows,info)=>{members=rows;session=info;updateNetworkUI();},onStatus:networkStatus});
  const code=kind==='join'?await room.join($('net-code').value,$('net-name').value):await room.create('versus',$('net-name').value);
  session=room.getSession();const u=new URL(location.href);u.searchParams.set('room',code);history.replaceState(null,'',u);
 }catch(e){await room?.leave();room=null;session=null;latest=null;members={};networkStatus(e.message);}
 finally{connecting=false;updateNetworkUI();}
}
async function prepareNetwork(){
 if(preparing||!session?.host||latest?.phase!=='lobby')return;
 const {rule,a,b}=selection(),characters=Object.fromEntries([...a,...b].map(id=>[id,$('fighter-'+id).value]));
 preparing=true;updateNetworkUI();
 try{await room.prepare({rule,a,b,characters});}catch(e){closeFrame();networkStatus(e.message);}
 finally{preparing=false;updateNetworkUI();}
}
async function sendNetwork(intent){
 if(sending||!room||!rosterSide(latest,connection.uid))return;
 sending=true;netPort?.status('操作を送信中…');
 try{const r=await room.send(intent);if(r.local)netPort?.status(r.accepted?'予約を受理しました':'予約できません');else{waiting=r.id;const ack=latest?.acks?.[connection.uid];netPort?.status(ack?.id===waiting?ack.message:'ホストの受理待ち');if(ack?.id===waiting)waiting=null;}}
 catch(e){netPort?.status(e.message);}finally{sending=false;}
}
async function leaveNetwork(){
 const old=room;room=null;session=null;latest=null;members={};waiting=null;closeFrame();
 try{await old?.leave();}finally{const u=new URL(location.href);u.searchParams.delete('room');history.replaceState(null,'',u);updateNetworkUI();}
}
$('net-create').onclick=()=>connectNetwork('create');$('net-join').onclick=()=>connectNetwork('join');$('net-leave').onclick=leaveNetwork;
$('net-copy').onclick=async()=>{const r=await shareInvite($('net-url').value);if(r==='copied')networkStatus('招待URLをコピーしました');else if(r==='manual'){$('net-url').focus();$('net-url').select();}};
window.addEventListener('pagehide',()=>room?.leave().catch(()=>{}));
const invite=new URLSearchParams(location.search).get('room');if(invite)$('net-code').value=invite.toUpperCase().slice(0,12);
changeRule();if(!gateway.realtimeConfigured)networkStatus('Firebase Realtime Database未設定');
