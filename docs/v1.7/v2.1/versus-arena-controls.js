import {KeyboardInput,ActionState} from '../v1.6.54/versus-field-input.js?v=1';
import {ACTIONS,FACES,facing} from './versus-arena-engine.js?v=magicwheel0102';
import {ActionButtons} from './common-field-actions.js?v=versusvariants0101';
import {JoystickInput} from './common-field-joystick.js?v=1';
import {barrierLabel} from './field-barrier.js?v=1';
import {BOUNTY} from './versus-bounty-skills.js?v=traits0102';
import {fieldTraitProfile} from './versus-field-traits.js?v=magicwheel0102';
const PROFILE=globalThis.GedouFieldProfile,variants=globalThis.GedouMageProgression;
export function makeFieldControls({root,send,player}){
 const id=x=>root.querySelector('#'+x);
 const state=new ActionState(),joy=new JoystickInput(id('joystick'),id('joystick-knob'),on=>state.setDashSource('touch',on)),keys=new KeyboardInput(window,on=>state.setDashSource('keys',on));
 const originalJump=state.jump.bind(state),p={facing:'S',x:0,y:0};
 let localAirUntil=0,active=true,lastMove='',sentAt=0,prev=performance.now(),roundName='',lastBarrier='';
 const direction=()=>{if(skills.fireCharge?.elapsed>=PROFILE.chargeStop)return {x:0,y:0};const a=joy.direction();if(Math.hypot(a.x,a.y)>.01)return a;return keys.direction();};
 const avatar=()=>{const row=player(),d=direction();p.facing=Math.hypot(d.x,d.y)>.025?facing(d.x,d.y):row?.face||'S';p.x=row?.x||0;p.y=row?.y||0;return p;};
 const chosen=()=>player()?.character;
 const enabled=()=>active&&!!player()?.hp;
 const allowed=kind=>variants.fieldAllows(chosen(),player()?.variant,kind.replace(/^(fan|fire)[1-4]$/,'$1'));
 const airborne=()=>localAirUntil>performance.now()||!!player()?.air;
 const enqueue=(kind,face=avatar().facing)=>{
  if(!enabled()||!allowed(kind))return false;
  const dir=FACES.indexOf(face),action=ACTIONS.indexOf(kind);
  if(dir<0||action<0)return false;
  send({kind:'reserve',command:'quick',x:action,y:dir,target:''},true);
  return true;
 };
 state.jump=()=>{if(!enabled()||actions.menuOpen||airborne()||!originalJump())return false;
  localAirUntil=performance.now()+PROFILE.jumpSeconds*1000;return enqueue('jump');};
 const degrees=angle=>FACES[(Math.round(angle/(Math.PI/4))+8)%8];
 const makeCharge=player=>({facing:player.facing,angle:FACES.indexOf(player.facing)*Math.PI/4,start:performance.now(),get elapsed(){return (performance.now()-this.start)/1000;}});
 const skills={
  fireCharge:null,laserCharge:null,laserChargeMinSeconds:1.5,
  beginFireCharge(player){if(!enabled()||!allowed((['メイジ','災厄の懐刀'].includes(chosen()))?'fan':'fire')||this.fireCharge||this.laserCharge)return false;this.fireCharge=makeCharge(player);return true;},
  adjustFireAim(delta){const q=this.fireCharge;if(q){q.angle+=delta;q.facing=degrees(q.angle);}},
  releaseFireCharge(){const q=this.fireCharge;this.fireCharge=null;const level=Math.min(4,Math.max(0,Math.round((q?.elapsed||0)/PROFILE.fireChargeMax*4)));return q&&enqueue((['メイジ','災厄の懐刀'].includes(chosen()))?(level?'fan'+level:'fan'):(level?'fire'+level:'fire'),q.facing);},
  cancelFireCharge(){this.fireCharge=null;},
  beginLaserCharge(player){if(!enabled()||!allowed('beam')||this.fireCharge||this.laserCharge)return false;this.laserCharge=makeCharge(player);return true;},
  cancelLaserCharge(){this.laserCharge=null;},
  get aerialSlash(){return chosen()==='ロザ'&&airborne()?{roza:true}:null;},
  cast(index,player){const kind=index===1?(chosen()==='ロザ'&&airborne()?'dive':'slash'):index===2?'beam':'rush';
    return (kind!=='dive'||airborne())&&enqueue(kind,player.facing);}
 };
 let lastFoxDir=-1;
 const api={
  __gedoRoomPort:{canAttack:enabled,getHp:()=>player()?.hp||0},
  __gedouMageFanName:()=>(fieldTraitProfile(player())||BOUNTY[chosen()])?.names[0]||((['メイジ','災厄の懐刀'].includes(chosen()))?'灼紅砲':null),
  __gedouFieldMeleeOnly:()=>(['メイジ','災厄の懐刀'].includes(chosen()))&&player()?.variant==='early',
  __gedouFieldSkillAvailable:index=>allowed(['fan','punch','beam','rush'][index]),
  __gedouFieldSkillName:index=>(fieldTraitProfile(player())||BOUNTY[chosen()])?.names[index]||variants.fieldName(chosen(),player()?.variant,['fan','punch','beam','rush'][index]),
  __gedouRozaAirName:()=>chosen()==='ロザ'&&airborne()?'落月斬':null,
  __gedouRainShotActive:()=>chosen()==='レイン',
  __gedouRainFieldShot:()=>enqueue('shot'),
  __gedouRainBarrierActive:()=>chosen()==='レイン',
  __gedouRainFieldBarrier:()=>player()?.barrier?.cooldown>0?false:enqueue('barrier'),
  __gedouRainBarrierLabel:()=>barrierLabel(player()?.barrier),
  __gedouRozaActive:()=>chosen()==='ロザ',
  __gedouMageMelee:{active:()=>(['メイジ','災厄の懐刀'].includes(chosen())),inAir:airborne,busy:()=>false,
   use(kind,_,face){return enqueue(({punch:'punch',low:'low',air:'kick'})[kind],face)?({punch:'パンチ',low:'下段蹴り',air:'飛び蹴り'})[kind]:false;}},
  __gedouNayutaFoxInput:{active:()=>chosen()==='那由多',cast(kind){
   // Common FIELD input uses 'line'; the existing arena wire opcode is 'fox'.
   // Return the accepted wire name so the same Y gesture can steer its shot.
   const wire=kind==='line'?'fox':kind;
   if(!enqueue(wire))return null;
   if(wire==='fox')lastFoxDir=-1;
   return wire;
  },aim(kind,dx,dy){
   if(kind!=='fox'||Math.hypot(dx,dy)<14)return;
   const face=facing(dx,dy),d=FACES.indexOf(face);
   // Distinct eight-direction changes only; the versus outbox already coalesces
   // steer packets, so no time gate can swallow the final/flick direction.
   if(d!==lastFoxDir&&enqueue('steer',face))lastFoxDir=d;
  },release(){}}
 };
 const win=new Proxy(window,{get(target,key){if(key in api)return api[key];const v=Reflect.get(target,key,target);return typeof v==='function'?v.bind(target):v;}});
 const ui={hud:id('field-skill-hud'),menu:id('field-menu'),menuClose:id('field-menu-close'),toast:id('field-toast')};
 const actions=new ActionButtons(state,document,win,ui,skills,avatar,()=>true);
 // A confirms the arena's menu; there are no story interactions here.
 const notify=actions.notify.bind(actions);actions.notify=message=>{const n=(fieldTraitProfile(player())||BOUNTY[chosen()])?.names;if(n)message=message.replace(/炎弾/g,n[0]).replace(/斬撃/g,n[1]).replace(/レーザー/g,n[2]).replace(/超高速突撃/g,n[3]);notify(message);};
 actions.confirm=()=>{if(actions.menuOpen)actions.toggleMenu(false);};
 const blur=()=>{if(joy.activePointer!=null)joy.onEnd({pointerId:joy.activePointer,type:'pointercancel'});};
 window.addEventListener('blur',blur);
 const wheelButton=id('field-panjandrum');
 const launchWheel=()=>{if(chosen()==='ヘルオル'&&enabled()&&!player()?.wait&&!player()?.air&&enqueue('panjandrum'))actions.notify('パンジャンドラム：炎輪を放つ！');};
 if(wheelButton)wheelButton.onclick=launchWheel;
 const wheelKey=e=>{if(e.code==='KeyT'&&!e.repeat&&!actions.menuOpen&&chosen()==='ヘルオル'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName||'')){e.preventDefault();launchWheel();}};
 window.addEventListener('keydown',wheelKey);
 let frame=0;
 function update(ts){
  if(!active)return;
  if(wheelButton){wheelButton.hidden=chosen()!=='ヘルオル';wheelButton.disabled=!enabled()||!!player()?.wait||!!player()?.air;}
  state.tick((ts-prev)/1000);prev=ts;
  const d=enabled()&&!actions.menuOpen?direction():{x:0,y:0};
  const x=15+Math.round(d.x*15),y=15+Math.round(d.y*15),dash=state.isDashing()&&(x!==15||y!==15);
  const mark=x+','+y+','+dash;
  if(enabled()&&((mark!==lastMove&&ts-sentAt>=55)||((x!==15||y!==15)&&ts-sentAt>=150))){
   lastMove=mark;sentAt=ts;send({kind:'landing',command:'',x,y,target:dash?'player':''},false);
  }
  frame=requestAnimationFrame(update);
 }
 frame=requestAnimationFrame(update);
 return {reset(){actions.cancelGestures();state.reset();localAirUntil=0;lastMove="";blur();keys.onBlur();actions.updateHud();},sync(){const name=chosen(),identity=name+'|'+(player()?.variant||''),bp=name==='レイン'?barrierLabel(player()?.barrier):'';if(identity!==roundName){roundName=identity;actions.cancelGestures();state.reset();actions.updateHud();}else if(bp!==lastBarrier)actions.updateHud();lastBarrier=bp;},
  clear(){if(wheelButton){wheelButton.hidden=true;wheelButton.onclick=null;}window.removeEventListener('keydown',wheelKey);active=false;cancelAnimationFrame(frame);actions.dispose();joy.dispose();keys.dispose();
   window.removeEventListener('blur',blur);ui.menu.hidden=true;}
 };
}
