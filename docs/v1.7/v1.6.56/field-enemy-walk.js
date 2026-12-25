// FIELD-only gait for pursuing enemies. No AI, damage, positions or hitboxes are mutated.
const DIR=['S','SE','E','NE','N','NW','W','SW'];
const W=192,H=288,TAU=Math.PI*2;
const RIG=Object.freeze({
 // These are the existing HD atlas frame's pelvis/leg divisions in native pixels.
 soldier:{cuts:[188,188,190,190,188,190,190,188],splits:[100,100,96,78,96,112,96,91]},
 cyborg:{cuts:[188,188,190,188,188,188,190,188],splits:[98,98,96,85,96,108,96,97]}
});
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const facingOf=(dx,dy)=>['E','SE','S','SW','W','NW','N','NE'][(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];

/** One independent continuous phase per actual field actor (including co-op mirrors). */
export function createFieldEnemyGait(win=window){
 const states=new Map(),images=new Map();
 function sample(e,elapsed=0){
  const now=Number.isFinite(elapsed)?elapsed:0,key=e.id??e;
  let s=states.get(key);
  // Reset when a field or enemy timer resets, or after a long absence.
  if(!s||now<s.last||now-s.last>1.5){
   s={x:e.x,y:e.y,last:now,phase:0,amp:0,time:0,rate:1.6,facing:e.facing||'S'};states.set(key,s);
  }
  const dt=clamp(now-s.last,0,.1),dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy);
  const moving=!!e.moving&&!e.windup&&!e.dash;
  // Use real travel for the visual direction, but never override combat-facing.
  if(moving&&d>.05&&d<160)s.facing=facingOf(dx,dy);
  else if(!moving)s.facing=e.facing||s.facing;
  const nominal=clamp((Number(e.speed)||125)/77,1.1,2.6);
  const rate=moving&&dt>.003&&d>.02&&d<160?clamp(d/dt/77,.85,3):nominal;
  s.rate+=(rate-s.rate)*(1-Math.exp(-dt*9));
  s.amp+=(moving?1-s.amp:-s.amp)*(1-Math.exp(-dt*20));
  if(moving||s.amp>.025){s.phase=(s.phase+TAU*s.rate*dt)%TAU;s.time+=dt*s.rate/1.65;}
  else{s.phase=0;s.time=0;s.amp=0;}
  if(e.dash||e.windup){s.amp=0;s.phase=0;s.time=0;}
  s.last=now;s.x=e.x;s.y=e.y;
  if(states.size>128){for(const [id,state] of states)if(now-state.last>4)states.delete(id);}
  const beat=Math.sin(s.phase),pose=Math.abs(beat)<.22?0:beat>0?1:2;
  return {moving:!!moving,active:s.amp>.025,facing:moving?s.facing:(e.facing||s.facing),phase:s.phase,amp:s.amp,time:s.time,pose};
 }
 function imageFor(name){
  const src=win.GedouMobArt?.graphics(name)?.layers?.cast;
  if(!src)return null;
  if(!images.has(src)){const im=new win.Image();im.decoding='async';im.src=src;images.set(src,im);}
  const im=images.get(src);
  return im.complete&&im.naturalWidth===W*4&&im.naturalHeight===H*2?im:null;
 }
 // In the side-facing HD frame one leg is mostly occluded. Reuse that leg as the
 // far leg while it swings away; the torso/helmet/held weapon remain original.
 function draw(ctx,name,facing,gait,x,y,w,h){
  const kind=win.GedouMobArt?.kind(name),rig=RIG[kind];
  if(!rig||!gait?.active)return false;
  const im=imageFor(name);if(!im)return false;
  const d=Math.max(0,DIR.indexOf(facing)),sx=d%4*W,sy=Math.floor(d/4)*H;
  const scale=Math.min(w/W,h/H),dw=W*scale,dh=H*scale,side=d===2||d===6;
  const cut=rig.cuts[d],mid=rig.splits[d],legLen=H-cut;
  const sin=Math.sin(gait.phase)*gait.amp;
  const forward=d===2||d===3||d===1?1:d===5||d===6||d===7?-1:0;
  const extend=side?26:forward?14:5.5, lift=side?11:12;
  const bob=Math.abs(Math.sin(gait.phase))*gait.amp*2.6; // natural hip rise, in source pixels
  ctx.save();
  try{
   ctx.translate(x+(w-dw)/2,y+h-dh);ctx.scale(scale,scale);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   const leg=(x0,width,sign,shade=false,offset=0)=>{
    const s=sin*sign;
    // Scissor the legs oppositely around the hip. The planted foot remains
    // at its original baseline; only the swing foot is raised.
    const raise=Math.max(0,s)*lift;
    const shear=(side?forward:forward||1)*s*extend/legLen;
    ctx.save();
    try{
     ctx.translate(offset,cut-bob);ctx.transform(1,0,shear,1+(bob-raise)/legLen,0,0);
     if(shade&&'filter' in ctx)ctx.filter='brightness(0.79)';
     ctx.drawImage(im,sx+x0,sy+cut-3,width,legLen+3,x0,-3,width,legLen+3);
    }finally{ctx.restore();}
   };
   if(side){
    const offset=sin*3.5;
    leg(0,W,-1,true,-forward*2+offset);leg(0,W,1,false,forward*2-offset);
   }else{
    // Draw the far leg first; the near leg overlays it during the swing.
    const farRight=d===0||d===1||d===3||d===4;
    if(farRight){leg(mid,W-mid,-1);leg(0,mid,1);}
    else{leg(0,mid,1);leg(mid,W-mid,-1);}
   }
   // Upper shape is unmodified, leaving armour, weapon and face intact.
   ctx.drawImage(im,sx,sy,W,cut+2,0,-bob,W,cut+2);
  }finally{ctx.restore();}
  return true;
 }
 return Object.freeze({sample,draw});
}
