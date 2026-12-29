import {canStand,clearRoute,nextWaypoint} from '../v1.6.40/pursuit-routes.js?v=2';
import {anchorEnemySpawns} from './anchor-swarm.js?v=anchormaze1229';
// D28: optional, transient helper. No identity explanation or durable story flags.
const NAME='勇者ああああ', QUESTION='私は時に忘れ去られたもの。助けがいるのか？', FAREWELL='私はここからは出られないんだ。';
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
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
  resetForRetry(){Object.assign(actor,{x:start.x,y:start.y,facing:'S',moving:false,route:null});unlocked=recruited;departed=false;farewell=false;attackLeft=0;cooldown=0;coverCooldown=0;covered=0;},
  anchorBlocked(enemies){if(!scene.anchorSwarm)return false;const goal=scene.targets[0];return (enemies?.enemies||[]).some(e=>e.hp>0&&!e.dormant&&!e.noiseForm&&!e.nonAttacking&&distance(e,goal)<165);},
  beginFarewell(player){if(!recruited||departed)return false;farewell=true;actor.moving=false;attackLeft=0;object.x=player.x-16;object.y=player.y-16;return true;},
  depart(){if(!farewell)return false;recruited=false;departed=true;farewell=false;return true;},
  coverAttack(enemy,player,play){
   if(!scene.anchorSwarm||!recruited||farewell||departed||!enemy||!player||player.downed||coverCooldown>0||distance(actor,player)>180||!clearRoute(actor.x,actor.y,player.x,player.y,5,world))return false;
   // A nearby companion visibly intercepts a cast; walls still separate him from the player.
   coverCooldown=.40;covered++;actor.facing=direction(enemy.x-actor.x,enemy.y-actor.y);attackLeft=Math.max(attackLeft,.14);play?.('hitSlash');return true;
  },
  tick(dt,player,enemies,play){
   if(!recruited||farewell||departed||player.downed)return;
   elapsed+=dt;attackLeft=Math.max(0,attackLeft-dt);cooldown=Math.max(0,cooldown-dt);coverCooldown=Math.max(0,coverCooldown-dt);
   const candidates=(enemies?.active?enemies.enemies:[]).filter(e=>e.hp>0&&!e.dormant&&!e.noiseForm&&distance(e,player)<(scene.anchorSwarm?340:200)&&distance(e,actor)<(scene.anchorSwarm?380:210)&&clearRoute(actor.x,actor.y,e.x,e.y,5,world)).sort((a,b)=>Number(!!a.nonAttacking)-Number(!!b.nonAttacking)||distance(actor,a)-distance(actor,b));
   const target=candidates[0];actor.moving=false;if(attackLeft>0)return;
   if(target&&distance(actor,player)<(scene.anchorSwarm?330:220)){
    const d=distance(actor,target);
    if(scene.anchorSwarm&&d<=155&&cooldown<=0){
     const dx=(target.x-actor.x)/(d||1),dy=(target.y-actor.y)/(d||1);actor.facing=direction(dx,dy);attackLeft=.14;cooldown=.19;
     // The optional hero cuts through the swarm with a broad, visible game sword strike.
     let struck=0;
     for(const e of candidates){
      const ex=e.x-actor.x,ey=e.y-actor.y,r=Math.hypot(ex,ey);
      if(e.hp<=0||r>175||r>1&&(ex*dx+ey*dy)/r<-.35||!clearRoute(actor.x,actor.y,e.x,e.y,5,world))continue;
      e.combat.damage({index:1,x:e.x,y:e.y,dx,dy,combo:3,kind:'cast',source:'forgotten-hero',seq:++seq,hit:false},e);struck++;
     }
     if(struck)play?.('hitSlash');return;
    }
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
   const a=actor,scale=3; c.save();c.translate(Math.round(a.x),Math.round(a.y));
   c.imageSmoothingEnabled=false;c.globalAlpha=.55;c.fillStyle='#131827';c.fillRect(-16,0,32,4);c.globalAlpha=1;
   if(a.facing.includes('W'))c.scale(-1,1);
   const bob=a.moving?Math.floor(elapsed*9)%2*3:0;
   sprite.forEach((row,y)=>[...row].forEach((k,x)=>{if(!palette[k])return;c.fillStyle=palette[k];const leg=a.moving&&y>=11&&x<6?bob:0;c.fillRect((x-6)*scale,(y-14)*scale-leg,scale,scale);}));
   c.fillStyle='#b9d7df';if(attackLeft>0){c.fillRect(13,-28,29,4);c.fillStyle='#fff2b8';c.fillRect(12,-32,22,3);}else{c.fillRect(12,-29,4,22);c.fillStyle='#9e7448';c.fillRect(8,-8,12,4);}
   c.restore();
   if(attackLeft>0){const [dx,dy]=dirs[a.facing]||dirs.E;c.save();c.translate(a.x,a.y-18);c.rotate(Math.atan2(dy,dx));c.strokeStyle='#f9e5ac';c.lineWidth=5;c.beginPath();c.arc(7,0,scene.anchorSwarm?122:34,-.85,.85);c.stroke();c.restore();}
  },
  snapshot(){return {recruited,departed,farewell,x:actor.x,y:actor.y,attackCount:seq,covered,unlocked};}
 };
}
