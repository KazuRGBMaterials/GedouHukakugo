// Original boss-class battle loops; standard encounters retain the existing track.
// No external samples. The score is rendered once per encounter into PCM WAV.
const mid=new Set(['サイボーグ','那由多','ナナシ','ＣＡＧＥ','改造機体','空絶のカクリ','ピエロ','六幹部']);
export function bossScore(boss,special){
 if(boss==='ヘルオル'||special==='hellor')return {id:'hellor',bpm:168,key:46,roots:[0,1,-3,-2,0,-5,1,-2],riff:[0,0,7,0,6,0,3,1,0,0,12,7,6,3,1,0],lead:[12,13,19,18,15,13,12,10,12,18,19,22,19,18,13,12]};
 if(mid.has(boss)||special==='cage'||special==='six')return {id:'midboss',bpm:156,key:50,roots:[0,-2,3,-5,0,3,-2,-5],riff:[0,0,7,0,3,0,10,7,0,0,12,7,5,3,2,0],lead:[12,15,19,17,15,12,10,7,12,15,17,19,22,19,17,14]};
 return null;
}
const tau=2*Math.PI,freq=m=>440*2**((m-69)/12);
export function renderBossWave(score,rate=22050){
 const unit=15/score.bpm,length=Math.round(unit*256*rate),mix=new Float32Array(length);
 let seed=98325;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
 function add(step,pitch,beats,volume,voice){
  const start=Math.round(step*unit*rate),duration=beats*unit,count=Math.min(length-start,Math.round(duration*rate)),f=freq(pitch);
  for(let i=0;i<count;i++){
   const t=i/rate,p=tau*f*t,env=Math.min(1,t/(voice==='pad'?.04:.003),Math.max(0,(duration-t)/(voice==='pad'?.14:.022)));
   let y;
   if(voice==='kick')y=Math.sin(tau*(46*t+92*(1-Math.exp(-t*32))/32))*Math.exp(-t*17);
   else if(voice==='snare')y=(random()*.75+Math.sin(tau*178*t)*.25)*Math.exp(-t*21);
   else if(voice==='hat')y=random()*Math.exp(-t*73);
   else if(voice==='bass')y=.78*Math.sin(p)+.22*Math.sin(2*p);
   else if(voice==='riff')y=Math.tanh(1.9*(Math.sin(p)+.42*Math.sin(p*2.003)+.25*Math.sin(p*3)))*Math.exp(-t*3.5);
   else if(voice==='lead')y=.65*Math.sin(p+.18*Math.sin(t*tau*5.5))+.23*Math.sin(2*p)+.12*Math.sin(3*p);
   else y=.78*Math.sin(p)+.15*Math.sin(p*2.001)+.07*Math.sin(p*3);
   mix[start+i]+=y*env*volume;
  }
 }
 for(let bar=0;bar<16;bar++){
  const root=score.key+score.roots[Math.floor(bar/2)],a=bar*16;
  const breakBar=bar===7||bar===15;
  for(let i=0;i<16;i++){
   const step=a+i;
   if(i%4===0||(!breakBar&&[3,7,10,14].includes(i)))add(step,36,2.5,.24,'kick');
   if(i===4||i===12||breakBar&&i>=12&&i%2===0)add(step,42,2,.18,'snare');
   if(i%2===0||bar>=8)add(step,65,.65,i%4===0?.065:.038,'hat');
   if(!breakBar||i<8){
    const off=score.riff[(i+(bar%2?4:0))%16];
    add(step,root-12+off,1.15,.14,'bass');
    add(step,root+off,1.18,.085,'riff');
    if(i%4===0)add(step,root+off+7,2.7,.048,'riff');
   }
   if(bar>=4&&[0,3,6,8,11,14].includes(i)){
    const off=score.lead[(Math.floor(i/2)+bar*3)%16];
    add(step,root+off,2.5,.11,'lead');
    if(bar>=8&&i%4===0)add(step,root+off+7,2.5,.035,'lead');
   }
  }
  for(const offset of [0,7,12,score.id==='hellor'?13:15])add(a,root+offset,15.7,.025,'pad');
 }
 const out=new Uint8Array(44+2*length),v=new DataView(out.buffer);
 const tag=(at,s)=>{for(let i=0;i<s.length;i++)out[at+i]=s.charCodeAt(i)};
 tag(0,'RIFF');v.setUint32(4,out.length-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,2*length,true);
 for(let i=0;i<length;i++){const fade=Math.min(1,i/120,(length-1-i)/120);v.setInt16(44+2*i,Math.round(Math.tanh(mix[i]*1.55)*32767*fade),true)}
 return out;
}
export function installBossMusic(audio,boss,special,win=window){
 const score=bossScore(boss,special);if(!score)return null;
 const url=win.URL.createObjectURL(new win.Blob([renderBossWave(score)],{type:'audio/wav'}));
 audio.src=url;
 win.addEventListener('pagehide',e=>{if(!e.persisted){audio.pause();win.URL.revokeObjectURL(url)}},{once:true});
 return score.id;
}
