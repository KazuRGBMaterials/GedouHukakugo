// Prologue council. The role keys remain unchanged in story saves and event records.
(function (root, scriptURL) {
 const cast = Object.freeze({
  '諮問官': ['advisor','諮問官',61],
  '議長席': ['chair','議長席',64],
  '社会的責任担当': ['tachibana','タチバナ',65],
  'ウェイン': ['wayne','パイロ・ウェイン',67],
  '四谷': ['mari','四谷真理',64],
  'タトール': ['tatol','タトール',62],
  'バルバラッド': ['balbalad','バルバラッド',63],
 });
 const source = slug => new URL('story-assets/council/'+slug+'.webp',scriptURL).href;
 const sprites = new Map();
 function asset(name){
  const row = Object.hasOwn(cast,name) ? cast[name] : null;
  if(!row)return null;
  if(!sprites.has(name)){
   const im=new Image();im.decoding='async';im.src=source(row[0]);sprites.set(name,im);
  }
  return sprites.get(name);
 }
 function label(name){return Object.hasOwn(cast,name)?cast[name][1]:name;}
 function warm(){for(const name of Object.keys(cast))asset(name);}
 function draw(ctx,name,mid,base,boxW,boxH,active=false){
  const im=asset(name);if(!im?.complete||!im.naturalWidth||!im.naturalHeight)return false;
  const scale=Math.min(boxW/im.naturalWidth,boxH/im.naturalHeight,cast[name][2]/im.naturalHeight);
  const w=im.naturalWidth*scale,h=im.naturalHeight*scale;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(active){ctx.shadowColor='#d6b17873';ctx.shadowBlur=4;}
  ctx.drawImage(im,Math.round(mid-w/2),Math.round(base-h),Math.round(w),Math.round(h));ctx.restore();
  return true;
 }
 function portrait(name){
  if(name!=='社会的責任担当')return null;
  return {src:source('tachibana-face'),width:216,height:216,x:0,y:0,w:216,h:216,transparent:true};
 }
 root.GedouCouncilArt=Object.freeze({draw,label,warm,portrait});
})(window,document.currentScript.src);
