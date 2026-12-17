// Reactions are one-slot actions, inserted in place of the action covering the next slot.
// No recovery loans, refunds, recursive reactions, or double-booked slots.
export const INTERRUPT_COOLDOWN = 4;
export const INTERRUPTS = Object.freeze({
  cover:{label:'緊急庇護',commandId:'guard',cost:3},
  guard:{label:'緊急防御',commandId:'guard',cost:3},
  dodge:{label:'緊急回避',commandId:'dodge',cost:4},
  move:{label:'緊急移動',commandId:'move',cost:4},
  counter:{label:'即時反撃',commandId:'quick',cost:5},
  disrupt:{label:'技の中断',commandId:'quick',cost:6}
});
export function interruptCost(kind,name){
  const base=INTERRUPTS[kind]?.cost;
  if(base===undefined)return Infinity;
  if(name==='ロザ'&&(kind==='counter'||kind==='disrupt'))return base-1;
  return base;
}
export function canPayInterrupt(actor,tick,cost){
  return !!actor?.hp&&Number.isFinite(cost)&&actor.stamina>=cost&&
    !(actor.recoveryReserved>0)&&tick>= (actor.interruptReadyAt??0)&&
    !actor.actions.some(a=>a.interrupt&&a.start===tick);
}
export function insertInterrupt(actor,action){
  const {start:tick,spec}=action;
  if(!canPayInterrupt(actor,tick,spec.sc))return false;
  const replaced=actor.actions.find(a=>a.start<=tick&&a.end>=tick);
  if(replaced){
    // The canceled action ID is retained for dependency checking; later bookings stay in place.
    if(replaced.status==='pending')replaced.status='stopped';
    replaced.end=tick-1;
  }
  actor.stamina-=spec.sc;
  actor.interruptReadyAt=tick+INTERRUPT_COOLDOWN;
  actor.actions.push(action);
  actor.actions.sort((a,b)=>a.start-b.start||a.id-b.id);
  return true;
}
