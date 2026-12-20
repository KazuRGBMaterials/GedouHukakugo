// Same-origin backup of v1.6.54 campaign only. No auth, settings, editor or network-room keys.
export const STORY_KEY='gedou.shakudo.story.1.7.v1.6.54';
export const MAX_FILE=1000000;
const SCHEMA='gedou-campaign-backup', RECOVERY=STORY_KEY+'.before-import';
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
const keys=storage=>Array.from({length:storage.length},(_,i)=>storage.key(i)).filter(Boolean);
function validStory(s){
 return obj(s)&&int(s.c,0,14)&&int(s.i,0,3000)&&int(s.point,0,3000)&&
  typeof s.slot==='string'&&/^[0-9a-z]{1,32}$/.test(s.slot)&&
  Array.isArray(s.lost)&&s.lost.length<=100&&s.lost.every(x=>typeof x==='string'&&x.length<100)&&
  obj(s.choice)&&Object.keys(s.choice).length<=3000&&Object.entries(s.choice).every(([k,v])=>/^\d+-\d+$/.test(k)&&typeof v==='string'&&v.length<=500)&&
  (s.complete===undefined||typeof s.complete==='boolean')&&
  (s.giftConsumed===undefined||typeof s.giftConsumed==='boolean')&&
  (s.timelineRev===undefined||int(s.timelineRev,1,16));
}
function scope(k,slot){
 if(k==='gedou.field.xp.v1.'+slot)return 'xp';
 if(new RegExp('^(shakudo17map2-|shakudo168revisit-|shakudo17special-\\d+-)\\d+-\\d+-'+slot+'$').test(k))return 'field';
 return null;
}
function validField(s){return obj(s)&&s.schema==='gedo-field-save'&&s.version===1&&s.mode==='main'&&
 typeof s.mapFingerprint==='string'&&/^[a-f0-9]{8}$/.test(s.mapFingerprint)&&
 Number.isFinite(s.x)&&Number.isFinite(s.y)&&s.x>=0&&s.y>=0&&s.x<=100000&&s.y<=100000&&
 ['N','NE','E','SE','S','SW','W','NW'].includes(s.facing)&&int(s.skill,0,3)&&
 (s.xSkill===undefined||int(s.xSkill,0,3))&&typeof s.savedAt==='string'&&Number.isFinite(Date.parse(s.savedAt))}
function validXP(s){return obj(s)&&obj(s.heroes)&&obj(s.awarded)&&Object.values(s.heroes).every(n=>int(n,0,1e7))&&Object.values(s.awarded).every(x=>x===true);}
export function validate(a){
 if(!obj(a)||a.schema!==SCHEMA||a.version!==1||a.release!=='1.6.54'||!validStory(a.story)||
 !Array.isArray(a.related)||a.related.length>2000||typeof a.exportedAt!=='string'||!Number.isFinite(Date.parse(a.exportedAt)))
 throw Error('v1.6.54の有効な本編バックアップではありません。');
 const seen=new Set();
 for(const pair of a.related){
  if(!Array.isArray(pair)||pair.length!==2||typeof pair[0]!=='string'||seen.has(pair[0]))
   throw Error('関連セーブの形式が不正です。');
  const kind=scope(pair[0],a.story.slot);
  if(!(kind==='xp'?validXP(pair[1]):kind==='field'&&validField(pair[1])))throw Error('関連セーブの形式が不正です。');
  seen.add(pair[0]);
 }
 if(new TextEncoder().encode(JSON.stringify(a)).length>MAX_FILE)throw Error('バックアップが大きすぎます。');
 return a;
}
export function capture(storage){
 const raw=storage.getItem(STORY_KEY);
 if(raw===null)return null;
 const story=JSON.parse(raw);
 if(!validStory(story))throw Error('このブラウザの本編セーブを読み取れません。');
 const related=keys(storage).filter(k=>scope(k,story.slot)).sort().map(k=>[k,JSON.parse(storage.getItem(k))]);
 return validate({schema:SCHEMA,version:1,release:'1.6.54',exportedAt:new Date().toISOString(),story,related});
}
export function restore(storage,archive,expected=null){
 validate(archive);
 if(storage.getItem(STORY_KEY)!==expected)throw Error('確認後に本編セーブが更新されました。本編のタブを閉じてやり直してください。');
 const current=capture(storage), writes=new Map(archive.related.map(([k,v])=>[k,JSON.stringify(v)]));
 for(const k of keys(storage))if(scope(k,archive.story.slot)&&!writes.has(k))writes.set(k,null);
 writes.set(STORY_KEY,JSON.stringify(archive.story));
 const previous=new Map(), applied=[];
 try{
  if(current)storage.setItem(RECOVERY,JSON.stringify(current));
  for(const [k,v] of writes){
   previous.set(k,storage.getItem(k));applied.push(k);
   if(v===null)storage.removeItem(k);else storage.setItem(k,v);
   if(storage.getItem(k)!==v)throw Error('保存を確認できませんでした。');
  }
 }catch(e){
  let rolledBack=true;
  for(const k of applied.reverse())try{
   const v=previous.get(k);
   if(v===null)storage.removeItem(k);else storage.setItem(k,v);
   if(storage.getItem(k)!==v)rolledBack=false;
  }catch{rolledBack=false;}
  throw Error(rolledBack?'復元できませんでした。元のセーブは変更していません。':'元に戻し切れませんでした。「復元前の控え」または手元のファイルを使ってください。');
 }
}
export function recovery(storage){
 const raw=storage.getItem(RECOVERY);
 return raw===null?null:validate(JSON.parse(raw));
}
export function label(a){return a?'第'+a.story.c+'章・イベント '+(a.story.i+1)+(a.story.complete?'（クリア済み）':''):'なし';}
