import {TERRAIN_ASSETS} from './terrain-art.js';
import {FIELD_CELL,fieldMaterialAt,indoorTheme} from './field-engagement.js';
const mapType={g:'grass',u:'ruins',r:'rubble',h:'high',s:'high'};
export async function loadFieldTextures(doc){
 return Object.fromEntries(await Promise.all(Object.entries(TERRAIN_ASSETS).map(([type,url])=>new Promise((resolve,reject)=>{
   const im=doc.createElement('img');im.onload=()=>im.naturalWidth?resolve([type,im]):reject(Error('empty terrain'));
   im.onerror=()=>reject(Error('terrain unavailable'));im.src=url;
 }))));
}
// Repeated mirrored blocks keep high-resolution material continuous instead of exposing square tile edges.
function mirrorPattern(ctx,doc,im){
 const n=320,canvas=doc.createElement('canvas');canvas.width=canvas.height=n*2;
 const c=canvas.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 for(let y=0;y<2;y++)for(let x=0;x<2;x++){
   c.save();c.translate((x?2:0)*n,(y?2:0)*n);c.scale(x?-1:1,y?-1:1);c.drawImage(im,0,0,n,n);c.restore();
 }
 return ctx.createPattern(canvas,'repeat');
}
// Preserve the authored prop art, collision, objectives, paths and original indoor palette.
export function paintFieldHD(ctx,scene,images,doc){
 if(!ctx||scene.runway||!scene.width||!scene.height)return false;
 const canvas=doc.createElement('canvas');const scale=Math.min(2,Math.sqrt(6000000/(scene.width*scene.height)));canvas.width=Math.ceil(scene.width*scale);canvas.height=Math.ceil(scene.height*scale);
 const c=canvas.getContext('2d');if(!c)return false;c.scale(scale,scale);
 const patterns=Object.fromEntries(Object.entries(images).map(([k,im])=>[k,mirrorPattern(c,doc,im)]));
 const indoor=indoorTheme(scene.theme)&&!scene.userTiles;
 c.globalAlpha=indoor?.33:.95;
 for(let y=0;y<scene.height;y+=FIELD_CELL)for(let x=0;x<scene.width;x+=FIELD_CELL){
  const mat=fieldMaterialAt(scene,x+FIELD_CELL/2,y+FIELD_CELL/2),p=patterns[mapType[mat]];
  if(!p)continue;c.fillStyle=p;c.fillRect(x,y,FIELD_CELL,FIELD_CELL);
 }
 c.globalAlpha=1;c.globalCompositeOperation='destination-out';
 if(!scene.userTiles){
  for(const o of scene.objects||[])if(!['grass','leaf','flowers'].includes(o.type))c.fillRect(o.x-2,o.y-2,o.w+10,o.h+12);
  for(const a of scene.targets||[])if(!['rain','mei','ange','jessica','patze','koro'].includes(a.type))c.fillRect(a.x-22,a.y-24,46,46);
  c.fillRect(0,0,Math.min(scene.width,280),32); // original map label
 }
 c.globalCompositeOperation='source-over';
 if(scene.userTiles){
  for(let y=0;y<scene.userTiles.length;y++)for(let x=0;x<scene.userTiles[y].length;x++)if(scene.userTiles[y][x]==='h'){
   c.fillStyle='#dfbd7a95';if(scene.userTiles[y-1]?.[x]!=='h')c.fillRect(x*64,y*64,64,3);
   c.fillStyle='#3f2c1dc9';if(scene.userTiles[y+1]?.[x]!=='h')c.fillRect(x*64,y*64+59,64,5);
  }
 }
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(canvas,0,0,scene.width,scene.height);ctx.restore();
 return true;
}
