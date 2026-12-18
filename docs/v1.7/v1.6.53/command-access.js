// Fixed character authority: UI, local/AI reservation and battle resolution share this rule.
const common=new Set(['quick','heavy','fire','guard','dodge','jump','jumpSlash','wait','move','climb']);
export const isMagnetic=name=>name==='ナナシ'||name==='ネームレス';
export function allowsCharacterCommand(name,id){
 if(typeof name!=='string'||!name||typeof id!=='string')return false;
 if(id==='analyzer')return name==='レイン';
 if(id==='magnet')return isMagnetic(name);
 return common.has(id);
}
export function rejectUnauthorizedAction(name,action){
 if(!action||action.status!=='pending')return false;
 if(allowsCharacterCommand(name,action.commandId))return false;
 action.status='stopped';return true;
}
