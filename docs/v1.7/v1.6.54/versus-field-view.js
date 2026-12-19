import {WIDTH,HEIGHT,WALLS} from './versus-field.js?v=2';
import {createFieldBattleBodies} from './field-battle-bodies.js?v=3';
import {createRainFieldBody} from './rain-field-body.js?v=3';
import {createFieldAuthored} from '../v1.6.51/field-authored.js?v=3';
import {fieldStature} from './field-stature.js?v=1';
const bodies=createFieldBattleBodies(),rain=createRainFieldBody(),authored=createFieldAuthored(window,{stableHeight:true});
export function makeFieldView(canvas,self,activeSide){
 const ctx=canvas.getContext('2d',{alpha:false});rain.ensure();authored.ensure();
 const last={},warm=new Set();
 let id=0,state=null;
 function frame(ts){
  if(!state)return;
  const {field,roster}=state;
  ctx.fillStyle='#16272b';ctx.fillRect(0,0,WIDTH,HEIGHT);
  ctx.strokeStyle='#203638';ctx.lineWidth=1;
  for(let x=20;x<WIDTH;x+=32){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,HEIGHT);ctx.stroke();}
  for(let y=20;y<HEIGHT;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(WIDTH,y);ctx.stroke();}
  ctx.strokeStyle='#627775';ctx.strokeRect(1,1,WIDTH-2,HEIGHT-2);
  for(const [x,y,w,h] of WALLS){ctx.fillStyle='#334950';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#748787';ctx.strokeRect(x+.5,y+.5,w-1,h-1);}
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
  const chars=Object.entries(field.p).filter(([,p])=>p.hp>0).sort(([,a],[,b])=>a.y-b.y);
  for(const [side,p] of chars){
   const a=last[side]??={x:p.x,y:p.y};
   a.x+=(p.x-a.x)*.28;a.y+=(p.y-a.y)*.28;
   const x=a.x,y=a.y,moving=Math.hypot(p.x-x,p.y-y)>.9,t=moving?ts/1000:null,pose=moving?1:0,jump=p.air?28*Math.sin((p.air/6)*Math.PI):0;
   const row=roster[side],own=activeSide?activeSide(state,self)===side:row.uid===self,team=side.startsWith('enemy')?'#ff988b':'#82c9e3';
   if(!warm.has(p.character)){warm.add(p.character);bodies.ensure(p.character);}
   ctx.save();ctx.fillStyle='#081216aa';ctx.beginPath();ctx.ellipse(x,y,18,6,0,0,Math.PI*2);ctx.fill();
   if(own){ctx.strokeStyle='#ffe499';ctx.stroke();}
   ctx.restore();
   const w=32,h=45,left=x-w/2,top=y-h-jump;
   if(!(bodies.draw(ctx,p.character,p.face,pose,left,top,w,h,t,{feet:y-jump})||
        rain.draw(ctx,p.character,p.face,pose,left,top,w,h,t,{feet:y-jump})||
        authored.draw(ctx,p.character,p.face,pose,left,top,w,h,t,{feet:y-jump})||
        window.GedouMobArt?.draw(p.character=== 'テストダミー'?'監視兵':p.character,p.face,pose,left,top,w,h,ctx))){
    ctx.fillStyle=team;ctx.fillRect(x-8,y-30,16,20);ctx.fillRect(x-5,y-37,10,9);
   }
   const labelY=y-jump-Math.max(61,fieldStature(p.character)+11);
   ctx.fillStyle='#081216';ctx.fillRect(x-24,labelY,48,5);
   ctx.fillStyle=team;ctx.fillRect(x-23,labelY+1,46*p.hp/p.maxHp,3);
   ctx.font='11px system-ui';ctx.textAlign='center';ctx.fillStyle=own?'#ffe499':'#fff';
   ctx.fillText(p.character+(row.uid?'':' CPU'),x,labelY-4);
  }
  id=requestAnimationFrame(frame);
 }
 return {display(next){if(state?.round!==next.round)for(const k of Object.keys(last))delete last[k];state=next;if(!id)id=requestAnimationFrame(frame);},
 clear(){cancelAnimationFrame(id);id=0;state=null;}};
}
