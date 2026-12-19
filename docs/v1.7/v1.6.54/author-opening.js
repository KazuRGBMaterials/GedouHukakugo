(function(global){
 'use strict';
 const $=id=>document.getElementById(id),O=global.GedouAuthorOpening,A=global.GedouAuthorProject;
 const status=(t,bad=false)=>{$('status').textContent=t;$('status').classList.toggle('error',bad);};
 const stockAssets=new Set(O.assetSet);
 let data=null,saved=null,selected=0,busy=false,changed=false,imageTicket=0;
 const current=()=>data.shots[selected];
 const fmt=ms=>(ms/1000).toFixed(3).replace(/0+$/,'').replace(/\.$/,'');
 const label=s=>Object.prototype.hasOwnProperty.call(O.labels,s.id)?O.labels[s.id]:'追加カット';
 function namePreview(){
  const ticket=++imageTicket,im=$('image'),placeholder=$('image-placeholder'),path=current().asset;
  im.hidden=true;placeholder.hidden=false;
  if(!O.assetPathIsValid(path)){placeholder.textContent='opening-assets/名.webp を入力してください。';return;}
  placeholder.textContent='画像を確認しています。';
  const preview=new Image();
  preview.onload=()=>{if(ticket!==imageTicket)return;im.src=preview.src;im.hidden=false;placeholder.hidden=true;};
  preview.onerror=()=>{if(ticket!==imageTicket)return;placeholder.textContent='画像が見つかりません。ファイル名と配置をご確認ください。';};
  preview.src=new URL(path,location.href).href;
 }
 function summary(){
  const ms=data.shots.reduce((n,s)=>n+(Number.isFinite(s.ms)?s.ms:0),0);
  $('summary').textContent=data.shots.length+'カット／'+fmt(ms)+'秒　'+(changed?'未保存':saved===null?'本編の順・時間':'制作プロジェクトから読込済み');
 }
 function rowList(){
  const old=$('rows').scrollTop;
  $('rows').replaceChildren(...data.shots.map((s,i)=>{
   const b=document.createElement('button'),t=document.createElement('span'),ms=document.createElement('small');
   b.type='button';b.setAttribute('aria-current',String(i===selected));
   t.textContent=(i+1)+'　'+label(s);ms.textContent=Number.isFinite(s.ms)?fmt(s.ms)+'秒':'未入力';b.append(t,ms);
   b.onclick=()=>{selected=i;render();};return b;
  }));
  $('rows').scrollTop=old;
 }
 function render(){
  summary();rowList();const s=current();
  $('up').disabled=selected===0;$('down').disabled=selected===data.shots.length-1;
  $('add').disabled=data.shots.length>=80;$('remove').disabled=data.shots.length===1;
  $('current').textContent=(selected+1)+'枚目：'+label(s);
  $('timing').value=Number.isFinite(s.ms)?fmt(s.ms):'';
  $('asset').value=stockAssets.has(s.asset)?s.asset:'custom';
  $('custom-row').hidden=$('asset').value!=='custom';
  $('path').value=$('custom-row').hidden?'':s.asset;
  namePreview();
 }
 function edit(){changed=true;summary();rowList();}
 function move(by){
  const next=selected+by;if(next<0||next>=data.shots.length)return;
  const temp=current();data.shots[selected]=data.shots[next];data.shots[next]=temp;selected=next;changed=true;render();
  $('rows').children[selected].scrollIntoView({block:'nearest'});
 }
 function restoreStock(){
  if(!confirm('制作プロジェクトのオープニング設定を本編に戻します。シナリオなどほかの設定はそのままです。'))return;
  return write(false,true);
 }
 async function write(preview,reset=false){
  if(busy)return;
  busy=true;$('save').disabled=$('test').disabled=$('restore').disabled=true;
  try{
   if(changed||reset){
    const val=reset?null:O.validate(data);
    const project=await A.setSection('opening',val);
    saved=project?.opening===undefined?val:project.opening;
    changed=false;
    if(reset){selected=0;data=O.defaults();render();}
   }
   if(preview){location.href=new URL('./autofit.html?draft=1&opening=1',location.href).href;return;}
   status(reset?'本編と同じオープニングに戻しました。':'制作プロジェクトに保存しました。公開版は変わりません。');
   summary();
  }catch(e){status(e?.message||String(e),true);}
  finally{busy=false;$('save').disabled=$('test').disabled=$('restore').disabled=false;}
 }
 function installCustom(path){
  current().asset=path;changed=true;render();
 }
 async function start(){
  if(!A?.getWorkspace||!A?.setSection)throw Error('制作プロジェクトを読み込めません。制作室から開き直してください。');
  const project=await A.getWorkspace();saved=O.validate(project.opening??null);data=saved??O.defaults();
  const options=O.assetSet.map(asset=>{
    const o=document.createElement('option');o.value=asset;
    const id=asset.slice('opening-assets/'.length,-'.webp'.length);
    o.textContent=id+'　'+O.labels[id];return o;
  });
  const custom=document.createElement('option');custom.value='custom';custom.textContent='その他の WebP ファイルを指定';
  $('asset').replaceChildren(...options,custom);
  $('timing').addEventListener('input',e=>{
   const n=e.target.valueAsNumber,r=Math.round(n*1000);current().ms=Math.abs(n*1000-r)<.000001?r:NaN;edit();
  });
  $('asset').onchange=e=>{installCustom(e.target.value==='custom'?'opening-assets/':e.target.value);if(e.target.value==='custom')$('path').focus();};
  $('path').addEventListener('input',e=>{current().asset=e.target.value.trim();edit();});
  $('path').addEventListener('change',namePreview);
  for(const name of ['dragenter','dragover'])$('drop').addEventListener(name,e=>{e.preventDefault();$('drop').classList.add('over');});
  $('drop').addEventListener('dragleave',()=>{$('drop').classList.remove('over');});
  $('drop').addEventListener('drop',e=>{
   e.preventDefault();$('drop').classList.remove('over');
   const files=e.dataTransfer.files,path=files.length===1?'opening-assets/'+files[0].name:'';
   if(!O.assetPathIsValid(path)){status('半角英数字のファイル名の WebP を1枚選んでください。',true);return;}
   installCustom(path);status('ファイル名だけ反映しました。画像はフォルダーに置いてください。');
  });
  $('up').onclick=()=>move(-1);$('down').onclick=()=>move(1);
  $('add').onclick=()=>{
   if(data.shots.length>=80)return;
   let n=1;while(data.shots.some(s=>s.id==='extra-'+n))n++;
   const asset=O.assetPathIsValid(current().asset)?current().asset:O.assetSet[0];
   data.shots.splice(++selected,0,{id:'extra-'+n,asset,ms:4000});changed=true;render();
   $('rows').children[selected].scrollIntoView({block:'nearest'});
  };
  $('remove').onclick=()=>{if(data.shots.length<=1)return;data.shots.splice(selected,1);selected=Math.min(selected,data.shots.length-1);changed=true;render();};
  $('save').onclick=()=>write(false);$('test').onclick=()=>write(true);$('restore').onclick=restoreStock;
  global.addEventListener('beforeunload',e=>{if(changed){e.preventDefault();e.returnValue='';}});
  $('view').hidden=false;render();status('左の一覧からカットを選んでください。');
 }
 start().catch(e=>status(e?.message||String(e),true));
})(window);
