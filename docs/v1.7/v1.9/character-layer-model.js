(function(g){'use strict';
const deck=Object.freeze({"rain-field-body.webp":{"body":"battle-body.webp","back":["battle-weapon-back.webp"],"front":["battle-weapon-front.webp"]},"rain-active-shot.webp":{"body":"shot-body.webp","front":["shot-weapon-front.webp"]},"active-chibi-victory-rain.webp":{"body":"victory-pose-1229.webp"},"roza-separated-body.webp":{"body":"roza-separated-body.webp","weapon":"roza-separated-weapon.webp"},"nameless-redrawn-stand.webp":{"body":"nameless-separated-body.webp","weapon":"nameless-separated-weapon.webp"},"nanashi-redrawn-stand.webp":{"body":"nanashi-separated-body.webp","weapon":"nanashi-separated-weapon.webp"},"active-chibi-kakuri.webp":{"body":"kakuri-separated-body.webp","front":["kakuri-separated-shield.webp","kakuri-separated-blade.webp"]},"hellor-separated-body-gun-actions.webp":{"body":"hellor-separated-body-gun-actions.webp","front":["hellor-separated-weapons.webp"]}});
const order=Object.freeze(['shadow','body','skin','eyes','clothes','hair','accessories','weaponBack','weapon','shield','weaponFront','motion','effect']);
const clamp=(v,a,b,initial)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):initial;
// An optional pose belongs to a layer, not to the whole character. Existing
// sheets without pose data keep their exact alignment and fallback behavior.
function pose(raw){const r=raw||{};return {x:clamp(r.x,-256,256,0),y:clamp(r.y,-256,256,0),scaleX:clamp(r.scaleX,.1,4,1),scaleY:clamp(r.scaleY,.1,4,1),angle:clamp(r.angle,-360,360,0),opacity:clamp(r.opacity,0,1,1)}}
function drawLayer(ctx,image,frame,x,y,w,h,raw){if(!raw){ctx.drawImage(image,frame.x,frame.y,frame.w,frame.h,x,y,w,h);return}const p=pose(raw);ctx.save();ctx.globalAlpha*=p.opacity;ctx.translate(x+w/2+p.x*w/frame.w,y+h/2+p.y*h/frame.h);ctx.rotate(p.angle*Math.PI/180);ctx.scale(p.scaleX,p.scaleY);ctx.drawImage(image,frame.x,frame.y,frame.w,frame.h,-w/2,-h/2,w,h);ctx.restore();}
// Preserve the four approved victory poses; only the gold pin region is reflected.
const rainVictoryCache=new WeakMap(),rainVictoryPin=[[76,18],[80,18],[83,23],[83,29],[81,32],[77,34],[73,32],[72,28],[74,24]];
function rainVictorySheet(im){
 if(im.naturalWidth!==512||im.naturalHeight!==128)return im;
 let sheet=rainVictoryCache.get(im);if(sheet)return sheet;
 sheet=document.createElement('canvas');sheet.width=512;sheet.height=128;
 const c=sheet.getContext('2d');if(!c)return im;
 c.imageSmoothingEnabled=false;c.drawImage(im,0,0);
 for(let i=0;i<4;i++){
  const [dx,dy]=[[0,0],[1,0],[-2,0],[-3,-1]][i],sx=i*128;
  const mask=()=>{c.beginPath();for(const [j,[x,y]] of rainVictoryPin.entries())j?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy);c.closePath();c.clip()};
  c.save();c.translate(sx,0);
  c.save();mask();c.clearRect(0,0,128,128);c.translate(128+2*dx,0);c.scale(-1,1);c.drawImage(im,sx,0,128,128,0,0,128,128);c.restore();
  c.save();c.translate(128+2*dx,0);c.scale(-1,1);mask();c.drawImage(im,sx,0,128,128,0,0,128,128);c.restore();c.restore();
 }
 rainVictoryCache.set(im,sheet);return sheet;
}
function drawBody(ctx,image,frame,x,y,w,h){const source=rainVictorySheet(image);ctx.drawImage(source,frame.x,frame.y,frame.w,frame.h,x,y,w,h);}
function assets(){return Object.entries(deck).map(([file,d])=>({id:'layer-'+file,label:file,frameSource:file,body:d.body,weaponBack:d.back||[],weaponFront:d.front||[],weapon:d.weapon||null,basePath:'rain-bun/',format:'existing atlas parts'}))}
g.GedouCharacterLayers=Object.freeze({deck,order,pose,drawLayer,drawBody,assets});
})(globalThis);
