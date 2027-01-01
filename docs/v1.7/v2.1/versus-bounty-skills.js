// FIELD-only, host-authoritative prizefighter moves. The original four wire
// slots remain stable. All transient gameplay state is serializable in field.
export const BOUNTY=Object.freeze({
 'ワガハイ':{names:['閃突','猫剣・二連突き','牙突','身かわし突き'],types:['thrust','double','pierce','lunge'],reach:[100,67,165,105],damage:[18,17,28,15],color:'#ffe5a5'},
 'パウロ':{names:['剣圧','紅蓮斬','大剣・裂空','踏込斬り'],types:['wave','arc','wide','lunge'],reach:[125,70,110,100],damage:[15,20,26,20],color:'#ff8657'},
 '鉄牙のガルド':{names:['鉄牙衝','拳闘連打','鉄拳砕き','肩撃'],types:['shock','double','slam','lunge'],reach:[74,62,68,83],damage:[18,18,27,17],color:'#e4bd7d'},
 '灰掌のヴァルク':{names:['灰掌','迎撃掌','灰震波','崩し掌'],types:['shock','counter','wide','lunge'],reach:[84,90,105,70],damage:[15,24,19,16],color:'#bac7cb'},
 '蒼眼のリゼル':{names:['魔弾の射手','速射','精密射撃','後退射撃'],types:['magic','shot','pierce','retreat'],reach:[300,190,300,150],damage:[21,12,25,13],color:'#8cddff'},
 '錆王のバルグ':{names:['ワイヤートラップ','錆鎖打ち','起爆罠','鉄屑の壁'],types:['trap','arc','mine','wall'],reach:[95,70,135,65],damage:[5,17,26,8],color:'#d5ad77'}
});
export const bountySlot=k=>/^(fire[1-4]?|fan[1-4]?)$/.test(k)?0:({slash:1,beam:2,rush:3})[k];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const vec=a=>[Math.cos(a),Math.sin(a)];
const point=(p,a,r)=>({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r});
const heading=a=>(Math.round(a/(Math.PI/4))+8)%8;
function init(f){return f.bounty??={fx:[],shots:[],traps:[]};}
function fx(f,p,type,a,reach,color,life=4){const b=init(f);b.fx.push({x:p.x,y:p.y,type,a,reach,color,born:f.tick,until:f.tick+life});if(b.fx.length>64)b.fx.shift();}
const clear=(f,p,q,solid)=>{const n=Math.max(1,Math.ceil(gap(p,q)/5));for(let i=0;i<=n;i++){const t=i/n,x=p.x+(q.x-p.x)*t,y=p.y+(q.y-p.y)*t;if(x<0||y<0||x>f.width||y>f.height||solid(f,x,y))return false;}return true;};
function lineTargets(f,p,a,reach,width,foes,solid){
 const [dx,dy]=vec(a);
 return foes.filter(([,e])=>{const x=e.x-p.x,y=e.y-p.y,along=x*dx+y*dy;return along>0&&along<=reach&&Math.abs(x*dy-y*dx)<width&&clear(f,p,e,solid);});
}
function arcTargets(f,p,a,reach,half,foes,solid){return foes.filter(([,e])=>gap(p,e)<=reach&&Math.abs(diff(angle(p,e),a))<=half&&clear(f,p,e,solid));}
export function bountyIntro(f){
 for(const p of Object.values(f.p))if(p.character==='ワガハイ'){p.bountyIntroUntil=14;init(f);}
}
export function bountyCast(f,side,slot,d,env){
 const p=f.p[side],cfg=BOUNTY[p.character],b=init(f);
 if(!cfg||slot==null)return false;
 const {types,reach:rr,damage:dd,color}=cfg,type=types[slot],reach=rr[slot],damage=dd[slot],a=d*Math.PI/4;
 const {foes,solid,hit,move}=env;
 const target=foes(side),line=(w)=>lineTargets(f,p,a,reach,w,target,solid),arc=(w)=>arcTargets(f,p,a,reach,w,target,solid);
 const strike=list=>{for(const [,e] of list)hit(e,damage* (p.attackMultiplier||1),side);};
 if(['trap','mine','wall'].includes(type)&&(b.traps.filter(t=>t.side===side).length>=2||!clear(f,p,point(p,a,reach),solid)))return false;
 p.face=['E','SE','S','SW','W','NW','N','NE'][d];p.flash=2;p.bountyPoseUntil=f.tick+5;
 p.wait=({magic:13,counter:12,trap:10,mine:13,wall:9,multi:6,shot:3,retreat:7,thrust:4,pierce:10,lunge:7,slam:8,double:5,wave:5,arc:4,wide:8,shock:5})[type]||5;
 if(type==='counter'){p.bountyCounterUntil=f.tick+9;p.bountyCounterHp=p.hp;p.bountyCounterDamage=damage;p.bountyCounterDir=d;fx(f,p,type,a,reach,color,9);}
 else if(['trap','mine','wall'].includes(type)){
  const pos=point(p,a,reach);
  b.traps.push({...pos,side,type,damage,arm:f.tick+5,until:f.tick+(type==='wall'?55:70),color});
  fx(f,pos,'place',a,type==='wall'?32:24,color,6);
 }
 else if(['magic','shot','retreat'].includes(type)){
  if(type==='retreat'){const [dx,dy]=vec(a);move(side,-dx*43,-dy*43);}
  const pos=point(p,a,17),nearest=target.slice().sort((x,y)=>gap(p,x[1])-gap(p,y[1]))[0]?.[1];const projected=nearest?(nearest.x-pos.x)*Math.cos(a)+(nearest.y-pos.y)*Math.sin(a):90;
  b.shots.push({...pos,side,type,a,damage,reach,distance:0,color,leg:0,firstDistance:clamp(projected+20,85,reach),born:f.tick,until:f.tick+55});
  fx(f,p,'muzzle',a,30,color,3);
 }
 else if(type==='lunge'){const [dx,dy]=vec(a);const before={x:p.x,y:p.y};strike(line(23));move(side,dx*Math.min(60,reach*.58),dy*Math.min(60,reach*.58));fx(f,before,'lunge',a,reach,color,5);}
 else if(type==='thrust'||type==='pierce'){strike(line(type==='thrust'?18:21));fx(f,p,type,a,reach,color,type==='pierce'?7:4);}
 else if(type==='double'){let x=arc(.9);for(const [,e] of x){hit(e,Math.ceil(damage*.55)*(p.attackMultiplier||1),side);hit(e,Math.floor(damage*.45)*(p.attackMultiplier||1),side);}fx(f,p,'double',a,reach,color,6);}
 else if(type==='slam'){strike(target.filter(([,e])=>gap(p,e)<=reach&&clear(f,p,e,solid)));fx(f,p,type,a,reach,color,7);}
 else if(type==='shock'||type==='wave'||type==='wide'||type==='arc'){strike(arc(type==='wide'?1.2:type==='shock'?.7:1));fx(f,p,type,a,reach,color,5);}
 return true;
}
export function bountyStep(f,env,hpBefore){
 if(!f.bounty)return false;
 const {foes,solid,hit}=env,b=f.bounty;
 let changed=!!(b.fx.length||b.shots.length||b.traps.length);
 for(const [side,p] of Object.entries(f.p)){
  if(p.bountyIntroUntil!=null&&f.tick<=p.bountyIntroUntil)changed=true;
  if(!p.bountyCounterUntil)continue;
  const loss=Math.max(0,(hpBefore[side]??p.hp)-p.hp);
  if(loss>0&&f.tick<=p.bountyCounterUntil){
   const a=p.bountyCounterDir*Math.PI/4,candidates=arcTargets(f,p,a,90,1.2,foes(side),solid).sort((x,y)=>gap(p,x[1])-gap(p,y[1]));
   if(candidates.length){p.hp=Math.min(p.maxHp,p.hp+Math.floor(loss*.5));hit(candidates[0][1],p.bountyCounterDamage*(p.attackMultiplier||1),side);fx(f,p,'counterHit',a,90,BOUNTY[p.character].color,5);}
   delete p.bountyCounterUntil;
  }else if(f.tick>=p.bountyCounterUntil)delete p.bountyCounterUntil;
 }
 for(const q of b.shots){
  if(q.done||q.until<=f.tick)continue;
  if(q.reaimAt){
   if(f.tick<q.reaimAt)continue;
   const t=foes(q.side).sort((x,y)=>gap(q,x[1])-gap(q,y[1]))[0]?.[1];
   if(!t){q.done=true;continue;}
   q.a=angle(q,t);q.reaimAt=0;q.leg=1;q.distance=0;
   fx(f,q,'retarget',q.a,45,q.color,5);
  }
  const speed=q.type==='magic'?17:28;
  const [dx,dy]=vec(q.a);
  for(let i=0;i<Math.ceil(speed/4);i++){
   const step=speed/Math.ceil(speed/4);q.x+=dx*step;q.y+=dy*step;q.distance+=step;
   // A wall ends the projectile rather than allowing tracking through it.
   if(q.x<0||q.y<0||q.x>(f.width||680)||q.y>(f.height||400)||solid(f,q.x,q.y)){q.done=true;break;}
   const enemy=foes(q.side).find(([,e])=>!e.air&&gap(q,e)<16);
   if(enemy){hit(enemy[1],q.damage*(f.p[q.side]?.attackMultiplier||1),q.side);fx(f,q,'impact',q.a,24,q.color,5);q.done=true;break;}
  }
  // On a missed initial flight, mark a visible pause and fire once more toward
  // the target's then-current position. The second flight is NOT homing.
  if(!q.done&&q.type==='magic'&&!q.leg&&(q.distance>=q.firstDistance||q.distance>=q.reach)){
   q.reaimAt=f.tick+5;fx(f,q,'warning',q.a,40,q.color,5);
  }else if(q.distance>=q.reach)q.done=true;
 }
 b.shots=b.shots.filter(q=>!q.done&&q.until>f.tick);
 for(const t of b.traps){
  if(t.done||f.tick<t.arm||f.tick>=t.until)continue;
  const radius=t.type==='mine'?45:t.type==='wall'?34:22;
  const victims=foes(t.side).filter(([,e])=>!e.air&&gap(t,e)<=radius&&clear(f,t,e,solid));
  if(!victims.length)continue;
  for(const [,e] of victims){
   hit(e,t.damage*(f.p[t.side]?.attackMultiplier||1),t.side);
   if(t.type==='trap'||t.type==='wall')e.bountySnareUntil=Math.max(e.bountySnareUntil||0,f.tick+(t.type==='trap'?15:8));
  }
  t.done=true;fx(f,t,t.type==='mine'?'slam':'trapHit',0,radius,t.color,7);
 }
 b.traps=b.traps.filter(t=>!t.done&&f.tick<t.until);
 b.fx=b.fx.filter(e=>f.tick<e.until);
 return changed;
}
export function drawBounty(ctx,f,stage='foreground'){
 if(!f.bounty)return;
 for(const t of f.bounty.traps){
  if(stage!=='background')continue;
  ctx.save();ctx.strokeStyle=t.color;ctx.lineWidth=2;ctx.globalAlpha=f.tick<t.arm ? .35 : .85;
  ctx.beginPath();ctx.ellipse(t.x,t.y, t.type==='mine'?45:24, t.type==='mine'?19:10,0,0,Math.PI*2);ctx.stroke();
  if(t.type==='trap'){ctx.beginPath();ctx.moveTo(t.x-19,t.y-9);ctx.lineTo(t.x+19,t.y+9);ctx.moveTo(t.x+19,t.y-9);ctx.lineTo(t.x-19,t.y+9);ctx.stroke();}
  else if(t.type==='wall'){ctx.strokeRect(t.x-20,t.y-17,40,20);}
  else {ctx.fillStyle=t.color;ctx.fillRect(t.x-7,t.y-4,14,8);}
  ctx.restore();
 }
 if(stage==='background')return;
 for(const q of f.bounty.shots){
  ctx.save();ctx.fillStyle=q.color;ctx.strokeStyle=q.color;ctx.lineWidth=3;
  const [dx,dy]=vec(q.a);ctx.beginPath();ctx.moveTo(q.x-dx*18,q.y-dy*18-11);ctx.lineTo(q.x,q.y-11);ctx.stroke();
  ctx.beginPath();ctx.arc(q.x,q.y-11,q.type==='magic'?6:3,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 for(const e of f.bounty.fx){
  const t=clamp((f.tick-e.born)/(e.until-e.born),0,1),r=e.reach,x=e.x,y=e.y-12;
  ctx.save();ctx.strokeStyle=e.color;ctx.fillStyle=e.color;ctx.globalAlpha=Math.max(.23,1-t);ctx.lineWidth=e.type==='pierce'?6:3;
  const line=(a,r)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke();};
  if(['thrust','pierce','lunge','muzzle','retarget'].includes(e.type)){line(e.a,r);line(e.a+.09,r*.8);}
  else if(['counter','counterHit','warning','impact','slam','trapHit','place'].includes(e.type)){ctx.beginPath();ctx.ellipse(x,y,r*(.5+t*.5),r*.38*(.5+t*.5),0,0,Math.PI*2);ctx.stroke();if(e.type==='counter')ctx.fillText('迎撃掌',x-r*.3,y-r*.4);}
  else{ctx.beginPath();ctx.arc(x,y,r*(.55+t*.4),e.a-1,e.a+1);ctx.stroke();if(e.type==='double'){ctx.beginPath();ctx.arc(x,y,r*(.35+t*.4),e.a-.7,e.a+.7);ctx.stroke();}}
  ctx.restore();
 }
 for(const p of Object.values(f.p))if(p.bountySnareUntil>f.tick){ctx.save();ctx.strokeStyle='#eac68e';ctx.lineWidth=2;ctx.strokeRect(p.x-13,p.y-21,26,22);ctx.restore();}
}
