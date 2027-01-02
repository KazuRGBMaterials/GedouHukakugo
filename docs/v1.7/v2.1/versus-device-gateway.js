// Online-versus identity is per browser installation; room membership uses Firebase UID, never IP.
import {firebaseConfig} from '../assets/firebase-config.js?v=4';
import {normalizeRoomCode} from '../next/cloud/identity.js';
const SDK='https://www.gstatic.com/firebasejs/12.11.0/';
const KEY='gedou.versus.guest-app.v2';
const freshName=()=>{const bytes=crypto.getRandomValues(new Uint8Array(16));return 'gedou-versus-guest-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');};
export function createGuestGateway({config=firebaseConfig,importer=url=>import(url),storage=globalThis.localStorage,makeName=freshName}={}){
 let promise=null;
 return {connect(){if(!promise)promise=(async()=>{
  let name;try{name=storage?.getItem(KEY)}catch{}
  if(!/^gedou-versus-guest-[a-f0-9]{32}$/.test(name||'')){name=makeName();try{storage?.setItem(KEY,name)}catch{}}
  const [appApi,authApi,api]=await Promise.all(['firebase-app.js','firebase-auth.js','firebase-database.js'].map(f=>importer(SDK+f)));
  const app=appApi.getApps().find(a=>a.name===name)||appApi.initializeApp(config,name);
  const auth=authApi.getAuth(app);
  if(typeof auth.authStateReady==='function')await auth.authStateReady();
  if(!auth.currentUser)await authApi.signInAnonymously(auth);
  if(!auth.currentUser?.uid)throw Error('対戦用の匿名認証に失敗しました');
  return Object.freeze({app,auth,authSdk:authApi,uid:auth.currentUser.uid,api,db:api.getDatabase(app)});
 })().catch(e=>{promise=null;throw e});return promise;}};
}
// Wait for the RTDB transport to actually be online before creating/entering a room.
export function waitForVersusConnection(connection,ms=12000){
 return new Promise((resolve,reject)=>{
  let done=false,unsub=null;
  const timer=setTimeout(()=>finish(Error('対戦サーバーとの接続を確認できません。Wi-Fiまたはモバイル通信を確認して再試行してください')),ms);
  function finish(err){if(done)return;done=true;clearTimeout(timer);unsub?.();err?reject(err):resolve(connection);}
  try{unsub=connection.api.onValue(connection.api.ref(connection.db,'.info/connected'),snap=>{if(snap.val()===true)finish();},finish);if(done)unsub?.();}
  catch(e){finish(e);}
 });
}
// Authentication happens before the RTDB transport wait. Bound that read-only
// setup independently: resolving the late SDK/auth promise never creates a room.
export const VERSUS_AUTH_TIMEOUT_MS=25000,VERSUS_META_TIMEOUT_MS=12000;
function withDeadline(work,ms,message){
 let timer;
 return Promise.race([Promise.resolve().then(work),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),ms);})]).finally(()=>clearTimeout(timer));
}
export async function connectVersusParticipant({gateway,guestGateway,kind,rawCode,wait=waitForVersusConnection,authTimeoutMs=VERSUS_AUTH_TIMEOUT_MS,metaTimeoutMs=VERSUS_META_TIMEOUT_MS}){
 const authenticate=work=>withDeadline(work,authTimeoutMs,'対戦サーバーに接続できませんでした。認証に時間がかかっています。通信状況を確認して再試行するか、ページを再読み込みしてください。');
 let connection=await wait(await authenticate(()=>gateway.connect('realtime')));
 if(kind!=='join')return connection;
 const code=normalizeRoomCode(rawCode);if(!code)throw Error('招待コードは12文字です');
 const meta=(await withDeadline(()=>connection.api.get(connection.api.ref(connection.db,'beltRooms/'+code+'/meta')),metaTimeoutMs,'ルームに接続できませんでした。ルーム情報の読込に時間がかかっています。通信状況を確認して再試行してください。')).val();
 if(!meta)throw Error('ルームが見つかりません');
 if(meta.owner!==connection.uid)return connection;
 // The user pressed Join, not Host Resume. Use an isolated anonymous participant.
 // Do not sign out/reset the default Firebase identity or take over the existing host.
 connection=await wait(await authenticate(()=>guestGateway.connect()));
 if(connection.uid===meta.owner)throw Error('参加者用の認証情報がホストと同一です。元のホストはそのまま維持しています。');
 return connection;
}
