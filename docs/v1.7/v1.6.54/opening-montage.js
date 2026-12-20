/* Wordless opening: common composer/runtime plan with a 400 x 204 field frame. */
(function(global,base){
 'use strict';
 const W=400,H=204;
 const catalog=global.GedouAuthorOpening;
 // Generated from the same stock plan; retain playback if the editor catalog does not load.
 const stockPlan=catalog?.stockPlan??[["01","01",4850],["02","02",5100],["03","03-academy-extras",5150],["04","04-boxing-headgear",4450],["05","05",3950],["06","06",4750],["07","07",4300],["08","08-rita-creature-mound",7700],["09","09",2350],["protect","protect-scar",2500],["rita-geo-reading","rita-geo-reading-scar",2150],["jessica-ange-workbench","jessica-ange-workbench-coveralls",2750],["10","10-rain-birth-jessica-cradle-polished",2550],["crash","crash",2895.702079],["11","11-algenon-light-black",2623.836939],["12","12",2510.559797],["12a","12a",2533.215225],["12b","12b",2533.215225],["13","13",1300.504125],["rita-secret","rita-secret-nina-quarterturn",1854.542394],["15","15",655.068744],["rita-eye","rita-eye-frontal-reach",1547.540082],["14","14",1785.586091],["nameless-shadows","nameless-shadows",722.502291],["ambush-charge","ambush-charge",1396.837764],["riri-intervenes","riri-intervenes",1425.737855],["riri-shields-rain","riri-shields-rain",1120],["16","16-rain-outfit-continuity",1568.006903],["17a","17a",2374.627227],["17b","17b",3008.97922],["18","18-field-survey-hats",4527.681027],["calamity-council","calamity-council",3100],["umi-news","umi-news",5600],["19","19",7465.857012]].map(([id,file,ms])=>({id,asset:'opening-assets/'+file+'.webp',ms}));
 const scoreMs=catalog?.scoreMs??105100;
 const umiMain='opening-assets/umi-news.webp';
 const geoMeet='opening-assets/08-rita-creature-mound.webp';
 const geoWalk='opening-assets/geo-young-field-walk.webp';
 const geoStand='opening-assets/geo-young-field.webp';
 const oldGeoMeet='opening-assets/08.webp';
 const oldGeoWalk='opening-assets/geo-soft-walk.webp';
 const ritaEyeReach='opening-assets/rita-eye-frontal-reach.webp';
 const ritaReachHand='opening-assets/rita-eye-hand.webp';
 const geoLayout={"from":[355,169,145],"to":[269,178,154],"duration":[0.09,0.94],"width":1.04};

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
   if(art===ritaEyeReach)get(ritaReachHand);
   if(art===umiMain)for(const [,asset] of umiFrames)get(asset);
   if(art===geoMeet){get(geoWalk);get(geoStand);}
   if(art===oldGeoMeet){get(oldGeoWalk);get('opening-assets/geo.webp');}
  }
 }
 function warm(all=false,plan=active?.plan??selectedPlan()){
  const next=all?7:2;
  prime(next,plan);
  if(all)get(geoWalk);
  if(score&&!track){
   track=new Audio(new URL('opening-assets/'+score+'?v=seam1219',base).href);
   track.preload='auto';track.loop=false;track.volume=.63;track.playsInline=true;
  }
 }
 // The soundtrack and opening clock start together. While the first image
 // loads, audio can buffer, but it must not run ahead of the first cut.
 function readyImage(run){
  const im=get(run.plan[0].asset);
  return run.decoded&&im.complete&&im.naturalWidth>0;
 }
 function requestOpeningAudio(run){
  if(run!==active||!run.audible||document.hidden||!track||run.audioAttempt||run.audioReady||run.audioError)return;
  const attempt={};run.audioAttempt=attempt;
  const done=failed=>{
   if(run!==active||run.audioAttempt!==attempt)return;
   run.audioAttempt=null;
   if(failed){run.audioError=true;return;}
   run.audioReady=!track.paused&&track.readyState>=2;
  };
  try{Promise.resolve(track.play()).then(()=>done(false),()=>done(true));}
  catch{done(true);}
 }
 function sound(enabled){
  const run=active;
  if(!track||!run)return;
  if(document.hidden){
   if(run.at===null){run.audioReady=false;run.audioAttempt=null;}
   track.pause();return;
  }
  const wasAudible=run.audible;run.audible=!!enabled;
  if(!enabled){
   run.audioAttempt=null;run.audioReady=false;run.audioError=false;track.pause();return;
  }
  if(run.at===null){
   if(!wasAudible||run.audioError)run.audioError=false;
   if(readyImage(run))requestOpeningAudio(run);
   return;
  }
  if(track.paused&&!track.ended){
   const at=Math.max(0,((run.hiddenAt??performance.now())-run.at)/1000);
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
 function unlockTrack(){
  try{track.play().catch(()=>{});track.pause();}catch{}
 }
 function arm(enabled){
  warm(true);
  if(track&&enabled&&!active&&!document.hidden)unlockTrack();
 }
 function play(onEnd,enabled){
  stop();const plan=selectedPlan();warm(true,plan);
  const now=performance.now(),img=get(plan[0].asset);
  const run=active={at:null,onEnd,shot:-1,hiddenAt:document.hidden?now:null,
    gateAt:now,decoded:false,failed:false,audible:!!enabled,plan,
    audioAttempt:null,audioReady:false,audioError:false};
  // Claim a mobile user gesture even when the image isn't decoded yet;
  // this prime call pauses before any playback time can pass.
  if(track&&enabled&&!document.hidden)unlockTrack();
  if(typeof img.decode==='function'){
   img.decode().then(()=>{run.decoded=true;},()=>{run.decoded=!!img.naturalWidth;run.failed=!img.naturalWidth;});
  }else run.decoded=true;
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
 function pano(ctx,shot,p,iris=0,paint=null){
  const image=get(shot.asset);
  const key=shot.asset===geoMeet?'08':shot.asset==='opening-assets/16-rain-outfit-continuity.webp'?'16':shot.asset==='opening-assets/jessica-ange-workbench-coveralls.webp'?'jessica-ange-workbench':shot.asset==='opening-assets/rita-geo-reading-scar.webp'?'rita-geo-reading':(shot.asset==='opening-assets/10-rain-birth-jessica.webp'||shot.asset==='opening-assets/10-rain-birth-jessica-rattle.webp'||shot.asset==='opening-assets/10-rain-birth-jessica-peek.webp')?'10':shot.asset==='opening-assets/11-algenon-light-black.webp'?'11':shot.asset==='opening-assets/'+shot.id+'.webp'?shot.id:'';
  if(!image.complete||!image.naturalWidth)return false;
  if([geoMeet,'opening-assets/10-rain-birth-jessica-cradle-polished.webp','opening-assets/10-rain-birth-jessica-cradle.webp','opening-assets/jessica-ange-workbench-coveralls.webp','opening-assets/riri-shields-rain.webp','opening-assets/calamity-council.webp','opening-assets/18-field-survey-hats.webp','opening-assets/18-field-survey.webp',umiMain].includes(shot.asset))return contain(ctx,image);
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
  paint?.({iw,ih,sx,sy,w,h});
  return true;
 }
 function ritaPupilApproach(ctx,frame,p,still){
  const image=get(frame.asset);
  if(!image.complete||!image.naturalWidth)return false;
  const hand=get(ritaReachHand),iw=image.naturalWidth,ih=image.naturalHeight;
  const px=iw*.280,py=ih*.527;
  function camera(q,fade=1){
   const sw=iw*(1-.738*q),sh=Math.min(ih,sw*H/W);
   const x=Math.max(0,Math.min(iw-sw,(iw-sw)*.5*(1-q)+(px-sw*.49)*q));
   const y=Math.max(0,Math.min(ih-sh,(ih-sh)*.5*(1-q)+(py-sh*.52)*q));
   ctx.save();
   ctx.globalAlpha=fade;
   ctx.imageSmoothingEnabled=true;
   ctx.drawImage(image,x,y,sw,sh,0,0,W,H);
   ctx.restore();
   return {x:(px-x)*W/sw,y:(py-y)*H/sh,sx:W/sw,sy:H/sh};
  }
  // Reveal a single moving camera through the opening fade, with no ghosted eyes.
  const zoom=still?.96:ease((p-.02)/.64);
  const eye=camera(zoom);
  if(!still&&p<.24){ctx.fillStyle='rgba(6,8,15,'+(.41*(1-ease(p/.24)))+')';ctx.fillRect(0,0,W,H);}
  const advance=still?.65:ease((p-.39)/.49);
  const appear=still?0:ease((p-.39)/.16);
  if(appear>0&&hand.complete&&hand.naturalWidth){
   const rx=iw*.064*eye.sx,ry=ih*.080*eye.sy;
   const width=rx*(.54+2.95*advance),height=width*hand.naturalHeight/hand.naturalWidth;
   ctx.save();
   ctx.beginPath();
   ctx.ellipse(eye.x,eye.y+.05*ry,rx,ry,-.06,0,Math.PI*2);
   ctx.clip();
   ctx.globalAlpha=appear*(.69+.29*advance);
   ctx.drawImage(hand,eye.x-width*.5+rx*(-.54+.57*advance),
     eye.y-height*.48+ry*(.02+.15*advance),width,height);
   ctx.restore();
  }
  const red=ease((p-.70)/.29);
  if(red>0){
   ctx.fillStyle='rgba(157,12,28,'+(red*(still?.60:.99))+')';
   ctx.fillRect(0,0,W,H);
  }
  ctx.canvas.dataset.openingEyePhase=red>.6?'red':appear>.25?'hand':'zoom';
  return true;
 }
 // Only the stock chamber plate has this image-anchored blocking.
 const births=[
  [.525,.685,.107,.135, 1,1],
  [.414,.734,.133,.325,-1,0],
  [.302,.764,.142,.510, 1,2],
  [.194,.810,.164,.680,-1,1]
 ];
 let chamberShapes;
 function chamberPath(){
  // Three ordinary silhouettes, with varied stances and distinct clothing.
  return [
   'M-1-99C6-101 13-94 12-86L11-78 6-73 7-69Q20-68 22-55L24-32 20-20 14-20 15-37 12-50 11-28 12-4 18-1 17 2H5L1-24-3-4-4 2H-18L-17-2-13-5-11-30-11-49-14-38-16-22-21-21-23-25-21-45Q-20-66-9-69L-5-72-5-77-10-81-10-90Q-8-96-1-99Z',
   'M-2-99Q11-103 13-90L12-81 7-74 7-70Q17-69 19-59L27-35 23-23 18-24 19-35 12-52 13-35 18-18 12-15 10-3 15 0 15 2H4L2-13-3-13-8-2-7 2H-20L-19-2-15-6-12-16-16-18-12-34-11-51-17-45-23-33-28-35-21-54Q-17-67-7-70L-6-75-11-80Q-13-96-2-99Z',
   'M-2-99C8-102 14-94 13-87L10-76 5-71 5-67 17-65 22-57 19-42 14-34 12-14 12-5 18-1 18 2H5L1-16-3-31-7-11-9-1-5 1-5 3H-19L-19-1-16-5-15-25-13-40-15-56-19-45-19-26-25-25-26-42-23-58-17-65-7-68-6-73-11-80-12-87Q-10-97-2-99Z'
  ].map(d=>new Path2D(d));
 }
 function chamberBirths(ctx,p,still,view){
  const {iw,ih,sx,sy,w,h}=view;
  let formed=0,forming=0;
  chamberShapes??=chamberPath();
  for(const [bx,by,size,start,face,shape] of births){
   const phase=still?1:(p-start)/.205;
   if(phase<0)continue;
   const q=clamp(phase),settled=ease((q-.52)/.48),intro=ease(q/.23);
   if(phase>=1)formed++;else forming++;
   const x=(iw*bx-sx)*W/w,y=(ih*by-sy)*H/h,k=ih*size*H/h/100,path=chamberShapes[shape];
   ctx.save();ctx.translate(x,y);ctx.scale(k*face,k);
   // Light falls on the same wet floor as the ancestor and worm.
   ctx.globalAlpha=.36*intro;
   const pool=ctx.createRadialGradient(0,0,1,0,0,28);
   pool.addColorStop(0,'#9bd8ec');pool.addColorStop(.32,'#448cab');pool.addColorStop(1,'#448cab00');
   ctx.save();ctx.scale(1,.17);ctx.fillStyle=pool;ctx.fillRect(-28,-28,56,56);ctx.restore();
   ctx.globalAlpha=.42*intro;ctx.fillStyle='#091725';
   ctx.beginPath();ctx.ellipse(1,2,20,2.4,0,0,2*Math.PI);ctx.fill();
   // Loose glyphs flow inward without flashing; the moving edge bonds them into clothing and limbs.
   const f=still?0:Math.sin(q*Math.PI);
   ctx.textAlign='center';ctx.textBaseline='middle';
   if(f>.02)for(let i=0;i<33;i++){
    const u=((i*37)%97)/97,v=((i*23)%71)/71;
    const gx=(u-.5)*(130-94*q),gy=-107*v+(1-q)*(23+13*Math.sin(i*2));
    ctx.font=(7.6+v*5.0)+'px monospace';ctx.fillStyle=i%4?'#72c8e7':'#d5f5ff';
    ctx.globalAlpha=f*(.30+.48*v);
    ctx.fillText(i%2?'1':'0',gx,gy);
   }
   const edge=6-112*ease((q-.09)/.66);
   ctx.save();ctx.clip(path);
   const material=ctx.createLinearGradient(-20,0,18,-76);
   material.addColorStop(0,'#152533');material.addColorStop(.51,['#343f50','#374851','#343c4c'][shape]);material.addColorStop(1,['#8799a4','#798c98','#8192a3'][shape]);
   ctx.globalAlpha=.24*intro;ctx.fillStyle='#4e889f';ctx.fillRect(-29,-104,58,110);
   ctx.globalAlpha=.96*intro;ctx.fillStyle=material;ctx.fillRect(-30,edge,60,110-edge);
   // Uneven garment tones and hair/neck shading avoid a flat neon sticker look.
   ctx.globalAlpha=.41*settled;ctx.fillStyle='#101e2c';ctx.beginPath();
   ctx.moveTo(-10,-72);ctx.lineTo(6,-66);ctx.lineTo(10,-4);ctx.lineTo(1,1);ctx.lineTo(-5,-27);ctx.lineTo(-17,-13);ctx.closePath();ctx.fill();
   const skin=ctx.createLinearGradient(-8,-84,12,-86);
   skin.addColorStop(0,'#293946');skin.addColorStop(1,['#b0aaa1','#8a817c','#a6a9aa'][shape]);
   ctx.globalAlpha=.76*settled;ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(4,-84,8.5,9.2,.1,0,2*Math.PI);ctx.fill();
   ctx.globalAlpha=.81*settled;ctx.fillStyle=['#273340','#382f38','#25364a'][shape];ctx.beginPath();
   ctx.moveTo(-14,-98);ctx.quadraticCurveTo(2,-105,14,-99);ctx.lineTo(13,-91);
   ctx.quadraticCurveTo(4,-89,-2,-92);ctx.quadraticCurveTo(-5,-85,-11,-83);ctx.closePath();ctx.fill();
   ctx.globalAlpha=.46*settled;ctx.fillStyle='#243745';ctx.fillRect(6,-86,3.8,1.5);
   ctx.strokeStyle='#a4c4d0';ctx.lineWidth=.92;ctx.globalAlpha=.48*settled;
   ctx.beginPath();ctx.moveTo(-9,-67);ctx.lineTo(-1,-58);ctx.lineTo(4,-32);ctx.moveTo(9,-64);ctx.lineTo(13,-58);ctx.moveTo(-10,-32);ctx.lineTo(3,-29);ctx.stroke();
   if(!still&&q<1){
    const fill=ease(q/.22)*(1-settled);
    for(let row=0;row<13;row++)for(let col=0;col<7;col++){
     const n=row*7+col,gx=col*8.3-25+(row%2)*1.9,gy=-97+row*8.5;
     const hot=Math.max(0,1-Math.abs(gy-edge)/29);
     ctx.fillStyle=hot>.65?'#d2f5ff':'#83cce6';ctx.font=(hot>.65?'bold ':'')+'9.25px monospace';
     ctx.globalAlpha=fill*(.52+hot*.31)*(.55+(n*7%9)/29);
     ctx.fillText((n*3+row)%5<2?'0':'1',gx,gy);
    }
    const beam=ctx.createLinearGradient(0,edge-6,0,edge+6);
    beam.addColorStop(0,'#c8f6ff00');beam.addColorStop(.50,'#cdf6ff');beam.addColorStop(1,'#c8f6ff00');
    ctx.fillStyle=beam;ctx.globalAlpha=f*.78;ctx.fillRect(-30,edge-6,60,12);
   }
   ctx.restore();
   ctx.globalAlpha=intro*(.24+.31*f);ctx.strokeStyle='#a9def1';ctx.lineWidth=.86;ctx.stroke(path);
   ctx.restore();
  }
  ctx.canvas.dataset.openingBinaryFormed=String(formed);
  ctx.canvas.dataset.openingBinaryForming=String(forming);
 }
 // Geo is completely formed. Old and new plates remain selectable separately.
 function geoPosition(p,fresh){
  const start=fresh?geoLayout.duration[0]:.10,end=fresh?geoLayout.duration[1]:.87;
  const stage=clamp((p-start)/(end-start)), move=.40*stage+.60*ease(stage);
  const a=fresh?geoLayout.from:[357,146,100],b=fresh?geoLayout.to:[227,178,148];
  const coord=i=>a[i]+(b[i]-a[i])*move;
  return {cx:coord(0),foot:coord(1),h:coord(2),stage};
 }
 // Geo's field hat is a costume layer in the 320 × 624 sprite coordinate space.
 // Follow the head on all four poses, including the low-motion standing fallback.
 const geoHatAnchors=[[0,0],[0,1],[.5,0],[1,1]];
 function paintGeoFieldHat(ctx,x,y,w,h,step){
  const [dx,dy]=geoHatAnchors[step];
  ctx.save();ctx.translate(x,y);ctx.scale(w/320,h/624);ctx.translate(dx,dy-7);
  const crown=ctx.createLinearGradient(132,13,169,60);
  crown.addColorStop(0,'#958b6d');crown.addColorStop(.51,'#766d52');crown.addColorStop(1,'#4c4737');
  const brim=ctx.createLinearGradient(103,52,196,68);
  brim.addColorStop(0,'#94886c');brim.addColorStop(.5,'#766b50');brim.addColorStop(1,'#625744');
  ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=1.65;ctx.strokeStyle='#363126';
  ctx.beginPath();ctx.moveTo(106,51);ctx.bezierCurveTo(118,47,123,45,130,45);
  ctx.bezierCurveTo(154,45,181,48,196,57);ctx.bezierCurveTo(202,60,195,66,182,68);
  ctx.bezierCurveTo(163,68,141,64,126,62);ctx.bezierCurveTo(111,61,94,60,93,56);
  ctx.bezierCurveTo(92,54,99,52,106,51);ctx.fillStyle=brim;ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(117,52);ctx.bezierCurveTo(119,43,121,32,125,24);
  ctx.bezierCurveTo(128,16,141,16,151,18);ctx.bezierCurveTo(159,13,171,20,177,27);
  ctx.bezierCurveTo(181,33,184,44,187,53);ctx.bezierCurveTo(174,61,153,61,135,57);
  ctx.quadraticCurveTo(123,57,117,52);ctx.fillStyle=crown;ctx.fill();ctx.stroke();
  ctx.save();ctx.clip();ctx.globalAlpha=.14;
  for(let i=0;i<88;i++){
   const grainX=117+(i*47%73),grainY=17+(i*29%44);
   ctx.fillStyle=i%3?'#c5b48d':'#30281d';ctx.fillRect(grainX,grainY,1+i%4*.55,.7);
  }
  ctx.restore();
  ctx.beginPath();ctx.moveTo(119,45);ctx.bezierCurveTo(138,53,166,57,184,48);ctx.lineTo(187,53);
  ctx.bezierCurveTo(173,60,140,61,117,52);ctx.closePath();ctx.fillStyle='#514638';ctx.fill();
  ctx.strokeStyle='#aaa184';ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(130,23);
  ctx.quadraticCurveTo(142,19,151,23);ctx.moveTo(97,55);ctx.quadraticCurveTo(108,57,120,57);
  ctx.moveTo(169,63);ctx.quadraticCurveTo(188,65,195,60);ctx.stroke();
  ctx.strokeStyle='#665d45';ctx.setLineDash([2,2]);ctx.beginPath();ctx.moveTo(125,51);
  ctx.quadraticCurveTo(150,60,178,53);ctx.stroke();ctx.restore();
 }
 function paintGeo(ctx,p,fresh){
  const still=reduced.matches,phase=still?.98:p,pos=geoPosition(phase,fresh);
  const start=fresh?geoLayout.duration[0]:.10,end=fresh?geoLayout.duration[1]:.87;
  ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
  const n=Math.floor((Math.min(phase,end)-start)/.023);
  for(let k=Math.max(0,n-16);k<=n;k++){
   const born=start+k*.023,age=phase-born;
   const fade=clamp(age/.025)*clamp(1-age/(still?.74:.45));
   if(fade<.02)continue;
   const at=geoPosition(born,fresh);
   for(let band=0;band<3;band++){
    const seed=k*113+band*29, spread=((seed*73)%61)/60-.5;
    const x=at.cx+5+spread*29, y=at.foot-3.2+band*2.8+spread*2.4;
    const size=4.1+band*.62;
    ctx.font=(band===1?'bold ':'')+size.toFixed(1)+'px monospace';
    ctx.fillStyle=band===1?'#baf8ff':band===0?'#62cddf':'#82edeb';
    ctx.globalAlpha=fade*(band===1?.75:.48);
    ctx.fillText((((seed*37)^(seed>>2))&1)?'1':'0',x,y);
   }
  }
  const sprite=get(fresh?geoWalk:oldGeoWalk),fallback=get(fresh?geoStand:'opening-assets/geo.webp');
  const phases=[0,1,2,0,1,2,3];
  const step=still||pos.stage>=1?3:phases[Math.min(6,Math.floor(pos.stage*7))];
  const h=pos.h,y=pos.foot-h;
  ctx.globalAlpha=.24;ctx.fillStyle='#080d18';ctx.beginPath();
  ctx.ellipse(pos.cx+1,pos.foot+1,h*.18,h*.024,0,0,Math.PI*2);
  ctx.fill();ctx.globalAlpha=1;
  if(sprite.complete&&sprite.naturalWidth&&sprite.naturalWidth%4===0){
   const size=sprite.naturalWidth/4,w=h*size/sprite.naturalHeight*(fresh?geoLayout.width:1.14);
   ctx.drawImage(sprite,step*size,0,size,sprite.naturalHeight,pos.cx-w/2,y,w,h);
   if(fresh)paintGeoFieldHat(ctx,pos.cx-w/2,y,w,h,step);
  }else if(fallback?.complete&&fallback.naturalWidth){
   const w=h*fallback.naturalWidth/fallback.naturalHeight*(fresh?geoLayout.width:1.14);
   ctx.drawImage(fallback,pos.cx-w/2,y,w,h);
   if(fresh)paintGeoFieldHat(ctx,pos.cx-w/2,y,w,h,3);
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
   }else active.at+=hiddenMs;
   active.hiddenAt=null;
  }
 });
 function draw(ctx,now){
  if(!active)return false;
  const plan=active.plan;
  if(active.at===null){
   const run=active,imgReady=readyImage(run);
   if(imgReady&&run.audible&&!document.hidden)requestOpeningAudio(run);
   const waitAudio=run.audible&&track&&!run.audioReady;
   if(!imgReady||waitAudio||document.hidden){
    const slow=(run.hiddenAt??now)-run.gateAt>9000;
    const failed=run.failed||(waitAudio&&(run.audioError||track.error));
    ctx.save();ctx.fillStyle='#080b13';ctx.fillRect(0,0,W,H);
    ctx.canvas.dataset.openingStatus=failed?'error':slow?'waiting-slow':'loading';
    ctx.fillStyle='#ecdfcb';ctx.font='12px system-ui, sans-serif';ctx.textAlign='center';
    const waitingFor=imgReady?'音楽':run.audible?'画像と音楽':'最初の画像';
    ctx.fillText(failed
      ?run.failed?'最初の画像を読み込めませんでした。':'音楽を再生できませんでした。'
      :waitingFor+(slow?'の読み込みに時間がかかっています…':'を読み込み中…'),W/2,H/2);
    if(failed||slow)ctx.fillText(imgReady?'「音 OFF」で見るか、スキップできます。':
      '再読み込み、または下のスキップをお試しください。',W/2,H/2+19);
    ctx.restore();return true;
   }
   // play() resolves after the media has started rather than after the
   // request to play. Draw the first shot in this very frame, on its clock.
   const time=run.audible&&track?Math.max(0,track.currentTime||0)*1000:0;
   run.at=now-time;
  }
  ctx.canvas.dataset.openingStatus='playing';
  const t=Math.max(0,(active.hiddenAt??now)-active.at);
  let offset=0,index=plan.findIndex(s=>{if(t<offset+s.ms)return true;offset+=s.ms;return false;});
  if(index<0){finish();return true;}
  prime(index+7,plan);
  const s=plan[index],elapsed=t-offset,p=clamp(elapsed/s.ms),still=reduced.matches;
  ctx.save();ctx.fillStyle='#080b13';ctx.fillRect(0,0,W,H);
  const camera=still?.6:ease(p);
  const freshGeo=s.asset===geoMeet;
  const encounter=s.id==='08'&&(freshGeo||s.asset===oldGeoMeet);
  let drew;
  if(s.asset!==umiMain)delete ctx.canvas.dataset.openingBeat;
  if(s.asset!==ritaEyeReach)delete ctx.canvas.dataset.openingEyePhase;
  const binaryScene=s.id==='02'&&s.asset==='opening-assets/02.webp';
  if(!binaryScene){delete ctx.canvas.dataset.openingBinaryFormed;delete ctx.canvas.dataset.openingBinaryForming;}
  if(s.asset===umiMain){drew=umi(ctx,p,still);}
  else if(s.asset===ritaEyeReach){drew=ritaPupilApproach(ctx,s,p,still);}
  else if(binaryScene){drew=pano(ctx,s,camera,0,view=>chamberBirths(ctx,p,still,view));}
  else if(encounter){
   // Establish the hall first, then push in on both figures. The trail shares their camera.
   const close=still?1:ease((p-.28)/.59);
   const scale=1+(freshGeo?.15:.27)*close, focusX=W/2-(freshGeo?12:30)*close, focusY=H/2+2*close;
   ctx.save();
   ctx.translate(W/2-focusX*scale,H/2-focusY*scale);ctx.scale(scale,scale);
   drew=pano(ctx,s,camera);
   if(drew)paintGeo(ctx,p,freshGeo);
   ctx.restore();
  }else drew=pano(ctx,s,camera,!still&&eyePairs[s.asset]?ease((p-.44)/.18):0);
  if(!drew)for(let j=index-1;j>=0;j--)if(pano(ctx,plan[j],1))break;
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
