(function(root){
 'use strict';
 // Campaign-only ordinary opponents. Bosses, authored duels, bounties,
 // training, social/stealth/special set pieces and every versus mode are excluded.
 const BASE=Object.freeze({hp:1,attack:1});
 const TIERS=Object.freeze([BASE,Object.freeze({hp:1.08,attack:1.04}),Object.freeze({hp:1.12,attack:1.08}),Object.freeze({hp:1.18,attack:1.10})]);
 const NORMAL_ROLES=new Set(['runner','shooter','heavy']);
 const NORMAL_NAMES=new Set(['クリーチャー','侵入体','追手','監視兵','追撃隊','先遣隊']);
 function tier(chapter){return Number.isInteger(chapter)&&chapter>=3&&chapter<=11?TIERS[chapter<=4?1:chapter<=7?2:3]:BASE;}
 function fieldSpawn(spawn,chapter,enabled=true){
  if(!enabled||!spawn||!NORMAL_ROLES.has(spawn.role)||!/^guard\d+$/.test(spawn.id)||spawn.bounty||spawn.alarmSpawn||spawn.type==='boss'||spawn.invulnerable||spawn.anchorSwarm||spawn.nonAttacking)return spawn;
  const t=tier(chapter);
  if(t===BASE||!Number.isFinite(spawn.hp)||spawn.hp<=0)return spawn;
  return {...spawn,hp:Math.max(1,Math.round(spawn.hp*t.hp)),campaignBaseHP:spawn.hp,campaignEnemyAttack:t.attack};
 }
 function fieldBase(spawn){
  if(!spawn?.campaignBaseHP)return spawn;
  const {campaignBaseHP,campaignEnemyAttack,...rest}=spawn;return {...rest,hp:campaignBaseHP};
 }
 function storyTier(bridge,side){
  if(!bridge||!String(side).startsWith('enemy')||bridge.freeVersus||bridge.networkVersus||bridge.networkView||bridge.practice||bridge.tutorial||bridge.revisit||bridge.fieldEncounter||bridge.userMap)return BASE;
  const [enemy,,,,special]=bridge.event||[];
  if(!NORMAL_NAMES.has(enemy)||special)return BASE;
  return tier(bridge.c);
 }
 function attack(bridge,side){
  if(!bridge||!String(side).startsWith('enemy')||bridge.freeVersus||bridge.networkVersus||bridge.networkView||bridge.practice||bridge.tutorial||bridge.userMap)return 1;
  const f=bridge.fieldEncounter;
  if(f){
   if(!bridge.campaignFieldBattle||!['runner','shooter','heavy'].includes(f.enemyBalanceRole)||!/^guard\d+$/.test(f.enemyId)||!/^追手・(?:近接型|射撃型|重装型)$/.test(f.enemyName))return 1;
   return tier(bridge.c).attack;
  }
  return storyTier(bridge,side).attack;
 }
 function hp(bridge,side,value){const scale=storyTier(bridge,side).hp;return scale===1?value:Math.max(1,Math.round(value*scale));}
 function damage(bridge,side,spec){const scale=attack(bridge,side);return scale!==1&&spec?.damage>0?{...spec,damage:Math.max(1,Math.round(spec.damage*scale))}:spec;}
 root.GedouCampaignBalance=Object.freeze({tier,fieldSpawn,fieldBase,storyTier,damage,hp,attack});
})(typeof window!=='undefined'?window:globalThis);
