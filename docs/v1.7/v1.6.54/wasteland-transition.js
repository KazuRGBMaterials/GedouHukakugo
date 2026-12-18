/* Opening after the council; a single painted panorama and a moving foreground prop. */
(function(root,here){
 'use strict';
 const picture=new Image();picture.decoding='async';picture.src=new URL('wasteland-shelter.webp',here).href;
 const W=400,H=204,duration=4300;
 const cap=t=>Math.min(1,Math.max(0,t));
 const ease=t=>{t=cap(t);return t*t*(3-2*t);};
 function grass(ctx,ms){
  if(ms>=2700)return;
  const p=cap(ms/2700),x=-21+p*446,y=163+3*Math.sin(p*16)-Math.abs(Math.sin(p*26))*5;
  const r=11.3+.8*Math.sin(p*19),alpha=cap(x/23)*cap((W-x)/40);
  if(!alpha)return;
  ctx.save();ctx.globalAlpha*=alpha;ctx.fillStyle='#6e473a67';
  ctx.beginPath();ctx.ellipse(x,y+12,12.3,2.6,0,0,Math.PI*2);ctx.fill();
  for(let j=0;j<13;j++){
   const q=j*2.399,dx=10+j*2.35,dy=Math.cos(q+ms*.012)*(1+j*.2);
   ctx.fillStyle=j%2?'#a67c6240':'#e0ba8552';ctx.fillRect(x-dx,y+7+dy,j%3===0?1.25:.68,.68); 
  }
  ctx.translate(x,y);ctx.rotate(x*.087);
  ctx.strokeStyle='#513d2a';ctx.lineWidth=1;
  ctx.fillStyle='#835d3d';ctx.beginPath();ctx.ellipse(0,0,r*.9,r,0,0,Math.PI*2);ctx.fill();
  for(let j=0;j<31;j++){
   const q=j*2.399963,d=r*(.50+.48*(((j*17)%31)/31)),jx=Math.cos(q)*d,jy=Math.sin(q)*d;
   ctx.strokeStyle=['#c7a67a','#8d6a45','#d7b785','#5b4631','#ad865b'][j%5];
   ctx.lineWidth=j%3===0?1:.57;
   ctx.beginPath();ctx.moveTo(jx*.51,jy*.51);ctx.quadraticCurveTo(jx-Math.sin(q)*3,jy+Math.cos(q)*3,jx,jy);
   ctx.quadraticCurveTo(jx+Math.cos(q)*2,jy+Math.sin(q)*2,jx+Math.cos(q+1)*4,jy+Math.sin(q+1)*4);ctx.stroke();
  }
  ctx.restore();
 }
 function draw(ctx,ms,still=false){
  const phase=still?1:ease((ms-840)/(duration-840));
  ctx.save();ctx.fillStyle='#32232a';ctx.fillRect(0,0,W,H);
  if(picture.complete&&picture.naturalWidth&&picture.naturalHeight){
   const iw=picture.naturalWidth,ih=picture.naturalHeight;
   const sh=Math.min(ih*.97,iw*.66*H/W),sw=sh*W/H;
   const sx=(iw-sw)*phase,sy=(ih-sh)*.51;
   ctx.imageSmoothingEnabled=true;ctx.drawImage(picture,sx,sy,sw,sh,0,0,W,H);
  }else{
   const gradient=ctx.createLinearGradient(0,14,0,H);gradient.addColorStop(0,'#312f45');gradient.addColorStop(.54,'#a05b45');gradient.addColorStop(1,'#573835');ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
   ctx.fillStyle='#4b3332';ctx.beginPath();ctx.moveTo(0,128);ctx.lineTo(93,113);ctx.lineTo(175,127);ctx.lineTo(291,108);ctx.lineTo(W,119);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.fill();
   const x=537-phase*258;
   ctx.fillStyle='#333844';ctx.beginPath();ctx.ellipse(x,126,55,23,0,Math.PI,2*Math.PI);ctx.lineTo(x+55,133);ctx.lineTo(x-55,133);ctx.fill();
  }
  if(!still)grass(ctx,ms);
  ctx.restore();return true;
 }
 root.GedouWasteland=Object.freeze({draw,duration});
})(window,document.currentScript.src);
