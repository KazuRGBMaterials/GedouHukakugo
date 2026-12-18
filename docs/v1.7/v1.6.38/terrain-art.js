// Original, deterministic top-down terrain rendering. Purely presentation.
// Textures are generated once per battle page, shared by all tiles, and never affect collision.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const mix=(a,b,t)=>a+(b-a)*t;
function random(seed) {
  let x=seed>>>0;
  return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
}
function noiseLayer(cells,seed) {
  const rand=random(seed), values=Float32Array.from({length:(cells+1)*(cells+1)},rand);
  return (u,v)=>{
    const x=clamp(u*cells,0,cells-.00001),y=clamp(v*cells,0,cells-.00001);
    const ix=x|0,iy=y|0,fx=x-ix,fy=y-iy;
    const tx=fx*fx*(3-2*fx),ty=fy*fy*(3-2*fy),i=iy*(cells+1)+ix;
    return mix(mix(values[i],values[i+1],tx),mix(values[i+cells+1],values[i+cells+2],tx),ty);
  };
}
function polygon(ctx,points) {
  ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.closePath();
}
function color(r,g,b){return `rgb(${r|0},${g|0},${b|0})`;}
export function paintTerrainTexture(canvas,type) {
  const W=canvas.width,H=canvas.height,ctx=canvas.getContext('2d');
  if(!ctx)return false;
  const idx={grass:1,ruins:2,rubble:3}[type]??1;
  const rand=random(9000+idx*173),n1=noiseLayer(5,idx+10),n2=noiseLayer(19,idx+40),n3=noiseLayer(64,idx+80);
  const im=ctx.createImageData(W,H),d=im.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const u=x/W,v=y/H,a=n1(u,v),b=n2(u,v),c=n3(u,v);
    const shade=(a-.5)*30+(b-.5)*19+(c-.5)*14+(rand()-.5)*9;
    const grass=clamp((a-.25)*1.75,0,1);
    const col=type==='grass'?[mix(91,48,grass),mix(89,82,grass),mix(53,44,grass)]:type==='ruins'?[87,89,78]:[103,91,68];
    const i=(y*W+x)*4; d[i]=clamp(col[0]+shade,0,255);d[i+1]=clamp(col[1]+shade,0,255);d[i+2]=clamp(col[2]+shade*.86,0,255);d[i+3]=255;
  }
  ctx.putImageData(im,0,0);
  const scale=W/512;
  ctx.save();ctx.scale(scale,scale);
  if(type==='grass'){
    for(let i=0;i<3500;i++){
      const x=rand()*512,y=rand()*512,rich=n1(x/512,y/512);
      if(rich<.26&&rand()<.8)continue;
      const l=1.6+rand()*4.5,rot=(rand()-.5)*3;
      ctx.strokeStyle=rand()<.55?'rgba(153,171,78,.24)':'rgba(14,36,23,.29)';
      ctx.lineWidth=.5+rand()*.6;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+rot,y-l*.65,x+rot*1.8,y-l);ctx.stroke();
      if(i%83===0){
        ctx.fillStyle='rgba(190,180,112,.27)';ctx.beginPath();ctx.arc(x+2,y-1,.8,0,7);ctx.fill();
      }
    }
    for(let i=0;i<25;i++){
      const x=rand()*512,y=rand()*512,r=3+rand()*5;
      ctx.fillStyle='rgba(28,38,29,.32)';ctx.beginPath();ctx.ellipse(x+1,y+2,r,r*.38,rand()*3,0,7);ctx.fill();
      ctx.fillStyle='rgba(137,137,100,.35)';ctx.beginPath();ctx.ellipse(x,y,r*.66,r*.42,rand()*3,0,7);ctx.fill();
    }
  } else {
    const count=type==='ruins'?42:100;
    // Irregular scattered stones with soft contact shadows and a sunlit edge.
    for(let i=0;i<count;i++){
      const x=rand()*512,y=rand()*512;
      const rx=type==='ruins'?12+rand()*37:2+rand()*10;
      const ry=rx*(.43+rand()*.42),angle=rand()*Math.PI, pts=[];
      for(let k=0;k<7;k++){
        const a=k*2*Math.PI/7,r=.78+rand()*.31;
        const px=Math.cos(a)*rx*r,py=Math.sin(a)*ry*r;
        pts.push([x+px*Math.cos(angle)-py*Math.sin(angle),y+px*Math.sin(angle)+py*Math.cos(angle)]);
      }
      polygon(ctx,pts.map(([a,b])=>[a+1.8,b+2.5]));ctx.fillStyle='rgba(20,24,20,.28)';ctx.fill();
      const light=rand()*30-15;
      polygon(ctx,pts);
      const gradient=ctx.createLinearGradient(x-rx,y-ry,x+rx,y+ry);
      gradient.addColorStop(0,color(150+light,148+light,130+light));
      gradient.addColorStop(.52,color(115+light,115+light,102+light));
      gradient.addColorStop(1,color(88+light,86+light,77+light));
      ctx.fillStyle=gradient;ctx.fill();
      ctx.lineWidth=type==='ruins'?1.05:.6;ctx.strokeStyle='rgba(198,198,167,.25)';
      ctx.beginPath();ctx.moveTo(...pts[4]);ctx.lineTo(...pts[5]);ctx.lineTo(...pts[6]);ctx.stroke();
      if(type==='ruins'&&rx>24&&rand()<.66){
        ctx.strokeStyle='rgba(37,45,35,.35)'; ctx.lineWidth=.85;
        ctx.beginPath();ctx.moveTo(x-rx*.38,y-ry*.4);ctx.lineTo(x-rx*.13,y+ry*.04);ctx.lineTo(x+rx*.22,y-ry*.07);ctx.lineTo(x+rx*.42,y+ry*.27);ctx.stroke();
      }
    }
    for(let i=0;i<1300;i++){
      const x=rand()*512,y=rand()*512;
      ctx.fillStyle=rand()<.5?'rgba(41,46,31,.14)':'rgba(206,198,163,.12)';ctx.fillRect(x,y,.8+rand()*1.4,.7);
    }
  }
  // Soft environmental light, not a grid-tile highlight.
  const light=ctx.createRadialGradient(112,70,10,225,230,410);
  light.addColorStop(0,'rgba(250,225,159,.075)');light.addColorStop(.58,'rgba(85,107,74,0)');light.addColorStop(1,'rgba(7,17,17,.20)');
  ctx.fillStyle=light;ctx.fillRect(0,0,512,512);
  ctx.restore();return true;
}
function installProceduralTerrain(doc) {
  try {
    if(!doc?.documentElement||doc.documentElement.dataset.terrainArt==='ready')return false;
    for(const type of ['grass','ruins','rubble']){
      const c=doc.createElement('canvas');c.width=c.height=512;
      if(!paintTerrainTexture(c,type))return false;
      doc.documentElement.style.setProperty('--terrain-'+type,`url("${c.toDataURL('image/png')}")`);
    }
    doc.documentElement.dataset.terrainArt='ready';return true;
  } catch {return false;} // original static textures remain if Canvas is unavailable
}

// The high-resolution art is optional. Missing or unsupported images use the exact previous renderer.
export const TERRAIN_ASSETS=Object.freeze(Object.fromEntries(["grass","ruins","rubble","high"].map(type=>[type,new URL("./terrain-assets/"+type+".webp",import.meta.url).href])));
export async function installTerrainArt(doc) {
  if(!doc?.documentElement)return false;
  if(doc.documentElement.dataset.terrainArt==="ready"||doc.documentElement.dataset.terrainArt==="hd")return false;
  try {
    const images=await Promise.all(Object.entries(TERRAIN_ASSETS).map(([type,url])=>new Promise((resolve,reject)=>{
      const im=doc.createElement("img");
      im.onload=()=>im.naturalWidth>0?resolve([type,url]):reject(Error("empty terrain image"));
      im.onerror=()=>reject(Error("terrain image unavailable"));
      im.src=url;
    })));
    for(const [type,url] of images)doc.documentElement.style.setProperty("--terrain-"+type,'url("'+url+'")');
    doc.documentElement.dataset.terrainArt="hd";
    return true;
  } catch {return installProceduralTerrain(doc);}
}
