// Host-side arena simulation. Receives bounded intents, never client damage or positions.
export const WIDTH=680,HEIGHT=400,STEP_MS=100;
export const WALLS=Object.freeze([[310,40,60,88],[310,272,60,88],[145,174,66,52],[469,174,66,52]]);
export const ACTIONS=['jump','punch','low','kick','fan','shot','slash','dive','ring','fox','steer','beam','rush','fire'];
export const FACES=['E','SE','S','SW','W','NW','N','NE'];
export const facing=(dx,dy)=>FACES[(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
const rad=13,dt=STEP_MS/1000,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const solid=(x,y,r=0)=>WALLS.some(([l,t,w,h])=>x>=l-r&&x<=l+w+r&&y>=t-r&&y<=t+h+r);
const vec=i=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)];
const eligible=(rule,side,foe)=>side!==foe&&(rule==='ffa'||side.startsWith('enemy')!==foe.startsWith('enemy'));
const ray=(a,b)=>{const steps=Math.ceil(gap(a,b)/5);for(let i=1;i<steps;i++){const t=i/steps;if(solid(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t))return false;}return true;};
export function makeField(roster,rule){
 const p={},teams=[0,0];
 for(const [id,s] of Object.entries(roster)){
  const group=id.startsWith('enemy')?1:0,n=teams[group]++;
  p[id]={x:group?588:92,y:78+80*n,face:group?'W':'E',hp:s.hp,maxHp:s.hp,character:s.character,air:0,wait:0,flash:0};
 }
 return {p,rule,tick:0,phase:'running',winner:'',shots:[],effects:[]};
}
function move(ps,side,dx,dy,{air=false}={}){
 const p=ps[side],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/6));
 const ok=(x,y)=> ((air&&!solid(x,y))||!solid(x,y,rad))&&!Object.entries(ps).some(([id,e])=>id!==side&&e.hp>0&&Math.hypot(x-e.x,y-e.y)<rad*2);
 for(let k=0;k<n;k++){
  const x=clamp(p.x+dx/n,rad,WIDTH-rad),y=clamp(p.y+dy/n,rad,HEIGHT-rad);
  if(ok(x,p.y))p.x=x;if(ok(p.x,y))p.y=y;
 }
}
function enemies(field,side){return Object.entries(field.p).filter(([id,p])=>p.hp>0&&eligible(field.rule,side,id));}
function aim(p,e,d){const [x,y]=vec(d),len=gap(p,e);return len?((e.x-p.x)*x+(e.y-p.y)*y)/len:1;}
function damage(e,n){e.hp=Math.max(0,e.hp-n);}
function effect(f,p,kind,d,range){f.effects.push({x:p.x,y:p.y,kind,d,range,life:3});}
function strike(f,side,kind,d,reach,power,arc=0.48,multi=false){
 const p=f.p[side];effect(f,p,kind,d,reach);
 for(const [,e] of enemies(f,side).sort((a,b)=>gap(p,a[1])-gap(p,b[1]))){
  if(gap(p,e)>reach||aim(p,e,d)<arc||!ray(p,e))continue;
  damage(e,power);if(!multi)break;
 }
}
function shoot(f,side,d,kind){
 if(f.shots.length>=24)return;
 const p=f.p[side];f.shots.push({side,x:p.x,y:p.y,d,kind,life:kind==='fox'?15:kind==='shot'?8:11});
}
function cast(f,side,{kind,d}){
 const p=f.p[side],name=p.character;
 if(!ACTIONS.includes(kind)||!Number.isInteger(d)||d<0||d>7)return false;
 if(kind==='jump'){if(p.air||p.rush)return false;p.air=6;return true;}
 if(kind==='steer'){
  if(name!=='那由多')return false;
  const shot=[...f.shots].reverse().find(q=>q.side===side&&q.kind==='fox');
  if(!shot)return false;shot.d=d;return true;
 }
 if(p.wait||p.rush)return false;
 if((['punch','low','kick','fan'].includes(kind)&&name!=='メイジ')||
    (kind==='shot'&&name!=='レイン')||(kind==='dive'&&name!=='ロザ')||
    (['ring','fox'].includes(kind)&&name!=='那由多')||
    (name==='那由多'&&!['ring','fox'].includes(kind))||
    (kind==='fire'&&['メイジ','レイン'].includes(name))||
    (kind==='slash'&&name==='メイジ')||
    (['dive','kick'].includes(kind)&&!p.air)||
    (['punch','low'].includes(kind)&&p.air))return false;
 p.face=FACES[d];p.flash=2;p.wait=3;
 switch(kind){
  case 'punch':
   p.combo=(p.comboUntil>=f.tick?p.combo:0)+1;p.comboUntil=f.tick+7;
   strike(f,side,kind,d,49,p.combo===3?15:10);
   p.wait=p.combo===3?6:2;if(p.combo>=3)p.combo=0;break;
  case 'low':strike(f,side,kind,d,59,14,.32,true);p.wait=4;break;
  case 'kick':strike(f,side,kind,d,70,17);p.wait=4;break;
  case 'fan':strike(f,side,kind,d,104,17,.70,true);p.wait=5;break;
  case 'ring':strike(f,side,kind,d,67,15,-1,true);p.wait=4;break;
  case 'shot':case 'fire':case 'fox':shoot(f,side,d,kind);p.wait=kind==='shot'?3:5;break;
  case 'beam':strike(f,side,kind,d,168,25,.97,true);p.wait=8;break;
  case 'rush':p.rush=4;p.rushDir=d;p.hit=[];p.wait=9;break;
  case 'dive':p.dive=d;p.air=Math.min(p.air,2);p.wait=5;break;
  case 'slash':strike(f,side,kind,d,54,14,.30,true);break;
 }
 return true;
}
export function advanceField(f,roster,input){
 if(f.phase!=='running')return false;
 f.tick++;
 let changed=f.effects.length>0||f.shots.length>0;
 f.effects=f.effects.filter(e=>--e.life>0);
 for(const [side,p] of Object.entries(f.p)){
  if(!p.hp)continue;
  const row=roster[side];let v=input[side]||{};
  if(!row.uid){
   if(p.character==='テストダミー')continue;
   const near=enemies(f,side).map(([,e])=>e).sort((a,b)=>gap(p,a)-gap(p,b))[0];
   if(near){const dx=near.x-p.x,dy=near.y-p.y,d=FACES.indexOf(facing(dx,dy)),name=p.character;
    const kind=({レイン:'shot',那由多:'fox',メイジ:'punch',ロザ:'dive'})[name]||'slash';
    const reach=kind==='shot'?110:kind==='fox'?90:kind==='dive'?64:47;
    const detour=solid(p.x+Math.sign(dx)*22,p.y,rad)&&Math.abs(dx)>65;
    const route=p.y<200?145:255;
    const inRange=gap(p,near)<=reach&&ray(p,near);
    v={dx:inRange||detour?0:dx,dy:inRange?0:detour?route-p.y:dy,actions:inRange&&!p.wait?(kind==='dive'&&!p.air?[{kind:'jump',d},{kind,d}]:[{kind,d}]):[]};
   }
  }
  if(p.wait)p.wait--;if(p.flash){p.flash--;changed=true;}
  if(p.air>0){
   p.air--;changed=true;
   if(p.air===0&&p.dive!=null){const d=p.dive,[dx,dy]=vec(d);delete p.dive;move(f.p,side,dx*30,dy*30);strike(f,side,'dive',d,67,25,-.2,true);}
  }
  if(p.rush>0){
   p.rush--;const d=p.rushDir,[dx,dy]=vec(d);move(f.p,side,dx*37,dy*37,{air:p.air>0});
   effect(f,p,'rush',d,32);changed=true;
   for(const [id,e] of enemies(f,side))if(!p.hit.includes(id)&&gap(p,e)<=40&&aim(p,e,d)>=-.20&&ray(p,e)){p.hit.push(id);damage(e,23);}
  }else{
   let dx=Number(v.dx)||0,dy=Number(v.dy)||0;const mag=Math.hypot(dx,dy);
   if(mag>.025&&p.dive==null){
    const speed=(row.uid?(v.dash?310:190):105)*dt/Math.max(1,mag);
    const face=facing(dx,dy);if(p.face!==face){p.face=face;changed=true;}
    move(f.p,side,dx*speed,dy*speed,{air:p.air>0});changed=true;
   }
  }
  const action=v.actions?.[0];
  // Don't discard a legitimate next punch while the preceding punch recovers.
  if(action&&(!p.wait||action.kind==='jump'||action.kind==='steer')){
   v.actions.shift();if(cast(f,side,action))changed=true;
  }
 }
 const shots=[];
 for(const q of f.shots){
  const [dx,dy]=vec(q.d),length=q.kind==='shot'?28:q.kind==='fox'?12:17;
  let hit=false;
  for(let i=0;i<Math.ceil(length/4);i++){
   const d=length/Math.ceil(length/4);q.x+=dx*d;q.y+=dy*d;
   if(q.x<0||q.y<0||q.x>WIDTH||q.y>HEIGHT||solid(q.x,q.y)){hit=true;break;}
   const foe=enemies(f,q.side).find(([,e])=>gap(q,e)<rad+2);
   if(foe){damage(foe[1],q.kind==='shot'?17:14);hit=true;break;}
  }
  if(!hit&&--q.life>0)shots.push(q);
 }
 f.shots=shots;
 const alive=Object.keys(f.p).filter(s=>f.p[s].hp>0);
 const groups=new Set(alive.map(s=>f.rule==='ffa'?s:s.startsWith('enemy')?'B':'A'));
 if(groups.size<=1){f.phase='finished';f.winner=[...groups][0]||'draw';changed=true;}
 return changed;
}
