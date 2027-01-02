// Shared rendering and layout for the road seen in chapter 2 and revisited for the final launch.
// The first encounter is an ordinary field. Only the final encounter can accelerate and launch.
export const STORY_RUNWAY=Object.freeze({height:448,width:1408,tile:256,shoulder:64,edge:1088,farEdge:1340,spawnX:160,spawnY:224});
const box=(type,x,y,w,h)=>({type,x,y,w,h,solid:true});
// Each completed group of story events reveals another stretch. Revisit uses the
// live story chapter rather than the historical destination's chapter number.
export const RUNWAY_PROGRESS_CHAPTERS=Object.freeze([5,8,10]);
export const RUNWAY_PROGRESS_EDGES=Object.freeze([1088,1856,2880,4416]);
export function runwayApproachProgress(context={}){
 const chapter=Number(context.revisit?context.revisitContext?.c??context.c:context.c)||0;
 const stage=RUNWAY_PROGRESS_CHAPTERS.filter(c=>chapter>=c).length;
 const edge=RUNWAY_PROGRESS_EDGES[stage],extra=edge-STORY_RUNWAY.edge;
 return Object.freeze({...STORY_RUNWAY,stage,edge,width:STORY_RUNWAY.width+extra,farEdge:STORY_RUNWAY.farEdge+extra});
}
export function prepareRunwayApproach(scene,context={}){
 if(scene.name!=='シェルター外縁'||scene.userTiles||scene.targets.length!==2)return scene;
 const r=runwayApproachProgress(context),targets=scene.targets.map((t,i)=>({...t,...(i===0?{x:r.edge-176,y:r.spawnY}:{x:704,y:304})}));
 const obstacles=[box('chasm',r.edge,0,r.width-r.edge,r.height),box('wall',0,0,r.edge,r.shoulder),box('wall',0,r.height-r.shoulder,r.edge,r.shoulder)];
 return {...scene,width:r.width,height:r.height,spawn:{x:r.spawnX,y:r.spawnY},route:targets.map(t=>[t.x,t.y]),targets,
  objects:obstacles,paths:[{x:64,y:128,w:r.edge-64,h:r.height-256}],enemies:[],
  world:{...scene.world,width:r.width,height:r.height,obstacles,fissure:{edge:r.edge,farEdge:r.farEdge}},runwayApproach:true,runwayProgress:r.stage,runwayEdge:r.edge};
}
export function paintRunwayTile(g,h=STORY_RUNWAY.height){
 const w=STORY_RUNWAY.tile,y=h/2;
 g.fillStyle='#373039';g.fillRect(0,0,w,h);
 const surface=g.createLinearGradient(0,64,0,h-64);surface.addColorStop(0,'#4e4544');surface.addColorStop(.49,'#625a57');surface.addColorStop(1,'#4a4548');g.fillStyle=surface;g.fillRect(0,64,w,h-128);
 let seed=9321;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let j=0;j<1050;j++){const x=Math.floor(rnd()*w),yy=Math.floor(rnd()*h),a=.07+rnd()*.16;g.fillStyle=yy<64||yy>h-64?'rgba(175,140,106,'+a+')':(j%2?'rgba(18,19,26,'+a+')':'rgba(192,168,144,'+a+')');g.fillRect(x,yy,1+rnd()*3,1+rnd()*2);}
 g.fillStyle='#ad9990';g.fillRect(0,64,w,3);g.fillRect(0,h-67,w,3);
 for(let x=0;x<w;x+=64){g.fillStyle='#b6aaa0';g.fillRect(x+8,y-2,32,3);}
 for(let j=0;j<8;j++){let x=rnd()*w,yy=68+rnd()*(h-136);g.beginPath();g.moveTo(x,yy);g.lineTo(x+9,yy+5);g.lineTo(x+15,yy-3);g.lineTo(x+23,yy+12);g.strokeStyle='#27242b8c';g.lineWidth=.9;g.stroke();}
}
const runwayApproachArt=new WeakMap();
export function paintRunwayApproach(c,scene){
 if(typeof document==='undefined'){drawRunwayApproach(c,scene);return;}
 let layer=runwayApproachArt.get(scene);
 if(!layer){layer=document.createElement('canvas');layer.width=scene.width;layer.height=scene.height;drawRunwayApproach(layer.getContext('2d'),scene);runwayApproachArt.set(scene,layer);}
 c.drawImage(layer,0,0);
}
function drawRunwayApproach(c,scene){
 const edge=scene.world?.fissure?.edge??STORY_RUNWAY.edge,h=scene.height;
 const farEdge=scene.world?.fissure?.farEdge??STORY_RUNWAY.farEdge;
 // The same lane ends here. The far side is inaccessible until the story returns to the road.
 c.save();
 const depth=c.createLinearGradient(edge-16,0,scene.width,0);
 depth.addColorStop(0,'#403c49');depth.addColorStop(.36,'#211e2b');depth.addColorStop(1,'#292730');
 c.fillStyle=depth;c.fillRect(edge,0,scene.width-edge,h);
 // Like the cinematic, the continuation is visible on separated mesas, but is NOT traversable.
 const drawMesa=(left,right,light)=>{
  if(right<=left)return;
  c.save();
  const cliff=c.createLinearGradient(left-12,0,left+24,0);cliff.addColorStop(0,'#181721');cliff.addColorStop(.75,'#5e4b48');cliff.addColorStop(1,'#6d5950');c.fillStyle=cliff;
  c.beginPath();c.moveTo(left-10,0);for(let yy=0;yy<h;yy+=15)c.lineTo(left-10+(yy*17%9),yy);c.lineTo(left-10,h);c.lineTo(left+25,h);c.lineTo(left+25,0);c.closePath();c.fill();
  c.beginPath();c.moveTo(left+8,0);for(let yy=0;yy<h;yy+=14)c.lineTo(left+5+((yy*19)%12),yy);c.lineTo(left+8,h);c.lineTo(right-4,h);
  for(let yy=h;yy>=0;yy-=17)c.lineTo(right-4-((yy*11)%9),yy);c.lineTo(right-4,0);c.closePath();c.clip();
  c.fillStyle='#63534a';c.fillRect(left,0,right-left,h);
  c.fillStyle=light?'#68605b':'#524b4c';c.fillRect(left,64,right-left,h-128);
  c.fillStyle='#b0a096';c.fillRect(left,64,right-left,3);c.fillRect(left,h-67,right-left,3);
  const mid=h/2;for(let x=Math.ceil(left/64)*64-64;x<right;x+=64)c.fillRect(x+8,mid-2,32,3);
  let seed=Math.floor(left);const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<90;i++){const x=left+rnd()*(right-left),yy=rnd()*h;c.fillStyle=i%2?'#28222a55':'#b39a7955';c.fillRect(x,yy,1+rnd()*4,1+rnd()*3);}
  c.restore();
 };
 // A single distant bank: no stepping-stone islands in the abyss.
 drawMesa(farEdge,scene.width+5,false);
 // The seams show where new portions of the road formed since an earlier visit.
 // They are scenery, never additional obstacles or stepping stones across the gap.
 for(let k=0;k<(scene.runwayProgress??0);k++){
  const seam=RUNWAY_PROGRESS_EDGES[k];
  c.save();c.strokeStyle='#c6a98788';c.lineWidth=2;c.setLineDash([9,8]);c.beginPath();c.moveTo(seam,64);c.lineTo(seam,h-64);c.stroke();c.restore();
 }
 // A distant almost imperceptible point, not a destination marker.
 c.save();const gl=c.createRadialGradient(scene.width-8,h/2,0,scene.width-8,h/2,13);gl.addColorStop(0,'#bcd9ffb3');gl.addColorStop(1,'#bcd9ff00');c.fillStyle=gl;c.fillRect(scene.width-22,h/2-14,25,28);c.restore();
 c.beginPath();c.moveTo(edge,0);
 for(let y=0;y<h;y+=16)c.lineTo(edge-4-(y*17%15),y);
 c.lineTo(edge,h);c.lineTo(edge+12,h);c.lineTo(edge+8,0);c.closePath();c.fillStyle='#a18c83';c.fill();
 for(let y=76;y<h-64;y+=32){
  c.fillStyle='#252a39';c.fillRect(edge+12,y,24+(y*13%31),4);
 }
 // Broken-road edge markings, only on the safe bank.
 c.save();c.fillStyle='#e1c082';for(let y=72;y<h-70;y+=18)c.fillRect(edge-20,y,3,8);c.font='bold 10px system-ui';c.textAlign='right';c.fillText('危険・深い亀裂',edge-25,80);c.restore();
 // Dandelions are shown only here, beside Rain, growing through cracks in the old pavement.
 for(const [x,y,k] of [[654,336,.43],[682,345,.49],[721,330,.54],[750,355,.45],[779,335,.40]]){
  c.save();c.translate(x,y);c.scale(k,k);
  // Asphalt fissure, base shadow and toothed rosette.
  c.strokeStyle='#303940';c.lineWidth=1.1;c.beginPath();c.moveTo(-18,6);c.lineTo(-7,2);c.lineTo(0,3);c.lineTo(10,0);c.lineTo(19,5);c.stroke();
  c.fillStyle='#142b2359';c.beginPath();c.ellipse(0,2,15,5,0,0,Math.PI*2);c.fill();
  for(let j=0;j<7;j++){
   const angle=j*2*Math.PI/7+.17,L=j%2?13:16;
   c.save();c.rotate(angle);
   c.beginPath();c.moveTo(0,0);c.lineTo(3,-4);c.lineTo(6,-5);c.lineTo(3,-8);c.lineTo(5,-10);c.lineTo(1,-11);c.lineTo(0,-L);c.lineTo(-3,-11);c.lineTo(-5,-10);c.lineTo(-3,-7);c.lineTo(-6,-5);c.lineTo(-2,-4);c.closePath();
   c.fillStyle=j%2?'#668d49':'#3e713b';c.fill();c.strokeStyle='#254f31';c.lineWidth=.55;c.stroke();
   c.strokeStyle='#a1b46b';c.lineWidth=.55;c.beginPath();c.moveTo(0,0);c.lineTo(0,-L+2);c.stroke();c.restore();
  }
  // Upright green stem and a layered golden composite flower.
  c.lineCap='round';c.strokeStyle='#274d35';c.lineWidth=2.6;c.beginPath();c.moveTo(0,1);c.quadraticCurveTo(-1,-11,3,-23);c.stroke();
  c.strokeStyle='#86a55a';c.lineWidth=1.1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-1,-11,3,-22);c.stroke();
  c.save();c.translate(3,-23);
  c.fillStyle='#80591b';c.beginPath();c.ellipse(0,1,9,7,0,0,Math.PI*2);c.fill();
  for(let j=0;j<16;j++){const q=j*Math.PI/8;c.strokeStyle=j%2?'#ffc23d':'#e6a724';c.lineWidth=2.4;c.beginPath();c.moveTo(Math.cos(q)*2,Math.sin(q)*1.6);c.lineTo(Math.cos(q)*8.8,Math.sin(q)*6.8);c.stroke();}
  for(let j=0;j<12;j++){const q=(j+.5)*Math.PI/6;c.strokeStyle=j%2?'#fff17c':'#ffd447';c.lineWidth=1.8;c.beginPath();c.moveTo(Math.cos(q),Math.sin(q));c.lineTo(Math.cos(q)*5.8,Math.sin(q)*4.5);c.stroke();}
  c.fillStyle='#f5c935';c.beginPath();c.ellipse(0,0,2.5,2,0,0,Math.PI*2);c.fill();c.restore();c.restore();
 }
 c.restore();
}

/* Ver.2.1: a dedicated, grounded high-speed slide. Art shares the field Mage's foot pivot. */
export function runwayGlideFrame(speed){
 const ratio=Math.max(0,Math.min(1,Number(speed)/1800||0));
 return ratio<.45?-1:ratio<.56?0:ratio<.78?1:2;
}
export function createRunwayGlide(win=window){
 const art=new win.Image();art.decoding='async';
 art.src=new URL('./story-assets/mage-runway-glide-1227.webp',import.meta.url).href;
 function draw(ctx,player,height,footOffset){
  const frame=runwayGlideFrame(player.runwayGlideSpeed);
  if(frame<0||player.runwayGone||!art.complete||art.naturalWidth!==384||art.naturalHeight!==128)return false;
  const scale=height/45*49.5/105;
  ctx.save();
  try{
   ctx.imageSmoothingEnabled=false;
   ctx.drawImage(art,frame*128,0,128,128,player.x-64*scale,player.y+footOffset-112*scale,128*scale,128*scale);
   return true;
  }finally{ctx.restore();}
 }
 return Object.freeze({draw});
}
