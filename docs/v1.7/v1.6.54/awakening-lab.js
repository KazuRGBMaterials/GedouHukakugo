/* Visuals/placements for the awakening lab. Required objective list is unchanged. */
const box=(type,x,y,w,h)=>({type,x,y,w,h,solid:true});
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const bounds=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
export function prepareAwakeningLab(scene,legacy=false){
 if(scene.name!=='ラボ・歩行試験'||scene.userTiles)return scene;
 const bedTarget=scene.targets.find(t=>t.type==='pod'||t.type==='bed');
 if(legacy){
  const first=scene.objects.find(o=>o.type==='pod');if(first)first.type='bed';
  if(bedTarget)bedTarget.type='bed';
  return scene;
 }
 if(!bedTarget)return scene;
 bedTarget.type='bed';
 const base=scene.objects.filter(o=>o.type!=='pod'&&o.type!=='bed');
 const rects=[
  box('bed',clamp(bedTarget.x-77,144,scene.width-220),clamp(bedTarget.y-90,132,scene.height-160),154,73),
  box('culture',78,73,80,86),
  box('cryo',580,71,53,113)
 ];
 scene.objects=base;
 // Keep author-edited passability; do not create an unreachable goal under a moved prop.
 const existing=scene.world.obstacles.filter(o=>o.type!=='pod'&&o.type!=='bed');
 const safeRects=rects.filter(o=>!existing.some(p=>bounds(o,p))&&!scene.targets.some(t=>t.x>o.x-10&&t.x<o.x+o.w+10&&t.y>o.y-10&&t.y<o.y+o.h+10));
 scene.world={...scene.world,obstacles:[...existing,...safeRects]};
 const rain={type:'rain',name:'レイン',x:clamp(bedTarget.x+88,120,scene.width-110),y:bedTarget.y+8,facing:'S'};
 const props=[
  {id:'mage-culture',name:'M-AGE培養槽',x:179,y:111,dialogue:'ワーム「M-AGE」の細胞を培養していた槽。'},
  {id:'riri-life-support',name:'生命維持装置',x:591,y:227,dialogue:'四谷吏理がコールドスリープ中に入っていた生命維持装置。'}
 ];
 // On an edited layout, snap a blocked interaction point to a nearby free tile.
 const fix=t=>{
  const free=(x,y)=>x>=72&&x<=scene.width-72&&y>=72&&y<=scene.height-72&&!scene.world.obstacles.some(o=>x>o.x-13&&x<o.x+o.w+13&&y>o.y-13&&y<o.y+o.h+13);
  for(const [dx,dy] of [[0,0],[0,28],[-28,0],[28,0],[0,-28],[0,48],[-48,28],[48,28]])if(free(t.x+dx,t.y+dy)){t.x+=dx;t.y+=dy;break;}
 };
 [rain,...props].forEach(fix);
 scene.awakeningLab={rain,props,rects};
 return scene;
}
function r(c,x,y,w,h,k,f,s){
 const d=Math.min(k,w/2,h/2);c.beginPath();c.moveTo(x+d,y);c.lineTo(x+w-d,y);c.quadraticCurveTo(x+w,y,x+w,y+d);c.lineTo(x+w,y+h-d);c.quadraticCurveTo(x+w,y+h,x+w-d,y+h);c.lineTo(x+d,y+h);c.quadraticCurveTo(x,y+h,x,y+h-d);c.lineTo(x,y+d);c.quadraticCurveTo(x,y,x+d,y);c.closePath();c.fillStyle=f;c.fill();
 if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}
}
function shade(c,x,y,w,h,colors){
 const g=c.createLinearGradient(x,y,x+w,y+h);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g;
}
function path(c,arr,color,width=1){
 c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke();
}
function oval(c,x,y,w,h,color){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
function diode(c,x,y,color){c.shadowColor=color;c.shadowBlur=4;r(c,x,y,9,2,1,color);c.shadowBlur=0;}
function caption(c,t,x,y,color='#ddf4ff'){c.textAlign='center';c.textBaseline='middle';c.font='700 10px system-ui,sans-serif';c.fillStyle=color;c.fillText(t,x,y);}
function bed(c,x,y,w,h){
 oval(c,x+w*.50,y+h*.83,w*.53,16,'#080f18a8');
 r(c,x+2,y+10,w,h-4,11,'#1a2935','#7d9dac');
 r(c,x,y,w,h-10,11,shade(c,x,y,w,h,['#a6becd','#516c7a','#354e60']),'#bbd4de');
 r(c,x+13,y+9,w-28,h-27,8,shade(c,x,y,w,0,['#d1e6e9','#93b9c6','#698a9d']),'#d2e8ed');
 r(c,x+22,y+15,33,h-39,6,shade(c,x,y,29,20,['#f2f4ef','#a7bcc8']),'#e0ebef');
 r(c,x+62,y+12,w-81,h-31,5,shade(c,x,y,w-81,h,['#a8c6d4','#74899c','#5a7185']),'#afc4cb');
 path(c,[[x+64,y+22],[x+w-24,y+22]],'#effaff66');
 for(const u of [19,w-49]){r(c,x+u,y+h-16,30,4,2,'#294656');diode(c,x+u+10,y+h-15,'#8afbf1');}
 r(c,x+w-15,y+5,9,h-17,4,'#263744','#bbd8e0');
}
function culture(c,x,y,w,h){
 oval(c,x+w*.49,y+h*.83,w*.50,14,'#06131eaa');
 r(c,x+9,y+2,w-18,h-8,13,shade(c,x,y,w,h,['#c2ddda','#465c67','#202f3e']),'#7bb5be');
 r(c,x+15,y+11,w-30,h-25,16,shade(c,x,y,w,h,['#73dedb','#21515e','#173042']),'#b1fff0');
 c.save();c.beginPath();c.ellipse(x+w/2,y+36,w*.31,24,0,0,Math.PI*2);c.clip();
 oval(c,x+w*.45,y+29,w*.28,24,'#5afbe33e');
 path(c,[[x+20,y+47],[x+31,y+35],[x+49,y+34],[x+58,y+44]],'#a39970',3);
 for(let i=0;i<4;i++)oval(c,x+26+i*8,y+39-(i%2)*4,4,3,'#da866b');
 c.restore();
 path(c,[[x+22,y+24],[x+22,y+51]],'#e2ffff8a',1.4);r(c,x+9,y+h-19,w-18,14,5,'#374e5b','#9dbdc5');caption(c,'M-AGE',x+w/2,y+h-11,'#c6e6e9');
 diode(c,x+4,y+h*.59,'#9affa5');
}
function cryo(c,x,y,w,h){
 oval(c,x+w*.52,y+h*.90,w*.56,14,'#07121acc');
 r(c,x+2,y+3,w-4,h-3,20,shade(c,x,y,w,h,['#a8bbc4','#4c697c','#26394c']),'#abc3d0');
 r(c,x+9,y+11,w-18,h-31,17,shade(c,x,y,w,h,['#6297ad','#274653','#314368']),'#95bdcb');
 r(c,x+16,y+17,w-32,h-44,12,shade(c,x,y,w,h,['#294b60','#617b91','#182941']),'#859ead');
 r(c,x+24,y+22,w-48,13,4,'#829aaa','#b9d6dc');
 path(c,[[x+13,y+22],[x+13,y+63]],'#d0f6ff7a',2);
 path(c,[[x+w-11,y+31],[x+w-11,y+73]],'#61bcd4',2);
 r(c,x+15,y+h-25,w-30,17,5,'#142838','#7196ae');
 path(c,[[x+20,y+h-18],[x+31,y+h-18],[x+34,y+h-20],[x+38,y+h-15],[x+w-20,y+h-15]],'#8fe3f6',1);
 diode(c,x+w-16,y+h-6,'#5ee3e3');
}
export function paintAwakeningLab(c,scene){
 if(!scene.awakeningLab)return;
 const painters={bed,culture,cryo};
 c.save();
 for(const {type,x,y,w,h} of scene.awakeningLab.rects)painters[type](c,x,y,w,h);
 c.restore();
}
export function paintLabRainHint(c,t,elapsed=0){
 if(!t)return;
 c.save();
 const dy=t.ready?Math.sin(elapsed*4)*3:0, y=t.y-61+dy;
 if(t.ready){
  c.fillStyle='#ffe398';c.beginPath();c.moveTo(t.x,y+9);c.lineTo(t.x-6,y+1);c.lineTo(t.x+6,y+1);c.closePath();c.fill();
 }
 r(c,t.x-26,y-15,52,17,4,'#152734e6',t.ready?'#ffdc8e':'#688494');
 caption(c,t.name,t.x,y-7,t.ready?'#fff2c9':'#ddf4ff');c.restore();
}
