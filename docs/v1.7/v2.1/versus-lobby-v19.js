// Lobby envelopes extend the existing authenticated, host-read input channel.
// shift normally has no coordinates. Opcodes 20–26 use its two bounded
// integers; no change to Firebase authentication, validation or write access.
export const DUMMY='テストダミー';
export const A=['player','ally','ally2','ally3'],B=['enemy','enemy2','enemy3','enemy4'];
export const rules=['duel','team','ffa'],hpChoices=[50,75,100,125,150,200,250,300,350,400,450,500];
export const defaults=['ロザ','レイン','ナナシ','メイジ','ヘルオル','那由多','パッツェ','ネームレス'];
export const settings=()=>({rule:'duel',a:1,b:1,total:3,stage:'grid',members:{},cpus:{}});
export const envelope=(x,y,target='')=>({kind:'shift',command:'',x,y,target});
export const slotIds=[...A,...B];
export const MAX_VERSUS_HP=500;
export const clampVersusHP=value=>Number.isFinite(Number(value))&&Number(value)>0?Math.min(MAX_VERSUS_HP,Math.max(1,Math.round(Number(value)))):100;
const LEGACY_HP_COUNT=6;
// Preserve old roster and HP packets; opcode 13 carries the added HP choices.
export function hpPacket(hp,side=''){const i=hpChoices.indexOf(Number(hp));return i<0?null:i<LEGACY_HP_COUNT?envelope(side?30:26,i,side):envelope(13,i,side);}
const ROSTER_PAGE_SIZE=31;
const EXTENDED_ROSTER=ROSTER_PAGE_SIZE*2;
// Preserve every existing roster packet. Only the previously unused tail of
// each HP opcode carries extra roster entries within the same bounded channel.
export function rosterPacket(index,side=''){
 if(!Number.isInteger(index)||index<0)return null;
 if(index<ROSTER_PAGE_SIZE)return envelope(side?28:25,index,side);
 if(index<EXTENDED_ROSTER)return envelope(side?29:27,index-ROSTER_PAGE_SIZE,side);
 const y=LEGACY_HP_COUNT+index-EXTENDED_ROSTER;
 return y<ROSTER_PAGE_SIZE?envelope(side?30:26,y,side):null;
}
function selectedName(names,op,y){
 if(y<0||y>=ROSTER_PAGE_SIZE)return;
 if(op===26||op===30){if(y>=LEGACY_HP_COUNT)return names[EXTENDED_ROSTER+y-LEGACY_HP_COUNT];return;}
 return names[y+((op===27||op===29)?ROSTER_PAGE_SIZE:0)];
}
const opcode=[0,1,2,3,4,5,6,7,9,10,11,12,13,20,21,22,23,24,25,26,27,28,29,30];
export function isLobbyInput(i){return i?.kind==='shift'&&opcode.includes(i.x);}
export function orderedMembers(rows,owner){
 return Object.keys(rows).sort((a,b)=>a===owner?-1:b===owner?1:(rows[a].joinedAt||0)-(rows[b].joinedAt||0)||a.localeCompare(b));
}
export function layout(s){
 if(s.rule==='duel')return {a:[A[0]],b:[B[0]],slots:[A[0],B[0]]};
 if(s.rule==='ffa'){const a=A.slice(0,Math.ceil(s.total/2)),b=B.slice(0,Math.floor(s.total/2));return {a,b,slots:[...a,...b]};}
 const a=A.slice(0,s.a),b=B.slice(0,s.b),slots=[];
 for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])slots.push(a[i]);if(b[i])slots.push(b[i]);}
 return {a,b,slots};
}
export function changeSetting(s,input,uid,rosterSize,names){
 const {x,y,target}=input;
 if(!isLobbyInput(input)||!Number.isInteger(y))return false;
 if(x===13){if(y<LEGACY_HP_COUNT||!hpChoices[y]||target&&!slotIds.includes(target))return false;(target?(s.cpus[target]??={}):(s.members[uid]??={})).hp=hpChoices[y];return true;}
 if(x===25||x===27||x===26){
  if(x===26&&y<LEGACY_HP_COUNT&&hpChoices[y]){(s.members[uid]??={}).hp=hpChoices[y];return true;}
  const name=selectedName(names,x,y);if(!name)return false;
  const opt=(s.members[uid]??={});if(opt.character!==name){delete opt.variant;delete opt.powerMode;delete opt.growthTier;delete opt.gearMask;delete opt.bountyMarker;}opt.character=name;return true;
 }
 if(x===28||x===29||x===30){
  if(!slotIds.includes(target)||y<0||y>30)return false;
  if(x===30&&y<LEGACY_HP_COUNT&&hpChoices[y]){(s.cpus[target]??={}).hp=hpChoices[y];return true;}
  const cpu=selectedName(names,x,y);if(!cpu)return false;
  const opt=(s.cpus[target]??={});if(opt.character!==cpu){delete opt.variant;delete opt.powerMode;delete opt.growthTier;delete opt.gearMask;delete opt.bountyMarker;}opt.character=cpu;return true;
 }
 if(x===24&&y>=0&&y<=1){s.stage=y?'field':'grid';return true;}
 const next={...s};
 if(x===20&&rules[y]){
  next.rule=rules[y];
  if(next.rule==='team')while(next.a+next.b<rosterSize&&next.a+next.b<8){if(next.a<=next.b)next.a++;else next.b++;}
  if(next.rule==='ffa')next.total=Math.min(8,Math.max(next.total,rosterSize));
 }
 else if(x===21&&y>=1&&y<=4)next.a=y;
 else if(x===22&&y>=1&&y<=4)next.b=y;
 else if(x===23&&y>=3&&y<=8)next.total=y;
 else return false;
 if(layout(next).slots.length<rosterSize)return false;
 Object.assign(s,next);return true;
}
export function buildRoster(s,rows,owner){
 const users=orderedMembers(rows,owner).slice(0,8);
 const {a,b,slots}=layout(s);
 if(!users.length||slots.length<users.length)throw Error('参加者全員が入れる人数にしてください');
 const mapped={};
 slots.forEach((slot,i)=>{
  const id=users[i]||null, opt=id?s.members[id]:s.cpus[slot];
  mapped[slot]={uid:id,label:id?String(rows[id].label).slice(0,16):'CPU '+(i-users.length+1),character:opt?.character||defaults[slotIds.indexOf(slot)],hp:clampVersusHP(opt?.hp),variant:typeof opt?.variant==='string'?opt.variant:'',powerMode:opt?.powerMode||'',growthTier:Math.max(0,Math.min(10,Math.floor(Number(opt?.growthTier)||0))),gearMask:Number.isInteger(opt?.gearMask)&&opt.gearMask>=0&&opt.gearMask<128?opt.gearMask:0,bountyMarker:['quick','heavy','fire'].includes(opt?.bountyMarker)?opt.bountyMarker:''};
 });
 return Object.fromEntries([...a,...b].map(id=>[id,mapped[id]]));
}
