// Koro's approved source is the sheet used when Roza shields him.
(() => {
 const src=new URL('../v1.6.54/rescue-koro.webp',document.currentScript.src).href;
 const sheet=new Image();sheet.decoding='async';sheet.src=src;
 const pivots=[51,48,47,48];
 function draw(ctx,cx,feet,height,{direction='S',carried=false,happy=false,barking=false}={}){
  if(sheet.naturalWidth!==384||sheet.naturalHeight!==80||height<=0)return false;
  const frame=carried?3:direction.includes('E')?0:direction.includes('W')?2:1;
  const scale=height/54;
  ctx.save();ctx.imageSmoothingEnabled=false;
  const dx=cx-pivots[frame]*scale,dy=feet-68*scale;
  ctx.drawImage(sheet,frame*96,0,96,80,dx,dy,96*scale,80*scale);
  // Tiny facial pose, painted in the same sprite palette; retain the fluffy silhouette.
  if(happy&&frame===0){ctx.translate(dx,dy);ctx.scale(scale,scale);ctx.fillStyle='#59402f';
   if(barking){ctx.fillRect(68,41,5,2);ctx.fillRect(69,43,3,3);ctx.fillStyle='#e89182';ctx.fillRect(70,44,2,1);}
   else{ctx.fillRect(67,42,2,1);ctx.fillRect(69,43,3,1);ctx.fillRect(72,42,1,1);}
  }
  ctx.restore();return true;
 }
 function portrait(){return {src,width:384,height:80,x:125,y:10,w:40,h:40,transparent:true};}
 window.GedouKoroArt=Object.freeze({draw,portrait,prepare:()=>sheet});
})();
