// Portrait-style full body art for the dialogue puppets only. World and battle art are unchanged.
(() => {
 const base=new URL('./story-assets/',document.currentScript.src);
 const W=192,H=220,SOLE=209;
 const pierrotCast={file:'../../v1.6.54/sprite-art/recast-pierrot.webp'};
 const pierrotFacing=['S','SE','E','NE','N','NW','W','SW'];
 const rainBunBodyPack={file:'../rain-bun/dialogue-body.webp'},rainBunWeaponPack={file:'../rain-bun/dialogue-weapon.webp'};
 const rainBareBodyPack={file:'../rain-bun/dialogue-body-no-ornament-1231.png'},rainBareProtectPack={file:'rain-hellor-no-ornament-1231.png'};
 const rainDowncastPack={file:'rain-proposal-downcast-0101.webp'};
 let trackingFrame=false;const frameImages=new Set();
 function beginFrame(){frameImages.clear();trackingFrame=true;}
 function endFrame(){trackingFrame=false;return [...frameImages];}
 const studyKey=new URLSearchParams(location.search).get('dialogueArt');
 const showStudy=studyKey==='reference1220'||studyKey==='reference1220b';
 const study={file:studyKey==='reference1220b'?'dialogue-cast-refined-1220b.webp':'dialogue-cast-reference-study.webp',cols:4,rows:2};
 const studySlots=Object.freeze({'メイジ':0,'ロザ':1,'那由多':2,'レイン':3,'ヘルオル':4,'アンジェ':5,'パッツェ':6,'ジェシカ':7});
 const neutralFaces={file:'trial-neutral-faces-1220.webp'};
 const faceRegions=Object.freeze({
 'メイジ':[0,[[67,68],[75,69],[80,76],[92,65],[99,64],[102,69],[102,83],[98,87],[88,92],[76,91],[69,88],[67,82]]],
 'ロザ':[1,[[74,73],[82,74],[87,79],[95,67],[101,68],[105,75],[104,85],[100,92],[91,95],[81,94],[75,90],[74,84]]],
 'レイン':[2,[[81,70],[87,69],[92,76],[99,63],[105,66],[110,72],[107,86],[101,90],[94,92],[87,89],[82,86],[80,80]]],
 'ヘルオル':[3,[[80,52],[91,50],[102,49],[108,53],[108,61],[106,68],[104,72],[97,77],[90,77],[82,73],[79,67],[77,61]]]
 });
 const primary={file:'dialogue-cast-1655.webp',cols:3,rows:2};
 const proportionBodies={file:'dialogue-mage-roza-proportions-0101.webp',cols:3,rows:2};
 const patzeCanon={file:'patze-memory-farewell.png',cols:4,rows:1};
 const nanashiDownPack={file:'nanashi-memory-farewell.png',cols:4,rows:1};
 const captiveRozaPack={file:'roza-captive-chair-1229.webp'};
 const lecturerPack={file:'art-lecturers-1229b.webp'},lecturerSlots={'音楽講師':0,'俳諧講師':1,'身体表現の講師':2,'画家':3};
 function warmLecturers(){return [imageFor(lecturerPack)];}
 function drawLecturer(ctx,name,cx,feet,width,height){
  const i=lecturerSlots[name],im=imageFor(lecturerPack);if(i===undefined||im.naturalWidth!==1408||im.naturalHeight!==704)return false;
  const k=Math.min(width/300,height/328);ctx.save();ctx.imageSmoothingEnabled=true;if(name==='音楽講師'){ctx.translate(cx*2,0);ctx.scale(-1,1);}ctx.drawImage(im,i*352,0,352,352,cx-176*k,feet-341*k,352*k,352*k);ctx.restore();return true;
 }
 const patzeFarewellBattle={file:'patze-farewell-battle-1229.webp'},patzeDownParty={file:'patze-exhausted-party-1229.webp'};
 const patzeOutrage={file:'patze-mage-outrage-1230.png',cols:4,rows:2},patzeNina={file:'patze-nina-collection-1230.png',cols:4,rows:3},patzeManipulator={file:'patze-giant-manipulator-1230.png',cols:4,rows:1,whiteKey:true},patzeCoreMachine={file:'patze-giant-stomp-core-1230.png',cols:4,rows:1},patzeWalk={file:'patze-walk-1230.png',cols:4,rows:1};
 const patzeEnemyPacks={giant:{file:'../../v1.6.54/sprite-art/recast-giant-arcane-machine.webp'},nameless:{file:'../../v1.6.54/sprite-art/nameless-redrawn-stand.webp'}};
 function warmPatzeFinale(){return [imageFor(patzeFarewellBattle),imageFor(patzeDownParty),imageFor(patzeOutrage),imageFor(patzeNina),imageFor(patzeManipulator),imageFor(patzeCoreMachine),imageFor(patzeWalk),...Object.values(patzeEnemyPacks).map(imageFor)];}
 // Center-based atlas playback with alpha-calibrated bounds. Each pose keeps the same relative scale.
 function drawPatzeMotion(ctx,pack,index,cx,cy,size,flip=false,alpha=1){
  const im=imageFor(pack),iw=im.naturalWidth,ih=im.naturalHeight;
  if(iw<pack.cols*100||ih<pack.rows*100)return false;
  if(!pack.motionBounds){
   const canvas=document.createElement('canvas');canvas.width=iw;canvas.height=ih;
   const p=canvas.getContext('2d',{willReadFrequently:true});p.drawImage(im,0,0);
   const pixels=p.getImageData(0,0,iw,ih),rgba=pixels.data;
   if(pack.whiteKey){
    // Technical alpha key for this source atlas; do not erase the orange core or armor highlights.
    for(let n=0;n<rgba.length;n+=4){
     const min=Math.min(rgba[n],rgba[n+1],rgba[n+2]),max=Math.max(rgba[n],rgba[n+1],rgba[n+2]);
     if(min>205&&max-min<22)rgba[n+3]=Math.round(rgba[n+3]*Math.max(0,Math.min(1,(234-min)/29)));
    }
    p.putImageData(pixels,0,0);pack.keyedCanvas=canvas;
   }
   pack.motionBounds=Array.from({length:pack.cols*pack.rows},(_,n)=>{
    const x0=Math.round(n%pack.cols*iw/pack.cols),x1=Math.round((n%pack.cols+1)*iw/pack.cols);
    const y0=Math.round(Math.floor(n/pack.cols)*ih/pack.rows),y1=Math.round((Math.floor(n/pack.cols)+1)*ih/pack.rows);
    let l=x1,r=x0,t=y1,b=y0;
    for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(rgba[(y*iw+x)*4+3]>60){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
    return l>r||t>b?{x:x0,y:y0,w:x1-x0,h:y1-y0}:{x:l,y:t,w:r-l+1,h:b-t+1};
   });
  }
  const q=pack.motionBounds[index];if(!q)return false;
  const poses=pack===patzeNina?pack.motionBounds.slice(8):pack.motionBounds;
  const k=size/Math.max(...poses.map(p=>Math.max(p.w,p.h)));
  ctx.save();ctx.translate(cx,cy);ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=true;if(flip)ctx.scale(-1,1);
  ctx.drawImage(pack.keyedCanvas||im,q.x,q.y,q.w,q.h,-q.w*k/2,-q.h*k/2,q.w*k,q.h*k);ctx.restore();return true;
 }
 function drawPatzeOutrage(ctx,index,cx,cy,size,flip=false,alpha=1){return drawPatzeMotion(ctx,index<8?patzeOutrage:patzeNina,index,cx,cy,size,flip,alpha);}
 function drawPatzeManipulator(ctx,index,cx,cy,size){return drawPatzeMotion(ctx,patzeManipulator,index,cx,cy,size);}
 function drawPatzeCoreMachine(ctx,index,cx,cy,size){return drawPatzeMotion(ctx,patzeCoreMachine,index,cx,cy,size);}
 function drawPatzeWalk(ctx,index,cx,cy,size){return drawPatzeMotion(ctx,patzeWalk,index,cx,cy,size);}
 function drawPatzeFarewell(ctx,cx,feet,height,frame){
  const im=imageFor(patzeFarewellBattle);if(im.naturalWidth!==1024||im.naturalHeight!==256)return false;
  const k=height/190;ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,Math.max(0,Math.min(3,frame))*256,0,256,256,cx-128*k,feet-236*k,256*k,256*k);ctx.restore();return true;
 }
 function drawPatzeDown(ctx,name,cx,feet,width,flip=false){
  const names=['メイジ','レイン','ロザ','那由多'],i=names.indexOf(name),im=imageFor(patzeDownParty);
  if(i<0||im.naturalWidth!==640||im.naturalHeight!==400)return false;
  const k=width/320;ctx.save();ctx.imageSmoothingEnabled=true;if(flip){ctx.translate(cx*2,0);ctx.scale(-1,1);}
  ctx.drawImage(im,i%2*320,Math.floor(i/2)*200,320,200,cx-160*k,feet-194*k,320*k,200*k);ctx.restore();return true;
 }
 function drawPatzeEnemy(ctx,kind,cx,feet,height,down=false){
  const pack=patzeEnemyPacks[kind];if(!pack)return false;
  const im=imageFor(pack);if(im.naturalWidth!==512||im.naturalHeight!==288)return false;
  const k=height/110;ctx.save();ctx.imageSmoothingEnabled=true;ctx.translate(cx,feet);
  if(down){ctx.filter='brightness(.55) saturate(.5)';ctx.translate(0,-13);ctx.rotate(-1.35);ctx.translate(0,40*k);}else ctx.filter='brightness(.8) saturate(.8)';
  ctx.drawImage(im,0,0,128,144,-64*k,-120*k,128*k,144*k);ctx.restore();return true;
 }
 const childhoodSheets={'レイン':{file:'../courtyard-sprites/rain.webp'},'ジオ':{file:'../courtyard-sprites/geo.webp'}};
 function warmChildhoodPlant(){return Object.values(childhoodSheets).map(imageFor);}
 function drawChildhoodPlant(ctx,name,cx,feet){
  const pack=childhoodSheets[name];if(!pack)return false;
  const im=imageFor(pack);if(im.naturalWidth!==336||im.naturalHeight!==432)return false;
  const k=name==='レイン'?.83:1.26,side=1;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(name==='ジオ'){ctx.translate(cx*2,0);ctx.scale(-1,1);}
  ctx.drawImage(im,0,side*144,112,144,cx-56*k,feet-142*k,112*k,144*k);
  ctx.restore();return true;
 }
 function warmCaptiveRoza(){return [imageFor(captiveRozaPack)];}
 function drawCaptiveRoza(ctx,cx,feet,width,height){
  const im=imageFor(captiveRozaPack);if(im.naturalWidth!==280||im.naturalHeight!==499)return false;
  const k=Math.min(width*.94/280,height*.95/499);
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,cx-140*k,feet-499*k,280*k,499*k);ctx.restore();return true;
 }
 function warmNanashiDown(){return [imageFor(nanashiDownPack)];}
 function drawNanashiDown(ctx,cx,feet,width,height){
  const im=imageFor(nanashiDownPack);if(im.naturalWidth!==W*4||im.naturalHeight!==H)return false;
  const k=Math.min(width/186,height/190),x=Math.min(400-96*k,Math.max(96*k,cx));
  ctx.save();ctx.fillStyle='#05081066';ctx.beginPath();ctx.ellipse(x,feet-1,81*k,5*k,0,0,Math.PI*2);ctx.fill();
  ctx.imageSmoothingEnabled=true;ctx.drawImage(im,2*W,0,W,H,x-96*k,feet-SOLE*k,W*k,H*k);ctx.restore();return true;
 }
 const nayutaUnadorned={file:'dialogue-nayuta-no-kanzashi.webp',cols:1,rows:1};
 const support={file:'dialogue-cast-support-1655.webp',cols:2,rows:2};
 const angeApproved={file:'dialogue-cast-reference-study.webp',cols:4,rows:2};
 const others={file:'dialogue-cast-others-1655.webp',cols:4,rows:2};
 const adjustment={file:'dialogue-cast-adjustments-1655.webp',cols:3,rows:1};
 const hellorGlasses={file:'hellor-glasses-taunt-1227.webp',cols:4,rows:1};
 const rainProtect={file:'rain-hellor-confrontation-1227.webp',cols:2,rows:1};
 const epilogue={file:'dialogue-cast-epilogue-1227.png',cols:3,rows:1};
 const childHilda={file:'dialogue-hilda-child-1227.png',cols:1,rows:1};
 const childHildaNames=new Set(['ヒルダ（幼少期）','幼いヒルダ']);
 const epilogueSlots=Object.freeze({'ローブの人影':0,'テイマー':0,'ニナ':1,'ヒルダ':2});
 function drawEpilogue(ctx,name,cx,feet,width,height,time,reduced){
  const child=childHildaNames.has(name);
  if(!child&&!Object.hasOwn(epilogueSlots,name))return false;
  const pack=child?childHilda:epilogue,im=imageFor(pack),iw=im.naturalWidth,ih=im.naturalHeight,index=child?0:epilogueSlots[name],cols=pack.cols;
  if(child){width*=.72;height*=.72;}
  if(iw<300||ih<100)return false;
  if(!pack.bounds){
   const c=document.createElement('canvas');c.width=iw;c.height=ih;
   const p=c.getContext('2d',{willReadFrequently:true});p.drawImage(im,0,0);
   const rgba=p.getImageData(0,0,iw,ih).data;
   pack.bounds=Array.from({length:cols},(_,j)=>{
    const start=Math.round(j*iw/cols),end=Math.round((j+1)*iw/cols);let l=end,r=-1,t=ih,b=-1;
    for(let y=0;y<ih;y++)for(let x=start;x<end;x++)if(rgba[(y*iw+x)*4+3]>32){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
    return r<l||b<t?null:[Math.max(start,l-2),Math.max(0,t-2),Math.min(end-1,r+2)-Math.max(start,l-2)+1,Math.min(ih-1,b+2)-Math.max(0,t-2)+1];
   });
  }
  const bounds=pack.bounds[index];if(!bounds)return false;
  const [x,y,w,h]=bounds,k=Math.min(width*.94/w,height*.96/h),ky=k*(reduced?1:1+Math.sin(time/920+index*1.1)*.009);
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,x,y,w,h,cx-w*k/2,feet-h*ky,w*k,h*ky);
  ctx.restore();return true;
 }
 const frames={
  'メイジ':[proportionBodies,0],'レイン':[primary,1],'ロザ':[proportionBodies,1],
  '那由多':[primary,3],'ジェシカ':[primary,4],
  'パッツェ':[patzeCanon,2],'アンジェ':[angeApproved,5],
  '追手':[others,0],'監視兵':[others,0],'追撃隊':[others,0],'先遣隊':[others,0],
  'サイボーグ':[others,1],'ネームレス':[others,2],'ナナシ':[others,3],
  'アルゲノン':[others,4],'ヘルオル':[others,5],'タチバナ':[others,6],'空絶のカクリ':[others,7],
 };
 const actions={'roza-retort':[proportionBodies,4],'mage-awakening':[proportionBodies,3],'rain-drawgun':[support,3]};
 function imageFor(pack){
  if(!pack.image){pack.image=new Image();pack.image.decoding='async';pack.image.src=new URL(pack.file,base).href;}
  if(trackingFrame)frameImages.add(pack.image);return pack.image;
 }
 function hasCanonical(name){return name==='ピエロ'||Object.hasOwn(lecturerSlots,name)||childHildaNames.has(name)||Object.hasOwn(epilogueSlots,name)||Object.hasOwn(frames,name);}
 function prepare(name){if(name==='ピエロ')return [imageFor(pierrotCast)];if(Object.hasOwn(lecturerSlots,name))return [imageFor(lecturerPack)];if(name==='レイン'&&!showStudy)return [imageFor(rainBunBodyPack),imageFor(rainBareBodyPack),imageFor(rainBareProtectPack),imageFor(rainBunWeaponPack),imageFor(rainProtect)];if(childHildaNames.has(name))return [imageFor(childHilda)];if(Object.hasOwn(epilogueSlots,name))return [imageFor(epilogue)];const frame=frames[name];return frame?[imageFor(frame[0]),...(name==='メイジ'?[imageFor(greetingSheets[name])]:[]),...(name==='那由多'?[imageFor(nayutaUnadorned)]:[]),...(Object.hasOwn(faceRegions,name)&&frame[0]!==proportionBodies?[imageFor(neutralFaces)]:[])]:[];}
 // The greeting reuses approved directional sheets, not generic miniature art.
 const greetingSheets={ 'メイジ':{file:'../../v1.6.54/sprite-art/mage-field-idle-walk.webp',row:0},'ジェシカ':{file:'../../v1.6.54/sprite-art/active-chibi-jessica.webp',row:0} };
 function drawGreetingDirection(ctx,name,cx,feet,width,height,facing){
  const sheet=greetingSheets[name];if(!sheet)return false;
  const im=imageFor(sheet);if(im.naturalWidth!==1024||im.naturalHeight<128)return false;
  const k=Math.min(width/82,height*.89/105),col=facing==='W'?6:2;
  ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,col*128,sheet.row*128,128,128,cx-64*k,feet-112*k,128*k,128*k);ctx.restore();return true;
 }
 // Keep the existing armored sprite: lift its forearms at the elbow, not a simplified replacement.
 function drawStreetSurrender(ctx,cx,feet,width,height,age,reduced){
  const im=imageFor(others);if(im.naturalWidth!==W*others.cols||im.naturalHeight!==H*others.rows)return false;
  const k=Math.min(width/146,height/190),p=reduced?1:Math.min(1,Math.max(0,age/220)),lift=p*p*(3-2*p);
  const arms=[
   {pivot:[62,115],angle:2.32,polygon:[[55,112],[68,114],[67,125],[65,139],[60,148],[52,146],[51,136],[53,124]]},
   {pivot:[128,115],angle:-2.32,polygon:[[116,112],[132,110],[137,121],[138,137],[133,146],[123,150],[116,144],[115,130]]}
  ];
  const path=pts=>{pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();};
  ctx.save();ctx.translate(cx-W*k/2,feet-SOLE*k);ctx.scale(k,k);ctx.imageSmoothingEnabled=false;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);arms.forEach(a=>path(a.polygon));ctx.clip('evenodd');ctx.drawImage(im,0,0,W,H,0,0,W,H);ctx.restore();
  for(const a of arms){ctx.save();ctx.translate(...a.pivot);ctx.rotate(a.angle*lift);ctx.translate(-a.pivot[0],-a.pivot[1]);ctx.beginPath();path(a.polygon);ctx.clip();ctx.drawImage(im,0,0,W,H,0,0,W,H);ctx.restore();}
  ctx.restore();return true;
 }
 // Articulated stills made from the approved Rain sprite. Cache five distinct
 // shrug poses once per page; no network requests or replacement character art.
 let rainShrugSheets=new WeakMap();
 // The author removed Rain's hair ornament. The supplied pin-free source
 // is registered to the original two-cell atlas; retain exact clothing,
 // weapon pivots and the other actor. No direction-dependent pixel masks.
 const rainBareHeadAtlases=new WeakMap();
 function rainBareHeadSource(original,pack,heads){
  const clean=imageFor(pack);
  if(!clean.complete||!clean.naturalWidth||!clean.naturalHeight)return original;
  const cached=rainBareHeadAtlases.get(original);if(cached)return cached;
  const atlas=document.createElement('canvas');atlas.width=W*2;atlas.height=H;
  const c=atlas.getContext('2d');c.imageSmoothingEnabled=true;c.drawImage(original,0,0,W*2,H);
  // Render generated head art only; below the neck uses the approved original.
  // All coordinates remain fixed within the original atlas, including when mirrored.
  for(const [x,y,w,h] of heads){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.clearRect(x,y,w,h);
   c.drawImage(clean,0,0,clean.naturalWidth,clean.naturalHeight,0,0,W*2,H);c.restore();
  }
  rainBareHeadAtlases.set(original,atlas);return atlas;
 }
 function rainOrnamentBody(ctx,im){return rainBareHeadSource(im,rainBareBodyPack,[[38,0,110,101],[W+20,0,110,101]]);}
 function rainOrnamentProtect(ctx,im){return rainBareHeadSource(im,rainBareProtectPack,[[34,0,115,101]]);}
 const trace=(c,pts)=>{pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();};
 function buildRainShrugSheet(im){
  const atlas=document.createElement('canvas');atlas.width=W*5;atlas.height=H;
  const c=atlas.getContext('2d');c.imageSmoothingEnabled=false;
  const poses=[{lift:0,eye:0,nod:0},{lift:.35,eye:.55,nod:1},{lift:1,eye:1,nod:3},{lift:.55,eye:1,nod:2},{lift:.12,eye:1,nod:1}];
  const arms=[
   {pivot:[73,113],angle:1.08,pts:[[73,110],[81,114],[78,125],[75,140],[70,149],[64,147],[62,140],[66,126],[69,115]]},
   {pivot:[111,114],angle:-1.08,pts:[[105,110],[116,110],[123,124],[128,139],[127,146],[121,150],[114,149],[111,140],[111,131],[107,121]]}
  ];
  const head=[[40,20],[135,20],[135,78],[108,96],[91,101],[71,98],[59,91],[42,80]];
  const shape=(col,pts)=>{c.fillStyle=col;c.beginPath();trace(c,pts);c.fill();};
  for(const [i,pose] of poses.entries()){
   const {lift,eye,nod}=pose;
   c.save();c.translate(i*W,0);
   c.save();c.beginPath();c.rect(0,0,W,H);trace(c,head);arms.forEach(a=>trace(c,a.pts));c.clip('evenodd');
   c.drawImage(im,0,0,W,H,0,0,W,H);c.restore();
   for(const a of arms){
    c.save();c.translate(a.pivot[0],a.pivot[1]-lift*1.7);c.rotate(a.angle*lift);c.translate(-a.pivot[0],-a.pivot[1]);
    c.beginPath();trace(c,a.pts);c.clip();c.drawImage(im,0,0,W,H,0,0,W,H);c.restore();
   }
   c.save();c.translate(91,95+nod);c.rotate(-lift*.045);c.translate(-91,-95);
   c.beginPath();trace(c,head);c.clip();c.drawImage(im,0,0,W,H,0,0,W,H);
   if(eye>0){
    // Replace just the exposed eye pixels with the surrounding skin and lid arc.
    c.globalAlpha=eye;
    shape('#efbfa7',[[82,77],[89,78],[91,82],[90,85],[83,85],[81,82]]);
    shape('#efbfa7',[[95,77],[103,77],[103,83],[100,85],[95,84]]);
    c.strokeStyle='#594047';c.lineWidth=1.7;c.lineCap='round';
    c.beginPath();c.moveTo(82.8,79.7);c.quadraticCurveTo(86,82.9,90,80.4);c.moveTo(95.2,80.1);c.quadraticCurveTo(99,83,102.6,79.4);c.stroke();
    c.globalAlpha=1;
   }
   c.restore();c.restore();
  }
  return atlas;
 }
 function drawRainShrug(ctx,cx,feet,width,height,age,reduced){
  const im=imageFor(rainBunBodyPack);if(im.naturalWidth!==384||im.naturalHeight!==220)return false;
  const body=rainOrnamentBody(ctx,im);let rainShrugSheet=rainShrugSheets.get(body);if(!rainShrugSheet){rainShrugSheet=buildRainShrugSheet(body);rainShrugSheets.set(body,rainShrugSheet);}
  const frame=reduced?2:age<95?0:age<245?1:age<770?2:age<980?3:4,k=Math.min(width/146,height/190);
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(rainShrugSheet,frame*W,0,W,H,cx-W*k/2,feet-SOLE*k,W*k,H*k);ctx.restore();return true;
 }
 // Author's eight-frame spiral-foxfire entrance, using the no-hairpin design.
 const nayutaEntranceAtlas={file:'dialogue-nayuta-entrance-1228.webp',cols:4,rows:2};
 function nayutaEntranceFrame(beat,age,reduced){
  if(beat==='puzzled')return 7;
  if(beat==='fall')return reduced?0:Math.max(0,3-Math.floor(age/95));
  if(reduced)return 4;
  if(beat==='rise'&&age<600)return Math.min(3,Math.floor(age/150));
  const phase=beat==='rise'?age-600:age;return [4,5,6,5][Math.floor(Math.max(0,phase)/160)%4];
 }
 function drawNayutaEntrance(ctx,cx,feet,width,height,{beat='rise',age=0,reduced=false}={}){
  const im=imageFor(nayutaEntranceAtlas);
  if(im.naturalWidth!==1024||im.naturalHeight!==512)return false;
  const i=nayutaEntranceFrame(beat,age,reduced),k=Math.min(width/145,height/205),w=256*k;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,(i%4)*256,Math.floor(i/4)*256,256,256,cx-w/2,feet-232*k,w,w);ctx.restore();return true;
 }
 function draw(ctx,name,cx,feet,width,height,{time=0,chapter=0,action='',age=0,reduced=false,neutralPreview=true,nayutaKanzashi=true,facing='',angeSerious=false}={}){
  if(name==='ピエロ'){
   // Use the approved eight-direction jester art, never the procedural dialogue dummy.
   const im=imageFor(pierrotCast);if(im.naturalWidth!==512||im.naturalHeight!==288)return false;
   const dir=pierrotFacing.includes(facing)?facing:'SW',frame=pierrotFacing.indexOf(dir);
   const k=Math.min(width/84,height*.94/102);
   ctx.save();try{ctx.imageSmoothingEnabled=true;ctx.drawImage(im,frame%4*128,Math.floor(frame/4)*144,128,144,cx-64*k,feet-118*k,128*k,144*k);}finally{ctx.restore();}
   return true;
  }
  if(Object.hasOwn(lecturerSlots,name))return drawLecturer(ctx,name,cx,feet,width,height);
  if(name==='レイン'&&action==='rain-proposal-downcast'){
   const im=imageFor(rainDowncastPack);if(!im.complete||im.naturalWidth!==512||im.naturalHeight!==768)return false;
   // Match the neutral standing art's feet, height and unarmed silhouette.
   const k=Math.min(width/146,height/190),dh=180*k,dw=dh*253/658;
   ctx.save();try{ctx.imageSmoothingEnabled=true;ctx.drawImage(im,126,42,253,658,cx-dw/2,feet-dh,dw,dh);}finally{ctx.restore();}
   return true;
  }
  if(name==='レイン'&&(action==='rain-turn-right'||action==='rain-look-right')){
   // Keep the exact dialogue body, size and clothes when turning toward the pursuer.
   const im=imageFor(rainBunBodyPack);
   if(!im.complete||im.naturalWidth!==W*2||im.naturalHeight!==H)return false;
   const right=action==='rain-look-right'||reduced||age>=90,k=Math.min(width/146,height/190);
   ctx.save();try{
    ctx.imageSmoothingEnabled=false;
    if(right){ctx.translate(cx*2,0);ctx.scale(-1,1);}
    ctx.drawImage(rainOrnamentBody(ctx,im),0,0,W,H,cx-W*k/2,feet-SOLE*k,W*k,H*k);
   }finally{ctx.restore();}
   return true;
  }
  if(name==='レイン'&&action==='rain-shrug')return drawRainShrug(ctx,cx,feet,width,height,age,reduced);
  if(name==='追手'&&action==='pursuer-surrender')return drawStreetSurrender(ctx,cx,feet,width,height,age,reduced);
  if((name==='ロザ'||name==='メイジ')&&facing){
   // Preserve the new dialogue proportions when a conversation specifies direction.
   ctx.save();if(action==='roza-retort'?facing==='W':facing==='E'){ctx.translate(cx*2,0);ctx.scale(-1,1);}
   try{return draw(ctx,name,cx,feet,width,height,{time,chapter,action,age,reduced,neutralPreview,nayutaKanzashi});}finally{ctx.restore();}
  }
  if(!action&&facing==='E'&&['レイン','サイボーグ','ネームレス','ナナシ','アルゲノン','ヘルオル','追手','監視兵','追撃隊','先遣隊'].includes(name)){
   ctx.save();ctx.translate(cx*2,0);ctx.scale(-1,1);
   try{return draw(ctx,name,cx,feet,width,height,{time,chapter,action,age,reduced,neutralPreview,nayutaKanzashi,angeSerious});}finally{ctx.restore();}
  }
  if(name==='ジェシカ'&&facing){
    // The conversation uses the full-detail approved body even on directional greetings.
    // Mirror the existing illustration instead of briefly switching to the tiny field avatar.
    ctx.save();if(facing==='E'){ctx.translate(cx*2,0);ctx.scale(-1,1);}
    try{return draw(ctx,name,cx,feet,width,height,{time,chapter,action,age,reduced,neutralPreview,nayutaKanzashi,angeSerious});}finally{ctx.restore();}
   }
   if(facing&&greetingSheets[name])return drawGreetingDirection(ctx,name,cx,feet,width,height,facing);
  if(drawEpilogue(ctx,name,cx,feet,width,height,time,reduced))return true;
  if(name==='パッツェ'){
   const im=imageFor(patzeCanon);
   if(im.naturalWidth!==768||im.naturalHeight!==220)return false;
   const k=Math.min(width/146,height/190);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,384,0,192,220,cx-96*k,feet-209*k,192*k,220*k);ctx.restore();return true;
  }
  if((name==='レイン'&&action==='rain-protect-right')||(name==='ヘルオル'&&action==='hellor-face-left')){
   const im=imageFor(rainProtect);
   if(im.naturalWidth===W*2&&im.naturalHeight===H){
    const k=Math.min(width/146,height/190),index=name==='レイン'?0:1;
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(name==='レイン'?rainOrnamentProtect(ctx,im):im,index*W,0,W,H,cx-W*k/2,feet-SOLE*k,W*k,H*k);
    ctx.restore();return true;
   }
   return false;
  }
  if(name==='レイン'&&!showStudy){
   const armed=['rain-drawgun','rain-aim-right','rain-aim-left','rain-raise-gun','rain-lower-gun'].includes(action),rainBunBody=imageFor(rainBunBodyPack),rainBunWeapon=armed?imageFor(rainBunWeaponPack):null;
   if(rainBunBody.naturalWidth!==384||(armed&&rainBunWeapon?.naturalWidth!==384))return false;
   const k=Math.min(width/146,height/190),sx=armed?192:0;
   ctx.save();ctx.imageSmoothingEnabled=false;
   if(action==='rain-aim-left'){ctx.translate(cx,0);ctx.scale(-1,1);ctx.translate(-cx,0);}
   const dy=feet-209*k,rainBodySource=rainOrnamentBody(ctx,rainBunBody);
   if(chapter===4&&['rain-aim-right','rain-raise-gun','rain-lower-gun'].includes(action)||chapter===5&&action==='rain-aim-left'){
    // Borrow the actual right-looking head from the approved confrontation sprite.
    const head=imageFor(rainProtect);
    if(head.naturalWidth!==W*2||head.naturalHeight!==H){ctx.restore();return false;}
    ctx.save();ctx.translate(cx-96*k,dy);ctx.scale(k,k);
    const q=reduced?1:Math.min(1,Math.max(0,age/440)),ease=q*q*(3-2*q);
    const angle=action==='rain-raise-gun'?(1-ease)*1.34:action==='rain-lower-gun'?ease*1.34:0;
    const arm=[[94,96],[111,94],[125,94],[131,80],[166,80],[166,112],[138,117],[94,117]];
    const headMask=[[39,24],[116,24],[116,76],[106,93],[89,100],[72,99],[58,90],[43,80]];
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);trace(ctx,headMask);if(angle>0.001)trace(ctx,arm);ctx.clip('evenodd');
    ctx.drawImage(rainBodySource,sx,0,W,H,0,0,W,H);ctx.restore();
    ctx.drawImage(rainOrnamentProtect(ctx,head),57,26,82,73,39,26,82,73);
    if(angle>0.001){
     ctx.save();ctx.translate(94,103);ctx.rotate(angle);ctx.translate(-94,-103);ctx.beginPath();trace(ctx,arm);ctx.clip();
     ctx.drawImage(rainBodySource,sx,0,W,H,0,0,W,H);ctx.drawImage(rainBunWeapon,sx,0,W,H,0,0,W,H);ctx.restore();
    }else if(armed)ctx.drawImage(rainBunWeapon,sx,0,W,H,0,0,W,H);
    ctx.restore();
   }else{
    ctx.drawImage(rainBodySource,sx,0,192,220,cx-96*k,dy,192*k,220*k);
    if(armed)ctx.drawImage(rainBunWeapon,sx,0,192,220,cx-96*k,dy,192*k,220*k);
   }
   ctx.restore();return true;
  }
  const lookRight=name==='レイン'&&action==='rain-aim-right';
  const lookLeft=name==='レイン'&&action==='rain-aim-left';
  const pose=lookRight||lookLeft?'rain-drawgun':(action||(name==='メイジ'&&chapter===1?'mage-awakening':''));
  const revised=name==='レイン'?(pose==='rain-drawgun'?1:0):-1;
  const useStudy=showStudy&&neutralPreview&&!pose&&Object.hasOwn(studySlots,name);
  const glassPose=name==='ヘルオル'&&pose==='hellor-glasses';
  const glassFrame=glassPose?(reduced?2:age<135?0:age<285?1:age<590?2:age<810?3:-1):-1;
  const frame=glassFrame>=0?[hellorGlasses,glassFrame]:name==='那由多'&&!nayutaKanzashi?[nayutaUnadorned,0]:useStudy?[study,studySlots[name]]:revised>=0?[adjustment,revised]:(actions[pose]||frames[name]);
  if(!frame)return false;
  const [pack,index]=frame,im=imageFor(pack);
  if(im.naturalWidth!==W*pack.cols||im.naturalHeight!==H*pack.rows)return false;
  const region=pack!==proportionBodies&&!showStudy&&studyKey!=='original1655'&&(!pose&&neutralPreview||pose==='rain-drawgun')?faceRegions[name]:null;
  const patch=region?imageFor(neutralFaces):null;
  const seriousFace=name==='アンジェ'&&angeSerious?imageFor(support):null;
  if(seriousFace&&(seriousFace.naturalWidth!==W*support.cols||seriousFace.naturalHeight!==H*support.rows))return false;
  if(region&&(patch?.naturalWidth!==224||patch.naturalHeight!==58))return false;
  const k=Math.min(width/146,height/190);
  let sx=k,sy=k,shift=0;
  if(!reduced){
   if(pose==='roza-retort'){
    const p=Math.max(0,Math.min(1,age/290));
    let beat=Math.sin(Math.PI*p);
    sx*=1-beat*.035;sy*=1+beat*.08;shift=beat*2.8;
   }else if(pose==='rain-drawgun'){
    const p=Math.max(0,Math.min(1,age/230));shift=1.8*Math.sin(Math.PI*p);
   }else{
    // Tiny breathing motion anchored to the same feet on every line.
    const phase=(time/920+index*1.1);
    sy*=1+Math.sin(phase)*.009;
   }
  }
  ctx.save();
  try{
   ctx.imageSmoothingEnabled=false;
   const sourceX=(index%pack.cols)*W,sourceY=Math.floor(index/pack.cols)*H;
   const paintFace=()=>{
    if(patch?.naturalWidth!==224||patch.naturalHeight!==58)return;
    ctx.beginPath();region[1].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();
    ctx.drawImage(patch,region[0]*56,0,56,58,63,42,56,58);
   };
   // Keep the current short-hair sprite. Reuse only the existing neutral eyes and mouth
   // as local facial layers; the original smiling sprite is unchanged on every other line.
   const paintAngeSerious=()=>{
    if(!seriousFace)return;
    const part=(src,dst,outline)=>{ctx.save();ctx.beginPath();outline.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();ctx.drawImage(seriousFace,W+src[0],src[1],src[2],src[3],...dst);ctx.restore();};
    part([93,68,13,12],[87,74,16,13],[[88,75],[95,74],[100,74],[103,77],[103,84],[101,87],[89,86],[87,81]]);
    part([112,68,10,12],[111,74,11,13],[[112,75],[120,74],[122,78],[121,85],[118,87],[111,85],[110,79]]);
    part([103,79,12,7],[98,86,15,10],[[99,86],[112,86],[114,89],[111,95],[105,97],[99,95],[97,90]]);
   };
   if(lookLeft||(name==='アンジェ'&&facing==='W')){ctx.translate(cx*2,0);ctx.scale(-1,1);}
   if(lookRight){
    // Turn only the head: the original white coat, arm and prop stay in place.
    const head=[[55,24],[134,24],[134,75],[123,85],[107,91],[98,93],[84,92],[68,88],[55,80]];
    const outline=()=>{head.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();};
    ctx.translate(cx-W*.5*sx+shift,feet-SOLE*sy);ctx.scale(sx,sy);
    ctx.save();
    ctx.beginPath();ctx.rect(0,0,W,H);outline();ctx.clip('evenodd');
    ctx.drawImage(im,sourceX,sourceY,W,H,0,0,W,H);
    ctx.restore();
    ctx.save();
    ctx.translate(188,0);ctx.scale(-1,1);
    ctx.beginPath();outline();ctx.clip();
    ctx.drawImage(im,sourceX,sourceY,W,H,0,0,W,H);
    paintFace();
    ctx.restore();
   }else{
    const dx=cx-W*.5*sx+shift,dy=feet-SOLE*sy;
    ctx.drawImage(im,sourceX,sourceY,W,H,dx,dy,W*sx,H*sy);
    if(region||seriousFace){ctx.translate(dx,dy);ctx.scale(sx,sy);if(region)paintFace();if(seriousFace)paintAngeSerious();}
   }
  }finally{ctx.restore();}
  return true;
 }
 // Same conversation sprite laid on the ground, with lowered lids and wet eyes
 // drawn only for the aftermath of the story fight.
 function drawNayutaDown(ctx,cx,feet,width,height){
  const im=imageFor(nayutaUnadorned);
  if(im.naturalWidth!==W||im.naturalHeight!==H)return false;
  const k=Math.min(.56,width*1.28/186,height/190);
  const x=Math.min(342,Math.max(58,cx));
  ctx.save();
  ctx.fillStyle='#16101b72';ctx.beginPath();ctx.ellipse(x,feet-3,92*k,8*k,0,0,Math.PI*2);ctx.fill();
  ctx.translate(x,feet-60.55*k);ctx.scale(k,k);ctx.rotate(-1.32);ctx.translate(-96,-125);
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,0,0,W,H,0,0,W,H);
  // Slanted lids and a small tear on each cheek, in the sprite palette.
  const shape=(col,pts)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();};
  shape('#d38f78',[[66,79],[73,77],[77,79],[77,85],[70,85],[66,83]]);
  shape('#db9b7f',[[83,79],[86,77],[93,79],[92,84],[86,85],[83,84]]);
  shape('#55313c',[[66,83],[70,84],[77,81],[76,84],[71,86],[67,86]]);
  shape('#55313c',[[82,82],[86,84],[92,83],[92,85],[86,86],[83,84]]);
  shape('#bcdaf5',[[69,88],[71,89],[71,94],[69,95],[68,93]]);
  shape('#c7def6',[[89,88],[90,89],[90,92],[88,94],[87,92]]);
  shape('#a4635d',[[76,95],[79,93],[83,95],[82,96],[79,95],[77,96]]);
  ctx.restore();return true;
 }
 const guardSheets=new Map();
 function aftermathSheet(name){
  if(!guardSheets.has(name)){
   const im=new Image();im.decoding='async';
   im.src=new URL('../../v1.6.54/sprite-art/active-chibi-'+(name==='メイジ'?'mage':'roza')+'.webp',base).href;
   guardSheets.set(name,im);
  }
  return guardSheets.get(name);
 }
 function warmAftermath(){aftermathSheet('メイジ');aftermathSheet('ロザ');for(const pack of [rainProtect,rainBunBodyPack,rainBunWeaponPack,rainBareBodyPack,rainBareProtectPack])imageFor(pack);}
 function drawAftermathGuard(ctx,name,cx,feet,width,height,{beat=0,age=0,reduced=false}={}){
  if(name!=='メイジ'&&name!=='ロザ')return false;
  const mage=name==='メイジ',im=aftermathSheet(name),sheetReady=im.naturalWidth===1024&&im.naturalHeight===384;
  const p=beat===0?0:beat>1||reduced?1:Math.min(1,age/540);
  const left=!mage&&p>=.87;
  const k=Math.min(width/96,height*.78/104);
  ctx.save();
  try{
   if(left){ctx.translate(cx*2,0);ctx.scale(-1,1);}
   let drawn;
   if(sheetReady){
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(im,256,128,128,128,cx-64*k,feet-112*k,128*k,128*k);
    drawn=true;
   }else drawn=draw(ctx,name,cx,feet,width,height,{reduced:true});
   if(!drawn||mage)return drawn;
   // Keep the edge aligned with the sheath. Only insertion depth changes.
   const hipX=cx+10*k,hipY=feet-42*k;
   ctx.translate(hipX,hipY);ctx.scale(k,k);ctx.rotate(-.97);
   ctx.lineJoin='round';ctx.lineCap='round';
   const stroke=(color,size,x1,y1,x2,y2)=>{
    ctx.strokeStyle=color;ctx.lineWidth=size;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
   };
   stroke('#211a24',9,-40,0,0,0);
   stroke('#493746',5,-38,0,-1,0);
   stroke('#9e795e',2,-37,-2,-2,-2);
   stroke('#c4a17b',3,-1,-3,-1,3);
   const insert=Math.min(1,p/.76),exposed=41*(1-insert*insert*(3-2*insert));
   if(exposed>0.5){
    stroke('#272333',6,1,0,exposed,0);
    stroke('#aebacd',3,.8,0,exposed-.35,0);
    stroke('#e8e9e9',1,1,-1.1,exposed-.4,-1.1);
   }
   stroke('#291e28',6,exposed+2,0,exposed+13,0);
   stroke('#aa8059',2,exposed+4,-.6,exposed+12,-.6);
   stroke('#c6a076',3,exposed+1,-5,exposed+1,5);
   if(beat===1&&p<.87){
    // A small gloved hand follows the grip and releases once it seats.
    const grip=exposed+8;
    ctx.fillStyle='#201923';ctx.beginPath();ctx.ellipse(grip,0,5,4,0,0,Math.PI*2);ctx.fill();
    stroke('#86645c',1.6,grip-2,-2,grip+2,-2);
   }
   return true;
  }finally{ctx.restore();}
 }
 // An eight-cell animation sheet assembled once from the approved Roza art:
 // same head, boots, coat and metallic details; no generic miniatures or new downloads.
 let rozaPebbleSheet=null;
 function warmRozaPebble(){return [imageFor(primary),imageFor(nanashiDownPack)];}
 function buildRozaPebbleSheet(im){
  const atlas=document.createElement('canvas');atlas.width=W*8;atlas.height=H;
  const c=atlas.getContext('2d');c.imageSmoothingEnabled=false;
  const idle=[2*W,0],raised=[2*W,H];
  const arm=[[76,100],[80,109],[72,121],[66,130],[55,132],[52,122],[52,109],[60,103],[67,104]];
  const poses=[
   {lean:0,squash:1,bob:0},
   {lean:.10,squash:.97,bob:0,step:-1},
   {lean:.06,squash:.99,bob:-2,step:1},
   {lean:.12,squash:.96,bob:0,step:0},
   {lean:-.07,squash:.98,bob:0,arm:-1.0},
   {lean:.12,squash:1,bob:-1,arm:.7,extend:1.7},
   {lean:.17,squash:.97,bob:0,arm:1.35,extend:1.12},
   {lean:0,squash:1,bob:0}
  ];
  const legs=[[[72,151],[96,151],[96,180],[92,207],[53,207],[53,187],[62,166]],[[100,151],[121,151],[132,181],[133,208],[96,208],[95,181]]];
  for(let i=0;i<poses.length;i++){
   const p=poses[i],throwing=p.arm!==undefined,sy=throwing?raised[1]:idle[1];
   c.save();c.translate(i*W,0);c.beginPath();c.rect(0,0,W,H);c.clip();
   // Roza's canonical art looks left. Flip the entire composition, including limbs.
   c.translate(W,0);c.scale(-1,1);c.translate(96,SOLE+p.bob);c.rotate(-p.lean);c.scale(1,p.squash);c.translate(-96,-SOLE);
   c.save();c.beginPath();c.rect(0,0,W,H);
   if(throwing)trace(c,arm);else if(p.step)legs.forEach(poly=>trace(c,poly));
   c.clip('evenodd');c.drawImage(im,2*W,sy,W,H,0,0,W,H);c.restore();
   if(p.step&&!throwing){
    for(let leg=0;leg<2;leg++){
     c.save();c.translate(leg===0?80:108,153);c.rotate(p.step*(leg===0?.12:-.12));c.translate(-(leg===0?80:108),-153);
     c.beginPath();trace(c,legs[leg]);c.clip();c.drawImage(im,2*W,0,W,H,0,0,W,H);c.restore();
    }
   }
   if(throwing){
    // Preserve the normal closed-mouth face and animate the raised gloved arm from the actual retort artwork.
    c.drawImage(im,2*W,0,W,101,0,0,W,101);
    c.save();c.translate(77,111);c.rotate(p.arm);c.scale(p.extend||1,1);c.translate(-77,-111);
    c.beginPath();trace(c,arm);c.clip();c.drawImage(im,2*W,H,W,H,0,0,W,H);c.restore();
   }
   c.restore();
  }
  return atlas;
 }
 function drawRozaPebble(ctx,cx,feet,width,height,{beat,age=0,reduced=false}={}){
  const im=imageFor(primary);if(im.naturalWidth!==W*3||im.naturalHeight!==H*2)return false;
  if(!rozaPebbleSheet)rozaPebbleSheet=buildRozaPebbleSheet(im);
  let index=0;
  if(beat==='sneak')index=reduced||age>=1050?3:[1,2,3,2,1,2,3][Math.min(6,Math.floor(age/150))];
  if(beat==='throw')index=reduced?7:age<140?3:age<350?4:age<465?5:age<650?6:7;
  const k=Math.min(width/146,height/190);
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(rozaPebbleSheet,index*W,0,W,H,cx-W*k/2,feet-SOLE*k,W*k,H*k);ctx.restore();return true;
 }
 // Author-approved dialogue bodies, with each reaching arm articulated into a ten-frame handshake atlas.
 const joinPose=[0,.36,.73,1,1.05,.95,1.06,1,.52,0];
 const joinArms={
  rain:{pivot:[73,113],angle:1.40,pts:[[73,110],[81,114],[78,125],[75,140],[70,149],[64,147],[62,140],[66,126],[69,115]]},
  roza:{pivot:[78,99],angle:.64,pts:[[73,94],[82,98],[80,110],[76,120],[75,132],[70,136],[63,132],[63,124],[65,111],[68,102]]}
 };
 const joinSheets=new WeakMap();
 function joinSheet(im,offset,arm){
  const existing=joinSheets.get(im);if(existing?.[offset])return existing[offset];
  const sheet=document.createElement('canvas');sheet.width=W*joinPose.length;sheet.height=H;
  const g=sheet.getContext('2d');g.imageSmoothingEnabled=false;
  for(let i=0;i<joinPose.length;i++){
   const a=joinPose[i];g.save();g.translate(i*W,0);
   g.save();g.beginPath();g.rect(0,0,W,H);trace(g,arm.pts);g.clip('evenodd');g.drawImage(im,offset*W,0,W,H,0,0,W,H);g.restore();
   g.save();g.translate(...arm.pivot);g.rotate(arm.angle*a);g.translate(-arm.pivot[0],-arm.pivot[1]);
   g.beginPath();trace(g,arm.pts);g.clip();g.drawImage(im,offset*W,0,W,H,0,0,W,H);g.restore();
   // Only this handshake atlas receives the soft smile. Body, eyes, hairstyle and normal faces stay untouched.
   const mx=offset===0?(im instanceof HTMLCanvasElement?93:91):90,my=offset===0?(im instanceof HTMLCanvasElement?89:88):70;
   g.drawImage(im,offset*W+mx-4,my-4,9,3,mx-4,my-1,9,3);
   g.strokeStyle='rgba(145,84,66,.87)';g.lineWidth=1.2;g.lineCap='round';g.beginPath();
   g.moveTo(mx-3.5,my-.45);g.quadraticCurveTo(mx,my+2.6,mx+3.5,my-.45);g.stroke();
   g.restore();
  }
  const cache=existing||{};cache[offset]=sheet;joinSheets.set(im,cache);return sheet;
 }
 function drawRozaHandshake(ctx,{time=0,age=0,reduced=false}={}){
  const r=imageFor(rainBunBodyPack),z=imageFor(proportionBodies);if(r.naturalWidth!==W*2||r.naturalHeight!==H||z.naturalWidth!==W*3||z.naturalHeight!==H*2)return false;
  const rain=rainOrnamentBody(ctx,r),rs=joinSheet(rain,0,joinArms.rain),zs=joinSheet(z,1,joinArms.roza);
  const frame=reduced?3:Math.min(joinPose.length-1,Math.max(0,Math.floor(age/140))),reach=Math.min(1,joinPose[frame]),ry=174,zk=.72,rk=.67,rx=170+24*reach,zx=282-23*reach;
  const actor=(im,x,k,flip)=>{ctx.save();ctx.imageSmoothingEnabled=false;if(flip){ctx.translate(x*2,0);ctx.scale(-1,1);}ctx.drawImage(im,frame*W,0,W,H,x-W*k/2,ry-SOLE*k,W*k,H*k);ctx.restore();};
  draw(ctx,'メイジ',73,ry,110,143,{time,chapter:4,facing:'E',reduced});
  actor(zs,zx,zk,false);actor(rs,rx,rk,true);
  return true;
 }
 // Load only the few assets needed by the upcoming street exchange, while the prior lines play.
 function warmStreet(){for(const pack of [rainBunBodyPack,rainBunWeaponPack,rainProtect,rainBareBodyPack,rainBareProtectPack,adjustment,primary,others,greetingSheets['メイジ']])imageFor(pack);}
 window.GedouDedicatedDialogueCast=Object.freeze({draw,drawRozaHandshake,warmLecturers,drawPatzeFarewell,drawPatzeDown,drawPatzeEnemy,drawPatzeOutrage,drawPatzeManipulator,drawPatzeCoreMachine,drawPatzeWalk,warmPatzeFinale,drawChildhoodPlant,warmChildhoodPlant,drawCaptiveRoza,warmCaptiveRoza,drawNanashiDown,warmNanashiDown,drawRozaPebble,warmRozaPebble,drawNayutaEntrance,warmNayutaEntrance(){imageFor(nayutaEntranceAtlas);},drawNayutaDown,drawAftermathGuard,warmAftermath,warmStreet,hasCanonical,prepare,beginFrame,endFrame,warm(names=[]){for(const name of names)prepare(name);}});
})();
