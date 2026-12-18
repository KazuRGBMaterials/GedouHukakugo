// Prologue council. The role keys remain unchanged in story saves and event records.
(function (root, scriptURL) {
 const cast = Object.freeze({
  '諮問官': ['advisor','諮問官',61],
  '議長席': ['chair','議長席',64],
  '社会的責任担当': ['tachibana','タチバナ',65],
  'ウェイン': ['wayne','パイロ・ウェイン',67],
  '四谷': ['mari','四谷真理',64],
  'タトール': ['tatol','タトール',62],
  'バルバラッド': ['balbalad','バルバラッド',63],
 });
 const source = slug => new URL('story-assets/council/'+slug+'.webp',scriptURL).href;
 const sprites = new Map();
 function asset(name){
  const row = Object.hasOwn(cast,name) ? cast[name] : null;
  if(!row)return null;
  if(!sprites.has(name)){
   const im=new Image();im.decoding='async';im.src=source(row[0]);sprites.set(name,im);
  }
  return sprites.get(name);
 }
 function label(name){return Object.hasOwn(cast,name)?cast[name][1]:name;}
 function warm(){for(const name of Object.keys(cast))asset(name);}
 function draw(ctx,name,mid,base,boxW,boxH,active=false){
  const im=asset(name);if(!im?.complete||!im.naturalWidth||!im.naturalHeight)return false;
  const scale=Math.min(boxW/im.naturalWidth,boxH/im.naturalHeight,cast[name][2]/im.naturalHeight);
  const w=im.naturalWidth*scale,h=im.naturalHeight*scale;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(active){ctx.shadowColor='#d6b17873';ctx.shadowBlur=4;}
  ctx.drawImage(im,Math.round(mid-w/2),Math.round(base-h),Math.round(w),Math.round(h));ctx.restore();
  return true;
 }
 function portrait(name){
  if(name!=='社会的責任担当')return null;
  return {src:source('tachibana-face'),width:216,height:216,x:0,y:0,w:216,h:216,transparent:true};
 }
 // The seven seats are fixed. A circular tabletop is seen in perspective;
 // each ballot lamp sits just inside its occupant's edge of the table.
 const seating=[
  {name:'諮問官',x:99,y:74,lx:121,ly:90,kind:'desk'},
  {name:'議長席',x:194,y:61,lx:194,ly:80,kind:'desk'},
  {name:'タチバナ',identity:'社会的責任担当',x:288,y:74,lx:268,ly:90,kind:'deciding'},
  {name:'ウェイン',x:333,y:119,lx:304,ly:117,kind:'no'},
  {name:'四谷',x:280,y:184,lx:260,ly:148,kind:'no'},
  {name:'タトール',x:158,y:189,lx:169,ly:151,kind:'yes'},
  {name:'バルバラッド',x:69,y:153,lx:97,ly:127,kind:'yes'}
 ];
 const lampColor=(kind,step)=>step>=10?'#454450':kind==='deciding'?(step>=8?'#8eeac0':'#777888'):kind==='yes'?'#8eeac0':kind==='no'?'#f18978':'#af946a';
 function lamp(ctx,s,step){
  const {lx:x,ly:y}=s,color=lampColor(s.kind,step);
  ctx.save();
  ctx.fillStyle='#15141c';ctx.beginPath();ctx.ellipse(x,y+3,10,4.2,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#ae9669';ctx.lineWidth=.7;ctx.stroke();
  if(step<10&&!(s.kind==='deciding'&&step<8)){ctx.shadowColor=color;ctx.shadowBlur=7;}
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y+1,6,2.9,0,0,Math.PI*2);ctx.fill();ctx.restore();
 }
 function participant(ctx,s,speaker,depth){
  const key=s.identity||s.name,active=key===speaker,H=depth?51:48;
  if(!draw(ctx,key,s.x,s.y,56,H,active)){
   ctx.fillStyle='#242734';ctx.beginPath();ctx.ellipse(s.x,s.y-13,9,13,0,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.arc(s.x,s.y-30,6,0,Math.PI*2);ctx.fill();
  }
  ctx.save();ctx.shadowColor='#080710';ctx.shadowBlur=3;ctx.textAlign='center';
  ctx.fillStyle=active?'#fff0c3':'#e6e3df';ctx.font=(active?'bold ':'')+'9px sans-serif';
  ctx.fillText(label(key),s.x,s.y+9,83);ctx.restore();
 }
 function drawMeeting(ctx,step,speaker){
  warm();ctx.save();
  if(step>=10){ctx.fillStyle="#080912";ctx.fillRect(0,0,400,204);ctx.restore();return true;}
  const wall=ctx.createLinearGradient(0,0,0,204);
  wall.addColorStop(0,'#151927');wall.addColorStop(.53,'#2e2a34');wall.addColorStop(1,'#12111a');
  ctx.fillStyle=wall;ctx.fillRect(0,0,400,204);
  // Panelled walls, not a window or skyline.
  ctx.lineWidth=1;ctx.strokeStyle='#76644b66';
  for(let i=0;i<5;i++)ctx.strokeRect(7+i*79,5,69,87);
  ctx.fillStyle='#120f1bbb';ctx.fillRect(0,91,400,6);
  ctx.fillStyle='#10101999';ctx.beginPath();ctx.ellipse(198,137,148,56,0,0,Math.PI*2);ctx.fill();
  seating.slice(0,3).forEach(s=>participant(ctx,s,speaker,false));
  const rim=ctx.createLinearGradient(0,73,0,166);
  rim.addColorStop(0,'#655340');rim.addColorStop(1,'#2e221e');
  ctx.fillStyle=rim;ctx.beginPath();ctx.ellipse(198,121,116,45,0,0,Math.PI*2);ctx.fill();
  const top=ctx.createLinearGradient(0,70,0,157);top.addColorStop(0,'#745a49');top.addColorStop(.58,'#493735');top.addColorStop(1,'#362b2a');
  ctx.fillStyle=top;ctx.strokeStyle='#ab8a5c';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.ellipse(198,114,116,43,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#b28d5a80';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(198,114,106,36,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#84725488';ctx.beginPath();ctx.ellipse(198,113,24,11,0,0,Math.PI*2);ctx.fill();
  seating.forEach(s=>lamp(ctx,s,step));
  seating.slice(3).forEach(s=>participant(ctx,s,speaker,true));
  ctx.restore();return true;
 }
 root.GedouCouncilArt=Object.freeze({draw,label,warm,portrait,drawMeeting});
})(window,document.currentScript.src);
