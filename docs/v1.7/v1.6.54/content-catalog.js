import {validateText} from './content-core.js?v=terrain1';
const root=new URL('../user-content/',import.meta.url);
const api='https://api.github.com/repos/KazuRGBMaterials/GedouHukakugo/contents/docs/v1.7/user-content/';
const groups=['maps','characters'];
const filename=/^[a-zA-Z0-9_-]+\.json$/;
const timeout=ms=>typeof AbortSignal.timeout==='function'?AbortSignal.timeout(ms):undefined;
async function json(url,ms=4000){const response=await fetch(url,{cache:'no-store',signal:timeout(ms)});if(!response.ok)throw Error('HTTP '+response.status);return response.json();}
export async function discoverContent({rootURL=root,apiBase=api}={}){
 const notes=[],defs={maps:[],characters:[]};
 let catalog={maps:[],characters:[]};try{catalog=await json(new URL('catalog.json',rootURL));}catch(e){notes.push('同梱索引の読込失敗: '+e.message);}
 await Promise.all(groups.map(async group=>{
  let names=Array.isArray(catalog[group])?catalog[group].filter(n=>filename.test(n)):[],live=false;
  if(apiBase)try{const listed=await json(apiBase+group+'?ref=main');if(!Array.isArray(listed))throw Error('一覧応答が不正');names=[...new Set([...names,...listed.filter(x=>x.type==='file'&&filename.test(x.name)).map(x=>x.name)])];live=true;}catch(e){notes.push(group+' の自動探索不可（同梱索引を使用）');}
  if(names.length>100)notes.push(group+' は最大100件まで表示');
  const results=await Promise.allSettled(names.slice(0,100).sort().map(async name=>{const response=await fetch(new URL(group+'/'+name,rootURL),{cache:'no-store',signal:timeout(5000)});if(!response.ok)throw Error(name+': HTTP '+response.status);const raw=await response.text();const d=validateText(raw);if(d.schema!==(group==='maps'?'gedou.map':'gedou.character'))throw Error(name+': フォルダ種別不一致');return d;}));
  const ids=new Set();for(const r of results){if(r.status==='rejected'){notes.push(String(r.reason.message||r.reason));continue;}if(ids.has(r.value.id)){notes.push('重複ID: '+r.value.id);continue;}ids.add(r.value.id);defs[group].push(r.value);}
 }));
 return {...defs,notes};
}
export const assetURL=path=>new URL(path,root).href;
