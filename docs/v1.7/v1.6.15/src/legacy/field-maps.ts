// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.
// Dedicated authored campaign fields. Tile geometry is separate from the movement engine.
const T=64;
const maps={
'ラボ・歩行試験':['lab',11,8,[2,5],[[3,3,'pod'],[8,2,'terminal']],[[1,5,8,1],[7,2,1,4]],'wall:0,0,11,1;wall:0,1,1,6;wall:10,1,1,6;wall:0,7,11,1;pod:2,1,2,1;pod:5,1,1,2;bench:7,1,2,1;terminal:8,3,1,1;shelf:1,3,1,2'],
'シェルター外縁':['copper',16,10,[2,7],[[12,3,'gap'],[8,6,'rain']],[[1,6,8,2],[8,3,5,1],[8,4,2,3]],'wall:0,1,5,1;wall:0,2,1,5;wall:3,3,3,1;gate:5,1,2,1;chasm:13,0,3,10;rock:5,8,2,1;rock:10,5,2,1;grass:7,7,1,1;grass:9,6,1,1'],
'遺跡・外周':['ruin',17,11,[2,9],[[5,7,'terminal'],[14,2,'gate']],[[2,8,5,1],[6,4,1,5],[6,4,8,1],[13,2,1,3]],'wall:3,2,1,5;wall:4,2,5,1;wall:8,6,1,4;wall:10,1,3,1;wall:15,1,1,4;column:11,3,1,1;column:14,5,1,1;rubble:4,9,2,1;rubble:10,8,2,2',[[10,5]]],
'居住区':['home',13,9,[2,6],[[4,6,'mei'],[8,3,'ange'],[10,6,'jessica']],[[2,4,9,3]],'wall:0,0,13,1;wall:0,1,1,7;wall:12,1,1,7;wall:0,8,13,1;sofa:2,2,2,1;table:5,2,2,2;kitchen:9,1,2,1;shelf:1,1,1,3;rug:3,5,3,2;rug:8,5,3,2;plant:11,2,1,1'],
'ロザの家・裏口':['roza',18,12,[4,10],[[4,9,'door'],[5,3,'koro'],[12,4,'terminal'],[14,10,'door']],[[3,2,13,7],[3,9,2,2],[13,9,3,2]],'wall:2,1,15,1;wall:2,2,1,7;wall:16,2,1,7;wall:2,9,2,1;wall:5,9,9,1;wall:15,9,2,1;wall:8,2,1,3;wall:8,6,1,3;bed:4,2,2,1;table:5,5,2,1;shelf:11,2,2,1;crate:12,7,2,1;rug:4,3,3,1;rug:10,4,4,1'],
'荒野・追跡を振り切れ':['dust',19,12,[2,9],[[7,7,'rock'],[16,2,'exit']],[[2,8,6,2],[7,5,1,3],[7,5,6,1],[12,2,5,3]],'rock:4,2,3,3;rock:8,6,2,3;rock:11,1,2,3;chasm:15,5,4,6;rock:2,4,2,2;rock:12,9,2,2;rubble:9,10,2,1',[[5,9],[13,5]]],
'アジト潜入':['hideout',17,12,[2,10],[[4,8,'wallmark'],[8,4,'vent'],[13,2,'roundtable']],[[2,8,3,3],[4,4,1,5],[4,4,9,1],[12,2,1,3]],'wall:0,0,17,1;wall:0,1,1,11;wall:16,1,1,11;wall:1,11,15,1;wall:5,6,1,5;wall:5,1,1,2;wall:6,6,8,1;wall:14,2,1,5;crate:2,2,2,2;crate:7,8,2,2;crate:12,8,2,1;roundtable:11,1,2,1',[[10,7]]],
'シェルター深部':['bunker',15,13,[7,11],[[3,9,'terminal'],[7,6,'gate'],[7,2,'core']],[[3,9,5,2],[6,2,3,9]],'wall:0,0,15,1;wall:0,1,1,12;wall:14,1,1,12;wall:1,12,13,1;wall:1,5,5,1;wall:9,5,5,1;wall:5,1,1,3;wall:9,1,1,3;terminal:2,8,1,1;pod:2,2,2,2;pod:11,2,2,2;crate:11,9,2,2;cable:6,3,3,2',[[7,8]]],
'バベル出口':['exit',10,11,[4,9],[[4,2,'gate']],[[3,1,3,9]],'wall:0,0,3,11;wall:7,0,3,11;wall:3,0,4,1;gate:3,1,3,1;terminal:6,3,1,1;beam:3,6,1,1;beam:6,8,1,1'],
'収容区・ロザを捜せ':['prison',16,12,[2,10],[[5,8,'terminal'],[12,2,'cell']],[[2,8,4,2],[5,3,1,6],[5,3,8,1],[12,2,1,2]],'wall:0,0,16,1;wall:0,1,1,10;wall:15,1,1,10;wall:1,11,14,1;bars:1,2,3,1;wall:4,1,1,5;wall:6,5,8,1;bars:7,1,3,1;bars:11,1,3,1;wall:10,1,1,2;bench:2,5,1,2;terminal:4,8,1,1;crate:8,8,2,1;cell:13,1,1,1',[[9,4]]],
'遺跡・父の足跡':['buried',17,12,[2,10],[[6,7,'leaf'],[13,3,'remains']],[[2,9,5,2],[6,5,1,5],[6,5,8,1],[12,3,2,3]],'wall:3,2,1,5;rubble:4,1,5,2;column:5,4,1,1;column:8,8,1,1;rubble:10,6,5,3;wall:15,1,1,7;rubble:12,1,2,1;rubble:14,3,1,2;leaf:5,7,1,1'],
'帰路':['twilight',19,10,[2,2],[[8,3,'rock'],[16,7,'camp']],[[2,2,7,2],[8,3,1,4],[8,6,9,2]],'chasm:0,5,5,5;rock:5,5,2,3;rock:10,1,4,3;chasm:16,0,3,4;rock:12,8,3,1;camp:16,8,2,1;grass:5,1,1,1',[[12,6]]],
'中庭':['garden',13,11,[6,9],[[3,7,'easel'],[6,4,'flowers'],[10,3,'patze']],[[2,7,9,2],[5,2,3,7],[8,3,3,1]],'wall:0,0,13,1;wall:0,1,1,10;wall:12,1,1,10;wall:1,10,11,1;flowers:2,2,2,3;flowers:8,6,3,2;water:5,5,3,1;tree:2,6,1,1;tree:10,2,1,1;bench:9,1,2,1;easel:2,8,1,1'],
'前線・退路確保':['front',18,12,[2,9],[[8,7,'exit'],[15,2,'escape']],[[2,8,7,2],[8,4,2,5],[9,3,7,2]],'wall:3,2,4,1;wall:3,3,1,3;rubble:5,5,2,2;crater:10,6,3,3;wall:13,2,1,4;escape:15,1,2,1;crate:16,6,1,2;rubble:2,10,3,1',[[6,8],[12,4]]],
'盾の前':['shield',12,10,[5,8],[[5,6,'crack'],[5,2,'shield']],[[4,2,3,7]],'wall:0,0,12,1;wall:0,1,2,9;wall:10,1,2,9;column:3,3,1,1;column:8,3,1,1;rubble:3,7,1,1;rubble:8,7,1,1;shield:4,1,3,1;crack:4,5,1,2;crack:7,6,1,2'],
'増援の発生源へ':['machine',17,13,[3,11],[[7,8,'rubble'],[12,3,'machine']],[[3,10,5,1],[7,4,2,7],[8,3,6,2]],'wall:0,0,17,1;beam:3,2,2,5;rubble:2,7,3,2;rubble:9,8,2,3;machine:10,1,5,2;beam:14,4,2,5;crater:5,3,2,2;cable:8,2,2,2',[[5,9],[11,5]]],
'岩場・出力試験':['test',13,10,[2,7],[[9,4,'splitrock']],[[2,6,7,2],[8,4,2,3]],'rock:1,1,3,3;rock:5,1,2,2;rock:11,1,2,4;rock:4,8,3,2;rock:10,7,2,2;splitrock:9,3,2,1;rubble:7,5,1,1'],
'滑走路・加速':['runway',22,7,[2,3],[[5,3,'startline'],[19,3,'portal']],[[1,2,20,3]],'wall:0,0,22,1;wall:0,6,22,1;chasm:10,1,12,1;chasm:10,5,12,1;beam:4,1,2,1;beam:4,5,2,1;portal:20,2,1,3'],
'一本道・百の影':['voidpath',24,9,[2,4],[[6,4,'flag'],[11,4,'flag'],[16,4,'flag'],[21,4,'castle']],[[1,3,22,3]],'chasm:0,0,24,2;chasm:0,7,24,2;column:5,2,1,1;column:10,6,1,1;column:15,2,1,1;column:19,6,1,1;castle:22,2,2,5;rubble:7,3,1,1;rubble:13,5,1,1',[[5,4],[9,4],[14,4],[19,4]]],
'次元城・係留区':['anchor',15,13,[7,11],[[7,3,'anchor']],[[6,3,3,9],[2,7,11,2]],'chasm:0,0,15,1;chasm:0,1,2,12;chasm:13,1,2,12;wall:2,1,3,1;wall:10,1,3,1;column:4,3,1,1;column:10,3,1,1;anchor:6,1,3,2;cable:3,5,3,2;cable:9,5,3,2;beam:3,9,2,1;beam:10,9,2,1'],
'帰還・荒野':['return',16,11,[2,9],[[6,6,'wallmark'],[12,3,'picture']],[[2,8,5,2],[6,5,1,4],[6,5,7,1],[12,3,1,3]],'rubble:1,2,3,3;wall:5,1,1,4;wall:6,1,5,1;rubble:7,7,3,2;wall:13,1,1,6;wall:11,1,2,1;rubble:10,3,1,2;picture:12,2,1,1;grass:4,8,1,1;rubble:14,8,2,2'],
'赤銅色の地平線':['dawn',20,10,[2,8],[[17,2,'horizon']],[[2,7,6,2],[7,5,6,2],[12,3,6,2],[17,2,1,2]],'rock:2,2,3,2;rubble:7,8,2,1;rock:10,1,2,2;rock:13,7,3,2;grass:5,5,1,1;grass:10,5,1,1;grass:15,4,1,1']
};
const palettes={
lab:['#203342','#344d59','#5c8991','#afedeb','#12232d','tile'],copper:['#70524b','#987362','#b99673','#ffd188','#392d36','sand'],ruin:['#5a524f','#81776a','#a29783','#d2bd91','#36363c','stone'],home:['#665049','#99765a','#c69b6c','#ffe5a5','#362f37','wood'],roza:['#4d423d','#785e50','#a58360','#e3bb8f','#29282f','wood'],dust:['#835747','#ad7956','#c49764','#ffd291','#482e33','sand'],hideout:['#293440','#3a4756','#606a7a','#de8467','#141f2b','metal'],bunker:['#253849','#3c576a','#7193a4','#94f2dc','#152333','metal'],exit:['#4f5b68','#7d8b94','#a9a9a0','#ffe6a7','#26313d','metal'],prison:['#32363d','#454b53','#74767e','#eab181','#1e222c','tile'],buried:['#59524b','#77675b','#a2907d','#dfc8a1','#353134','stone'],twilight:['#4e4051','#79616b','#ad887b','#f5c7a4','#2e293c','sand'],garden:['#365f50','#71906b','#b0ab80','#f6dc91','#243d3b','grass'],front:['#483b40','#635355','#91736c','#ff995f','#24232d','stone'],shield:['#514d59','#77727e','#aaa7b2','#c8e4fa','#292832','tile'],machine:['#343547','#505367','#898aa0','#e998e7','#181c2a','metal'],test:['#67504b','#997359','#c79c71','#ffd29c','#382d35','sand'],runway:['#323f4d','#586674','#a2b4c4','#d2edff','#161b30','runway'],voidpath:['#28243f','#48415b','#786e9e','#ddc9ff','#100f21','void'],anchor:['#232c43','#495271','#8796b4','#b5e8ff','#11182d','void'],return:['#655e5c','#958a81','#b4a99e','#d8d3bf','#37323a','stone'],dawn:['#754d47','#aa7660','#cda47f','#ffe5ab','#432b37','sand']};
const open=new Set(['grass','rug','cable','crack','leaf']);
const center=([x,y])=>({x:(x+.5)*T,y:(y+.5)*T});
export const mapNames=Object.keys(maps);
export function campaignMap(name,goals){
 const d=maps[name];if(!d)throw Error('未登録の専用フィールド: '+name);
 const [theme,w,h,spawn,points,paths,layout,enemies=[]]=d;
 if(points.length!==goals.length)throw Error('目標数不一致: '+name);
 const objects=layout.split(';').map(s=>{const [type,v]=s.split(':');const [x,y,w,h]=v.split(',').map(Number);return {type,x:x*T,y:y*T,w:w*T,h:h*T,solid:!open.has(type)}});
 const targets=points.map((g,i)=>({...center(g),type:g[2],name:goals[i]}));
 const width=w*T,height=h*T;
 return {name,theme,width,height,objects,targets,spawn:center(spawn),route:targets.map(p=>[p.x,p.y]),paths:paths.map(([x,y,w,h])=>({x:x*T,y:y*T,w:w*T,h:h*T})),enemies:enemies.map(center),world:{width,height,obstacles:objects.filter(o=>o.solid)}};
}
const box=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const line=(c,x,y,X,Y,f,w=1)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
const oval=(c,x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()};
const poly=(c,p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
function prop(c,o,p){
 const [ground,floor,stone,light,dark]=p,{x,y,w,h,type:t}=o;
 c.save();c.translate(x,y);c.scale(w/64,h/64);
 const r=(a,b,d,e,f)=>box(c,a,b,d,e,f),l=(a,b,d,e,f,z)=>line(c,a,b,d,e,f,z),e=(a,b,d,h,f)=>oval(c,a,b,d,h,f);
 const block=(f=stone)=>{r(3,9,61,55,dark);r(0,0,64,53,f);r(2,2,60,8,light);r(0,43,64,10,dark);r(4,12,56,29,f)};
 if(['wall','beam','bars'].includes(t)){
 if(t==='bars'){r(0,8,64,45,dark);for(let i=4;i<64;i+=8){r(i,4,3,52,stone);r(i,4,1,52,light)}r(0,5,64,5,stone);r(0,49,64,6,stone)}
 else{block(t==='beam'?floor:stone);for(let i=8;i<60;i+=16)l(i,13,i,43,dark,.8);l(0,28,64,28,dark,.8)}}
 else if(['chasm','water','crater'].includes(t)){r(0,0,64,64,dark);r(2,2,60,60,t==='water'?'#326b80':'#181a2b');if(t==='water'){for(let i=10;i<60;i+=12)l(5,i,55,i+3,'#85c3c8',1.5)}else if(t==='crater'){e(32,32,27,22,floor);e(33,33,19,15,dark)}else{l(2,2,62,2,stone,2);l(2,2,2,62,stone,2)}}
 else if(['rock','rubble','column','splitrock','remains'].includes(t)){e(33,51,28,10,dark);poly(c,[[4,39],[12,17],[26,8],[48,13],[61,35],[53,52],[13,54]],stone);poly(c,[[12,17],[26,8],[48,13],[38,27],[16,32]],light);poly(c,[[16,32],[38,27],[53,52],[13,54]],floor);if(t==='rubble'||t==='remains'){r(2,46,12,7,stone);r(46,38,12,9,light);r(36,51,11,5,light)}if(t==='splitrock'){l(37,10,22,33,dark,3);l(22,33,36,51,dark,3)}if(t==='column'){r(19,6,26,42,stone);r(16,4,32,9,light);r(14,47,36,10,dark)}if(t==='remains'){r(26,39,19,4,'#e3d9bf');e(26,41,3,4,'#e3d9bf');e(44,41,3,4,'#e3d9bf')}}
 else if(['terminal','core','pod','escape','machine','anchor','portal','shield','castle','gate','door','cell','vent','ladder'].includes(t)){
 e(32,55,27,7,dark);
 if(t==='terminal'){r(12,14,40,34,dark);r(15,17,34,20,stone);r(18,20,28,13,'#142c3a');for(let i=0;i<3;i++)r(20,22+i*3,20-i*4,1,light);r(23,47,18,9,floor)}
 else if(t==='pod'||t==='escape'){e(32,32,24,29,stone);e(32,30,18,23,'#27576b');e(27,23,8,17,'#70b6bd');r(13,51,38,7,dark);r(20,4,24,4,light)}
 else if(t==='vent'||t==='ladder'){r(9,9,46,46,dark);for(let i=15;i<53;i+=8)r(13,i,38,3,stone);r(9,8,4,48,light);r(51,8,4,48,light)}
 else if(['door','cell','gate'].includes(t)){r(6,6,52,51,stone);r(11,11,42,45,dark);r(14,13,17,40,floor);r(33,13,17,40,floor);l(32,13,32,53,light);r(44,31,3,5,light);if(t==='cell')for(let i=17;i<49;i+=8)r(i,13,2,40,stone)}
 else if(t==='shield'){poly(c,[[8,10],[32,3],[56,10],[53,42],[32,60],[11,42]],stone);poly(c,[[13,14],[32,8],[51,14],[48,39],[32,54],[16,39]],floor);l(32,10,32,52,light,3);l(19,26,45,26,light,3)}
 else if(t==='castle'){r(5,13,54,45,dark);r(11,10,42,44,stone);for(const a of [5,23,41])r(a,3,15,16,stone);r(24,30,16,26,dark)}
 else{r(4,9,56,47,dark);poly(c,[[8,10],[32,1],[56,10],[56,45],[32,61],[8,45]],stone);e(32,30,20,21,dark);e(32,30,14,15,light);e(32,30,8,9,t==='machine'?'#f79c85':'#f0f0ff');if(t==='anchor')for(let a=0;a<4;a++){c.save();c.translate(32,30);c.rotate(a*Math.PI/2);r(-3,-30,6,14,light);c.restore()}}
 }
 else if(['table','roundtable','bench','shelf','kitchen','crate','bed','sofa','dogbed','rug','easel','picture','camp'].includes(t)){
 if(t==='rug'){r(2,2,60,60,floor);r(7,7,50,50,ground);c.strokeStyle=light;c.lineWidth=1;c.strokeRect(10,10,44,44)}
 else if(t==='picture'){r(10,4,44,53,'#8a623f');r(15,9,34,43,'#373849');e(32,26,10,14,'#429bd8');e(33,28,7,9,'#f4cb9f');r(22,36,20,12,'#d7e4e7')}
 else if(t==='camp'){poly(c,[[2,53],[32,6],[62,53]],stone);poly(c,[[23,53],[32,22],[42,53]],dark);e(53,46,5,5,'#fcb66b')}
 else if(t==='easel'){l(12,57,28,8,stone,4);l(52,57,36,8,stone,4);r(15,10,34,37,'#ede1c6');r(20,16,24,8,'#9dbcd3');r(20,29,24,12,'#74865b')}
 else if(t==='roundtable'){e(32,34,30,24,dark);e(32,29,28,21,stone);e(32,29,20,14,floor);e(32,29,8,6,dark)}
 else if(t==='bed'||t==='sofa'||t==='dogbed'){r(4,9,56,46,dark);r(7,5,50,44,stone);r(10,11,44,10,light);r(10,24,44,22,floor)}
 else{block(floor);for(let i=13;i<51;i+=12)l(8,i,56,i,dark,.7);if(t==='kitchen'||t==='shelf'){r(8,12,48,8,dark);r(12,13,10,5,light);r(34,13,15,5,light)}}
 }
 else if(['flowers','tree','plant','grass','leaf'].includes(t)){if(t==='tree'||t==='plant'){r(27,28,10,30,dark);e(32,24,27,20,'#244e3f');e(24,18,17,14,'#48865e');e(40,24,16,14,'#61986d')}else for(let i=0;i<9;i++){const a=8+(i*17)%48,b=8+(i*23)%48;l(a,b+8,a,b,'#55875d',2);e(a,b,3,3,t==='flowers'?['#f2c87c','#ed9a9c','#c6dce5'][i%3]:'#80a16f')}}
 else if(t==='crack'||t==='cable'){for(let i=0;i<3;i++)l(3,12+i*12,59,30+i*8,dark,2)}
 else if(t==='gap'||t==='exit'||t==='startline'||t==='flag'||t==='horizon'||t==='wallmark'){r(9,26,46,5,light);l(32,5,32,55,light,2);poly(c,[[32,8],[55,18],[32,28]],stone)}
 c.restore();
}
// Pixel-art environmental pass. Geometry and collision stay exactly as authored.
const tint=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const rnd=(x,y,k=0)=>((Math.imul(x+31,73856093)^Math.imul(y+71,19349663)^Math.imul(k+5,83492791))>>>0)%997;
function texture(c,m,p){
 const [ground,floor,stone,light,dark,style]=p;
 const dark1=tint(ground,dark,.35),mid=tint(ground,floor,.45),hi=tint(ground,light,.24);
 box(c,0,0,m.width,m.height,ground);
 for(let y=0;y<m.height;y+=16)for(let x=0;x<m.width;x+=16){
  const n=rnd(x,y,m.width);box(c,x,y,16,16,n%5===0?mid:ground);
  if(['tile','metal','stone','wood','runway'].includes(style)){
   const size=style==='wood'?32:64, yy=style==='wood'?16:32;
   if(y%yy===0){box(c,x,y,16,2,dark1);box(c,x,y+2,16,2,mid)}
   if((x+(y%64?size/2:0))%size===0)box(c,x,y,2,16,dark1);
   if(style==='metal'&&x%32===0&&y%32===0){box(c,x+4,y+4,4,4,dark);box(c,x+4,y+4,2,2,stone)}
   if(style==='wood'){box(c,x+2,y+6,8,2,mid);if(n%11===0)box(c,x+7,y+9,5,2,dark1)}
   if(style==='stone'&&n%9===0){box(c,x+2,y+5,6,2,hi);box(c,x+7,y+7,5,2,dark1)}
  }else if(style==='void'){
   if(n%7===0){box(c,x+2,y+4,2,2,stone);if(n%29===0){box(c,x,y+5,6,2,hi);box(c,x+2,y+2,2,6,light)}}
  }else {
   box(c,x+(n%5)*2,y+(n%6)*2,2+(n%3)*2,2,n%3?mid:hi);
   if(style==='grass'&&n%3===0){box(c,x+7,y+7,2,5,dark1);box(c,x+5,y+5,2,4,hi);box(c,x+9,y+6,2,3,hi)}
   if(style==='sand'&&n%6===0){box(c,x+2,y+9,8,2,dark1);box(c,x+4,y+7,5,2,hi)}
  }
 }
}
function scenery(c,o,p){
 const [ground,floor,stone,light,dark,style]=p,{x,y,w,h,type}=o;
 const shadow=tint(ground,dark,.58),shade=tint(stone,dark,.42),glow=tint(stone,light,.6),low=tint(stone,dark,.64);
 const flat=['grass','rug','cable','crack','leaf','flowers','water','chasm','crater'].includes(type);
 if(!flat){box(c,x+4,y+7,w,h,shadow);box(c,x+w,y+10,4,Math.max(2,h-6),shadow)}
 prop(c,o,p);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 if(['wall','beam','bars'].includes(type)){
  if(type==='bars'){for(let xx=x+4;xx<x+w;xx+=12){box(c,xx,y+4,2,h-8,glow);box(c,xx+3,y+6,2,h-10,low)}}
  else {const cap=Math.min(14,h*.25);box(c,x,y,w,3,glow);box(c,x,y+cap,w,3,shade);box(c,x,y+h-6,w,6,low);
   for(let yy=y+cap+4;yy<y+h-7;yy+=14){box(c,x,yy,w,2,low);for(let xx=x+((Math.floor((yy-y)/14)%2)*14);xx<x+w;xx+=28){box(c,xx,yy,2,12,shade);box(c,xx+2,yy+2,7,2,stone)}}
   for(let xx=x+4;xx<x+w;xx+=16)box(c,xx,y+5,8,2,stone);
  }
 } else if(['rock','rubble','column','splitrock','remains'].includes(type)){
  for(let yy=y+12;yy<y+h-8;yy+=8)for(let xx=x+8;xx<x+w-8;xx+=8){const n=rnd(xx,yy,w);const dx=(xx-x-w/2)/(w*.42),dy=(yy-y-h*.48)/(h*.35);if(dx*dx+dy*dy<1&&n%3===0)box(c,xx,yy,2+n%3*2,2,n%2?shade:glow)}
  if(type==='splitrock'){line(c,x+w*.55,y+h*.14,x+w*.35,y+h*.48,dark,3);line(c,x+w*.35,y+h*.48,x+w*.57,y+h*.8,dark,3)}
 }else if(['terminal','pod','escape','core','machine','anchor','portal','gate','cell','shield','castle','door','vent','ladder'].includes(type)){
  const metallic=['terminal','pod','escape','core','machine','anchor','portal','gate','cell','vent','ladder'].includes(type);
  if(metallic){for(const [xx,yy] of [[x+6,y+7],[x+w-10,y+7],[x+6,y+h-10],[x+w-10,y+h-10]]){box(c,xx,yy,3,3,dark);box(c,xx,yy,2,1,light)}}
  if(['core','machine','anchor','portal'].includes(type)){const cx=x+w/2,cy=y+h*.47;for(let j=0;j<8;j++){const a=j*Math.PI/4,xx=Math.round(cx+Math.cos(a)*w*.31),yy=Math.round(cy+Math.sin(a)*h*.31);box(c,xx,yy,3,3,glow);box(c,xx+1,yy+1,2,2,light)}}
  if(type==='terminal'){for(let j=0;j<4;j++)box(c,x+w*.35,y+h*.37+j*3,w*.18+(j%2)*4,1,light)}
 }else if(['table','bench','shelf','kitchen','crate','bed','sofa','dogbed','roundtable','easel','camp'].includes(type)){
  for(let yy=y+h*.18;yy<y+h*.7;yy+=8){box(c,x+w*.17,yy,w*.62,2,tint(floor,stone,.35));if(rnd(x,yy,w)%2===0)box(c,x+w*.28,yy+3,w*.21,1,shade)}
  if(type==='table'||type==='roundtable'){for(const f of [.28,.7]){oval(c,x+w*f,y+h*.38,Math.min(8,w*.1),Math.min(6,h*.1),'#e2d9c5');oval(c,x+w*f,y+h*.38,Math.min(4,w*.05),Math.min(3,h*.05),'#9f9282')}}
  if(type==='shelf'||type==='kitchen')for(let j=0;j<6;j++)box(c,x+w*.17+j*w*.1,y+h*.28,w*.07,h*.14,['#c59a76','#729aa2','#d3c3a8'][j%3]);
 }else if(['tree','plant','flowers','grass'].includes(type)){
  for(let j=0;j<18;j++){const xx=x+6+rnd(j,1,w)%Math.max(1,w-12),yy=y+6+rnd(j,2,h)%Math.max(1,h-12);if(type==='tree'||type==='plant'){if(Math.hypot((xx-x-w/2)/(w*.4),(yy-y-h*.36)/(h*.32))<1)box(c,xx,yy,4,3,j%2?'#82a56f':'#315f4c')}else{box(c,xx,yy,2,4,'#55855c');if(type==='flowers')box(c,xx-1,yy-1,4,3,['#f5d291','#e8a2aa','#d8e6de'][j%3])}}
 }else if(type==='water'){for(let yy=y+10;yy<y+h-5;yy+=12)for(let xx=x+8;xx<x+w-7;xx+=24)box(c,xx+(rnd(xx,yy)%6),yy,8,2,'#99c9cf')}
 c.restore();
}
function baseGround(c,m){
 const p=palettes[m.theme],[ground,floor,stone,light,dark,style]=p;
 texture(c,m,p);
 for(const a of m.paths){
  const {x,y,w,h}=a;box(c,x,y,w,h,tint(ground,floor,.76));box(c,x,y,w,2,tint(floor,light,.3));box(c,x,y+h-3,w,3,tint(floor,dark,.5));
  for(let yy=y+4;yy<y+h-3;yy+=12)for(let xx=x+4;xx<x+w-3;xx+=12){const n=rnd(xx,yy,w);if(n%4===0)box(c,xx,yy,4,2,tint(floor,stone,.45));else if(n%7===0)box(c,xx,yy,2,2,tint(floor,dark,.2))}
 }
 if(style==='runway'||m.theme==='voidpath'){for(let x=64;x<m.width-64;x+=64){box(c,x,m.height/2-2,32,4,light);box(c,x,m.height/2+2,32,2,dark)}}
 for(const o of m.objects)scenery(c,o,p);
 for(const t of m.targets){if(['rain','mei','ange','jessica','patze'].includes(t.type))continue;scenery(c,{x:t.x-19,y:t.y-21,w:38,h:38,type:t.type},p)}
 c.save();c.font='bold 15px sans-serif';c.fillStyle=light;c.fillText(m.name,12,24);c.restore();
}

export function drawCampaignGround(c,m){
 baseGround(c,m);
 c.save();let seed=93217;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const n=Math.min(15000,Math.floor(m.width*m.height/80));
 for(let j=0;j<n;j++){const x=rand()*m.width,y=rand()*m.height,r=.35+rand()*1.1;c.fillStyle=j%2?'#e8d8b41a':'#08182c24';c.beginPath();c.ellipse(x,y,r*1.7,r*.55,0,0,Math.PI*2);c.fill();}
 for(const o of m.objects||[]){if(!Number.isFinite(o.w)||!Number.isFinite(o.h))continue;const g=c.createLinearGradient(o.x,o.y,o.x+Math.max(1,o.w),o.y+Math.max(1,o.h));g.addColorStop(0,'#ffe4b320');g.addColorStop(.4,'#ffffff00');g.addColorStop(1,'#06152628');c.fillStyle=g;c.fillRect(o.x,o.y,o.w,o.h);}
 const g=c.createLinearGradient(0,0,m.width,m.height);g.addColorStop(0,'#ffe8c111');g.addColorStop(.5,'#ffffff00');g.addColorStop(1,'#0d183c28');c.fillStyle=g;c.fillRect(0,0,m.width,m.height);c.restore();
}
