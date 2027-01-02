/* Original story score; no third-party music or samples. */
(function(global){
'use strict';
function notesAt(s,i){
 const bar=Math.floor(i/8),p=i%8,root=s.key+s.roots[Math.floor(bar/2)],third=s.major?4:3,
 fast=s.rhythm==='chase',machine=s.rhythm==='machine',march=s.rhythm==='march',stealth=s.rhythm==='stealth',walk=s.rhythm==='walk',waltz=s.rhythm==='waltz',sparse=s.rhythm==='sparse';
 const n=[];
 const add=(pitch,dur,vol,voice)=>n.push({pitch,dur,vol,voice});
 if(p===0){for(const shift of [0,third,7,12])add(root+shift,7.8,.029,s.voice==='dark'?'dark':'pad')}
 if(p===0||p===4||fast&&p%2===0||machine&&p===6)add(root-12+(p===4?7:0),fast?1.6:3.3,.105,'bass');
 if(fast||machine||march||stealth||walk||waltz){
  if(p===0||fast&&p===4||march&&p===4||machine&&p===5)add(36,1.4,.115,'kick');
  if((fast||march)&&[2,6].includes(p)||stealth&&p===6)add(42,.7,.055,'snare');
  if(fast||machine||march&&p%2||walk&&p===6||waltz&&[3,6].includes(p))add(70,.3,.024,'hat');
 }
 const pattern=fast?[0,1,2,3,4,5,6,7]:machine?[0,2,3,5,6]:stealth?[0,3,5,7]:march?[0,2,4,6]:walk?[0,2,3,5,6]:waltz?[0,3,6]:[0,3,6];
 const q=pattern.indexOf(p);
 if(q>=0){
  const ix=(q+bar*2+(bar>=4?1:0))%8;
  const offset=s.melody[ix]+(bar===5?2:0)+(bar===6?5:0);
  add(root+12+offset,Math.min(8-p,(fast?.78:machine?1.15:sparse?2.4:1.65)),.13,s.voice);
 }
 if(!sparse&&p%2===1)add(root+12+[0,7,third,12][Math.floor(p/2)],.72,.037,'pluck');
 if(sparse&&p===4)add(root+24+(bar%2?7:third),2.3,.036,'glass');
 return n;
}
const frequency=m=>440*Math.pow(2,(m-69)/12);
const TAU=2*Math.PI;
function timbre(v,p,t){
 const a=Math.sin(p);
 if(v==='bass')return .83*a+.17*Math.sin(2*p);
 if(v==='pad')return .72*a+.2*Math.sin(p*2)+.08*Math.sin(p*3);
 if(v==='glass')return .62*a+.24*Math.sin(2.01*p)*Math.exp(-t*5)+.14*Math.sin(3.98*p)*Math.exp(-t*8);
 if(v==='piano'||v==='pluck')return .68*a+.24*Math.sin(p*2)*Math.exp(-t*6)+.08*Math.sin(p*3)*Math.exp(-t*9);
 if(v==='wind')return .82*Math.sin(p+.11*Math.sin(t*TAU*5))+.18*Math.sin(2*p);
 if(v==='pulse')return .58*a+.27*Math.sin(3*p)+.15*Math.sin(5*p);
 if(v==='brass')return .55*a+.3*Math.sin(2*p)+.15*Math.sin(3*p);
 return .8*a+.2*Math.sin(p*2.005);
}
function makeWave(s,rate=22050){
 const unit=30/s.bpm,length=Math.round(64*unit*rate),mix=new Float32Array(length);
 let seed=918273;const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
 for(let step=0;step<64;step++)for(const n of notesAt(s,step)){
  const start=Math.round(step*unit*rate),dur=n.dur*unit,count=Math.min(Math.round(dur*rate),length-start),f=frequency(n.pitch);
  const pad=n.voice==='pad'||n.voice==='dark',plucked=n.voice==='piano'||n.voice==='pluck'||n.voice==='glass';
  const attack=pad?.13:plucked?.004:.016,release=pad?.25:.055;
  for(let j=0;j<count;j++){
   const t=j/rate,remain=dur-t,env=Math.min(1,t/attack,Math.max(0,remain/release));let sample;
   if(n.voice==='kick')sample=Math.sin(TAU*(48*t+60*(1-Math.exp(-t*21))/21))*Math.exp(-t*14);
   else if(n.voice==='snare'||n.voice==='hat')sample=noise()*Math.exp(-t*(n.voice==='hat'?70:26))*(n.voice==='snare'?.7:.48);
   else sample=timbre(n.voice,TAU*f*t,t)*(plucked?Math.exp(-t*2.9):1);
   mix[start+j]+=sample*env*n.vol;
  }
 }
 const bytes=new Uint8Array(44+length*2),v=new DataView(bytes.buffer);
 const tag=(at,s)=>{for(let i=0;i<s.length;i++)bytes[at+i]=s.charCodeAt(i)};
 tag(0,'RIFF');v.setUint32(4,bytes.length-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,length*2,true);
 for(let i=0;i<length;i++){const fade=Math.min(1,i/160,(length-1-i)/160);v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,mix[i]*1.35))*32767*fade),true)}
 return bytes;
}

const scores={
 title:{id:'title',bpm:76,key:53,roots:[0,-3,5,-5],melody:[0,7,12,10,7,3,5,2],voice:'wind',rhythm:'sparse',major:0},
 opening:{id:'opening',bpm:64,key:50,roots:[0,-5,-3,2],melody:[12,10,7,3,5,2,3,0],voice:'piano',rhythm:'sparse',major:0},
 tension:{id:'tension',bpm:92,key:45,roots:[0,1,-4,-2],melody:[0,3,7,6,1,3,8,5],voice:'glass',rhythm:'stealth',major:0},
 warmth:{id:'warmth',bpm:82,key:55,roots:[0,5,-3,7],melody:[0,4,7,11,9,7,4,2],voice:'piano',rhythm:'waltz',major:1},
 reflection:{id:'reflection',bpm:62,key:55,roots:[0,-3,-5,2],melody:[7,10,12,7,5,3,2,0],voice:'wind',rhythm:'sparse',major:0},
 finale:{id:'finale',bpm:68,key:53,roots:[0,5,-3,7],melody:[0,4,7,12,11,9,7,4],voice:'glass',rhythm:'sparse',major:1}
};

// Same 8 bars, BPM, harmony, exact pitches and onsets as the original finale.
// Only the instrument is changed: struck steel tines, softened low register,
// natural decays and a short room echo; no external samples.
function makeMusicBoxWave(rate=44100){
 const s=scores.finale,unit=30/s.bpm,length=Math.round(64*unit*rate);
 const L=new Float32Array(length),R=new Float32Array(length);
 for(let step=0;step<64;step++)for(const n of notesAt(s,step)){
  const start=Math.round(step*unit*rate),dur=n.dur*unit,f=frequency(n.pitch);
  const low=n.pitch<60,melody=n.voice==='glass'&&n.vol>.1;
  const gain=n.vol*(melody?1.35:low?.70:n.voice==='pad'?.85:.90);
  const decay=(low?2.9:melody?2.0:2.5),count=Math.min(Math.ceil((dur+.08)*rate),Math.ceil(2.8*rate));
  const pan=Math.max(-.21,Math.min(.21,(n.pitch-65)*.014));
  for(let j=0;j<count;j++){
   const t=j/rate,p=TAU*f*t;
   const env=(1-Math.exp(-t*850))*Math.exp(-t*decay)*Math.min(1,Math.max(0,(dur+.08-t)/.09));
   const tine=.82*Math.sin(p)+.115*Math.sin(2.005*p)*Math.exp(-t*8.7)+.045*Math.sin(3.018*p)*Math.exp(-t*12)+.017*Math.sin(5.431*p)*Math.exp(-t*18);
   // Short decaying inharmonic overtone gives each tine a delicate metallic pluck.
   const ping=(low?.008:.018)*Math.sin(6.76*p)*Math.exp(-t*44);
   const value=gain*(tine*env+ping*Math.min(1,t/.0015)),ix=(start+j)%length;
   L[ix]+=value*(1-pan);R[ix]+=value*(1+pan);
  }
 }
 const delayL=Math.round(.074*rate),delayR=Math.round(.093*rate);
 const bytes=new Uint8Array(44+length*4),v=new DataView(bytes.buffer),tag=(at,t)=>{for(let i=0;i<t.length;i++)bytes[at+i]=t.charCodeAt(i);};
 tag(0,'RIFF');v.setUint32(4,bytes.length-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,rate,true);v.setUint32(28,rate*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,length*4,true);
 for(let i=0;i<length;i++){
  const dryL=L[i],dryR=R[i],l=dryL+.12*R[(i+length-delayL)%length]+.045*L[(i+length-2*delayR)%length],r=dryR+.12*L[(i+length-delayR)%length]+.045*R[(i+length-2*delayL)%length];
  v.setInt16(44+4*i,Math.round(Math.tanh(l*1.5)*32767),true);v.setInt16(46+4*i,Math.round(Math.tanh(r*1.5)*32767),true);
 }
 return bytes;
}
// Author's 64-note hummed melody: exact MIDI tick, duration, pitch and velocity.
const hummingNotes=[[67,146,64,80],[263,59,64,81],[380,356,64,82],[915,168,64,80],[1145,46,65,78],[1258,376,64,82],[1685,50,64,78],[1806,163,64,82],[2027,59,64,82],[2149,334,64,81],[2541,55,64,79],[2654,176,62,82],[2872,67,62,83],[2985,501,62,83],[3557,176,62,84],[3779,62,62,82],[3892,367,62,83],[4435,288,63,89],[4769,360,61,82],[5179,46,61,77],[5284,175,60,81],[5493,58,61,80],[5626,339,61,81],[6028,54,61,79],[6140,168,61,82],[6366,54,59,79],[6475,226,59,80],[6976,55,64,79],[7085,171,64,83],[7298,55,65,80],[7403,384,65,82],[7838,41,65,77],[8021,134,65,79],[8205,55,65,79],[8322,381,64,81],[8761,55,64,80],[8882,176,65,80],[9104,54,65,82],[9225,368,65,81],[9673,45,65,79],[9794,171,63,80],[10128,284,63,81],[10688,167,62,84],[10901,63,62,82],[11014,364,62,82],[11424,88,62,80],[11566,138,62,80],[11758,46,62,79],[11867,171,60,81],[12080,46,61,78],[12181,41,61,76],[12281,46,60,78],[12381,172,60,82],[12607,42,60,78],[12707,147,60,79],[12908,46,60,78],[13008,167,60,79],[13221,176,60,82],[13443,54,60,79],[13552,154,59,81],[13752,188,60,80],[13957,280,59,79],[14250,104,58,78],[14367,489,58,78]];
function makeHummingWave(rate=16000){
 const unit=526315/1000000/220,length=Math.ceil((14857*unit+1.2)*rate),mix=new Float32Array(length);
 for(const [tick,duration,pitch,velocity] of hummingNotes){
  const start=Math.round(tick*unit*rate),dur=duration*unit,f=440*Math.pow(2,(pitch-69)/12);
  const count=Math.min(length-start,Math.ceil((dur+.18)*rate));
  for(let j=0;j<count;j++){const t=j/rate,p=2*Math.PI*f*t+.06*Math.sin(2*Math.PI*5*t)*Math.min(1,t/.25),env=Math.min(1,t/.028)*Math.exp(-Math.max(0,t-dur)/.045);mix[start+j]+=(Math.sin(p)*.86+Math.sin(2*p)*.1+Math.sin(3*p)*.04)*env*velocity/127*.48;}
 }
 const bytes=new Uint8Array(44+length*2),v=new DataView(bytes.buffer),tag=(o,s)=>{for(let i=0;i<s.length;i++)bytes[o+i]=s.charCodeAt(i);};
 tag(0,'RIFF');v.setUint32(4,bytes.length-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,length*2,true);
 for(let j=0;j<length;j++)v.setInt16(44+j*2,Math.round(Math.max(-1,Math.min(1,mix[j]))*32767),true);return bytes;
}
function cueFor(mode,chapter,eventIndex=0){
 if(mode==='play')return null;
 if(mode==='title'||mode==='list'||mode==='pick'||mode==='gallery'||mode==='travel')return 'title';
 if(mode==='end')return chapter===14?'finaleMusicBox':'reflection';
 if(chapter===0||chapter===1)return 'opening';
 if(chapter===14)return 'finaleMusicBox';
 // In the quiet lab, after the garden scene: future plans, first love, and the nine-person fireworks.
 if(chapter===8&&eventIndex>=116&&eventIndex<=134)return 'humming';
 if([4,8,12].includes(chapter))return 'warmth';
 if([3,6,7,9,10,11,13].includes(chapter))return 'tension';
 return 'reflection';
}
// Original 16-bar pastoral festival dance; no samples or third-party melodies.
function makeFestivalWave(rate=22050){
 const unit=.245,bar=6*unit,length=Math.round(16*bar*rate),mix=new Float32Array(length),tau=Math.PI*2;
 const chords=[[55,59,62],[52,55,59],[48,52,55],[50,54,57],[55,59,62],[47,50,54],[48,52,55],[50,54,57],[52,55,59],[55,59,62],[48,52,55],[50,54,57],[55,59,62],[52,55,59],[48,52,55],[50,54,57]];
 // Each tuple is pitch, onset in eighth notes, duration. A and A' then B and return.
 const tune=[
 [[67,0,1],[71,1,1],[74,2,2],[76,4,1],[74,5,1]],
 [[71,0,2],[67,2,1],[64,3,2],[67,5,1]],
 [[72,0,1],[76,1,1],[79,2,2],[76,4,2]],
 [[74,0,2],[69,2,1],[66,3,2],[69,5,1]],
 [[71,0,1],[74,1,1],[79,2,2],[77,4,1],[76,5,1]],
 [[74,0,2],[71,2,1],[69,3,1],[66,4,2]],
 [[67,0,1],[72,1,1],[76,2,1],[72,3,2],[67,5,1]],
 [[69,0,2],[74,2,1],[78,3,2],[76,5,1]],
 [[76,0,2],[79,2,1],[83,3,2],[81,5,1]],
 [[79,0,1],[74,1,1],[71,2,1],[74,3,2],[79,5,1]],
 [[76,0,1],[72,1,1],[67,2,2],[72,4,2]],
 [[69,0,2],[74,2,1],[78,3,1],[81,4,2]],
 [[79,0,1],[76,1,1],[74,2,1],[71,3,2],[74,5,1]],
 [[76,0,2],[71,2,1],[67,3,1],[64,4,2]],
 [[67,0,1],[72,1,1],[76,2,2],[74,4,1],[72,5,1]],
 [[69,0,2],[66,2,1],[69,3,1],[74,4,1],[66,5,.75]]
 ];
 function render(pitch,start,duration,volume,voice){
  const f=440*Math.pow(2,(pitch-69)/12),dur=duration*unit,tail=.12,startSample=Math.round(start*unit*rate);
  for(let j=0;j<Math.round((dur+tail)*rate);j++){
   const t=j/rate,p=tau*f*t,env=Math.min(1,t/(voice==='bow'?.07:.018))*Math.exp(-Math.max(0,t-dur)/.030);
   let v=0;
   if(voice==='flute')v=.85*Math.sin(p+.045*Math.sin(tau*5*t))+.12*Math.sin(2*p)+.03*Math.sin(3*p);
   else if(voice==='clarinet')v=.74*Math.sin(p)+.18*Math.sin(3*p)+.07*Math.sin(5*p)+.01*Math.sin(7*p);
   else if(voice==='bow')v=.59*Math.sin(p)+.23*Math.sin(2*p)+.12*Math.sin(3*p)+.06*Math.sin(4*p);
   else v=(.68*Math.sin(p)+.23*Math.sin(2*p)*Math.exp(-t*8)+.09*Math.sin(3*p)*Math.exp(-t*12))*Math.exp(-t*4);
   const ix=(startSample+j)%length,wet=(ix+Math.round(rate*.08))%length;
   mix[ix]+=v*env*volume;mix[wet]+=v*env*volume*.14;
  }
 }
 for(let i=0;i<16;i++){
  const b=i*6,c=chords[i];
  for(const [p,t,d] of tune[i])render(p,b+t,d*.9,.095,i>=8&&i<12?'clarinet':'flute');
  render(c[0]-12,b,1.7,.082,'pizz');render(c[2]-12,b+3,1.7,.068,'pizz');
  for(const t of [1,2,4,5])for(const p of [c[1],c[2]])render(p,b+t,.7,.032,'pizz');
  for(const p of c)render(p+12,b,5.6,.014,'bow');
  if(i%2)render(c[1]+12,b+4,1.4,.025,'clarinet');
 }
 const bytes=new Uint8Array(44+length*2),v=new DataView(bytes.buffer);
 const tag=(at,s)=>{for(let i=0;i<s.length;i++)bytes[at+i]=s.charCodeAt(i)};
 tag(0,'RIFF');v.setUint32(4,bytes.length-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,length*2,true);
 for(let i=0;i<length;i++)v.setInt16(44+i*2,Math.round(Math.tanh(mix[i]*1.55)*32767),true);
 return bytes;
}
const audioFiles=Object.freeze({"finaleMusicBox":"./epilogue-music-box-0103.mp3?v=musicbox0103","badEndingWind":"./bad-ending-wind-organ.mp3?v=1227mix2","horizonWind":"./wasteland-wind.mp3?v=1227mix2","rainRescue":"./rain-rescue-theme.mp3?v=1226","rozaHero":"./nayuta-duel-theme.mp3?v=1226","rozaComedy":"./roza-hero-theme.mp3?v=1226","nayutaBattle":"./nayuta-fox-fire.mp3?v=1227","cageMarch":"./cage-march-theme.mp3?v=1226","nanashiRitual":"./nanashi-ritual-theme.mp3?v=1226","pierrotNightmare":"./pierrot-nightmare-theme.mp3?v=1226","algenonFinale":"./algenon-finale-theme-long.mp3?v=1226","rainFinale":"./rain-finale-theme-v4-leadin.mp3","hundredShadows":"./hundred-shadows.mp3?v=1227"});
function audioFileURL(id){return audioFiles[id]?new URL(audioFiles[id],global.location.href).href:null;}
function createStoryMusic(){
 const audio=typeof global.Audio==='function'?new global.Audio():null,cache=new Map();
 let current=null,wanted=true,pending=null,attempt=0,waitingSince=0,playStarted=0;
 if(audio){audio.id='story-bgm';audio.hidden=true;audio.loop=true;audio.preload='auto';audio.volume=.42;audio.playsInline=true;audio.setAttribute('playsinline','');audio.setAttribute('webkit-playsinline','');global.document.body.append(audio);for(const name of ['waiting','stalled','error'])audio.addEventListener(name,()=>{waitingSince ||= Date.now();});for(const name of ['playing','timeupdate'])audio.addEventListener(name,()=>{waitingSince=0;if(!wanted||!current||global.document.hidden)audio.pause();});}
 function source(id){
  const authored=audioFileURL(id);if(authored)return authored;
  if(!cache.has(id))cache.set(id,global.URL.createObjectURL(new global.Blob([id==='festival'?makeFestivalWave():id==='humming'?makeHummingWave():makeWave(scores[id],16000)],{type:'audio/wav'})));
  return cache.get(id);
 }
 // Keep a self-contained score fallback if the new MP3 cannot be reached offline.
 if(audio)audio.addEventListener('error',()=>{if(current!=='finaleMusicBox'||audio.src!==audioFileURL(current))return;const key='finaleMusicBoxFallback';if(!cache.has(key))cache.set(key,global.URL.createObjectURL(new global.Blob([makeMusicBoxWave(22050)],{type:'audio/wav'})));audio.src=cache.get(key);retry(true);});
 function pause(){attempt++;pending=null;waitingSince=0;audio?.pause();}
 function retry(gesture=false){
  if(!audio||!current||!wanted||global.document.hidden)return;
  const now=Date.now(),stalled=!!waitingSince&&now-waitingSince>=1200,pendingTooLong=!!pending&&now-playStarted>=1200;
  if(!gesture&&pending&&!pendingTooLong)return;
  if(!audio.paused&&!(gesture&&(pending||stalled||audio.error)))return;
  // A rejected or unresolved autoplay request must not consume the next real tap.
  // Native playback stays on the single existing element, preserving its position.
  if(gesture&&(stalled||pendingTooLong||audio.error)){if(audio.error){try{audio.load();}catch{}}else if(!audio.paused)audio.pause();}
  const token=++attempt;playStarted=now;waitingSince=0;
  try{const result=audio.play();if(result?.then){pending=Promise.resolve(result).then(()=>{if(!wanted||!current||global.document.hidden)audio.pause();},()=>{}).finally(()=>{if(token===attempt)pending=null;});}}catch{if(token===attempt)pending=null;}
 }
 function update(id,enabled,volume=.42){
  wanted=!!enabled;if(audio)audio.volume=Math.max(0,Math.min(1,volume));
  if(id!==current){pause();current=id;if(audio&&id){try{if(id==='authorLab'||id==='authorFast'){audio.src=source(id==='authorLab'?'opening':'tension');global.GedouAuthorMusic?.prepare(id==='authorLab'?'slow':'fast').then(url=>{if(current!==id)return;pause();audio.src=url;retry();}).catch(e=>console.warn('Author lab music fallback',e));}else audio.src=source(id);}catch(error){console.warn('Story BGM preparation failed',error);current=null;}}}
  if(!wanted||!current||global.document.hidden)pause();else retry();
 }
 function dispose(){pause();if(audio){audio.removeAttribute('src');audio.load();audio.remove();}for(const url of cache.values())global.URL.revokeObjectURL(url);cache.clear();}
 return Object.freeze({update,retry,pause,dispose});
}
global.GedouStoryMusic=Object.freeze({createStoryMusic,cueFor,audioFileURL,makeTestWave:id=>id==='finaleMusicBox'?makeMusicBoxWave():id==='festival'?makeFestivalWave():id==='humming'?makeHummingWave():scores[id]?makeWave(scores[id],16000):null});
})(window);
