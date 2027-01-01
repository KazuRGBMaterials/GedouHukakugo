// Chapter 10: snow-covered Kunlun approach gives way to the existing machine hideout.
// Geometry, collision, encounter order and chapter/save keys are deliberately unmodified.
const BOUNDARY=512;
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function ellipse(c,x,y,rx,ry,fill,rotation=0){c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fillStyle=fill;c.fill()}
function polygon(c,p,fill,stroke){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke()}}
function line(c,x,y,X,Y,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
export function prepareKunlunHideout(scene){
 if(scene?.name!=='増援の発生源へ'||scene.theme!=='machine'||scene.userTiles)return scene;
 scene.kunlunHideout=true;
 scene.terrainAt=(x,y)=>y>=BOUNDARY?'snow':'machine';
 return scene;
}
export function paintKunlunHideout(c,scene){
 if(!scene?.kunlunHideout)return false;
 const w=scene.width,h=scene.height,r=rng(w*991+h*31);
 if(h<=BOUNDARY+64)return false;
 c.save();
 try{
  // Reuse the original machine rendering in the north; repaint the snowy southern approach.
  c.beginPath();c.rect(0,BOUNDARY,w,h-BOUNDARY);c.clip();
  const snow=c.createLinearGradient(0,BOUNDARY,w*.28,h);
  snow.addColorStop(0,'#9baebd');snow.addColorStop(.43,'#dde6e9');snow.addColorStop(.79,'#cbdce5');snow.addColorStop(1,'#9aafc0');
  c.fillStyle=snow;c.fillRect(0,BOUNDARY,w,h-BOUNDARY);
  for(let i=0;i<Math.floor(w*(h-BOUNDARY)/950);i++){
   const x=r()*w,y=BOUNDARY+r()*(h-BOUNDARY),sz=8+r()*55;
   const g=c.createRadialGradient(x,y,0,x,y,sz);g.addColorStop(0,i%3===0?'#52789440':'#f9fcffb0');g.addColorStop(1,'#e0ecf300');
   ellipse(c,x,y,sz,sz*.24,g,-.12);
  }
  for(const a of scene.paths||[]){
   if(a.y+a.h<=BOUNDARY)continue;
   c.save();c.beginPath();c.rect(a.x,a.y,a.w,a.h);c.clip();
   c.fillStyle='#7193a52b';c.fillRect(a.x,a.y,a.w,a.h);
   for(let i=0;i<a.w*a.h/170;i++){const x=a.x+3+r()*(a.w-6),y=a.y+3+r()*(a.h-6);ellipse(c,x,y,1+r()*3,.6+r(),'#55718c32',-.45);}
   c.restore();
  }
  for(let i=0;i<w*(h-BOUNDARY)/68;i++){
   const x=r()*w,y=BOUNDARY+r()*(h-BOUNDARY);ellipse(c,x,y,.4+r()*1.4,.2+r()*.6,i%3?'#f8fcff63':'#42637a30',-.2);
  }
  // Snow-coated angular boulders in exactly the authored positions. No added collision.
  function boulder(x,y,s){
   ellipse(c,x+s*.49,y+s*.72,s*.50,s*.21,'#49627c68',-.08);
   const p=[[x+s*.04,y+s*.69],[x+s*.12,y+s*.37],[x+s*.39,y+s*.12],[x+s*.71,y+s*.25],[x+s*.95,y+s*.62],[x+s*.73,y+s*.79],[x+s*.20,y+s*.83]];
   polygon(c,p,'#526577','#354a62');
   polygon(c,[p[1],p[2],p[3],[x+s*.65,y+s*.42],[x+s*.46,y+s*.40],[x+s*.27,y+s*.57]],'#edf6f8','#d5e8ef');
   polygon(c,[p[0],[x+s*.27,y+s*.57],[x+s*.46,y+s*.40],p[5],p[6]],'#91a7ba');
   polygon(c,[p[3],p[4],p[5],[x+s*.46,y+s*.40],[x+s*.65,y+s*.42]],'#788da1');
   line(c,x+s*.15,y+s*.70,x+s*.34,y+s*.63,'#d8e6ef80');
  }
  for(const o of scene.objects||[]){
   if(o.y+o.h<=BOUNDARY)continue;
   if(!['rubble','rock','column','splitrock','remains'].includes(o.type))continue;
   const cols=Math.ceil(o.w/40),rows=Math.ceil(o.h/41);
   c.save();c.beginPath();c.rect(o.x,o.y,o.w,o.h);c.clip();
   for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const s=29+r()*25;boulder(o.x+x*o.w/cols+(r()-.5)*9,o.y+y*o.h/rows+(r()-.5)*9,s);}
   c.restore();
  }
  for(const t of scene.targets||[])if(t.y>=BOUNDARY&&t.type==='rubble')boulder(t.x-19,t.y-19,38);
  // Buried alloy sill makes the outdoor-to-interior border legible.
  c.fillStyle='#263846';c.fillRect(0,BOUNDARY,w,8);
  c.fillStyle='#9caebb';c.fillRect(0,BOUNDARY+8,w,3);
  for(let x=0;x<w;x+=48){
   c.fillStyle='#506470';c.fillRect(x+4,BOUNDARY+2,36,4);
   c.fillStyle='#dde8ed';c.fillRect(x+3,BOUNDARY+10,8,1.6);
  }
  for(let i=0;i<110;i++){const x=r()*w,y=BOUNDARY+11+r()*23;ellipse(c,x,y,4+r()*14,1+r()*3,'#ddebf2a0',-.08)}
 }finally{c.restore()}
 return true;
}
