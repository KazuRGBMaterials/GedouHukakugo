// Koro's approved source is the sheet used when Roza shields him.
(() => {
 const src=new URL('../v1.6.54/rescue-koro.webp',document.currentScript.src).href;
 const sheet=new Image();sheet.decoding='async';sheet.src=src;
 const pivots=[51,48,47,48];
 function draw(ctx,cx,feet,height,{direction='S',carried=false}={}){
  if(sheet.naturalWidth!==384||sheet.naturalHeight!==80||height<=0)return false;
  const frame=carried?3:direction.includes('E')?0:direction.includes('W')?2:1;
  const scale=height/54;
  ctx.save();ctx.imageSmoothingEnabled=false;
  ctx.drawImage(sheet,frame*96,0,96,80,cx-pivots[frame]*scale,feet-68*scale,96*scale,80*scale);
  ctx.restore();return true;
 }
 function portrait(){return {src,width:384,height:80,x:125,y:10,w:40,h:40,transparent:true};}
 window.GedouKoroArt=Object.freeze({draw,portrait});
})();
