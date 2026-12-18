// Release-local battle edition of the 45 original five-layer walk profiles (v1.6.31).
// Applied only on the battle board. Primary refinements refer to the existing v1.5 event sheets, not newly generated portraits.
// Source: visually checked character reference gallery and the existing approved scene art.
// Geometry: MAGE-compatible 40x56, 4x2, S SE E NE N NW W SW, 3 gait poses, five layers.
const palettes={"メイジ":["#d8dbe9","#75849b","#252e45","#df4548","human"],"レイン":["#429bd8","#173e78","#dae9ed","#74ddf5","long"],"ロザ":["#262333","#635467","#303038","#c8a774","sword"],"那由多":["#c53229","#f77b4b","#8c252b","#ffd18c","fox"],"パッツェ":["#76bce9","#3178af","#e3f5e9","#73dcca","long"],"ジェシカ":["#8299ad","#354c60","#43596c","#ff754c","robot"],"アンジェ":["#a5d8d8","#46757e","#d2e4dd","#a6f5ce","long"],"ヘルオル":["#f37338","#672b25","#453039","#ffae66","gun"],"アルゲノン":["#b7adaf","#5c536f","#40364f","#d3abf4","orb"],"タチバナ":["#ded1bf","#7b756f","#585f67","#e6c698","human"],"ニナ":["#b4bbdf","#666487","#454260","#f1b7d4","long"],"ジオ":["#71665b","#393542","#716352","#dfd0aa","human"],"ナナシ":["#463d58","#24283b","#4f5360","#a7baff","human"],"ピエロ":["#e1d4bd","#ab4655","#663b66","#f5b15a","human"],"空絶のカクリ":["#5b7289","#283b51","#4b657c","#d9e7eb","robot"],"ＣＡＧＥ":["#8f9eac","#2e4152","#4b566b","#fbb45d","robot"],"コロ":["#b18c61","#634938","#d6b887","#fff1d4","dog"],"メイ":["#9eacb7","#485566","#b9c5c6","#78e2e4","dog"],"ヒルダ":["#887364","#423747","#5f5c70","#e7bc8c","long"],"監視兵":["#586677","#263240","#46596c","#e0a665","robot"],"ネームレス":["#565f70","#2e3646","#555968","#ed8156","robot"],"六幹部":["#67516d","#372e4a","#55435d","#d2b7ff","human"],"巨大魔法機械":["#8e737f","#42354a","#675766","#f9ab72","robot"],"改造機体":["#576b7f","#283847","#465366","#e85e58","robot"],"クリーチャー":["#806e50","#3a3430","#7a6850","#d5c071","beast"],"侵入体":["#747d9c","#282a48","#605681","#9df7ed","robot"],"追手":["#5b6473","#272b3a","#42434a","#f2c27b","sword"],"サイボーグ":["#8e9c9c","#35424a","#59676e","#ffb37b","robot"],"追撃隊":["#76604f","#33323a","#605347","#ffa775","gun"],"先遣隊":["#546877","#242d3e","#486075","#d4ebff","gun"],"拷問者":["#4b3a33","#221b24","#5b4345","#b88c71","human"],"敵":["#706478","#33263d","#634f65","#ddbdff","sword"],"諮問官":["#6c8491","#343c4c","#485972","#b5e1e2","human"],"議長席":["#c9c2b5","#504a46","#49515e","#e2d4a8","human"],"社会的責任担当":["#705c46","#423944","#505d65","#d9ae87","human"],"ウェイン":["#ab9a76","#645142","#41576b","#d8c293","human"],"四谷":["#4a4d55","#222b3d","#687f8d","#dae6f3","human"],"タトール":["#887963","#383c36","#555d4d","#d3c5a4","human"],"バルバラッド":["#a2927a","#534b43","#647078","#bfd5dc","human"],"ローブの人影":["#a8a8bd","#424254","#57536a","#c6bddd","hood"],"武人":["#505062","#252735","#5e607b","#d5c6a5","sword"],"幹部1":["#876054","#3c2733","#6a4151","#e8ad75","gun"],"幹部2":["#75939a","#303c54","#3e616a","#b0eaf0","robot"],"幹部3":["#b3a4be","#5f536f","#655076","#e3c3fc","orb"],"幹部4":["#d1ad7f","#68573c","#7a6950","#f1c27b","hood"],"幹部5":["#b27e6f","#4d333e","#79484f","#ffc8b7","long"]};
// Versus-only additions derived from identifiable character design notes. No private reference image is embedded.
const extraProfiles={
 'クロイツ':{hair:'#b1a99c',coat:'#dde1e5',trim:'#323744',accent:'#a5b6c6',cut:'swept',dress:'lab',gear:'gyro'},
 'シス':{hair:'#c8a455',coat:'#a1333e',trim:'#343040',accent:'#79c4e3',cut:'pony',dress:'uniform',gear:'leftProsthesis'},
 'ジェド':{hair:'#ad3f36',coat:'#557548',trim:'#3a423a',accent:'#b8bd86',cut:'spike',dress:'hoodie',scale:.82},
 'ヨシト':{hair:'#1e2029',coat:'#514246',trim:'#323139',accent:'#bd4a44',cut:'spike',dress:'uniform',gear:'greatblade',build:4,skin:'#be8c70'},
 'エマ':{hair:'#9a7761',coat:'#d9c4a3',trim:'#7d6a59',accent:'#ac8fa7',cut:'curl',dress:'dress',gear:'mark',scale:.94},
 'リタ':{hair:'#426a9e',coat:'#657685',trim:'#303d54',accent:'#a1b5cc',cut:'curl',dress:'coat'},
 'モスキ':{hair:'#8d8c8a',coat:'#747575',trim:'#25272d',accent:'#cbc6bd',cut:'spike',dress:'cloak',gear:'fur'},
 'モブル':{hair:'#c9ab57',coat:'#8c8774',trim:'#3b3d3b',accent:'#e2c88c',cut:'dogear',dress:'coat',gear:'rapier',scale:.76},
 'ガンマ':{hair:'#604332',coat:'#34343c',trim:'#25252e',accent:'#a48877',cut:'pony',dress:'uniform',gear:'holster',scale:.95}
};
const profiles={
 ...extraProfiles,
 'レイン':{hair:'#25499e',coat:'#d4e1ef',trim:'#212941',accent:'#75bdff',cut:'long',dress:'lab',gear:'holster'},
 'ロザ':{hair:'#292731',coat:'#312c35',trim:'#514650',accent:'#b5a181',cut:'spike',dress:'cloak',gear:'backblade',build:2},
 '那由多':{hair:'#aa3e35',coat:'#9a292d',trim:'#29232f',accent:'#efbd83',cut:'fox',dress:'kimono',scale:.73},
 'ジェシカ':{hair:'#aaa69e',coat:'#a5a29c',trim:'#37373e',accent:'#ff5338',cut:'heavyrobot',eye:1},
 'アンジェ':{hair:'#8ca34b',coat:'#d3d6c1',trim:'#303b32',accent:'#cae291',cut:'long',dress:'android'},
 'パッツェ':{hair:'#9193bf',coat:'#e1d8d7',trim:'#39344b',accent:'#6d97fa',cut:'long',dress:'android',scale:.85},
 'ヘルオル':{hair:'#bd492e',coat:'#ded9d5',trim:'#252127',accent:'#e7be6b',cut:'spike',dress:'suit',gear:'glasses',build:3,skin:'#a97156'},
 'アルゲノン':{hair:'#c4c1ce',coat:'#c2bfce',trim:'#29243b',accent:'#a36ff6',cut:'swept',dress:'orbcoat',gear:'orb'},
 'メイ':{hair:'#bfc3c3',coat:'#a7a9aa',trim:'#343b48',accent:'#69b9ff',cut:'petrobot',scale:.69},
 'コロ':{cut:'dog',scale:.65},
 'ナナシ':{cut:'spike',dress:'cloak'},
 'ピエロ':{cut:'jester',dress:'coat'},
 '空絶のカクリ':{cut:'robot',gear:'shield',build:3},
 'ＣＡＧＥ':{cut:'heavyrobot',eye:1},
 '改造機体':{cut:'heavyrobot',eye:1},
 '巨大魔法機械':{cut:'heavyrobot',eye:1},
 'ニナ':{cut:'long',dress:'coat',scale:.91},
 'タチバナ':{cut:'swept',dress:'coat'},
 'ジオ':{cut:'swept',dress:'explorer',gear:'bag'},
 'ヒルダ':{cut:'long',dress:'explorer'},
 'ウェイン':{cut:'spike',dress:'coat'},
 '四谷':{cut:'part',dress:'lab',gear:'glasses'},
 '諮問官':{cut:'part',dress:'suit',gear:'glasses'},
 '議長席':{cut:'swept',dress:'suit'},
 '社会的責任担当':{cut:'part',dress:'suit',gear:'glasses'},
 'タトール':{cut:'crop',dress:'uniform'},
 'バルバラッド':{cut:'crop',dress:'lab'},
 '拷問者':{cut:'crop',dress:'uniform',build:2},
 '武人':{cut:'crop',dress:'armor',gear:'sword',build:2},
 '幹部1':{cut:'swept',dress:'uniform',gear:'rifle'},
 '幹部2':{cut:'robot',build:2},
 '幹部3':{cut:'swept',dress:'orbcoat',gear:'orb'},
 '幹部4':{cut:'hood',dress:'cloak'},
 '幹部5':{cut:'long',dress:'coat'}
};
export const WALK_SPEC=Object.freeze({width:40,height:56,columns:4,rows:2,directionFrames:[0,1,2,3,4,5,6,7],displayWidth:32,displayHeight:45,baseline:23,poses:[1,0,2],layers:['skin','eyes','clothes','hair','accessories']});
const {width:W,height:H}=WALK_SPEC;
const ink='#151822',mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const shades=c=>[mix(c,ink,.65),mix(c,ink,.32),c,mix(c,'#e9e3dd',.28),mix(c,'#fff6e5',.57)];
function raster(){
 const a=Array.from({length:H},()=>Array(W).fill(null));let layer='clothes';
 function use(k){layer=k}
 function D(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&x<W&&y>=0&&y<H)a[y][x]=[c,layer]}
 function R(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)D(x+i,y+j,c)}
 function P(points,c){let minX=Math.max(0,Math.floor(Math.min(...points.map(p=>p[0])))),maxX=Math.min(W-1,Math.ceil(Math.max(...points.map(p=>p[0])))),minY=Math.max(0,Math.floor(Math.min(...points.map(p=>p[1])))),maxY=Math.min(H-1,Math.ceil(Math.max(...points.map(p=>p[1]))));for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const A=points[i],B=points[j];if((A[1]>y+.5)!==(B[1]>y+.5)&&x+.5<(B[0]-A[0])*(y+.5-A[1])/(B[1]-A[1])+A[0])inside=!inside}if(inside)D(x,y,c)}}
 function L(x,y,X,Y,c,w=1){const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)R(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),w,w,c)}
 function E(x,y,rx,ry,c){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)if(i*i/(rx*rx)+j*j/(ry*ry)<=1)D(x+i,y+j,c)}
 function result(flip,scale=1){const out=Array.from({length:H},()=>Array(W).fill(null));for(let y=0;y<H;y++)for(let x=0;x<W;x++){let u=20+(x-20)/scale,v=52+(y-52)/scale;if(flip)u=W-1-u;u=Math.round(u);v=Math.round(v);if(u>=0&&u<W&&v>=0&&v<H)out[y][x]=a[v][u]}return out}
 return {use,D,R,P,L,E,result};
}
export function walkPixels(name,d=0,step=0){
 // Seated riding pose, derived from the same child design, without changing the normal sheet.
 if(name==='那由多（頭乗り）'){
  const child=walkPixels('那由多',d,0),out=Array.from({length:H},()=>Array(W).fill(null));
  for(let y=0;y<53;y++){
   const sy=y<47?y-5:42+(y-47)*2;
   if(sy>=0&&sy<H)out[y]=child[sy].slice();
  }
  const robe='#a83b36',edge='#29252f';
  for(const x of [14,24])for(let y=48;y<=52;y++)for(let dx=0;dx<3;dx++)
    out[y][x+dx]=[y===52||dx===0?edge:robe,'clothes'];
  return out;
 }
 if(name==='社会的責任担当')name='タチバナ';
 const [ph,ps,pc,pa,kind]=palettes[name]||['#726d78','#353540','#626575','#d4b392','human'],s=profiles[name]||{},cut=s.cut||({robot:'robot',dog:'dog',beast:'beast',long:'long',hood:'hood',orb:'swept'}[kind]||'part'),dress=s.dress||({long:'coat',gun:'uniform',sword:'armor',orb:'orbcoat'}[kind]||'uniform'),gear=s.gear||({gun:'rifle',sword:'sword',orb:'orb'}[kind]||'none'),hair=shades(s.hair||ph),cloth=shades(s.coat||pc),trim=shades(s.trim||ps),accent=shades(s.accent||pa),skin=shades(s.skin||'#e5ac89'),metal=shades('#87919e');
 const {use,D,R,P,L,E,result}=raster(),flip=d>=5,dir=flip?8-d:d,back=dir>=3,side=dir===2,diag=dir===1||dir===3,q=step===1?1:step===2?-1:0,bob=step?1:0,cx=20,hy=5-bob;
 // Companion pets have a completely different silhouette and stance.
 if(['dog','petrobot','beast'].includes(cut)){
 const mech=cut==='petrobot',f=side||diag?29:20,headY=back?26:27,bodyX=side||diag?12:20;
 use('clothes');E(bodyX,37,11,8,ink);E(bodyX,36,10,7,cloth[1]);E(bodyX-1,34,8,5,cloth[3]);P([[bodyX-10,32],[bodyX-12,40],[bodyX-9,47],[bodyX-5,47],[bodyX-4,40],[bodyX+5,40],[bodyX+6,47],[bodyX+11,47],[bodyX+12,38]],ink);for(const i of [-1,1]){R(bodyX+i*7-2,40+i*q,5,7,cloth[1]);R(bodyX+i*7-2,45+i*q,5,2,cloth[3])}
 L(bodyX-8,33,bodyX-14,25,trim[0],4);L(bodyX-8,32,bodyX-13,25,cloth[2],2);
 E(f,headY,9,10,ink);E(f,headY,8,9,hair[2]);P([[f-8,headY-5],[f-10,headY-14],[f-3,headY-8],[f+4,headY-8],[f+9,headY-14],[f+8,headY-4]],trim[0]);P([[f-8,headY-6],[f-8,headY-11],[f-4,headY-7],[f+5,headY-7],[f+8,headY-11],[f+7,headY-6]],hair[3]);
 if(!back){use('eyes');if(mech){R(f-6,headY-3,12,8,ink);E(f-3,headY,2,3,accent[2]);E(f+3,headY,2,3,accent[2]);D(f-3,headY-1,accent[4]);D(f+3,headY-1,accent[4])}else{R(f-4,headY-1,2,2,ink);R(f+3,headY-1,2,2,ink);E(f,headY+5,4,3,hair[3]);R(f-1,headY+4,3,2,ink)}}use('accessories');if(mech){R(bodyX-6,32,5,2,accent[2]);R(bodyX+2,36,4,2,metal[3]);L(bodyX-6,30,bodyX+6,30,trim[0])}
 return result(flip,s.scale||.8);
 }
 if(cut==='heavyrobot'||cut==='robot'){
 const heavy=cut==='heavyrobot',w=heavy?11:8,headX=20+(side?3:diag?2:0),y=hy+2;
 use('clothes');
 for(const i of [-1,1]){const x=cx+i*(heavy?7:5)+(side?i*q*2:0),yy=48+i*q;P([[x-5,34],[x+5,34],[x+5,45],[x+6,yy+4],[x-6,yy+4],[x-5,43]],ink);R(x-4,36,8,8,cloth[1]);R(x-3,37,5,5,cloth[3]);R(x-4,44,8,5,trim[0]);R(x-5,yy,10,3,cloth[2]);R(x-4,yy,7,1,cloth[4]);R(x-5,yy+3,10,1,ink)}
 P([[cx-w,21],[cx-5,18],[cx+5,18],[cx+w,21],[cx+w+1,34],[cx+7,42],[cx-7,42],[cx-w-1,34]],ink);P([[cx-w+1,22],[cx-5,19],[cx+5,19],[cx+w-1,22],[cx+w,33],[cx+6,40],[cx-6,40],[cx-w,33]],cloth[2]);P([[cx-w+2,22],[cx-5,20],[cx+4,20],[cx+7,25],[cx-7,29]],cloth[3]);R(cx-6,29,12,7,trim[0]);R(cx-5,30,10,2,cloth[3]);R(cx-5,34,10,1,metal[2]);R(cx-5,37,10,3,cloth[1]);R(cx-3,37,6,1,cloth[4]);
 for(const i of [-1,1]){const x=cx+i*(heavy?14:11),dy=i*q;P([[x-5,21],[x+5,21],[x+6,31],[x+4,39+dy],[x+3,43+dy],[x-4,43+dy],[x-6,32]],ink);R(x-4,22,8,9,cloth[2]);R(x-3,23,6,2,cloth[4]);R(x-3,28,6,2,cloth[1]);R(x-4,32,8,5,trim[0]);R(x-4,37+dy,8,5,cloth[1]);R(x-3,38+dy,6,2,cloth[3]);D(x-2,41+dy,metal[3])}
 use('hair');P([[headX-8,y+4],[headX-5,y],[headX+5,y],[headX+8,y+4],[headX+8,y+15],[headX+5,y+18],[headX-5,y+18],[headX-8,y+15]],ink);P([[headX-7,y+4],[headX-4,y+1],[headX+4,y+1],[headX+7,y+4],[headX+7,y+14],[headX+4,y+17],[headX-4,y+17],[headX-7,y+14]],hair[2]);R(headX-4,y+2,8,2,hair[4]);R(headX-6,y+5,2,8,hair[1]);R(headX+5,y+5,2,8,hair[1]);
 use('eyes');if(back){R(headX-4,y+7,8,6,trim[0]);R(headX-3,y+8,6,1,metal[2]);D(headX,y+10,accent[2])}else{R(headX-5,y+6,10,8,ink);if(s.eye||heavy){E(headX,y+10,4,4,trim[1]);E(headX,y+10,3,3,accent[2]);E(headX-1,y+9,1,1,accent[4])}else{R(headX-4,y+9,3,2,accent[2]);R(headX+1,y+9,3,2,accent[2])}}
 use('accessories');R(cx-5,25,10,2,trim[1]);R(cx-4,25,2,1,cloth[4]);R(cx+2,25,2,1,cloth[4]);for(const [x,y] of [[cx-w+3,24],[cx+w-3,24],[cx-5,38],[cx+5,38]])D(x,y,metal[4]);if(gear==='shield'){P([[26,23],[36,22],[39,29],[38,39],[33,46],[25,40]],ink);P([[27,24],[35,24],[38,30],[36,39],[33,43],[26,39]],metal[2]);L(32,25,32,41,metal[4],2);R(28,30,8,2,accent[2])}
 return result(flip);
 }
 // Human / humanoid: direction-dependent silhouette, small head and articulated limbs.
 const build=s.build||0,shoulder=7+build,hip=side?3:5,hx=cx+(side?4:diag?2:0),faceY=hy+10,long=['long','hood','pony','curl'].includes(cut),longCoat=['lab','cloak','orbcoat','coat','dress'].includes(dress);
 use('hair');
 if(name==='那由多'){
 for(const f of [1,-1]){
  const fX=u=>cx+f*u;
  for(const [p,y,col] of [[18,18,hair[1]],[18,26,hair[2]],[16,35,hair[2]]]){
   P([[fX(5),41],[fX(p),y+9],[fX(p+1),y],[fX(p-6),y+4],[fX(p-9),y+9],[fX(4),37]],hair[0]);
   P([[fX(6),40],[fX(p-1),y+9],[fX(p),y+1],[fX(p-6),y+5],[fX(p-9),y+11]],col);
   P([[fX(p),y+1],[fX(p-1),y+7],[fX(p-5),y+9],[fX(p-6),y+5]],accent[3]);
  }
 }
 }else if(cut==='fox'){
 P([[16,44],[6,46],[1,37],[2,26],[6,30],[5,18],[9,20],[14,30],[19,38]],hair[0]);P([[15,42],[7,44],[3,36],[4,28],[8,33],[7,22],[12,29],[16,39]],hair[2]);P([[4,28],[8,33],[7,22],[12,29],[10,34],[6,36]],accent[3]);
 }
 if(long){P([[hx-10,hy+6],[hx+7,hy+3],[hx+12,hy+13],[hx+11,hy+30],[hx+13+q,hy+38],[hx+5,hy+35],[hx+2,hy+41],[hx-5,hy+36],[hx-10+q,hy+39],[hx-13,hy+30],[hx-10,hy+19]],hair[0]);P([[hx-9,hy+8],[hx+7,hy+5],[hx+10,hy+16],[hx+9,hy+29],[hx+10+q,hy+35],[hx+4,hy+32],[hx+1,hy+38],[hx-5,hy+34],[hx-9+q,hy+36],[hx-11,hy+29]],hair[1]);for(let i=0;i<5;i++)L(hx-8+i*4,hy+14,hx-9+i*4+q,hy+30+(i%2)*5,hair[i%2?2:3],1)}
 if(gear==='backblade'||gear==='greatblade'){const lead=gear==='greatblade'?7:10;
  use('accessories');L(cx-10,45,cx+13,lead,ink,gear==='greatblade'?5:4);
  L(cx-9,45,cx+13,lead+1,gear==='greatblade'?metal[3]:trim[1],gear==='greatblade'?3:2);
  L(cx+10,lead+7,cx+16,lead+9,accent[2],2);D(cx+14,lead+1,metal[3]);
 }
 use('clothes');
 if(longCoat){const spread=dress==='cloak'||dress==='orbcoat'?5:2;P([[cx-shoulder,25],[cx+shoulder,25],[cx+8,37],[cx+10+spread+q,48],[cx+3,50],[cx,43],[cx-3,50],[cx-10-spread+q,48],[cx-8,37]],ink);P([[cx-shoulder+1,26],[cx+shoulder-1,26],[cx+7,37],[cx+9+spread+q,47],[cx+4,48],[cx,41],[cx-4,48],[cx-9-spread+q,47],[cx-7,37]],cloth[1]);P([[cx-5,29],[cx-2,37],[cx-6,47],[cx-11+q,46],[cx-7,37]],cloth[2]);P([[cx+5,31],[cx+7,38],[cx+10+q,46],[cx+5,46]],cloth[2]);L(cx-7,35,cx-10+q,46,cloth[3]);L(cx+6,36,cx+9+q,46,cloth[3])}
 for(const i of [-1,1]){const x=cx+i*hip+(side?i*q*2:0),y=49+i*q;P([[x-4,35],[x+4,35],[x+4,42],[x+3,y-2],[x+5,y],[x+5,y+3],[x-5,y+3],[x-5,y],[x-3,42]],ink);P([[x-3,36],[x+3,36],[x+2,42],[x+2,y-1],[x-3,y-1]],trim[1]);R(x-2,39,2,6,trim[2]);R(x-3,y-4,6,3,trim[0]);R(x-3,y,7,2,trim[2]);R(x-3,y+2,7,1,ink)}
 const arm=(i,far)=>{const x=cx+i*shoulder,dy=i*q;use('clothes');P([[x-4,22],[x+4,22],[x+5,28],[x+4,34+dy],[x+2,39+dy],[x-3,39+dy],[x-4,35+dy],[x-5,28]],ink);P([[x-3,23],[x+3,23],[x+3,29],[x+2,34+dy],[x-3,34+dy]],far?cloth[1]:cloth[2]);R(x-2,24,4,2,cloth[3]);R(x-2,32+dy,4,2,trim[1]);use('skin');R(x-2,35+dy,4,3,dress==='android'||dress==='armor'?trim[1]:skin[2]);R(x-1,35+dy,2,1,dress==='android'?metal[3]:skin[3])};
 arm(-1,side||diag);
 use('clothes');P([[cx-shoulder,21],[cx-4,18],[cx+4,18],[cx+shoulder,21],[cx+shoulder+1,28],[cx+5,33],[cx+7,39],[cx,42],[cx-7,39],[cx-5,33],[cx-shoulder-1,28]],ink);
 P([[cx-shoulder+1,22],[cx-4,19],[cx+4,19],[cx+shoulder-1,22],[cx+shoulder,28],[cx+4,33],[cx+6,38],[cx,40],[cx-6,38],[cx-4,33],[cx-shoulder,28]],cloth[2]);P([[cx-shoulder+1,22],[cx-4,20],[cx,24],[cx-3,31],[cx-5,37],[cx-6,37],[cx-4,33],[cx-shoulder,28]],cloth[3]);P([[cx+2,24],[cx+shoulder-1,23],[cx+shoulder,28],[cx+4,33],[cx+6,38],[cx+2,38]],cloth[1]);
 if(!back){P([[cx-5,20],[cx,25],[cx+5,20],[cx+3,30],[cx,33],[cx-3,30]],trim[1]);if(dress==='lab'||dress==='suit'||dress==='orbcoat'){P([[cx-5,21],[cx-1,27],[cx-4,31],[cx-6,25]],cloth[4]);P([[cx+5,21],[cx+1,27],[cx+4,31],[cx+6,25]],cloth[3]);L(cx,26,cx,34,trim[0]);if(dress==='lab'){R(cx+3,26,3,2,metal[2]);D(cx+4,26,accent[3])}}else if(dress==='kimono'){L(cx-5,20,cx+4,29,trim[0],2);L(cx+5,20,cx-3,29,trim[1],2);R(cx-5,31,10,5,trim[0]);R(cx-4,31,8,1,accent[2]);R(cx-5,36,10,7,cloth[1]);for(const [x,y] of [[13,25],[26,26],[15,39],[23,38]]){D(x,y,accent[3]);D(x+1,y+1,cloth[4]);D(x-1,y+1,cloth[3])}}else if(dress==='android'||dress==='armor'){R(cx-5,25,10,6,trim[1]);R(cx-4,26,8,3,cloth[3]);R(cx-1,26,2,3,accent[2]);D(cx,26,accent[4])}else{L(cx-4,24,cx+4,34,trim[0],2);D(cx,28,metal[3])}}
 else{L(cx-4,22,cx-5,33,cloth[1]);L(cx+4,22,cx+5,33,cloth[1]);R(cx-3,24,6,2,cloth[3]);if(dress==='lab')R(cx-2,25,4,2,trim[1])}
 if(dress!=='kimono'){R(cx-6,34,12,3,trim[0]);R(cx-6,34,12,1,trim[2]);R(cx-2,34,4,3,metal[2]);R(cx-1,35,2,1,accent[3]);}
 if(dress==='cloak'){L(cx-5,23,cx+4,26,trim[1],3);L(cx-6,25,cx+5,28,cloth[0],2);L(cx-7,29,cx-3,36,trim[2]);R(cx-4,31,3,2,metal[2]);}
 if(dress==='suit'&&name==='ヘルオル'){use('accessories');L(cx-3,23,cx,28,accent[2]);L(cx,28,cx+3,23,accent[3]);R(cx-1,28,3,2,accent[2]);}
 arm(1,false);
 // Smaller face, directional eye highlights and characteristic hair clusters.
 use('skin');
 P([[hx-7,hy+5],[hx-5,hy+2],[hx+5,hy+2],[hx+8,hy+6],[hx+7,hy+13],[hx+3,hy+18],[hx-3,hy+17],[hx-7,hy+13]],ink);
 P([[hx-6,hy+6],[hx-4,hy+3],[hx+4,hy+3],[hx+7,hy+6],[hx+6,hy+13],[hx+3,hy+17],[hx-3,hy+16],[hx-6,hy+12]],skin[2]);P([[hx-6,hy+8],[hx-3,hy+11],[hx-2,hy+16],[hx-5,hy+14]],skin[1]);R(hx-3,hy+6,6,2,skin[3]);R(hx-2,hy+17,4,3,skin[1]);
 use('eyes');if(!back){if(!side){R(hx-4,hy+10,3,3,ink);R(hx-3,hy+10,1,2,accent[2]);D(hx-3,hy+10,accent[4])}R(hx+2,hy+10,3,3,ink);R(hx+3,hy+10,1,2,accent[2]);D(hx+3,hy+10,accent[4]);R(hx+(side?3:0),hy+13,2,1,skin[3]);R(hx-1+(side?2:0),hy+15,3,1,skin[1]);}
 use('hair');
 if(cut==='fox'){P([[hx-7,hy+5],[hx-9,hy-5],[hx-3,hy],[hx+3,hy],[hx+9,hy-5],[hx+7,hy+5]],hair[0]);P([[hx-7,hy+2],[hx-7,hy-3],[hx-3,hy+1],[hx+3,hy+1],[hx+7,hy-3],[hx+7,hy+2]],hair[2]);D(hx-6,hy-1,accent[3]);D(hx+6,hy-1,accent[3]);}
 P([[hx-9,hy+5],[hx-6,hy+1],[hx,hy-1],[hx+6,hy+1],[hx+9,hy+5],[hx+8,hy+12],[hx+5,hy+16],[hx-5,hy+16],[hx-8,hy+12]],hair[0]);
 if(!back){ // reopen face pixels, then draw hairline
 use('skin');P([[hx-5,hy+7],[hx+5,hy+7],[hx+6,hy+11],[hx+5,hy+14],[hx+2,hy+17],[hx-3,hy+16],[hx-6,hy+12]],skin[2]);R(hx-4,hy+8,3,2,skin[3]);R(hx-5,hy+12,2,2,skin[1]);use('eyes');if(!side){R(hx-4,hy+10,3,3,ink);D(hx-3,hy+10,accent[3])}R(hx+2,hy+10,3,3,ink);D(hx+3,hy+10,accent[3]);R(hx-1+(side?2:0),hy+15,3,1,skin[1]);use('hair');}
 if(back){P([[hx-8,hy+5],[hx-5,hy+1],[hx+5,hy+1],[hx+8,hy+5],[hx+7,hy+12],[hx+4,hy+15],[hx-5,hy+15],[hx-7,hy+12]],hair[2]);for(let j=0;j<4;j++)L(hx-6+j*4,hy+4,hx-4+j*3,hy+13,hair[1]);}
 else{P([[hx-8,hy+5],[hx-5,hy+1],[hx+1,hy],[hx+6,hy+2],[hx+8,hy+5],[hx+7,hy+9],[hx+4,hy+6],[hx+2,hy+10],[hx,hy+6],[hx-3,hy+10],[hx-5,hy+8],[hx-7,hy+13]],hair[2]);}
 P([[hx-6,hy+3],[hx-2,hy+1],[hx+4,hy+2],[hx+1,hy+3],[hx-3,hy+4],[hx-5,hy+6]],hair[3]);D(hx+5,hy+3,hair[4]);L(hx+5,hy+3,hx+7,hy+5,hair[3]);
 if(cut==='spike'||cut==='swept'){P([[hx-8,hy+6],[hx-10,hy+1],[hx-6,hy+2],[hx-5,hy-2],[hx-2,hy],[hx+1,hy-3],[hx+4,hy],[hx+7,hy-1],[hx+8,hy+2],[hx+10,hy+1],[hx+8,hy+6]],hair[1]);P([[hx-7,hy+4],[hx-4,hy+1],[hx,hy-1],[hx+3,hy+1],[hx+6,hy+1],[hx+7,hy+4],[hx+1,hy+3],[hx-3,hy+5]],hair[2]);R(hx-4,hy+1,3,1,hair[3]);}
 if(cut==='crop'||cut==='part'){R(hx-5,hy+2,9,2,hair[2]);L(hx-3,hy+3,hx+5,hy+5,hair[3]);}
 if(cut==='hood'){P([[hx-10,hy+13],[hx-8,hy+1],[hx,hy-4],[hx+8,hy+1],[hx+10,hy+13],[hx+6,hy+9],[hx+4,hy+4],[hx-4,hy+4],[hx-6,hy+9]],cloth[1]);L(hx-8,hy+9,hx-5,hy+1,cloth[3]);}
 if(cut==='jester'){P([[hx-8,hy+5],[hx-11,hy-3],[hx-4,hy],[hx,hy+4],[hx+5,hy-1],[hx+11,hy-3],[hx+8,hy+5]],trim[2]);E(hx-10,hy-2,2,2,accent[2]);E(hx+10,hy-2,2,2,accent[2]);}
 if(cut==='dogear'){P([[hx-8,hy+9],[hx-12,hy+7],[hx-13,hy+14],[hx-10,hy+18],[hx-6,hy+13]],hair[0]);P([[hx+8,hy+7],[hx+11,hy+6],[hx+13,hy+13],[hx+10,hy+17],[hx+6,hy+13]],hair[0]);L(hx-11,hy+10,hx-10,hy+14,hair[2],2);L(hx+10,hy+9,hx+11,hy+13,hair[2],2);}
 if(cut==='pony'){L(hx+(side?-6:-5),hy+5,hx-9+q,hy+24,hair[1],3);L(hx-6,hy+5,hx-9+q,hy+18,hair[3],1);R(hx-7,hy+6,3,2,accent[2]);}
 if(cut==='curl')for(const u of [-7,6]){L(hx+u,hy+9,hx+u+q,hy+22,hair[1],2);D(hx+u+1,hy+14,hair[3]);D(hx+u+1,hy+20,hair[3]);}
 if(dress==='hoodie'){use('clothes');L(cx-5,21,cx,24,cloth[1],2);L(cx+5,21,cx,24,cloth[1],2);L(cx-2,25,cx-2,31,accent[3]);L(cx+2,25,cx+2,29,accent[3]);}
 // Hand-placed cloth folds and character-specific trim, at native resolution.
 use('clothes');
 if(name==='レイン'){if(back){L(cx-6,25,cx-8+q,43,cloth[3]);L(cx+6,25,cx+8+q,43,cloth[1]);R(cx-2,26,4,2,trim[1])}else{R(cx-5,30,2,5,cloth[4]);R(cx+4,31,2,3,cloth[1]);D(cx+4,27,accent[4]);}}
 if(name==='ロザ'){L(cx-8,28,cx-10+q,45,cloth[2]);L(cx+7,29,cx+10+q,46,trim[1]);if(!back){L(cx-6,24,cx+6,31,trim[2],1);L(cx-6,36,cx-9+q,45,'#6b494b');R(cx-5,33,10,1,trim[2]);R(cx-4,36,8,1,trim[0]);D(cx-3,33,metal[3]);D(cx+3,36,metal[2])}}
 if(name==='那由多'){R(cx-6,31,12,2,accent[2]);D(cx-2,32,accent[4]);D(cx+2,32,accent[4]);for(const [x,y] of [[14,26],[25,28],[17,39],[23,42]]){D(x,y,accent[4]);D(x-1,y+1,accent[2]);D(x+1,y+1,accent[2]);}R(cx-4,32,8,2,trim[1]);R(cx-2,32,4,1,accent[3]);}
 if(name==='パッツェ'||name==='アンジェ'){R(cx-4,30,8,1,cloth[4]);D(cx-5,29,accent[3]);D(cx+5,29,accent[3]);R(cx-3,35,6,2,trim[0]);D(cx,35,accent[4]);}
 if(name==='ヘルオル'&&!back){D(cx-5,25,accent[4]);D(cx+5,25,accent[3]);R(cx+3,28,4,1,accent[2]);}
 use('accessories');
 if(name==='レイン'||name==='パッツェ'||name==='アンジェ'){R(hx+6,hy+7,2,4,trim[0]);D(hx+6,hy+8,accent[3]);if(name==='パッツェ')E(hx-7,hy+8,2,2,accent[2]);}
 if(gear==='glasses'&&!back){R(hx-5,hy+10,11,3,trim[0]);R(hx-4,hy+10,3,1,metal[2]);R(hx+2,hy+10,3,1,metal[2]);D(hx,hy+10,accent[2])}
 if(gear==='sword'){L(cx-6,40,cx+12,18,ink,3);L(cx-5,39,cx+12,18,metal[1],2);L(cx+8,23,cx+13,17,metal[3]);R(cx+8,23,6,2,trim[2]);D(cx+12,18,accent[3]);}
 if(gear==='holster'){R(cx+5,32,5,9,trim[0]);R(cx+6,33,3,5,metal[1]);R(cx+6,33,3,1,metal[3]);}
 if(gear==='rifle'){L(cx+2,33,cx+16,29,ink,4);L(cx+3,32,cx+16,28,metal[2],2);R(cx+8,33,3,4,trim[0]);}
 if(gear==='gyro'){L(cx+3,33,cx+13,29,trim[0],3);E(cx+11,29,3,3,metal[2]);D(cx+11,29,accent[4]);R(cx-5,24,3,2,accent[2]);}
 if(gear==='leftProsthesis'){const west=(d>=5),armLeft=(back?-1:1)*(west?-1:1);const ax=cx+armLeft*7;L(ax,30,ax,38,metal[2],2);L(ax,30,ax,34,metal[4],1);for(const f of [-1,1])R(cx+f*5-1,40,3,3,metal[2]);}
 if(gear==='mark'&&!back){D(hx-3,hy+13,accent[0]);D(hx-2,hy+14,accent[1]);D(cx-1,hy+19,accent[1]);}
 if(gear==='rapier'){L(cx+6,36,cx+16,17,metal[2]);L(cx+8,37,cx+11,38,accent[2]);R(cx+6,35,2,4,trim[1]);}
 if(gear==='fur'){for(const f of [-1,1]){L(cx+f*3,20,cx+f*7,25,accent[3],1);L(cx+f*8-1,34,cx+f*8+2,34,accent[4],1);}}
 if(gear==='bag'){R(cx-9,31,5,8,trim[0]);R(cx-8,32,3,6,accent[1]);L(cx-5,33,cx+5,22,trim[2]);}
 if(gear==='orb'){for(const [x,y] of [[5,16],[34,18],[35,41]]){E(x,y,3,3,accent[0]);E(x,y,2,2,accent[2]);D(x-1,y-1,accent[4]);}}
 return result(flip,s.scale||1);
}
const cache=new Map();
const HD=3;
const tone=(s,k,white)=>'#'+[1,3,5].map(i=>Math.round(parseInt(s.slice(i,i+2),16)*(1-k)+(white?255:0)*k).toString(16).padStart(2,'0')).join('');
function framePaths(pixels,layer,frame=0){
 const colors=new Map();for(let y=0;y<H;y++){const row=pixels[y];for(let x=0;x<W;){const v=row[x];if(!v||layer&&v[1]!==layer){x++;continue}const c=v[0];let j=x+1;while(j<W&&row[j]?.[0]===c&&(!layer||row[j][1]===layer))j++;colors.set(c,(colors.get(c)||'')+'M'+x+' '+y+'h'+(j-x)+'v1h-'+(j-x)+'z');x=j}}
 return [...colors].map(([c,d],i)=>{if(!/^#[0-9a-f]{6}$/i.test(c))return '<path fill="'+c+'" d="'+d+'"/>';const id='p'+frame+'_'+i+'_'+(layer||'all')+'_'+c.slice(1);return '<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="'+tone(c,.13,true)+'"/><stop offset=".46" stop-color="'+c+'"/><stop offset="1" stop-color="'+tone(c,.16,false)+'"/></linearGradient></defs><path fill="url(#'+id+')" d="'+d+'"/>';}).join('');
}
function asset(name,step,layer){
 const key=name+'|'+step+'|'+(layer||'all');if(cache.has(key))return cache.get(key);
 const frames=Array.from({length:8},(_,d)=>'<g transform="translate('+(d%4*W)+' '+Math.floor(d/4)*H+')">'+framePaths(walkPixels(name,d,step),layer,d)+'</g>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="480" height="336" viewBox="0 0 160 112" shape-rendering="geometricPrecision">'+frames+'</svg>';
 const url='data:image/svg+xml,'+encodeURIComponent(svg);cache.set(key,url);return url;
}
export function fieldSpriteUrl(name,step=0){return asset(name,step,null)}
// Standalone frame for dialogue and image elements. Never pass an 8-way atlas as a portrait.
export function fieldFrameUrl(name,direction=0,step=0){
 const d=((Math.trunc(direction)||0)%8+8)%8,key='single|'+name+'|'+d+'|'+step;
 if(cache.has(key))return cache.get(key);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W*HD+'" height="'+H*HD+'" viewBox="0 0 '+W+' '+H+'" shape-rendering="geometricPrecision">'+framePaths(walkPixels(name,d,step),null,d)+'</svg>';
 const url='data:image/svg+xml,'+encodeURIComponent(svg);cache.set(key,url);return url;
}
export function fieldGraphics(name,step=0){return {mode:'layered',width:W*HD,height:H*HD,columns:4,rows:2,directionFrames:WALK_SPEC.directionFrames,order:WALK_SPEC.layers,layers:Object.fromEntries(WALK_SPEC.layers.map(l=>[l,asset(name,step,l)]))}}
export const walkNames=[...new Set([...Object.keys(palettes),...Object.keys(extraProfiles)])].filter(n=>n!=='メイジ');
