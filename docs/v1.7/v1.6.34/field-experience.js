// Per story playthrough, per character, each authored enemy once.
// Practice has in-memory XP only; field retries cannot duplicate XP.
export const XP_PER_ENEMY=2;
export function createFieldExperience({storage,slot,hero,scene,test=false}){
 const key='gedou.field.xp.v1.'+String(slot),scope=String(hero),base=String(scene);
 let data={heroes:{},awarded:{}};
 if(!test&&storage)try{const old=JSON.parse(storage.getItem(key)||'null');if(old&&old.heroes&&old.awarded)data=old}catch{}
 const total=()=>Math.max(0,Number(data.heroes[scope])||0);
 const gain=(id,amount=XP_PER_ENEMY)=>{
  if(typeof id!=='string'||!id||!Number.isInteger(amount)||amount<1||amount>20)return 0;
  // A given enemy in the same scene rewards the party only once, even with another hero.
  const stamp=base+':'+id;if(Object.hasOwn(data.awarded,stamp))return 0;
  data.awarded[stamp]=true;data.heroes[scope]=total()+amount;
  if(!test&&storage)try{storage.setItem(key,JSON.stringify(data))}catch{}
  return amount;
 };
 return {total,gain};
}
