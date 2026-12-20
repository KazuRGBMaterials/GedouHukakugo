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
  '須藤煌星': ['kosei-sudo-ash','須藤 煌星',64],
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
 function draw(ctx,name,mid,base,boxW,boxH,active=false,closeUp=false,faceRight=false){
  const im=asset(name);if(!im?.complete||!im.naturalWidth||!im.naturalHeight)return false;
  const scale=Math.min(boxW/im.naturalWidth,boxH/im.naturalHeight,closeUp?Infinity:cast[name][2]/im.naturalHeight);
  const w=im.naturalWidth*scale,h=im.naturalHeight*scale;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(active){ctx.shadowColor='#d6b17873';ctx.shadowBlur=4;}
  if(faceRight){ctx.translate(2*Math.round(mid),0);ctx.scale(-1,1);}
  ctx.drawImage(im,Math.round(mid-w/2),Math.round(base-h),Math.round(w),Math.round(h));ctx.restore();
  return true;
 }
 // The scene sprites are deliberately low-resolution. Use the original
 // dialogue portrait atlas (same crops as the pre-sprite dialogue renderer).
 const portraitAtlas=new URL('../v1.5/art/npc-sheet.webp',scriptURL).href;
 const portraitOffsets=new Map([['諮問官',49],['議長席',369],['四谷',689],['ウェイン',49]]);
 function portrait(name){
  const role=Object.hasOwn(cast,name)?name:Object.keys(cast).find(key=>cast[key][1]===name);
  if(!role)return null;
  if(role==='須藤煌星')return {src:source('kosei-sudo-ash-face'),width:400,height:400,x:0,y:0,w:400,h:400,transparent:true};
  if(role==='社会的責任担当')return {src:source('tachibana-face'),width:216,height:216,x:0,y:0,w:216,h:216,transparent:true};
  if(!portraitOffsets.has(role))return null;
  return {src:portraitAtlas,width:960,height:960,x:portraitOffsets.get(role),y:role==='ウェイン'?321:1,w:222,h:222};
 }
 // Predecode the three speaking portraits during the title / Earth lead-in.
 const portraitRequests=new Map();
 function preparePortrait(name){
  const spec=portrait(name);if(!spec)return null;
  const key=spec.src+'#'+spec.x+','+spec.y;
  if(!portraitRequests.has(key)){
   const im=new Image();im.decoding='async';
   const request={image:im,status:'pending',done:null};
   const loaded=new Promise(resolve=>{
    im.addEventListener('load',resolve,{once:true});
    im.addEventListener('error',resolve,{once:true});
   });
   im.src=spec.src;
   request.done=(typeof im.decode==='function'?im.decode().catch(()=>loaded):loaded).then(()=>{
    request.status=im.naturalWidth?'ready':'failed';
   });
   portraitRequests.set(key,request);
  }
  return portraitRequests.get(key);
 }
 for(const who of ['諮問官','議長席','社会的責任担当','須藤煌星'])preparePortrait(who);
 // The seven seats are fixed. A circular tabletop is seen in perspective;
 // each ballot lamp sits just inside its occupant's edge of the table.
 const seating=[
  {name:'諮問官',x:122,y:82,lx:137,ly:103,kind:'desk',faceRight:true},
  {name:'議長席',x:196,y:71,lx:196,ly:93,kind:'desk'},
  {name:'タチバナ',identity:'社会的責任担当',x:270,y:82,lx:254,ly:103,kind:'deciding'},
  {name:'ウェイン',x:307,y:134,lx:277,ly:121,kind:'no'},
  {name:'四谷',x:244,y:185,lx:217,ly:141,kind:'no'},
  {name:'タトール',x:150,y:188,lx:174,ly:143,kind:'yes',faceRight:true},
  {name:'バルバラッド',x:85,y:137,lx:112,ly:124,kind:'yes',faceRight:true}
 ];
 // The drafter stands inside the room behind the council, outside
 // the voting seats. Do not add a ballot lamp or a new dialogue turn.
 const drafter=Object.freeze({name:'須藤煌星',x:154,y:65,faceRight:true});
 const legacyPrologue=new URLSearchParams(root.location.search).get('prologue')==='original';
 let councilPicture=null,councilPictureStatus='pending';
 if(!legacyPrologue){
  councilPicture=new Image();councilPicture.decoding='async';
  councilPicture.onload=()=>{councilPictureStatus='ready';};
  councilPicture.onerror=()=>{councilPictureStatus='failed';};
  councilPicture.src=source('noah-council-illustration')+'?rev=koseiFace1220';
 }
 function drawCouncilPicture(ctx,step){
  if(legacyPrologue||councilPictureStatus==='failed')return false;
  ctx.fillStyle='#080912';ctx.fillRect(0,0,400,204);
  if(!councilPicture.naturalWidth){
   ctx.fillStyle='#e6e3df';ctx.font='12px sans-serif';ctx.textAlign='center';
   ctx.fillText('議場の一枚絵を読み込み中…',200,105);
   ctx.canvas.dataset.councilView='loading';
   return true;
  }
  const iw=councilPicture.naturalWidth,ih=councilPicture.naturalHeight;
  const f=Math.min(400/iw,204/ih),w=iw*f,h=ih*f,x=(400-w)/2,y=(204-h)/2;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(councilPicture,x,y,w,h);
  ctx.canvas.dataset.councilView='still';
  if(step>=8){
   // Tachibana's lamp is dark in the painting until his vote; relight
   // that same fixture alone. Its brass rim remains part of the artwork.
   const lx=x+w*(1139/1672),ly=y+h*(382/941),rx=w*(26/1672),ry=h*(10/941);
   ctx.save();ctx.shadowColor='#70f6bb';ctx.shadowBlur=4.2;
   const glow=ctx.createRadialGradient(lx,ly,0,lx,ly,rx);
   glow.addColorStop(0,'#e2ffe9');glow.addColorStop(.55,'#9aefce');glow.addColorStop(1,'#68ba92');
   ctx.fillStyle=glow;ctx.beginPath();ctx.ellipse(lx,ly,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  return true;
 }
 function drawDrafter(ctx,speaker){
  if(legacyPrologue)return;
  const {name,x,y,faceRight}=drafter;
  const active=name===speaker;
  if(!draw(ctx,name,x,y,38,59,active,true,faceRight)){
   ctx.fillStyle='#373940';ctx.beginPath();ctx.ellipse(x,y-15,8,13,0,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.arc(x,y-31,6,0,Math.PI*2);ctx.fill();
  }
  ctx.save();ctx.shadowColor='#07060d';ctx.shadowBlur=3;
  ctx.fillStyle=active?'#fff0c3':'#e6e3df';ctx.font=(active?'bold ':'')+'8px sans-serif';ctx.textAlign='center';
  ctx.fillText(label(name),x,y+8,55);ctx.restore();
 }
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
  const key=s.identity||s.name,active=key===speaker,H=depth?77:68;
  if(!draw(ctx,key,s.x,s.y,62,H,active,true,s.faceRight)){
   ctx.fillStyle='#242734';ctx.beginPath();ctx.ellipse(s.x,s.y-13,9,13,0,0,Math.PI*2);ctx.fill();
   ctx.beginPath();ctx.arc(s.x,s.y-30,6,0,Math.PI*2);ctx.fill();
  }
  ctx.save();ctx.shadowColor='#080710';ctx.shadowBlur=3;ctx.textAlign='center';
  ctx.fillStyle=active?'#fff0c3':'#e6e3df';ctx.font=(active?'bold ':'')+'9px sans-serif';
  ctx.fillText(label(key),s.x,s.y+9,83);ctx.restore();
 }
 function drawMeeting(ctx,step,speaker){
  warm();ctx.save();
  if(step>=10){delete ctx.canvas.dataset.councilView;ctx.fillStyle="#080912";ctx.fillRect(0,0,400,204);ctx.restore();return true;}
  if(drawCouncilPicture(ctx,step)){ctx.restore();return true;}
  ctx.canvas.dataset.councilView='sprites';
  const wall=ctx.createLinearGradient(0,0,0,204);
  wall.addColorStop(0,'#151927');wall.addColorStop(.53,'#2e2a34');wall.addColorStop(1,'#12111a');
  ctx.fillStyle=wall;ctx.fillRect(0,0,400,204);
  // Panelled walls, not a window or skyline.
  ctx.lineWidth=1;ctx.strokeStyle='#76644b66';
  for(let i=0;i<5;i++)ctx.strokeRect(7+i*79,5,69,87);
  ctx.fillStyle='#120f1bbb';ctx.fillRect(0,91,400,6);
  ctx.fillStyle='#10101999';ctx.beginPath();ctx.ellipse(196,139,126,49,0,0,Math.PI*2);ctx.fill();
  drawDrafter(ctx,speaker);
  seating.slice(0,3).forEach(s=>participant(ctx,s,speaker,false));
  const rim=ctx.createLinearGradient(0,73,0,166);
  rim.addColorStop(0,'#655340');rim.addColorStop(1,'#2e221e');
  ctx.fillStyle=rim;ctx.beginPath();ctx.ellipse(196,124,92,37,0,0,Math.PI*2);ctx.fill();
  const top=ctx.createLinearGradient(0,70,0,157);top.addColorStop(0,'#745a49');top.addColorStop(.58,'#493735');top.addColorStop(1,'#362b2a');
  ctx.fillStyle=top;ctx.strokeStyle='#ab8a5c';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.ellipse(196,119,92,35,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#b28d5a80';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(196,119,84,30,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#84725488';ctx.beginPath();ctx.ellipse(196,118,19,8,0,0,Math.PI*2);ctx.fill();
  seating.forEach(s=>lamp(ctx,s,step));
  seating.slice(3).forEach(s=>participant(ctx,s,speaker,true));
  ctx.restore();return true;
 }
 // Establishing shot: the distant Earth starts in darkness and slowly approaches.
 const earth=new Image();earth.decoding='async';earth.src=new URL('prologue-earth.webp',scriptURL).href;
 let earthLayer=null;
 function featheredEarth(){
  if(earthLayer)return earthLayer;
  const w=earth.naturalWidth,h=earth.naturalHeight;
  const layer=earth.ownerDocument.createElement('canvas');layer.width=w;layer.height=h;layer.dataset.prologueEarth='true';
  const g=layer.getContext('2d');
  if(!g)return earth;
  g.drawImage(earth,0,0);
  g.globalCompositeOperation='destination-in';
  for(const [x,y,margin] of [[w,0,.1],[0,h,.052]]){
   const edge=g.createLinearGradient(0,0,x,y);
   edge.addColorStop(0,'transparent');edge.addColorStop(margin,'black');edge.addColorStop(1-margin,'black');edge.addColorStop(1,'transparent');
   g.fillStyle=edge;g.fillRect(0,0,w,h);
  }
  g.globalCompositeOperation='source-over';
  earthLayer=layer;return layer;
 }
 const ease=x=>{const p=Math.max(0,Math.min(1,x));return p*p*(3-2*p);};
 function drawEarth(ctx,ms,reduce,opacity=1){
  const fade=reduce?1:ease(ms/1250),push=reduce?.67:ease(ms/4000);
  ctx.save();ctx.globalAlpha*=opacity;ctx.fillStyle='#060912';ctx.fillRect(0,0,400,204);
  ctx.globalAlpha*=fade;
  if(earth.complete&&earth.naturalWidth&&earth.naturalHeight){
   const frame=Math.max(400/earth.naturalWidth,204/earth.naturalHeight);
   const scale=frame*(.72+.38*push),w=earth.naturalWidth*scale,h=earth.naturalHeight*scale;
   ctx.imageSmoothingEnabled=true;
   ctx.drawImage(featheredEarth(),200-w/2,102-h/2,w,h);
  }else{
   const r=30+28*push,grad=ctx.createRadialGradient(194-r*.36,97-r*.38,1,200,102,r);
   grad.addColorStop(0,'#8b817a');grad.addColorStop(.66,'#544952');grad.addColorStop(1,'#192338');
   ctx.fillStyle=grad;ctx.beginPath();ctx.arc(200,102,r,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();return true;
 }
 root.GedouCouncilArt=Object.freeze({draw,label,warm,portrait,preparePortrait,drawMeeting,drawEarth});
})(window,document.currentScript.src);
