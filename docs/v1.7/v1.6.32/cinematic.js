/* Standalone, presentation-only renderer; never writes game state. */
(()=>{"use strict";
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const dpr=()=>Math.min(devicePixelRatio||1,2);
function surface(host,cls){
 if(!host)return null;
 if(getComputedStyle(host).position==="static")host.style.position="relative";
 const canvas=document.createElement("canvas");canvas.className=cls;canvas.setAttribute("aria-hidden","true");host.append(canvas);
 const ctx=canvas.getContext("2d");if(!ctx){canvas.remove();return null}
 let w=0,h=0;
 function resize(){const r=host.getBoundingClientRect(),s=dpr();w=r.width;h=r.height;if(canvas.width!==Math.round(w*s)||canvas.height!==Math.round(h*s)){canvas.width=Math.round(w*s);canvas.height=Math.round(h*s)}ctx.setTransform(s,0,0,s,0,0);return [w,h]}
 return {canvas,ctx,resize,host}
}
function field(){
 const f=surface(document.querySelector(".game-frame"),"hd-atmosphere");if(!f)return;
 const {ctx,canvas}=f;const seeds=Array.from({length:30},(_,i)=>({x:(i*0.61803398875)%1,y:(i*.38196601125)%1,v:3+(i%7)*1.4,s:.4+(i%5)*.22}));
 let last=0;function frame(t){requestAnimationFrame(frame);if(document.hidden||reduced.matches||t-last<45)return;last=t;const [w,h]=f.resize();ctx.clearRect(0,0,w,h);if(w<2||h<2)return;
 const g=ctx.createRadialGradient(w*.27,h*.10,0,w*.27,h*.10,Math.max(w,h)*.75);g.addColorStop(0,"rgba(255,196,121,.13)");g.addColorStop(.5,"rgba(127,173,201,.035)");g.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 for(const p of seeds){const x=((p.x*w+t*.0007*p.v)%w+w)%w,y=((p.y*h-t*.00035*p.v)%h+h)%h,a=(.13+.18*(.5+.5*Math.sin(t*.001+p.x*21)));ctx.fillStyle="rgba(255,220,170,"+a+")";ctx.beginPath();ctx.arc(x,y,p.s,0,Math.PI*2);ctx.fill()}
 }requestAnimationFrame(frame)
}
function battle(){
 const host=document.querySelector(".grid-playfield");const f=surface(host,"hd-impact-canvas");if(!f)return;
 const {ctx}=f;let effects=[],raf=0;
 const palette={yellow:["#fff6c8","#ffc24c"],blue:["#e9fcff","#3ba8ff"],red:["#fff2c4","#ff5728"]};
 const point=(side)=>{if(!/^(player|ally[2-4]?|enemy[2-6]?)$/.test(side||""))return null;const el=host.querySelector(".grid-unit-"+side);if(!el)return null;const r=el.getBoundingClientRect(),b=host.getBoundingClientRect();return {x:r.left-b.left+r.width*.5,y:r.top-b.top+r.height*.48}};
 function render(t){raf=0;const [w,h]=f.resize();ctx.clearRect(0,0,w,h);effects=effects.filter(e=>t-e.start<650);if(document.hidden||reduced.matches){effects=[];return}
 for(const e of effects){const p=Math.max(0,(t-e.start)/650),a=(1-p)**1.7,dx=e.b.x-e.a.x,dy=e.b.y-e.a.y,ang=Math.atan2(dy,dx),d=Math.hypot(dx,dy),size=Math.max(18,Math.min(54,w*.14));ctx.save();ctx.globalCompositeOperation="lighter";
 if(p<.40){const q=p/.4;ctx.globalAlpha=(1-q)*.85;ctx.strokeStyle=e.colors[1];ctx.lineWidth=e.gun?5:2;ctx.shadowBlur=12;ctx.shadowColor=e.colors[1];ctx.beginPath();if(e.gun){ctx.moveTo(e.a.x,e.a.y);ctx.lineTo(e.b.x,e.b.y)}else{ctx.ellipse(e.b.x,e.b.y,size*(.55+q),size*.35,ang,-1.3,1.55)}ctx.stroke();ctx.strokeStyle=e.colors[0];ctx.lineWidth=1.6;ctx.stroke();}
 const r=size*(.3+p*1.25);ctx.globalAlpha=a*.85;ctx.shadowBlur=10;ctx.shadowColor=e.colors[1];ctx.strokeStyle=e.colors[1];ctx.lineWidth=2.2*(1-p)+.4;ctx.beginPath();ctx.arc(e.b.x,e.b.y,r,0,Math.PI*2);ctx.stroke();
 const flash=ctx.createRadialGradient(e.b.x,e.b.y,0,e.b.x,e.b.y,size*(.8+p*.8));flash.addColorStop(0,e.colors[0]);flash.addColorStop(.25,e.colors[1]);flash.addColorStop(1,"transparent");ctx.globalAlpha=a*.36;ctx.fillStyle=flash;ctx.fillRect(e.b.x-size*2,e.b.y-size*2,size*4,size*4);
 ctx.shadowBlur=5;for(let i=0;i<18;i++){const angle=i*2.399963+ang,dist=(12+(i%5)*8)*p*2,xx=e.b.x+Math.cos(angle)*dist,yy=e.b.y+Math.sin(angle)*dist+12*p*p;ctx.globalAlpha=a*(.55+(i%3)*.15);ctx.strokeStyle=i%3?e.colors[1]:e.colors[0];ctx.lineWidth=1+(i%3)*.45;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx-Math.cos(angle)*(3+7*a),yy-Math.sin(angle)*(3+7*a));ctx.stroke()}
 ctx.restore();}
 if(effects.length)raf=requestAnimationFrame(render);
 }
 window.addEventListener("gedou-impact",ev=>{if(reduced.matches)return;const now=performance.now();for(const hit of ev.detail||[]){if(!(hit.damage>0)||hit.evading)continue;const a=point(hit.from),b=point(hit.to);if(!a||!b)continue;effects.push({a,b,start:now,colors:palette[hit.color]||palette.yellow,gun:hit.actor==="レイン"});}effects=effects.slice(-12);if(effects.length&&!raf)raf=requestAnimationFrame(render)})
}
function init(){try{if(document.querySelector("#field"))field();if(document.querySelector(".grid-playfield"))battle()}catch(e){console.warn("Optional cinematic rendering unavailable",e)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
