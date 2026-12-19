/* Portable, account-independent editor data. This file never writes to GitHub. */
(function(window){
 'use strict';
 const schema='gedou.author-project',version=1,base='v1.6.54';
 const key='gedou.author-project.workspace.v1', max=4400000;
 const here=new URL('.',document.currentScript.src);
 const sections=['scenario','opening','fields','battle'];
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
 const uuid=()=>window.crypto?.randomUUID?.()||('local-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12));
 const empty=()=>({schema,version,base,enabled:false,id:'',name:'外道不覚悟・制作データ',scenario:null,opening:null,fields:{},battle:{version:1,characters:{}}});
 let installedPromise,officialPromise,installError='';
 function constrain(data){
  let count=0;
  function visit(x,depth){
   if(++count>68000||depth>18)throw Error('プロジェクトの内容が多すぎます。');
   if(x===null||typeof x==='boolean')return x;
   if(typeof x==='number'){if(!Number.isFinite(x))throw Error('数値の形式が不正です。');return x;}
   if(typeof x==='string'){if(x.length>10000||x.includes('\u0000'))throw Error('文字列が長すぎるか不正です。');return x;}
   if(Array.isArray(x)){if(x.length>12000)throw Error('データ項目が多すぎます。');return x.map(v=>visit(v,depth+1));}
   if(!object(x))throw Error('JSONデータでない項目があります。');
   const y={};
   for(const k of Object.keys(x)){
    if(k.length>128||k==='__proto__'||k==='constructor'||k==='prototype')throw Error('キーの形式が不正です。');
    y[k]=visit(x[k],depth+1);
   }
   return y;
  }
  return visit(data,0);
 }
 function section(name,value){
  if(name==='scenario'){
   if(value===null)return null;
   return window.GedouScenario?.validate?window.GedouScenario.validate(value):constrain(value);
  }
  if(name==='opening'){
   if(value===null)return null;
   return window.GedouAuthorOpening?.validate?window.GedouAuthorOpening.validate(value):constrain(value);
  }
  if(name==='fields'){
   if(!object(value))throw Error('フィールド設定が不正です。');
   return window.GedouAuthorFields?.validate?window.GedouAuthorFields.validate(value):constrain(value);
  }
  if(name==='battle'){
   if(!object(value))throw Error('戦闘設定が不正です。');
   return window.GedouAuthorBattle?.validate?window.GedouAuthorBattle.validate(value):constrain(value);
  }
  throw Error('未対応の編集項目です。');
 }
 function validate(input){
  if(!object(input)||input.schema!==schema||input.version!==version)throw Error('外道不覚悟のプロジェクトJSON（v1）が必要です。');
  const out=empty(),value=constrain(input);
  out.enabled=value.enabled===true;
  out.id=typeof value.id==='string'&&/^[a-z0-9-]{1,72}$/i.test(value.id)?value.id:'';
  out.name=typeof value.name==='string'&&value.name.trim()?value.name.trim().slice(0,100):out.name;
  out.base=typeof value.base==='string'&&/^v1\.6\.[0-9]+$/.test(value.base)?value.base:base;
  for(const s of sections)if(own(value,s))out[s]=section(s,value[s]);
  return out;
 }
 async function fetchText(file,timeout=4000){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
  try{
   const r=await fetch(new URL(file,here),{cache:'no-cache',signal:controller.signal,credentials:'same-origin'});
   if(!r.ok)throw Error(file+' を開けません（'+r.status+'）。');
   const declared=Number(r.headers.get('content-length')||0);
   if(declared>max)throw Error('ファイルが大きすぎます。');
   const t=await r.text();if(t.length>max)throw Error('ファイルが大きすぎます。');return t;
  }finally{clearTimeout(timer);}
 }
 const json=t=>JSON.parse(String(t).replace(/^\uFEFF/,''));
 function getInstalled(){
  if(!installedPromise)installedPromise=fetchText('project-live.json',8000).then(json).then(validate).catch(err=>{
   installError=err?.message||'採用済みデータを読めません。';return empty();
  });
  return installedPromise;
 }
 async function loadOfficialStory(){
  const live=await getInstalled();
  if(live.enabled&&live.scenario)return live.scenario;
  if(!officialPromise)officialPromise=fetchText('story-data.json',12000).then(json).then(v=>section('scenario',v)).catch(e=>{officialPromise=null;throw e;});
  return officialPromise;
 }
 function getLocal(){
  try{const t=localStorage.getItem(key);return t?validate(json(t)):null;}
  catch(e){if(e instanceof SyntaxError)throw Error('この端末の編集データが破損しています。ファイルから復元してください。');throw e;}
 }
 async function getWorkspace(){
  const p=getLocal();if(p)return p;
  return validate(await getInstalled());
 }
 function persist(p){
  const saved=validate({...p,enabled:true,id:p.id||uuid()});
  const t=JSON.stringify(saved);
  if(t.length>max)throw Error('端末保存上限を超えました。');
  localStorage.setItem(key,t);
  return saved;
 }
 async function setSection(name,value){
  if(!sections.includes(name))throw Error('未対応の編集項目です。');
  const installed=await getInstalled(),p=getLocal()||installed;
  return persist({...p,[name]:section(name,value)});
 }
 async function clearWorkspace(){
  // Explicit device-only clear, called with a confirmation from the hub.
  localStorage.removeItem(key);return validate(await getInstalled());
 }
 async function readRuntime(options={}){
  const q=new URLSearchParams(window.location.search);
  const draft=options.draft??(q.get('draft')==='1'||q.get('author')==='1');
  if(draft){
   try{const local=getLocal();if(local)return local;}catch(e){console.warn('Production fallback:',e.message);}
  }
  const installed=await getInstalled();
  return installed.enabled?installed:empty();
 }
 function importText(text){
  if(typeof text!=='string'||text.length>max)throw Error('ファイルが大きすぎます。');
  const x=json(text);
  return persist(x?.schema==='gedou.shakudo.scenario'?{...empty(),scenario:section('scenario',x),id:uuid()}:validate(x));
 }
 function download(name,text){
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function fileText(p){return JSON.stringify(validate({...p,enabled:true,id:p.id||uuid()}),null,2)+'\n';}
 async function exportWorkspace(){
  const p=await getWorkspace(),stable=p.id?p:persist(p);
  download('project-live.json',fileText(stable));
 }
 async function exportStory(s){
  const p=await setSection('scenario',s);
  download('project-live.json',fileText(p));
 }
 async function writeDirectory(handle,p){
  if(!handle||handle.kind!=='directory')throw Error('ゲームのバージョンフォルダを選んでください。');
  try{
   await handle.getFileHandle('scenario-schema.js');
   await handle.getFileHandle('autofit.html');
  }catch{throw Error('v1.6.54フォルダ（autofit.htmlとscenario-schema.jsがある場所）を選んでください。');}
  const stable=p.id?p:persist(p);
  const file=await handle.getFileHandle('project-live.json',{create:true});
  const writable=await file.createWritable();
  try{await writable.write(fileText(stable));await writable.close();}
  catch(e){try{await writable.abort();}catch{}throw e;}
  return stable;
 }
 window.GedouAuthorProject=Object.freeze({empty,validate,getInstalled,get installError(){return installError;},
  loadOfficialStory,getWorkspace,setSection,clearWorkspace,readRuntime,importText,
  download,exportWorkspace,exportStory,writeDirectory,fileText});
})(window);
