// Exact previously supplied author originals. A single file per original.
// Never substitute a different attack illustration when a designated asset is missing.
const assets=Object.freeze({
 'メイジ':{dir:'mage',standing:'standing.jpg',charge:'charge.jpg',fire:'fire.jpg',rush:'rush.jpg'},
 'レイン':{dir:'rain',standing:'standing.jpg',analyzer:'analyzer.jpg',core:'core.jpg',blood:'blood.webp'},
 'ロザ':{dir:'roza',standing:'standing.jpg',iai:'iai.jpg',lunar:'lunar.webp',life:'life.webp'},
 '那由多':{dir:'nayuta',standing:'standing.webp',slap:'slap.webp',fox:'fox.webp',kyuren:'kyuren.jpeg'}
});
export const hasAssignedCutins=name=>Object.hasOwn(assets,name);
export const cutinAssetURL=(name,key)=>hasAssignedCutins(name)&&Object.hasOwn(assets[name],key)&&key!=='dir'?new URL('./cutin-assets/'+assets[name].dir+'/'+assets[name][key],import.meta.url).href:null;
export function cutinKeys(name,flags={}){
 if(!hasAssignedCutins(name))return [];
 return Object.keys(assets[name]).filter(key=>key!=='dir'&&(key!=='blood'||flags.rainBlood===true)&&(key!=='life'||flags.rozaFinal===true)&&(key!=='kyuren'||flags.nayutaTrained===true));
}
export function cutinPlan(name,id,flags={},attack={}){
 if(!hasAssignedCutins(name))return null;
 let skill=null;
 if(name==='メイジ')skill=({jump:'charge',jumpSlash:'rush',fire:'fire'})[id]||null;
 if(name==='レイン')skill=id==='analyzer'?(flags.rainBlood===true?'blood':'analyzer'):id==='heavy'?'core':null;
 if(name==='ロザ')skill=id==='fire'?'iai':id==='jumpSlash'?'lunar':id==='heavy'&&flags.rozaFinal===true?'life':null;
 if(name==='那由多'&&attack?.area!=='blast')skill=id==='quick'?'slap':id==='fire'?(flags.nayutaTrained===true?'kyuren':'fox'):null;
 return {standing:'standing',skill};
}
const cache=new Map();
export function loadCutinAsset(name,key){
 const src=cutinAssetURL(name,key);if(!src)return Promise.reject(Error('指定画像なし '+name+' '+key));
 if(cache.has(src))return cache.get(src);
 const promise=new Promise((resolve,reject)=>{
  const im=new Image();im.decoding='async';im.alt=name;
  let timer=setTimeout(()=>fail('読込時間超過'),6500);
  function cleanup(){clearTimeout(timer);im.onload=im.onerror=null}
  function fail(reason){cleanup();reject(Error(name+' '+key+' '+reason))}
  function ready(){if(!im.naturalWidth){fail('画像不正');return}cleanup();resolve(im)}
  im.onload=ready;im.onerror=()=>fail('画像の読込失敗');im.src=src;
  if(im.complete&&im.naturalWidth)ready();
 });
 cache.set(src,promise);
 promise.catch(()=>{if(cache.get(src)===promise)cache.delete(src)});
 return promise;
}
export function preloadCutins(names,flags){
 for(const name of new Set(names))for(const key of cutinKeys(name,flags))loadCutinAsset(name,key).catch(e=>console.warn('Cut-in preload:',e.message));
}
