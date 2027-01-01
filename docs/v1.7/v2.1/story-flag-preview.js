(function(g){'use strict';
// Test profiles are deliberately outside the production save and author release keys.
const KEY='gedou.live-author.20.'+(g.location&&new URLSearchParams(g.location.search).get('qa')==='1'?'qa.':'')+'preview-flags';
const ID=/^[^\u0000<>]{1,160}$/,SCHEMA='gedou.preview-story-flags',VERSION=1;
const clone=x=>JSON.parse(JSON.stringify(x)),blank=()=>({schema:SCHEMA,version:VERSION,revision:null,definitions:[],overrides:[]});
const ledger=()=>{if(!g.GedouStoryFlags)throw Error('スイッチ・変数台帳を読み込めません。');return g.GedouStoryFlags;};
function validate(raw){
 if(!raw||raw.schema!==SCHEMA||raw.version!==VERSION||!Array.isArray(raw.definitions)||!Array.isArray(raw.overrides)||raw.definitions.length>200||raw.overrides.length>500)throw Error('検証設定の形式または件数が不正です。');
 const definitions=raw.definitions.map(d=>{
  if(!d||typeof d.key!=='string'||typeof d.label!=='string'||!['switch','number','string'].includes(d.type))throw Error('独自フラグ定義が不正です。');
  return {key:d.key,label:d.label,type:d.type,defaultValue:clone(d.defaultValue)};
 });
 const seen=new Set(),overrides=raw.overrides.map(o=>{if(!o||typeof o.id!=='string'||!ID.test(o.id)||seen.has(o.id)||!Object.hasOwn(o,'value'))throw Error('フラグの指定が不正または重複しています。');seen.add(o.id);return {id:o.id,value:clone(o.value)};});
 return {schema:SCHEMA,version:VERSION,revision:Number.isInteger(raw.revision)?raw.revision:null,definitions,overrides};
}
function read(storage=g.localStorage){const raw=storage?.getItem(KEY);if(!raw)return blank();return validate(JSON.parse(raw));}
function write(profile,storage=g.localStorage){const checked=validate(profile);storage.setItem(KEY,JSON.stringify(checked));return checked;}
function base(part,c,i,slot='trial-flags-editor'){return {c,i,point:0,lost:part==='mage'&&c===14?['レイン']:[],...(part==='mage'&&c===14?{burnedChoices:['ep01'],lostEpisodes:[1]}:{}),slot,choice:{},complete:false};}
const sameRevision=(profile,revision)=>{if(profile.revision!==null&&profile.revision!==revision)throw Error('本編台帳の版が変わったため、検証設定を初期化してください。');};
const immutable=new Set(['c','i','point','complete','slot','timelineRev']);
function editable(entry){return !!entry?.editable&&!immutable.has(entry.id);}
function applyProfile(progress,profile,revision,strict=true){
 const api=ledger(),p=validate(profile);let next=clone(progress),errors=[];
 if(p.revision!==null&&revision!==undefined&&p.revision!==revision){const msg='本編台帳の版が変わりました。検証設定を確認して初期化してください。';if(strict)throw Error(msg);return {progress:next,errors:[msg]};}
 for(const d of p.definitions){try{next=api.define(next,d);}catch(e){errors.push(d.label+'：'+e.message);}}
 for(const o of p.overrides){try{
  const entry=api.describe(next).find(x=>x.id===o.id);
  if(!editable(entry))throw Error('この項目は選択した場面では変更できません。');
  next=api.apply(next,o.id,o.value);
 }catch(e){errors.push(o.id+'：'+e.message);}}
 if(strict&&errors.length)throw Error(errors.join('\n'));
 return {progress:next,errors};
}
function updated(profile,id,value,progress,revision){
 const p=validate(profile);sameRevision(p,revision);p.revision=revision;
 const baseProfile={...p,overrides:p.overrides.filter(o=>o.id!==id)};
 const without=applyProfile(progress,baseProfile,revision,false).progress,api=ledger(),entry=api.describe(without).find(x=>x.id===id);
 if(!editable(entry))throw Error('この項目は変更できません。');
 const after=api.apply(without,id,value),newEntry=api.describe(after).find(x=>x.id===id);
 if(!newEntry)throw Error('変更を確認できません。');
 if(JSON.stringify(newEntry.value)!==JSON.stringify(entry.value))baseProfile.overrides.push({id,value:clone(newEntry.value)});
 return validate(baseProfile);
}
function remove(profile,id,revision){const p=validate(profile);sameRevision(p,revision);p.revision=revision;p.overrides=p.overrides.filter(o=>o.id!==id);return p;}
function addDefinition(profile,definition,progress,revision){const p=validate(profile);sameRevision(p,revision);p.revision=revision;let prior=applyProfile(progress,p,revision,true).progress;
 ledger().define(prior,definition);p.definitions.push(clone(definition));return validate(p);}
function deleteDefinition(profile,id,revision){let p=validate(profile);sameRevision(p,revision);p.revision=revision;const d=p.definitions.find(d=>'custom.'+(d.type==='switch'?'switch':'variable')+'.'+d.key===id);if(!d)return p;p.definitions=p.definitions.filter(x=>x!==d);p.overrides=p.overrides.filter(x=>x.id!==id);return p;}
g.GedouStoryFlagPreview=Object.freeze({KEY,blank,validate,read,write,base,editable,applyProfile,updated,remove,addDefinition,deleteDefinition});
})(window);
