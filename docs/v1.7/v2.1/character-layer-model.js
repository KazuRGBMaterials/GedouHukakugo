(function(g){'use strict';
const deck=Object.freeze({"rain-field-body.webp":{"body":"battle-body.webp","back":["battle-weapon-back.webp"],"front":["battle-weapon-front.webp"]},"rain-active-shot.webp":{"body":"shot-body.webp","front":["shot-weapon-front.webp"]},"active-chibi-victory-rain.webp":{"body":"victory-pose-1231.svg"},"roza-separated-body.webp":{"body":"roza-separated-body.webp","weapon":"roza-separated-weapon.webp"},"nameless-redrawn-stand.webp":{"body":"nameless-separated-body.webp","weapon":"nameless-separated-weapon.webp"},"nanashi-redrawn-stand.webp":{"body":"nanashi-separated-body.webp","weapon":"nanashi-separated-weapon.webp"},"active-chibi-kakuri.webp":{"body":"kakuri-separated-body.webp","front":["kakuri-separated-shield.webp","kakuri-separated-blade.webp"]},"hellor-separated-body-gun-actions.webp":{"body":"hellor-separated-body-gun-actions.webp","front":["hellor-separated-weapons.webp"]}});
const order=Object.freeze(['shadow','body','skin','eyes','clothes','hair','accessories','weaponBack','weapon','shield','weaponFront','motion','effect']);
const clamp=(v,a,b,initial)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):initial;
// An optional pose belongs to a layer, not to the whole character. Existing
// sheets without pose data keep their exact alignment and fallback behavior.
function pose(raw){const r=raw||{};return {x:clamp(r.x,-256,256,0),y:clamp(r.y,-256,256,0),scaleX:clamp(r.scaleX,.1,4,1),scaleY:clamp(r.scaleY,.1,4,1),angle:clamp(r.angle,-360,360,0),opacity:clamp(r.opacity,0,1,1)}}
function drawLayer(ctx,image,frame,x,y,w,h,raw){if(!raw){ctx.drawImage(image,frame.x,frame.y,frame.w,frame.h,x,y,w,h);return}const p=pose(raw);ctx.save();ctx.globalAlpha*=p.opacity;ctx.translate(x+w/2+p.x*w/frame.w,y+h/2+p.y*h/frame.h);ctx.rotate(p.angle*Math.PI/180);ctx.scale(p.scaleX,p.scaleY);ctx.drawImage(image,frame.x,frame.y,frame.w,frame.h,-w/2,-h/2,w,h);ctx.restore();}
// Keep the existing first three victory poses; the fourth is a dedicated ornament-free finishing pose.
const rainVictoryCache=new WeakMap();
function rainVictorySheet(im){
 if(im.naturalWidth!==512||im.naturalHeight!==128)return im;
 let sheet=rainVictoryCache.get(im);if(sheet)return sheet;
 sheet=document.createElement('canvas');sheet.width=512;sheet.height=128;
 const c=sheet.getContext('2d',{willReadFrequently:true});if(!c)return im;
 c.imageSmoothingEnabled=false;c.drawImage(im,0,0);
 let pix;try{pix=c.getImageData(0,0,512,128);}catch{return im;}const rgba=pix.data,source=rgba.slice();
 for(let i=0;i<3;i++){
  const [dx,dy]=[[0,0],[1,0],[-2,0],[-3,-1]][i],sx=i*128,axis=64+dx,keys=new Set(),gold=new Set();
  const index=(x,y)=>(y*512+sx+x)*4;
  for(let y=17+dy;y<35+dy;y++)for(let x=71+dx;x<85+dx;x++){
   let p=index(x,y),[r,g,b,a]=source.subarray(p,p+4);
   if(a>30&&r>g&&g>b&&r-b>20&&g>b*1.08)gold.add(y*128+x);
  }
  for(const k of gold){const x=k%128,y=Math.floor(k/128);
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){if(dx*dx+dy*dy>5)continue;
    if(source[index(x+dx,y+dy)+3]>15)keys.add((y+dy)*128+x+dx);
   }
  }
  for(const k of keys){const x=k%128,y=Math.floor(k/128),p=index(x,y),q=index(2*axis-1-x,y);
   let outer=-1;
   for(let u=Math.max(0,55+dx);u<Math.min(128,97+dx);u++){
    if(keys.has(y*128+u))continue;
    const [r,g,b,a]=source.subarray(index(u,y),index(u,y)+4);
    if(a>40&&b>r+12)outer=Math.max(outer,u);
   }
   if(y<24+dy&&x>outer+1)rgba.fill(0,p,p+4);else rgba.set(source.subarray(q,q+4),p);
   rgba.set(source.subarray(p,p+4),q);
  }
 }
 c.putImageData(pix,0,0);rainVictoryCache.set(im,sheet);return sheet;
}
function drawBody(ctx,image,frame,x,y,w,h){const source=rainVictorySheet(image);ctx.drawImage(source,frame.x,frame.y,frame.w,frame.h,x,y,w,h);}
function assets(){return Object.entries(deck).map(([file,d])=>({id:'layer-'+file,label:file,frameSource:file,body:d.body,weaponBack:d.back||[],weaponFront:d.front||[],weapon:d.weapon||null,basePath:'rain-bun/',format:'existing atlas parts'}))}
g.GedouCharacterLayers=Object.freeze({deck,order,pose,drawLayer,drawBody,assets});
})(globalThis);
