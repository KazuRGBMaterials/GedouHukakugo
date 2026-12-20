import '../v1.6.54/rain-sidearm.js?v=1';
// レインのフィールド速射。ゲーム用の独立した飛び道具。ネット対戦とは別仕様。
const directions=Object.freeze({N:[0,-1],NE:[Math.SQRT1_2,-Math.SQRT1_2],E:[1,0],SE:[Math.SQRT1_2,Math.SQRT1_2],S:[0,1],SW:[-Math.SQRT1_2,Math.SQRT1_2],W:[-1,0],NW:[-Math.SQRT1_2,-Math.SQRT1_2]});
export const RAIN_FIELD_SHOT=Object.freeze({speed:2010,range:330,cooldown:.20,damageRadius:11,collisionRadius:1.75,flashTime:.065,afterglow:.085});
const EPS=1e-8, clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function wallTime(x,y,dx,dy,amount,world){
 const r=RAIN_FIELD_SHOT.collisionRadius;
 let best=amount+1;
 if(x<r||y<r||x>world.width-r||y>world.height-r)return 0;
 if(dx>EPS)best=Math.min(best,(world.width-r-x)/dx);
 if(dx<-EPS)best=Math.min(best,(r-x)/dx);
 if(dy>EPS)best=Math.min(best,(world.height-r-y)/dy);
 if(dy<-EPS)best=Math.min(best,(r-y)/dy);
 for(const b of world.obstacles||[]){
  const left=b.x-r,right=b.x+b.w+r,top=b.y-r,bottom=b.y+b.h+r;
  if(![left,right,top,bottom].every(Number.isFinite))continue;
  let lo=0,hi=best;
  if(Math.abs(dx)<=EPS){if(x<left||x>right)continue;}else{
   let a=(left-x)/dx,z=(right-x)/dx;if(a>z)[a,z]=[z,a];lo=Math.max(lo,a);hi=Math.min(hi,z);
  }
  if(Math.abs(dy)<=EPS){if(y<top||y>bottom)continue;}else{
   let a=(top-y)/dy,z=(bottom-y)/dy;if(a>z)[a,z]=[z,a];lo=Math.max(lo,a);hi=Math.min(hi,z);
  }
  if(hi+EPS>=lo)best=Math.min(best,lo);
 }
 return best;
}
function targetTime(x,y,dx,dy,e){
 if(!(e.hp>0)||!e.combat?.enabled||![e.x,e.y].every(Number.isFinite))return Infinity;
 const r=clamp(Number(e.halfSize)||15,1,90)+RAIN_FIELD_SHOT.collisionRadius;
 const px=e.x-x,py=e.y-y,along=px*dx+py*dy,normal=px*dy-py*dx;
 if(Math.abs(normal)>r||along<0)return Infinity;
 return Math.max(0,along-Math.sqrt(Math.max(0,r*r-normal*normal)));
}
export function createRainFieldShot({world,targets=()=>[],onLaunch=()=>{}}){
 const C=RAIN_FIELD_SHOT,shots=[];
 let remaining=0,issued=0,hits=0,wallStops=0,lastHit=null;
 function fire(player,{source='',seq=0}={}){
  const dir=directions[player?.facing];
  if(remaining>EPS||!dir||![player.x,player.y].every(Number.isFinite))return false;
  const [dx,dy]=dir;
  // Collision starts at the actor, never past an adjacent wall. The drawn flash has its own hand-position offset.
  shots.push({sx:player.x,sy:player.y,x:player.x,y:player.y,dx,dy,source,seq,age:0,distance:0,ended:null,blocked:false});
  remaining=C.cooldown;issued++;onLaunch();return true;
 }
 function step(delta){
  const dt=clamp(Number(delta)||0,0,.05);
  remaining=Math.max(0,remaining-dt);
  for(let j=shots.length-1;j>=0;j--){
   const p=shots[j];p.age+=dt;
   if(p.ended!==null){if(p.age-p.ended>C.afterglow)shots.splice(j,1);continue;}
   const amount=Math.min(C.range-p.distance,dt*C.speed);
   const boundary=wallTime(p.x,p.y,p.dx,p.dy,amount,world);
   // Walls win ties, and only the closest living hostile body can stop the shot.
   let travel=Math.max(0,Math.min(boundary,amount)),hit=null;
   for(const e of targets()){
    const d=targetTime(p.x,p.y,p.dx,p.dy,e);
    if(d<boundary-EPS&&d<=amount+EPS&&(!hit||d<travel-EPS)){hit=e;travel=Math.min(amount,d);}
   }
   p.x+=p.dx*travel;p.y+=p.dy*travel;p.distance+=travel;
   if(hit){
    p.ended=p.age;const before=hit.hp;
    hit.combat.damage({index:0,kind:'rain-shot',x:p.x,y:p.y,radius:C.damageRadius,dx:p.dx,dy:p.dy,source:p.source,seq:p.seq},hit);
    lastHit={id:hit.id,damage:Math.max(0,before-hit.hp)};hits++;
   }else if(boundary<=amount+EPS||p.distance>=C.range-EPS){
    p.ended=p.age;p.blocked=boundary<=amount+EPS;if(p.blocked)wallStops++;
   }
  }
 }
 function draw(c){
  for(const p of shots){
   c.save();c.lineCap='round';
   // Narrow animated streak, not a long beam. Draw it at the avatar's waist rather than on the ground plane.
   const fade=p.ended===null?1:clamp(1-(p.age-p.ended)/C.afterglow,0,1);
   const tail=Math.min(p.distance,26),yy=p.y-13;
   if(tail>1){
    c.globalAlpha=fade;c.strokeStyle='#f3ae5c';c.lineWidth=4;c.beginPath();c.moveTo(p.x-p.dx*tail,yy-p.dy*tail);c.lineTo(p.x,yy);c.stroke();
    c.strokeStyle='#fff8d2';c.lineWidth=1.8;c.beginPath();c.moveTo(p.x-p.dx*tail*.6,yy-p.dy*tail*.6);c.lineTo(p.x,yy);c.stroke();
   }
   if(p.age<C.flashTime){
    const flash=Math.max(0,1-p.age/C.flashTime),reach=p.blocked?Math.min(16,p.distance):16;
    const x=p.sx+p.dx*reach,y=p.sy-13+p.dy*reach;
    c.save();c.translate(x,y);c.rotate(Math.atan2(p.dy,p.dx));
    // Match Rain's story sidearm; geometry of the projectile is unchanged.
    if(reach>2){c.globalAlpha=1;globalThis.GedouRainSidearm?.draw(c,0,0,.57);}
    c.globalAlpha=.55+.45*flash;c.fillStyle='#ffd77b';c.beginPath();
    c.moveTo(0,-6);c.lineTo(3,-2);c.lineTo(11,0);c.lineTo(3,2);c.lineTo(0,6);c.lineTo(-1,2);c.lineTo(-5,0);c.lineTo(-1,-2);c.closePath();c.fill();
    c.fillStyle='#fffdeb';c.fillRect(-1,-1,5,2);c.restore();
   }
   if(p.blocked&&fade>0){c.globalAlpha=fade*.8;c.fillStyle='#ffd586';c.fillRect(p.x-2,yy-2,4,4);}
   c.restore();
  }
 }
 function reset(){remaining=0;shots.length=0;issued=0;hits=0;wallStops=0;lastHit=null;}
 return Object.freeze({fire,step,draw,reset,snapshot:()=>({issued,hits,wallStops,active:shots.length,lastHit:lastHit&&{...lastHit}})});
}
