const B=window.GedouAuthorBattle,P=window.GedouAuthorProject,$=id=>document.getElementById(id);
let section,events=[],dirty=false,current=null,working=false;
const option=(label,value)=>Object.assign(document.createElement('option'),{textContent:label,value});
const setStatus=(text,error=false)=>{$('status').textContent=text;$('status').classList.toggle('error',error);};
for(const id of B.attacks){
 const label=document.createElement('label');label.htmlFor=id;
 const name=document.createElement('b');name.id=id+'-name';
 const hint=document.createElement('span');hint.id=id+'-hint';
 const n=document.createElement('input');Object.assign(n,{id,type:'number',min:1,max:300,step:1,inputMode:'numeric'});
 label.append(name,hint,n);$('values-grid').append(label);
}
function eventList(scenario){
 const found=[];
 for(const c of scenario?.chapters||[])for(const [i,r] of (c.rows||[]).entries()){
  if(typeof r.text!=='string'||!r.text.startsWith('!'))continue;
  const [enemy,hp,text,count,mode]=r.text.slice(1).split('｜');
  if(!enemy||!text)continue;
  const party=text.split(',').map(s=>s.trim()).filter(Boolean);
  if(party.length)found.push({c:c.id,i,name:'第'+c.id+'章 '+c.title+'／'+enemy,party,mode});
 }
 return found;
}
function refresh(){
 current=$('who').value||B.names[0];
 const row=section.characters[current],matches=events.filter(e=>e.party.includes(current));
 $('appear').textContent=matches.length?'現在のシナリオで味方として登場する戦闘：'+matches.length+'件':'現在のシナリオでは味方として出る戦闘がありません。加入させた場合に反映されます。';
 const hps=[...new Set(matches.map(e=>B.defaultHP(current,e.party[0]===current?'player':'ally',e.mode)))];
 $('default-hp').textContent='元の値：'+(hps.length?hps.sort((a,b)=>a-b).join('／'):B.defaultHP(current,'player')+'（先頭）／90（仲間）');
 $('maxHp').placeholder=hps.length===1?String(hps[0]):'未指定';
 $('maxHp').value=row?.maxHp??'';
 for(const id of B.attacks){
  $(id+'-name').textContent=B.attackLabel(current,id);
  $(id+'-hint').textContent='元の基礎威力：'+B.defaultPower(current,id);
  $(id).placeholder=String(B.defaultPower(current,id));
  $(id).value=row?.damage?.[id]??'';
 }
 $('event').replaceChildren(...matches.map(e=>option(e.name,e.c+':'+e.i)));
 if(!matches.length)$('event').replaceChildren(option('登場する戦闘なし',''));
 $('event').disabled=$('preview').disabled=!matches.length;
 dirty=false;
}
function changed(){
 const names=B.names;
 const last=$('who').value;
 if(!names.includes(last))return;
 if(dirty&&!confirm('未保存の入力を破棄してキャラを切り替えますか？')){$('who').value=current;return;}
 refresh();setStatus('入力を保存すると下書き試遊に使えます。');
}
$('who').addEventListener('change',changed);
$('battle-form').addEventListener('input',()=>{dirty=true;setStatus('未保存の入力があります。');});
function number(id){
 const input=$(id);
 if(input.validity.badInput)throw Error(id+' に整数を入力してください。');
 if(!input.value)return undefined;
 return input.valueAsNumber;
}
async function commit(){
 if(working)return false;
 working=true;
 try{
  const candidate=structuredClone(section),damage={};
  for(const id of B.attacks){const n=number(id);if(n!==undefined)damage[id]=n;}
  const maxHp=number('maxHp');
  candidate.characters[current]={...(maxHp===undefined?{}:{maxHp}),damage};
  const safe=B.validate(candidate);
  await P.setSection('battle',safe);
  section=safe;dirty=false;
  setStatus('制作データに保存しました。公開版にはまだ反映していません。');
  return true;
 }catch(e){setStatus(e?.message||String(e),true);return false;}finally{working=false;}
}
$('battle-form').addEventListener('submit',e=>{e.preventDefault();commit();});
$('reset').onclick=()=>{for(const id of ['maxHp',...B.attacks])$(id).value='';dirty=true;setStatus('元の値に戻すには「制作データに保存」を押してください。');};
$('preview').onclick=async()=>{
 const [c,i]=$('event').value.split(':');if(c==null||i==null||working)return;
 const tab=window.open('about:blank','_blank');
 if(tab)tab.opener=null;
 if(dirty&&!await commit()){tab?.close();return;}
 const url='./autofit.html?draft=1&c='+encodeURIComponent(c)+'&i='+encodeURIComponent(i)+'&rev=authorbattle1';
 if(tab)tab.location.href=url;else location.href=url;
};
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
(async()=>{
 try{
  if(!B||!P)throw Error('制作データを読み込めませんでした。再読込してください。');
  const project=await P.getWorkspace();
  section=B.validate(project?.battle);
  let story=project?.scenario;
  if(!story?.chapters)story=await P.loadOfficialStory();
  events=eventList(story);
  $('who').replaceChildren(...B.names.map(name=>option(name,name)));
  $('who').disabled=$('save').disabled=$('reset').disabled=false;
  refresh();setStatus('編集できます。空欄は元の値です。');
 }catch(e){setStatus(e?.message||String(e),true);}
})();
