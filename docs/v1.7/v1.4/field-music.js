// Original, scene-specific score data. No external music or samples.
// Eight-bar loops, 4/4, eighth-note grid. The existing Veiled Shrine is kept for home.
const scores={
'ラボ・歩行試験':['awakening',68,57,[0,-3,5,-5],[0,7,9,12,9,7,4,2],'glass','sparse',1],
'シェルター外縁':['outside',86,50,[0,3,5,-2],[7,12,10,7,5,3,2,0],'wind','walk',0],
'遺跡・外周':['ruinwatch',102,50,[0,-2,-5,-4],[0,3,2,7,6,3,1,2],'pluck','stealth',0],
'居住区':null,
'ロザの家・裏口':['intrusion',110,52,[0,1,-3,-5],[0,1,7,6,3,1,8,7],'pluck','stealth',0],
'荒野・追跡を振り切れ':['pursuit',148,45,[0,3,-2,5],[0,7,12,10,7,8,5,3],'pulse','chase',0],
'アジト潜入':['roundtable',112,46,[0,-1,3,-5],[0,6,7,1,3,8,7,1],'dark','stealth',0],
'シェルター深部':['cage',94,48,[0,-5,1,-2],[0,7,13,12,6,7,3,1],'pulse','machine',0],
'バベル出口':['openair',80,55,[0,5,2,7],[0,4,7,9,12,11,7,4],'wind','sparse',1],
'収容区・ロザを捜せ':['captivity',76,43,[0,1,-4,-2],[0,3,1,-2,0,6,5,1],'dark','stealth',0],
'遺跡・父の足跡':['trace',62,55,[0,-5,-3,2],[12,10,7,5,3,7,2,0],'piano','sparse',0],
'帰路':['carryhome',72,53,[0,-3,5,-5],[0,3,7,10,8,7,3,2],'wind','walk',0],
'中庭':['garden',88,60,[0,5,-3,7],[0,4,7,11,9,7,4,2],'piano','waltz',1],
'前線・退路確保':['brokenrest',144,47,[0,1,-4,-2],[0,7,6,12,10,6,3,1],'pulse','chase',0],
'盾の前':['shield',108,45,[0,3,1,-5],[0,7,3,10,6,7,1,2],'brass','march',0],
'増援の発生源へ':['lastlight',156,50,[0,-4,3,-2],[12,7,10,15,14,10,7,3],'pulse','chase',0],
'岩場・出力試験':['resolve',104,52,[0,3,5,-2],[0,3,7,12,10,7,5,3],'pluck','walk',0],
'滑走路・加速':['runway',166,48,[0,5,3,7],[0,7,12,15,14,12,10,7],'brass','chase',0],
'一本道・百の影':['hundredshadows',132,43,[0,-2,3,-5],[0,3,7,6,10,7,3,1],'brass','march',0],
'次元城・係留区':['anchor',88,42,[0,6,1,-3],[0,6,12,7,1,8,5,1],'glass','machine',0],
'帰還・荒野':['return',58,50,[0,-3,2,-5],[7,3,2,0,-2,3,5,0],'piano','sparse',0],
'赤銅色の地平線':['dawn',66,53,[0,5,-3,7],[0,4,7,12,11,9,7,4],'wind','sparse',1]
};
export const scoreNames=Object.keys(scores);
export function scoreFor(name){
 if(!Object.prototype.hasOwnProperty.call(scores,name))throw Error('BGM未登録: '+name);
 const s=scores[name];if(!s)return null;
 const [id,bpm,key,roots,melody,voice,rhythm,major]=s;
 return {id,bpm,key,roots,melody,voice,rhythm,major};
}
// Shared note-event representation, used by both WAV and Web Audio fallback.
export function notesAt(s,i){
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
export function makeWave(s,rate=22050){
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
export function scoreURL(s,win){return win.URL.createObjectURL(new win.Blob([makeWave(s)],{type:'audio/wav'}))}
export function fallbackStep(engine,s,i,when){
 if(engine.bgmVolume<=0)return;
 const unit=30/s.bpm;
 for(const n of notesAt(s,i)){
  if(n.voice==='snare'||n.voice==='hat'){engine.noiseMusic(when,Math.min(.3,n.dur*unit),n.vol*.55,n.voice==='hat'?6500:1100);continue}
  const wave=n.voice==='pulse'?'square':n.voice==='brass'?'sawtooth':n.voice==='glass'||n.voice==='kick'?'sine':'triangle';
  engine.tone(frequency(n.pitch),when,n.dur*unit,n.vol*.55,wave,engine.musicBus,{attack:n.voice==='pad'?.13:.012,release:.15,cutoff:n.voice==='brass'?1500:2300,...(n.voice==='kick'?{endFreq:35}:{})});
 }
}
