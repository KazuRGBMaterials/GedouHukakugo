// The chapter-two ravine is a lethal hazard, not an ordinary jumpable wall or a lower floor.
export const FISSURE_DAMAGE=999;
const HANG=.39,DROP=.52;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function createFissureFall(scene){
 const gap=scene?.runwayApproach&&scene.world?.fissure;
 let state=null;
 return Object.freeze({
  enabled:!!gap,get active(){return !!state;},get done(){return state?.phase==='done';},
  snapshot:()=>state?{...state}:null,
  // Only local movement may approach the lip; the canonical solid chasm stays in
  // the world for normal geometry, save validation and the torii.
  movementWorld(world){return gap?{...world,obstacles:world.obstacles.filter(o=>!(o.type==='chasm'&&o.x===gap.edge))}:world;},
  overGap(player){return !!gap&&Number.isFinite(player?.x)&&player.x>=gap.edge;},
  enter(player,airborne=false){
   if(!gap||state||!Number.isFinite(player.x)||player.x<gap.edge)return false;
   // Airborne movement remains real and reversible. The distant shore is only scenery;
   // even a boosted jump cannot reach a legal landing point on its side.
   const limit=gap.farEdge-Math.max(15,Number(player.halfSize)||15)-3;
   player.x=Math.min(player.x,limit);
   if(airborne)return false;
   const x=player.x,y=clamp(player.y,15,scene.height-15);
   state={phase:'hang',age:0,x,y};
   player.x=x;player.y=y;player.moving=false;return true;
  },
  update(dt,reduced=false){
   if(!state||state.phase==='done')return 0;
   state.age+=Math.max(0,dt);
   if(state.phase==='hang'&&state.age>=(reduced?.08:HANG)){state.phase='drop';state.age=0;return 0;}
   if(state.phase==='drop'&&state.age>=(reduced?.08:DROP)){state.phase='done';state.age=0;return FISSURE_DAMAGE;}
   return 0;
  },
  reset(){state=null;},
  draw(c,player,drawActor,reduced=false){
   if(!state)return false;
   const {x,y,age,phase}=state,drop=phase==='drop',p=drop?clamp(age/(reduced?.08:DROP),0,1):0;
   c.save();
   try{
    if(phase==='done'){
     c.textAlign='center';c.font='900 25px system-ui,sans-serif';c.lineWidth=4;c.strokeStyle='#381522';c.strokeText('999',x,y-31);c.fillStyle='#ff6a65';c.fillText('999',x,y-31);
     c.font='bold 12px system-ui';c.fillStyle='#f9d7ca';c.fillText('落下',x,y-12);return true;
    }
    const kicking=!reduced&&!drop&&age>.10,lift=reduced?0:drop?10-63*p*p:10+Math.sin(age*24)*1.7;
    const q={...player,x,y:y-lift,groundY:y,facing:'S',moving:kicking,downed:false};
    c.globalAlpha=drop?1-p*.94:1;
    c.translate(x,q.y);const squash=drop?1-.66*p:kicking?1+.045*Math.sin(age*35):1.04;
    c.scale(squash,drop?1+.19*p:1);c.translate(-x,-q.y);
    drawActor(c,q,{elapsed:age*2.5,walkingTime:age*2.5,airborne:false,pitSurprise:true,kicking,drop});
    if(kicking){c.lineWidth=1.5;c.strokeStyle='#f5e8ca';for(let k=0;k<4;k++){const side=k%2?-1:1,yy=q.y-6-k*3;c.beginPath();c.moveTo(x+side*13,yy);c.lineTo(x+side*(22+Math.sin(age*32+k)*3),yy-3);c.stroke();}}
   }finally{c.restore();}
   return true;
  }
 });
}
