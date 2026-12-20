// Portrait-style full body art for the dialogue puppets only. World and battle art are unchanged.
(() => {
 const base=new URL('./story-assets/',document.currentScript.src);
 const W=192,H=220,SOLE=209;
 const primary={file:'dialogue-cast-1655.webp',cols:3,rows:2};
 const support={file:'dialogue-cast-support-1655.webp',cols:2,rows:2};
 const others={file:'dialogue-cast-others-1655.webp',cols:4,rows:2};
 const adjustment={file:'dialogue-cast-adjustments-1655.webp',cols:3,rows:1};
 const frames={
  'メイジ':[primary,0],'レイン':[primary,1],'ロザ':[primary,2],
  '那由多':[primary,3],'ジェシカ':[primary,4],
  'パッツェ':[support,0],'アンジェ':[support,1],
  '追手':[others,0],'監視兵':[others,0],'追撃隊':[others,0],'先遣隊':[others,0],
  'サイボーグ':[others,1],'ネームレス':[others,2],'ナナシ':[others,3],
  'アルゲノン':[others,4],'ヘルオル':[others,5],'タチバナ':[others,6],'空絶のカクリ':[others,7],
 };
 const actions={'roza-retort':[primary,5],'mage-awakening':[support,2],'rain-drawgun':[support,3]};
 function imageFor(pack){
  if(!pack.image){pack.image=new Image();pack.image.decoding='async';pack.image.src=new URL(pack.file,base).href;}
  return pack.image;
 }
 function draw(ctx,name,cx,feet,width,height,{time=0,chapter=0,action='',age=0,reduced=false}={}){
  const pose=action||(name==='メイジ'&&chapter===1?'mage-awakening':'');
  const revised=name==='レイン'?(pose==='rain-drawgun'?1:0):name==='ロザ'&&pose==='roza-retort'?2:-1;
  const revisedImage=revised>=0?imageFor(adjustment):null;
  const frame=revisedImage?.naturalWidth===W*adjustment.cols&&revisedImage.naturalHeight===H?[adjustment,revised]:(actions[pose]||frames[name]);
  if(!frame)return false;
  const [pack,index]=frame,im=imageFor(pack);
  if(im.naturalWidth!==W*pack.cols||im.naturalHeight!==H*pack.rows)return false;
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
   ctx.drawImage(im,(index%pack.cols)*W,Math.floor(index/pack.cols)*H,W,H,cx-W*.5*sx+shift,feet-SOLE*sy,W*sx,H*sy);
  }finally{ctx.restore();}
  return true;
 }
 window.GedouDedicatedDialogueCast=Object.freeze({draw,warm(){imageFor(primary);imageFor(support);imageFor(others);imageFor(adjustment);}});
 window.GedouDedicatedDialogueCast.warm();
})();
