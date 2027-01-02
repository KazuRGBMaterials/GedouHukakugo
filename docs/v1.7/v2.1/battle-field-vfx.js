/* Board-space combat presentation. Never changes combat rules, hit points or action clocks. */
(function(global){
'use strict';
const clamp=v=>Math.max(0,Math.min(1,v)),TAU=Math.PI*2;
const valid=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const point=p=>({x:p.x,y:p.y,span:p.span||1});
const dedupe=xs=>[...new Map((xs||[]).filter(valid).map(p=>[p.x+','+p.y,point(p)])).values()];
function kind(actor,id,spec={}){
 const n=String(spec.name||'');
 if(spec.wheelStage==='roll')return 'magicWheel';
 if(spec.wheelStage==='blast')return 'magicWheelBlast';
 if(spec.inventoryBlast==="grenadeThrow")return 'grenadeThrow';
 if(spec.inventoryBlast==="grenadeItem")return 'flame';
 if(spec.inventoryBlast==="splashItem")return 'light';
 if((actor==='レイン'&&id==='heavy')||id==='magePierce'||/灼紅閃|レーザー|コアショット|十二星の奔流|光線/.test(n))return 'beam';
 if(actor==='那由多'&&(/九煉宝燈/.test(n)))return 'vortex';
 if(spec.nayutaEmbers||spec.nayutaPalm||spec.area==='fox'||spec.area==='mageFan'||/火炎|灼紅砲|狐火|炎|紅蓮掌|キャンドル/.test(n))return 'flame';
 if(spec.pattern==='giantSweep'||/剣|斬|居合|一閃|瞬命|刀|十三連/.test(n)||actor==='ロザ'||actor==='タチバナ'||actor==='ナナシ')return 'slash';
 if(/銃|射撃|砲撃|弾/.test(n)||actor==='レイン'||actor==='パッツェ')return 'bullet';
 if(spec.area==='ray'||spec.beams||/光|雷|魔法|闘気|磁力|衛星/.test(n)||actor==='アルゲノン')return 'light';
 if(id==='jumpSlash'||spec.centaurRush||spec.area==='mageRush')return 'rush';
 if(id==='fire')return 'flame';
 return 'strike';
}
function record(b,side,action,spec,targets,cells,coverage,tick,actor){
 const origin=action.patternOrigin||b.grid[side];if(!valid(origin))return;
 const targetCells=(targets||[]).flatMap(id=>{const p=b.grid[id];if(!valid(p))return [];return Array.from({length:(p.span||1)**2},(_,i)=>({x:p.x+i%(p.span||1),y:p.y+Math.floor(i/(p.span||1))}));});
 const k=kind(actor,action.commandId,spec);
 return {tick,side,id:action.commandId,kind:k,from:point(origin),cells:dedupe(coverage?cells:targetCells),targets:(targets||[]).slice(),name:String(spec.name||''),wide:!!coverage,beams:Math.min(6,spec.beams||1)};
}
function bind(playfield,board,getCells,isGray){
 const canvas=document.createElement('canvas');canvas.className='grid-field-vfx';canvas.setAttribute('aria-hidden','true');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;display:none';playfield.append(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return {play(){}};
 let current=null,last=-1,frame=0,events=[],started=0,pixelRatio=1,W=1,H=1;
 const reduced=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
 const palette={beam:['#ff492b','#ffbe67','#fff8d7'],bullet:['#d78329','#ffd16a','#fff4ca'],slash:['#36b9d4','#8fe8ff','#f8fdff'],strike:['#ff8d36','#ffd085','#fff2cf'],rush:['#d78a52','#ffce79','#fff4d7'],flame:['#ff4b14','#ffad38','#fff4ae'],vortex:['#ff4d13','#ffad38','#fff4b2'],light:['#827aff','#bfeaff','#fbffff']};
 const colors=k=>isGray()?['#969696','#d2d2d2','#fff']:palette[k]||palette.strike;
 function resize(){
  W=Math.max(1,playfield.clientWidth);H=Math.max(1,playfield.clientHeight);pixelRatio=Math.min(1.75,window.devicePixelRatio||1,Math.sqrt(2000000/(W*H)));const w=Math.max(1,Math.round(W*pixelRatio)),h=Math.max(1,Math.round(H*pixelRatio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}ctx.setTransform(w/W,0,0,h/H,0,0);ctx.clearRect(0,0,W,H);
 }
 function offset(node){let x=0,y=0;for(let n=node;n&&n!==playfield;n=n.offsetParent){x+=n.offsetLeft||0;y+=n.offsetTop||0;}return{x,y};}
 function square(p){const c=getCells().find(c=>c.position.x===Math.floor(p.x)&&c.position.y===Math.floor(p.y));if(!c)return null;const b=c.button,at=offset(b);return{x:at.x,y:at.y,w:b.offsetWidth,h:b.offsetHeight};}
 function center(p,raise=.10){const r=square(p);if(!r)return null;const span=p.span||1,op=span>1?square({x:p.x+span-1,y:p.y+span-1}):r;if(!op)return null;return{x:(r.x+op.x+op.w)/2,y:(r.y+op.y+op.h)/2-raise*r.h,scale:Math.max(12,Math.min(r.w,r.h)),r};}
 function line(points,width,c,a){if(points.length<2||a<=0)return;ctx.globalAlpha=clamp(a);ctx.strokeStyle=c;ctx.lineWidth=Math.max(.7,width);ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)ctx.lineTo(points[i].x,points[i].y);ctx.stroke();}
 function glow(points,scale,pal,a){line(points,scale*2.6,pal[0],a*.18);line(points,scale,pal[1],a*.75);line(points,scale*.27,pal[2],a);}
 function spark(x,y,r,pal,a,p){ctx.globalAlpha=a*.8;ctx.fillStyle=pal[2];for(let i=0;i<7;i++){const theta=i*TAU/7+.4,rr=r*(.34+.75*p)*(1+i%3*.11);const px=x+Math.cos(theta)*rr,py=y+Math.sin(theta)*rr;line([{x,y},{x:px,y:py}],Math.max(1,r*.06),i%2?pal[1]:pal[2],a*(1-p*.55));}}
 function fireCell(c,p,pal,vortex,index,a){if(!c)return;const r=c.r,s=c.scale;ctx.save();ctx.beginPath();ctx.rect(r.x,r.y,r.w,r.h);ctx.clip();const phase=p*8.7+index*1.7;ctx.globalAlpha=a*.24;const grad=ctx.createRadialGradient(c.x,c.y+s*.18,1,c.x,c.y+s*.18,s*.65);grad.addColorStop(0,pal[1]);grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.fillRect(r.x,r.y,r.w,r.h);
  if(vortex){for(let k=0;k<3;k++){const seg=[];for(let j=0;j<=36;j++){const u=j/36,th=u*TAU*1.9-phase+k*TAU/3,rad=s*(.15+.24*u);seg.push({x:c.x+Math.cos(th)*rad,y:c.y+s*(.29-u*.71)+Math.sin(th)*rad*.34});}glow(seg,s*.11,pal,a*.82);}}
  else for(let k=0;k<5;k++){const xx=c.x+s*.29*Math.sin(k*1.8+phase),bottom=c.y+s*.35,ht=s*(.25+.42*(.5+.5*Math.sin(phase+k*2.1)));ctx.globalAlpha=a*(.36+k*.07);ctx.fillStyle=k%2?pal[1]:pal[0];ctx.beginPath();ctx.moveTo(xx-s*.10,bottom);ctx.bezierCurveTo(xx-s*.2,bottom-ht*.4,xx+s*.14,bottom-ht*.67,xx+s*.06*Math.sin(phase+k),bottom-ht);ctx.bezierCurveTo(xx+s*.17,bottom-ht*.44,xx+s*.18,bottom-ht*.13,xx+s*.10,bottom);ctx.closePath();ctx.fill();}
  ctx.restore();
 }
 function flight(e,p){
  const dst=center(e.cells?.at(-1),0);if(!dst)return;
  const start=center(e.from,0);if(!start)return;
  const reducedMotion=reduced(),isHit=e.kind==='force-hit',repel=e.kind==='force-repel';
  const S=dst.scale,pal=colors(repel||isHit?'strike':'light'),duration=isHit?590:repel?680:520;
  const t=clamp(p*1100/duration);
  const landing=isHit?.58:.75;
  const delta={x:dst.x-start.x,y:dst.y-start.y},distance=Math.hypot(delta.x,delta.y);
  const axis=distance?{x:delta.x/distance,y:delta.y/distance}:{x:1,y:0},normal={x:-axis.y,y:axis.x};
  ctx.globalCompositeOperation='source-over';
  if(!reducedMotion&&t<landing+.04){
   const alpha=(1-Math.max(0,(t-.54)/.28))*.86;
   if(alpha>0){
    const path=(e.path||[]).map(pt=>center(pt,0)).filter(Boolean);
    const route=isHit?[dst,{x:dst.x+axis.x*S*.55,y:dst.y+axis.y*S*.55}]:path.length>1?path:[start,dst];
    const f=isHit?clamp(t/.30):clamp(t/landing),steps=route.length-1;
    const progress=Math.min(steps-1,Math.floor(f*steps)),u=clamp(f*steps-progress);
    const a=route[progress],b=route[progress+1];
    const d=Math.hypot(b.x-a.x,b.y-a.y)||1,hx=(b.x-a.x)/d,hy=(b.y-a.y)/d;
    const x=a.x+(b.x-a.x)*u,y=a.y+(b.y-a.y)*u-S*(isHit?.15:.24)*Math.sin(u*Math.PI);
    // Reuse the current authored canvas as a translucent afterimage. No
    // replacement sprites or downloaded art; legacy art falls back to streaks.
    const art=typeof e.side==="string"&&/^(player|ally[234]?|enemy[23456]?)$/.test(e.side)?playfield.querySelector?.(".grid-unit-"+e.side+" > .authored-battle-sprite:not([hidden])"):null;
    if(art?.width&&art?.height&&art.clientWidth&&art.clientHeight&&ctx.drawImage&&!isGray()){
      const ratio=Math.min(1,S*2.2/Math.max(art.clientWidth,art.clientHeight)),aw=art.clientWidth*ratio,ah=art.clientHeight*ratio;
      for(let j=2;j>=1;j--){
        ctx.globalAlpha=alpha*(j===1?.19:.09);
        ctx.drawImage(art,x-hx*S*.22*j-aw/2,y-hy*S*.22*j+S*.39-ah,aw,ah);
      }
    }
    for(let k=-2;k<=2;k++){
      const width=Math.max(1,S*(k===0?.08:.035)),spread=k*S*.12;
      const length=S*(.30+.12*(2-Math.abs(k)));
      glow([{x:x-hx*length-hy*spread,y:y-hy*length+hx*spread},{x:x+hx*S*.08-hy*spread,y:y+hy*S*.08+hx*spread}],width,pal,alpha*(k===0?1:.72));
    }
   }
  }
  const age=reducedMotion?.32:Math.max(0,t-landing)/(1-landing);
  if((t>=landing||reducedMotion)&&age<1){
    const a=reducedMotion?.48:1-age,landingShift=isHit&&!reducedMotion?S*.34:0,landX=dst.x+axis.x*landingShift,feet=dst.y+S*.24+axis.y*landingShift,rad=S*(.16+.57*age);
    ctx.globalAlpha=a*.8;ctx.strokeStyle=pal[1];ctx.lineWidth=Math.max(1.3,S*.065*(1-age*.45));ctx.beginPath();ctx.ellipse(landX,feet,rad,rad*.32,0,0,TAU);ctx.stroke();
    if(!reducedMotion)for(let i=0;i<6;i++){
      const th=i*TAU/6+.20,len=S*(.17+.46*age),sx=landX+Math.cos(th)*rad*.55,sy=feet+Math.sin(th)*rad*.19;
      line([{x:sx,y:sy},{x:sx+Math.cos(th)*len,y:sy-Math.abs(Math.sin(th))*len*.55}],Math.max(1,S*.043),pal[i%2?1:2],a*.85);
    }
  }
  ctx.globalAlpha=1;
 }
 function draw(e,p){
  if(e.kind.startsWith('force-')){flight(e,p);return;}
  const a=clamp(Math.min(1,p*7)*(1-Math.max(0,(p-.62)/.38)));if(a<=0)return;const base=center(e.from);if(!base)return;const pal=colors(e.kind),pts=e.cells.map(c=>center(c)).filter(Boolean),S=base.scale;
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a;
  const fire=e.kind==='flame'||e.kind==='vortex',projectile=['beam','bullet','light','rush'].includes(e.kind);
  const targets=pts.length?pts:[base];
  if(e.kind==='magicWheel'||e.kind==='magicWheelBlast'){
   const firePal=colors('flame');
   if(e.kind==='magicWheelBlast'){
    for(let i=0;i<targets.length;i++)fireCell(targets[i],p,firePal,true,i,a);
    const rad=S*(.3+1.5*p);ctx.globalAlpha=a*.88;ctx.strokeStyle=firePal[2];ctx.lineWidth=Math.max(2,S*.1*(1-p));ctx.beginPath();ctx.arc(base.x,base.y,rad,0,TAU);ctx.stroke();spark(base.x,base.y,rad,firePal,a,p);
   }else{
    const end=targets[0],t=clamp(p*1.8),x=base.x+(end.x-base.x)*t,y=base.y+(end.y-base.y)*t,rad=S*.36;
    glow([{x:base.x,y:base.y},{x,y}],S*.12,firePal,a);
    for(let k=0;k<3;k++){ctx.globalAlpha=a*(.88-k*.2);ctx.strokeStyle=firePal[k];ctx.lineWidth=Math.max(2,S*(.10-k*.025));ctx.beginPath();ctx.arc(x,y,rad*(1+k*.09),p*TAU*2.3+k*1.2,p*TAU*2.3+k*1.2+TAU*.82);ctx.stroke();}
    for(let i=0;i<6;i++){const th=p*TAU*3+i*TAU/6;const u={x:x+Math.cos(th)*rad*.48,y:y+Math.sin(th)*rad*.48},v={x:x+Math.cos(th+.23)*rad,y:y+Math.sin(th+.23)*rad};glow([u,v],S*.045,firePal,a);}
    spark(x,y,rad,firePal,a,p);
   }
   ctx.globalAlpha=1;return;
  }
  if(e.kind==="grenadeThrow"){
   const t=clamp(p*2.4),end=targets[0],x=base.x+(end.x-base.x)*t,y=base.y+(end.y-base.y)*t-Math.sin(t*Math.PI)*S*.95;
   const radius=Math.max(4,S*.13);ctx.globalAlpha=a;ctx.fillStyle="#242b2e";ctx.strokeStyle="#ffddb0";ctx.lineWidth=Math.max(1,S*.025);
   ctx.beginPath();ctx.ellipse(x,y,radius,radius*.8,0,0,TAU);ctx.fill();ctx.stroke();
   ctx.strokeStyle="#ffdd99";ctx.beginPath();ctx.moveTo(x-radius*.25,y-radius*.7);ctx.lineTo(x+radius*.3,y-radius*1.1);ctx.stroke();ctx.globalAlpha=1;return;
  }
  if(fire){
   for(let j=0;j<targets.length;j++){const c=targets[j];const d=Math.hypot(c.x-base.x,c.y-base.y)/S,local=clamp(p*1.5-d*.045);if(local>0)fireCell(c,local,pal,e.kind==='vortex',j,a);}
   if(e.kind==='vortex'){const spiral=[];for(let j=0;j<=70;j++){const u=j/70,th=u*TAU*3-p*TAU*2.4;spiral.push({x:base.x+Math.cos(th)*S*(.30-.10*u),y:base.y+S*(.28-u*.80)+Math.sin(th)*S*.13});}glow(spiral,S*.13,pal,a*.93);}
  }else if(projectile){
   const ordered=targets.slice().sort((u,v)=>Math.hypot(v.x-base.x,v.y-base.y)-Math.hypot(u.x-base.x,u.y-base.y));
   const rays=e.kind==='bullet'?ordered.slice(0,3):ordered.filter((v,i)=>i===0||ordered.slice(0,i).every(w=>Math.abs(Math.atan2(v.y-base.y,v.x-base.x)-Math.atan2(w.y-base.y,w.x-base.x))>.16)).slice(0,8);
   for(const c of rays){
    const dx=c.x-base.x,dy=c.y-base.y,dist=Math.hypot(dx,dy)||1,nx=-dy/dist,ny=dx/dist;
    const progress=clamp(p*2.6);
    if(e.id==='magicMarksman'){const end=clamp(progress),start=Math.max(0,end-.29),path=[];for(let j=0;j<=16;j++){const u=start+(end-start)*j/16,arc=Math.sin(Math.PI*u)*Math.min(S*.95,dist*.30);path.push({x:base.x+dx*u+nx*arc,y:base.y+dy*u+ny*arc});}glow(path,S*.10,pal,a);if(path.length)spark(path.at(-1).x,path.at(-1).y,S*.20,pal,a,p);}
    else if(e.kind==='bullet'){for(let i=0;i<3;i++){const f=clamp(progress-i*.14),tail=clamp(f-.22);if(f<=0||tail>=1)continue;glow([{x:base.x+dx*tail+nx*i*2,y:base.y+dy*tail+ny*i*2},{x:base.x+dx*f+nx*i*2,y:base.y+dy*f+ny*i*2}],S*.065,pal,a);}}
    else {const beamEnd={x:base.x+dx*progress,y:base.y+dy*progress};glow([base,beamEnd],S*(e.kind==='beam'?.19:e.kind==='rush'?.13:.12),pal,a);if(e.beams>1)for(let j=1;j<e.beams;j++){const o=(j-(e.beams-1)/2)*S*.09;glow([{x:base.x+nx*o,y:base.y+ny*o},beamEnd],S*.055,pal,a*.7);}}
   }
   if(!pts.length)spark(base.x,base.y,S*.35,pal,a,p);
  }else {
   for(const c of targets){
    if(e.id==='wireTrap'){glow([base,c],S*.045,pal,a*.75);const loop=[];for(let j=0;j<=48;j++){const u=j/48,q=u*TAU*2;loop.push({x:c.x+Math.cos(q)*S*.40,y:c.y+Math.sin(q)*S*.15-S*.40*(1-u)});}glow(loop,S*.055,pal,a);}
    else if(e.kind==='slash'){const angle=Math.atan2(c.y-base.y,c.x-base.x),r=S*.46,arc=[];for(let j=0;j<=18;j++){const q=j/18,th=angle-Math.PI*.58+q*Math.PI*1.16;arc.push({x:c.x+Math.cos(th)*r,y:c.y+Math.sin(th)*r*.66});}glow(arc,S*.12,pal,a);}
    else {const f=clamp(p*3),rad=S*(.12+.43*f);ctx.globalAlpha=a*.67;ctx.strokeStyle=pal[1];ctx.lineWidth=Math.max(1,S*.045);ctx.beginPath();ctx.ellipse(c.x,c.y,rad,rad*.74,0,0,TAU);ctx.stroke();spark(c.x,c.y,rad,pal,a,p);}
   }
  }
  // Targeted hit sparks are distinct from the area traversed, and never mark evasions.
  if(p>.18)for(const c of e.impacts||[]){const k=center(c);if(k)spark(k.x,k.y,k.scale*.40,pal,a*.9,p);}
  ctx.globalAlpha=1;
 }
 function loop(now){try{const p=clamp((now-started)/1100);resize();for(const e of events)draw(e,reduced() ? .46 : p);if(p<1){frame=requestAnimationFrame(loop);return;}}catch(e){console.warn('Field VFX frame:',e);}ctx.clearRect(0,0,W,H);canvas.style.display='none';frame=0;events=[];}
 function play(b,processed){
  if(b!==current||b.tick<last){current=b;last=-1;events=[];if(frame)cancelAnimationFrame(frame);frame=0;canvas.style.display='none';}
  if(!processed||b.tick===last)return;last=b.tick;
  const hits=(b.grid.roundHits||[]).filter(h=>h.tick===b.tick);
  let cards=(b.grid.fieldVfx||[]).filter(e=>e.tick===b.tick).map(e=>({...e}));
  // Older snapshots and scripted attacks can still show actual struck cells.
  for(const h of hits){if(!h.from||!valid(b.grid[h.from])||!valid(b.grid[h.to])||!h.attack)continue;if(!cards.some(e=>e.side===h.from)){const a=processed[h.from]||{};cards.push({tick:b.tick,side:h.from,id:a.commandId,kind:kind('',a.commandId,h.attack),from:point(b.grid[h.from]),cells:[],targets:[],beams:1});}const e=cards.find(e=>e.side===h.from);if(!e.wide&&!h.evading&&!e.targets?.includes(h.to)&&!e.cells.some(c=>c.x===b.grid[h.to].x&&c.y===b.grid[h.to].y))e.cells=dedupe([...e.cells,b.grid[h.to]]);}
  for(const e of cards){e.impacts=e.impactCells||dedupe(hits.filter(h=>h.from===e.side&&!h.evading&&(h.damage>0||(h.absorbed||0)>0)).map(h=>b.grid[h.to]));}
  cards.push(...(window.GedouImpactFeedback?.motionCards(b)||[]));
  if(!cards.length)return;if(frame)cancelAnimationFrame(frame);events=cards;started=performance.now();canvas.style.display='block';canvas.dataset.effects=cards.map(e=>e.kind).join(',');canvas.dataset.cells=String(cards.reduce((n,e)=>n+e.cells.length,0));frame=requestAnimationFrame(loop);
 }
 return {play};
}
global.GedouFieldVfx=Object.freeze({kind,record,bind});
})(window);
