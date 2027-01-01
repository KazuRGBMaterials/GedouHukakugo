/* Final field only. World-space horizon and cumulative, non-graphic drag marks.
   Neither the shared field engine nor the older map editions are modified. */
const T=64;
export function finalHorizonScene(scene){
 if(scene.name!=='赤銅色の地平線'||scene.userTiles)return scene;
 const width=14*T,height=27*T;
 const obj=(type,x,y,w,h,solid=true)=>({type,x:x*T,y:y*T,w:w*T,h:h*T,solid});
 const objects=[
  obj('rock',0,6,3,3),obj('rubble',11,7,3,2),obj('rock',0,13,3,3),
  obj('rock',11,15,3,3),obj('rubble',3,17,2,2),obj('rock',0,22,3,3),
  obj('rubble',11,23,3,2),obj('grass',4,10,1,1,false),obj('grass',9,19,1,1,false)
 ];
 // Wide, unobstructed northward aisle. The sky is scenery, not traversable terrain.
 const sky={x:0,y:0,w:width,h:158};
 const targets=scene.targets.map(t=>({...t,x:width/2,y:224}));
 return {...scene,width,height,spawn:{x:width/2,y:height-96},targets,
  route:targets.map(t=>[t.x,t.y]),objects,
  paths:[{x:width/2-77,y:240,w:154,h:height-240}],
  world:{...scene.world,width,height,obstacles:[sky,...objects.filter(o=>o.solid)]},finalHorizon:true};
}
function poly(c,pts,fill){c.fillStyle=fill;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
const hash=(n)=>{let x=Math.imul(n+1,0x9e3779b9);x^=x>>>16;return (x>>>0)/4294967296;};
export function paintFinalHorizon(c,scene){
 if(!scene.finalHorizon)return;
 const w=scene.width,horizon=158;
 c.save();
 const sky=c.createLinearGradient(0,0,0,horizon+24);
 sky.addColorStop(0,'#251c30');sky.addColorStop(.43,'#71363b');sky.addColorStop(.82,'#d37b55');sky.addColorStop(1,'#f6c084');
 c.fillStyle=sky;c.fillRect(0,0,w,horizon+24);
 const cx=w*.50,cy=139,r=31;
 const glow=c.createRadialGradient(cx,cy,5,cx,cy,170);glow.addColorStop(0,'#ffd9a9b0');glow.addColorStop(.35,'#ffb86550');glow.addColorStop(1,'#f3a06400');
 c.fillStyle=glow;c.fillRect(0,0,w,horizon+25);
 c.fillStyle='#ffe2b0';c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.fill();
 // Thin, distant cloud streaks; the copper horizon is uninterrupted.
 for(let i=0;i<20;i++){
  const x=hash(i+44)*w,y=32+hash(i+78)*91,ww=70+hash(i+108)*240;
  c.fillStyle=i%2?'#301f3033':'#ffbf8d36';c.fillRect(x,y,ww,1+hash(i+133)*3);
 }
 const ridge=(base,amplitude,color,offset)=>{
  const p=[[0,base+45]];
  for(let x=0;x<=w+8;x+=8)p.push([Math.min(w,x),base+Math.sin(x*.011+offset)*amplitude+Math.sin(x*.037+offset)*amplitude*.28]);
  p.push([w,base+45]);poly(c,p,color);
 };
 ridge(horizon-7,5,'#854d4a',2);ridge(horizon+2,2.5,'#58383c',5);
 c.fillStyle='#6f4941';c.fillRect(0,horizon+8,w,23);
 const land=c.createLinearGradient(0,horizon+8,0,horizon+142);
 land.addColorStop(0,'#6f4941');land.addColorStop(.32,'#8a6352ed');land.addColorStop(1,'#8a635200');
 c.fillStyle=land;c.fillRect(0,horizon+8,w,134);
 for(let i=0;i<34;i++){const y=horizon+12+hash(i+211)*85,x=hash(i+255)*w; c.fillStyle=i%2?'#d2a38326':'#3d2b3333';c.fillRect(x,y,25+hash(i+344)*75,1+hash(i+501)*2);}
 c.restore();
}
export function createFinalHorizonTrail(scene,makeCanvas=()=>document.createElement('canvas')){
 if(!scene.finalHorizon)return null;
 const canvas=makeCanvas();canvas.width=scene.width;canvas.height=scene.height;
 const c=canvas.getContext('2d');
 let last=null,carried=0,count=0;
 const stroke=(x,y,X,Y,width,color)=>{
  c.lineWidth=width;c.lineCap='round';c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
 };
 function mark(x,y,ux,uy){
  const px=-uy,py=ux,n=count++;
  // Irregular seepage: two nearly transparent mixed pigments, a short trailing
  // smear and occasional separated droplets instead of a continuous opaque stripe.
  const side=hash(n+9)>.5?1:-1,sway=(hash(n+10)-.5)*5,offset=side*(2+hash(n+15)*4)+sway;
  const bx=x+px*offset,by=y+py*offset;
  const len=4+hash(n+76)*7;
  if(hash(n+24)>.25){
   stroke(bx-ux*len,by-uy*len,bx,by,2.2+hash(n+1)*2.2,'#30212b39');
   stroke(bx-ux*len*.76+px*.8,by-uy*len*.76+py*.8,bx+px*.8,by+py*.8,1.2+hash(n+55)*1.4,'#842f3248');
  }
  // A tiny round-ended drip slightly to the side, varying density, size and bias.
  const drift=side*(4+hash(n+3)*5),sx=bx+px*drift,sy=by+py*drift,jitter=(hash(n+19)-.5)*3;
  if(hash(n+91)>.42){
   stroke(sx-ux*jitter,sy-uy*jitter,sx+ux*.7,sy+uy*.7,1.3+hash(n+6)*2.2,'#30212b39');
   stroke(sx+px*.45,sy+py*.45,sx+ux*.35+px*.45,sy+uy*.35+py*.45,.8+hash(n+11)*1.4,'#842f3248');
  }
  // Sparse, faint oily red-brown sheen at the end of an uneven smear.
  if(hash(n+42)>.82)stroke(bx-ux*2,by-uy*2,bx+px*.3,by+py*.3,3.0,'#723a322a');
 }
 return {
  update(player){
   if(!Number.isFinite(player.x)||!Number.isFinite(player.y))return;
   const pos={x:player.x,y:player.y+3};
   if(!last){last=pos;return;}
   const dx=pos.x-last.x,dy=pos.y-last.y,len=Math.hypot(dx,dy);
   // Teleports, stationary renders and camera changes never create a mark.
   if(len>95){last=pos;carried=0;return;}
   if(player.moving&&len>.01){
    const ux=dx/len,uy=dy/len;
    for(let at=8-carried;at<=len;at+=8)mark(last.x+ux*at,last.y+uy*at,ux,uy);
    carried=(carried+len)%8;
   }
   last=pos;
  },
  draw(ctx){ctx.drawImage(canvas,0,0);},
  get marks(){return count;}
 };
}

/** Photo exposure follows actual northward travel, not elapsed time. */
export function finalHorizonLightState(scene,y){
 if(!scene.finalHorizon||!Number.isFinite(y))return null;
 const start=scene.spawn.y,goal=scene.targets[0]?.y??224;
 const p=Math.max(0,Math.min(1,(start-y)/Math.max(1,start-goal)));
 const near=Math.max(0,(p-.66)/.34);
 return {progress:p,dark:.48*Math.pow(1-p,1.55),warm:.22*Math.pow(p,1.25),glare:.80*Math.pow(near,1.65)};
}
/** Screen-space only, after drawing the world and actor; controls remain crisp. */
export function paintFinalHorizonLight(c,scene,player,width,height,dpr=1){
 const light=finalHorizonLightState(scene,player.y);
 if(!light||width<=0||height<=0)return;
 const {dark,warm,glare}=light;
 c.save();c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;
 c.globalCompositeOperation='source-over';
 if(dark>.001){c.fillStyle=`rgba(16,16,31,${dark})`;c.fillRect(0,0,width,height);}
 c.globalCompositeOperation='screen';
 if(warm>.001){
  const dawn=c.createLinearGradient(0,0,0,height);
  dawn.addColorStop(0,`rgba(255,218,164,${warm})`);
  dawn.addColorStop(.55,`rgba(255,177,114,${warm*.64})`);
  dawn.addColorStop(1,`rgba(246,151,100,${warm*.40})`);
  c.fillStyle=dawn;c.fillRect(0,0,width,height);
 }
 if(glare>.001){
  const x=width*.5,y=height*.08,r=Math.max(width,height)*1.05;
  const bloom=c.createRadialGradient(x,y,0,x,y,r);
  bloom.addColorStop(0,`rgba(255,252,226,${glare})`);
  bloom.addColorStop(.32,`rgba(255,238,192,${glare*.83})`);
  bloom.addColorStop(.68,`rgba(255,211,149,${glare*.43})`);
  bloom.addColorStop(1,`rgba(255,190,126,${glare*.17})`);
  c.fillStyle=bloom;c.fillRect(0,0,width,height);
 }
 c.restore();
}
