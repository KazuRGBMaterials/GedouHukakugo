(function(){
 'use strict';
 const P=window.GedouAuthorProject,$=id=>document.getElementById(id);
 const status=(message,bad=false)=>{$('status').textContent=message;$('status').classList.toggle('error',bad);};
 function summary(p){
  const scenario=p.scenario;
  const count=scenario?.chapters.reduce((n,c)=>n+c.rows.length,0);
  $('summary').textContent=(scenario?'シナリオ '+scenario.chapters.length+'章・'+count+'イベント':'シナリオは本編の標準データ')+
   ' ／ 開幕 '+(p.opening?.shots?.length??24)+'カット ／ フィールド差分 '+Object.keys(p.fields).length+'件 ／ 戦闘差分 '+Object.keys(p.battle.characters||{}).length+'人';
 }
 async function refresh(){
  try{
   const local=await P.getWorkspace(),live=await P.getInstalled();summary(local);
   status(live.enabled?'このゲームは採用済みの制作ファイルを読み込んでいます。編集版は別枠です。':'標準の本編を使用中。編集版はここの端末だけに保存されます。');
   if(P.installError)status('採用ファイルを確認できないため標準の本編を使用中です。JSONファイルから制作データを復元できます。',true);
  }catch(e){status(e.message,true);}
 }
 const run=(el,fn)=>async()=>{el.disabled=true;try{await fn();}catch(e){if(e.name!=='AbortError')status(e.message||'処理できませんでした。',true);}finally{el.disabled=false;}};
 $('setup').onclick=run($('setup'),async()=>{
  const p=await P.getWorkspace();
  if(p.scenario&&!confirm('この端末のシナリオ編集を本編データで置き換えますか？ほかの編集項目はそのままです。'))return;
  const response=await fetch(new URL('./portrait-studio-story.json',location.href),{cache:'no-cache'});if(!response.ok)throw Error('試遊版の台詞を読めません。');const s=await response.json();summary(await P.setSection('scenario',s));status('本編シナリオを制作データに読み込みました。ゲーム内の公開データは変わっていません。');
 });
 $('export').onclick=run($('export'),async()=>{await P.exportWorkspace();status('project-live.json を書き出しました。');});
 $('import').onclick=()=>$('file').click();
 $('file').onchange=async()=>{
  const file=$('file').files?.[0];$('file').value='';if(!file)return;
  try{
   if(file.size>4400000)throw Error('ファイルが大きすぎます。');
   const p=await P.getWorkspace();
   if(p.id&&!confirm('この端末の制作データを読み込むファイルで置き換えますか？'))return;
   summary(P.importText(await file.text()));status('制作データを復元しました。「編集版を試遊」で確認できます。');
  }catch(e){status(e.message,true);}
 };
 if(typeof window.showDirectoryPicker==='function'){
  const write=$('write');write.hidden=false;
  write.onclick=run(write,async()=>{
   const folder=await showDirectoryPicker({mode:'readwrite',id:'gedou-game-project-v1654'});
   if(!confirm('選んだフォルダの project-live.json を、この制作データで置き換えます。続けますか？'))return;
   summary(await P.writeDirectory(folder,await P.getWorkspace()));status('project-live.json を保存しました。ローカルのゲームを再読み込みしてください。');
  });
 }
 window.addEventListener('pageshow',refresh);
 refresh();
})();
