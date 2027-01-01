(function(g){'use strict';
const P=g.GedouStoryFlagPreview,$=id=>document.getElementById(id),panel=$('story-flag-editor');
if(!panel||!P)return;
let current=null,revision=null,profile=P.blank(),catalog=null,launch=null,loadError='';
const status=(message,error=false)=>{const el=$('flag-status');el.textContent=message;el.dataset.error=String(error);};
const safe=fn=>()=>{try{fn();}catch(e){status(e.message,true);}};
try{profile=P.read();}catch(e){loadError=e.message;}
const baseline=()=>P.base(current.part,current.chapter,current.index);
const api=()=>{if(!g.GedouStoryFlags)throw Error('台帳本体を読み込めません。');return g.GedouStoryFlags;};
const format=v=>v===undefined?'未設定':typeof v==='string'?v||'（空文字）':typeof v==='boolean'?v?'ON':'OFF':JSON.stringify(v);
const isSwitch=e=>['boolean','switch'].includes(e.type)||typeof e.value==='boolean'||typeof e.defaultValue==='boolean';
const changed=id=>profile.overrides.some(o=>o.id===id);
function commit(next,message){profile=P.write(next);loadError='';render();status(message);}
function update(e,value){commit(P.updated(profile,e.id,value,baseline(),revision),e.label+'：'+format(value)+'（検証設定に保存）');}
function node(tag,text='',cls=''){const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;}
function control(e){
 const wrapper=node('div','','flag-control'),label=e.label+' の検証値';
 if(!P.editable(e)){wrapper.append(node('span',format(e.value),'flag-readonly'));return wrapper;}
 if(isSwitch(e)){
  const b=node('button',e.value?'ON':'OFF','flag-toggle');b.type='button';b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(!!e.value));b.onclick=safe(()=>update(e,!e.value));wrapper.append(b);return wrapper;
 }
 let input;
 if(Array.isArray(e.options)&&e.options.length){
  input=node('select');const values=e.options.map(o=>typeof o==='object'&&o!==null?o.value:o);
  {const opt=node('option','未設定');opt.value='';opt.selected=e.value==='';input.append(opt);}
  e.options.forEach((o,i)=>{const opt=node('option',String(typeof o==='object'&&o!==null?o.label??o.value:o));opt.value=String(i);opt.selected=JSON.stringify(values[i])===JSON.stringify(e.value);input.append(opt);});
  input.onchange=safe(()=>{update(e,input.value===''?'':values[Number(input.value)]);});wrapper.append(input);
 }else{
  input=node('input');const numeric=['number','integer'].includes(e.type)||typeof e.value==='number'||typeof e.defaultValue==='number';
  input.type=numeric?'number':'text';if(numeric)input.step=e.type==='integer'||e.integer?'1':'any';if(e.min!==undefined)input.min=e.min;if(e.max!==undefined)input.max=e.max;
  input.value=e.value===undefined||e.value===null?'':typeof e.value==='object'?JSON.stringify(e.value):String(e.value);
  const save=node('button','設定');save.type='button';const apply=safe(()=>{if(numeric&&input.value.trim()==='')throw Error('数値を入力してください。');let value=numeric?Number(input.value):typeof e.value==='object'&&e.value!==null?JSON.parse(input.value):input.value;update(e,value);});save.onclick=apply;input.addEventListener('keydown',evt=>{if(evt.key==='Enter'){evt.preventDefault();apply();}});wrapper.append(input,save);
 }
 input.setAttribute('aria-label',label);
 return wrapper;
}
function render(){
 if(!current)return;
 $('flag-context').textContent='選択中：第'+current.chapter+'章・'+(current.index+1)+'行　'+current.label;
 let result=P.applyProfile(baseline(),profile,revision,false),all=api().describe(result.progress),filter=$('flag-kind').value,q=$('flag-search').value.trim().toLowerCase();
 let categories=[...new Set(all.map(e=>e.category).filter(Boolean))];const prior=$('flag-category').value;$('flag-category').replaceChildren(node('option','すべての分類'));$('flag-category').firstChild.value='';
 categories.forEach(c=>{let o=node('option',String(c));o.value=c;$('flag-category').append(o)});if(categories.includes(prior))$('flag-category').value=prior;const category=$('flag-category').value;
 const list=$('flag-rows');list.replaceChildren();
 const results=all.filter(e=>(!q||[e.id,e.label,e.category].some(v=>String(v??'').toLowerCase().includes(q)))&&(!category||e.category===category)&&(filter==='all'||filter==='switch'&&isSwitch(e)||filter==='variable'&&!isSwitch(e)||filter==='changed'&&changed(e.id)));
 for(const e of results){
  const row=node('div','','flag-row');row.dataset.flagId=e.id;if(changed(e.id))row.dataset.changed='true';
  const desc=node('div','','flag-description');desc.append(node('strong',e.label||e.id),node('small',e.id+'　｜　'+(e.category||'その他')+'　｜　初期値 '+format(e.defaultValue),'small'));
  if(!P.editable(e))desc.append(node('small','参照専用（章・イベント位置と派生条件は場面に従います）','small'));
  const value=control(e);row.append(desc,value);
  if(changed(e.id)){const reset=node('button','解除');reset.type='button';reset.onclick=safe(()=>commit(P.remove(profile,e.id,revision),'検証値を解除しました。'));row.append(reset);}
  else if(e.id.startsWith('custom.')&&profile.definitions.some(d=>'custom.'+(d.type==='switch'?'switch':'variable')+'.'+d.key===e.id)){const del=node('button','定義削除');del.type='button';del.onclick=safe(()=>{if(confirm('この独自フラグを検証設定から削除しますか？'))commit(P.deleteDefinition(profile,e.id,revision),'独自定義を削除しました。');});row.append(del);}
  list.append(row);
 }
 if(!results.length)list.append(node('p','該当項目はありません。','small'));
 // Invalid or obsolete entries are visible, removable, but never silently applied to a game.
 for(const o of profile.overrides.filter(o=>!all.some(e=>e.id===o.id))){const row=node('div','','flag-row');row.append(node('span','現在の場面では使えない：'+o.id));const b=node('button','解除');b.onclick=safe(()=>commit(P.remove(profile,o.id,revision),'無効な指定を解除しました。'));row.append(b);list.append(row);}
 const errs=[...(loadError?[loadError]:[]),...result.errors];
 $('flag-count').textContent=results.length+' / '+all.length+'件　｜　上書き '+profile.overrides.length+'件　｜　独自定義 '+profile.definitions.length+'件';
 $('flag-test').disabled=!!errs.length||!current;
 if(errs.length)status(errs.join('\n'),true);
}
function context(row,cat,rev,test,prologue,flagDerived){
 current=row;revision=rev;launch=test;
 if(catalog!==cat){catalog=cat;const data=[];if(prologue?.id===0)data[0]=prologue;for(const c of cat)data[c.chapter]={id:c.chapter,title:c.title,events:c.rows.map(r=>r.match)};api().configure(data);if(flagDerived?.labels&&flagDerived?.byScene)api().configureDerived(Object.entries(flagDerived.labels).map(([id,label])=>({id:id.replace(/^derived\./,''),label,read:p=>flagDerived.byScene[p.c+'-'+p.i]?.[id]===true})));}
 render();
}
$('flag-search').oninput=safe(render);$('flag-kind').onchange=safe(render);$('flag-category').onchange=safe(render);
$('flag-reset').onclick=safe(()=>{if(confirm('検証スイッチ・変数の上書きと独自定義をすべて解除しますか？'))commit({...P.blank(),revision},'検証設定を初期化しました。本編は変更していません。');});
$('flag-test').onclick=safe(()=>{P.applyProfile(baseline(),profile,revision,true);launch(current);});
$('flag-define').onclick=safe(()=>{
 const inputType=$('flag-new-type').value,def={key:$('flag-new-key').value.trim(),label:$('flag-new-label').value.trim(),type:inputType,defaultValue:inputType==='switch'?$('flag-new-default').value.trim().toUpperCase()==='ON':inputType==='number'?Number($('flag-new-default').value):$('flag-new-default').value};
 if(inputType==='switch'&&!/^(ON|OFF)$/i.test($('flag-new-default').value.trim()))throw Error('スイッチの初期値には ON または OFF を入力してください。');
 if(inputType==='number'&&($('flag-new-default').value.trim()===''||!Number.isFinite(def.defaultValue)))throw Error('初期値に数値を入力してください。');
 commit(P.addDefinition(profile,def,baseline(),revision),'独自フラグを定義しました。');$('flag-new-key').value='';$('flag-new-label').value='';
});
$('flag-new-type').onchange=()=>{$('flag-new-default').value=$('flag-new-type').value==='switch'?'OFF':$('flag-new-type').value==='number'?'0':'';};
$('flag-export').onclick=safe(()=>{const a=node('a'),url=URL.createObjectURL(new Blob([JSON.stringify(profile,null,2)+'\n'],{type:'application/json'}));a.href=url;a.download='gedou-preview-story-flags.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('flag-import').onclick=()=>$('flag-file').click();$('flag-file').onchange=async()=>{try{const file=$('flag-file').files[0];$('flag-file').value='';if(!file)return;if(file.size>500000)throw Error('検証設定は500KBまでです。');const next=P.validate(JSON.parse(await file.text()));P.applyProfile(baseline(),next,revision,true);if(confirm('この端末の検証フラグ設定だけを置き換えますか？'))commit(next,'検証フラグを読み込みました。');}catch(e){status(e.message,true);}};
g.GedouStoryFlagEditor=Object.freeze({context});
})(window);
