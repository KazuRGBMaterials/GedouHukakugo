// Only explicitly substantiated field teams. Never infer party membership from cast, NPCs or objectives.
const authored=Object.freeze({
 '7:シェルター深部':['メイジ','ロザ','レイン','那由多'], // immediate CAGE scene, all four participate
 '8:収容区・ロザを捜せ':['メイジ','那由多','レイン'], // authored guard battle; Roza remains captive
 '8:遺跡・父の足跡':['メイジ','レイン'], // burial scene and explicit assistance
 '8:帰路':['メイジ','レイン'], // only Mage and Rain travel with Geo's remains
 '8:中庭':['メイジ','ロザ'], // Roza speaks to Mage in the courtyard after Patze's birth
 '9:前線・退路確保':['ロザ','那由多'] // Rain asks these two to cover retreat; immediate pursuer battle confirms
});
export function fieldParty({chapter,scene,leader,lost,revisit=false,locked=false}){
 if(locked||revisit)return [leader];
 const roster=authored[chapter+':'+scene];
 if(!roster?.includes(leader))return [leader];
 const excluded=new Set(Array.isArray(lost)?lost:[]);
 return [...new Set([leader,...roster.filter(name=>!excluded.has(name))])].filter(name=>!excluded.has(name));
}
