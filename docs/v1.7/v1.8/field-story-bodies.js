// Shared approved field artwork. Preserve the foot pivot and approved silhouette.
const dirs=['S','SE','E','NE','N','NW','W','SW'];
const art={'アンジェ':'recast-ange-redraw-battle.webp','パッツェ':'recast-patze-redraw-battle.webp'};
const angePivots=[63.5,64,64,64.5,63.5,64,64.5,64];
const patzeBounds=[[32,92,64.5],[25,82,63.5],[26,79,64],[30,83,63.5],[36,95,64.5],[44,98,63.5],[48,102,63.5],[44,102,63]];
export function createFieldStoryBodies(win=window){
 const images=new Map();let patzeBackup=null;
 function backup(){if(!patzeBackup){patzeBackup=new win.Image();patzeBackup.decoding='async';patzeBackup.src=new URL('./story-assets/patze-memory-farewell.png',import.meta.url).href;}return patzeBackup;}
 function ensure(name){
  if(!Object.hasOwn(art,name))return null;
  if(!images.has(name)){const im=new win.Image();im.decoding='async';im.src=new URL('../v1.6.54/sprite-art/'+art[name],import.meta.url).href;images.set(name,im);}
  return images.get(name);
 }
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false,combat=false}={}){
  if(seated&&name!=='パッツェ')return false;
  const im=ensure(name);
  if(name==='パッツェ'&&seated){
   const patzeBackup=backup();if(patzeBackup.complete&&patzeBackup.naturalWidth===768&&patzeBackup.naturalHeight===220){const k=h/190*.87,hh=seated?k*.75:k;ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(patzeBackup,384,0,192,220,x+w/2-96*k,y+h-209*hh,192*k,220*hh);ctx.restore();}
   return true;
  }
  if(!im)return false;
  if(!im.complete||im.naturalWidth!==512||im.naturalHeight!==288)return true;
  const dir=Math.max(0,dirs.indexOf(facing)),sx=dir%4*128,sy=Math.floor(dir/4)*144;
  if(name==='アンジェ'){
   const scale=h/94;ctx.save();try{ctx.imageSmoothingEnabled=false;ctx.drawImage(im,sx,sy,128,144,x+w/2-angePivots[dir]*scale,y+h-118*scale,128*scale,144*scale);}finally{ctx.restore();}return true;
  }
  const [min,max,pivot]=patzeBounds[dir],scale=h/90*.83,left=x+w/2-pivot*scale,bottom=y+h;
  const moving=!combat&&(Number.isFinite(time)||pose!==0),stride=moving?[0,1,0,-1][Math.floor(Math.max(0,time??pose*.12)*10+.0001)%4]:0;
  function blit(a,b,sw,sh,dx=0,dy=0){if(sw>0&&sh>0)ctx.drawImage(im,sx+a,sy+b,sw,sh,left+(a+dx)*scale,bottom+(b-118+dy)*scale,sw*scale,sh*scale);}
  ctx.save();try{ctx.imageSmoothingEnabled=false;if(!stride)blit(min,28,max-min+1,90);else{const stepLeft=stride>0;blit(min,28,max-min+1,80);blit(min,108,64-min,10,stepLeft?-1:0,stepLeft?-2:0);blit(64,108,max-63,10,stepLeft?0:1,stepLeft?0:-2);}}finally{ctx.restore();}
  return true;
 }
 return Object.freeze({ensure,draw});
}
