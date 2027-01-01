// Optional physical practice station in the shelter outpost. Never saved as an enemy.
export function createJessicaTrainingStation({world,spawn,portrait,notify=()=>{}}){
 const clearAt=(x,y,r)=>x>=r+7&&y>=r+7&&x<=world.width-r-7&&y<=world.height-r-7&&
  !(world.obstacles||[]).some(o=>x>o.x-r&&x<o.x+o.w+r&&y>o.y-r&&y<o.y+o.h+r);
 const spot=[[64,55],[56,52],[80,45],[48,38],[72,29]].map(([a,b])=>[spawn.x-a,spawn.y+b])
  .find(([x,y])=>clearAt(x,y,14)&&clearAt(x-28,y-18,16));
 if(!spot)return null;
 const [x,y]=spot,mx=x-28,my=y-18;
 const object={id:'jessica-training-dummy',role:'object',name:'訓練用ダミー',x:x-12,y:y-12,w:24,h:24,solid:false,optionalTalk:true,jessicaTraining:true,dialogue:'訓練モニター'};
 const spec=portrait?.(),image=spec?new Image():null;
 if(image){image.decoding='async';image.src=spec.src;}
 let flash=0,hits=0;
 const target={id:object.id,x,y,hp:1,bodyRadius:11,combat:{enabled:true,damage(){
  target.hp=0;queueMicrotask(()=>{target.hp=1;});hits++;flash=.27;
  if(hits===1)notify('命中！　続けて練習できます');
 }}};
 function advance(dt){flash=Math.max(0,flash-Math.max(0,Number(dt)||0));}
 function drawMonitor(ctx){
  ctx.save();
  ctx.fillStyle='#10182285';ctx.beginPath();ctx.ellipse(mx,my+4,14,5,0,0,7);ctx.fill();
  ctx.fillStyle='#152632';ctx.fillRect(mx-11,my,22,5);ctx.fillRect(mx-2,my-15,4,17);
  ctx.fillStyle='#0a1520';ctx.fillRect(mx-17,my-40,34,27);
  ctx.strokeStyle='#90d3df';ctx.lineWidth=1;ctx.strokeRect(mx-16.5,my-39.5,33,26);
  ctx.fillStyle='#193d4d';ctx.fillRect(mx-14,my-37,28,21);
  if(image?.complete&&image.naturalWidth&&spec.w>0&&spec.h>0){
   ctx.drawImage(image,spec.x,spec.y,spec.w,spec.h,mx-10,my-37,20,21);
  }else{
   ctx.fillStyle='#7bcddc';ctx.fillRect(mx-8,my-30,5,3);ctx.fillRect(mx+3,my-30,5,3);ctx.fillRect(mx-8,my-24,16,1);
  }
  ctx.fillStyle='#62cbe23b';
  for(let i=0;i<21;i+=4)ctx.fillRect(mx-14,my-37+i,28,1);
  ctx.fillStyle='#98ffd5';ctx.fillRect(mx+11,my-16,2,2);
  ctx.restore();
 }
 function drawDummy(ctx){
  ctx.save();ctx.fillStyle='#10182285';ctx.beginPath();ctx.ellipse(x,y+2,14,5,0,0,7);ctx.fill();
  ctx.fillStyle='#485567';ctx.fillRect(x-11,y-2,22,4);ctx.fillRect(x-3,y-15,6,15);
  ctx.translate(x,y-17);if(flash)ctx.rotate(Math.sin(flash*42)*.14);
  ctx.fillStyle=flash?'#e79a44':'#bf8145';ctx.strokeStyle='#4e3229';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(-12,2);ctx.lineTo(-10,-13);ctx.lineTo(-6,-17);ctx.lineTo(6,-17);ctx.lineTo(10,-13);ctx.lineTo(12,2);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(0,-22,6.5,0,7);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#ffdfa1';ctx.beginPath();ctx.arc(0,-8,4.5,0,7);ctx.stroke();ctx.restore();
  ctx.save();ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#101c23';
  ctx.strokeText('訓練用ダミー',x-12,y-52);ctx.fillStyle='#f3e2b9';ctx.fillText('訓練用ダミー',x-12,y-52);ctx.restore();
 }
 // Each object's ground contact is independent. The character may walk
 // between the monitor and dummy, so their bodies must not share one layer.
 function collectDepthActors(actors,ctx,dt){
  advance(dt);
  actors.push({y:my,draw:()=>drawMonitor(ctx)},{y,draw:()=>drawDummy(ctx)});
 }
 function draw(ctx,dt){advance(dt);drawMonitor(ctx);drawDummy(ctx);}
 return {object,targets:()=>[target],draw,collectDepthActors,clear:()=>{flash=0;hits=0;},snapshot:()=>({x,y,mx,my,hits,portrait:!!image?.naturalWidth})};
}

