(function(){
'use strict';
const W=800,H=430,duration=40000,limit=20,prizeRequired=10;
const prizeURL=new URL('./story-assets/festival-gallery-prizes-1229.webp',document.currentScript.src).href;let prizeImage=null;
function warmPrizes(retry=false){if(!prizeImage||retry){const im=new Image();im.decoding='async';im.src=prizeURL+(retry?'?retry='+Date.now():'');prizeImage=im;}return prizeImage;}
warmPrizes();
let live=null;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const targets=[
 {y:133,r:37,v:1.25,p:.3,shape:'robot',cell:0,required:1},
 {y:235,r:35,v:1.52,p:2.1,shape:'bear',cell:1,required:1},
 {y:339,r:44,v:.88,p:4.1,shape:'prize',cell:2,required:prizeRequired}];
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
 root.innerHTML='<style>#roza-gallery{position:fixed;inset:0;z-index:2147483000;background:#0e101deF;display:grid;place-items:center;padding:max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));box-sizing:border-box;color:#fff8e7;font-family:system-ui,sans-serif;overflow:auto}#roza-gallery .rg-panel{width:min(100%,800px);display:flex;flex-direction:column;gap:7px;max-height:100%;align-items:stretch}#roza-gallery .rg-caption{font-size:clamp(13px,3vw,20px);font-weight:700;letter-spacing:.05em;color:#ffe090}#roza-gallery .rg-counter{font-size:14px;float:right;color:#fff}#roza-gallery canvas{display:block;width:100%;height:auto;max-height:calc(100dvh - 146px);object-fit:contain;background:#211923;touch-action:none;user-select:none;-webkit-touch-callout:none;-webkit-user-select:none;border:2px solid #c08d52;border-radius:10px;box-sizing:border-box}#roza-gallery .rg-row{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}#roza-gallery button{min-height:44px;flex:1 1 auto;border:1px solid #e3b361;color:#fff5dc;background:#322b39;border-radius:8px;font:700 16px system-ui;padding:6px 12px;cursor:pointer}#roza-gallery button[data-fire]{background:#933d37;color:#fff;font-size:18px}#roza-gallery button[hidden]{display:none}#roza-gallery button:disabled{opacity:.55}#roza-gallery .rg-hint{font-size:12px;line-height:1.3;color:#f3e5ca;margin:0;text-align:center}#roza-gallery .rg-result{font-size:14px;min-height:1.3em;text-align:center;color:#ffdc85;margin:0}@media(max-height:440px){#roza-gallery .rg-panel{max-width:600px;gap:3px}#roza-gallery .rg-hint{font-size:10px}#roza-gallery button{min-height:35px;font-size:13px}#roza-gallery canvas{max-height:calc(100dvh - 125px)}}</style><div class="rg-panel"><div class="rg-caption">夏祭り　ロザの射的<span class="rg-counter"></span></div><canvas width="800" height="430" tabindex="0" aria-label="動く祭りの景品。画面を長押しして撃つ。方向キー・スペースにも対応"></canvas><p class="rg-hint">画面をなぞって狙いをつけ、長押しで撃つ／PC：方向キーで狙い、Space長押しで連射</p><p class="rg-result" role="status" aria-live="polite"></p><div class="rg-row"><button data-fire hidden aria-hidden="true" tabindex="-1">撃つ！</button><button data-retry hidden>もう一度</button><button data-exit>先へ進む</button></div></div>';
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),counter=root.querySelector('.rg-counter'),result=root.querySelector('.rg-result'),fire=root.querySelector('[data-fire]'),retry=root.querySelector('[data-retry]'),exit=root.querySelector('[data-exit]');
 if(!ctx)return false;
 let t0=performance.now(),raf=0,x=400,y=240,shots=0,won=false,finished=false,hitUntil=0,lastShot=-1000,flash=null,elapsed=0,prizeHits=0,pauseAt=0,dialogueIndex=-1,winAt=0,ready=false,totalShots=0,previousElapsed=0,robotRevealed=false;
 const fallen=new Map(),dialogue=[['ロザ','那由多！取れたぞ！今回はこれで……','roza-natural-3'],['那由多','……','nayuta-more-3'],['ロザ','いや、なんでもない。','roza-natural-2']];
 const convo=document.createElement('div');convo.className='rg-conversation';convo.hidden=true;convo.innerHTML='<div class="rg-face"></div><div class="rg-talk"><strong></strong><p></p></div><button type="button" data-talk-next>次へ　›</button>';root.querySelector('.rg-panel').append(convo);
 const style=document.createElement('style');style.textContent='#roza-gallery .rg-conversation{position:absolute;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(calc(100% - 24px),760px);box-sizing:border-box;background:rgba(20,16,31,.97);border:2px solid #d2a76c;border-radius:10px;padding:9px;display:flex;align-items:center;gap:10px;box-shadow:0 4px 25px #0009}#roza-gallery .rg-conversation[hidden]{display:none}#roza-gallery .rg-face{width:clamp(62px,15vw,110px);aspect-ratio:1;position:relative;overflow:hidden;border:1px solid #c08d52;flex:none}#roza-gallery .rg-talk{flex:1;min-width:0}#roza-gallery .rg-talk strong{color:#ffd490}#roza-gallery .rg-talk p{margin:.35em 0;line-height:1.5}#roza-gallery .rg-conversation button{flex:0 0 auto;font-size:14px}#roza-gallery .rg-counter{font-size:clamp(10px,2.6vw,14px);float:none;display:block}';root.append(style);
 const talkNext=convo.querySelector('[data-talk-next]');
 const keySet=new Set(); const activePointer={id:null,next:0};let keyHold=0;
 const available=o=>o.shape!=='robot'||robotRevealed;
 function cancelHold(){activePointer.id=null;activePointer.next=0;keyHold=0;}
 function update(){counter.textContent='かんざし '+prizeHits+'/'+prizeRequired+'　残り '+(limit-shots)+' 発　'+Math.ceil(Math.max(0,duration-elapsed)/1000)+' 秒';}
 function showTalk(){
  const [who,body,id]=dialogue[dialogueIndex];convo.hidden=false;convo.querySelector('strong').textContent=who;convo.querySelector('p').textContent=body;
  window.GedouPortraitStudio?.render(convo.querySelector('.rg-face'),id,who);
  talkNext.focus();
 }
 function beginRobotTalk(now){dialogueIndex=0;pauseAt=now;fire.disabled=true;exit.disabled=true;keySet.clear();cancelHold();showTalk();}
 function advanceTalk(){
  if(dialogueIndex<0)return;
  if(++dialogueIndex<dialogue.length){showTalk();return;}
  dialogueIndex=-1;t0+=performance.now()-pauseAt;pauseAt=0;convo.hidden=true;fire.disabled=false;exit.disabled=false;
  if(shots>=limit)finish(false);else{result.textContent='かんざしを狙おう！　'+prizeHits+'/'+prizeRequired;canvas.focus();}
 }
 talkNext.onclick=advanceTalk;
 function finish(winner){
 finished=true;won=winner;keySet.clear();cancelHold();fire.disabled=true;
 result.textContent=winner?'「よっしゃ……！」　かんざしが落ちた！':'「くっそ、もう一回だ……！」（命中回数は引き継ぎ）';
 retry.hidden=winner;exit.disabled=false;exit.textContent=winner?'那由多のところへ':'スキップ（物語へ）';
 }
 function processPointer(e){
 // object-fit may letterbox on short landscape displays: measure actual canvas content.
 const b=canvas.getBoundingClientRect(),cw=Math.max(1,b.width-4),ch=Math.max(1,b.height-4),scale=Math.min(cw/W,ch/H);
 x=clamp((e.clientX-b.left-2-(cw-W*scale)/2)/scale,0,W);y=clamp((e.clientY-b.top-2-(ch-H*scale)/2)/scale,83,H);
 }
 function onDown(e){if(!ready||finished||dialogueIndex>=0||winAt||activePointer.id!==null)return;keyHold=0;activePointer.id=e.pointerId;activePointer.next=performance.now()+300;canvas.setPointerCapture?.(e.pointerId);canvas.focus();processPointer(e);e.preventDefault();}
 function onMove(e){if((e.pointerType==='mouse'||activePointer.id===e.pointerId)&&ready&&!finished&&dialogueIndex<0&&!winAt)processPointer(e);}
 function onUp(e){if(activePointer.id===e.pointerId)cancelHold();}
 function shoot(){
 if(!ready||finished||dialogueIndex>=0||winAt)return;
 const now=performance.now();if(now-lastShot<200)return;
 lastShot=now;const t=(now-t0)/1000,aim=reduce?{x,y}:aimAt(x,y,t);
 shots++;totalShots++;shotSound(audio?.(), enabled?.()!==false);
 const hit=positions(t).find(o=>available(o)&&!fallen.has(o.shape)&&Math.hypot(o.x-aim.x,o.y-aim.y)<=o.r+4);
 flash={...aim,when:now,hit:hit?.shape??''};hitUntil=now+420;
 if(hit?.shape==='prize'){
  prizeHits++;
  result.textContent='カンッ！　かんざし '+prizeHits+'/'+prizeRequired;
  if(prizeHits===prizeRequired){fallen.set(hit.shape,{...hit,when:now});winAt=now;cancelHold();fire.disabled=true;exit.disabled=true;}
 }else if(hit){fallen.set(hit.shape,{...hit,when:now});result.textContent=hit.shape==='robot'?'ロボが落ちた！':'ぬいぐるみが落ちた！';if(hit.shape==='robot')beginRobotTalk(now);}
 else result.textContent='ズキューン！ ……外れた！';
 if(shots>=limit&&!winAt&&dialogueIndex<0)finish(false);
 update();
 }
 function reset(){previousElapsed+=elapsed;cancelHold();t0=performance.now();x=400;y=240;elapsed=0;shots=0;finished=false;won=false;winAt=0;hitUntil=0;lastShot=-1000;flash=null;result.textContent='「よし……そこだ！」　かんざしは10回命中で落ちる';fire.disabled=false;retry.hidden=true;exit.disabled=false;exit.textContent='スキップ（物語へ）';update();canvas.focus();}
 function loadArt(retryLoad=false){const im=warmPrizes(retryLoad);ready=false;fire.disabled=true;retry.hidden=true;result.textContent='景品を読み込み中……';const ok=()=>{if(live!==root||prizeImage!==im)return;if(im.naturalWidth!==768||im.naturalHeight!==256){bad();return;}ready=true;reset();};const bad=()=>{if(live!==root||prizeImage!==im)return;result.textContent='景品画像を読み込めません。再読込してください。';retry.hidden=false;retry.textContent='再読込';};if(im.complete){if(im.naturalWidth)ok();else bad();}else{im.addEventListener('load',ok,{once:true});im.addEventListener('error',bad,{once:true});}}
 function close(){if(live!==root)return;live=null;cancelAnimationFrame(raf);window.removeEventListener('keydown',key,true);window.removeEventListener('keyup',up,true);window.removeEventListener('blur',blur);window.removeEventListener('gedou-input-cancel',blur);root.remove();done?.();if(prior?.isConnected)prior.focus?.();}
 function key(e){
 if(e.key==='Tab'){const list=(dialogueIndex>=0?[talkNext]:[canvas,retry,exit]).filter(b=>!b.hidden&&!b.disabled);if(!list.length)return;if(!list.includes(document.activeElement)){e.preventDefault();list[0].focus();}else if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus();}e.stopImmediatePropagation();return;}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Escape'].includes(e.key))return;
 e.preventDefault();e.stopImmediatePropagation();
 if(dialogueIndex>=0){if(e.key===' '&&!e.repeat)advanceTalk();return;}
 if(e.key==='Escape'){if(!winAt||finished)close();return;}if(e.key===' '){if(!e.repeat){if(document.activeElement===retry&&!retry.hidden){if(ready)reset();else loadArt(true);}else if(document.activeElement===exit&&!exit.disabled)close();else {cancelHold();shoot();if(!finished&&!winAt&&dialogueIndex<0)keyHold=performance.now()+550;}}return;}if(!winAt)keySet.add(e.key);
 }
 function up(e){if(e.key===' '&&keyHold){keyHold=0;e.stopImmediatePropagation();e.preventDefault();return;}if(keySet.has(e.key)){keySet.delete(e.key);e.stopImmediatePropagation();e.preventDefault();}}
 function blur(){keySet.clear();cancelHold();}
 function ellipse(x,y,rx,ry,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.fill();}
 function draw(now){
 if(!root.isConnected){close();return;}
 if(ready&&!finished&&!winAt)elapsed=Math.min(duration,(dialogueIndex>=0?pauseAt:now)-t0);
 if(winAt&&!finished&&now-winAt>=740)finish(true);
 if(ready&&!finished&&!winAt&&dialogueIndex<0&&elapsed>=duration)finish(false);
 if(ready&&!finished&&!winAt&&dialogueIndex<0&&!robotRevealed&&(totalShots>=15||previousElapsed+elapsed>=22000))robotRevealed=true;
 if(ready&&!finished&&!winAt&&dialogueIndex<0){x=clamp(x+(Number(keySet.has('ArrowRight'))-Number(keySet.has('ArrowLeft')))*5,0,W);y=clamp(y+(Number(keySet.has('ArrowDown'))-Number(keySet.has('ArrowUp')))*5,83,H);}
 if(ready&&!finished&&!winAt&&dialogueIndex<0&&activePointer.id!==null&&now>=activePointer.next){activePointer.next=now+550;shoot();}
 if(ready&&!finished&&!winAt&&dialogueIndex<0&&keyHold&&now>=keyHold){keyHold=now+550;shoot();}
 const t=elapsed/1000,gradient=ctx.createLinearGradient(0,0,0,H);gradient.addColorStop(0,'#2a1635');gradient.addColorStop(.7,'#533445');gradient.addColorStop(1,'#322431');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#591f2c';ctx.fillRect(0,0,W,66);
 for(let i=0;i<8;i++){ellipse(i*102+44,59,22,28,'#a64737');ellipse(i*102+44,58,17,23,'#ef7950');ctx.fillStyle='#ffd18a';ctx.fillRect(i*102+39,34,10,49);}
 ctx.fillStyle='#f5c988';ctx.font='bold 31px sans-serif';ctx.textAlign='center';ctx.fillText('射　的',400,43);
 for(const oy of [133,235,339]){const shelf=ctx.createLinearGradient(0,oy+42,0,oy+56);shelf.addColorStop(0,'#e0a86b');shelf.addColorStop(.3,'#8d5333');shelf.addColorStop(1,'#482d29');ctx.fillStyle=shelf;ctx.fillRect(54,oy+42,692,14);}
 function drawPrize(o,fall=0){
  if(!ready)return;
  const d=o.r*2.06;ctx.save();ctx.translate(o.x,o.y+fall*fall*190);ctx.rotate(fall*.9);
  ctx.globalAlpha=1-Math.max(0,fall-.78)/.22;
  if(!fall){ellipse(0,o.r*.84,o.r*.67,5,'rgba(0,0,0,.36)');}
  ctx.drawImage(prizeImage,o.cell*256,0,256,256,-d/2,-d/2,d,d);
  if(!fall&&o.shape==='prize'){
   ctx.font='bold 13px sans-serif';ctx.fillStyle='#ffe9a6';ctx.fillText('かんざし '+prizeHits+'/'+prizeRequired,0,-o.r-4);
   const recent=flash?.hit==='prize'&&now-flash.when<220;
   if(recent){ctx.strokeStyle='rgba(255,225,130,.65)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,o.r*(1+(now-flash.when)/800),0,Math.PI*2);ctx.stroke();}
  }ctx.restore();
 }
 for(const o of positions(t)){if(available(o)&&!fallen.has(o.shape))drawPrize(o);}
 for(const o of fallen.values()){const p=(now-o.when)/650;if(p<1)drawPrize(o,Math.max(.01,p));}
 // Stylized reticle wobbles independently rather than simulating a real weapon.
 const aim=reduce?{x,y}:aimAt(x,y,t);ctx.strokeStyle='#ffcf71';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.stroke();
 if(activePointer.id!==null){ctx.strokeStyle='#ffb84c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(aim.x,aim.y,25,-Math.PI/2,-Math.PI/2+Math.PI*2*clamp(1-(activePointer.next-now)/550,0,1));ctx.stroke();}
 ctx.strokeStyle='#fff7d2';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(aim.x,aim.y,20,0,Math.PI*2);ctx.moveTo(aim.x-29,aim.y);ctx.lineTo(aim.x-10,aim.y);ctx.moveTo(aim.x+10,aim.y);ctx.lineTo(aim.x+29,aim.y);ctx.moveTo(aim.x,aim.y-29);ctx.lineTo(aim.x,aim.y-10);ctx.moveTo(aim.x,aim.y+10);ctx.lineTo(aim.x,aim.y+29);ctx.stroke();
 if(flash&&now<hitUntil){const alpha=(hitUntil-now)/420;ctx.globalAlpha=alpha;ctx.strokeStyle='#ffc048';ctx.lineWidth=4;ctx.beginPath();ctx.arc(flash.x,flash.y,20+(1-alpha)*36,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#fff5cf';ctx.font='bold 23px sans-serif';ctx.fillText(flash.hit?'カンッ！':'ズキューン！',clamp(flash.x,90,W-90),clamp(flash.y-35,100,H-25));ctx.globalAlpha=1;}
 update();raf=requestAnimationFrame(draw);
 }
 canvas.addEventListener('pointerdown',onDown);canvas.addEventListener('pointermove',onMove);canvas.addEventListener('pointerup',onUp);canvas.addEventListener('pointercancel',onUp);canvas.addEventListener('lostpointercapture',onUp);canvas.addEventListener('contextmenu',e=>e.preventDefault());
 fire.onclick=shoot;retry.onclick=()=>ready?reset():loadArt(true);exit.onclick=()=>{if(dialogueIndex<0&&(!winAt||finished))close();};
 window.addEventListener('keydown',key,true);window.addEventListener('keyup',up,true);window.addEventListener('blur',blur);window.addEventListener('gedou-input-cancel',blur);
 live=root;document.body.append(root);loadArt();raf=requestAnimationFrame(draw);return true;
}
window.GedouRozaGallery=Object.freeze({open});
})();
