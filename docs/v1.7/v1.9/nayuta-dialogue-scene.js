// Scene-specific dialogue puppets and the matching shoulder-carry field atlas.
(() => {
 const base=new URL('./story-assets/',document.currentScript.src);
 const sprites={after:'nayuta-aftermath-atlas-no-kanzashi.webp',shoulder:'roza-nayuta-shoulder-dialogue-v2-no-kanzashi.webp',walk:'roza-nayuta-shoulder-field-v2-no-kanzashi.webp'};
 const images=new Map();
 const clamp=x=>Math.max(0,Math.min(1,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
 function get(k){
  if(!images.has(k)){const i=new Image();i.decoding='async';i.src=new URL(sprites[k],base).href;images.set(k,i);}
  return images.get(k);
 }
 function drawAftermath(ctx,{beat=0,age=0,reduced=false,active=''}={}){
  const sheet=get('after'), cast=window.GedouDedicatedDialogueCast;
  if(sheet.naturalWidth!==750||sheet.naturalHeight!==280||!cast)return false;
  const t=reduced?0:age, phase=t/430;
  const step=beat===0&&!reduced?ease(age/410):1;
  const relax=beat>=2?(reduced?1:ease(age/470)):0;
  const rozaX=147+14*(1-step)-8*relax,mageX=237,nayutaX=58,rainX=326;
  ctx.save();
  try{
   const grad=ctx.createLinearGradient(0,5,0,184);
   grad.addColorStop(0,'#0d1832c4');grad.addColorStop(.6,'#242c42a0');grad.addColorStop(1,'#51342f22');
   ctx.fillStyle=grad;ctx.fillRect(0,0,400,184);
   ctx.fillStyle='#e5ecf8b8';ctx.beginPath();ctx.arc(215,25,14,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#181824c7';
   [[0,59,27,79],[30,48,21,85],[63,69,26,65],[145,56,23,80],[173,66,15,71],[235,63,23,73],[267,44,18,91],[296,58,22,74],[349,47,22,88],[376,59,22,79]].forEach(([x,y,w,h],i)=>{
    ctx.beginPath();ctx.moveTo(x,y+4);ctx.lineTo(x+w*.3,y);ctx.lineTo(x+w*.53,y+3+i%4);ctx.lineTo(x+w,y+1);ctx.lineTo(x+w,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fill();
   });
   [[mageX,149,20],[rainX,156,31],[rozaX,168,39],[nayutaX,176,42]].forEach(([x,y,w])=>{
    ctx.fillStyle='#15111d75';ctx.beginPath();ctx.ellipse(x,y,w,5,0,0,Math.PI*2);ctx.fill();
   });
   ctx.save();ctx.translate(mageX,0);ctx.scale(-.76,1);ctx.translate(-mageX,0);
   if(!cast.drawAftermathGuard(ctx,'メイジ',mageX,151,115,172,{reduced:true}))
    cast.draw(ctx,'メイジ',mageX,151,115,172,{reduced:true});
   ctx.restore();
   const sprite=(i,x,y,h,stretch=1,tilt=0)=>{
    const k=h/274;ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(1,stretch);ctx.imageSmoothingEnabled=true;
    ctx.drawImage(sheet,i*250,0,250,280,-125*k,-h,250*k,280*k);ctx.restore();
   };
   // Match the ordinary white-coat mini and turn towards Nayuta on the left.
   if(!cast.draw(ctx,'レイン',rainX,157,96,141,{action:'rain-aim-left',chapter:5,age:250,reduced:true}))
    sprite(0,rainX,157,147,1+Math.sin(phase)*.008);
   const tilt=Math.sin(phase)*.008;
   sprite(1,rozaX,167,155,1,tilt);
   // Slide the last visible strip of steel down the fixed axis of the scabbard.
   if(beat===1&&!reduced&&age<340){
    const q=1-ease(age/340);
    ctx.save();ctx.translate(rozaX,167);ctx.rotate(tilt);ctx.translate(-23,-68);ctx.rotate(-1.19);
    ctx.lineCap='round';ctx.strokeStyle='#a29baa';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(13*q,0);ctx.stroke();ctx.restore();
   }
   sprite(2,nayutaX,177,116,1+Math.sin(phase*1.35)*.02);
   for(let i=0;i<12;i++){
    const x=(49*i+17+Math.sin(i+t*.0018)*9)%400,y=182-((i*31+t*(.013+i%3*.003))%138);
    ctx.fillStyle=i%3?'#fb8e4268':'#ffcb797c';ctx.fillRect(x,y,i%3?1:2,i%3?1:2);
   }
   ctx.textAlign='center';ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.shadowOffsetY=1;
   [['那由多',nayutaX],['ロザ',rozaX],['メイジ',mageX],['レイン',rainX]].forEach(([n,x])=>{
    ctx.fillStyle=n===active?'#ffe9c0':'#d8e0e8';ctx.font=(n===active?'bold ':'')+'11px sans-serif';ctx.fillText(n,x,194,84);
   });
   return true;
  }finally{ctx.restore();}
 }
 function shoulderReady(){const img=get('shoulder');return img.naturalWidth>0&&img.naturalHeight>0;}
 function drawShoulder(ctx,x,y,{age=0,reduced=false,landing=0,adultHeight=110}={}){
  if(!shoulderReady())return false;
  // The rider adds height; Roza keeps the scale of the preceding solo pose.
  const im=get('shoulder'),adultSpan=307;
  const k=Math.min(adultHeight/adultSpan,Math.max(8,y-2)/im.naturalHeight,106/im.naturalWidth);
  ctx.save();
  try{
   ctx.translate(x,y);ctx.scale(1,1+(reduced?0:Math.sin(age/430)*.008)-landing*.012);
   ctx.imageSmoothingEnabled=true;
   ctx.drawImage(im,-im.naturalWidth*k/2,-im.naturalHeight*k,im.naturalWidth*k,im.naturalHeight*k);return true;
  }finally{ctx.restore();}
 }
 const dirs=['S','SE','E','NE','N','NW','W','SW'];
 const adultSpan=[196,203,203,209,206,210,209,210];
 function drawWalk(ctx,x,y,h,dir,{walking=false,time=0,rozaHeight=h*50/45}={}){
  const im=get('walk');if(im.naturalWidth!==960||im.naturalHeight!==592)return false;
  const i=Math.max(0,dirs.indexOf(dir)),sx=i%4*240,sy=Math.floor(i/4)*296;
  const k=rozaHeight/adultSpan[i],H=296*k,W=240*k;
  const moving=walking&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const stride=moving?Math.sin(time*20):0,bob=moving?Math.abs(stride)*1.8:0;
  ctx.save();
  try{
   ctx.translate(x,y+4*k);ctx.imageSmoothingEnabled=true;
   const split=231;
   // Body/rider stay joined. The boots alternate reach underneath the coat.
   ctx.drawImage(im,sx,sy,240,split,-W/2,-H-bob,W,split*k+bob);
   for(let half=0;half<2;half++){
    const thrust=stride*(half?1:-1);
    ctx.drawImage(im,sx+half*120,sy+split,120,296-split,-W/2+half*W/2+thrust*.75,-(296-split)*k+Math.min(0,thrust)*.75,W/2,(296-split)*k);
   }
   return true;
  }finally{ctx.restore();}
 }
 window.GedouNayutaScene=Object.freeze({drawAftermath,shoulderReady,drawShoulder,drawWalk,warmWalk:()=>get('walk')});
 if(!location.pathname.includes('field-sound-fit')){get('after');get('shoulder');}
})();
