// v1.6.17: optional stage presentation adapter. No game state or input writes.
const ART=Object.freeze({
 "メイジ":{file:"event-mage.js",facing:-1},
 "ロザ":{file:"event-roza.js",facing:1}
});
const ROOT=new URL("../v1.5/",import.meta.url);
const loaded=new Map();
function loadSheet(name){
 if(loaded.has(name))return loaded.get(name);
 const spec=ART[name];
 const task=(async()=>{
  if(!spec)return null;
  const mod=await import(new URL(spec.file,ROOT).href);
  const im=new Image();im.src=mod.default;
  if(im.decode)await im.decode();else if(!im.complete)await new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject;});
  if(im.naturalWidth!==640||im.naturalHeight!==368)throw Error("Unexpected idle atlas dimensions");
  // The approved atlas must actually have transparent edges. Do not cover legacy art with an opaque sheet.
  const c=document.createElement("canvas");c.width=640;c.height=368;const ctx=c.getContext("2d",{willReadFrequently:true});
  if(!ctx)throw Error("Canvas unavailable");ctx.drawImage(im,0,0);
  const pixels=ctx.getImageData(0,0,640,368).data;
  let clear=0,total=0;
  for(let frame=0;frame<8;frame++){const x=(frame%4)*160,y=Math.floor(frame/4)*184;for(let j=0;j<184;j+=4)for(const i of [0,1,158,159]){total++;if(pixels[((y+j)*640+x+i)*4+3]<32)clear++;}}
  if(clear/total<.6)throw Error("Atlas has insufficient transparent margin");
  return {src:mod.default,facing:spec.facing};
 })().catch(e=>{console.warn("Optional actor sheet",name,e);return null});
 loaded.set(name,task);return task;
}
// One continuous painted-style street, independent of the navigable grid.
export function streetArtwork(seed=7149){
 let state=seed>>>0;const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 const f=n=>Math.round(n*10)/10,range=(a,b)=>a+(b-a)*rnd();
 const poly=(pts,fill,stroke="none",sw=1)=>'<polygon points="'+pts.map(p=>f(p[0])+","+f(p[1])).join(" ")+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 960"><defs><linearGradient id="road" x2=".28" y2="1"><stop stop-color="#465057"/><stop offset=".48" stop-color="#323d46"/><stop offset="1" stop-color="#202b33"/></linearGradient><linearGradient id="side" x2="1" y2=".9"><stop stop-color="#5c625f"/><stop offset=".5" stop-color="#394349"/><stop offset="1" stop-color="#283139"/></linearGradient><radialGradient id="light" cx=".18" cy=".10" r=".85"><stop stop-color="#d8b77d" stop-opacity=".27"/><stop offset=".55" stop-color="#8b8172" stop-opacity=".07"/><stop offset="1" stop-color="#172e41" stop-opacity=".25"/></radialGradient><radialGradient id="pool"><stop stop-color="#9cb4bd" stop-opacity=".45"/><stop offset=".65" stop-color="#526c7b" stop-opacity=".48"/><stop offset="1" stop-color="#142733" stop-opacity=".55"/></radialGradient><filter id="blur"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="960" height="960" fill="url(#road)"/>';
 // Pavement slabs, gutters and side masonry. No object is a gameplay obstruction.
 for(const side of [0,1]){const x=side===0?0:810;s+='<rect x="'+x+'" width="150" height="960" fill="url(#side)"/>';
  for(let y=-70;y<960;y+=73)for(let col=0;col<2;col++){const xx=x+col*74,yy=y+(col%2)*26;const colr=["#535a5b","#424d52","#5b605e","#48545a"][Math.floor(rnd()*4)];s+=poly([[xx+2,yy+2],[xx+71,yy+1],[xx+73,yy+70],[xx+1,yy+72]],colr,"#222e35",2);s+='<path d="M'+f(xx+4)+' '+f(yy+5)+'h63" stroke="#9ba7a0" opacity=".26" stroke-width="1.6"/>';}
  const c=side===0?150:794;s+='<rect x="'+c+'" width="16" height="960" fill="#17242d"/><path d="M'+(c+1)+' 0V960" stroke="#909995" stroke-width="3" opacity=".5"/><path d="M'+(c+13)+' 0V960" stroke="#090f16" stroke-width="3" opacity=".6"/>';
 }
 // Aggregate texture and small light-catching chips.
 for(let i=0;i<2400;i++){const x=range(0,960),y=range(0,960),r=range(.3,2.1);s+='<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+(i%4===0?"#abb3ad":"#101b24")+'" opacity="'+f(range(.10,.24))+'"/>';}
 // Faded road markings, divided into chipped sections.
 for(let y=28;y<960;y+=157){s+=poly([[471,y],[489,y+1],[488,y+90],[473,y+93]],"#a49b75");for(let j=0;j<12;j++){const xx=range(471,486),yy=range(y,y+91);s+='<rect x="'+f(xx)+'" y="'+f(yy)+'" width="'+f(range(2,8))+'" height="'+f(range(1,7))+'" fill="#39444a" opacity=".8"/>';}}
 // Cracks branching through the asphalt.
 for(let i=0;i<31;i++){let x=range(170,790),y=range(0,960);let d="M"+f(x)+" "+f(y);for(let j=0;j<4;j++){x+=range(-35,35);y+=range(8,33);d+="L"+f(x)+" "+f(y);}s+='<path d="'+d+'" fill="none" stroke="#151f27" stroke-width="'+f(range(1,2.8))+'" opacity=".65"/>';}
 // Damp patches and puddles reflect the overcast sky.
 for(let i=0;i<9;i++){const x=range(185,775),y=range(60,900),rx=range(25,75),ry=range(12,28);s+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(rx)+'" ry="'+f(ry)+'" fill="url(#pool)" opacity=".54"/><path d="M'+f(x-rx*.66)+' '+f(y-2)+'q'+f(rx*.5)+' -4 '+f(rx*1.2)+' 0" stroke="#c2d2ce" opacity=".2" fill="none"/>';}
 // Rubble lies at the road edges: silhouettes, fractured faces and highlight facets.
 for(let i=0;i<105;i++){const left=i%2===0,x=left?range(18,179):range(781,942),y=range(10,950),w=range(5,24),h=range(4,16);s+='<ellipse cx="'+f(x+3)+'" cy="'+f(y+4)+'" rx="'+f(w*.7)+'" ry="'+f(h*.5)+'" fill="#071019" opacity=".45"/>'+poly([[x-w*.6,y],[x-w*.35,y-h],[x+w*.4,y-h*.8],[x+w*.65,y-h*.12],[x+w*.18,y+h*.35]],i%3===0?"#7b8079":"#505a5d","#252e33",.9)+poly([[x-w*.35,y-h],[x+w*.4,y-h*.8],[x+w*.18,y-h*.15],[x-w*.6,y]],"#818982");}
 // Broken architectural shadows are painted into the edges, not collision geometry.
 s+='<g opacity=".39" filter="url(#blur)" fill="#08111c"><path d="M0 0H156L315 260 216 322 0 158Z"/><path d="M960 285V676L684 812 632 714 812 483Z"/><path d="M0 702L226 872 181 960H0Z"/></g><rect width="960" height="960" fill="url(#light)"/></svg>';
 return "data:image/svg+xml,"+encodeURIComponent(s);
}
const STYLE=String.raw`
.hd-street .grid-board{background: #293743 var(--hd-street-image) center / 100% 100% no-repeat!important;box-shadow:0 0 0 1px #bcb5a075,0 0 20px #000a}
.hd-street .grid-board .grid-cell{background:transparent!important;border-color:#b8d0d13d!important;border-radius:0!important;box-shadow:inset 0 0 0 1px #101a2445!important}
.hd-street .grid-board .grid-cell::before{opacity:.12!important}
.hd-street .grid-board .grid-cell.grid-controlled::after{box-shadow:inset 0 0 0 2px #a8ffe8, inset 0 0 13px #42d4bb55!important}
.hd-street .grid-board .grid-cell.grid-aimed::after{box-shadow:inset 0 0 0 2px #ffdc8d, inset 0 0 12px #f1b65155!important}
.hd-street .grid-board .grid-cell.grid-danger::after{background:rgba(175,30,30,.48)!important}
.hd-street .grid-board .grid-cell .grid-cell-coord{background:#14232a99;color:#e2e9df}
.hd-street .grid-unit[data-hd-actor="true"] .grid-unit-sprite{background:none!important;overflow:visible!important;filter:drop-shadow(0 3px 2px #0009) drop-shadow(0 -1px .5px #c5dde37a)!important;scale:1!important}
.hd-street .grid-unit[data-hd-actor="true"] .grid-unit-sprite .sprite-part{visibility:hidden!important}
.hd-street .grid-unit[data-hd-actor="true"] .grid-unit-sprite::after{content:"";position:absolute;width:147%;aspect-ratio:160/184;left:-23.5%;bottom:-3%;background-image:var(--hd-atlas);background-size:400% 200%;background-repeat:no-repeat;background-position:0 0;transform:scaleX(var(--hd-flip,1));image-rendering:auto;pointer-events:none;animation:hd-actor-idle 1.6s steps(1,end) infinite}
.hd-street .grid-unit[data-hd-actor="true"][data-acting]:not([data-acting=""]) .grid-unit-sprite::after{animation-play-state:paused}
.hd-street .grid-unit[data-hd-actor="true"].grid-unit-down .grid-unit-sprite::after{animation-play-state:paused}
@keyframes hd-actor-idle{0%{background-position:0 0}12.5%{background-position:33.333% 0}25%{background-position:66.666% 0}37.5%{background-position:100% 0}50%{background-position:0 100%}62.5%{background-position:33.333% 100%}75%{background-position:66.666% 100%}87.5%,100%{background-position:100% 100%}}
@media(max-width:600px),(max-height:530px) and (pointer:coarse){.hd-street .grid-unit[data-hd-actor="true"] .grid-unit-sprite{scale:.78!important}}
@media(prefers-reduced-motion:reduce){.hd-street .grid-unit[data-hd-actor="true"] .grid-unit-sprite::after{animation:none}}
`;
export async function mountHDStage({host,units,actors}){
 if(!host||!units)return null;
 const doc=host.ownerDocument,style=doc.createElement("style");style.textContent=STYLE;doc.head.append(style);
 host.style.setProperty("--hd-street-image",'url("'+streetArtwork()+'")');host.classList.add("hd-street");
 const set=new Set(actors.filter(name=>ART[name])),sheets=new Map();
 const refresh=()=>{for(const unit of units.querySelectorAll(".grid-unit")){
  const sheet=sheets.get(unit.dataset.actor);if(!sheet)continue;
  unit.style.setProperty("--hd-atlas",'url("'+sheet.src+'")');
  const dir=Number(unit.dataset.hdFacing)||sheet.facing;
  unit.style.setProperty("--hd-flip",String(dir===sheet.facing?1:-1));unit.dataset.hdActor="true";
 }};
 for(const name of set){const sheet=await loadSheet(name);if(sheet){sheets.set(name,sheet);refresh();}}
 // Observe only data written by the established renderer. No per-frame DOM polling.
 const observer=new MutationObserver(refresh);observer.observe(units,{subtree:true,attributes:true,attributeFilter:["data-hd-facing","data-actor"]});
 return {refresh,dispose(){observer.disconnect();host.classList.remove("hd-street");style.remove();for(const unit of units.querySelectorAll("[data-hd-actor]")){delete unit.dataset.hdActor;unit.style.removeProperty("--hd-atlas");unit.style.removeProperty("--hd-flip");}}};
}
