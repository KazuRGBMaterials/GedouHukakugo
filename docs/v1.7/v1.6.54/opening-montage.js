/* Wordless opening. Eight expandable shots, using the game's 400 x 204 field frame. */
(function(global,base){
 'use strict';
 const W=400,H=204;
 const plan=[
   {id:'01',ms:4650},{id:'02',ms:4550},{id:'03',ms:4800},{id:'04',ms:4100},
   {id:'05',ms:3850},{id:'06',ms:4850},{id:'07',ms:4350},{id:'08',ms:6700},
 ];
 const assets=new Map();
 // Game-ready rendition of the author's older opening if one is provided.
 const score='b007.m4a';
 let track=null,active=null,geoMask=null,warmIndex=0;
 const reduced=global.matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=n=>Math.max(0,Math.min(1,n));
 const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
 function get(name){
  if(!assets.has(name)){
   const im=new Image();im.decoding='async';im.src=new URL('opening-assets/'+name+'.webp',base).href;assets.set(name,im);
  }
  return assets.get(name);
 }
 function warm(all=false){
  const next=all?plan.length:2;
  while(warmIndex<next)get(plan[warmIndex++].id);
  if(all)get('geo');
  if(score&&!track){
   track=new Audio(new URL('opening-assets/'+score,base).href);
   track.preload='auto';track.volume=.63;track.playsInline=true;
  }
 }
 function sound(enabled){
  if(!track)return;
  if(!active||!enabled||document.hidden){track.pause();return;}
  if(track.paused&&!track.ended)track.play().catch(()=>{});
 }
 function stop(){
  active=null;if(track){track.pause();try{track.currentTime=0;}catch{}}
 }
 function play(onEnd,enabled){
  stop();warm(true);
  active={at:performance.now(),onEnd,shot:-1,hiddenAt:null};
  sound(enabled);
 }
 function finish(){
  const done=active?.onEnd;stop();done?.();
 }
 function pano(ctx,key,p){
  const image=get(key);
  if(!image.complete||!image.naturalWidth)return false;
  const iw=image.naturalWidth,ih=image.naturalHeight;
  const w=Math.min(iw*.865,ih*W/H),h=w*H/W;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(image,(iw-w)*p,(ih-h)*.49,w,h,0,0,W,H);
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
 function paintGeo(ctx,p,ms){
  const img=get('geo');
  if(!img.complete||!img.naturalWidth)return;
  const h=109,w=h*img.naturalWidth/img.naturalHeight,x=270-w/2,y=168-h;
  let q=ease((p-.16)/.50);
  if(reduced.matches)q=1;
  if(q<=0)return;
  if(!geoMask){geoMask=document.createElement('canvas');geoMask.width=180;geoMask.height=244;}
  const g=geoMask.getContext('2d'),cw=geoMask.width,ch=geoMask.height;
  g.clearRect(0,0,cw,ch);g.globalCompositeOperation='source-over';
  g.drawImage(img,0,0,cw,ch);
  g.globalCompositeOperation='source-atop';
  g.fillStyle='#2587a3a8';g.fillRect(cw/2,0,cw/2,ch);
  g.fillStyle='#cdfcff';g.textAlign='center';g.font='bold 11px monospace';
  const frame=reduced.matches?0:Math.floor(ms/105);
  for(let col=0;col<7;col++)for(let row=0;row<21;row++){
   if((row*13+col*11+frame)%5===1)continue;
   g.globalAlpha=.47+((row*31+col*17+frame)%31)/76;
   g.fillText(((row*9+col*5+frame+(row^col)*3)&1)?'1':'0',cw/2+9+col*12,12+row*11);
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  // From nothing: the scan front lifts from the feet while opacity rises.
  ctx.save();ctx.beginPath();ctx.rect(x-1,y+h*(1-q),w+2,h*q+1);ctx.clip();
  ctx.globalAlpha=Math.pow(q,.52);ctx.drawImage(img,x,y,w,h);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(x+w/2,y+h*(1-q),w/2+2,h*q+1);ctx.clip();
  // Restore the background under this half so the binary half is visibly translucent.
  ctx.globalAlpha=1;pano(ctx,'08',reduced.matches?.6:ease(p));
  ctx.globalAlpha=.67*Math.pow(q,.45);ctx.drawImage(geoMask,x,y,w,h);
  ctx.restore();
  if(q>.05&&q<.98&&!reduced.matches){
   const y2=y+h*(1-q),light=ctx.createLinearGradient(x,y2,x+w,y2);
   light.addColorStop(0,'transparent');light.addColorStop(.46,'#b4f3ffad');light.addColorStop(1,'transparent');
   ctx.fillStyle=light;ctx.fillRect(x,y2-1,w,2);
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(!active)return;
  const now=performance.now();
  if(document.hidden){if(active.hiddenAt===null)active.hiddenAt=now;}
  else if(active.hiddenAt!==null){active.at+=now-active.hiddenAt;active.hiddenAt=null;}
 });
 const defaultMs=plan.reduce((all,s)=>all+s.ms,0);
 function draw(ctx,now){
  if(!active)return false;
  const total=score?52550:defaultMs;
  const t=Math.max(0,(active.hiddenAt??now)-active.at)*defaultMs/total;
  let offset=0,index=plan.findIndex(s=>{if(t<offset+s.ms)return true;offset+=s.ms;return false;});
  if(index<0){finish();return true;}
  const s=plan[index],elapsed=t-offset,p=clamp(elapsed/s.ms),still=reduced.matches;
  ctx.save();ctx.fillStyle='#080b13';ctx.fillRect(0,0,W,H);
  const camera=still?.6:ease(p);
  const drew=pano(ctx,s.id,camera);
  if(!drew&&index>0)pano(ctx,plan[index-1].id,1);
  if(drew&&s.id==='02'&&!still)placeArtifacts(ctx,p);
  if(drew&&s.id==='08')paintGeo(ctx,p,elapsed);
  if(!still){
   const fade=index===0?1-ease(p/.16):.64*(1-ease(p/.105));
   if(fade>.01){ctx.fillStyle='rgba(6,8,15,'+fade+')';ctx.fillRect(0,0,W,H);}
  }
  ctx.restore();
  if(index!==active.shot){active.shot=index;ctx.canvas.dataset.openingShot=s.id;}
  return true;
 }
 global.GedouOpeningMontage=Object.freeze({warm,play,stop,finish,draw,sound});
})(window,document.currentScript.src);
