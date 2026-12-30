// Render the battle sprite sheets in field world coordinates; collision is independent.
import {spriteActor,spriteAction} from '../v1.6.51/battle-sprite-deck.js';
import {fieldStature as expectedHeight} from '../v1.6.54/field-stature.js?v=1';

// [median opaque standing pixels above the foot pivot, desired visible world pixels].
// One scale per character across all 8 directions and motion frames; no stretching.
const fieldStature=Object.freeze({
 'メイジ':[105,49.5],  'ロザ':[102,47], 'レイン':[98,45], '那由多':[83,38],
 'タチバナ':[102,47], 'ジェシカ':[103,46], 'ネームレス':[102,47],
 'ナナシ':[102,47], 'CAGE':[94,48], '空絶のカクリ':[103,47],
 'アルゲノン':[103,47], 'ヘルオル':[105,49],
});
export function fieldFrameScale(name,boxHeight,frameScale=1){
 const spec=fieldStature[name];
 return (spec?boxHeight/45*expectedHeight(name,spec[1])/spec[0]:boxHeight/116)*frameScale;
}
const directions=new Set(['S','SE','E','NE','N','NW','W','SW']);
export function fieldActorFrame(manifest,name,facing='S',moving=false,time=0){
 const resolved=spriteActor(manifest,name);
 if(!resolved)return null;
 const dir=directions.has(facing)?facing:'S';
 const stand=resolved.actor.facing?.[dir];
 if(!stand)return null;
 const clip=moving&&spriteAction(resolved.actor,'move',dir);
 const t=Number.isFinite(time)?Math.max(0,time):0;
 let active=stand;
 if(clip){
  const duration=clip.frames.reduce((sum,f)=>sum+(f.ms||60),0);
  let left=(t*1000)%duration;
  for(const f of clip.frames){if(left<(f.ms||60)){active=f;break;}left-=f.ms||60;}
 }
 return {name:resolved.key,stand,active,rigged:!!clip,step:moving?Math.floor(t*12)%4:0};
}
export function createFieldAuthored(win=window,{stableHeight=false}={}){
 const url=new URL('../v1.6.52/sprite-art/manifest.json',import.meta.url);
 let manifest=null,load=null;
 const images=new Map(), silhouettes=new Map();
 const pierrot=new win.Image();pierrot.decoding='async';pierrot.src=new URL('../v1.6.54/sprite-art/recast-pierrot.webp',import.meta.url).href;
 let scan=null;
 function opaqueHeight(im,f){
  const key=f.file+'|'+f.x+'|'+f.y+'|'+f.w+'|'+f.h;
  if(silhouettes.has(key))return silhouettes.get(key);
  let found=0;
  try{
   scan??=win.document?.createElement('canvas');
   if(!scan)return 0;
   if(scan.width!==f.w)scan.width=f.w;
   if(scan.height!==f.h)scan.height=f.h;
   const ctx=scan.getContext('2d',{willReadFrequently:true});
   ctx.clearRect(0,0,f.w,f.h);
   ctx.drawImage(im,f.x,f.y,f.w,f.h,0,0,f.w,f.h);
   const bytes=ctx.getImageData(0,0,f.w,f.h).data;
   top:for(let y=0;y<f.pivotY;y++){
    for(let x=0;x<f.w;x++){if(bytes[(y*f.w+x)*4+3]>127){found=f.pivotY-y;break top;}}
   }
  }catch{}
  silhouettes.set(key,found);
  return found;
 }
 function ensure(){
  return load??=(win.fetch(url,{credentials:'same-origin'}).then(r=>r.ok?r.json():null).then(m=>{if(m?.schemaVersion===1)manifest=m;}).catch(()=>{}));
 }
 function sheet(f){
  if(!f||!/^[-.a-zA-Z0-9_]+\.webp$/.test(f.file))return null;
  if(!images.has(f.file)){const im=new win.Image();im.decoding='async';const file=win.parent?.shakudo?.nayutaKanzashi===false&&/^nayuta-one-tail-(stand|actions|victory)\.webp$/.test(f.file)?new URL('../v1.6.54/sprite-art/'+f.file.replace(/\.webp$/,'-no-kanzashi.webp'),import.meta.url):new URL(f.file,url);im.src=file.href;images.set(f.file,im);}
  const im=images.get(f.file);
  return im.complete&&im.naturalWidth>=f.x+f.w&&im.naturalHeight>=f.y+f.h?im:null;
 }
 function draw(ctx,name,facing,pose,x,y,w,h,time=null,{seated=false,feet=null,enemyGait=null}={}){
  if(name==='ピエロ'||name==='パラレルピエロ'){
   // Parallel jester uses the same authored body, including while the field manifest is loading.
   if(pierrot.naturalWidth!==512||pierrot.naturalHeight!==288)return true;
   const dir=['S','SE','E','NE','N','NW','W','SW'],i=Math.max(0,dir.indexOf(facing)),scale=h/102;
   const mid=x+w/2,base=Number.isFinite(feet)?feet:y+h;
   const bob=time===null?0:Math.sin(time*12)*scale*1.25;
   ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(pierrot,i%4*128,Math.floor(i/4)*144,128,144,mid-64*scale,base-118*scale+bob,128*scale,144*scale);ctx.restore();return true;
  }
  if(!manifest){ensure();return false;}
  const moving=!seated&&(time!==null||pose!==0);
  const spec=fieldActorFrame(manifest,name,facing,moving,time??pose*.0833);
  if(!spec)return false;
  const standby=sheet(spec.stand);if(!standby)return false;
  let f=spec.active,im=f===spec.stand?standby:sheet(f);
  if(!im){f=spec.stand;im=standby;}
  const raw=fieldFrameScale(spec.name,h,Number.isFinite(f.scale)?f.scale:1);
  const stature=fieldStature[spec.name], visible=stableHeight&&!seated&&stature?opaqueHeight(im,f):0;
  // Standing and walking retain the same visible stature while each pose stays proportional.
  const scale=visible>=stature?.[0]*.67?raw*stature[0]/visible:raw;
  const sx=f.x,sy=f.y,fw=f.w,fh=f.h,px=f.pivotX,py=f.pivotY;
  const mid=x+w/2,base=Number.isFinite(feet)?feet:y+h;
  // For directions without a full walk cycle, animate a two-phase step without mirroring.
  const beat=[0,1,0,-1][spec.step];
  ctx.save();ctx.imageSmoothingEnabled=false;
  const blit=(from,len,dy,dist,shift=0)=>ctx.drawImage(im,sx,sy+from,fw,len,Math.round(mid-px*scale+shift),Math.round(dy),Math.round(fw*scale),Math.max(1,Math.round(dist)));
  const head=base-py*scale;
  if(seated){
   const split=py-29,legs=16;
   blit(0,split,head+legs*scale,split*scale);
   blit(split,29,base-(29-legs)*scale,(29-legs)*scale);
  }else if(moving&&f===spec.stand&&enemyGait?.active){
   // Added only for field enemies when their facing has no authored movement clip.
   // Continuously alternate planted/swinging boots; retain original head and torso.
   const swing=Math.sin(enemyGait.phase)*enemyGait.amp,split=Math.max(0,py-31),legHeight=py-split,legPixels=fh-split;
   const horizontal=String(facing).includes('W')?-1:1,side=facing==='E'||facing==='W',stride=side?15:9;
   const bob=Math.abs(swing)*1.8;
   ctx.save();
   try{
    ctx.translate(mid-px*scale,head);ctx.scale(scale,scale);
    const leg=(ox,width,sign)=>{
     if(width<=0)return;
     const phase=swing*sign,raise=Math.max(0,phase)*7.5;
     ctx.save();
     try{
      ctx.translate(0,split-bob);
      ctx.transform(1,0,horizontal*phase*stride/legHeight,1+(bob-raise)/legHeight,0,0);
      ctx.drawImage(im,sx+ox,sy+split-2,width,legPixels+2,ox,-2,width,legPixels+2);
     }finally{ctx.restore();}
    };
    // Preserve the source's front/back depth order by reversing for westward facings.
    if(horizontal<0){leg(0,px,1);leg(px,fw-px,-1);}
    else{leg(px,fw-px,-1);leg(0,px,1);}
    ctx.drawImage(im,sx,sy,fw,split+1,0,-bob,fw,split+1);
   }finally{ctx.restore();}
  }else if(moving&&f===spec.stand&&beat){
   const split=py-23;
   blit(0,split,head-beat*.45,split*scale+beat*.45);
   blit(split,fh-split,head+split*scale,(fh-split)*scale,beat);
  }else blit(0,fh,head,fh*scale);
  ctx.restore();return true;
 }
 return Object.freeze({ensure,draw});
}

