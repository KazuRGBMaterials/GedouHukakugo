// Original 40x56 pixel artwork. Each frame is a real integer-pixel raster,
// serialized as horizontal pixel runs for the existing SVG atlas loader.
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const ink='#181923',skin=['#8f5050','#c28166','#ebae86','#ffe0ae'];
const specs={
'レイン':{hair:'#367dcc',coat:'#d8e5ef',trim:'#285b91',accent:'#7de5ff',shape:'long',gear:'rifle',build:0},
'ロザ':{hair:'#25232c',coat:'#36333d',trim:'#79727b',accent:'#c1a77e',shape:'spike',gear:'rifle',build:1},
'那由多':{hair:'#be3830',coat:'#9e292b',trim:'#e78b51',accent:'#ffe1a4',shape:'fox',gear:'none',build:-2},
'ジェシカ':{shape:'robot',build:4,eye:1},
'アンジェ':{hair:'#95c2ca',coat:'#d2e4dd',trim:'#567c8c',accent:'#e6f5df',shape:'long',build:0},
'パッツェ':{hair:'#76bce9',coat:'#e3f5e9',trim:'#3178af',accent:'#73dcca',shape:'long',build:-2},
'ヘルオル':{hair:'#f37338',coat:'#453039',trim:'#834134',accent:'#ffae66',shape:'spike',gear:'rifle',build:3},
'ジオ':{shape:'short',gear:'satchel',build:1},
'ピエロ':{shape:'jester',gear:'none',build:0},
'アルゲノン':{shape:'orb',gear:'none',build:1},
'空絶のカクリ':{shape:'robot',gear:'shield',build:3},
'ＣＡＧＥ':{shape:'robot',build:4},'巨大魔法機械':{shape:'robot',build:4},'改造機体':{shape:'robot',build:4,eye:1},
'コロ':{shape:'dog'},'メイ':{shape:'dog',eye:1}
};
function raster(){
 const a=Array.from({length:56},()=>Array(40).fill(''));
 function dot(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&x<40&&y>=0&&y<56)a[y][x]=c}
 function rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)dot(x+i,y+j,c)}
 function polygon(p,c){for(let y=0;y<56;y++)for(let x=0;x<40;x++){let yes=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const A=p[i],B=p[j];if((A[1]>y+.5)!==(B[1]>y+.5)&&x+.5<(B[0]-A[0])*(y+.5-A[1])/(B[1]-A[1])+A[0])yes=!yes}if(yes)dot(x,y,c)}}
 function line(x,y,X,Y,c,w=1){const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=n;i++)rect(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),w,w,c)}
 function oval(x,y,rx,ry,c){for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)if(i*i/(rx*rx)+j*j/(ry*ry)<=1)dot(x+i,y+j,c)}
 function svg(flip=false){let out='';for(let y=0;y<56;y++){const row=flip?a[y].slice().reverse():a[y];for(let x=0;x<40;){const c=row[x];let j=x+1;while(j<40&&row[j]===c)j++;if(c)out+='<rect x="'+x+'" y="'+y+'" width="'+(j-x)+'" height="1" fill="'+c+'"/>';x=j}}return out}
 return {dot,rect,polygon,line,oval,svg};
}
export function pixelFrame(name,d,step,palette){
 const [hair0,shadow0,coat0,accent0,kind]=palette,s=specs[name]||{},shape=s.shape||({long:'long',fox:'fox',robot:'robot',dog:'dog',beast:'beast',hood:'hood',orb:'orb'}[kind]||'short'),hair=s.hair||hair0,coat=s.coat||coat0,trim=s.trim||shadow0,accent=s.accent||accent0,gear=s.gear||({gun:'rifle',sword:'blade'}[kind]||'none'),build=s.build||0;
 const H=[mix(hair,ink,.68),mix(hair,ink,.30),hair,mix(hair,'#fff0d9',.32)],C=[mix(coat,ink,.68),mix(coat,ink,.32),coat,mix(coat,'#f1edf0',.23),mix(coat,'#ffffff',.48)],M=[ink,'#454654','#7c8494','#c3d1d5','#eef2e8'];
 const {rect:R,polygon:P,line:L,oval:E,dot:D,svg}=raster();
 const flip=d>=5,dir=flip?8-d:d,back=dir>=3,side=dir===2,diag=dir===1||dir===3;
 const q=step===1?1:step===2?-1:0,bob=step?1:0;
 E(20,52,12,2,'#15172466');
 if(shape==='dog'||shape==='beast'){
 const mech=!!s.eye,head=side||diag?29:20,bodyY=33-bob;
 P([[5,36],[5,27],[14,24],[25,26],[31,32],[35,44],[29,49],[24,40],[15,40],[11,50],[5,50]],ink);
 P([[7,31],[14,26],[25,28],[31,35],[30,43],[24,41],[13,39],[8,42]],C[2]);P([[8,31],[15,27],[25,29],[27,33],[13,35]],C[3]);R(8,40+q,5,8,C[1]);R(23,40-q,5,8,C[1]);R(7,47+q,6,2,C[3]);R(23,47-q,6,2,C[3]);
 L(8,33,3,24,H[1],3);L(4,25,2,22,H[2],2);E(head,26-bob,9,9,ink);E(head,26-bob,7,7,H[2]);P([[head-7,24],[head-10,14],[head-3,19],[head+4,19],[head+9,14],[head+8,25]],H[1]);R(head-5,20-bob,5,2,H[3]);E(head+(side?4:0),30-bob,5,3,C[3]);R(head+(side?6:0),29-bob,3,2,ink);R(head-4,25-bob,2,2,mech?accent:ink);if(!side)R(head+3,25-bob,2,2,mech?accent:ink);if(mech){R(12,30,7,2,accent);R(18,36,2,2,accent)}return svg(flip);
 }
 const x=20,top=shape==='fox'?10:5,hy=top-bob,faceX=side?3:diag?2:0,shoulder=7+Math.max(0,build),waist=5+Math.max(0,build/2)|0,hip=side?4:6;
 if(shape==='fox'){
 P([[14,43],[6,46],[1,38],[2,24],[6,29],[6,18],[10,23],[15,34],[20,37]],H[0]);P([[14,41],[7,44],[3,37],[4,28],[8,34],[8,23],[12,30],[16,38]],H[2]);P([[4,27],[8,34],[8,23],[12,29],[11,36],[6,35]],'#ffe3ac');
 }
 if(shape==='long'||shape==='hood'){
 P([[10,hy+7],[28,hy+5],[33,hy+17],[31,hy+34],[25,hy+40],[20,hy+35],[12,hy+40],[5,hy+33],[8,hy+18]],H[0]);
 P([[11,hy+9],[27,hy+7],[30,hy+18],[28,hy+33],[24,hy+36],[22,hy+27],[17,hy+35],[12,hy+36],[8,hy+32]],H[1]);
 for(let i=0;i<4;i++)L(11+i*4,hy+14,9+i*5+q,hy+31+(i%2)*4,H[2],2);
 }
 // Separate far/near legs, swing on opposite phases and shade the boots.
 for(const i of (side?[-1,1]:[1,-1])){
  const xx=x+i*hip+(side?i*q*2:0),yy=49+i*q,far=side&&i===-1;
  P([[xx-4,36],[xx+4,36],[xx+4,43],[xx+3,yy-3],[xx+6,yy-1],[xx+6,yy+3],[xx-5,yy+3],[xx-5,yy],[xx-3,43]],ink);
  P([[xx-3,37],[xx+3,37],[xx+2,44],[xx+2,yy-2],[xx-3,yy-2]],far?C[0]:C[1]);R(xx-2,40,2,5,C[2]);R(xx-3,yy-3,6,3,M[1]);R(xx-3,yy,8,2,far?M[1]:M[2]);R(xx-3,yy+2,8,1,ink);
 }
 // Far arm, body and independently moving near arm.
 const arm=(i,far)=>{const ax=x+i*shoulder,dy=q*i;P([[ax-4,23],[ax+4,23],[ax+5,29],[ax+4,35+dy],[ax+2,39+dy],[ax-3,39+dy],[ax-4,35+dy],[ax-5,28]],ink);P([[ax-3,24],[ax+3,24],[ax+3,30],[ax+2,35+dy],[ax-3,35+dy]],far?C[1]:C[2]);R(ax-2,25,4,2,C[3]);R(ax-2,33+dy,4,2,trim);R(ax-2,36+dy,4,2,shape==='robot'?M[2]:skin[2]);R(ax-1,36+dy,2,1,shape==='robot'?M[3]:skin[3])};
 arm(-1,side||diag);
 P([[x-shoulder,22],[x-4,19],[x+4,19],[x+shoulder,22],[x+shoulder+1,28],[x+waist,33],[x+waist+3,41],[x+2,42],[x,38],[x-2,42],[x-waist-3,41],[x-waist,33],[x-shoulder-1,28]],ink);
 P([[x-shoulder+1,23],[x-4,20],[x+4,20],[x+shoulder-1,23],[x+shoulder,28],[x+waist-1,33],[x+waist+2,40],[x+3,40],[x,36],[x-3,40],[x-waist-2,40],[x-waist+1,33],[x-shoulder,28]],C[2]);
 P([[x-shoulder+1,23],[x-4,21],[x,24],[x-3,32],[x-waist+1,38],[x-waist-1,39],[x-waist+1,33],[x-shoulder,28]],C[3]);
 P([[x+2,24],[x+shoulder-1,24],[x+shoulder,28],[x+waist-1,33],[x+waist+2,40],[x+3,39]],C[1]);
 if(back){L(x-3,24,x-4,34,trim,2);L(x+4,24,x+3,34,C[1],2);R(x-3,25,6,2,C[3])}
 else {P([[x-5,21],[x,25],[x+5,21],[x+3,28],[x,30],[x-3,28]],trim);R(x-1,26,2,8,C[0]);R(x-1,27,1,1,accent);R(x-1,30,1,1,accent);R(x-5,29,3,2,C[1]);R(x+3,28,3,2,C[3])}
 R(x-waist,34,waist*2,3,C[0]);R(x-waist,34,waist*2,1,trim);R(x-2,34,4,3,M[2]);R(x-1,35,2,1,accent);
 if(gear==='satchel'){R(x-8,32,5,8,ink);R(x-7,33,4,6,'#967052');L(x-5,33,x+5,23,'#82664e')}
 arm(1,false);
 // Head: directional hair, skin clusters, two-tone face and specular eyes.
 const hx=x+faceX;
 if(shape==='robot'){
 const hw=9+Math.max(0,build/2)|0;
 P([[hx-hw,hy+4],[hx-6,hy],[hx+6,hy],[hx+hw,hy+4],[hx+hw,hy+15],[hx+5,hy+19],[hx-5,hy+19],[hx-hw,hy+15]],ink);
 P([[hx-hw+1,hy+5],[hx-5,hy+1],[hx+5,hy+1],[hx+hw-1,hy+5],[hx+hw-1,hy+14],[hx+4,hy+18],[hx-4,hy+18],[hx-hw+1,hy+14]],H[2]);
 R(hx-5,hy+2,10,2,H[3]);R(hx-hw+2,hy+6,2,8,H[1]);R(hx+hw-3,hy+6,2,8,H[1]);
 if(back){R(hx-5,hy+6,10,8,H[1]);R(hx-3,hy+8,6,3,M[1]);R(hx-2,hy+9,4,1,accent)}else{R(hx-7,hy+7,14,7,ink);R(hx-6,hy+8,12,5,M[1]);if(s.eye){E(hx,hy+10,4,3,accent);R(hx-2,hy+8,2,2,'#fff6d2')}else{R(hx-5,hy+9,4,2,accent);R(hx+2,hy+9,4,2,accent)}R(hx-5,hy+15,10,2,H[1])}
 R(x-6,26,12,6,M[1]);R(x-5,27,10,4,C[3]);R(x-1,28,2,2,accent);R(x-shoulder,23,5,3,M[2]);R(x+shoulder-4,23,5,3,M[2]);R(x-shoulder+1,23,3,1,M[3]);
 } else {
 if(shape==='fox'){P([[hx-9,hy+5],[hx-10,hy-8],[hx-2,hy-1],[hx+3,hy-1],[hx+10,hy-8],[hx+9,hy+6]],H[0]);P([[hx-8,hy+2],[hx-8,hy-5],[hx-3,hy],[hx+3,hy],[hx+8,hy-5],[hx+8,hy+2]],H[2]);R(hx-7,hy-3,2,4,accent);R(hx+6,hy-3,2,4,accent)}
 P([[hx-10,hy+5],[hx-7,hy+1],[hx,hy-1],[hx+7,hy+1],[hx+10,hy+5],[hx+10,hy+12],[hx+7,hy+17],[hx+3,hy+20],[hx-4,hy+19],[hx-9,hy+14]],ink);
 P([[hx-9,hy+5],[hx-6,hy+2],[hx,hy],[hx+6,hy+2],[hx+9,hy+5],[hx+9,hy+12],[hx+6,hy+16],[hx+3,hy+19],[hx-4,hy+18],[hx-8,hy+13]],H[1]);
 if(!back){
  P([[hx-6,hy+6],[hx+6,hy+6],[hx+8,hy+11],[hx+6,hy+16],[hx+2,hy+19],[hx-4,hy+17],[hx-7,hy+13]],skin[1]);
  P([[hx-5,hy+7],[hx+5,hy+7],[hx+7,hy+11],[hx+5,hy+15],[hx+1,hy+17],[hx-4,hy+16],[hx-6,hy+12]],skin[2]);R(hx-4,hy+8,4,2,skin[3]);R(hx-6,hy+13,2,2,skin[1]);
  if(!side){R(hx-5,hy+11,4,3,skin[0]);R(hx-4,hy+11,3,2,'#f0ece0');R(hx-3,hy+11,2,3,ink);D(hx-3,hy+11,accent)}
  R(hx+2,hy+11,4,3,skin[0]);R(hx+2,hy+11,3,2,'#f0ece0');R(hx+3,hy+11,2,3,ink);D(hx+3,hy+11,accent);
  R(hx+(side?4:0),hy+14,2,1,skin[3]);R(hx-1+(side?3:0),hy+16,3,1,skin[0]);R(hx-2,hy+18,4,2,skin[1]);
 }
 P([[hx-9,hy+5],[hx-6,hy+1],[hx,hy],[hx+6,hy+2],[hx+9,hy+5],[hx+8,hy+9],[hx+4,hy+6],[hx+1,hy+10],[hx,hy+6],[hx-3,hy+10],[hx-5,hy+8],[hx-8,hy+14]],H[2]);
 if(back){P([[hx-8,hy+5],[hx+7,hy+4],[hx+8,hy+12],[hx+5,hy+17],[hx-4,hy+17],[hx-8,hy+13]],H[2]);for(let i=0;i<4;i++)L(hx-6+i*4,hy+5,hx-4+i*3,hy+14,H[1])}
 P([[hx-6,hy+3],[hx-2,hy+1],[hx+4,hy+2],[hx+1,hy+3],[hx-3,hy+4],[hx-5,hy+7]],H[3]);L(hx+5,hy+3,hx+7,hy+5,H[3]);D(hx-7,hy+5,H[3]);
 if(shape==='spike'){P([[hx-9,hy+6],[hx-12,hy+1],[hx-7,hy+3],[hx-7,hy-2],[hx-3,hy],[hx,hy-4],[hx+4,hy],[hx+8,hy-2],[hx+8,hy+3],[hx+12,hy+1],[hx+9,hy+7]],H[1]);P([[hx-8,hy+4],[hx-4,hy+1],[hx,hy-2],[hx+3,hy+1],[hx+7,hy],[hx+7,hy+4],[hx+1,hy+3],[hx-4,hy+5]],H[2]);R(hx-4,hy+1,3,1,H[3])}
 if(shape==='hood'){P([[hx-12,hy+13],[hx-8,hy+1],[hx,hy-4],[hx+8,hy+1],[hx+12,hy+13],[hx+7,hy+10],[hx+5,hy+4],[hx-5,hy+4],[hx-7,hy+10]],C[1]);L(hx-10,hy+10,hx-6,hy+1,C[3],2)}
 if(shape==='jester'){P([[hx-9,hy+6],[hx-12,hy-2],[hx-4,hy],[hx,hy+4],[hx+5,hy-1],[hx+12,hy-2],[hx+10,hy+6]],trim);E(hx-11,hy-1,2,2,accent);E(hx+11,hy-1,2,2,accent)}
 }
 if(gear==='rifle'){const yy=side?31:32;P([[x+1,yy],[37,yy-5],[39,yy-3],[38,yy],[x+8,yy+4],[x+7,yy+7],[x+3,yy+6]],ink);L(x+3,yy+1,37,yy-3,M[2],2);L(x+8,yy+1,35,yy-2,M[3]);R(x+10,yy+2,4,5,M[1]);R(x+4,yy+2,4,3,skin[2]);R(31,yy-3,3,1,accent)}
 if(gear==='blade'){L(x+3,41,35,20,ink,4);L(x+5,39,35,20,M[2],3);L(x+7,37,35,20,M[4]);R(x+3,38,7,3,trim)}
 if(gear==='shield'){P([[25,24],[37,25],[39,37],[32,45],[24,38]],ink);P([[26,25],[36,26],[37,37],[32,43],[25,37]],M[2]);L(31,26,32,40,M[4],2);R(27,30,9,2,accent)}
 if(shape==='orb')for(const [ox,oy] of [[5,16],[34,14],[35,43]]){E(ox,oy,4,4,H[0]);E(ox,oy,3,3,accent);D(ox-1,oy-1,'#fff5df')}
 return svg(flip);
}
