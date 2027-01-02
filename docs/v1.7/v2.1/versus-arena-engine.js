import './field-profile.js?v=2';
import './mage-progression.js?v=calamity0102';
import {sharedSkills} from './versus-story-skills.js?v=calamity0102';
import {createBarrier,activateBarrier,tickBarrier,absorbBarrier} from './field-barrier.js?v=1';
import {BOUNTY,bountySlot,bountyIntro,bountyCast,bountyStep} from './versus-bounty-skills.js?v=traits0102';
import {fieldTraitProfile,fieldTraitCast,advanceFieldTraits,fieldIncomingScale,traitCpuSlot,castMagicWheel} from './versus-field-traits.js?v=magicwheel0102';
const PROFILE=globalThis.GedouFieldProfile,variants=globalThis.GedouMageProgression;
const localSkills=new WeakMap();export const getLocalSkills=f=>localSkills.get(f);
const castSound={jump:'jump',punch:'slash',low:'slash',kick:'slash',fan:'fire',fan1:'fire',fan2:'fire',fan3:'fire',fan4:'fire',shot:'shot',ring:'fire',fox:'fire',beam:'laser',rush:'dash',dive:'slash',slash:'slash',fire:'fire',fire1:'fire',fire2:'fire',fire3:'fire',fire4:'fire',barrier:'land',panjandrum:'fire'};
function audioEvent(f,side,kind){if(!kind)return;const q=f.audioEvents??=[];q.push({id:++f.audioSerial,side,kind,tick:f.tick});if(q.length>48)q.shift();}
function storyEvent(f,side,kind,d,held=0,combo=1,extra={}){const p=f.p[side];const q=f.storyEvents??=[];q.push({id:++f.storySerial,side,kind,d,held,combo,tick:f.tick,x:p.x,y:p.y,...extra});if(q.length>72)q.shift();}
// Host-side arena simulation. Receives bounded intents, never client damage or positions.
export const WIDTH=680,HEIGHT=400,STEP_MS=100;
export const WALLS=Object.freeze([[310,40,60,88],[310,272,60,88],[145,174,66,52],[469,174,66,52]]);
export const ACTIONS=['jump','punch','low','kick','fan','shot','slash','dive','ring','fox','steer','beam','rush','fire','fan1','fan2','fan3','fan4','barrier','fire1','fire2','fire3','fire4','panjandrum'];
export const FACES=['E','SE','S','SW','W','NW','N','NE'];
export const facing=(dx,dy)=>FACES[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
const rad=13,dt=STEP_MS/1000,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const solid=(f,x,y,r=0)=>(f.walls||WALLS).some(([l,t,w,h])=>x>=l-r&&x<=l+w+r&&y>=t-r&&y<=t+h+r);
const vec=i=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)];
const eligible=(rule,side,foe)=>side!==foe&&(rule==='ffa'||side.startsWith('enemy')!==foe.startsWith('enemy'));
const ray=(f,a,b)=>{const steps=Math.ceil(gap(a,b)/5);for(let i=1;i<steps;i++){const t=i/steps;if(solid(f,a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return false;}return true;};
export function makeField(roster,rule,arena=null){
 const p={},teams=[0,0],spawn=arena?.spawn||{};
 for(const [id,s] of Object.entries(roster)){
  const group=id.startsWith('enemy')?1:0,n=teams[group]++;
  p[id]={x:spawn[id]?.x??(group?588:92),y:spawn[id]?.y??(78+80*n),face:group?'W':'E',hp:s.hp,maxHp:s.hp,character:s.character,variant:variants.validVariant(s.character,s.variant),powerMode:s.powerMode==='story'?'story':null,attackMultiplier:Math.max(.1,Math.min(100,Number(s.power?.attackMultiplier)||1)),barrier:createBarrier(),air:0,wait:0,flash:0};
 }
 const f={p,rule,tick:0,phase:'running',winner:'',shots:[],effects:[],...(arena?{walls:arena.walls,label:arena.label,no:arena.no,width:arena.width,height:arena.height}:{})};f.walls??=WALLS.map(x=>[...x]);f.storySerial=0;f.storyEvents=[];f.audioSerial=0;f.audioEvents=[];localSkills.set(f,sharedSkills(f));bountyIntro(f);return f;
}
const GROUND_GAP=rad*2;
const grounded=p=>p.hp>0&&!p.air&&!p.rush;
const blockedByActor=(ps,side,x,y,escaping=false)=>Object.entries(ps).some(([id,e])=>{
 if(id===side||!grounded(e))return false;
 const next=Math.hypot(x-e.x,y-e.y);
 if(next>=GROUND_GAP)return false;
 // A previously overlapping actor can move out, but cannot move deeper.
 const from=ps[side];
 return !escaping||next<=Math.hypot(from.x-e.x,from.y-e.y)+1e-6;
});
function clearFromWall(f,p,x,y){
 const distance=Math.hypot(x-p.x,y-p.y),n=Math.ceil(distance/4);
 for(let k=1;k<=n;k++)if(solid(f,p.x+(x-p.x)*k/n,p.y+(y-p.y)*k/n,rad))return false;
 return true;
}
function settleOnGround(f,side){const ps=f.p;
 const p=ps[side];
 if(!grounded(p)||!blockedByActor(ps,side,p.x,p.y))return false;
 const heading=Math.max(0,FACES.indexOf(p.face));
 for(let distance=3;distance<=GROUND_GAP*2;distance+=3){
  for(const turn of [0,1,-1,2,-2,3,-3,4]){
   const [dx,dy]=vec((heading+turn+8)%8),x=p.x+dx*distance,y=p.y+dy*distance;
   if(x<rad||y<rad||x>(f.width||WIDTH)-rad||y>(f.height||HEIGHT)-rad||solid(f,x,y,rad)||blockedByActor(ps,side,x,y)||!clearFromWall(f,p,x,y))continue;
   p.x=x;p.y=y;return true;
  }
 }
 return false;
}
function move(f,side,dx,dy,{air=false,rush=false}={}){const ps=f.p;
 const p=ps[side],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/6));
 const ok=(x,y)=>((air&&!solid(f,x,y))||!solid(f,x,y,rad))&&
   (air||rush||!blockedByActor(ps,side,x,y,true));
 for(let k=0;k<n;k++){
  const x=clamp(p.x+dx/n,rad,(f.width||WIDTH)-rad),y=clamp(p.y+dy/n,rad,(f.height||HEIGHT)-rad);
  if(ok(x,p.y))p.x=x;if(ok(p.x,y))p.y=y;
 }
}
// Find a nearby waypoint around custom walls; no changes to legacy CPU rules.
function routeAround(f,p,goal){
 if(clearFromWall(f,p,goal.x,goal.y))return goal;
 const step=20,points=[];
 for(let y=21;y<(f.height||HEIGHT)-20;y+=step)for(let x=21;x<(f.width||WIDTH)-20;x+=step)if(!solid(f,x,y,rad+1))points.push({x,y});
 const grid=new Map(points.map(q=>[q.x+','+q.y,q]));
 const roots=points.filter(q=>gap(p,q)<45&&clearFromWall(f,p,q.x,q.y)).sort((a,b)=>gap(p,a)-gap(p,b));
 if(!roots.length)return null;
 const q=roots.map(r=>({at:r,first:r})),seen=new Set(roots);
 let best=q[0];for(let i=0;i<q.length;i++){
  const n=q[i];if(gap(n.at,goal)<gap(best.at,goal))best=n;
  if(gap(n.at,goal)<45&&clearFromWall(f,n.at,goal.x,goal.y))return n.first;
  for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const r=grid.get((n.at.x+dx)+','+(n.at.y+dy));if(r&&!seen.has(r)&&clearFromWall(f,n.at,r.x,r.y)){seen.add(r);q.push({at:r,first:n.first});}}
 }
 return best.first;
}
function enemies(field,side){return Object.entries(field.p).filter(([id,p])=>p.hp>0&&eligible(field.rule,side,id));}
function aim(p,e,d){const [x,y]=vec(d),len=gap(p,e);return len?((e.x-p.x)*x+(e.y-p.y)*y)/len:1;}
function damage(e,n){e.hp=Math.max(0,e.hp-absorbBarrier(e.barrier,n));}
function bountyEnv(f){return {audio:(side,kind)=>audioEvent(f,side,kind),foes:s=>enemies(f,s),solid,hit:(p,n,source,piercing=false)=>{const amount=Math.max(1,Math.round(n*fieldIncomingScale(f,p,source)));if(piercing)p.hp=Math.max(0,p.hp-amount);else damage(p,amount);},move:(s,x,y)=>move(f,s,x,y,{rush:false})};}
function effect(f,p,kind,d,range){f.effects.push({x:p.x,y:p.y,kind,d,range,life:3});}
function cast(f,side,{kind,d}){
 const p=f.p[side],name=p.character==='災厄の懐刀'?'メイジ':p.character;
 if(!ACTIONS.includes(kind)||!Number.isInteger(d)||d<0||d>7)return false;
 if(!variants.fieldAllows(name,p.variant,kind.replace(/^(fan|fire)[1-4]$/,'$1')))return false;
 let held=0;if(/^(fan|fire)[1-4]$/.test(kind)){held=PROFILE.fireChargeMax*Number(kind.slice(-1))/4;kind=kind.slice(0,-1);}
 if(kind==='barrier'){const ok=name==='レイン'&&p.hp>0&&activateBarrier(p.barrier);if(ok)storyEvent(f,side,'barrier',d,0,1,{bp:p.barrier.bp});return ok;}
 if(kind==='jump'){if(p.air||p.rush)return false;p.air=Math.ceil(PROFILE.jumpSeconds/dt);storyEvent(f,side,'jump',d);return true;}
 if(kind==='steer'){
  const shared=localSkills.get(f)?.cast(side,kind,d);if(shared!=null){if(shared)storyEvent(f,side,kind,d);return shared;}
  if(name!=='那由多')return false;
  const shot=[...f.shots].reverse().find(q=>q.side===side&&q.kind==='fox');
  if(!shot)return false;shot.d=d;return true;
 }
 if(p.wait||p.rush||p.bountySnareUntil>f.tick||p.bountyIntroUntil>f.tick)return false;
 if(kind==='panjandrum')return p.character==='ヘルオル'&&castMagicWheel(f,side,d,bountyEnv(f));
 if(fieldTraitProfile(p)&&bountySlot(kind)!=null)return fieldTraitCast(f,side,bountySlot(kind),d,bountyEnv(f));
 if(BOUNTY[name]&&bountySlot(kind)!=null)return bountyCast(f,side,bountySlot(kind),d,bountyEnv(f));
 if((['punch','low','kick','fan'].includes(kind)&&name!=='メイジ')||
    (kind==='shot'&&name!=='レイン')||(kind==='dive'&&name!=='ロザ')||
    (['ring','fox'].includes(kind)&&name!=='那由多')||
    (name==='那由多'&&!['ring','fox'].includes(kind))||
    (kind==='fire'&&['メイジ','レイン'].includes(name))||
    (kind==='slash'&&name==='メイジ')||
    (['dive','kick'].includes(kind)&&!p.air)||
    (['punch','low'].includes(kind)&&p.air))return false;
 p.face=FACES[d];p.flash=2;p.wait=3;
 const comboLimit=name==='ロザ'?PROFILE.rozaCombo:3;
 let combo=1;if(kind==='slash')combo=f.tick-(p.slashLast??-100)<=7?(p.slashChain||0)+1:1;
 const shared=localSkills.get(f)?.cast(side,kind,d,null,held,combo,f.storySerial+1);
 if(shared!=null){
  if(!shared){p.wait=0;return false;}
  storyEvent(f,side,kind,d,held,combo);
  p.wait=({punch:2,low:4,kick:3,fan:4,shot:2,ring:6,fox:4,fire:2,beam:10,rush:8,slash:4}[kind]||3);
  if(kind==='slash'){p.slashLast=f.tick;p.slashChain=combo>=comboLimit?0:combo;p.wait=combo>=comboLimit?7:3;p.lungeTime=.095;p.lungeDir=d;}
  if(kind==='rush'){p.rush=Math.ceil(.44/dt);p.rushTime=.44;p.rushDir=d;p.rushAngle=d*Math.PI/4;}
  return true;
 }
 if(kind!=='dive')return false;
 p.dive=d;p.diveTime=PROFILE.rozaDiveDuration;p.air=Math.ceil(PROFILE.rozaDiveDuration/dt);p.wait=Math.ceil(PROFILE.rozaDiveDuration/dt)+2;storyEvent(f,side,'dive',d);
 return true;
}
export function advanceField(f,roster,input){
 if(f.phase!=='running')return false;
 // A host returning from a saved multiplayer snapshot receives a plain object.
 // Reattach the campaign-backed skill runtime before accepting new casts.
 if(!localSkills.has(f))localSkills.set(f,sharedSkills(f));
 f.tick++;
 const bpBefore=Object.fromEntries(Object.entries(f.p).map(([id,p])=>[id,p.barrier?.bp||0]));
 const hpBefore=Object.fromEntries(Object.entries(f.p).map(([id,p])=>[id,p.hp]));
 let changed=f.effects.length>0||f.shots.length>0;
 f.effects=f.effects.filter(e=>--e.life>0);
 for(const [side,p] of Object.entries(f.p)){
  if(!p.hp)continue;
  const row=roster[side];if(!p.barrier)p.barrier=createBarrier();const hasCooldown=p.barrier.cooldown>0;tickBarrier(p.barrier,dt);if(hasCooldown)changed=true;let v=input[side]||{};
  if(!row.uid){
   if(p.character==='テストダミー')continue;
   const near=enemies(f,side).map(([,e])=>e).sort((a,b)=>gap(p,a)-gap(p,b))[0];
   if(near){const dx=near.x-p.x,dy=near.y-p.y,d=FACES.indexOf(facing(dx,dy)),name=p.character==='災厄の懐刀'?'メイジ':p.character;
    const trait=fieldTraitProfile(p),bounty=BOUNTY[name],bSlot=trait?traitCpuSlot(p,near,f):bounty?(name==='蒼眼のリゼル'?0:name==='錆王のバルグ'&&gap(p,near)>65?0:name==='灰掌のヴァルク'?(gap(p,near)>78?2:f.tick%30<5?1:0):gap(p,near)>78?2:1):null;
    const kind=p.character==='ヘルオル'&&gap(p,near)<185&&gap(p,near)>48&&f.tick%40>=25&&!(f.traits?.wheels||[]).some(w=>w.side===side)?'panjandrum':p.character==='災厄の懐刀'&&gap(p,near)>55&&gap(p,near)<=220?'beam':(trait||bounty)?['fire','slash','beam','rush'][bSlot]:name==='ロザ'?(gap(p,near)>=245&&gap(p,near)<=295&&!near.air&&!near.dive&&!near.rush?'dive':'slash'):({レイン:'shot',那由多:'fox',メイジ:'punch'})[name]||'slash';
    const reach=kind==='panjandrum'?185:kind==='beam'&&p.character==='災厄の懐刀'?220:(trait||bounty)?Math.max(45,(trait||bounty).reach[bSlot]-8):kind==='shot'?(localSkills.has(f)?300:110):kind==='fox'?(localSkills.has(f)?Math.min(270,PROFILE.foxRange-25):90):kind==='dive'?295:55;
    const detour=solid(f,p.x+Math.sign(dx)*22,p.y,rad)&&Math.abs(dx)>65;
    const route=p.y<200?145:255;
    const inRange=gap(p,near)<=reach&&ray(f,p,near);
    const path=f.walls&&!inRange?routeAround(f,p,near):null;
    v={dx:inRange?0:path?path.x-p.x:detour?0:dx,dy:inRange?0:path?path.y-p.y:detour?route-p.y:dy,actions:name==='レイン'&&!p.barrier.cooldown&&!p.barrier.bp&&(gap(p,near)<145||p.hp<70)?[{kind:'barrier',d}]:inRange&&!p.wait?(kind==='dive'&&!p.air?[{kind:'jump',d},{kind,d}]:[{kind,d}]):[]};
   }
  }
  if(p.bountyIntroUntil>f.tick||p.bountySnareUntil>f.tick){if(v.actions)v.actions.splice(0);v={dx:0,dy:0,actions:[]};changed=true;}
  const diving=p.dive!=null,landing=p.air===1&&!diving,rushEnding=p.rush===1;
  if(landing){audioEvent(f,side,'land');storyEvent(f,side,'groundLand',Math.max(0,FACES.indexOf(p.face)));}
  const wasDashing=!!p.dashing;p.dashing=false;
  if(p.wait)p.wait--;if(p.flash){p.flash--;changed=true;}
  if(diving){const d=p.dive,[dx,dy]=vec(d),step=Math.min(dt,p.diveTime),oldX=p.x,oldY=p.y;move(f,side,dx*PROFILE.rozaDiveSpeed*step,dy*PROFILE.rozaDiveSpeed*step,{rush:true});p.diveTime=Math.max(0,p.diveTime-step);p.air=Math.ceil(p.diveTime/dt);changed=true;if(p.diveTime<=1e-6||Math.hypot(p.x-oldX,p.y-oldY)<PROFILE.rozaDiveSpeed*step*.35){p.air=0;delete p.dive;delete p.diveTime;localSkills.get(f)?.land(side,d);storyEvent(f,side,'land',d);audioEvent(f,side,'land');settleOnGround(f,side);}}
  else if(p.air>0){p.air--;changed=true;}
  const knocked=localSkills.get(f)?.applyKnockback(side,dt);
  if(knocked){p.rush=0;p.rushTime=0;p.lungeTime=0;changed=true;}
  else if(p.rush>0){
   const t=Math.min(dt,p.rushTime??.44),oldX=p.x,oldY=p.y;let angle=p.rushAngle??p.rushDir*Math.PI/4;const ix=Number(v.dx)||0,iy=Number(v.dy)||0;if(Math.hypot(ix,iy)>.12){const goal=Math.atan2(iy,ix),delta=Math.atan2(Math.sin(goal-angle),Math.cos(goal-angle));angle+=clamp(delta,-5.3*t,5.3*t);}p.rushAngle=angle;const dx=Math.cos(angle),dy=Math.sin(angle),d=FACES.indexOf(facing(dx,dy));p.face=FACES[d];
   move(f,side,dx*950*t,dy*950*t,{air:p.air>0,rush:true});
   p.rushTime=Math.max(0,(p.rushTime??.44)-t);p.rush=Math.ceil(p.rushTime/dt);
   if(Math.hypot(p.x-oldX,p.y-oldY)<.05){p.rush=0;p.rushTime=0;}
   effect(f,p,'rush',d,32);changed=true;
  }else if(p.lungeTime>0){
   const t=Math.min(dt,p.lungeTime),[dx,dy]=vec(p.lungeDir);move(f,side,dx*680*t,dy*680*t,{air:false});p.lungeTime=Math.max(0,p.lungeTime-t);changed=true;
  }else if(!diving){
   const kick=localSkills.get(f)?.actorMotion(side);if(kick){move(f,side,kick.x*280*dt,kick.y*280*dt,{air:true});changed=true;}
   let dx=Number(v.dx)||0,dy=Number(v.dy)||0;const mag=Math.hypot(dx,dy);
   if(mag>.025&&p.dive==null&&!kick){
    const speed=(row.uid?(v.dash?PROFILE.dashSpeed:PROFILE.walkSpeed):105)*dt/Math.max(1,mag);
    const face=facing(dx,dy);if(p.face!==face){p.face=face;changed=true;}
    const oldX=p.x,oldY=p.y;move(f,side,dx*speed,dy*speed,{air:p.air>0});changed=true;
    if(!p.air&&Math.hypot(p.x-oldX,p.y-oldY)>1&&row.uid){if(v.dash&&!p.dashSound)audioEvent(f,side,'dash');if(f.tick%5===0)audioEvent(f,side,'step');p.dashing=!!v.dash;}p.dashSound=!!v.dash;
   }
  }
  if(!(v.dash&&(Math.abs(Number(v.dx)||0)+Math.abs(Number(v.dy)||0)>.025)))p.dashSound=false;
  if(wasDashing!==p.dashing)changed=true;
  if((landing||rushEnding)&&settleOnGround(f,side))changed=true;
  // A barrier is independent of attack cooldown, just as in the campaign.
  // Preserve FIFO for attacks while allowing immediate defensive/steering input.
  const queued=v.actions||[];
  const actionIndex=p.wait?queued.findIndex((a,index)=>['jump','barrier'].includes(a.kind)||
   a.kind==='steer'&&!queued.slice(0,index).some(prior=>prior.kind==='fox')):0;
  const action=actionIndex>=0?v.actions?.[actionIndex]:null;
  if(action){
   v.actions.splice(actionIndex,1);if(cast(f,side,action)){audioEvent(f,side,castSound[action.kind]);changed=true;}
  }
 }
 const shots=[];
 for(const q of f.shots){
  const [dx,dy]=vec(q.d),length=q.kind==='shot'?28:q.kind==='fox'?12:17;
  let hit=false;
  for(let i=0;i<Math.ceil(length/4);i++){
   const d=length/Math.ceil(length/4);q.x+=dx*d;q.y+=dy*d;
   if(q.x<0||q.y<0||q.x>(f.width||WIDTH)||q.y>(f.height||HEIGHT)||solid(f,q.x,q.y)){hit=true;break;}
   const foe=enemies(f,q.side).find(([,e])=>gap(q,e)<rad+2);
   if(foe){damage(foe[1],q.kind==='shot'?17:14);hit=true;break;}
  }
  if(!hit&&--q.life>0)shots.push(q);
 }
 f.shots=shots;
 for(const stop of localSkills.get(f)?.step()||[]){storyEvent(f,stop.side,'fireStop',0,0,1,{castId:stop.castId,impactX:stop.impactX,impactY:stop.impactY});changed=true;}if(localSkills.get(f)?.busy())changed=true;if(bountyStep(f,bountyEnv(f),hpBefore))changed=true;if(advanceFieldTraits(f,bountyEnv(f)))changed=true;for(const [side,p] of Object.entries(f.p)){const activated=(f.storyEvents||[]).find(e=>e.tick===f.tick&&e.side===side&&e.kind==='barrier'),baseline=Math.max(bpBefore[side],activated?.bp||0),damage=Math.max(0,hpBefore[side]-p.hp),blocked=Math.max(0,baseline-(p.barrier?.bp||0));if(damage||blocked){if((BOUNTY[p.character]||fieldTraitProfile(p))&&damage)p.bountyHitUntil=f.tick+5;audioEvent(f,side,'hit');storyEvent(f,side,damage?'hit':'guard',Math.max(0,FACES.indexOf(p.face)),0,1,{damage,blocked});changed=true;}}if(f.storyEvents?.length&&f.tick-f.storyEvents.at(-1).tick<=16)changed=true;
 const alive=Object.keys(f.p).filter(s=>f.p[s].hp>0);
 const groups=new Set(alive.map(s=>f.rule==='ffa'?s:s.startsWith('enemy')?'B':'A'));
 if(groups.size<=1){f.phase='finished';f.winner=[...groups][0]||'draw';changed=true;}
 return changed;
}
