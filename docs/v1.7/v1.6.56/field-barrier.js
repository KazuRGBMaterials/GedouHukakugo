import './field-profile.js?v=2';
const P=globalThis.GedouFieldProfile;
export function createBarrier(){return {bp:0,cooldown:0}}
export function activateBarrier(s){if(!s||s.cooldown>1e-6)return false;s.bp=P.rainBarrierBP;s.cooldown=P.rainBarrierCooldown;return true}
export function tickBarrier(s,dt){if(s)s.cooldown=Math.max(0,s.cooldown-Math.max(0,Number(dt)||0))}
export function absorbBarrier(s,amount){const n=Math.max(0,Number(amount)||0),blocked=Math.min(n,s?.bp||0);if(s)s.bp-=blocked;return n-blocked}
export function barrierLabel(s){return 'BP '+Math.ceil(s?.bp||0)+'／'+P.rainBarrierBP+'　'+(s?.cooldown>0?'再使用 '+Math.ceil(s.cooldown)+'秒':'使用可')}
export function drawBarrier(ctx,x,y,s){if(!s?.bp)return;ctx.save();ctx.strokeStyle='#8df4ff';ctx.fillStyle='#4ed5ff18';ctx.lineWidth=2.5;ctx.shadowColor='#89dfff';ctx.shadowBlur=9;ctx.beginPath();ctx.ellipse(x,y-19,26,33,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore()}
