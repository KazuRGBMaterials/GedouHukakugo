// Server-authoritative assignment for a network team match. Roster seats never
// change ownership; only the pilot of an unoccupied allied seat can be claimed.
const team=id=>id?.startsWith('enemy')?'B':'A';
export function ownSeat(s,uid){return uid&&Object.keys(s?.roster||{}).find(id=>s.roster[id].uid===uid)||null;}
export function pilot(s,id){
 const row=s?.roster?.[id];if(!row)return null;
 if(s.rule!=='team')return row.uid;
 return row.uid?(s.control?.automatic?.[id]?null:row.uid):s.control?.claims?.[id]||null;
}
export function live(s,id){return (s?.field?.p?.[id]?.hp??s?.battle?.[id]?.hp??0)>0;}
export function seats(s,uid){return Object.keys(s?.roster||{}).filter(id=>pilot(s,id)===uid&&live(s,id));}
export function active(s,uid){
 const ids=seats(s,uid),preferred=s?.control?.active?.[uid],own=ownSeat(s,uid);
 return ids.includes(preferred)?preferred:ids.includes(own)?own:ids[0]||null;
}
export function teamRows(s,uid){
 const own=ownSeat(s,uid);
 if(!own||s.rule!=='team')return [];
 const selected=active(s,uid);
 return Object.keys(s.roster).filter(id=>team(id)===team(own)).map(id=>{
  const row=s.roster[id],controller=pilot(s,id),blocked=!!(row.uid&&row.uid!==uid||controller&&controller!==uid);
  return {id,name:row.character,label:row.label,manual:!!controller,blocked,alive:live(s,id),selected:id===selected};
 });
}
export function changeTeamControl(s,uid,id,op,manual){
 if(s?.rule!=='team'||!['planning','running'].includes(s.phase)||!live(s,id))return false;
 const own=ownSeat(s,uid),row=s.roster[id],controller=pilot(s,id);
 if(!own||!row||team(own)!==team(id))return false;
 s.control??={claims:{},automatic:{},active:{}};
 if(op==='select'){
  if(controller!==uid)return false;
 }else if(op==='mode'){
  if((row.uid&&row.uid!==uid)||(controller&&controller!==uid))return false;
  if(row.uid){if(manual)delete s.control.automatic[id];else s.control.automatic[id]=true;}
  else {if(manual)s.control.claims[id]=uid;else delete s.control.claims[id];}
 }else return false;
 if(pilot(s,id)===uid)s.control.active[uid]=id;
 else if(s.control.active[uid]===id)delete s.control.active[uid];
 return true;
}
export function releaseDeparted(s,members){
 if(!s?.control)return false;
 let changed=false;
 for(const [side,uid] of Object.entries(s.control.claims))if(!members[uid]){delete s.control.claims[side];changed=true;}
 for(const uid of Object.keys(s.control.active))if(!members[uid]){delete s.control.active[uid];changed=true;}
 return changed;
}
