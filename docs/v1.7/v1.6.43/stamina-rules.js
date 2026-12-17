// v1.6.27: one recovery policy shared by reservation, simulation, HUD, and AI.
export const MAX_STAMINA = 12;
export function staminaRate(action) {
  if(typeof action==='object'&&action?.interrupt)return .5;
  const id = typeof action === 'string' ? action : action?.commandId;
  if (!id || id === 'wait') return 2;
  if (id === 'guard') return 1.5;
  return 0.5;
}
export function staminaSource(action) {
  if (!action) return '空き枠';
  if(action.interrupt)return '割り込み';
  if (action.commandId === 'wait') return '待機';
  if (action.commandId === 'guard') return '防御';
  if (action.commandId === 'move' || action.commandId === 'climb') return '移動中';
  return '行動中';
}
// A newly booked command can only use recovery from already booked, earlier slots.
export function scheduledStaminaRecovery(actor, fromTick, beforeStart) {
  let gain = 0;
  for (let t = fromTick + 1; t < beforeStart; t++) {
    const action = (actor.actions ?? []).find(a => a.start <= t && t <= a.end);
    gain += staminaRate(action);
  }
  return gain;
}
export function staminaRecoveryAmounts(actor, action) {
  const rate = staminaRate(action);
  const committed = Math.min(rate, Math.max(0, actor.recoveryReserved ?? 0));
  const gain = Math.max(0, Math.min(rate - committed, MAX_STAMINA - actor.stamina));
  return { committed, gain };
}
export function applyStaminaRecovery(actor, action) {
  const { committed, gain } = staminaRecoveryAmounts(actor, action);
  actor.recoveryReserved = Math.max(0, (actor.recoveryReserved ?? 0) - committed);
  actor.stamina = Math.min(MAX_STAMINA, actor.stamina + gain);
  return { committed, gain };
}
