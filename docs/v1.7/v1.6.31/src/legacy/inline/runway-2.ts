// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.

import {createFieldVisualPort} from './next/runtime/field-visual.js?v=13';
const bridge=parent.shakudo;
if(!bridge||bridge.c!==11||bridge.event[0]!=='滑走路・加速')throw Error('対象外の場面');
const mage=createFieldVisualPort(),canvas=document.getElementById('view'),c=canvas.getContext('2d'),button=document.getElementById('rush'),fill=document.getElementById('fill'),meter=document.getElementById('meter'),speedLabel=document.getElementById('speed'),caption=document.getElementById('caption');
const s={phase:'run',speed:0,distance:0,flameTime:0};
function advance(s,dt,held){
 if(s.phase==='run'){
   s.speed=Math.max(0,Math.min(1800,s.speed+(held?300:-900)*dt));
   s.distance+=s.speed*dt;
   if(held&&s.speed>=1800){s.phase='flame';s.flameTime=0;}
 }else if(s.phase==='flame'){
   s.flameTime+=dt;
   if(s.flameTime>=1.25)s.phase='done';
 }
}
let pointer=null,keys=new Set(),last=performance.now(),elapsed=0,done=false,W=0,H=0,D=1;
function held(){return pointer!==null||keys.size>0}
function sync(){button.classList.toggle('held',held()&&s.phase==='run')}
function release(){pointer=null;keys.clear();sync()}
button.addEventListener('pointerdown',e=>{if(s.phase!=='run'||pointer!==null||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();pointer=e.pointerId;try{button.setPointerCapture(pointer)}catch{}sync()});
for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,e=>{if(e.pointerId===pointer){pointer=null;sync()}});
button.addEventListener('contextmenu',e=>e.preventDefault());
const isRush=e=>['KeyA','Space','Enter'].includes(e.code);
window.addEventListener('keydown',e=>{if(isRush(e)&&s.phase==='run'){e.preventDefault();keys.add(e.code);sync()}});
window.addEventListener('keyup',e=>{if(isRush(e)){e.preventDefault();keys.delete(e.code);sync()}});
window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
function resize(){const d=Math.min(2,window.devicePixelRatio||1),w=canvas.clientWidth,h=canvas.clientHeight;if(w!==W||h!==H||d!==D){W=w;H=h;D=d;canvas.width=Math.max(1,Math.round(w*d));canvas.height=Math.max(1,Math.round(h*d));}}
function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function ground(camera){
 const y=H*.54,half=Math.max(28,H*.24),top=y-half,bot=y+half;
 const bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#111829');bg.addColorStop(.5,'#354357');bg.addColorStop(1,'#141a27');rect(0,0,W,H,bg);
 for(let i=0;i<28;i++){const xx=((i*137-camera*.12)%Math.max(1,W+80)+W+80)%(W+80)-40;rect(xx,12+(i*43)%Math.max(1,top-12),2+(i%3),1,'#a7c2db66')}
 rect(0,top,W,bot-top,'#4e5d6c');rect(0,top,W,5,'#a1b2c3');rect(0,bot-5,W,5,'#a1b2c3');
 const start=Math.floor(camera/64)*64;
 for(let q=start;q<camera+W+64;q+=64){const xx=q-camera;rect(xx,top+5,1,bot-top-10,'#323f4d');rect(xx+8,y-2,31,4,'#c0d3df');rect(xx+8,y+2,31,2,'#323f4d')}
 const first=Math.floor(camera/192)*192;
 for(let q=first;q<camera+W+192;q+=192){const xx=q-camera;rect(xx,top-8,15,8,'#647b93');rect(xx,bot,15,8,'#647b93');}
 if(camera<100){const xx=90-camera;rect(xx,top+5,4,bot-top-10,'#f5d993');}
 return y;
}
function fire(px,py,ratio,time,after){
 const fade=after?Math.max(0,1-time/1.25):1;
 c.save();c.globalCompositeOperation='lighter';
 const length=after?Math.min(W*.72,260):18+ratio*150,base=after?1:.35+ratio*.65;
 for(let i=0;i<36;i++){const n=i/35,p=(Math.sin(i*38.17+elapsed*15)+1)*.5;const xx=px-n*length+(after?time*36:0),yy=py-2+(p-.5)*(10+22*n);const radius=(4+15*(1-n))*fade*base;if(radius<=0)continue;const g=c.createRadialGradient(xx,yy,0,xx,yy,radius);g.addColorStop(0,'rgba(255,241,169,'+(.85*fade)+')');g.addColorStop(.3,'rgba(255,145,45,'+(.7*fade)+')');g.addColorStop(1,'rgba(255,45,4,0)');c.fillStyle=g;c.fillRect(xx-radius,yy-radius,radius*2,radius*2)}
 c.restore();
}
function frame(now){
 if(done||parent.shakudo!==bridge)return;
 resize();const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;elapsed+=dt;
 advance(s,document.hidden?0:dt,held());
 if(s.phase!=='run'){button.disabled=true;caption.textContent='';release()}
 const ratio=s.speed/1800,px=Math.min(W*.32,150),cam=s.distance; c.setTransform(D,0,0,D,0,0);const y=ground(cam);
 if(s.phase==='run'){
   if(ratio>.12)fire(px-12,y+8,ratio,0,false);
   if(ratio>.35){c.save();c.globalAlpha=ratio*.65;for(let i=0;i<22;i++){const xx=((i*173-cam*1.6)%(W+200)+W+200)%(W+200)-80;const yy=H*(.08+((i*19)%83)/100);rect(xx,yy,25+ratio*110,1+i%2,'#d6e5f1')}c.restore()}
   mage.draw(c,{x:px,y:y-8,facing:'E',moving:s.speed>1},{elapsed,walkingTime:elapsed*(1+ratio*2)});
 }else{
   fire(px+65,y+7,1,s.flameTime,true);
   // A single brief white flare, followed by the flame alone.
   const alpha=Math.max(0,1-s.flameTime/.32);if(alpha>0){c.save();c.globalAlpha=alpha;rect(0,0,W,H,'#fff8e7');c.restore();}
 }
 const percent=Math.floor(ratio*100);fill.style.width=percent+'%';meter.setAttribute('aria-valuenow',String(percent));speedLabel.textContent=percent+'%';
 if(s.phase==='done'){done=true;bridge.done();return}
 requestAnimationFrame(frame);
}
bridge.hint('滑走路・加速　突撃を長押し',false);requestAnimationFrame(frame);
