// Original procedural machine-friction sound effects; no music and no external recordings.
const RATE=24000,TAU=Math.PI*2;
const SPECS=[
 {name:'creak',duration:.48,start:420,end:1100,edge:.54,rate:15,seed:43},
 {name:'rattle',duration:.61,start:720,end:540,edge:.83,rate:32,seed:97},
 {name:'drill',duration:.69,start:1550,end:2510,edge:.41,rate:46,seed:139},
 {name:'grind',duration:.55,start:390,end:890,edge:.73,rate:57,seed:227},
 {name:'gigi',duration:.37,start:980,end:1550,edge:.62,rate:25,seed:311}
];
const clip=(x,a,b)=>Math.max(a,Math.min(b,x));
export function frictionPCM(spec){
 const n=Math.round(RATE*spec.duration),out=new Float32Array(n);let seed=spec.seed,slow=0,mid=0,phase=0,phase2=0,phase3=0,teeth=0,timer=0,gate=.5,crest=0,peak=0;
 const rng=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<n;i++){
  const t=i/RATE,u=t/spec.duration,noise=rng()*2-1;slow+=.023*(noise-slow);mid+=.27*(noise-mid);
  // Irregular tooth catches and slips in the loaded metal. High component is a rough motor squeal.
  if(timer<=0){timer=.011+rng()*.037;gate=.19+.81*rng();teeth=.7+.3*rng();crest=.55+.45*rng();}
  timer-=1/RATE;teeth*=.9985;
  const sweep=spec.start+(spec.end-spec.start)*(.2*u+.8*Math.sin(u*Math.PI*.56));
  const flutter=1+.071*Math.sin(TAU*spec.rate*t)+.043*Math.sin(TAU*9.7*t)+.035*slow;
  const hz=sweep*flutter;phase+=TAU*hz/RATE;phase2+=TAU*(hz*1.414+47)/RATE;phase3+=TAU*(hz*2.09+80)/RATE;
  const biting=.22+.78*Math.pow(.5+.5*Math.sin(TAU*spec.rate*t+2.8*slow),spec.name==='drill'?.6:2.8);
  const overtone=Math.sin(phase)*.26+Math.sin(phase2)*.21+Math.sin(phase3)*.11;
  const resonant=(Math.sin(phase*2+.6*Math.sin(phase2))*.14+Math.sin(phase*3.02)*.045);
  const rasp=(noise-mid)*.32+mid*.22+slow*.25;
  const attack=Math.min(1,t/.022),release=Math.min(1,(spec.duration-t)/.055);
  const env=attack*release*(.42+.58*gate)*biting;
  const v=Math.tanh((overtone+resonant+rasp*spec.edge)*2.1)*env*(.72+.28*crest)+teeth*rasp*.16*attack*release;
  out[i]=v;peak=Math.max(peak,Math.abs(v));
 }
 // Conservative peak; mixed beneath collision transients and the unchanged BGM.
 const target=spec.name==='drill'?.48:.67;
 for(let i=0;i<n;i++)out[i]*=target/Math.max(.01,peak);
 return out;
}
function wav(pcm){const bytes=new ArrayBuffer(44+pcm.length*2),dv=new DataView(bytes),str=(o,s)=>{for(let i=0;i<s.length;i++)dv.setUint8(o+i,s.charCodeAt(i));};str(0,'RIFF');dv.setUint32(4,bytes.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);dv.setUint32(24,RATE,true);dv.setUint32(28,RATE*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);str(36,'data');dv.setUint32(40,pcm.length*2,true);for(let i=0;i<pcm.length;i++)dv.setInt16(44+i*2,Math.round(clip(pcm[i],-1,1)*32767),true);return bytes;}
export function createHundredFriction(sound,win=window){
 const bank=SPECS.map(s=>({spec:s,pcm:frictionPCM(s),ctx:null,buffer:null,media:null,url:null})),active=new Set();let left=0,last=-1,played=0,disposed=false;
 function stop(){for(const h of active)h.stop();active.clear();left=0;last=-1;}
 function play(index,volume,rate){
  if(disposed||!sound.enabled||sound.sfxVolume<=0||win.document?.hidden)return false;
  const a=bank[index];
  try{
   if(sound.ctx?.state==='running'&&sound.fxBus){
    const ctx=sound.ctx;if(a.ctx!==ctx){a.buffer=ctx.createBuffer(1,a.pcm.length,RATE);a.buffer.copyToChannel(a.pcm,0);a.ctx=ctx;}
    const source=ctx.createBufferSource(),gain=ctx.createGain();source.buffer=a.buffer;source.playbackRate.value=rate;gain.gain.value=volume;source.connect(gain);gain.connect(sound.fxBus);
    const handle={stop:()=>{try{gain.gain.setTargetAtTime(0,ctx.currentTime,.008);source.stop(ctx.currentTime+.035);}catch{}}};active.add(handle);source.onended=()=>{active.delete(handle);try{source.disconnect();gain.disconnect();}catch{}};source.start();return true;
   }
  }catch(e){win.console?.warn('Hundred friction WebAudio',e);}
  try{
   if(!a.media){a.url=win.URL.createObjectURL(new win.Blob([wav(a.pcm)],{type:'audio/wav'}));a.media=new win.Audio(a.url);a.media.preload='auto';a.media.playsInline=true;}
   const m=a.media.paused?a.media:a.media.cloneNode(true);m.volume=clip(volume*sound.sfxVolume*.77,0,1);m.currentTime=0;m.playbackRate=rate;
   const handle={stop:()=>m.pause()};active.add(handle);m.addEventListener('ended',()=>active.delete(handle),{once:true});m.play()?.catch(()=>active.delete(handle));return true;
  }catch{return false;}
 }
 function tick(dt,ratio,enabled){
  if(disposed||!enabled||ratio<.075||!sound.enabled||sound.sfxVolume<=0||win.document?.hidden){if(active.size||left>0)stop();return;}
  left-=Math.max(0,Math.min(.05,dt));if(left>0)return;
  let candidates=ratio<.25?[0,1,4]:ratio<.65?[0,1,3,4]:[0,1,2,3,4,2,1];
  candidates=candidates.filter(x=>x!==last);const index=candidates[Math.floor(Math.random()*candidates.length)]??0;
  const rate=.90+Math.random()*.19+ratio*.045,volume=.30+ratio*.45;
  if(play(index,volume,rate))played++;
  last=index;
  // Between bursts remain short irregular breathing spaces; never a regular ticking rhythm.
  left=bank[index].spec.duration/rate*(.75+Math.random()*.42)+.13+Math.random()*(ratio>.7?.56:.86);
 }
 return {tick,stop,dispose(){stop();disposed=true;for(const a of bank)if(a.url)win.URL.revokeObjectURL(a.url);},snapshot(){return {played,active:active.size,last};}};
}
export function frictionWave(name){const s=SPECS.find(x=>x.name===name);if(!s)throw Error('Unknown friction effect');return wav(frictionPCM(s));}
export const frictionSpecs=SPECS;

// Short, blunt "basu" collision: low body hit with a dry air snap, no long ringing.
const IMPACTS=[
 {name:'basu1',duration:.124,base:122,seed:781},
 {name:'basu2',duration:.106,base:142,seed:1907},
 {name:'basu3',duration:.142,base:102,seed:3461}
];
export function hundredImpactPCM(spec){
 const out=new Float32Array(Math.round(RATE*spec.duration));let seed=spec.seed,low=0,mid=0,high=0,phase=0,peak=0;
 for(let i=0;i<out.length;i++){
  const t=i/RATE,u=t/spec.duration;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/2147483648-1;
  low+=.045*(n-low);mid+=.23*(n-mid);high+=.61*(n-high);
  const hz=spec.base*(.48+.52*Math.exp(-t*33));phase+=TAU*hz/RATE;
  const attack=Math.min(1,t/.0016),end=Math.min(1,(spec.duration-t)/.017);
  const body=(Math.sin(phase)*.56+Math.sin(phase*2.08)*.18+low*.24)*Math.exp(-t*35);
  const smack=(mid-low)*.85*Math.exp(-t*64)+(high-mid)*.46*Math.exp(-t*100);
  const air=(n-mid)*.42*Math.exp(-Math.max(0,t-.011)*57)*Math.min(1,t/.012);
  const sample=Math.tanh((body+smack+air)*1.65)*attack*end;
  out[i]=sample;peak=Math.max(peak,Math.abs(sample));
 }
 for(let i=0;i<out.length;i++)out[i]*=.89/Math.max(.01,peak);
 return out;
}
export function hundredImpactWave(name){const s=IMPACTS.find(x=>x.name===name);if(!s)throw Error('Unknown collision effect');return wav(hundredImpactPCM(s));}
export function createHundredImpact(sound,win=window){
 const bank=IMPACTS.map(spec=>({pcm:hundredImpactPCM(spec),ctx:null,buffer:null,url:null,media:null}));
 const active=new Set(),timers=new Set();let count=0,next=0,nextMedia=0,disposed=false,lastContext=null;
 function stop(){
  for(const t of timers)win.clearTimeout(t);timers.clear();
  for(const a of active)a.stop();active.clear();next=nextMedia=0;
 }
 function hit(ratio){
  if(disposed||!sound.enabled||sound.sfxVolume<=0||win.document?.hidden)return;
  const a=bank[count++%bank.length],power=clip(Number(ratio)||0,0,1),volume=.56+.28*power,rate=.93+.10*power+((count%3)-1)*.025;
  try{
   if(sound.ctx?.state==='running'&&sound.fxBus){
    const ctx=sound.ctx;if(lastContext!==ctx){lastContext=ctx;next=0;}if(a.ctx!==ctx){a.buffer=ctx.createBuffer(1,a.pcm.length,RATE);a.buffer.copyToChannel(a.pcm,0);a.ctx=ctx;}
    const at=Math.max(ctx.currentTime,next);next=at+.055;
    const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=a.buffer;src.playbackRate.value=rate;gain.gain.value=volume;src.connect(gain);gain.connect(sound.fxBus);
    const handle={stop:()=>{try{src.stop()}catch{}}};active.add(handle);src.onended=()=>{active.delete(handle);try{src.disconnect();gain.disconnect();}catch{}};src.start(at);return;
   }
  }catch(e){win.console?.warn('Hundred contact SE',e);}
  try{
   const now=win.performance?.now?.()??Date.now(),at=Math.max(now,nextMedia);nextMedia=at+55;
   const run=()=>{
    if(disposed||!sound.enabled||sound.sfxVolume<=0||win.document?.hidden)return;
    if(!a.media){a.url=win.URL.createObjectURL(new win.Blob([wav(a.pcm)],{type:'audio/wav'}));a.media=new win.Audio(a.url);a.media.preload='auto';a.media.playsInline=true;}
    const m=a.media.paused?a.media:a.media.cloneNode(true);m.currentTime=0;m.volume=clip(volume*sound.sfxVolume*.82,0,1);m.playbackRate=rate;
    const handle={stop:()=>m.pause()};active.add(handle);m.addEventListener('ended',()=>active.delete(handle),{once:true});m.play()?.catch(()=>active.delete(handle));
   };
   if(at<=now)run();else{const id=win.setTimeout(()=>{timers.delete(id);run();},at-now);timers.add(id);}
  }catch{}
 }
 return {hit,stop,dispose(){stop();disposed=true;for(const a of bank)if(a.url)win.URL.revokeObjectURL(a.url);},snapshot(){return {contacts:count,active:active.size,pending:timers.size};}};
}
export const hundredImpactSpecs=IMPACTS;
