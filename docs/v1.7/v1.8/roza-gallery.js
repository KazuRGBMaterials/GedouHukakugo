(function(){
'use strict';
const W=800,H=430,duration=20000,limit=6;
let live=null;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const targets=[
 {y:155,r:42,v:1.54,p:.3,color:'#9ccccc',shape:'star'},
 {y:246,r:36,v:1.96,p:2.1,color:'#f6be79',shape:'gift'},
 {y:338,r:40,v:1.22,p:4.1,color:'#ffcf5d',shape:'prize'}];
const positions=t=>targets.map(o=>({...o,x:400+270*Math.sin(t*o.v+o.p)}));
function aimAt(x,y,t){
 const shakeX=15*Math.sin(t*19)+9*Math.sin(t*31.7+1);
 const shakeY=12*Math.sin(t*22.4+2)+6*Math.sin(t*38.3);
 return {x:clamp(x+shakeX,12,W-12),y:clamp(y+shakeY,83,H-10)};
}
function shotSound(ac,audible){
 if(!audible||!ac||ac.state!=='running')return;
 try{
 const t=ac.currentTime,d=.35;
 // Cartoon arcade laser: non-realistic pitched sweep and synthetic sparkle.
 const o=ac.createOscillator(),g=ac.createGain();
 o.type='triangle';o.frequency.setValueAtTime(1150,t);o.frequency.exponentialRampToValueAtTime(105,t+d);
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.17,t+.018);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);
 const b=ac.createBuffer(1,Math.floor(ac.sampleRate*.12),ac.sampleRate),a=b.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**3;
 const n=ac.createBufferSource(),h=ac.createGain(),f=ac.createBiquadFilter();
 n.buffer=b;f.type='bandpass';f.frequency.value=1700;h.gain.value=.11;n.connect(f).connect(h).connect(ac.destination);n.start(t);
 }catch{}
}
function open({done,audio,enabled}={}){
 if(live)return false;
 const prior=document.activeElement,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const root=document.createElement('section');
 root.id='roza-gallery';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','ロザの射的');
 root.innerHTML='<style>#roza-gallery{position:fixed;inset:0;z-index:2147483000;background:#0e101deF;display:grid;place-items:center;padding:max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));box-sizing:border-box;color:#fff8e7;font-family:system-ui,sans-serif;overflow:auto}#roza-gallery .rg-panel{width:min(100%,800px);display:flex;flex-direction:column;gap:7px;max-height:100%;align-items:stretch}#roza-gallery .rg-caption{font-size:clamp(13px,3vw,20px);font-weight:700;letter-spacing:.05em;color:#ffe090}#roza-gallery .rg-counter{font-size:14px;float:right;color:#fff}#roza-gallery canvas{display:block;width:100%;height:auto;max-height:calc(100dvh - 146px);object-fit:contain;background:#211923;touch-action:none;border:2px solid #c08d52;border-radius:10px;box-sizing:border-box}#roza-gallery .rg-row{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}#roza-gallery button{min-height:44px;flex:1 1 auto;border:1px solid #e3b361;color:#fff5dc;background:#322b39;border-radius:8px;font:700 16px system-ui;padding:6px 12px;cursor:pointer}#roza-gallery button[data-fire]{background:#933d37;color:#fff;font-size:18px}#roza-gallery button[hidden]{display:none}#roza-gallery button:disabled{opacity:.55}#roza-gallery .rg-hint{font-size:12px;line-height:1.3;color:#f3e5ca;margin:0;text-align:center}#roza-gallery .rg-result{font-size:14px;min-height:1.3em;text-align:center;color:#ffdc85;margin:0}@media(max-height:440px){#roza-gallery .rg-panel{max-width:600px;gap:3px}#roza-gallery .rg-hint{font-size:10px}#roza-gallery button{min-height:35px;font-size:13px}#roza-gallery canvas{max-height:calc(100dvh - 125px)}}</style><div class="rg-panel"><div class="rg-caption">夏祭り　ロザの射的<span class="rg-counter"></span></div><canvas width="800" height="430" aria-label="動く祭りの的。ドラッグや方向キーで狙う"></canvas><p class="rg-hint">画面をなぞって狙いをつける／方向キーで移動・スペースで撃つ</p><p class="rg-result" role="status" aria-live="polite"></p><div class="rg-row"><button data-fire>撃つ！</button><button data-retry hidden>もう一度</button><button data-exit>先へ進む</button></div></div>';
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),counter=root.querySelector('.rg-counter'),result=root.querySelector('.rg-result'),fire=root.querySelector('[data-fire]'),retry=root.querySelector('[data-retry]'),exit=root.querySelector('[data-exit]');
 if(!ctx)return false;
 let t0=performance.now(),raf=0,x=400,y=240,shots=0,won=false,finished=false,hitUntil=0,lastShot=-1000,flash=null,elapsed=0;
 const keySet=new Set(); const activePointer={id:null};
 function update(){counter.textContent='残り '+(limit-shots)+' 発　'+Math.ceil(Math.max(0,duration-elapsed)/1000)+' 秒';}
 function finish(winner){
 finished=true;won=winner;keySet.clear();fire.disabled=true;
 result.textContent=winner?'「よっしゃ……！」　かんざしの的に命中！':'「くっそ、もう一回だ……！」';
 retry.hidden=false;exit.textContent=winner?'那由多のところへ':'先へ進む';
 }
 function processPointer(e){
 // object-fit may letterbox on short landscape displays: measure actual canvas content.
 const b=canvas.getBoundingClientRect(),cw=Math.max(1,b.width-4),ch=Math.max(1,b.height-4),scale=Math.min(cw/W,ch/H);
 x=clamp((e.clientX-b.left-2-(cw-W*scale)/2)/scale,0,W);y=clamp((e.clientY-b.top-2-(ch-H*scale)/2)/scale,83,H);
 }
 function onDown(e){if(finished)return;activePointer.id=e.pointerId;canvas.setPointerCapture?.(e.pointerId);processPointer(e);e.preventDefault();}
 function onMove(e){if((e.pointerType==='mouse'||activePointer.id===e.pointerId)&&!finished)processPointer(e);}
 function onUp(e){if(activePointer.id===e.pointerId)activePointer.id=null;}
 function shoot(){
 if(finished)return;
 const now=performance.now();if(now-lastShot<200)return;
 lastShot=now;const t=(now-t0)/1000,aim=reduce?{x,y}:aimAt(x,y,t);
 shots++;shotSound(audio?.(), enabled?.()!==false);
 const hit=positions(t).find(o=>Math.hypot(o.x-aim.x,o.y-aim.y)<=o.r+4);
 flash={...aim,when:now,hit:hit?.shape??''};hitUntil=now+420;
 if(hit?.shape==='prize')finish(true);
 else{result.textContent=hit?'カンッ！ おしい！':'ズキューン！ ……外れた！';if(shots>=limit)finish(false);}
 update();
 }
 function reset(){t0=performance.now();x=400;y=240;elapsed=0;shots=0;finished=false;won=false;hitUntil=0;lastShot=-1000;flash=null;result.textContent='「よし……そこだ！」';fire.disabled=false;retry.hidden=true;exit.textContent='先へ進む';update();fire.focus();}
 function close(){if(live!==root)return;live=null;cancelAnimationFrame(raf);window.removeEventListener('keydown',key,true);window.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);root.remove();done?.();if(prior?.isConnected)prior.focus?.();}
 function key(e){
 if(e.key==='Tab'){const list=[fire,retry,exit].filter(b=>!b.hidden&&!b.disabled);if(!list.length)return;if(!list.includes(document.activeElement)){e.preventDefault();list[0].focus();}else if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus();}e.stopImmediatePropagation();return;}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Escape'].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.key==='Escape'){close();return;}if(e.key===' '){if(!e.repeat){if(document.activeElement===retry&&!retry.hidden)reset();else if(document.activeElement===exit)close();else shoot();}return;}keySet.add(e.key);
 }
 function up(e){if(keySet.has(e.key)){keySet.delete(e.key);e.stopImmediatePropagation();e.preventDefault();}}
 function blur(){keySet.clear();}
 function ellipse(x,y,rx,ry,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.fill();}
 function draw(now){
 if(!root.isConnected){close();return;}
 elapsed=Math.min(duration,now-t0);
 if(!finished&&elapsed>=duration)finish(false);
 if(!finished){x=clamp(x+(Number(keySet.has('ArrowRight'))-Number(keySet.has('ArrowLeft')))*5,0,W);y=clamp(y+(Number(keySet.has('ArrowDown'))-Number(keySet.has('ArrowUp')))*5,83,H);}
 const t=elapsed/1000,gradient=ctx.createLinearGradient(0,0,0,H);gradient.addColorStop(0,'#2a1635');gradient.addColorStop(.7,'#533445');gradient.addColorStop(1,'#322431');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#591f2c';ctx.fillRect(0,0,W,66);
 for(let i=0;i<8;i++){ellipse(i*102+44,59,22,28,'#a64737');ellipse(i*102+44,58,17,23,'#ef7950');ctx.fillStyle='#ffd18a';ctx.fillRect(i*102+39,34,10,49);}
 ctx.fillStyle='#f5c988';ctx.font='bold 31px sans-serif';ctx.textAlign='center';ctx.fillText('射　的',400,43);
 for(const oy of [155,246,338]){ctx.fillStyle='#271c28';ctx.fillRect(54,oy+40,692,12);ctx.fillStyle='#a66c4d';ctx.fillRect(54,oy+41,692,5);}
 for(const o of positions(t)){
 ctx.save();ctx.translate(o.x,o.y);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(-o.r,-o.r+8,o.r*2,o.r*2);
 ctx.fillStyle=o.color;ctx.strokeStyle='#fff0ca';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,o.r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.textAlign='center';
 ctx.fillStyle='#543047';ctx.font='bold 33px sans-serif';ctx.fillText(o.shape==='prize'?'簪':o.shape==='star'?'★':'◇',0,11);
 if(o.shape==='prize'){ctx.font='bold 12px sans-serif';ctx.fillStyle='#fff4d0';ctx.fillText('かんざし',0,-48);}ctx.restore();
 }
 // Stylized reticle wobbles independently rather than simulating a real weapon.
 const aim=reduce?{x,y}:aimAt(x,y,t);ctx.strokeStyle='#ffcf71';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.stroke();
 ctx.strokeStyle='#fff7d2';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(aim.x,aim.y,20,0,Math.PI*2);ctx.moveTo(aim.x-29,aim.y);ctx.lineTo(aim.x-10,aim.y);ctx.moveTo(aim.x+10,aim.y);ctx.lineTo(aim.x+29,aim.y);ctx.moveTo(aim.x,aim.y-29);ctx.lineTo(aim.x,aim.y-10);ctx.moveTo(aim.x,aim.y+10);ctx.lineTo(aim.x,aim.y+29);ctx.stroke();
 if(flash&&now<hitUntil){const alpha=(hitUntil-now)/420;ctx.globalAlpha=alpha;ctx.strokeStyle='#ffc048';ctx.lineWidth=4;ctx.beginPath();ctx.arc(flash.x,flash.y,20+(1-alpha)*36,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#fff5cf';ctx.font='bold 23px sans-serif';ctx.fillText(flash.hit?'カンッ！':'ズキューン！',clamp(flash.x,90,W-90),clamp(flash.y-35,100,H-25));ctx.globalAlpha=1;}
 update();raf=requestAnimationFrame(draw);
 }
 canvas.addEventListener('pointerdown',onDown);canvas.addEventListener('pointermove',onMove);canvas.addEventListener('pointerup',onUp);canvas.addEventListener('pointercancel',onUp);
 fire.onclick=shoot;retry.onclick=reset;exit.onclick=close;
 window.addEventListener('keydown',key,true);window.addEventListener('keyup',up,true);window.addEventListener('blur',blur);
 live=root;document.body.append(root);reset();raf=requestAnimationFrame(draw);return true;
}
window.GedouRozaGallery=Object.freeze({open});
})();
