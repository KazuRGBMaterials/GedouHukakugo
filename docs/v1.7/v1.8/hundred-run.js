// Hundred Shadows: deterministic long-corridor encounter. No extra assets or oversized canvas.
export const HUNDRED=Object.freeze({width:60000,height:352,center:176,maxSpeed:1800,accel:640,count:300});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function prepareHundred(scene,goals){
 const r=HUNDRED,route=[15500,30500,45500,59550].map(x=>[x,r.center]);
 const obstacles=[];const spawns=[];
 // 75 closely spaced formations (4 enemies each); exact 300 physical enemies.
 for(let wave=0;wave<75;wave++)for(let lane=0;lane<4;lane++){
  const n=wave*4+lane,x=1400+wave*770+(lane%2)*76,y=r.center+[-66,-20,20,66][lane]+((wave%3)-1)*6;
  const roster=[
   {label:'ネームレス',visualName:'ネームレス',type:'slash',role:'runner',hp:60,speed:135,renderSize:1.05,ink:'#aeb8d3',xp:2},
   {label:'監視兵',visualName:'監視兵',type:'fire',role:'shooter',hp:48,speed:110,renderSize:1.04,ink:'#adc2a8',xp:2},
   {label:'サイボーグ',visualName:'サイボーグ',type:'slash',role:'heavy',hp:85,speed:105,renderSize:1.35,ink:'#eaa985',xp:3},
   {label:'ヘルハウンド',type:'slash',role:'runner',hp:42,speed:175,renderSize:1.1,ink:'#da8397',xp:2},
   {label:'ナレノハテ',type:'slash',role:'heavy',hp:74,speed:95,renderSize:1.15,ink:'#bb9c84',xp:3},
   {label:'追手',visualName:'追手',type:'fire',role:'shooter',hp:55,speed:145,renderSize:1.0,ink:'#b5acd5',xp:2}
  ];
  const variant=roster[(n+Math.floor(wave/6))%roster.length];
  spawns.push({id:'hundred-'+n,...variant,x,y,halfSize:15,hundredShadow:true});
 }
 return {...scene,hundredRun:true,width:r.width,height:r.height,spawn:{x:160,y:r.center},route,targets:route.map(([x,y],i)=>({x,y,name:goals[i],type:'object'})),objects:[],paths:[],enemies:[],hundredSpawns:spawns,world:{...scene.world,width:r.width,height:r.height,obstacles}};
}
export function paintHundredTile(c,w=384,h=HUNDRED.height){
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#10101d');g.addColorStop(.18,'#2a273a');g.addColorStop(.5,'#51464c');g.addColorStop(.82,'#2a273a');g.addColorStop(1,'#10101d');c.fillStyle=g;c.fillRect(0,0,w,h);
 let seed=173;for(let i=0;i<900;i++){seed=seed*16807%2147483647;let x=seed%w;seed=seed*16807%2147483647;let y=seed%h;c.fillStyle=i%3?'#aea2ad15':'#09071029';c.fillRect(x,y,1+i%5,1+i%2);}
 c.strokeStyle='#9f8cb05a';c.lineWidth=2;for(const y of [44,h-44]){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
 c.strokeStyle='#ebbd8055';c.setLineDash([22,38]);c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();c.setLineDash([]);
 for(let x=0;x<w;x+=96){c.strokeStyle='#291e3075';c.beginPath();c.moveTo(x,48);c.lineTo(x+15,100);c.lineTo(x-10,140);c.stroke();}
}
export function createHundredRun(scene,{play,award,onCheckpoint,onDone}){
 const r=HUNDRED,ghosts=[],sparks=[];let speed=0,heldLast=false,hits=0,kills=0,impactSound=0,finish=-1,flash=0,shakeLeft=0,shakePower=0,shakeAge=0;
 const hitCooldown=new Map();
 function reset(){speed=0;heldLast=false;hits=0;kills=0;impactSound=0;finish=-1;flash=0;shakeLeft=0;shakePower=0;shakeAge=0;ghosts.length=0;sparks.length=0;hitCooldown.clear();}
 function effects(dt){
  flash=Math.max(0,flash-dt);impactSound=Math.max(0,impactSound-dt);shakeLeft=Math.max(0,shakeLeft-dt);shakeAge+=dt;if(!shakeLeft)shakePower=0;
  for(const e of ghosts){e.age+=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=Math.pow(.53,dt);e.vy*=Math.pow(.48,dt);}
  for(let i=ghosts.length-1;i>=0;i--)if(ghosts[i].age>=ghosts[i].duration)ghosts.splice(i,1);
  for(const p of sparks){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}
  for(let i=sparks.length-1;i>=0;i--)if(sparks[i].life<=0)sparks.splice(i,1);
  for(const [id,t] of hitCooldown){if(t<=dt)hitCooldown.delete(id);else hitCooldown.set(id,t-dt);}
 }
 function step(player,dir,dt,held,enemies,combat,cursor){
  dt=clamp(dt,0,.05);effects(dt);
  if(finish>=0){finish+=dt;
   // Do not stop at the goal line. Momentum is proportional to arrival speed, and the camera stays clamped to the map.
   const distance=speed*dt;speed=Math.max(0,speed-650*dt);player.x=Math.min(r.width+180,player.x+distance);player.facing='E';
   if(player.x>=r.width+180)speed=0;player.moving=speed>1;player.runwayGlideSpeed=speed;heldLast=player.moving;
   if(finish>=1.15){finish=-2;speed=0;heldLast=false;player.moving=false;player.runwayGlideSpeed=0;onDone();}return true;}
  if(finish===-2)return true;
  if(!held){speed=0;heldLast=false;player.runwayGlideSpeed=0;return false;}
  heldLast=true;
  speed=Math.min(r.maxSpeed,speed+r.accel*dt);
  const ratio=speed/r.maxSpeed,old={x:player.x,y:player.y};
  player.x=Math.min(r.width-20,player.x+speed*dt);player.y=clamp(player.y+(Math.abs(dir.y)>.15?dir.y*245:0)*dt,64,r.height-64);
  player.facing='E';player.moving=player.x>old.x;player.runwayGlideSpeed=speed;
  // Swept segment: at 1800px/s a low frame rate still cannot tunnel through a target.
  const vx0=player.x-old.x,vy0=player.y-old.y,length2=vx0*vx0+vy0*vy0;
  for(const e of enemies.enemies){
   // Speed affects damage/knockback, never the hitbox. Actual body contact only.
   const contact=(player.halfSize||15)+(e.halfSize||15);
   if(e.hp<=0||hitCooldown.has(e.id)||e.x<old.x-contact||e.x>player.x+contact)continue;
   const f=length2>0?clamp(((e.x-old.x)*vx0+(e.y-old.y)*vy0)/length2,0,1):0,xx=old.x+vx0*f,yy=old.y+vy0*f;
   if(Math.hypot(e.x-xx,e.y-yy)>contact)continue;
   const damage=Math.min(e.hp,Math.max(1,Math.round(170*ratio)));hits++;hitCooldown.set(e.id,.35);
   e.hundredChargeHit=true;e.combat.hp=Math.max(0,e.hp-damage);e.combat.regenTimer=0;e.combat.flash=.24;e.combat.onHp(e.combat.hp);e.hundredChargeHit=false;
   const sign=e.y>=player.y?1:-1,vy=sign*(90+ratio*310),vx=300+ratio*1700;
   if(e.hp<=0){
    kills++;ghosts.push({...e,moving:false,age:0,duration:.82,vx,vy,spin:sign*(1.1+ratio*1.4),size:e.renderSize||1.05});
   }else{e.x=Math.min(r.width-22,e.x+30+ratio*95);e.y=clamp(e.y+sign*(18+ratio*40),50,r.height-50);e.windup=null;e.dash=null;e.cooldown=.52;e.combat.impacts.push({damage,life:.25});}
   for(let j=0;j<8;j++){const a=(j-3.5)*.37,life=.18+(j%4)*.07;sparks.push({x:xx+15,y:yy-16,vx:Math.cos(a)*(220+ratio*1100),vy:Math.sin(a)*(160+ratio*400),life,total:life,color:j%3?'#ffaf4e':'#fff4c4'});}
   if(sparks.length>250)sparks.splice(0,sparks.length-250);
   flash=Math.max(flash,.075);
   // Only an actual collision starts a damped kick, independent from movement/collision transforms.
   shakeLeft=.18;shakeAge=0;shakePower=Math.max(shakePower,2.0+ratio*6.5);
   if(impactSound<=0){play(hits%3===0?'impact':hits%3===1?'hitSlash':'hitCharge');impactSound=.082;}
  }
  enemies.enemies=enemies.enemies.filter(e=>e.hp>0);
  for(let i=cursor;i<scene.route.length&&player.x>=scene.route[i][0];i++){
   onCheckpoint(i);if(i===scene.route.length-1){finish=0;play('impact');break;}
  }
  return true;
 }
 function checkWalk(player,cursor){if(finish!==-1)return;for(let i=cursor;i<scene.route.length&&player.x>=scene.route[i][0];i++){onCheckpoint(i);if(i===scene.route.length-1){finish=0;play('impact');break;}}}
 function defeat(e,player){if(ghosts.some(g=>g.id===e.id))return;kills++;const sign=e.y>=player.y?1:-1;ghosts.push({...e,moving:false,age:0,duration:.82,vx:440,vy:sign*170,spin:sign*1.7,size:e.renderSize||1.05});}
 function collect(actors,ctx,drawSprite,time,player){
  for(const e of ghosts){if(Math.abs(e.x-player.x)>1600)continue;actors.push({y:e.y,draw:()=>{
    const p=e.age/e.duration,arc=Math.sin(Math.PI*Math.min(1,p))*54;
    ctx.save();ctx.globalAlpha*=Math.max(0,1-p*p);ctx.translate(e.x,e.y-arc);ctx.rotate(e.spin*p);ctx.translate(-e.x,-e.y);
    drawSprite(ctx,e,e.size,time);ctx.restore();
  }});}
 }
 function draw(c,player,canvas){
  const ratio=speed/r.maxSpeed;
  if(heldLast&&ratio>.06){
   c.save();c.globalCompositeOperation='lighter';const x=player.x,y=player.y-16,len=70+ratio*270;
   const fire=c.createLinearGradient(x-len,y,x+32,y);fire.addColorStop(0,'#ff7b0000');fire.addColorStop(.58,'#ff802e75');fire.addColorStop(.90,'#ffd66bc0');fire.addColorStop(1,'#fff6d4e0');c.fillStyle=fire;
   c.beginPath();c.moveTo(x-len,y);c.lineTo(x-25,y-13-ratio*12);c.lineTo(x+32,y);c.lineTo(x-25,y+13+ratio*12);c.closePath();c.fill();
   for(let i=0;i<16;i++){const t=i/16,px=x-t*len,py=y+Math.sin(player.x*.04+i*4.9)*(4+t*15);c.strokeStyle=i%3?'#ffab457a':'#fff7e4db';c.lineWidth=1+i%3;c.beginPath();c.moveTo(px-12-t*17,py);c.lineTo(px+10,py);c.stroke();}
   c.restore();
  }
  c.save();c.globalCompositeOperation='lighter';for(const p of sparks){c.globalAlpha=Math.min(1,p.life/p.total);c.strokeStyle=p.color;c.lineWidth=2.2;c.beginPath();c.moveTo(p.x-p.vx*.018,p.y-p.vy*.018);c.lineTo(p.x,p.y);c.stroke();}c.restore();
  if(ratio>.45||flash>0){c.save();c.setTransform(1,0,0,1,0,0);const w=canvas.width,h=canvas.height;
   c.globalAlpha=ratio*.35;c.fillStyle='#f5dfc9';for(let n=0;n<20;n++){const x=((n*173-player.x*2.4)%(w+180)+w+180)%(w+180)-90,y=h*(.06+((n*19)%88)/100);if(y>h*.35&&y<h*.65)continue;c.fillRect(x,y,24+ratio*100,1+n%2);}
   if(flash>0){c.globalAlpha=flash/.075*.10;c.fillStyle='#fff5cc';c.fillRect(0,0,w,h);}c.restore();
  }
 }
 function screenShake(reduced=false){if(shakeLeft<=0||reduced)return {x:0,y:0};const a=shakePower*Math.pow(shakeLeft/.18,1.15);return {x:Math.cos(shakeAge*91)*a,y:Math.sin(shakeAge*117+.8)*a*.46};}
 return {step,checkWalk,collect,draw,reset,defeat,screenShake,snapshot:()=>({speed,hits,kills,ghosts:ghosts.length,finish,held:heldLast,shake:shakeLeft}),get speed(){return speed;}};
}
