// Optional lab-only target. It is never a campaign enemy or a saved objective.
const facing=['E','SE','S','SW','W','NW','N','NE'];
export function createAwakeningPractice({world,status,canStart,getPlayer,refresh}){
 let target=null,flash=null;
 const button=status.ownerDocument.createElement('button');
 button.type='button';button.id='awakening-practice';button.dataset.gameTouch='';
 button.textContent='攻撃練習';
 status.append(button);
 const label=()=>{button.textContent=target?'練習をやめる':'攻撃練習';button.setAttribute('aria-pressed',String(!!target));};
 const toast=text=>{const el=status.ownerDocument.getElementById('action-toast');if(!el)return;el.textContent=text;el.classList.add('shown');setTimeout(()=>{if(el.textContent===text)el.classList.remove('shown');},1300);};
 const clear=()=>{target=null;label();};
 const space=(x,y,pad)=>x>=pad+8&&y>=pad+8&&x<=world.width-pad-8&&y<=world.height-pad-8&&!world.obstacles.some(o=>x>o.x-pad&&x<o.x+o.w+pad&&y>o.y-pad&&y<o.y+o.h+pad);
 function begin(p){
  const first=Math.max(0,facing.indexOf(p.facing));
  for(const n of [0,1,-1,2,-2,3,-3,4]){
   const i=(first+n+8)%8,a=i*Math.PI/4,dx=Math.cos(a),dy=Math.sin(a),range=43;
   const x=p.x+dx*range,y=p.y+dy*range;
   if([14,28,range].some(d=>!space(p.x+dx*d,p.y+dy*d,d===range?11:3)))continue;
   p.facing=facing[i];
   target={x,y,hp:1,combat:{enabled:true,damage(){
    if(!target)return;
    target.hp=0;flash={x:target.x,y:target.y,age:0};clear();toast('命中！　練習完了');refresh();
   }}};
   label();refresh();return true;
  }
  toast('少し広い場所で試してください');return false;
 }
 button.addEventListener('click',()=>{
  if(target){clear();refresh();}
  else if(canStart())begin(getPlayer());
 });
 function draw(ctx,dt){
  if(flash){
   flash.age+=Math.max(0,dt);
   ctx.save();ctx.globalAlpha=Math.max(0,1-flash.age/.32);ctx.strokeStyle='#ffcf82';ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(flash.x,flash.y-13,6+flash.age*44,0,2*Math.PI);ctx.stroke();ctx.restore();
   if(flash.age>=.32)flash=null;
  }
  if(!target)return;
  const {x,y}=target;ctx.save();
  ctx.fillStyle='#112838b8';ctx.strokeStyle='#90ecfc';ctx.lineWidth=1.4;
  ctx.beginPath();ctx.ellipse(x,y+2,13,5,0,0,2*Math.PI);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-20);ctx.stroke();
  ctx.fillStyle='#214a68';ctx.beginPath();ctx.ellipse(x,y-21,11,11,0,0,2*Math.PI);ctx.fill();ctx.stroke();
  ctx.fillStyle='#91e9fa';ctx.beginPath();ctx.arc(x,y-21,4,0,2*Math.PI);ctx.fill();
  ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.strokeStyle='#14232b';ctx.lineWidth=3;
  ctx.strokeText('標的',x,y-38);ctx.fillStyle='#e0faff';ctx.fillText('標的',x,y-38);ctx.restore();
 }
 function update(p){
  if(target&&Math.hypot(p.x-target.x,p.y-target.y)>120){clear();refresh();}
 }
 label();
 return {get active(){return !!target;},targets:()=>target?[target]:[],draw,update,clear};
}
