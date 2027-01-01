/* Shared existing scenario sound cues. The live story and sound test call the same synthesizers. */
(function(g){
'use strict';
function note(ac,dest,f,d=.14,time=0){
 const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+time
 o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.105,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(dest);o.start(t);o.stop(t+d);return o
}
function crash(ac,dest){
 try{
 const t=ac.currentTime,d=.64,b=ac.createBuffer(1,Math.floor(ac.sampleRate*d),ac.sampleRate),v=b.getChannelData(0);
 let seed=9321;
 for(let i=0;i<v.length;i++){seed=(seed*16807)%2147483647;const x=i/ac.sampleRate;v[i]=(seed/2147483647*2-1)*Math.exp(-x*8)*(.8+.2*Math.cos(x*390));}
 const n=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();n.buffer=b;f.type='highpass';f.frequency.value=420;g.gain.value=.28;n.connect(f).connect(g).connect(dest);n.start(t);
 for(const [hz,delay,amp] of [[96,0,.16],[221,.02,.09],[1170,.04,.06],[1870,.10,.04],[710,.16,.04]]){
 const o=ac.createOscillator(),gain=ac.createGain(),at=t+delay;o.type='triangle';o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(hz*.57,at+.3);gain.gain.setValueAtTime(amp,at);gain.gain.exponentialRampToValueAtTime(.001,at+.37);o.connect(gain).connect(dest);o.start(at);o.stop(at+.4);}
 }catch(e){console.warn('Crash audio unavailable',e);}
}
// Dedicated invasion cue: thin, brittle glass, a sharp fracture and irregular falling shards.
const glassBuffers=new WeakMap();
function glassBreak(ac,dest){
 let b=glassBuffers.get(ac);
 if(!b){
  const rate=ac.sampleRate,duration=.94,length=Math.round(rate*duration),v=new Float32Array(length),tau=Math.PI*2;
  let seed=48271;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  let previous=0;
  for(let i=0;i<length;i++){
   const t=i/rate,n=rand()*2-1,high=(n-previous*.86)*.55;previous=n;
   // Initial sharp break; a little low impact grounds it without a heavy boom.
   const attack=Math.min(1,t/.0008),fracture=high*.82*Math.exp(-t*34)+Math.sin(tau*245*t)*.10*Math.exp(-t*49);
   v[i]=attack*fracture;
  }
  for(let j=0;j<52;j++){
   const r=rand(),start=j<20?r*.085:.05+Math.pow(r,1.6)*.73,at=Math.round(start*rate);
   const hz=Math.min(rate*.36,1450+rand()*6450),amp=(.045+rand()*.11)*(1-start*.8),decay=34+rand()*105;
   const phase=rand()*tau,span=Math.min(length-at,Math.round(rate*Math.min(.19,6/decay)));
   let last=0;
   for(let i=0;i<span;i++){
    const t=i/rate,n=rand()*2-1,hi=(n-last)*.5;last=n;
    const env=Math.min(1,(t+.00018)/.00065)*Math.exp(-decay*t);
    v[at+i]+=amp*env*(.68*Math.sin(tau*hz*t+phase)+.23*Math.sin(tau*hz*.773*t+phase*.7)+.32*hi*Math.exp(-t*130));
   }
  }
  let peak=0;for(let i=0;i<length;i++){v[i]=Math.tanh(v[i]*1.48)*Math.min(1,(length-i-1)/(rate*.018));peak=Math.max(peak,Math.abs(v[i]));}
  b=ac.createBuffer(1,length,rate);const dst=b.getChannelData(0),gain=.9/Math.max(peak,.01);
  for(let i=0;i<length;i++)dst[i]=v[i]*gain;glassBuffers.set(ac,b);
 }
 const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=b;gain.gain.value=.92;src.connect(gain).connect(dest);src.start();return src;
}
function firework(ac,dest){
  const rate=ac.sampleRate,length=Math.round(rate*2.85),b=ac.createBuffer(1,length,rate),v=b.getChannelData(0),tau=2*Math.PI;
  let seed=21845;function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;}
  const cracks=[];for(let i=0;i<38;i++)cracks.push([1.15+i*.043+noise()*.03,.04+Math.abs(noise())*.075]);
  let phase=0,lo=0,hi=0;
  for(let i=0;i<length;i++){
   const t=i/rate,n=noise();lo+=.034*(n-lo);hi=n-hi*.82;let x=0;
   if(t<.91){phase+=tau*(380+1600*Math.pow(t/.91,1.6))/rate;const env=Math.min(1,t/.08,(.91-t)/.045);x+=env*(Math.sin(phase)*.086+Math.sin(phase*2.005)*.022+hi*.012);}
   const q=t-.92;if(q>=0){x+=(lo*.68+Math.sin(tau*(56*q+5*(1-Math.exp(-q*12))))*.28)*Math.exp(-q*5.6)*Math.min(1,q/.011);}
   for(const [at,amp] of cracks){const a=t-at;if(a>=0&&a<.09)x+=hi*amp*Math.exp(-a*100);}
   v[i]=Math.tanh(x)*Math.min(1,(length-i-1)/120);
  }
  const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=b;gain.gain.value=.92;src.connect(gain).connect(dest);src.start();return src;
}
function stomp(ac,dest,boom,index=0){
 try{
  const t=ac.currentTime,d=boom?.83:.15,b=ac.createBuffer(1,Math.floor(ac.sampleRate*d),ac.sampleRate),v=b.getChannelData(0);
  let seed=2391+index*733;
  for(let i=0;i<v.length;i++){
   seed=seed*16807%2147483647;
   const x=i/ac.sampleRate,env=boom?Math.exp(-x*5.8):Math.min(1,x/.008)*Math.exp(-x*16);
   v[i]=(seed/2147483647*2-1)*env*(boom?1:.65+.35*Math.sin(x*530));
  }
  const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  n.buffer=b;f.type=boom?'lowpass':'bandpass';f.frequency.value=boom?960:3800+index*640;f.Q.value=boom?.72:1.05;g.gain.value=boom?.48:.18+index*.025;n.connect(f).connect(g).connect(dest);n.start(t);
  if(boom)for(const [freq,offset,gain] of [[88,0,.25],[52,.075,.15],[119,.035,.07]]){
   const o=ac.createOscillator(),a=ac.createGain(),at=t+offset;
   o.type='sine';o.frequency.setValueAtTime(freq,at);o.frequency.exponentialRampToValueAtTime(freq*.42,at+.44);
   a.gain.setValueAtTime(gain,at);a.gain.exponentialRampToValueAtTime(.001,at+.56);
   o.connect(a).connect(dest);o.start(at);o.stop(at+.58);
  }
 }catch(e){console.warn('Defeat sound unavailable',e);}
}
function engine(ac,dest){const start=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
   o.type='sawtooth';o.frequency.setValueAtTime(49,start);o.frequency.exponentialRampToValueAtTime(89,start+.65);o.frequency.exponentialRampToValueAtTime(37,start+1.2);f.type='lowpass';f.frequency.value=205;g.gain.setValueAtTime(.001,start);g.gain.linearRampToValueAtTime(.13,start+.38);g.gain.exponentialRampToValueAtTime(.001,start+1.35);o.connect(f).connect(g).connect(dest);o.start();o.stop(start+1.38);}
function direction(ac,dest,id){if(id==='bell'){note(ac,dest,784,.24);note(ac,dest,1175,.48,.08);}else if(id==='impact')crash(ac,dest);else if(id==='alert'){note(ac,dest,740,.12);note(ac,dest,740,.12,.23);}else if(id==='step'){note(ac,dest,105,.10);note(ac,dest,78,.12,.19);}}
// Original, short two-part metallic coin/chime cue.
function coinClink(ac,dest){
 const rate=ac.sampleRate,length=Math.round(rate*.75),b=ac.createBuffer(1,length,rate),v=b.getChannelData(0),tau=Math.PI*2;
 let seed=71117;
 for(const [at,amp,hz] of [[0,.72,1870],[.042,.53,2520],[.19,.74,1980],[.237,.5,2710]]) {
  const start=Math.round(at*rate);
  for(let i=start;i<length;i++){
   const t=(i-start)/rate;if(t>.43)break;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const n=seed/2147483648-1;
   const env=Math.min(1,t/.0015)*Math.exp(-t*15);
   v[i]+=amp*env*(.36*Math.sin(tau*hz*t)+.24*Math.sin(tau*hz*1.37*t)*Math.exp(-t*9)+.16*Math.sin(tau*hz*2.19*t)*Math.exp(-t*23)+.22*n*Math.exp(-t*110));
  }
 }
 let peak=0;for(let i=0;i<length;i++)peak=Math.max(peak,Math.abs(v[i]));for(let i=0;i<length;i++)v[i]*=.71/Math.max(peak,.01)*Math.min(1,(length-i-1)/(rate*.016));
 const src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;g.gain.value=.85;src.connect(g).connect(dest);src.start();return src;
}
// One short, bright small-dog yip. Rough vocal excitation and two resonances.
function koroBark(ac,dest){
 const rate=ac.sampleRate,n=Math.round(rate*.23),b=ac.createBuffer(1,n,rate),v=b.getChannelData(0);
 let seed=7341,phase=0,lo=0,peak=.001;
 for(let i=0;i<n;i++){
  const t=i/rate,p=t/.23;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/2147483648-1;lo+=.16*(noise-lo);
  phase+=2*Math.PI*(370+230*Math.sin(Math.PI*Math.min(1,p*2.25))-100*p)/rate;
  const env=Math.min(1,t/.012)*Math.exp(-t*10)*Math.min(1,(.23-t)/.033),pulse=Math.sin(phase)*.43+Math.sin(phase*2)*.22+Math.sin(phase*3)*.11;
  v[i]=Math.tanh((pulse*(.72+.28*lo)+.26*(noise-lo))*2)*env;peak=Math.max(peak,Math.abs(v[i]));
 }
 for(let i=0;i<n;i++)v[i]*=.66/peak;
 const src=ac.createBufferSource(),g=ac.createGain();src.buffer=b;g.gain.value=.72;src.connect(g).connect(dest);src.start();return src;
}
g.GedouStoryEffects=Object.freeze({note,crash,glassBreak,firework,stomp,engine,direction,coinClink,koroBark});
})(window);
