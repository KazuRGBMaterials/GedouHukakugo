import {canStand,clearRoute,nextWaypoint} from '../v1.6.40/pursuit-routes.js?v=2';
import {anchorEnemySpawns} from './anchor-swarm.js?v=heroassist1229';
// D28: optional, transient helper. No identity explanation or durable story flags.
const NAME='勇者ああああ', QUESTION='私は時に忘れ去られたもの。助けがいるのか？', FAREWELL='私はここからは出られないんだ。';
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const SWORD_RANGE=90,THUNDER_RADIUS=168,BARRIER_RADIUS=144,BARRIER_DURATION=2.7,BARRIER_INTERVAL=17;
const HERO_CYCLE=['sword','thunder','heal'],HERO_DELAYS=[1.35,1.65,3.0];
const dirs={N:[0,-1],NE:[.707,-.707],E:[1,0],SE:[.707,.707],S:[0,1],SW:[-.707,.707],W:[-1,0],NW:[-.707,-.707]};
const direction=(x,y)=>['E','SE','S','SW','W','NW','N','NE'][(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8];
// Coarse hand-built 8-bit sprite, nearest-neighbour block drawing at integer scale.
const sprite=['....tttt....','...tttttt...','..tttttttt..','...ksssk....','...sssss....','....sss.....','...bbbbb....','..gbbbbbg...','..gbbbbbg...','...bbbbb....','...yyyyy....','...bb.bb....','...bb.bb....','...kk.kk....'];
const palette={t:'#b99344',k:'#574029',s:'#f6d39c',b:'#40589e',g:'#76502d',y:'#c7a354'};
export function createForgottenHero(scene,chapter,hero,preview,revisiting){
 if(preview||revisiting||chapter.userMap||chapter.c!==12||scene.name!=='次元城・係留区'||hero!=='メイジ')return null;
 const world=scene.world,spawn=scene.spawn,spots=[{x:spawn.x-64,y:spawn.y-64},{x:spawn.x+64,y:spawn.y-64}];
 const start=spots.find(p=>canStand(p.x,p.y,12,world));if(!start)return null;
 const actor={...start,halfSize:12,facing:'S',moving:false,route:null};
 const object={id:'forgotten-hero',type:'actor',role:'npc',name:NAME,x:start.x-16,y:start.y-16,w:32,h:32,solid:false,dialogue:QUESTION,optionalTalk:true,forgottenHero:true};
 const enemySpawns=scene.anchorSwarm?anchorEnemySpawns(scene):[{x:224,y:480},{x:736,y:480}].filter(p=>canStand(p.x,p.y,15,world)&&distance(p,spawn)>150&&scene.targets.every(t=>distance(t,p)>150)).map((p,i)=>({...p,id:'forgotten-guard-'+i,type:'slash',label:'次元城の番兵',hp:36,halfSize:15,speed:106,xp:2,ink:'#aeb8d3'}));
 let recruited=false,unlocked=false,departed=false,farewell=false,attackLeft=0,cooldown=0,coverCooldown=0,elapsed=0,seq=0,covered=0;
 let cycle=0,lastAction='',fx=null,barrierLeft=0,barrierClock=7.5,barrierFlash=0,barrierCasts=0,barrierBlocks=0;
 const casts={sword:0,thunder:0,heal:0};
 function inBubble(player){return !!(player&&barrierLeft>0&&distance(actor,player)<=BARRIER_RADIUS&&clearRoute(actor.x,actor.y,player.x,player.y,5,world));}
 function hit(e,index,dx,dy,combo=1){
   if(!e?.combat||e.hp<=0)return false;
   e.combat.damage({index,x:e.x,y:e.y,dx,dy,combo,kind:'cast',source:'forgotten-hero',seq:++seq,hit:false},e);
   return true;
 }
 function finishBeat(kind,life,details={}){
  lastAction=kind;casts[kind]++;fx={kind,life,maxLife:life,x:actor.x,y:actor.y,...details};
  cooldown=HERO_DELAYS[cycle];cycle=(cycle+1)%HERO_CYCLE.length;
 }
 function nextHeroBeat(dt,player,target,candidates,play,heal){
  const playerDistance=distance(actor,player),kind=HERO_CYCLE[cycle];
  if(kind==='heal'){
   if(playerDistance>125||!clearRoute(actor.x,actor.y,player.x,player.y,5,world)){moveTo(player,dt,58);return true;}
   if(cooldown>0)return false;
   const restored=heal?.();
   if(restored===null||restored===false)return false;
   actor.facing=direction(player.x-actor.x,player.y-actor.y);
   finishBeat('heal',.9,{px:player.x,py:player.y,restored:restored?.healed??0});play?.('ui');return true;
  }
  if(playerDistance>300)return false;
  const d=target?distance(actor,target):Infinity,range=kind==='sword'?SWORD_RANGE:THUNDER_RADIUS-10;
  if(target&&d>range){moveTo(target,dt,Math.max(38,range-15));return true;}
  if(cooldown>0)return false;
  if(kind==='sword'){
   const dx=target?(target.x-actor.x)/(d||1):(dirs[actor.facing]||dirs.S)[0],dy=target?(target.y-actor.y)/(d||1):(dirs[actor.facing]||dirs.S)[1];
   actor.facing=direction(dx,dy);attackLeft=.28;
   if(target&&d<=SWORD_RANGE)hit(target,1,dx,dy,2);
   finishBeat('sword',.28);play?.('hitSlash');return true;
  }
  const targets=[];
  for(const e of (candidates||[])){
   const r=distance(actor,e);if(r>THUNDER_RADIUS||e.hp<=0||!clearRoute(actor.x,actor.y,e.x,e.y,5,world))continue;
   const dx=(e.x-actor.x)/(r||1),dy=(e.y-actor.y)/(r||1);
   if(hit(e,2,dx,dy))targets.push({x:e.x,y:e.y});
  }
  finishBeat('thunder',.55,{targets});play?.('hitLaser');return true;
 }
 function moveTo(p,dt,stop){
  const wp=nextWaypoint(actor,p,world,dt);actor.moving=false;if(!wp)return;
  const dx=wp.x-actor.x,dy=wp.y-actor.y,d=Math.hypot(dx,dy);if(d<1)return;
  const step=Math.min((scene.anchorSwarm?420:185)*dt,Math.max(0,d-(wp===p?stop:0)));if(step<.1)return;
  const x=actor.x+dx/d*step,y=actor.y+dy/d*step;
  if(clearRoute(actor.x,actor.y,x,y,12,world)){actor.x=x;actor.y=y;actor.facing=direction(dx,dy);actor.moving=true;}
 }
 return {
  object,enemySpawns,question:QUESTION,farewellLine:FAREWELL,
  farewellDialogue:[{speaker:'メイジ',text:'恩に着る。あなたは何者なんだ？'},{speaker:NAME,text:'わからない。忘れてしまった。'},{speaker:NAME,text:FAREWELL},{speaker:NAME,text:'こ　こは　　次げん　城です。'}],
  get recruited(){return recruited},get farewell(){return farewell},get departed(){return departed},
  recruit(){if(!departed){recruited=true;unlocked=true}},
  // The side patrols are dormant until deliberately approached, or recruitment.
  // Straight passage up the centre does not wake them if declined or ignored.
  enemiesAwake(player,enemies){if(recruited||scene.anchorSwarm&&player.y<spawn.y-115||!scene.anchorSwarm&&enemies.some(e=>e.id?.startsWith('forgotten-guard-')&&distance(e,player)<120))unlocked=true;return unlocked;},
  resetForRetry(){Object.assign(actor,{x:start.x,y:start.y,facing:'S',moving:false,route:null});unlocked=recruited;departed=false;farewell=false;attackLeft=0;cooldown=0;coverCooldown=0;covered=0;cycle=0;lastAction='';fx=null;barrierLeft=0;barrierClock=7.5;barrierFlash=0;barrierCasts=0;barrierBlocks=0;casts.sword=casts.thunder=casts.heal=0;},
  anchorBlocked(enemies){if(!scene.anchorSwarm)return false;const goal=scene.targets[0];return (enemies?.enemies||[]).some(e=>e.hp>0&&!e.dormant&&!e.noiseForm&&!e.nonAttacking&&distance(e,goal)<165);},
  beginFarewell(player){if(!recruited||departed)return false;farewell=true;actor.moving=false;attackLeft=0;barrierLeft=0;fx=null;if(distance(actor,player)>100){const p=[{x:player.x-48,y:player.y},{x:player.x+48,y:player.y},{x:player.x,y:player.y+48}].find(p=>canStand(p.x,p.y,12,world)&&clearRoute(player.x,player.y,p.x,p.y,5,world));if(p){actor.x=p.x;actor.y=p.y;}}object.x=player.x-16;object.y=player.y-16;return true;},
  stare(){if(!farewell||departed)return false;actor.facing='S';actor.moving=false;attackLeft=0;fx=null;return true;},
  depart(){if(!farewell)return false;recruited=false;departed=true;farewell=false;return true;},
  coverAttack(enemy,player,play){
   if(!scene.anchorSwarm||!recruited||farewell||departed||!enemy||!player||player.downed||coverCooldown>0||distance(actor,player)>180||!clearRoute(actor.x,actor.y,player.x,player.y,5,world))return false;
   // A nearby companion visibly intercepts a cast; walls still separate him from the player.
   coverCooldown=.40;covered++;actor.facing=direction(enemy.x-actor.x,enemy.y-actor.y);attackLeft=Math.max(attackLeft,.14);play?.('hitSlash');return true;
  },
  barrierProtects(player){
   if(!scene.anchorSwarm||!recruited||departed||farewell||player?.downed||!inBubble(player))return false;
   barrierBlocks++;barrierFlash=.24;return true;
  },
  tick(dt,player,enemies,play,heal){
   if(!recruited||farewell||departed||player.downed)return;
   elapsed+=dt;attackLeft=Math.max(0,attackLeft-dt);cooldown=Math.max(0,cooldown-dt);coverCooldown=Math.max(0,coverCooldown-dt);
   barrierLeft=Math.max(0,barrierLeft-dt);barrierClock=Math.max(0,barrierClock-dt);barrierFlash=Math.max(0,barrierFlash-dt);
   if(fx){fx.life-=dt;if(fx.kind==='heal'){fx.px=player.x;fx.py=player.y;}if(fx.life<=0)fx=null;}
   // The temporary round ward is independent of the three-action rotation.
   if(scene.anchorSwarm&&barrierClock<=0&&distance(actor,player)<=BARRIER_RADIUS-18&&clearRoute(actor.x,actor.y,player.x,player.y,5,world)){
    barrierLeft=BARRIER_DURATION;barrierClock=BARRIER_INTERVAL;barrierCasts++;play?.('ui');
   }
   const candidates=(enemies?.active?enemies.enemies:[]).filter(e=>e.hp>0&&!e.dormant&&!e.noiseForm&&distance(e,player)<(scene.anchorSwarm?340:200)&&distance(e,actor)<(scene.anchorSwarm?380:210)&&clearRoute(actor.x,actor.y,e.x,e.y,5,world)).sort((a,b)=>Number(!!a.nonAttacking)-Number(!!b.nonAttacking)||distance(actor,a)-distance(actor,b));
   const target=candidates[0];actor.moving=false;
   if(scene.anchorSwarm){
    const thunderFoes=(enemies?.active?enemies.enemies:[]).filter(e=>e.hp>0&&!e.dormant&&!e.noiseForm&&distance(e,actor)<=THUNDER_RADIUS);
    if(nextHeroBeat(dt,player,target,thunderFoes,play,heal))return;
    if(distance(actor,player)>64){
     const [dx,dy]=dirs[player.facing]||dirs.S,behind={x:player.x-dx*50,y:player.y-dy*50};
     moveTo(canStand(behind.x,behind.y,12,world)?behind:player,dt,24);
    }
    return;
   }
   if(attackLeft>0)return;
   if(target&&distance(actor,player)<220){
    const d=distance(actor,target);
    if(!scene.anchorSwarm&&d<46&&cooldown<=0){
     const dx=(target.x-actor.x)/(d||1),dy=(target.y-actor.y)/(d||1);
     actor.facing=direction(dx,dy);attackLeft=.24;cooldown=.55;
     enemies.receive({index:1,x:actor.x,y:actor.y,dx,dy,facing:actor.facing,combo:1,kind:'cast'},{source:'forgotten-hero',seq:++seq});
     play?.('hitSlash');return;
    }
    if(d>(scene.anchorSwarm?120:42)){moveTo(target,dt,scene.anchorSwarm?105:34);return;}
   }
   if(distance(actor,player)>64){
    const [dx,dy]=dirs[player.facing]||dirs.S;
    const behind={x:player.x-dx*50,y:player.y-dy*50};
    moveTo(canStand(behind.x,behind.y,12,world)?behind:player,dt,24);
   }
  },
  draw(c){
   if(departed)return;
   const a=actor,scale=3;
   if(barrierLeft>0){c.save();c.translate(a.x,a.y);c.fillStyle=barrierFlash>0?'#86d7ff3c':'#6fbfff14';c.strokeStyle=barrierFlash>0?'#fff9cf':'#a9efff';c.lineWidth=barrierFlash>0?5:2.5;c.shadowColor='#78caff';c.shadowBlur=barrierFlash>0?15:5;c.beginPath();c.arc(0,0,BARRIER_RADIUS,0,Math.PI*2);c.fill();c.stroke();c.setLineDash([8,10]);c.strokeStyle='#b4edff8e';c.beginPath();c.arc(0,0,BARRIER_RADIUS-5,0,Math.PI*2);c.stroke();c.restore();}
   const fxNow=fx;if(fxNow?.kind==='thunder'){c.save();c.globalAlpha=Math.min(1,fxNow.life/.22);c.strokeStyle='#9feaff';c.lineWidth=2;c.beginPath();c.arc(fxNow.x,fxNow.y,THUNDER_RADIUS,0,Math.PI*2);c.stroke();const ends=fxNow.targets.length?fxNow.targets:Array.from({length:6},(_,i)=>({x:fxNow.x+Math.cos(i*Math.PI/3)*THUNDER_RADIUS*.84,y:fxNow.y+Math.sin(i*Math.PI/3)*THUNDER_RADIUS*.84}));for(let i=0;i<ends.length;i++){const p=ends[i],dx=p.x-fxNow.x,dy=p.y-fxNow.y,len=Math.hypot(dx,dy)||1;c.beginPath();c.moveTo(fxNow.x,fxNow.y-20);for(let j=1;j<6;j++){const f=j/6,k=(j%2===0?1:-1)*(6+3*Math.sin(i*2+j));c.lineTo(fxNow.x+dx*f-dy/len*k,fxNow.y-20+dy*f+dx/len*k);}c.lineTo(p.x,p.y);c.strokeStyle='#a3d4ff';c.lineWidth=6;c.shadowColor='#51bfff';c.shadowBlur=13;c.stroke();c.strokeStyle='#fffec6';c.lineWidth=2;c.stroke();}c.restore();}
   if(fxNow?.kind==='heal'){c.save();const t=1-fxNow.life/fxNow.maxLife;c.translate(fxNow.px,fxNow.py-14);c.globalAlpha=Math.min(1,fxNow.life/.35);c.strokeStyle='#a6ffbc';c.lineWidth=3;c.shadowColor='#67ffb6';c.shadowBlur=13;c.beginPath();c.arc(0,12,20+28*t,0,Math.PI*2);c.stroke();c.strokeStyle='#f0ffe1';for(let i=0;i<8;i++){const angle=i*Math.PI/4+t*2,x=Math.cos(angle)*(25+15*t),y=Math.sin(angle)*14-20*t;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.moveTo(x,y-4);c.lineTo(x,y+4);c.stroke();}c.font='bold 13px sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#123f2b';c.strokeText('ヒール　HP全回復',0,-27-12*t);c.fillStyle='#c6ffcd';c.fillText('ヒール　HP全回復',0,-27-12*t);c.restore();}
    c.save();c.translate(Math.round(a.x),Math.round(a.y));
   c.imageSmoothingEnabled=false;c.globalAlpha=.55;c.fillStyle='#131827';c.fillRect(-16,0,32,4);c.globalAlpha=1;
   if(a.facing.includes('W'))c.scale(-1,1);
   const bob=a.moving?Math.floor(elapsed*9)%2*3:0;
   sprite.forEach((row,y)=>[...row].forEach((k,x)=>{if(!palette[k])return;c.fillStyle=palette[k];const leg=a.moving&&y>=11&&x<6?bob:0;c.fillRect((x-6)*scale,(y-14)*scale-leg,scale,scale);}));
   c.fillStyle='#b9d7df';if(attackLeft>0){c.fillRect(13,-28,29,4);c.fillStyle='#fff2b8';c.fillRect(12,-32,22,3);}else{c.fillRect(12,-29,4,22);c.fillStyle='#9e7448';c.fillRect(8,-8,12,4);}
   c.restore();
   if(attackLeft>0){const [dx,dy]=dirs[a.facing]||dirs.E;c.save();c.translate(a.x,a.y-18);c.rotate(Math.atan2(dy,dx));c.strokeStyle='#f9e5ac';c.lineWidth=5;c.beginPath();c.arc(7,0,scene.anchorSwarm?SWORD_RANGE:34,-.85,.85);c.stroke();c.restore();}
  },
  snapshot(){return {recruited,departed,farewell,x:actor.x,y:actor.y,attackCount:seq,covered,unlocked,nextAction:HERO_CYCLE[cycle],lastAction,casts:{...casts},barrierActive:barrierLeft>0,barrierLeft,barrierCasts,barrierBlocks};}
 };
}
