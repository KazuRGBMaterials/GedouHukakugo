/** Local FIELD enemies. No DOM, database, or renderer dependencies in the AI. */
import {FieldCombat,attackPacket,stepEnemyFire} from "./field-combat-current.js?v=hundreddash1229";
import {canStand,clearRoute,nextWaypoint,patrolPoint,pursuitRadius} from "../v1.6.40/pursuit-routes.js?v=2";
import {actorPathClear,settleActor} from "../v1.6.54/field-actor-collision.js?v=1";
const postBody=b=>b.dash?{...b,airborne:true}:b;
export const LASER_CHARGE_SECONDS=1.5;
export const ENEMY_SPAWNS=Object.freeze([
 {id:"slash1",type:"slash",label:"近接型",x:1220,y:140,hp:55,halfSize:15,speed:165},
 {id:"slash2",type:"slash",label:"近接型",x:1450,y:220,hp:55,halfSize:15,speed:165},
 {id:"fire1",type:"fire",label:"射撃型",x:1320,y:345,hp:45,halfSize:15,speed:125},
 {id:"fire2",type:"fire",label:"射撃型",x:1530,y:100,hp:45,halfSize:15,speed:125},
 {id:"hellor",type:"boss",label:"ヘルオル",x:1400,y:830,hp:400,halfSize:42,speed:205}
].map(Object.freeze));
const facing=(dx,dy)=>["E","SE","S","SW","W","NW","N","NE"][(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
function move(e,dx,dy,speed,dt,w,stopAtTarget=false,bodies=null){
 const len=Math.hypot(dx,dy);if(len<.001)return false;
 const r=pursuitRadius(e),travel=speed*dt,d=stopAtTarget?Math.min(travel,len):travel;
 const n=Math.max(1,Math.ceil(d/4)),sx=dx/len*d/n,sy=dy/len*d/n;
 const x=e.x,y=e.y,tx=e.x+(d===len?dx:dx/len*d),ty=e.y+(d===len?dy:dy/len*d);
 const valid=(x0,y0,xx,yy)=>clearRoute(x0,y0,xx,yy,r,w)&&(!bodies||actorPathClear(e,x0,y0,xx,yy,bodies));
 if(valid(x,y,tx,ty)){e.x=tx;e.y=ty;}
 else for(let i=0;i<n;i++){
  if(valid(e.x,e.y,e.x+sx,e.y))e.x+=sx;
  if(valid(e.x,e.y,e.x,e.y+sy))e.y+=sy;
 }
 e.moving=Math.hypot(e.x-x,e.y-y)>.001;if(e.role&&e.moving)e.facing=facing(e.x-x,e.y-y);return e.moving;
}
export class FieldEnemies{
 constructor({sendAttack=()=>{},onDefeat=()=>{},onHit=()=>{},spawns=ENEMY_SPAWNS,bounds=null}={}){
  this.bounds=bounds;this.sendAttack=sendAttack;this.onDefeat=onDefeat;this.onHit=onHit;this.spawns=spawns;this.active=true;this.reset();
 }
 reset(){
  this.fires=[];
  this.enemies=this.spawns.map(s=>{
   const e={...s,homeX:s.x,homeY:s.y,facing:"W",moving:false,aggro:false,cooldown:.35,windup:null,combo:0,nextSkill:0,dash:null,pose:null,noiseForm:!!s.dormant,phaseTimer:5+(s.x%4)*.5};
   e.combat=new FieldCombat((hp)=>{e.hp=hp;if(hp===0){e.windup=null;e.dash=null;e.moving=false;if(!e.rewarded){e.rewarded=true;this.onDefeat(e);}}},s.hp,{bounds:this.bounds,invulnerable:!!s.invulnerable,damagePerAttack:Number(s.assistDamage)||0,damageSource:'forgotten-hero',onHit:hit=>this.onHit({...hit,target:e.id})});
   e.combat.enable();return e;
  });
 }
 // Alarm waves reuse the existing enemy constructor/combat/callbacks. The
 // baseline spawns stay untouched for normal retries and network rooms.
 spawnReinforcements(rows){
  if(!this.active||!Array.isArray(rows))return 0;
  const accepted=rows.slice(0,2).filter(e=>e&&e.alarmSpawn===true&&typeof e.id==="string"&&!this.enemies.some(b=>b.id===e.id)&&Number.isFinite(e.x)&&Number.isFinite(e.y)&&e.hp>0);
  if(!accepted.length||this.enemies.filter(e=>e.alarmSpawn&&e.hp>0).length>=4)return 0;
  const room=Math.max(0,4-this.enemies.filter(e=>e.alarmSpawn&&e.hp>0).length),next=accepted.slice(0,room);
  const wave=new FieldEnemies({spawns:next,bounds:this.bounds,onHit:this.onHit,onDefeat:this.onDefeat,sendAttack:this.sendAttack});
  for(const e of wave.enemies){e.aggro=true;e.cooldown=.55;this.enemies.push(e);}
  return wave.enemies.length;
 }
 // Restore the last committed encounter, not a fresh spawn. Missing IDs stay defeated.
 restore(rows){
  if(!Array.isArray(rows))return false;
  const mirror=enemyMirror(rows);
  if(mirror.enemies.length!==rows.length)return false;
  this.reset();
  const byId=new Map(mirror.enemies.map(e=>[e.id,e]));
  this.enemies=this.enemies.filter(e=>byId.has(e.id));
  for(const e of this.enemies){
   const s=byId.get(e.id),raw=rows.find(r=>r.id===e.id);
   Object.assign(e,{x:s.x,y:s.y,hp:s.hp,facing:s.facing,moving:false,windup:s.windup?structuredClone(s.windup):null,aggro:!!raw.aggro,cooldown:Math.max(0,Math.min(3,Number(raw.cooldown)||0)),combo:Math.max(0,Math.min(3,Math.trunc(raw.combo)||0)),nextSkill:Math.max(0,Math.trunc(raw.nextSkill)||0)});
   e.combat.hp=s.hp;
  }
  return true;
 }
 setActive(value){this.active=!!value;if(!this.active)this.fires=[];if(!this.active)for(const e of this.enemies){e.windup=null;e.dash=null;e.combat.effects=[];}}
 receive(detail,{source='',seq=0}={}){
  const a=attackPacket(detail,this.bounds);if(!this.active||!a)return false;
  if(a.index===0){
   if(this.fires.length>=120)this.fires.shift();
   this.fires.push({...a,x:a.x+a.dx*24,y:a.y+a.dy*24,life:1.25,source,seq,hit:false});
  }else for(const e of this.enemies)if(e.hp>0&&!e.dormant&&!e.noiseForm)e.combat.receive(detail,{source,seq});
  return true;
 }
 cast(e,index,aim,combo=1){
  const len=Math.hypot(aim.x-e.x,aim.y-e.y)||1,dx=(aim.x-e.x)/len,dy=(aim.y-e.y)/len;
  // Large boss casts from its leading edge, not inside its own sprite.
  const offset=Math.max(0,e.halfSize-15);
  const packet={index,x:e.x+dx*offset,y:e.y+dy*offset,dx,dy,facing:facing(dx,dy),combo,kind:"cast",radius:index===0?(e.type==="boss"?22:e.role==="shooter"?13:8):undefined};
  e.facing=packet.facing;e.pose={index,life:index===2?1:.35};this.sendAttack(packet,e);
  if(index===3)e.dash={dx,dy,life:.36};
 }
 plan(e,index,player){
  const duration=index===2?LASER_CHARGE_SECONDS:index===0?(e.type==="boss"?1.4:e.role==="shooter"?.48:.4):index===3?(e.role==="heavy"?.56:.28):.16;
  e.windup={index,elapsed:0,duration,aim:{x:player.x,y:player.y}};e.moving=false;
 }
 tick(dt,world,player,playerHp){return this.tickParty(dt,world,[{...player,hp:playerHp}]);}
 tickParty(dt,world,party,sceneBodies=[]){
  if(!this.active)return;
  const alive=party.filter(p=>p.hp>0&&Number.isFinite(p.x)&&Number.isFinite(p.y));
  dt=Math.max(0,Math.min(.05,Number(dt)||0));
  for(const fire of this.fires){if(fire.life<=0)continue;const hit=stepEnemyFire(fire,dt,world,this.enemies.filter(e=>!e.dormant&&!e.noiseForm));if(hit)hit.combat.damage(fire,hit);}
  this.fires=this.fires.filter(e=>e.life>0);
  for(const e of this.enemies){
   if(e.hp<=0||e.safeZoneFrozen)continue;
   if(e.dormant){
    if(!alive.some(p=>p.y<=e.spawnTriggerY))continue;
    e.dormant=false;e.noiseForm=false;e.phaseTimer=5+(e.y%5)*.45;e.aggro=true;e.cooldown=.65;e.combat.flash=.18;
   }
   if((e.shifting||e.parallelBoss)&&e.aggro){
    e.phaseTimer-=dt;
    if(e.phaseTimer<=0){e.noiseForm=!e.noiseForm;e.phaseTimer=e.noiseForm?2.1+(e.x%7)*.24:5.8+(e.y%5)*.7;e.windup=null;e.dash=null;e.pose=null;e.moving=false;e.combat.effects=[];e.combat.knockback=null;e.route=null;if(!e.noiseForm){e.cooldown=.55;e.combat.flash=.18;}}
    if(e.noiseForm)continue;
   }
   e.combat.tick(dt,world,e);
   if(e.hp<=0)continue;
   if(e.pose){e.pose.life-=dt;if(e.pose.life<=0)e.pose=null;}
   const bodies=[...sceneBodies,...alive,...this.enemies.filter(b=>b!==e&&!b.dormant&&!b.noiseForm).map(postBody)];
   const former={x:e.x,y:e.y};
   if(e.combat.applyKnockback(dt,world,e)){
    if(!actorPathClear(e,former.x,former.y,e.x,e.y,bodies))Object.assign(e,former);
    settleActor(e,bodies,world,pursuitRadius(e),former);
    e.windup=null;e.dash=null;e.moving=false;e.route=null;continue;
   }
   if(!e.dash)settleActor(e,bodies,world,pursuitRadius(e),former);
   function walk(dx,dy,speed,stop=true){
    if(move(e,dx,dy,speed,dt,world,stop,bodies))return;
    const len=Math.hypot(dx,dy);
    if(len<.01)return;
    // Preserve wall waypoints, but try a tangent when another person blocks the step.
    const travel=Math.min(len,speed*dt),xx=e.x+dx/len*travel,yy=e.y+dy/len*travel;
    if(actorPathClear(e,e.x,e.y,xx,yy,bodies))return;
    const side=(e.id.charCodeAt(e.id.length-1)%2)?1:-1;
    for(const angle of [Math.PI/3,-Math.PI/3,Math.PI/2,-Math.PI/2]){
     const s=Math.sin(angle*side),c=Math.cos(angle),x=dx*c-dy*s,y=dy*c+dx*s;
     if(move(e,x,y,speed,dt,world,stop,bodies))break;
    }
   }
   e.moving=false;e.cooldown=Math.max(0,e.cooldown-dt);
   const player=alive.reduce((best,p)=>!best||Math.hypot(p.x-e.x,p.y-e.y)<Math.hypot(best.x-e.x,best.y-e.y)?p:best,null);
   if(!player){e.windup=null;e.dash=null;continue;}
   const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy),boss=e.type==="boss";
   const aggro=e.bounty?e.bountyAggro:boss?520:e.role?300:340;
   if(e.bounty){const home={x:e.homeX,y:e.homeY};if(Math.hypot(player.x-home.x,player.y-home.y)>e.bountyLeash){e.aggro=false;e.windup=null;e.dash=null;e.route=null;const wp=nextWaypoint(e,home,world,dt);if(wp)walk(wp.x-e.x,wp.y-e.y,e.speed*.7);continue;}if(!e.aggro&&d>=aggro)continue;}
   if(e.relentless||d<aggro)e.aggro=true;
   if(e.nonAttacking){
    // Tokinootoshigo approaches and orbits the player, but never plans or casts a damaging action.
    e.windup=null;e.dash=null;if(!e.aggro)continue;
    const angle=Math.atan2(e.y-player.y,e.x-player.x)+dt*1.8*(e.id.charCodeAt(e.id.length-1)%2?1:-1),r=47;
    const goal=d>82?player:{x:player.x+Math.cos(angle)*r,y:player.y+Math.sin(angle)*r};
    const wp=nextWaypoint(e,goal,world,dt);if(wp)walk(wp.x-e.x,wp.y-e.y,e.speed);
    continue;
   }
   // Once alerted, pursue across the connected walkable field, not a radius from spawn.
   if(!e.aggro&&e.role){
    if(!e.patrol||Math.hypot(e.x-e.patrol.x,e.y-e.patrol.y)<9){e.patrolIndex=(e.patrolIndex||0)+1;e.patrol=patrolPoint(e,world);}
    const wp=nextWaypoint(e,e.patrol,world,dt);
    if(wp)walk(wp.x-e.x,wp.y-e.y,e.speed*.53);
    continue;
   }
   if(!e.aggro){
    const hx=e.homeX-e.x,hy=e.homeY-e.y;if(Math.hypot(hx,hy)>8){e.facing=facing(hx,hy);walk(hx,hy,e.speed*.65,false);}continue;
   }
   if(e.dash){const v=e.dash;move(e,v.dx,v.dy,e.role==="heavy"?321:780,dt,world);v.life-=dt;if(v.life<=0){e.dash=null;settleActor(e,bodies,world,pursuitRadius(e),former);}continue;}
   if(e.windup){
    const w=e.windup;w.elapsed+=dt;
    // Track until the final 0.25 seconds; players can dodge the committed shot.
    if(w.duration-w.elapsed>(e.role==="heavy"?.30:.25))w.aim={x:player.x,y:player.y};
    e.facing=facing(w.aim.x-e.x,w.aim.y-e.y);
    if(w.elapsed+1e-9>=w.duration){
     e.windup=null;const combo=w.index===1?(boss?(e.combo%3)+1:1):1;if(w.index===1)e.combo=combo;
     this.cast(e,w.index,w.aim,combo);if(boss&&w.index===1&&combo===3)e.nextSkill++;e.cooldown=e.role==="heavy"?1.48:e.role==="shooter"?1.10:e.role==="runner"?.64:w.index===2?1.05:w.index===3?.75:w.index===0?(boss?.55:1.35):boss?(combo===3?.5:.28):.85;
    }continue;
   }
   if(e.pose?.index===2)continue;
   e.facing=facing(dx,dy);
   const clear=clearRoute(e.x,e.y,player.x,player.y,5,world),near=e.halfSize+52;
   if(e.cooldown<=0&&clear){
    if(e.role==="heavy"&&d>near&&d<=158){this.plan(e,3,player);continue;}
    if(e.type==="slash"&&d<=near){this.plan(e,1,player);continue;}
    if(e.type==="fire"&&d<=410){this.plan(e,0,player);continue;}
    if(boss){
     // Cycle all four skills; move into range when necessary rather than firing through walls.
     const cycle=e.bossPattern||[1,0,2,3],index=cycle[e.nextSkill%cycle.length],range=[560,near,620,390][index];
     if(d<=range){if(index!==1)e.nextSkill++;this.plan(e,index,player);continue;}
     if(index===1&&d>near+130&&d<=560){this.plan(e,0,player);continue;}
    }
   }
   const desired=e.type==="fire"?245:e.role==="heavy"?132:near*.8;
   if(e.type==="fire"&&d<130&&clear){walk(-dx,-dy,e.speed,false);continue;}
   if(d>desired||!clear){
    const wp=nextWaypoint(e,player,world,dt);
    if(wp)walk(wp.x-e.x,wp.y-e.y,e.speed);
   }
  }
  this.enemies=this.enemies.filter(e=>e.hp>0);
 }
}
/** Fresh rooms never inherit the local solo encounter or its defeated enemies. */
export function initialEnemySnapshot(){
 return ENEMY_SPAWNS.map(s=>({id:s.id,x:s.x,y:s.y,hp:s.hp,facing:"W",moving:false,windup:null,flash:false,aggro:false,cooldown:.35,combo:0,nextSkill:0}));
}
/** Snapshot only visual fields. Guests do not execute AI or enemy HP simulation. */
export function enemySnapshot(system){
 return system.enemies.filter(e=>e.hp>0).map(e=>({id:e.id,x:Math.round(e.x*10)/10,y:Math.round(e.y*10)/10,hp:e.hp,facing:e.facing,moving:!!e.moving,windup:e.windup?structuredClone(e.windup):null,flash:e.combat.flash>0,aggro:e.aggro,cooldown:e.cooldown,combo:e.combo,nextSkill:e.nextSkill}));
}
export function enemyMirror(rows){
 const list=Array.isArray(rows)?rows:[],enemies=[];
 for(const def of ENEMY_SPAWNS){
  const r=list.find(x=>x?.id===def.id);
  if(!r||!Number.isFinite(r.x)||!Number.isFinite(r.y)||!Number.isInteger(r.hp)||r.hp<=0||r.hp>def.hp||r.x<0||r.x>1600||r.y<0||r.y>1000)continue;
  const w=r.windup,windup=w&&Number.isInteger(w.index)&&w.index>=0&&w.index<=3&&Number.isFinite(w.elapsed)&&Number.isFinite(w.duration)&&w.duration>0&&Number.isFinite(w.aim?.x)&&Number.isFinite(w.aim?.y)?w:null;
  enemies.push({...def,x:r.x,y:r.y,hp:r.hp,facing:["N","NE","E","SE","S","SW","W","NW"].includes(r.facing)?r.facing:"S",moving:!!r.moving,windup,combat:{maxHp:def.hp,flash:r.flash?.5:0,impacts:[]}});
 }
 return {active:true,enemies};
}
/** Uses existing graphics via injected drawing port; fallback visible during loading. */
export function drawFieldEnemies(ctx,system,drawSprite,elapsed=0){
 if(!system.active||!ctx)return;
 for(const e of system.enemies){
  if(e.hp<=0)continue;
  if(e.dormant||e.noiseForm){drawSprite(ctx,e,1,elapsed);continue;}
  const boss=e.type==="boss",size=e.renderSize??(boss?3.2:1.05),hit=e.combat.flash>0;
  ctx.save();ctx.fillStyle="#09071388";ctx.beginPath();ctx.ellipse(e.x,e.y+10,15*size,5*size,0,0,Math.PI*2);ctx.fill();
  if(!drawSprite(ctx,e,size,elapsed)){
   ctx.fillStyle=boss?"#56263e":"#473658";ctx.fillRect(e.x-14*size,e.y-30*size,28*size,39*size);
   ctx.fillStyle="#ff725c";ctx.fillRect(e.x-5*size,e.y-20*size,10*size,4*size);
  }
  if(hit){ctx.strokeStyle="#ff806e";ctx.lineWidth=2;ctx.beginPath();ctx.arc(e.x,e.y,20*size,0,Math.PI*2);ctx.stroke();}
  const width=e.bounty?85:boss?(e.anchorSwarm?100:126):44,y=e.y-40*size;
  const showStatus=!e.anchorSwarm||e.parallelBoss||e.nonAttacking||hit||e.windup;
  if(showStatus){ctx.fillStyle="#34232e";ctx.fillRect(e.x-width/2,y,width,6);ctx.fillStyle=e.ink||(boss?"#e34a5b":"#e4a056");ctx.fillRect(e.x-width/2,y,width*e.hp/e.combat.maxHp,6);
  ctx.font=e.bounty?"bold 15px system-ui":boss?"bold 17px system-ui":"11px system-ui";ctx.textAlign="center";ctx.fillStyle=e.ink||"#fff0dc";ctx.lineWidth=2.3;ctx.strokeStyle="#101525";const label=(e.bounty?e.bountyName:e.label)+" "+e.hp+"/"+e.combat.maxHp;if(e.role)ctx.strokeText(label,e.x,y-5);ctx.fillText(label,e.x,y-5);if(e.bounty){ctx.font="bold 12px system-ui";const line="賞金首 $"+e.reward+(e.skillName?"・"+e.skillName:"");ctx.strokeText(line,e.x,y-22);ctx.fillText(line,e.x,y-22);}}
  if(e.windup){const w=e.windup,p=Math.min(1,w.elapsed/w.duration),dx=w.aim.x-e.x,dy=w.aim.y-e.y,angle=Math.atan2(dy,dx),x=e.x+Math.cos(angle)*(e.halfSize+13),yy=e.y-14+Math.sin(angle)*(e.halfSize+13);
   ctx.strokeStyle=w.index===0?"#ffbc55":w.index===1?"#f9dcde":"#d4a3ff";ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,yy,8+18*p,0,Math.PI*2);ctx.stroke();
   ctx.fillStyle="#fff5df";ctx.beginPath();ctx.arc(x,yy,3+5*p,0,Math.PI*2);ctx.fill();
   ctx.fillStyle="#c99cff";ctx.fillRect(e.x-width/2,y+9,width*p,3);
  }
  for(const hit of e.combat.impacts){ctx.fillStyle="#ffd2a4";ctx.font="bold 16px system-ui";ctx.fillText("-"+hit.damage,e.x,y-21-(.25-hit.life)*25);}
  ctx.restore();
 }
}
