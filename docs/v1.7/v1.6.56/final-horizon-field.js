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
  const sway=(hash(n+10)-.5)*5,side=n%2===0?1:-1;
  const bx=x+px*(sway+side*4),by=y+py*(sway+side*4);
  const len=12+hash(n+76)*10;
  // Layer charcoal and dried red pigment into an uneven drag mark, with sparse scuffs.
  stroke(bx-ux*len,by-uy*len,bx,by,9+hash(n+1)*4,'#17131bd6');
  stroke(bx-ux*(len+2)+px*2,by-uy*(len+2)+py*2,bx+px*2,by+py*2,4+hash(n+55)*2,'#9d2929cf');
  stroke(bx-ux*len*.72-px*3,by-uy*len*.72-py*3,bx-ux*2-px*3,by-uy*2-py*3,1.5,'#d24d40ac');
  const sx=x+px*(8+hash(n+3)*6),sy=y+py*(8+hash(n+3)*6);
  stroke(sx-ux*6,sy-uy*6,sx,sy,1.4,'#38202ac0');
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
