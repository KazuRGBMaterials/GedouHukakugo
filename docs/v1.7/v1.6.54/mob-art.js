// Shared HD generic NPC art. No named character is replaced by an anonymous actor.
(function(root){
 'use strict';
 const scriptURL=document.currentScript.src;
 const groups=Object.freeze({
  soldier:Object.freeze(['追手','監視兵','先遣隊','追撃隊','災厄部隊','敵','兵士','警備兵','警官','見張り','練習用の敵']),
  cyborg:Object.freeze(['サイボーグ','クリーチャー','侵入体','改造機体']),
  civilian:Object.freeze(['市民','研究員','一般人','技術員','作業員','研究スタッフ','ラボ職員'])
 });
 const kinds=new Map(Object.entries(groups).flatMap(([k,names])=>names.map(n=>[n,k])));
 const kind=name=>kinds.get(name)||null;
 const DIR=Object.freeze(['S','SE','E','NE','N','NW','W','SW']);
 const W=192,H=288,images=new Map(),descriptor=new Map(),promises=[];
 for(const k of Object.keys(groups)){
  const src=new URL('mob-assets/'+k+'.webp',scriptURL).href;
  const img=new Image();const record={img,src,ready:false,error:false};images.set(k,record);
  descriptor.set(k,Object.freeze({mode:'layered',width:48,height:72,columns:4,rows:2,order:['cast'],layers:{cast:src},hdMob:true}));
  promises.push(new Promise(resolve=>{img.onload=()=>{record.ready=img.naturalWidth===W*4&&img.naturalHeight===H*2;record.error=!record.ready;resolve(record.ready)};img.onerror=()=>{record.error=true;resolve(false)};img.src=src;}));
 }
 const imageFor=name=>images.get(kind(name));
 function graphics(name,{reserve=false}={}){
  const item=imageFor(name);return item&&(item.ready||reserve&&!item.error)?descriptor.get(kind(name)):null;
 }
 function loading(name){const it=imageFor(name);return !!it&&!it.ready&&!it.error;}
 function draw(name,facing,pose,x,y,w,h,ctx){
  const item=imageFor(name);if(!item?.ready)return false;
  const d=Math.max(0,typeof facing==='number'?facing%8:DIR.indexOf(facing));
  const size=Math.min(w/W,h/H),dw=W*size,dh=H*size,bob=pose?Math.abs(Math.sin(pose*Math.PI/3))*1.1:0;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(item.img,d%4*W,Math.floor(d/4)*H,W,H,x+(w-dw)/2,y+h-dh-bob,dw,dh);ctx.restore();return true;
 }
 function portrait(name,kindOf='face'){
  const item=imageFor(name);if(!item?.ready)return null;
  return {src:item.src,width:W*4,height:H*2,x:kindOf==='face'?54:0,y:0,w:kindOf==='face'?84:W,h:kindOf==='face'?84:H,transparent:true};
 }
 const ready=Promise.all(promises);
 root.GedouMobArt=Object.freeze({kind,graphics,loading,draw,portrait,onLoad:fn=>{for(const status of promises)status.then(fn).catch(()=>{});},whenReady:fn=>{ready.then(fn).catch(()=>{});}});
})(window);
