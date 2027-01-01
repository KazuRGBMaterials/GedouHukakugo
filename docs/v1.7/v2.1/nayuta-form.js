/* Nayuta's shape is battle-local and only resolved actions change it. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouNayutaForm=api;})(globalThis,()=>{
 'use strict';
 const switches=Object.freeze({foxRelease:true,foxReturn:false});
 const melee=new Set(['quick','heavy','jumpSlash','growthQuick','growthHeavy','bountyPalm','tachibanaCounter']);
 const isSwitch=id=>Object.hasOwn(switches,id);
 const current=actor=>actor?.nayutaFox===true;
 function planned(actor,tick,impact=Infinity){let fox=current(actor);for(const a of (actor?.actions||[]).filter(a=>a.status==='pending'&&a.impact>tick&&a.impact<impact&&isSwitch(a.commandId)).sort((a,b)=>a.impact-b.impact||a.id-b.id))fox=switches[a.commandId];return fox;}
 function allowed(id,fox){return isSwitch(id)?switches[id]!==fox:id==='fire'?fox:!fox||!melee.has(id);}
 function apply(actor,action,tick){if(!actor?.hp||!isSwitch(action?.commandId)||action.status!=='resolved'||action.impact!==tick||!allowed(action.commandId,current(actor)))return false;actor.nayutaFox=switches[action.commandId];return true;}
 function pendingFire(actor,tick,impact=Infinity){return (actor?.actions||[]).some(a=>a.status==='pending'&&a.commandId==='fire'&&a.spec?.area==='fox'&&a.impact>tick&&a.impact<impact&&planned(actor,tick,a.impact));}
 return Object.freeze({switches,isSwitch,current,planned,allowed,apply,pendingFire});
});