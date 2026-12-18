import {fieldGraphics,walkNames} from './battle-body-bank.js';

const preserved=new Set(['メイジ','ネームレス','ＣＡＧＥ','巨大魔法機械']);
export const namedBattleParts=Object.freeze(walkNames.filter(name=>!preserved.has(name)));
const available=new Set(namedBattleParts), cache=new Map(), poses=[0,1,2,0];
const actionCache=new WeakMap();

export function namedBody(name,pose=0,span=1){
 if(!available.has(name)||span!==1)return null;
 const p=pose===1?1:pose===2?2:0,key=name+'|'+p;
 if(!cache.has(key)){
  const base=fieldGraphics(name,p);
  // The SVG atlas itself stays at 480×336; the sprite adapter uses CSS frame size.
  cache.set(key,{...base,width:40,height:56,projectParts:true,artName:name});
 }
 return cache.get(key);
}
export function battlePartFrame(name,action,phase,base,originalMotion){
 if(!base?.projectParts)return originalMotion?.(name,action,phase,base)||base;
 if(phase===3)return base;
 const descriptor=namedBody(name,poses[phase])||base;
 let frame=actionCache.get(descriptor);if(!frame){frame=new Map();actionCache.set(descriptor,frame)}
 const key=action+'|'+phase;
 if(!frame.has(key)){
  const motion=originalMotion?.(name,action,phase,base)?.layers?.motion;
  frame.set(key,motion?{...descriptor,order:[...descriptor.order,'motion'],layers:{...descriptor.layers,motion}}:descriptor);
 }
 return frame.get(key);
}
