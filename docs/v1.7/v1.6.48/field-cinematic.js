/* Static world-space artwork. No changes to map layout, route or collision. */
const palettes={
 lab:['#233847','#b4cbd1','#7ef4e7','#182635','alloy'], home:['#625041','#ddaa7c','#ffcd8f','#392932','wood'],
 roza:['#574236','#d3a682','#eebe87','#322731','wood'], garden:['#304b39','#9ba875','#f4d7a1','#223732','garden'],
 copper:['#635049','#af8c72','#f7bd89','#412b3a','sand'], dust:['#785044','#cb9972','#ffbd84','#3e2734','sand'],
 test:['#665044','#bb9876','#f4bd89','#372c36','sand'], twilight:['#4f424f','#a6848b','#efaa83','#272536','sand'],
 dawn:['#7b5147','#cb997d','#ffd19e','#482b3b','sand'], ruin:['#514e4a','#aaa394','#ebc49e','#2e3035','stone'],
 buried:['#534b43','#ad9b86','#dfbc94','#303035','stone'],front:['#51424b','#ad8682','#ec9b75','#2c2531','stone'],
 return:['#59535a','#b4a397','#e6b9a7','#352e36','stone'],
 exit:['#293744','#a0b9be','#edd39b','#182433','alloy'], prison:['#333540','#a0a4ad','#e9ae8f','#232634','alloy'],
 hideout:['#303944','#9ca4ac','#e6a282','#1c2430','alloy'], bunker:['#25374b','#9dbfc6','#84edd8','#1b2535','alloy'],
 shield:['#393543','#b8aec0','#b9ddf8','#222436','stone'],machine:['#353747','#a3a3bc','#e9a9e4','#232637','alloy'],
 anchor:['#292f48','#a4adc8','#b1ebff','#151a2d','void'],voidpath:['#2e2944','#a398c4','#dbc2fd','#1a182a','void'],
 runway:['#293744','#a2b5c4','#d7f3ff','#162031','alloy']
};
const flora=new Set(['tree','plant','flowers','grass','leaf']);
const natural=new Set(['rock','rubble','splitrock','remains','column']);
const tech=new Set(['terminal','machine','core','anchor','portal','escape','shield']);
const character=new Set(['rain','mei','ange','jessica','patze','koro']);
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
export function fieldArtScale(width,height,dpr=1){
 return Math.min(3,Math.max(2,dpr),Math.sqrt(5800000/(width*height)),3800/Math.max(width,height));
}
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function ellipse(c,x,y,w,h,color,angle=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,angle,0,Math.PI*2);c.fill()}
function poly(c,pts,fill,stroke,width=.7){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function line(c,pts,color,w=1){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function gradient(c,x,y,a,b,stops){const g=c.createLinearGradient(x,y,a,b);for(const [at,col] of stops)g.addColorStop(at,col);return g}
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00');return g}
function rounded(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.75;c.stroke()}}
function grain(c,w,h,r,kind){
 const density=kind==='sand'||kind==='garden'?31:69;
 for(let i=0;i<Math.min(32000,w*h/density);i++){
  const x=r()*w,y=r()*h,n=r(),sz=.45+r()*1.9;
  if(i%5===0)ellipse(c,x,y,sz*(kind==='sand'?3:1.7),.4+n*.8,n>.5?'#f7dfac3c':'#08122558',kind==='sand'?-0.25:0);
  else rect(c,x,y,sz,.65+r()*.9,n>.46?'#f0d4ad25':'#080e1960');
 }
}
function floor(c,w,h,[base,edge,lit,dark,kind],r){
 rect(c,0,0,w,h,gradient(c,0,0,w,h,[[0,dark],[.38,base],[.66,base],[1,dark]]));
 if(kind==='alloy'||kind==='stone'||kind==='wood'||kind==='void'){
  let stride=kind==='wood'?22:64;
  for(let y=0;y<h;y+=stride)for(let x=(y/stride%2&&kind!=='alloy'?-32:0);x<w;x+=(kind==='wood'?176:64)){
   let dx=kind==='wood'?176:64,n=r();
   if(kind==='stone')dx=64;
   const face=gradient(c,x,y,x+dx,y+stride,[[0,edge+(n>.7?'54':'2c')],[.34,'#ffffff03'],[1,'#050c1a46']]);
   rounded(c,x+1,y+1,dx-2,stride-2,kind==='stone'?4:2,face,'#10162270');
   line(c,[[x+4,y+2],[x+dx-4,y+2]],edge+'46');
   if(kind==='alloy'||kind==='void'){
    for(const [u,v] of [[6,6],[dx-7,6],[6,stride-6],[dx-7,stride-6]]){ellipse(c,x+u,y+v,1.55,1.55,'#0613219e');line(c,[[x+u-1,y+v],[x+u+1,y+v-1]],edge+'a0',.7)}
    if(n<.19)line(c,[[x+9,y+stride-13],[x+17,y+stride-17],[x+36,y+stride-17],[x+44,y+stride-21]],lit+'31',.8);
   }else if(kind==='wood'){
    for(let j=0;j<6;j++){const yy=y+4+r()*(stride-7),a=x+r()*dx*.55;
     c.beginPath();c.moveTo(a,yy);c.bezierCurveTo(a+13,yy-3,a+42,yy+2,a+64,yy);c.strokeStyle=j%2?edge+'38':'#27182262';c.lineWidth=.65;c.stroke()}
   }else if(n<.31)line(c,[[x+4,y+7],[x+19,y+19],[x+24,y+33],[x+43,y+42]],dark+'bb',.8);
  }
 }else{
  for(let i=0;i<(w*h/3900);i++){
   const x=r()*w,y=r()*h,s=10+r()*58;ellipse(c,x,y,s,s*.47,glow(c,x,y,s,edge+(kind==='sand'?'42':'35')),-.3);
   if(i%2===0){c.beginPath();c.moveTo(x-s*.42,y+s*.1);c.quadraticCurveTo(x,y-s*.18,x+s*.52,y-s*.05);c.strokeStyle=edge+'48';c.lineWidth=.7;c.stroke()}
  }
 }
 grain(c,w,h,r,kind);
}
function route(c,a,[base,edge,lit,dark,kind],r){
 const {x,y,w,h}=a;
 if(w<1||h<1)return;
 rounded(c,x+1,y+1,w-2,h-2,Math.min(w/6,h/6,10),edge+(kind==='wood'?'10':'27'),edge+'50');
 const indoors=['alloy','wood','void'].includes(kind);
 if(indoors){
  const vertical=h>w, from=vertical?y:x, to=from+(vertical?h:w);
  for(let j=from+13;j<to-11;j+=28){
   if(vertical){rect(c,x+4,j,2,9,lit+'68');rect(c,x+w-6,j,2,9,lit+'68')}
   else{rect(c,j,y+4,9,2,lit+'68');rect(c,j,y+h-6,9,2,lit+'68')}
  }
 }else{
  for(let i=0;i<w*h/520;i++){const px=x+5+r()*(w-10),py=y+5+r()*(h-10);ellipse(c,px,py,.65+r()*2.3,.5+r(),i%2?edge+'74':dark+'68',r()*2)}
 }
}
function drawWall(c,w,h,[base,edge,lit,dark,kind],r,type){
 const face=gradient(c,0,3,0,h,[[0,edge],[.09,base],[.64,dark],[1,'#101425']]);
 rounded(c,1,1,w-2,h-3,Math.min(5,w/8,h/8),face,'#0a1223aa');
 rect(c,4,3,w-8,2,edge);rect(c,2,h-6,w-4,2,'#030a13aa');
 const block=kind==='wood'?42:48,steel=kind==='alloy'||kind==='void';
 for(let y=10,row=0;y<h-7;y+=18,row++){
  line(c,[[3,y],[w-4,y]],edge+'5c',.8);
  for(let x=10+(row%2)*21;x<w-9;x+=block){
   line(c,[[x,y],[x,y+Math.min(17,h-y-5)]],dark,.85);
   if(steel){ellipse(c,x+4,y+5,1.4,1.4,'#08101f');ellipse(c,x+3.6,y+4.6,.6,.6,edge)}
   else for(let k=0;k<4;k++)line(c,[[x+2+r()*18,y+3+r()*6],[x+20+r()*12,y+7+r()*6]],edge+'36',.65);
  }
 }
 if(type==='bars')for(let x=5;x<w-3;x+=9){rect(c,x,7,4,h-14,'#181d30');rect(c,x,7,1.5,h-14,edge)}
 if(steel&&w>=62)for(let x=18;x<w-10;x+=64){rect(c,x,7,13,4,'#0e1927');rect(c,x+1,8,10,1.5,lit+'bb')}
}
function rock(c,x,y,w,h,p,r){
 const [base,edge,lit,dark]=p; const pts=[[.05,.68],[.15,.29],[.39,.12],[.69,.17],[.9,.38],[.99,.65],[.83,.88],[.25,.91]].map(([a,b])=>[x+w*(a+(r()-.5)*.065),y+h*(b+(r()-.5)*.08)]);
 const light=gradient(c,x,y,x+w*.8,y+h,[[0,edge],[.53,base],[1,dark]]);
 poly(c,pts,light,dark,1.15);
 const peak=[x+w*(.42+r()*.16),y+h*(.34+r()*.12)];
 for(let i=0;i<pts.length;i++)poly(c,[pts[i],pts[(i+1)%pts.length],peak],i<3?edge+(i%2?'40':'80'):i<5?'#eee0dd0f':dark+'70',i<3?lit+'36':dark+'60',.6);
 c.save();c.beginPath();pts.forEach(([a,b],j)=>j?c.lineTo(a,b):c.moveTo(a,b));c.clip();
 for(let k=0;k<w*h/105;k++){const xx=x+r()*w,yy=y+r()*h,sz=1+r()*6;line(c,[[xx,yy],[xx+sz,yy+sz*.6]],k%2?edge+'50':dark+'68',.68)}
 c.restore();
}
function gardenProp(c,w,h,t,r){
 if(t==='tree'||t==='plant'){
  const count=t==='tree'?135:53,xx=w*.5,yy=h*.56;
  if(t==='plant'){ellipse(c,xx,h*.77,w*.23,h*.16,'#2e2632');ellipse(c,xx,h*.72,w*.20,h*.13,'#a66a4e')}
  line(c,[[xx-1,h*.86],[xx,yy],[w*.43,h*.33]],'#4f382c',4);
  for(let k=0;k<count;k++){const a=r()*Math.PI*2,d=Math.sqrt(r()),x=xx+Math.cos(a)*w*.40*d,y=h*.42+Math.sin(a)*h*.30*d;
   const rr=2+r()*w*.075,col=y<h*.36?['#739767','#577f58','#9caa73']:['#214735','#416c47','#6a8b55'];
   ellipse(c,x,y,rr,rr*.6,col[k%3],a);line(c,[[x-rr*.6,y],[x,y-1]],'#d1ce9240',.62);
  }
 }else{
  for(let i=0;i<Math.min(800,w*h/130);i++){const x=4+r()*(w-8),y=5+r()*(h-10),h1=3+r()*7;
   line(c,[[x-1,y+2],[x,y-h1/2],[x+(r()-.5)*5,y-h1]],['#395a3a','#759057','#91a46a'][i%3],.85);
   if(t==='flowers'&&i%3===0){const f=['#eb9f92','#e5c87d','#bdc9d8','#eee0bd'][i%4];for(let k=0;k<5;k++){const a=k*1.257;ellipse(c,x+Math.cos(a)*2,y-h1+Math.sin(a)*2,1.5,1.3,f)}ellipse(c,x,y-h1,1,1,'#9d7049')}
  }
 }
}
function fixture(c,w,h,p,t,r){
 const [base,edge,lit,dark,kind]=p;
 if(['water','chasm','crater'].includes(t)){
  const water=t==='water', fill=gradient(c,0,0,w,h,[[0,water?'#4e7881':dark],[.28,water?'#2b5c69':'#1d263c'],[1,'#0a1424']]);
  rounded(c,1,1,w-2,h-2,8,fill,edge+'90');
  if(water){for(let i=0;i<w*h/180;i++){const x=5+r()*(w-22),y=5+r()*(h-12),l=3+r()*12;line(c,[[x,y],[x+l*.5,y-1],[x+l,y+.4]],i%3?'#9cd8d657':'#e5f4ce68',.8)}}
  else for(let j=0;j<w;j+=17)poly(c,[[j,3],[Math.min(w-2,j+15),2],[j+5,Math.min(h-3,6+r()*19)]],edge+'3f');
  return;
 }
 const body=w*.84, x=w*.08, y=h*.12, hh=h*.72;
 const wood=['bed','sofa','table','roundtable','bench','shelf','kitchen','crate','rug','dogbed','easel','picture','camp'].includes(t);
 if(t==='rug'){
  rounded(c,3,3,w-6,h-6,3,'#754f4caa','#d0a875bb');
  rounded(c,7,7,w-14,h-14,2,'#50343f','#b98e6f');
  for(let i=18;i<w-9;i+=18)for(let j=17;j<h-9;j+=14)poly(c,[[i-5,j],[i,j-4],[i+5,j],[i,j+4]],'#a9796c','#ddbb873f');
  return;
 }
 if(t==='cable'||t==='crack'){
  for(let k=0;k<3;k++){
   c.beginPath();c.moveTo(4+k*4,6+k*5);c.bezierCurveTo(w*.3,h*.93,w*.60,h*.14,w-5,h*.70+k*4);
   c.strokeStyle=dark;c.lineWidth=2.6;c.stroke();c.strokeStyle=edge+'94';c.lineWidth=.8;c.stroke();
  }return;
 }
 if(['gap','exit','startline','flag','horizon','wallmark'].includes(t)){
  line(c,[[w*.48,h*.22],[w*.48,h*.82]],edge,2);
  poly(c,[[w*.49,h*.21],[w*.82,h*.32],[w*.49,h*.49]],lit+'b9',edge);
  line(c,[[w*.25,h*.83],[w*.7,h*.83]],edge,1.2);return;
 }
 const surface=gradient(c,0,y,w,h,[[0,wood?'#c2976d':edge],[.29,wood?'#856b57':base],[.65,base],[1,dark]]);
 rounded(c,x,y,body,hh,Math.min(9,w/9,h/9),surface,dark);
 rounded(c,x+4,y+4,body-8,hh-9,Math.min(6,w/9,h/9),'#ffffff05',edge+'86');
 if(t==='bed'||t==='sofa'||t==='dogbed'){
  const sheet=t==='bed'?'#cbd3c8':'#8a625a', shade=t==='bed'?'#667982':'#4b3b48';
  rounded(c,x+8,y+9,body-16,hh-16,5,gradient(c,0,y,w,h,[[0,sheet],[1,shade]]),edge+'aa');
  rounded(c,x+11,y+9,body-22,Math.max(9,hh*.24),4,t==='bed'?'#e2e8d9':'#a27e6b',shade);
  for(let i=0;i<6;i++)line(c,[[x+10+i*(body-20)/6,y+hh*.52],[x+12+i*(body-20)/6,y+hh-9]],'#10223338',.75);
 }else if(t==='pod'){
  rounded(c,x+8,y+5,body-16,hh-10,11,gradient(c,0,y,w,h,[[0,'#7bbfc3'],[.24,'#366d79'],[1,'#192b41']]),lit+'bd');
  line(c,[[x+12,y+hh*.62],[x+12,y+hh*.34],[x+18,y+11],[x+body-14,y+11]],'#befff1a1',1.6);
 }else if(tech.has(t)){
  rect(c,x+8,y+8,body-16,hh*.46,'#091f2d');rect(c,x+9,y+9,body-18,hh*.43,'#235461');
  if(t==='terminal')for(let i=0;i<4;i++)line(c,[[x+12,y+13+i*4],[x+body-15-i*4,y+13+i*4]],lit+(i%2?'b8':'72'),.9);
  else {const xx=w*.5, yy=y+hh*.48;ellipse(c,xx,yy,hh*.38,hh*.31,glow(c,xx,yy,hh*.42,lit+'dd'));poly(c,[[xx,yy-8],[xx+7,yy],[xx,yy+8],[xx-7,yy]],lit,'#ffffffb0')}
  for(let i=0;i<6;i++)rect(c,x+10+i*(body-19)/6,y+hh-10,3,2,i%2?lit:'#e39573');
 }else{
  for(let i=0;i<15;i++){const xx=x+5+r()*(body-17),yy=y+6+r()*(hh-13);line(c,[[xx,yy],[xx+6+r()*4,yy+(wood?.5:1.8)]],i%2?edge+'75':dark+'80',.75)}
  if(t==='table'||t==='roundtable'||t==='picture'){for(const k of [.30,.68]){ellipse(c,w*k,h*.43,6,4,'#d5bc9e');ellipse(c,w*k,h*.43,3,2,'#72645d')}}
  if(['gate','door','vent','cell','castle','ladder'].includes(t))for(let i=0;i<6;i++)rect(c,x+7+i*(body-12)/6,y+7,2,hh-14,edge+'93');
 }
}
function prop(c,o,p,r){
 const {x,y,w,h,type:t}=o;
 if(!(w>=12&&h>=12))return;
 c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
 if(!['grass','rug','flowers','leaf','water','chasm','crater','crack','cable'].includes(t)){
  const cx=w*.52,cy=h*.73,rs=Math.max(w,h)*.66;ellipse(c,cx,cy,w*.51,h*.33,glow(c,cx,cy,rs,'#0b101eb9'));
 }
 if(['wall','beam','bars'].includes(t))drawWall(c,w,h,p,r,t);
 else if(natural.has(t)){
  if(t==='rubble'||t==='remains')for(let j=0;j<Math.min(18,w*h/950);j++){const s=15+r()*Math.min(48,h*.34);rock(c,4+r()*(w-s-4),3+r()*(h-s-3),s,s*.81,p,r)}
  else{
   const nx=Math.ceil(w/118),ny=Math.ceil(h/108);
   for(let j=0;j<ny;j++)for(let k=0;k<nx;k++){const ww=w/nx,hh=h/ny;rock(c,k*ww+3,j*hh+2,ww-5,hh-4,p,r)}
   if(t==='splitrock')line(c,[[w*.53,h*.2],[w*.43,h*.45],[w*.56,h*.58],[w*.48,h*.83]],'#160f1d',2.3);
  }
 }else if(flora.has(t))gardenProp(c,w,h,t,r);
 else fixture(c,w,h,p,t,r);
 c.restore();
}
export function paintCinematicField(c,scene){
 const p=palettes[scene.theme]; if(!p||scene.userTiles||scene.runway||typeof c.roundRect!=='function')return false;
 const [base,edge,lit,dark,kind]=p,{width:w,height:h}=scene,random=rng(w*397+h*97);
 c.save();
 try {
  floor(c,w,h,p,random);
  for(const a of scene.paths||[])route(c,a,p,random);
  for(const o of scene.objects||[])prop(c,o,p,random);
  for(const t of scene.targets||[])if(!character.has(t.type))prop(c,{x:t.x-20,y:t.y-21,w:40,h:40,type:t.type},p,random);
  const warm=kind==='wood'||kind==='garden'||kind==='sand';
  c.globalCompositeOperation='screen';
  ellipse(c,w*.28,h*.24,w*.78,h*.48,glow(c,w*.28,h*.24,w*.68,lit+(warm?'3e':'26')),-.24);
  for(const o of scene.objects||[])if((tech.has(o.type)||o.type==='pod')&&o.w<330){const x=o.x+o.w/2,y=o.y+o.h*.50,d=clamp(o.w*.67,33,98);ellipse(c,x,y,d,d*.73,glow(c,x,y,d,lit+'30'))}
  c.globalCompositeOperation='source-over';
  const vignette=c.createRadialGradient(w*.5,h*.48,Math.min(w,h)*.28,w*.5,h*.48,Math.hypot(w,h)*.55);
  vignette.addColorStop(0,'#070e1800');vignette.addColorStop(1,'#0809158d');rect(c,0,0,w,h,vignette);
  c.font='600 14px system-ui,sans-serif';c.textBaseline='middle';
  const sw=Math.min(276,c.measureText(scene.name).width+28);
  rounded(c,11,11,sw,25,4,'#111b29dd',edge+'a2');c.fillStyle='#fff0dc';c.fillText(scene.name,23,24,sw-20);
 } finally {c.restore()}
 return true;
}
