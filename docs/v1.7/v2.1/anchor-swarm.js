import {canStand,clearRoute} from '../v1.6.40/pursuit-routes.js?v=2';
const T=64,center=(x,y)=>({x:(x+.5)*T,y:(y+.5)*T}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const rectangle=(type,x,y,w,h,solid=true)=>({type,x:x*T,y:y*T,w:w*T,h:h*T,solid});
// Lay the partitions on tile boundaries. All existing actor centers remain intact.
const partitionH=(y,x1,x2)=>({type:'wall',x:x1*T,y:y*T-12,w:(x2-x1)*T,h:24,solid:true});
const partitionV=(x,y1,y2)=>({type:'wall',x:x*T-12,y:y1*T,w:24,h:(y2-y1)*T,solid:true});
const anchorMazeWalls=()=>[
 partitionH(12,2,8),partitionH(12,11,22),
 partitionH(10,2,15),partitionH(10,18,22),
 partitionH(8,2,5),partitionH(8,8,22),
 partitionH(6,2,14),partitionH(6,17,22),
 partitionH(4,2,10),partitionH(4,14,22),
 partitionV(13,10,11),partitionV(11,8,9),
 partitionV(9,6,7),partitionV(17,4,5),
 partitionV(6,12,13),partitionV(19,12,13),
 partitionV(4,10,11),partitionV(20,8,9)
];
export function prepareAnchorSwarm(scene){
 if(scene.name!=='次元城・係留区')return scene;
 const width=24*T,height=15*T,spawn=center(12,13),target={...center(12,3),type:'anchor',name:scene.targets[0]?.name||'アンカー基部'};
 const objects=[
 rectangle('chasm',0,0,24,1),rectangle('chasm',0,1,2,14),rectangle('chasm',22,1,2,14),
 rectangle('anchor',11,1,3,2),rectangle('wall',2,1,5,1),rectangle('wall',17,1,5,1),
 rectangle('column',5,3,1,1),rectangle('column',18,3,1,1),rectangle('column',7,6,1,1),rectangle('column',16,6,1,1),
 rectangle('column',4,10,1,1),rectangle('column',19,10,1,1),
 rectangle('cable',3,5,4,2,false),rectangle('cable',17,5,4,2,false),rectangle('cable',8,9,3,1,false),rectangle('cable',14,9,3,1,false),
 rectangle('beam',3,12,2,1),rectangle('beam',19,12,2,1),rectangle('column',10,4,1,1),rectangle('column',14,4,1,1),...anchorMazeWalls()
 ];
 return {...scene,anchorSwarm:true,width,height,spawn,objects,targets:[target],route:[[target.x,target.y]],paths:[{x:9*T,y:3*T,w:7*T,h:11*T},{x:2*T,y:7*T,w:20*T,h:4*T},{x:6*T,y:3*T,w:12*T,h:3*T}],enemies:[],world:{width,height,obstacles:objects.filter(o=>o.solid)}};
}
export function anchorEnemySpawns(scene){
 if(!scene.anchorSwarm)return [];
 const {world,spawn}=scene,target=scene.targets[0],out=[],used=[];
 const stand=p=>canStand(p.x,p.y,17,world)&&dist(p,spawn)>=156&&dist(p,target)>=70&&used.every(a=>dist(a,p)>=48);
 const add=(p,def)=>{if(!stand(p))return false;used.push(p);out.push({...p,anchorSwarm:true,assistDamage:18,...def});return true;};
 const bands=[4,5,7,9,10,11],columns=[3,5,7,9,11,13,15,17,19,20];
 for(let row=0;row<bands.length;row++){
  let count=0;for(let k=0;k<columns.length&&count<6;k++){
   const col=columns[(k*3+row)%columns.length],p=center(col,bands[row]),n=out.length;
   const kind=n%6===2?'hound':n%5===0?'husk':'nameless';
   if(add(p,{id:'anchor-guard-'+n,type:n%5===0?'fire':'slash',shifting:n%6===0,label:kind==='hound'?'ヘルハウンド':kind==='husk'?'ナレノハテ':'ネームレス',visualName:kind==='nameless'?'ネームレス':null,hp:kind==='husk'?48:kind==='hound'?35:36,halfSize:15,speed:kind==='hound'?182:kind==='husk'?116:150,xp:2,ink:'#aeb8d3'}))count++;
  }
 }
 for(let row=3;out.length<36&&row<12;row++)for(let col=3;out.length<36&&col<21;col+=2){
  const n=out.length;add(center(col,row),{id:'anchor-guard-'+n,type:n%4?'slash':'fire',shifting:n%6===0,label:n%5===0?'ナレノハテ':'ネームレス',visualName:n%5===0?null:'ネームレス',hp:36,halfSize:15,speed:145,xp:2,ink:'#aeb8d3'});
 }
 for(let i=0;i<6;i++){
  const spots=[center(4+i*3,8),center(4+i*3,6),center(4+i*3,10),center(5+i*2,4)];const p=spots.find(stand);
  if(p)add(p,{id:'anchor-seahorse-'+i,type:'follow',label:'トキノオトシゴ',nonAttacking:true,hp:24,halfSize:10,speed:155,renderSize:.9,xp:1,ink:'#c0b8ed'});
 }
 const bosses=[
 ['パラレルヘルオル','ヘルオル',5,10,740,210,[1,0,2,3]],
 ['パラレルナナシ','ナナシ',18,9,640,195,[1,1,3,2]],
 ['パラレルピエロ','ピエロ',4,6,525,200,[0,2,1,3]],
 ['パラレル那由多','那由多',19,5,410,190,[0,3,2,1]],
 ['パラレルカクリ','空絶のカクリ',15,3,350,245,[3,1,2,0]],
 ['ロザ？','ロザ',7,8,690,180,[1,3,1,0]],['レイン？','レイン',18,7,570,190,[0,2,0,1]],['メイジ？','メイジ',8,5,450,230,[1,3,0,2]],['黒鉄の最終兵器',null,13,3,270,290,[2,0,3,1]]
 ];
 for(let i=0;i<bosses.length;i++){
  const [label,visualName,col,row,trigger,hp,bossPattern]=bosses[i];
  const spots=[center(col,row),center(col-1,row),center(col+1,row),center(col,row+1),center(col,row-1),center(i%2?19:4,row)];
  let p=spots.find(stand);if(!p){for(let y=3;y<12&&!p;y++)for(let x=3;x<21&&!p;x++){const q=center(x,y);if(stand(q))p=q;}}
  if(p)add(p,{id:'anchor-parallel-'+i,type:'boss',label,visualName,parallelBoss:true,dormant:true,spawnTriggerY:trigger,hp,assistDamage:32,halfSize:23,speed:178,renderSize:1.65,xp:6,ink:'#de9df5',bossPattern});
 }
 return out;
}
const images=new Map();
function imageFor(file){
 if(!images.has(file)&&typeof Image!=='undefined'){const im=new Image();im.decoding='async';im.src=new URL(file,import.meta.url).href;images.set(file,im);}
 return images.get(file);
}
const SEAHORSE='./story-assets/anchor-seahorse-1229.webp',BEASTS='./story-assets/anchor-beasts-1229.webp',BLACKIRON='./story-assets/anchor-blackiron-1229.webp';
const FORMS=[{name:'那由多',file:'./story-assets/dialogue-cast-1655.webp',x:0,y:220,w:192,h:220,feet:209},{name:'幼いレイン',file:'./courtyard-sprites/rain.webp',x:0,y:0,w:112,h:144,feet:142},{name:'パッツェ',file:'./story-assets/patze-memory-farewell.png',x:384,y:0,w:192,h:220,feet:209}];
export function warmAnchorArt(){for(const p of [SEAHORSE,BEASTS,BLACKIRON,...FORMS.map(f=>f.file)])imageFor(p);}
const faceLeft=enemy=>!String(enemy.facing||'W').includes('E');
export function drawAnchorCreature(c,e,size,t=0){
 if(e.dormant||e.noiseForm){noise(c,e.x,e.y,t,true);c.save();c.font='11px sans-serif';c.textAlign='center';c.fillStyle='#ccb8f1';c.fillText('ノイズ',e.x,e.y-63);c.restore();return true;}
 const seahorse=e.label==='トキノオトシゴ',husk=e.label==='ナレノハテ',hound=e.label==='ヘルハウンド',blackiron=e.label==='黒鉄の最終兵器';
 if(!seahorse&&!husk&&!hound&&!blackiron)return false;
 const file=seahorse?SEAHORSE:blackiron?BLACKIRON:BEASTS,im=imageFor(file);
 if(!im?.complete||!im.naturalWidth)return true; // never show an unrelated placeholder shape
 const frame=seahorse?Math.floor(t*6+e.x/37)%4:blackiron?Math.floor(t*3)%2:(husk?0:2)+(e.moving?Math.floor(t*6)%2:0);
 const W=im.naturalWidth/(blackiron?2:4),H=im.naturalHeight,screenHeight=seahorse?65*size:blackiron?84*size:husk?68*size:61*size,k=screenHeight/H;
 c.save();c.translate(e.x,e.y+(seahorse?Math.sin(t*4+e.x/60)*4-4:0));if(!faceLeft(e))c.scale(-1,1);
 c.imageSmoothingEnabled=true;c.drawImage(im,frame*W,0,W,H,-W*k/2,-H*k+8,W*k,H*k);c.restore();return true;
}
const LITTLE_LINES=['おにいちゃん。','Big brother.','哥哥。','오빠.','Hermano mayor.','Grand frère.','Großer Bruder.','Fratello maggiore.','Старший брат.','أخي الكبير.'];
function noise(c,x,y,t,shape=false){
 const phase=t*3.5,alpha=.62+.17*Math.sin(phase);
 c.save();c.translate(x+Math.sin(phase*1.9)*4,y+Math.sin(phase*1.4)*3);
 c.globalAlpha=alpha;c.fillStyle='#c3a2f6';
 for(let j=0;j<18;j++){
  const yy=-61+j*3.4,wa=shape?14+9*Math.sin(j*.42):10+8*Math.sin(j*.9+phase);
  const dx=Math.sin(j*1.71+phase*2)*8,ww=wa+4*Math.sin(j*2.8+phase);
  c.fillStyle=j%4===0?'#edf1ff':j%3===0?'#74688f':'#a391d9';c.fillRect(-ww/2+dx,yy,ww,1.8);
  if(j%4===0)c.fillRect(dx+ww/2+7,yy+2,4,1);
 }
 c.restore();
}
export function createAnchorAnomalies(scene){
 if(!scene.anchorSwarm)return null;
 const world=scene.world,choose=(points)=>points.map(([x,y])=>center(x,y)).find(p=>canStand(p.x,p.y,12,world));
 const n1=choose([[4,8],[4,7],[3,9]]),n2=choose([[19,10],[18,10],[20,8]]),little=choose([[18,5],[20,5],[17,6]]);
 const actors=[n1&&{...n1,name:'ノイズ'},n2&&{...n2,name:'ノイズ'},little&&{...little,name:'リトルシスター'}].filter(Boolean);
 const objects=little?[{id:'anchor-little-sister',type:'actor',role:'npc',name:'リトルシスター',x:little.x-18,y:little.y-18,w:36,h:36,solid:false,optionalTalk:true,labText:LITTLE_LINES.join('\n'),dialogue:LITTLE_LINES.join('\n'),anchorAnomaly:true}]:[];
 warmAnchorArt();
 function draw(c,a,t,player){
  if(a.name==='ノイズ')noise(c,a.x,a.y,t,false);
  else{
   const stage=Math.floor(t/1.65)%9,form=stage===2?FORMS[0]:stage===5?FORMS[1]:stage===8?FORMS[2]:null;
   const im=form&&imageFor(form.file);
   if(im?.complete&&im.naturalWidth){
    const k=55/form.h,x=a.x+Math.sin(t*7)*3,y=a.y-Math.sin(t*4)*2;
    c.save();c.globalAlpha=.7+.12*Math.sin(t*5);c.imageSmoothingEnabled=false;
    for(let j=0;j<8;j++){
     const sy=Math.floor(form.h*j/8),ey=Math.floor(form.h*(j+1)/8),shift=Math.sin(t*11+j*2.7)*2.8;
     c.drawImage(im,form.x,form.y+sy,form.w,ey-sy,x-form.w*k/2+shift,y-form.feet*k+sy*k,form.w*k,(ey-sy)*k);
    }c.restore();
   }
   else noise(c,a.x,a.y,t,true);
  }
  c.save();c.font='11px sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#e4ccff';c.shadowColor='#080010';c.shadowBlur=3;
  const nameY=a.y-68, nameTop=nameY-(c.measureText(a.name).actualBoundingBoxAscent||11);
  c.fillText(a.name,a.x,nameY);
  if(a.name==='リトルシスター'&&player&&dist(a,player)<205){
   // The spoken line may have non-Latin glyphs with different ascents and
   // descenders. Measure it, and keep an actual gap above the name tag.
   const line=LITTLE_LINES[Math.floor(t/1.15)%LITTLE_LINES.length];c.font='13px sans-serif';
   const m=c.measureText(line),w=m.width+15,ascent=m.actualBoundingBoxAscent||13,descent=m.actualBoundingBoxDescent||4;
   const bottom=nameTop-8, speechY=bottom-3-descent, height=ascent+descent+6;
   c.fillStyle='rgba(22,16,39,.86)';c.fillRect(a.x-w/2,bottom-height,w,height);
   c.fillStyle='#f7e5ff';c.fillText(line,a.x,speechY);
  }c.restore();
 }
 return {objects,collect(actorsOut,c,t,player){for(const a of actors)actorsOut.push({y:a.y,draw:()=>draw(c,a,t,player)});},snapshot(){return actors.map(a=>({name:a.name,x:a.x,y:a.y,hostile:false}));}};
}
