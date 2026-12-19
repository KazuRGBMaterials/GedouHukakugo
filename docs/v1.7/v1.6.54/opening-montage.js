/* Wordless opening: common composer/runtime plan with a 400 x 204 field frame. */
(function(global,base){
 'use strict';
 const W=400,H=204;
 const catalog=global.GedouAuthorOpening;
 // Generated from the same stock plan; retain playback if the editor catalog does not load.
 const stockPlan=catalog?.stockPlan??[["01","01",4850],["02","02",5100],["03","03",5150],["04","04",4450],["05","05",3950],["06","06",4750],["07","07",4300],["08","08",7700],["09","09",2350],["protect","protect-scar",2500],["rita-geo-reading","rita-geo-reading",2150],["jessica-ange-workbench","jessica-ange-workbench",2750],["10","10",2550],["crash","crash",3082.551641],["11","11",2775.549329],["12","12",2647.631699],["12a","12a",2673.215225],["12b","12b",2673.215225],["13","13",1300.504125],["rita-secret","rita-secret-nina-quarterturn",1854.542394],["15","15",655.068744],["rita-eye","rita-eye-frontal",1547.540082],["14","14",1828.958868],["nameless-shadows","nameless-shadows",722.502291],["ambush-charge","ambush-charge",1396.837764],["riri-intervenes","riri-intervenes",1425.737855],["16","16",1568.006903],["17a","17a",2494.130544],["17b","17b",3210.469271],["18","18-field-survey",4527.681027],["calamity-council","calamity-council",3100],["umi-news","umi-news",5600],["19","19",7465.857012]].map(([id,file,ms])=>({id,asset:'opening-assets/'+file+'.webp',ms}));
 const scoreMs=catalog?.scoreMs??105100;
 const umiMain='opening-assets/umi-news.webp';
 const umiFrames=[
  [2.73,'opening-assets/umi-fist-open.webp'],
  [3.50,'opening-assets/umi-fist-curl.webp'],
  [3.63,'opening-assets/umi-fist-fold.webp'],
  [3.80,'opening-assets/umi-fist-closed.webp']
 ];
 const assets=new Map();
 const eyePairs={
  'opening-assets/rita-eye-frontal.webp':{alt:'opening-assets/rita-eye-frontal-swing.webp',mask:[.271,.527,.058,.083]},
  'opening-assets/rita-eye.webp':{alt:'opening-assets/rita-eye-swing.webp',mask:[.546,.347,.087,.119]},
  'opening-assets/rita-eye-close.webp':{alt:'opening-assets/rita-eye-close-swing.webp',mask:[0.584, 0.494, 0.064, 0.092]}
 };
 const fullButton=document.getElementById('opening-fullscreen'),frame=fullButton?.closest('main');
 const openingHeaderActions=frame?.querySelector('header > div');
 let openingFull=false,controlsShown=false,ownNative=false,fullPending=false,fullEpoch=0;
 if(frame)frame.tabIndex=-1;
 const nativeFull=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function renderFull(){
  frame?.classList.toggle('opening-full',openingFull);
  frame?.classList.toggle('opening-controls-hidden',openingFull&&!controlsShown);
  if(fullButton){
   const destination=openingFull?frame:openingHeaderActions;
   if(destination&&fullButton.parentElement!==destination){
    const following=openingFull?frame.querySelector('#ui'):openingHeaderActions.querySelector('#home');
    destination.insertBefore(fullButton,following);
   }
   fullButton.setAttribute('aria-pressed',String(openingFull));
   fullButton.textContent=openingFull?'全画面を戻す':'⛶ 全画面';
   fullButton.setAttribute('aria-label',openingFull?'全画面を戻す':'オープニングを全画面表示');
  }
 }
 function closeFull(){
  ++fullEpoch;openingFull=false;controlsShown=false;renderFull();
  if(ownNative&&nativeFull()===frame){
   const exit=document.exitFullscreen||document.webkitExitFullscreen;
   try{Promise.resolve(exit?.call(document)).catch(()=>{});}catch{}
  }
  ownNative=false;
 }
 function changedFull(){
  if(ownNative&&nativeFull()!==frame){openingFull=false;controlsShown=false;ownNative=false;renderFull();}
 }
 for(const e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,changedFull);
 function toggleControls(){
  controlsShown=!controlsShown;renderFull();
  if(!controlsShown&&document.activeElement?.closest?.('#opening-fullscreen,#ui'))frame?.focus({preventScroll:true});
 }
 frame?.addEventListener('click',e=>{
  if(!active||!openingFull||e.defaultPrevented||e.target?.closest?.('button,a,input,select,textarea,[role="button"]'))return;
  toggleControls();
 });
 document.addEventListener('keydown',e=>{
  if(!active||!openingFull||e.repeat)return;
  if(e.key==='Escape'){e.preventDefault();closeFull();return;}
  if(e.key==='Tab'&&!controlsShown){controlsShown=true;renderFull();return;}
  if((e.key===' '||e.key==='Enter')&&!e.target?.closest?.('button,a,input,select,textarea,[role="button"]')){
   e.preventDefault();toggleControls();
  }
 });
 fullButton?.addEventListener('click',async()=>{
  if(!active||!frame||fullPending)return;
  if(openingFull){closeFull();return;}
  const epoch=++fullEpoch;
  openingFull=true;controlsShown=false;renderFull();
  frame.focus({preventScroll:true});
  const request=frame.requestFullscreen||frame.webkitRequestFullscreen;
  if(nativeFull()||!request||!(document.fullscreenEnabled??document.webkitFullscreenEnabled??true))return;
  fullPending=true;
  try{
   const result=request.call(frame);
   if(result?.then)await result;else await new Promise(resolve=>setTimeout(resolve,150));
   ownNative=nativeFull()===frame;
   if(epoch!==fullEpoch||!active)closeFull();
  }catch{}finally{fullPending=false;}
 });
 // Game-ready rendition of the author's older opening if one is provided.
 const score='b007-opening-arranged.m4a';
 let track=null,active=null,warmIndex=0,warmPlan=stockPlan;
 const reduced=global.matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.max(0,Math.min(1,n));
 const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
 function selectedPlan(){
  const value=global.__GEDOU_AUTHOR_ACTIVE?.opening;
  if(value===undefined||value===null)return stockPlan;
  try{return global.GedouAuthorOpening?.validate(value)?.shots??stockPlan;}catch{return stockPlan;}
 }
 function get(asset){
  if(!assets.has(asset)){
   const im=new Image();im.decoding='async';im.src=new URL(asset+(/^opening-assets\/(?:rita-secret|nameless-shadows|16)\.webp$/.test(asset)?'?v=ritaAttack1219':/^opening-assets\/(?:17a|19)\.webp$/.test(asset)?'?v=ririCare1219':/^opening-assets\/(?:03|04|05|06|07|08|09|protect|10|12|14)\.webp$/.test(asset)?'?v=ritaWayne1219':asset==='opening-assets/11.webp'?'?v=hellorCamo1219':/^opening-assets\/(?:19|geo-soft-walk)\.webp$/.test(asset)?'?v=quietApproach1219':/^opening-assets\/18\.webp$/.test(asset)?'?v=artifactLabel1219':/^opening-assets\/(?:14|17a|geo-walk)\.webp$/.test(asset)?'?v=geoTrail1219':/^opening-assets\/(?:12|14|17a)\.webp$/.test(asset)?'?v=ninaModel1219':/^opening-assets\/(?:03|04|05|06|07|08|09|10|12|12a|12b|14|protect)\.webp$/.test(asset)?'?v=noaScores1219':'?v=opcrash'),base).href;assets.set(asset,im);
  }
  return assets.get(asset);
 }
 function prime(next,plan){
  if(warmPlan!==plan){warmPlan=plan;warmIndex=0;}
  next=Math.min(plan.length,next);
  while(warmIndex<next){
   const art=plan[warmIndex++].asset;get(art);
   if(eyePairs[art])get(eyePairs[art].alt);
   if(art===umiMain)for(const [,asset] of umiFrames)get(asset);
  }
 }
 function warm(all=false,plan=active?.plan??selectedPlan()){
  const next=all?7:2;
  prime(next,plan);
  if(all){get('opening-assets/geo-soft-walk.webp');get('opening-assets/geo.webp');}
  if(score&&!track){
   track=new Audio(new URL('opening-assets/'+score+'?v=seam1219',base).href);
   track.preload='auto';track.loop=false;track.volume=.63;track.playsInline=true;
  }
 }
 function sound(enabled){
  if(active)active.audible=!!enabled;
  if(!track)return;
  if(!active||active.at===null||!enabled||document.hidden){track.pause();return;}
  if(track.paused&&!track.ended){
   const at=Math.max(0,((active.hiddenAt??performance.now())-active.at)/1000);
   if(at>=scoreMs/1000)return;
   if(Math.abs(track.currentTime-at)>.35){
    try{track.currentTime=at;}catch{}
   }
   track.play().catch(()=>{});
  }
 }
 function stop(){
  active=null;closeFull();if(track){track.pause();try{track.currentTime=0;}catch{}}
 }
 function arm(enabled){
  warm(true);
  if(track&&enabled&&!active&&!document.hidden){
   try{track.play().catch(()=>{});track.pause();}catch{}
  }
 }
 function play(onEnd,enabled){
  stop();const plan=selectedPlan();warm(true,plan);
  const now=performance.now(), img=get(plan[0].asset);
  const run=active={at:null,onEnd,shot:-1,hiddenAt:document.hidden?now:null,
    gateAt:now,shownAt:null,decoded:false,failed:false,audible:!!enabled,plan};
  // Claim the user's media gesture without allowing playback during the first-image gate.
  if(track&&enabled&&!document.hidden){
   try{track.play().catch(()=>{});track.pause();}catch{}
  }
  if(typeof img.decode==='function'){
   img.decode().then(()=>{run.decoded=true;},()=>{run.decoded=!!img.naturalWidth;run.failed=!img.naturalWidth;});
  }else run.decoded=true;
  sound(enabled);
 }
 function finish(){
  const done=active?.onEnd;stop();done?.();
 }
 function contain(ctx,image){
  if(!image.complete||!image.naturalWidth)return false;
  const f=Math.min(W/image.naturalWidth,H/image.naturalHeight);
  const w=image.naturalWidth*f,h=image.naturalHeight*f;
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(image,(W-w)/2,(H-h)/2,w,h);
  return true;
 }
 function umi(ctx,phase,still){
  const time=phase*5.6;
  // Keyframes are extracted from the approved 5.6-second cut. No video autoplay is required on iPhone.
  let ix=-1;
  for(const [i,[start]] of umiFrames.entries())if(time>=start)ix=i;
  if(still&&ix>=0)ix=umiFrames.length-1;
  const choices=ix<0?[umiMain]:[...umiFrames.slice(0,ix+1).map(k=>k[1]).reverse(),umiMain];
  ctx.canvas.dataset.openingBeat=ix<0?'news':['fist-open','fist-curl','fist-fold','fist-closed'][ix];
  return choices.some(asset=>contain(ctx,get(asset)));
 }
 function pano(ctx,shot,p,iris=0){
  const image=get(shot.asset);
  const key=shot.asset==='opening-assets/'+shot.id+'.webp'?shot.id:'';
  if(!image.complete||!image.naturalWidth)return false;
  if(['opening-assets/calamity-council.webp','opening-assets/18-field-survey.webp',umiMain].includes(shot.asset))return contain(ctx,image);
  const iw=image.naturalWidth,ih=image.naturalHeight;
  const wide=['08','crash','17a','19','rita-geo-reading','jessica-ange-workbench'].includes(key)||shot.asset==='opening-assets/protect-scar.webp';
  const pair=eyePairs[shot.asset];
  const precision=!!pair||['opening-assets/rita-secret-nina.webp','opening-assets/rita-secret-nina-facing.webp','opening-assets/rita-secret-nina-quarterturn.webp','opening-assets/ambush-charge.webp','opening-assets/riri-intervenes.webp'].includes(shot.asset);
  const w=Math.min(iw*(precision?.998:key==='16'?.97:key==='17a'?.955:wide?.93:.875),ih*W/H),h=w*H/W;
  const sx=(iw-w)*(precision?.30+p*.40:p)*(key==='08'?.66:key==='19'?.85:key==='crash'?.77:1),sy=(ih-h)*.49;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(image,sx,sy,w,h,0,0,W,H);
  if(pair&&iris>0){
   const alt=get(pair.alt);
   if(alt.complete&&alt.naturalWidth>0){
    ctx.save();
    // Only the reflection changes. Rita's expression, eyelid and lens stay still.
    const [mx,my,rx,ry]=pair.mask;
    ctx.beginPath();ctx.ellipse((iw*mx-sx)*W/w,(ih*my-sy)*H/h,iw*rx*W/w,ih*ry*H/h,0,0,Math.PI*2);ctx.clip();
    ctx.globalAlpha=iris;
    ctx.drawImage(alt,sx*alt.naturalWidth/iw,sy*alt.naturalHeight/ih,w*alt.naturalWidth/iw,h*alt.naturalHeight/ih,0,0,W,H);
    ctx.restore();
   }
  }
  return true;
 }
 function placeArtifacts(ctx,p){
  if(p>=.52)return;
  // Wide descending light clears from the chamber floor as each shape settles.
  const q=ease(p/.51),x=225+q*72;
  const glow=ctx.createLinearGradient(x-40,0,x+46,0);
  glow.addColorStop(0,'transparent');glow.addColorStop(.54,'rgba(212,235,252,'+(.36*(1-q))+')');glow.addColorStop(1,'transparent');
  ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  const cover=ctx.createLinearGradient(x-40,0,x+115,0);
  cover.addColorStop(0,'transparent');cover.addColorStop(.54,'rgba(11,17,29,'+(.71*(1-q))+')');cover.addColorStop(1,'rgba(11,17,29,'+(.97*(1-q))+')');
  ctx.fillStyle=cover;ctx.fillRect(x-40,0,W-(x-40),H);
 }
 // A fully formed figure crosses the hall. Digits linger in the positions he has passed.
 function geoPosition(p){
  const t=clamp((p-.10)/.77);
  // Short approach with a gentle start and a settled final hold.
  const move=.65*t+.35*ease(t);
  // The frame shows Rita seated. Geo is a slightly taller adult when
  // their depth lines meet: keep his soles planted and scale both axes.
  return {cx:357-130*move,foot:146+32*move,h:100+48*move};
 }
 function paintGeo(ctx,p){
  const still=reduced.matches,phase=still?.94:p,pos=geoPosition(phase);
  ctx.save();
  const start=.13, end=Math.min(phase,.87), n=Math.floor((end-start)/.027);
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(let k=Math.max(0,n-23);k<=n;k++){
   const born=start+k*.027,age=phase-born;
   const fresh=clamp(age/.018);
   const fade=fresh*(still?.82:clamp(1-age/.68));
   if(fade<=.02)continue;
   const at=geoPosition(born);
   for(let band=0;band<9;band++){
    const seed=k*113+band*29;
    const spread=((seed*73)%61)/60-.5;
    const down=band>=6;
    const x=at.cx+11+spread*(down?20:36)+age*(down?3:12);
    const y=down?at.foot+1+(band-7)*2.3:at.foot-at.h*(.18+band*.087)-age*(5+band*.85)+spread*13;
    const size=down?3.7+at.h*.017:4.5+at.h*.023+band%2*.8;
    ctx.font=(band%3===0?'bold ':'')+size.toFixed(1)+'px monospace';
    ctx.fillStyle=band%3===0?'#baf8ff':band%2===0?'#62cddf':'#82edeb';
    ctx.globalAlpha=fade*(down?.58:.56+(seed%5)*.08);
    ctx.fillText((((seed*37)^(seed>>2))&1)?'1':'0',x,y);
   }
  }
  const sprite=get('opening-assets/geo-soft-walk.webp'), baseGeo=get('opening-assets/geo.webp');
  const gait=clamp((p-.10)/.77);
  // Two deliberate short steps, then a steady pose. No vertical bounce.
  const phases=[0,1,2,0,1,2,3];
  const step=still||gait>=1?3:phases[Math.min(6,Math.floor(gait*7))];
  const h=pos.h, y=pos.foot-h;
  // Grounding stays underneath the complete character; no dissolve or transparent half.
  ctx.globalAlpha=.28;ctx.fillStyle='#080d18';ctx.beginPath();
  ctx.ellipse(pos.cx+1,pos.foot+1,h*.20,h*.030,0,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=1;
  if(sprite.complete&&sprite.naturalWidth){
   const size=sprite.naturalWidth/4, w=h*size/sprite.naturalHeight*1.14;
   ctx.drawImage(sprite,step*size,0,size,sprite.naturalHeight,pos.cx-w/2,y,w,h);
  }else if(baseGeo.complete&&baseGeo.naturalWidth){
   const w=h*baseGeo.naturalWidth/baseGeo.naturalHeight*1.14;
   ctx.drawImage(baseGeo,pos.cx-w/2,y,w,h);
  }
  ctx.restore();
 }
 document.addEventListener('visibilitychange',()=>{
  if(!active)return;
  const now=performance.now();
  if(document.hidden){if(active.hiddenAt===null)active.hiddenAt=now;}
  else if(active.hiddenAt!==null){
   const hiddenMs=now-active.hiddenAt;
   if(active.at===null){
    active.gateAt+=hiddenMs;
    if(active.shownAt!==null)active.shownAt+=hiddenMs;
   }else active.at+=hiddenMs;
   active.hiddenAt=null;
  }
 });
 function draw(ctx,now){
  if(!active)return false;
  const plan=active.plan;
  if(active.at===null){
   const first=get(plan[0].asset), ready=active.decoded&&first.complete&&first.naturalWidth>0;
   ctx.save();ctx.fillStyle='#080b13';ctx.fillRect(0,0,W,H);
   if(!ready){
    const slow=(active.hiddenAt??now)-active.gateAt>9000;
    ctx.canvas.dataset.openingStatus=active.failed?'error':slow?'waiting-slow':'loading';
    ctx.fillStyle='#ecdfcb';ctx.font='12px system-ui, sans-serif';ctx.textAlign='center';
    ctx.fillText(active.failed?'最初の画像を読み込めませんでした。':
      slow?'画像の読み込みに時間がかかっています…':'最初の画像を読み込み中…',W/2,H/2);
    if(active.failed||slow)ctx.fillText('再読み込み、または下のスキップをお試しください。',W/2,H/2+19);
    ctx.restore();return true;
   }
   const paint=active.hiddenAt??now;
   if(active.shownAt===null)active.shownAt=paint;
   pano(ctx,plan[0],reduced.matches?.6:0);
   ctx.canvas.dataset.openingShot=plan[0].id;
   ctx.canvas.dataset.openingStatus='ready';
   if(!document.hidden&&paint-active.shownAt>=220){
    active.at=now;sound(active.audible);
   }
   ctx.restore();return true;
  }
  ctx.canvas.dataset.openingStatus='playing';
  const t=Math.max(0,(active.hiddenAt??now)-active.at);
  let offset=0,index=plan.findIndex(s=>{if(t<offset+s.ms)return true;offset+=s.ms;return false;});
  if(index<0){finish();return true;}
  prime(index+7,plan);
  const s=plan[index],elapsed=t-offset,p=clamp(elapsed/s.ms),still=reduced.matches;
  ctx.save();ctx.fillStyle='#080b13';ctx.fillRect(0,0,W,H);
  const camera=still?.6:ease(p);
  const encounter=s.id==='08'&&s.asset==='opening-assets/08.webp';
  let drew;
  if(s.asset!==umiMain)delete ctx.canvas.dataset.openingBeat;
  if(s.asset===umiMain){drew=umi(ctx,p,still);}
  else if(encounter){
   // Establish the hall first, then push in on both figures. The trail shares their camera.
   const close=still?1:ease((p-.28)/.59);
   const scale=1+.27*close, focusX=W/2-30*close, focusY=H/2+2*close;
   ctx.save();
   ctx.translate(W/2-focusX*scale,H/2-focusY*scale);ctx.scale(scale,scale);
   drew=pano(ctx,s,camera);
   if(drew)paintGeo(ctx,p);
   ctx.restore();
  }else drew=pano(ctx,s,camera,!still&&eyePairs[s.asset]?ease((p-.44)/.18):0);
  if(!drew)for(let j=index-1;j>=0;j--)if(pano(ctx,plan[j],1))break;
  if(drew&&s.id==='02'&&s.asset==='opening-assets/02.webp'&&!still)placeArtifacts(ctx,p);
  if(!still){
   const fade=index===0?0:.64*(1-ease(p/.105));
   if(fade>.01){ctx.fillStyle='rgba(6,8,15,'+fade+')';ctx.fillRect(0,0,W,H);}
  }
  ctx.restore();
  if(index!==active.shot){active.shot=index;ctx.canvas.dataset.openingShot=s.id;}
  return true;
 }
 global.GedouOpeningMontage=Object.freeze({warm,arm,play,stop,finish,draw,sound});
})(window,document.currentScript.src);
