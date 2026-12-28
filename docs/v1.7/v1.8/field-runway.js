// Shared rendering and layout for the road seen in chapter 2 and revisited for the final launch.
// The first encounter is an ordinary field. Only the final encounter can accelerate and launch.
export const STORY_RUNWAY=Object.freeze({height:448,width:1408,tile:256,shoulder:64,edge:1088,spawnX:160,spawnY:224});
const box=(type,x,y,w,h)=>({type,x,y,w,h,solid:true});
export function prepareRunwayApproach(scene){
 if(scene.name!=='シェルター外縁'||scene.userTiles||scene.targets.length!==2)return scene;
 const r=STORY_RUNWAY,targets=scene.targets.map((t,i)=>({...t,...(i===0?{x:r.edge-56,y:r.spawnY}:{x:704,y:304})}));
 const obstacles=[box('chasm',r.edge,0,r.width-r.edge,r.height),box('wall',0,0,r.edge,r.shoulder),box('wall',0,r.height-r.shoulder,r.edge,r.shoulder)];
 return {...scene,width:r.width,height:r.height,spawn:{x:r.spawnX,y:r.spawnY},route:targets.map(t=>[t.x,t.y]),targets,
  objects:obstacles,paths:[{x:64,y:128,w:r.edge-64,h:r.height-256}],enemies:[],
  world:{...scene.world,width:r.width,height:r.height,obstacles},runwayApproach:true};
}
export function paintRunwayTile(g,h=STORY_RUNWAY.height){
 const w=STORY_RUNWAY.tile,y=h/2;
 g.fillStyle='#161b30';g.fillRect(0,0,w,h);g.fillStyle='#586674';g.fillRect(0,64,w,h-128);
 g.fillStyle='#a2b4c4';g.fillRect(0,64,w,5);g.fillRect(0,h-69,w,5);
 for(let x=0;x<w;x+=64){g.fillStyle='#323f4d';g.fillRect(x,69,1,h-138);g.fillStyle='#d2edff';g.fillRect(x+8,y-2,32,4);}
}
export function paintRunwayApproach(c,scene){
 const edge=STORY_RUNWAY.edge,h=scene.height;
 // The same lane ends here. The far side is inaccessible until the story returns to the road.
 c.save();
 const depth=c.createLinearGradient(edge-16,0,edge+scene.width-edge,0);
 depth.addColorStop(0,'#373646');depth.addColorStop(.4,'#1a1d2b');depth.addColorStop(1,'#111525');
 c.fillStyle=depth;c.fillRect(edge,0,scene.width-edge,h);
 c.beginPath();c.moveTo(edge,0);
 for(let y=0;y<h;y+=16)c.lineTo(edge-4-(y*17%15),y);
 c.lineTo(edge,h);c.lineTo(edge+12,h);c.lineTo(edge+8,0);c.closePath();c.fillStyle='#a18c83';c.fill();
 for(let y=76;y<h-64;y+=32){
  c.fillStyle='#252a39';c.fillRect(edge+12,y,24+(y*13%31),4);
 }
 // Dandelions are shown only here, beside Rain, growing through cracks in the old pavement.
 for(const [x,y,k] of [[654,336,.89],[682,345,1.02],[721,330,1.12],[750,355,.90],[779,335,.78]]){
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

/* Ver.1.8: a dedicated, grounded high-speed slide. Art shares the field Mage's foot pivot. */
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
