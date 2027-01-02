import {WIDTH,HEIGHT,WALLS,getLocalSkills} from './versus-arena-engine.js?v=magicwheel0102';
import {drawRozaDive} from './roza-field-dive-current.js?v=1';
import {drawBarrier} from './field-barrier.js?v=1';
import {sharedSkills} from './versus-story-skills.js?v=calamity0102';
import {createFieldMirrorTimeline,createFieldEventFx,drawFieldDash} from './versus-field-effects.js?v=fieldaudit0101';
import {createFieldBattleBodies} from '../v1.6.54/field-battle-bodies.js?v=3';
import {createRainFieldBody} from './rain-bun-field.js?v=2';
import {createFieldAuthored} from './field-authored-enemy.js?v=1';
import {createFieldStoryBodies} from './field-story-bodies.js?v=1';
import {fieldStature} from '../v1.6.54/field-stature.js?v=1';
import {paintCinematicField} from '../v1.6.39/field-cinematic.js?v=1';
import {drawCampaignGround} from '../v1.6.9/field-maps.js?v=1';
import {drawFieldTraits} from './versus-field-traits.js?v=magicwheel0102';
import {BOUNTY,drawBounty} from './versus-bounty-skills.js?v=traits0102';
const disrobe=new Image();disrobe.src=new URL('./story-assets/wagahai-disrobe-0101.webp',import.meta.url).href;
const bodies=createFieldBattleBodies(),rain=createRainFieldBody(),authored=createFieldAuthored(window,{stableHeight:true}),storyBodies=createFieldStoryBodies(window);
export function makeFieldView(canvas,self,activeSide,scene=null){
 const width=scene?.width||WIDTH,height=scene?.height||HEIGHT;canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d',{alpha:false});rain.ensure();authored.ensure();
 const last={},warm=new Set();
 let id=0,state=null,ground=null;
 const eventFx=createFieldEventFx(),mirrorTimeline=createFieldMirrorTimeline(f=>sharedSkills(f,{visualOnly:true}),e=>eventFx.fallback(e));
 function mirrorFor(f){return mirrorTimeline.update(f,performance.now(),!!state?.paused||!!state?.hostAway||document.hidden);}
 if(scene){ground=document.createElement('canvas');ground.width=width;ground.height=height;const g=ground.getContext('2d');try{if(!paintCinematicField(g,scene))drawCampaignGround(g,scene)}catch{drawCampaignGround(g,scene)}}
 let visualWarning=false;
 function optionalVisual(fn){ctx.save();try{return fn();}catch(e){if(!visualWarning){visualWarning=true;console.warn('対戦演出を一時省略して描画を継続',e);}return false;}finally{ctx.restore();}}
 function frame(ts){
  id=0;if(!state)return;
  // Schedule before drawing: one failing effect must not permanently stop the guest renderer.
  id=requestAnimationFrame(frame);
  const {field,roster}=state;const shared=getLocalSkills(field)||optionalVisual(()=>field.storyEvents?mirrorFor(field):null);
  // Render the same world state through a local camera. Resizing or choosing a
  // viewpoint never changes simulation coordinates, controls, or network state.
  const cameraApi=globalThis.GedouFieldCamera;
  if(cameraApi){
   const rect=canvas.getBoundingClientRect(),w=rect.width||width,h=rect.height||height,dpr=Math.min(2,window.devicePixelRatio||1);
   const px=Math.max(1,Math.round(w*dpr)),py=Math.max(1,Math.round(h*dpr));
   if(canvas.width!==px)canvas.width=px;if(canvas.height!==py)canvas.height=py;
   const side=activeSide?.(state,self)??Object.keys(roster).find(key=>roster[key]?.uid===self),focus=field.p[side],anchor=focus?.hp>0?(last[side]||focus):null;
   const requested=canvas.dataset.viewMode==='near'?'near':'full',camera=cameraApi.layout(w,h,width,height,requested,anchor?.x,anchor?.y);
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#0e171b';ctx.fillRect(0,0,w,h);
   ctx.setTransform(dpr*camera.zoom,0,0,dpr*camera.zoom,-camera.camX*dpr*camera.zoom,-camera.camY*dpr*camera.zoom);
   const z=camera.zoom.toFixed(4);if(canvas.dataset.cameraZoom!==z)canvas.dataset.cameraZoom=z;
   if(canvas.dataset.cameraResolvedMode!==camera.mode)canvas.dataset.cameraResolvedMode=camera.mode;
  }
  if(ground)ctx.drawImage(ground,0,0);else{ctx.fillStyle='#16272b';ctx.fillRect(0,0,WIDTH,HEIGHT);
  ctx.strokeStyle='#203638';ctx.lineWidth=1;
  for(let x=20;x<WIDTH;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,HEIGHT);ctx.stroke();}
  for(let y=20;y<HEIGHT;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(WIDTH,y);ctx.stroke();}
  ctx.strokeStyle='#627775';ctx.strokeRect(1,1,WIDTH-2,HEIGHT-2);
  for(const [x,y,w,h] of (field.walls||WALLS)){ctx.fillStyle='#334950';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#748787';ctx.strokeRect(x+.5,y+.5,w-1,h-1);}}
  eventFx.sync(field,ts,!!state.paused||!!state.hostAway||document.hidden);
  optionalVisual(()=>eventFx.draw(ctx,'background'));optionalVisual(()=>drawBounty(ctx,field,'background'));optionalVisual(()=>drawFieldTraits(ctx,field,'background'));
  for(const fx of field.effects||[]){
   const angle=fx.d*Math.PI/4;
   ctx.save();ctx.strokeStyle=fx.kind==='fan'?'#ff864e':fx.kind==='ring'?'#87e9ff':'#fff0bd';ctx.lineWidth=fx.kind==='beam'?8:3;
   ctx.globalAlpha=.5+(fx.life/6);ctx.beginPath();
   if(['beam','rush'].includes(fx.kind)){ctx.moveTo(fx.x,fx.y-10);ctx.lineTo(fx.x+Math.cos(angle)*fx.range,fx.y-10+Math.sin(angle)*fx.range);}
   else ctx.arc(fx.x,fx.y-7,fx.range*.82,angle-(fx.kind==='ring'||fx.kind==='dive'?Math.PI:.68),angle+(fx.kind==='ring'||fx.kind==='dive'?Math.PI:.68));
   ctx.stroke();ctx.restore();
  }
  for(const q of field.shots||[]){
   ctx.fillStyle=q.kind==='shot'?'#fff7b0':q.kind==='fox'?'#82eaff':'#ff8946';ctx.beginPath();ctx.arc(q.x,q.y-12,q.kind==='shot'?3:6,0,Math.PI*2);ctx.fill();
  }
  if(shared)optionalVisual(()=>shared.draw(ctx,ts));
  const chars=Object.entries(field.p).filter(([,p])=>p.hp>0).sort(([,a],[,b])=>a.y-b.y);
  for(const [side,p] of chars){
   const a=last[side]??={x:p.x,y:p.y};
   a.x+=(p.x-a.x)*.28;a.y+=(p.y-a.y)*.28;
   const x=a.x,y=a.y,moving=Math.hypot(p.x-x,p.y-y)>.9,t=moving?ts/1000:null,pose=moving?1:0,jump=p.diveTime?globalThis.GedouFieldProfile.jumpHeight*p.diveTime/globalThis.GedouFieldProfile.rozaDiveDuration:p.air?globalThis.GedouFieldProfile.jumpHeight*Math.sin((p.air/Math.ceil(globalThis.GedouFieldProfile.jumpSeconds/.1))*Math.PI):0;
   const row=roster[side]||{},own=activeSide?activeSide(state,self)===side:row.uid===self,team=side.startsWith('enemy')?'#ff988b':'#82c9e3';
   if(!warm.has(p.character)){warm.add(p.character);bodies.ensure(p.character);storyBodies.ensure(p.character);}
   ctx.save();ctx.fillStyle='#081216aa';ctx.beginPath();ctx.ellipse(x,y,18,6,0,0,Math.PI*2);ctx.fill();
   if(own){ctx.strokeStyle='#ffe499';ctx.stroke();}
   ctx.restore();
   optionalVisual(()=>drawFieldDash(ctx,p,x,y,ts));
   const w=scene?44:32,h=scene?62:45,left=x-w/2,top=y-h-jump;
   const intro=p.character==='ワガハイ'&&p.bountyIntroUntil>field.tick&&disrobe.complete&&disrobe.naturalWidth?optionalVisual(()=>{const columns=8,rows=1,n=columns*rows,frame=Math.min(n-1,Math.floor(field.tick*n/p.bountyIntroUntil)),sw=disrobe.naturalWidth/columns,sh=disrobe.naturalHeight/rows,extra=1.6;ctx.save();try{ctx.translate(x,y-jump);if(['W','NW','SW'].includes(p.face))ctx.scale(-1,1);ctx.drawImage(disrobe,(frame%columns)*sw,Math.floor(frame/columns)*sh,sw,sh,-h*extra/2,-h*extra*184/192,h*extra,h*extra);}finally{ctx.restore();}return true;}):false;
   const bountyBody=!intro&&!!BOUNTY[p.character]&&optionalVisual(()=>{const size=h/50,poseLife=Math.max(0,((p.bountyPoseUntil||0)-field.tick)*.1);return window.GedouDetailedCombatArt?.drawNpcField(ctx,{visualName:p.character,label:p.character,x,y:y-jump-9*size,facing:p.face,moving,pose:poseLife?{life:poseLife}:null,combat:{flash:Math.max(0,(p.bountyHitUntil||0)-field.tick)}},size,ts/1000);});
   const calamityBody=p.character==='災厄の懐刀'&&optionalVisual(()=>{const event=[...(field.storyEvents||[])].reverse().find(e=>e.side===side&&['punch','low','kick','fan','beam','rush'].includes(e.kind)&&field.tick-e.tick<=6);return window.GedouDetailedCombatArt?.drawCalamityField(ctx,p.face,x,y-jump,h,moving,ts,event?.kind,event?(field.tick-event.tick)*100:0);});
   if(!(intro||bountyBody||calamityBody||shared&&optionalVisual(()=>shared.drawActor(ctx,side,x,y,h,-jump))||storyBodies.draw(ctx,p.character,p.face,pose,left,top,w,h,t)||
        (p.character==='コロ'&&window.GedouKoroArt?.draw(ctx,x,y-jump,h*.62,{direction:p.face}))||rain.draw(ctx,p.character,p.face,pose,left,top,w,h,t,{feet:y-jump})||
        bodies.draw(ctx,p.character,p.face,pose,left,top,w,h,t,{feet:y-jump})||
        authored.draw(ctx,p.character,p.face,pose,left,top,w,h,t,{feet:y-jump})||
        window.GedouMobArt?.draw(p.character=== 'テストダミー'?'監視兵':p.character,p.face,pose,left,top,w,h,ctx))){
    ctx.fillStyle=team;ctx.fillRect(x-8,y-30,16,20);ctx.fillRect(x-5,y-37,10,9);
   }
   if(p.character==='ロザ'&&p.diveTime>0){const angle=p.dive*Math.PI/4;drawRozaDive(ctx,{x,y},{dx:Math.cos(angle),dy:Math.sin(angle),height:jump,remaining:p.diveTime,duration:globalThis.GedouFieldProfile.rozaDiveDuration});}
   if(p.character==='レイン')drawBarrier(ctx,x,y-jump,p.barrier);
   const labelY=y-jump-Math.max(61,fieldStature(p.character)+11);
   ctx.fillStyle='#081216';ctx.fillRect(x-24,labelY,48,5);
   ctx.fillStyle=team;ctx.fillRect(x-23,labelY+1,46*p.hp/p.maxHp,3);
   ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillStyle=own?'#ffe499':'#fff';
   ctx.fillText(p.character+(p.barrier?.bp?' BP'+Math.ceil(p.barrier.bp):'')+(row.uid?'':' CPU'),x,labelY-4);
  }
  optionalVisual(()=>drawBounty(ctx,field,'foreground'));optionalVisual(()=>drawFieldTraits(ctx,field,'foreground'));optionalVisual(()=>eventFx.draw(ctx,'foreground'));
  canvas.dataset.renderedRevision=String(state.revision??'');canvas.dataset.renderedTick=String(field.tick??'');
 }
 return {display(next){if(state?.round!==next.round){for(const k of Object.keys(last))delete last[k];mirrorTimeline.reset();eventFx.reset();}state=next;canvas.dataset.syncRevision=String(next.revision??'');canvas.dataset.syncTick=String(next.field?.tick??'');if(!id)id=requestAnimationFrame(frame);},
 clear(){cancelAnimationFrame(id);id=0;state=null;}};
}
