// Scene-specific dialogue puppets and the matching shoulder-carry field atlas.
(() => {
 const base=new URL('./story-assets/',document.currentScript.src);
 const sprites={after:'nayuta-aftermath-atlas-no-kanzashi.webp',shoulder:'roza-nayuta-shoulder-dialogue-short-1231.webp',walk:'roza-nayuta-shoulder-field-short-1231.webp'};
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
 // The shoulder gag deforms the head/rider together around Roza's collar.
 // His hands, boots and lower body stay on their marks. Only this dialogue uses the cached poses.
 let neckAtlas=null;
 const neckAngles=[0,.30,.58,.86,.68,.80,.73];
 function drawNeckTriangle(g,im,src,dst){
  const [[x0,y0],[x1,y1],[x2,y2]]=src,[[X0,Y0],[X1,Y1],[X2,Y2]]=dst;
  const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0,det=dx1*dy2-dx2*dy1;
  const a=((X1-X0)*dy2-(X2-X0)*dy1)/det,b=((Y1-Y0)*dy2-(Y2-Y0)*dy1)/det;
  const c=(dx1*(X2-X0)-dx2*(X1-X0))/det,d=(dx1*(Y2-Y0)-dx2*(Y1-Y0))/det;
  if(!Number.isFinite(a+b+c+d))return;
  const cx=(X0+X1+X2)/3,cy=(Y0+Y1+Y2)/3;
  // Overlap adjacent triangle clips by about 1px so antialiasing does not expose internal mesh lines.
  const edge=(x,y)=>{const dx=x-cx,dy=y-cy,n=Math.max(1,Math.hypot(dx,dy));return [x+dx*1.7/n,y+dy*1.7/n];};
  g.save();g.beginPath();g.moveTo(...edge(X0,Y0));g.lineTo(...edge(X1,Y1));g.lineTo(...edge(X2,Y2));g.closePath();g.clip();
  g.transform(a,b,c,d,X0-a*x0-c*y0,Y0-b*x0-d*y0);g.drawImage(im,0,0);g.restore();
 }
 function makeNeckAtlas(im){
  const pad=36,W=im.naturalWidth,H=im.naturalHeight,F=W+pad+200,frames=[];
  const px=83,py=240;
  for(const angle of neckAngles){
   const sheet=document.createElement('canvas');sheet.width=F;sheet.height=H;const g=sheet.getContext('2d');g.imageSmoothingEnabled=true;
   if(!angle){g.drawImage(im,pad,0);frames.push(sheet);continue;}
   const map=(x,y)=>{const a=angle*(1-ease((y-205)/55)),c=Math.cos(a),s=Math.sin(a);return [pad+px+(x-px)*c-(y-py)*s,py+(x-px)*s+(y-py)*c];};
   // Rigid upper face and rider, a continuous bend through the collar and shoulders, then straight legs.
   g.save();g.translate(pad+px,py);g.rotate(angle);g.translate(-px,-py);g.drawImage(im,0,0,W,207,0,0,W,207);g.restore();
   const ys=[205,211,217,223,229,235,241,247,253,260],xs=[0,30,60,90,120,150,W];
   for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){
    const x0=xs[i],x1=xs[i+1],y0=ys[j],y1=ys[j+1];
    for(const src of [[[x0,y0],[x1,y0],[x1,y1]],[[x0,y0],[x1,y1],[x0,y1]]])drawNeckTriangle(g,im,src,src.map(q=>map(...q)));
   }
   // Draw the fixed lower silhouette last to avoid a seam through the waist.
   g.drawImage(im,0,260,W,H-260,pad,260,W,H-260);frames.push(sheet);
  }
  return {frames,pad};
 }
 function drawNeckGag(ctx,im,k,age,reduced){
  if(!neckAtlas)neckAtlas=makeNeckAtlas(im);
  const frame=reduced?6:Math.min(6,Math.max(0,Math.floor(age/85)));
  const sprite=neckAtlas.frames[frame];ctx.drawImage(sprite,(-im.naturalWidth/2-neckAtlas.pad)*k,-im.naturalHeight*k,sprite.width*k,sprite.height*k);
  if(frame>=2){
   // Brief manga-style shock marks, anchored to the strained collar instead of floating eyes.
   ctx.save();ctx.translate(12*k,-207*k);ctx.lineWidth=2.2*k;ctx.strokeStyle='#f8d678';ctx.lineCap='round';ctx.lineJoin='round';
   for(const [x,y] of [[-64,-4],[-60,11]]){ctx.beginPath();ctx.moveTo(x*k,y*k);ctx.lineTo((x-8)*k,(y-5)*k);ctx.lineTo((x-5)*k,(y-11)*k);ctx.lineTo((x-14)*k,(y-16)*k);ctx.stroke();}
   ctx.restore();
  }
 }
 function drawShoulder(ctx,x,y,{age=0,reduced=false,landing=0,adultHeight=110,neckGag=false}={}){
  if(!shoulderReady())return false;
  // The rider adds height; Roza keeps the scale of the preceding solo pose.
  const im=get('shoulder'),adultSpan=307;
  const k=Math.min(adultHeight/adultSpan,Math.max(8,y-2)/im.naturalHeight,106/im.naturalWidth);
  ctx.save();
  try{
   ctx.translate(x,y);ctx.scale(1,1+(reduced?0:Math.sin(age/430)*.008)-landing*.012);
   ctx.imageSmoothingEnabled=true;
   if(neckGag)drawNeckGag(ctx,im,k,age,reduced);else ctx.drawImage(im,-im.naturalWidth*k/2,-im.naturalHeight*k,im.naturalWidth*k,im.naturalHeight*k);return true;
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
