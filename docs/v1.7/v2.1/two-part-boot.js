(async function(){'use strict';try{
const modules={};
modules["docs/v1.7/v1.5/supporting-portraits.js"]=(function(){
// Provisional supporting portraits. Main portrait crops remain untouched.
const people={
 'メイジ':['angular','messy','blank','none','coat',1],
 'レイン':['slim','long','calm','none','lab',1],
 'ロザ':['angular','messy','worried','none','coat',1],
 '那由多':['round','fox','gentle','none','kimono',0],
 'パッツェ':['round','long','gentle','none','android',0],
 'アンジェ':['slim','long','calm','none','android',1],
 'ヘルオル':['angular','messy','smirk','sunglasses','suit',1],
 'アルゲノン':['long','swept','blank','none','orb',1],
 '諮問官':['long','part','calm','glasses','suit',1],
 '議長席':['wide','slick','stern','none','uniform',2],
 '社会的責任担当':['round','bald','worried','glasses','suit',2],
 'ウェイン':['angular','swept','smirk','none','coat',1],
 '四谷':['slim','long','calm','glasses','lab',1],
 'タトール':['square','crop','stern','none','uniform',1],
 'バルバラッド':['wide','bald','calm','beard','lab',2],
 'ジオ':['long','swept','gentle','beard','explorer',1],
 'タチバナ':['slim','swept','gentle','none','coat',1],
 'ニナ':['slim','long','blank','none','coat',0],
 'ヒルダ':['angular','long','stern','none','explorer',1],
 'ナナシ':['angular','messy','wild','none','coat',1],
 'ピエロ':['slim','jester','wild','paint','coat',1],
 '空絶のカクリ':['square','helmet','stern','shield','armor',1],
 '拷問者':['wide','crop','smirk','none','leather',1],
 '追手':['long','hood','stern','mask','leather',1],
 '敵':['angular','slick','stern','none','armor',1],
 'ローブの人影':['slim','hood','blank','mask','coat',1],
 '武人':['square','crop','stern','none','armor',1],
 '幹部1':['angular','swept','smirk','visor','leather',1],
 '幹部2':['square','helmet','blank','visor','armor',1],
 '幹部3':['long','slick','blank','none','orb',2],
 '幹部4':['wide','hood','calm','beard','coat',2],
 '幹部5':['slim','long','smirk','none','coat',1],
 '六幹部':['angular','helmet','stern','mask','armor',1],
 '追撃隊':['square','helmet','stern','visor','uniform',1],
 '先遣隊':['long','helmet','calm','mask','uniform',1]
};
const machines={'ジェシカ':'cage','ＣＡＧＥ':'cage','サイボーグ':'cyborg','監視兵':'guard','ネームレス':'nameless','侵入体':'invasion','巨大魔法機械':'giant','改造機体':'broken','メイ':'petbot','コロ':'dog','クリーチャー':'beast'};
const ink='#20212c',deep='#111622';
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const P=(d,f,s=ink,w=1.4)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const R=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
const E=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
const L=(d,s,w=1.4)=>P(d,'none',s,w);
function mechanical(k,p){
 const [hair,shadow,coat,accent]=p,hi=mix(hair,'#e9f4f7',.45),lo=mix(coat,deep,.55);let a=P('M2 120L10 94 31 79H89L110 94 118 120Z',lo);
 if(['dog','petbot','beast'].includes(k)){
 a+=P(k==='dog'?'M32 40Q3 18 10 65L24 80 42 58Z M88 40Q117 18 110 65L96 80 78 58Z':'M24 51L17 14 43 34H76L102 14 96 51Z',shadow)+P('M30 40L45 30H74L91 43V74L76 92H44L29 74Z',hair)+P('M32 48L43 38 63 36 72 46 53 58 35 62Z',hi,'none')+E(46,60,7,8,deep)+E(76,60,7,8,deep)+E(44,57,2,2,k==='petbot'?accent:'#fff5e0')+E(74,57,2,2,k==='petbot'?accent:'#fff5e0')+P('M43 72Q59 61 78 72L76 87H45Z',mix(coat,'#f4e7d3',.35))+E(60,73,9,5,deep)+L('M60 78V82Q52 87 47 83M60 82Q68 87 73 83',deep,2);
 if(k==='petbot')a+=L('M40 45L47 37H73L82 45M30 70L39 75M90 70L81 75',shadow,3)+R(49,96,22,4,accent);
 if(k==='beast')a+=P('M45 83L51 94 56 83M64 83L70 94 75 83','#e9d9ba')+L('M31 52L49 57M89 52L72 57',deep,4);
 return a;
 }
 a+=P('M9 97L24 84H43L50 105 18 109Z M111 97L96 84H77L70 105 102 109Z',coat)+L('M14 96L28 88H40M106 96L92 88H80',hi,3);
 if(k==='cyborg'){
 return a+P('M24 30L38 16H79L96 32 91 68 76 88H46L28 69Z','#b99077')+P('M24 29L37 12 63 10 84 18 98 34 88 44 75 29 48 27 33 43Z',hair)+P('M62 26L84 23 97 39 94 69 78 86 63 78Z',coat)+L('M70 30L88 35 90 56 77 69V80',hi,3)+E(79,48,11,9,deep)+E(79,48,6,5,accent)+E(77,46,2,2,'#fff')+P('M34 46L52 43 56 49 38 51Z',shadow)+E(46,51,3,5,deep)+L('M48 70L60 72',deep,2);
 }
 const hull={cage:'M19 22L37 10H83L101 22 108 63 85 91H35L12 63Z',giant:'M9 31L30 8H90L111 31 103 80 77 96H43L17 80Z',invasion:'M27 25L43 9 60 20 77 9 93 25 104 65 81 92H39L16 65Z',guard:'M21 32L29 14H91L99 32 91 77 76 90H44L29 77Z',nameless:'M19 36L35 14H85L101 36 98 72 79 92H41L22 72Z',broken:'M19 36L35 14H85L101 36 98 72 79 92H41L22 72Z'};
 a+=P(hull[k],hair)+P('M30 35L42 26H78L90 35 86 72 74 83H46L34 72Z',shadow)+P('M31 42H89L84 64H36Z',deep);
 if(k==='cage'){a+=R(38,43,44,15,accent)+R(41,45,38,3,'#fff1bc');for(let i=0;i<5;i++)a+=R(43+i*8,50,4,5,shadow)}
 else if(k==='giant'||k==='invasion'){a+=P('M60 26L83 49 60 76 37 49Z',deep)+P('M60 32L74 49 60 65 46 49Z',accent)+P('M60 37L67 49 60 59 53 49Z','#fff5e3','none')}
 else if(k==='broken')a+=E(62,53,13,10,accent)+E(59,50,4,3,'#ffe5bf')+P('M26 17L50 22 43 37 55 45 43 60 30 57 34 38 20 31Z',lo)+L('M74 16L64 37 72 48 67 64 83 81',deep,3);
 else if(k==='guard')a+=R(38,47,44,5,accent)+R(44,54,32,2,hi);
 else a+=P('M39 49L55 46V55L41 57Z M65 46L81 49 79 57 65 55Z',accent,'none');
 return a+L('M26 36L40 19H80L94 36M28 72L43 86H77L92 72',hi,2)+R(50,72,20,3,coat)+R(48,103,24,6,deep)+R(52,105,16,2,accent);
}
const supportingNames=[...Object.keys(people),...Object.keys(machines)];
function supportingPortrait(n,p,expression='neutral'){
 if(n==='社会的責任担当')n='タチバナ';
 const k=machines[n],d=people[n];if(!k&&!d)return null;
 const [hair,shadow,coat,accent]=p,hm=mix(hair,deep,.35),hh=mix(hair,'#f6e9ce',.42),cl=mix(coat,'#e9e4de',.24),cs=mix(coat,deep,.45);
 let a='<defs><linearGradient id="bg" x2=".8" y2="1"><stop stop-color="'+mix(shadow,'#647082',.2)+'"/><stop offset="1" stop-color="#10141e"/></linearGradient></defs><rect width="120" height="120" fill="url(#bg)"/>';
 for(let i=0;i<5;i++)a+=L('M'+(i*30-40)+' 0L'+(i*30+30)+' 120',mix(shadow,deep,.28),2);
 if(n==='ジェシカ'){a+=P('M2 120L8 91 28 77H92L112 91 118 120Z',coat)+P('M14 30L33 10H87L106 30V70L84 90H36L14 70Z',hair)+P('M26 37L42 22H78L94 37V66L76 81H44L26 66Z',shadow)+E(60,51,18,15,deep)+E(60,51,11,10,accent)+E(57,47,4,4,'#fff4d2')+L('M22 30L36 15H84L98 30M34 80L44 85H76L86 80',cl,3)+R(49,100,22,7,shadow)+R(55,102,10,3,accent)}else if(k)a+=mechanical(k,p);
 else{
 const [face,style,defaultMood,gear,clothes,age]=d,mood=({smile:'gentle',anger:'stern',sad:'worried',surprise:'surprise',pain:'pain'})[expression]||defaultMood,W={long:27,wide:34,round:32,angular:29,square:33,slim:26}[face],jaw={long:17,wide:24,round:22,angular:15,square:26,slim:13}[face],chin=face==='long'?91:face==='slim'?84:87;
 const skin=age===2?'#d2b09a':n==='拷問者'?'#ba8a6d':'#ebbd9d',ss=mix(skin,'#8a5051',.45),sh=mix(skin,'#ffefc7',.5),sd=mix(skin,'#64424b',.6);
 if(style==='long'||style==='hood')a+=P('M27 30Q28 11 60 9Q92 11 95 30L108 93 83 113 38 104 14 94Z',hm);
 a+=P('M4 120L11 100 35 88 49 82H72L86 88 109 100 116 120Z',coat)+P('M10 120L16 101 38 91 49 103 40 120Z',cl,'none')+P('M110 120L104 101 82 91 71 103 80 120Z',cs,'none')+P('M48 77V93L60 105 74 93 72 77Z',ss);
 if(clothes==='suit'||clothes==='lab')a+=P('M41 89L60 105 79 89 71 120H49Z','#e3dcd2')+P('M56 102L60 99 65 102 62 109 65 120H55L58 109Z',clothes==='lab'?shadow:accent)+P('M37 89L51 106 45 120 24 99Z M83 89L69 106 75 120 96 99Z',cl);
 else if(clothes==='armor'||clothes==='uniform')a+=P('M8 102L23 91 41 89 47 102 20 113Z M112 102L97 91 79 89 73 102 100 113Z',cl)+L('M18 100L39 94M102 100L81 94',accent,3)+P('M45 91L60 102 75 91 70 116H50Z',cs)+(clothes==='armor'?R(52,108,16,5,accent):R(27,101,12,3,accent));
 else a+=P('M42 89L55 100 48 120 31 97Z M78 89L65 100 72 120 89 97Z',cs)+L('M44 94L53 105M76 94L67 105',accent,2);
 if(clothes==='explorer')a+=P('M18 108L30 98 46 120H38Z','#9d7853')+R(83,104,15,9,cs);
 a+=E(60-W,61,5,8,ss)+E(60+W,61,5,8,ss)+P('M'+(60-W)+' 38Q'+(56-W)+' 21 60 19Q'+(64+W)+' 21 '+(60+W)+' 38V65Q'+(56+W)+' 77 '+(60+jaw)+' 82L66 '+chin+'H54L'+(60-jaw)+' 82Q'+(64-W)+' 77 '+(60-W)+' 65Z',skin)+P('M'+(61-W)+' 43L'+(65-W)+' 63 '+(71-W)+' 74 55 '+(chin-2)+' 45 '+(chin-5)+' '+(60-W)+' 66Z',ss,'none')+P('M'+(68-W)+' 34Q60 25 '+(51+W)+' 34L'+(54+W)+' 46 67 43 52 46Z',sh,'none');
 const ey=age===0?51:54,dx=W>30?15:13,eh=mood==='wild'||mood==='surprise'?7:mood==='pain'?1:mood==='stern'||mood==='blank'?2:mood==='worried'?4:5;
 for(const side of [-1,1]){const x=60+side*dx,y=ey-7;a+=mood==='stern'||mood==='wild'?L('M'+(x-8)+' '+(y+(side>0?4:0))+'L'+(x+8)+' '+(y+(side>0?0:4)),hm,3):L('M'+(x-7)+' '+y+'Q'+x+' '+(y-3)+' '+(x+7)+' '+(y+1),hm,2.5);a+=P('M'+(x-8)+' '+ey+'Q'+x+' '+(ey-eh-2)+' '+(x+8)+' '+ey+'Q'+x+' '+(ey+eh+1)+' '+(x-8)+' '+ey+'Z','#f6eee3',sd,1.1)+E(x+(mood==='smirk'?2:0),ey,3.3,Math.max(2,eh),mix(accent,deep,.48))+E(x,ey,1.7,Math.max(1.5,eh-1),deep);if(eh>2)a+=E(x-1,ey-2,1,1,'#fff')}
 a+=P('M59 56L55 67 61 69 65 67Z',ss,'none')+L('M60 57L59 64 62 65',sh,1.6);
 const mouth={smirk:'M49 75Q64 79 73 70',wild:'M47 72Q60 78 75 69L71 80 56 83Z',worried:'M51 77Q60 70 70 76',stern:'M50 76L69 74',blank:'M54 76H66',gentle:'M50 73Q60 79 70 73',calm:'M51 74Q60 76 69 74',surprise:'M56 72Q60 68 64 72V78Q60 82 56 78Z',pain:'M49 77L54 73 62 77 70 73'}[mood];a+=mood==='surprise'?P(mouth,deep):mood==='wild'?P(mouth,deep)+P('M50 73Q62 76 72 71L70 75 54 77Z','#f5e6d4','none'):L(mouth,sd,2);
 if(age===2)a+=L('M43 40Q60 36 77 40M43 44Q60 41 77 44M35 62L44 65M85 62L76 65M43 70L40 77M77 70L80 77',ss,1.3);
 if(style==='fox')a+=P('M29 39L17 5 45 23 75 23 103 5 91 39Z',hair)+P('M22 12L39 26 29 29Z M98 12L81 26 91 29Z',accent,'none');
 const hairs={fox:'M27 55L23 30 39 13 63 9 84 16 98 35 91 63 85 43 72 31 58 38 48 28 35 47Z',part:'M27 46V26Q40 9 62 11L87 19 95 36 86 50 75 29 63 25 43 34 34 49Z',neat:'M29 48V25L43 13 67 11 87 20 94 37 85 48 80 29H50L36 48Z',slick:'M26 48L25 25 38 14 75 10 94 24 95 43 85 44 83 29 58 22 38 30 35 47Z',bald:'M27 52L25 33 33 23 38 37 34 51Z M86 37L89 23 96 33 94 52Z',crop:'M27 42V24L39 13H82L93 24 94 41 84 35H36Z',swept:'M27 49L23 31 34 15 58 8 82 13 95 28 89 47 80 28 64 30 48 24 35 45Z',messy:'M26 50L18 34 28 30 23 17 42 19 49 6 59 14 72 5 80 17 96 13 92 29 103 38 90 52 84 35 73 43 65 25 51 39 42 32 35 52Z',long:'M27 55L23 30 39 13 63 9 84 16 98 35 91 63 85 43 72 31 58 38 48 28 35 47Z',hood:'M14 68L19 32 37 10 60 5 83 10 101 32 106 68 91 54 82 33 60 20 38 33 29 54Z',helmet:'M22 55L20 29 36 12H84L100 29 98 55 88 51 84 34H36L32 51Z',jester:'M27 43L14 12 38 18 60 34 79 14 106 9 93 45 80 37 60 42 40 36Z'};
 a+=P(hairs[style],style==='hood'||style==='helmet'?coat:hair);
 if(style==='bald')a+=L('M29 34L32 29M91 34L88 29',hh,2);else if(style==='helmet'||style==='hood')a+=L('M27 31L41 17 60 11 80 17 94 31',cl,3);else a+=P('M33 25L46 16 63 13 80 19 65 17 50 22 41 30Z',hh,'none')+L('M67 17L82 23 88 32',hm,2);
 if(style==='jester')a+=P('M14 12L38 18 60 34 46 36Z',accent)+E(15,12,5,5,accent)+E(105,10,5,5,accent);
 if(gear==='glasses')a+=P('M34 48H55V62H34Z M65 48H86V62H65Z','none',shadow,2)+L('M55 54H65M34 51L29 47M86 51L91 47',shadow,2)+L('M37 49H47M68 49H78','#e0e4e5',1.3);
 if(gear==='beard')a+=P('M'+(64-W)+' 66L45 78 53 72 60 76 67 72 75 78 '+(56+W)+' 66 '+(60+jaw)+' 83 66 92H54L'+(60-jaw)+' 83Z',hm)+L('M46 81L55 86M65 86L74 81',hh,1.5);
 if(gear==='mask')a+=P('M32 60L48 57 60 64 72 57 88 60 82 80 60 91 38 80Z',shadow)+L('M41 68L60 74 79 68M47 77L60 81 73 77',cl,2);
 if(gear==='sunglasses')a+=P('M30 45L56 47 60 50 64 47 90 45 86 59 67 60 60 55 53 60 34 59Z',deep)+L('M36 49L51 51M70 51L84 49',accent,1.5);
 if(gear==='visor')a+=P('M30 44H91L87 59H34Z',deep)+L('M36 50H84',accent,3);
 if(gear==='paint')a+=P('M34 47L45 43 55 54 45 68Z M65 54L75 43 86 47 75 68Z',mix(accent,'#ab3546',.5),'none')+E(60,66,5,4,'#be494b')+L('M44 73Q60 87 78 69','#a43f50',3);
 if(gear==='shield')a+=P('M86 70L113 78 117 100 101 119 84 106Z',coat)+L('M101 80V109M91 93H111',accent,2);
 if(clothes==='kimono')a+=P('M38 91L74 120H56L31 98Z',accent)+P('M83 91L47 120H61L90 98Z',cl);
 if(clothes==='android')a+=R(50,103,20,6,cs)+R(54,105,12,2,accent);
 if(n==='メイジ')a+=P('M42 91L78 91 77 97 57 100 38 116 29 111 49 96Z','#b3353c');
 if(expression==='pain')a+=L('M35 62L43 64M77 63L85 60',ss,2);
 if(expression==='sad')a+=E(80,61,1.5,3,'#c5e9f5');
 if(clothes==='orb')for(const [x,y] of [[15,30],[104,32],[104,80]])a+=E(x,y,7,7,hm)+E(x,y,5,5,accent)+E(x-1,y-2,2,2,'#fff');
 }
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">'+a+'</svg>');
}

return {supportingNames,supportingPortrait};
})();
modules["docs/v1.7/v1.4/pixel-art.js"]=(function(){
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
function pixelFrame(name,d,step,palette){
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

return {pixelFrame};
})();
modules["docs/v1.7/v1.5/cast-art.js"]=(function(){
const {supportingPortrait}=modules["docs/v1.7/v1.5/supporting-portraits.js"];
const {pixelFrame}=modules["docs/v1.7/v1.4/pixel-art.js"];
/* V1.4 provisional cast art. Original MAGE assets remain unchanged. */
const palettes={
 'メイジ':['#d8dbe9','#75849b','#252e45','#df4548','human'],
 'レイン':['#429bd8','#173e78','#dae9ed','#74ddf5','long'],
 'ロザ':['#262333','#635467','#303038','#c8a774','sword'],
 '那由多':['#c53229','#f77b4b','#8c252b','#ffd18c','fox'],
 'パッツェ':['#76bce9','#3178af','#e3f5e9','#73dcca','long'],
 'ジェシカ':['#8299ad','#354c60','#43596c','#ff754c','robot'],
 'アンジェ':['#a5d8d8','#46757e','#d2e4dd','#a6f5ce','long'],
 'ヘルオル':['#f37338','#672b25','#453039','#ffae66','gun'],
 'アルゲノン':['#b7adaf','#5c536f','#40364f','#d3abf4','orb'],
 'タチバナ':['#ded1bf','#7b756f','#585f67','#e6c698','human'],
 'ニナ':['#b4bbdf','#666487','#454260','#f1b7d4','long'],
 'ジオ':['#71665b','#393542','#716352','#dfd0aa','human'],
 'ナナシ':['#463d58','#24283b','#4f5360','#a7baff','human'],
 'ピエロ':['#e1d4bd','#ab4655','#663b66','#f5b15a','human'],
 '空絶のカクリ':['#5b7289','#283b51','#4b657c','#d9e7eb','robot'],
 'ＣＡＧＥ':['#8f9eac','#2e4152','#4b566b','#fbb45d','robot'],
 'コロ':['#b18c61','#634938','#d6b887','#fff1d4','dog'],
 'メイ':['#9eacb7','#485566','#b9c5c6','#78e2e4','dog'],
 'ヒルダ':['#887364','#423747','#5f5c70','#e7bc8c','long'],
 '監視兵':['#586677','#263240','#46596c','#e0a665','robot'],
 'ネームレス':['#565f70','#2e3646','#555968','#ed8156','robot'],
 '六幹部':['#67516d','#372e4a','#55435d','#d2b7ff','human'],
 '巨大魔法機械':['#8e737f','#42354a','#675766','#f9ab72','robot'],
 '改造機体':['#576b7f','#283847','#465366','#e85e58','robot']
};
Object.assign(palettes,{
 'クリーチャー':['#806e50','#3a3430','#7a6850','#d5c071','beast'],
 '侵入体':['#747d9c','#282a48','#605681','#9df7ed','robot'],
 '追手':['#5b6473','#272b3a','#42434a','#f2c27b','sword'],
 'サイボーグ':['#8e9c9c','#35424a','#59676e','#ffb37b','robot'],
 '追撃隊':['#76604f','#33323a','#605347','#ffa775','gun'],
 '先遣隊':['#546877','#242d3e','#486075','#d4ebff','gun'],
 '拷問者':['#4b3a33','#221b24','#5b4345','#b88c71','human'],
 '敵':['#706478','#33263d','#634f65','#ddbdff','sword'],
 '諮問官':['#6c8491','#343c4c','#485972','#b5e1e2','human'],
 '議長席':['#c9c2b5','#504a46','#49515e','#e2d4a8','human'],
 '社会的責任担当':['#705c46','#423944','#505d65','#d9ae87','human'],
 'ウェイン':['#367bc3','#253951','#41576b','#b4daef','human'],
 '四谷':['#e6c56a','#5a493d','#e4e3d8','#a7c9df','long'],
 'タトール':['#887963','#383c36','#555d4d','#d3c5a4','human'],
 'バルバラッド':['#a2927a','#534b43','#647078','#bfd5dc','human'],
 'ローブの人影':['#a8a8bd','#424254','#57536a','#c6bddd','hood'],
 '武人':['#505062','#252735','#5e607b','#d5c6a5','sword'],
 '幹部1':['#876054','#3c2733','#6a4151','#e8ad75','gun'],
 '幹部2':['#75939a','#303c54','#3e616a','#b0eaf0','robot'],
 '幹部3':['#b3a4be','#5f536f','#655076','#e3c3fc','orb'],
 '幹部4':['#d1ad7f','#68573c','#7a6950','#f1c27b','hood'],
 '幹部5':['#b27e6f','#4d333e','#79484f','#ffc8b7','long']
});
const fallback=['#827487','#40394f','#596373','#d4b99b','human'];
const p=n=>palettes[n]||fallback;
const xml=s=>String(s).replace(/[<>&"']/g,'');
const svg=(w,h,s)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>';
const url=s=>'data:image/svg+xml,'+encodeURIComponent(s);
const path=(d,f,stroke='#171825',sw=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+sw+'" stroke-linejoin="round"/>';
const rect=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
const ellipse=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
function frame(n,d=0,step=0){
 if(n!=='メイジ'&&n!=='ナナシ'&&n!=='ネームレス')return pixelFrame(n,d,step,p(n));
 const [hair,shadow,coat,accent,kind]=p(n),side=d===2||d===6,back=d>=3&&d<=5,flip=d>=5,ox=side?3:0;
 let a=ellipse(20,53,13,2,'#10111c66');
 if(kind==='beast'){a+=path('M3 33L7 21 18 24 26 16 37 21 36 32 30 36 33 49 25 51 20 38 15 39 10 51 3 50 8 37Z',coat)+path('M24 20L24 9 30 17 38 12 37 25Z',hair)+rect(31,22,4,2,accent)+path('M9 26L4 16 2 23 5 32Z',shadow);return a} if(kind==='dog'){a+=path('M5 33L10 26 26 26 32 35 34 46 26 48 23 39 15 39 13 49 7 49 7 39Z',coat)+path('M24 23L25 14 32 18 37 15 37 31 32 36 22 30Z',hair)+rect(28,24,2,2,'#161927')+rect(35,28,3,2,shadow)+path('M7 33Q1 25 2 22L6 25 12 33Z',shadow);return a}
 if(kind==='fox')a+=path('M18 43Q1 50 2 24L9 33 8 18Q17 27 20 39Z',hair)+path('M3 26L8 31 8 21 13 31 9 35Z','#ffe0a5','none');
 if(kind==='long')a+=path('M10 10Q3 24 5 40L11 35 13 42 26 35 31 41 34 25 29 9Z',shadow)+path('M9 16L7 35 12 31 13 37 17 28 27 34 29 18Z',hair,'none');
 const leg=step?2:0;
 for(const i of [-1,1]){const x=20+i*(side?3:5),y=step&&i===(step===2?-1:1)?leg:0;a+=path('M'+(x-4)+' 37L'+(x+4)+' 37 '+(x+3)+' '+(50-y)+' '+(x+5)+' '+(52-y)+' '+(x-5)+' '+(52-y)+'Z',shadow)+rect(x-2,40,3,8-y,'#626479')+rect(x-3,50-y,6,1,accent)}
 a+=path('M12 21L27 21 33 29 29 34 31 43 23 42 20 36 16 43 8 43 12 32 7 28Z',coat)+path('M12 23L18 26 16 35 10 40 13 29Z',accent,'none',0)+path('M24 24L29 28 26 32 29 39 24 37Z',shadow,'none',0)+rect(12,33,16,2,shadow)+rect(18,32,5,4,accent)+rect(19,33,3,2,'#fff1cd');
 a+=path('M8 26L5 32 8 37 12 34 12 26Z',coat)+path('M28 25L34 28 35 36 30 39 27 34Z',coat)+rect(7,35,4,3,'#d9a47e')+rect(30,36,4,3,'#d9a47e');
 if(n==='レイン'||kind==='gun')a+=path('M24 30L38 28 39 32 30 34 30 38 26 37Z','#36445e')+rect(29,30,8,1,accent);
 if(kind==='sword')a+=path('M24 38L37 19 39 19 38 25 27 40Z','#d1e2e7')+rect(25,35,5,2,accent);
 if(kind==='hood')a+=path('M5 25L12 6 20 2 29 7 35 24 29 32 10 32Z',coat); if(kind==='orb')for(const [x,y] of [[5,12],[34,14],[36,43]])a+=ellipse(x,y,3,3,accent)+ellipse(x-1,y-1,1,1,'#fff');
 if(n==='ジェシカ'){a+=path('M7 12L12 5 28 5 34 12 34 22 28 26 12 26 7 22Z',hair)+path('M4 23L13 24 13 40 8 43 3 39Z M27 24L36 22 38 38 32 43 27 37Z',coat)+rect(11,11,18,9,shadow)+ellipse(20,15,5,4,accent)+ellipse(19,14,2,1,'#fff1ce')+rect(14,21,12,2,shadow)} else if(kind==='robot'){a+=path('M10 9L15 6 26 6 31 10 32 19 27 23 13 23 8 18Z',hair)+rect(12,12,16,7,shadow)+rect(15,14,10,2,accent)+rect(19,12,2,6,accent)+rect(13,21,14,2,'#253348');}
 else {if(kind==='fox')a+=path('M10 14L8 2 17 9 24 9 32 2 30 15Z',hair)+path('M10 5L14 10 11 11Z M29 5L26 10 29 11Z',accent,'none');
 a+=path('M9 13L11 8 18 5 26 7 31 12 30 20 26 24 14 23 9 20Z',hair);
 if(!back){a+=path('M13 '+(12)+'L'+(26+ox)+' 12 '+(28+ox)+' 18 24 23 15 22 12 18Z','#efc49d','none')+rect(14+ox,20,10,2,'#c38b70');if(!side)a+=rect(15,15,2,3,'#252539');a+=rect(23+ox,15,2,3,'#252539')+rect(23+ox,15,1,1,accent)+rect(19+ox,20,3,1,'#a46b5c')}
 a+=path('M9 15L12 8 18 5 27 7 31 13 28 15 23 11 19 15 20 11 14 17 11 21Z',hair,'none')+path('M12 11L18 7 25 8 20 9 16 13 17 10Z',shadow,'none');}
 if(kind==='hood')a+=path('M8 17L11 7 20 3 29 8 32 19 27 12 14 12 11 22Z',coat)+path('M13 15L27 15 25 22 16 22Z',shadow)+rect(17,17,2,1,accent)+rect(23,17,2,1,accent); a+=rect(14,24,12,2,accent)+rect(15,27,2,5,shadow)+rect(23,27,2,5,shadow)+rect(18,29,3,2,accent);
 if(n==='ヘルオル')a='<g transform="translate(-2 -3) scale(1.1 1.06)">'+a+'</g>'; if(n==='那由多')a='<g transform="translate(3 6) scale(.85 .89)">'+a+'</g>'; return flip?'<g transform="translate(40 0) scale(-1 1)">'+a+'</g>':a;
}
const cache=new Map();
function spriteUrl(n,step=0){const k=n+'|'+step;if(!cache.has(k))cache.set(k,url(svg(160,112,Array.from({length:8},(_,d)=>'<g transform="translate('+(d%4*40)+' '+Math.floor(d/4)*56+')"><svg width="40" height="56" viewBox="0 0 40 56">'+frame(n,d,step)+'</svg></g>').join(''))));return cache.get(k)}
function graphics(n){return {mode:'layered',width:40,height:56,columns:4,rows:2,order:['cast'],layers:{cast:spriteUrl(n)}}}
const referencePortraitColors={
 'メイジ':['#d8dbe9','#75849b','#252e45','#df4548','human'],
 'レイン':['#393d9d','#262c42','#d4d8e6','#83bfff','long'],
 'ロザ':['#24232c','#565054','#29282e','#ad9380','sword'],
 '那由多':['#a93632','#29252f','#a83b36','#e6b18b','fox'],
 'ジェシカ':['#aaa69e','#37373e','#a5a29c','#ff5338','robot'],
 'アンジェ':['#6a9da9','#282d36','#c8c7c2','#a8dce0','long'],
 'パッツェ':['#9193bf','#39344b','#e1d8d7','#6d97fa','long'],
 'ヘルオル':['#bd492e','#252127','#ded9d5','#e7be6b','gun'],
 'アルゲノン':['#c4c1ce','#29243b','#c2bfce','#a36ff6','orb']
};
function portraitUrl(n,expression='neutral'){
 if(n==='社会的責任担当')n='タチバナ';
 const custom=supportingPortrait(n,referencePortraitColors[n]||p(n),expression);if(custom)return custom;
 const [hair,shadow,coat,accent,kind]=p(n);
 const bg='<defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="'+shadow+'"/><stop offset="1" stop-color="#101523"/></linearGradient></defs><rect width="120" height="120" fill="url(#b)"/>';
 let a=path('M12 120L18 89 42 76 79 76 105 90 112 120Z',coat,shadow,2)+path('M32 87L60 113 87 87 75 78 44 78Z',accent,shadow,2);
 if(n==='ジェシカ'){a+=path('M23 31L37 16 82 16 99 32 96 71 81 85 37 85 23 69Z',hair,shadow,3)+rect(31,36,58,29,shadow)+ellipse(60,50,15,10,accent)+ellipse(57,47,5,3,'#fff6d6')+rect(43,74,35,3,shadow)} else if(kind==='robot'){a+=path('M29 28L40 17 82 17 94 30 98 63 84 82 42 82 25 64Z',hair,shadow,3)+rect(33,38,57,27,shadow)+rect(40,46,43,8,accent)+rect(58,40,7,21,accent)+rect(45,73,30,3,accent)}
 else if(kind==='dog'){a+=path('M23 23L47 37 75 37 97 20 96 70 80 91 43 91 25 70Z',hair,shadow,3)+ellipse(45,57,4,5,shadow)+ellipse(78,57,4,5,shadow)+ellipse(61,74,10,6,shadow)}
 else {if(kind==='fox')a+=path('M28 40L20 7 46 24 76 24 101 7 91 42Z',hair,shadow,3)+path('M25 13L40 27 29 31Z M95 13L82 27 92 31Z',accent,'none');
 if(kind==='long')a+=path('M24 26Q10 55 19 96L39 82 83 84 101 98 98 38 80 19Z',hair,shadow,2);
 a+=path('M31 36L46 22 77 24 92 40 87 69 74 85 50 85 33 70Z','#f2c9a8',shadow,2)+path('M32 57L43 68 45 77 51 85 45 83 33 70Z','#c78e77','none')+path('M39 47L52 44 56 48 45 49Z M67 48L73 44 84 47 79 49Z',shadow,'none')+ellipse(48,55,4,6,'#252334')+ellipse(76,55,4,6,'#252334')+ellipse(49,53,1.5,2,accent)+ellipse(77,53,1.5,2,accent)+path('M61 57L58 66 64 67','none','#ad7469',1.3)+path('M52 74Q62 78 71 74','none','#965e56',1.5)+path('M27 49L26 29 42 15 68 13 88 22 96 39 91 50 80 36 67 48 69 33 54 45 57 32 40 50 34 63Z',hair,shadow,2)+path('M36 28L46 19 69 18 58 25 49 31 51 24Z',shadow,'none');}
 a+=rect(0,105,120,15,'#101523dd')+'<text x="60" y="116" font-size="9" font-family="sans-serif" fill="#f8e8cf" text-anchor="middle">'+xml(n)+'</text>';
 return url(svg(120,120,bg+a));
}

return {frame,spriteUrl,graphics,portraitUrl};
})();
modules["docs/v1.7/v1.5/walk-art.js"]=(function(){
// Walking art v3. Separate from battle and portrait art; MAGE uses his existing renderer.
// Source: visually checked character reference gallery and the existing approved scene art.
// Geometry: MAGE-compatible 40x56, 4x2, S SE E NE N NW W SW, 3 gait poses, five layers.
const palettes={"メイジ":["#d8dbe9","#75849b","#252e45","#df4548","human"],"レイン":["#429bd8","#173e78","#dae9ed","#74ddf5","long"],"ロザ":["#262333","#635467","#303038","#c8a774","sword"],"那由多":["#c53229","#f77b4b","#8c252b","#ffd18c","fox"],"パッツェ":["#76bce9","#3178af","#e3f5e9","#73dcca","long"],"ジェシカ":["#8299ad","#354c60","#43596c","#ff754c","robot"],"アンジェ":["#a5d8d8","#46757e","#d2e4dd","#a6f5ce","long"],"ヘルオル":["#f37338","#672b25","#453039","#ffae66","gun"],"アルゲノン":["#b7adaf","#5c536f","#40364f","#d3abf4","orb"],"タチバナ":["#ded1bf","#7b756f","#585f67","#e6c698","human"],"ニナ":["#b4bbdf","#666487","#454260","#f1b7d4","long"],"ジオ":["#71665b","#393542","#716352","#dfd0aa","human"],"ナナシ":["#463d58","#24283b","#4f5360","#a7baff","human"],"ピエロ":["#e1d4bd","#ab4655","#663b66","#f5b15a","human"],"空絶のカクリ":["#5b7289","#283b51","#4b657c","#d9e7eb","robot"],"ＣＡＧＥ":["#8f9eac","#2e4152","#4b566b","#fbb45d","robot"],"コロ":["#b18c61","#634938","#d6b887","#fff1d4","dog"],"メイ":["#9eacb7","#485566","#b9c5c6","#78e2e4","dog"],"ヒルダ":["#887364","#423747","#5f5c70","#e7bc8c","long"],"監視兵":["#586677","#263240","#46596c","#e0a665","robot"],"ネームレス":["#565f70","#2e3646","#555968","#ed8156","robot"],"六幹部":["#67516d","#372e4a","#55435d","#d2b7ff","human"],"巨大魔法機械":["#8e737f","#42354a","#675766","#f9ab72","robot"],"改造機体":["#576b7f","#283847","#465366","#e85e58","robot"],"クリーチャー":["#806e50","#3a3430","#7a6850","#d5c071","beast"],"侵入体":["#747d9c","#282a48","#605681","#9df7ed","robot"],"追手":["#5b6473","#272b3a","#42434a","#f2c27b","sword"],"サイボーグ":["#8e9c9c","#35424a","#59676e","#ffb37b","robot"],"追撃隊":["#76604f","#33323a","#605347","#ffa775","gun"],"先遣隊":["#546877","#242d3e","#486075","#d4ebff","gun"],"拷問者":["#4b3a33","#221b24","#5b4345","#b88c71","human"],"敵":["#706478","#33263d","#634f65","#ddbdff","sword"],"諮問官":["#6c8491","#343c4c","#485972","#b5e1e2","human"],"議長席":["#c9c2b5","#504a46","#49515e","#e2d4a8","human"],"社会的責任担当":["#705c46","#423944","#505d65","#d9ae87","human"],"ウェイン":["#ab9a76","#645142","#41576b","#d8c293","human"],"四谷":["#4a4d55","#222b3d","#687f8d","#dae6f3","human"],"タトール":["#887963","#383c36","#555d4d","#d3c5a4","human"],"バルバラッド":["#a2927a","#534b43","#647078","#bfd5dc","human"],"ローブの人影":["#a8a8bd","#424254","#57536a","#c6bddd","hood"],"武人":["#505062","#252735","#5e607b","#d5c6a5","sword"],"幹部1":["#876054","#3c2733","#6a4151","#e8ad75","gun"],"幹部2":["#75939a","#303c54","#3e616a","#b0eaf0","robot"],"幹部3":["#b3a4be","#5f536f","#655076","#e3c3fc","orb"],"幹部4":["#d1ad7f","#68573c","#7a6950","#f1c27b","hood"],"幹部5":["#b27e6f","#4d333e","#79484f","#ffc8b7","long"]};
const profiles={
 'レイン':{hair:'#393d9d',coat:'#d4d8e6',trim:'#262c42',accent:'#83bfff',cut:'long',dress:'lab',gear:'holster'},
 'ロザ':{hair:'#24232c',coat:'#29282e',trim:'#565054',accent:'#ad9380',cut:'spike',dress:'cloak',gear:'sword'},
 '那由多':{hair:'#a93632',coat:'#a83b36',trim:'#29252f',accent:'#e6b18b',cut:'fox',dress:'kimono',scale:.62},
 'ジェシカ':{hair:'#aaa69e',coat:'#a5a29c',trim:'#37373e',accent:'#ff5338',cut:'heavyrobot',eye:1},
 'アンジェ':{hair:'#6a9da9',coat:'#c8c7c2',trim:'#282d36',accent:'#a8dce0',cut:'long',dress:'android'},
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
const WALK_SPEC=Object.freeze({width:40,height:56,columns:4,rows:2,directionFrames:[0,1,2,3,4,5,6,7],displayWidth:32,displayHeight:45,baseline:23,poses:[1,0,2],layers:['skin','eyes','clothes','hair','accessories']});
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
function walkPixels(name,d=0,step=0){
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
 const build=s.build||0,shoulder=7+build,hip=side?3:5,hx=cx+(side?4:diag?2:0),faceY=hy+10,long=cut==='long'||cut==='hood',longCoat=['lab','cloak','orbcoat','coat'].includes(dress);
 use('hair');
 if(cut==='fox'){
 P([[16,44],[6,46],[1,37],[2,26],[6,30],[5,18],[9,20],[14,30],[19,38]],hair[0]);P([[15,42],[7,44],[3,36],[4,28],[8,33],[7,22],[12,29],[16,39]],hair[2]);P([[4,28],[8,33],[7,22],[12,29],[10,34],[6,36]],accent[3]);
 }
 if(long){P([[hx-10,hy+6],[hx+7,hy+3],[hx+12,hy+13],[hx+11,hy+30],[hx+13+q,hy+38],[hx+5,hy+35],[hx+2,hy+41],[hx-5,hy+36],[hx-10+q,hy+39],[hx-13,hy+30],[hx-10,hy+19]],hair[0]);P([[hx-9,hy+8],[hx+7,hy+5],[hx+10,hy+16],[hx+9,hy+29],[hx+10+q,hy+35],[hx+4,hy+32],[hx+1,hy+38],[hx-5,hy+34],[hx-9+q,hy+36],[hx-11,hy+29]],hair[1]);for(let i=0;i<5;i++)L(hx-8+i*4,hy+14,hx-9+i*4+q,hy+30+(i%2)*5,hair[i%2?2:3],1)}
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
 // Hand-placed cloth folds and character-specific trim, at native resolution.
 use('clothes');
 if(name==='レイン'){if(back){L(cx-6,25,cx-8+q,43,cloth[3]);L(cx+6,25,cx+8+q,43,cloth[1]);R(cx-2,26,4,2,trim[1])}else{R(cx-5,30,2,5,cloth[4]);R(cx+4,31,2,3,cloth[1]);D(cx+4,27,accent[4]);}}
 if(name==='ロザ'){L(cx-8,28,cx-10+q,45,cloth[2]);L(cx+7,29,cx+10+q,46,trim[1]);if(!back){R(cx-5,33,10,1,trim[2]);R(cx-4,36,8,1,trim[0]);D(cx-3,33,metal[3]);D(cx+3,36,metal[2])}}
 if(name==='那由多'){for(const [x,y] of [[14,26],[25,28],[17,39],[23,42]]){D(x,y,accent[4]);D(x-1,y+1,accent[2]);D(x+1,y+1,accent[2]);}R(cx-4,32,8,2,trim[1]);R(cx-2,32,4,1,accent[3]);}
 if(name==='パッツェ'||name==='アンジェ'){R(cx-4,30,8,1,cloth[4]);D(cx-5,29,accent[3]);D(cx+5,29,accent[3]);R(cx-3,35,6,2,trim[0]);D(cx,35,accent[4]);}
 if(name==='ヘルオル'&&!back){D(cx-5,25,accent[4]);D(cx+5,25,accent[3]);R(cx+3,28,4,1,accent[2]);}
 use('accessories');
 if(name==='レイン'||name==='パッツェ'||name==='アンジェ'){R(hx+6,hy+7,2,4,trim[0]);D(hx+6,hy+8,accent[3]);if(name==='パッツェ')E(hx-7,hy+8,2,2,accent[2]);}
 if(gear==='glasses'&&!back){R(hx-5,hy+10,11,3,trim[0]);R(hx-4,hy+10,3,1,metal[2]);R(hx+2,hy+10,3,1,metal[2]);D(hx,hy+10,accent[2])}
 if(gear==='sword'){L(cx-6,40,cx+12,18,ink,3);L(cx-5,39,cx+12,18,metal[1],2);L(cx+8,23,cx+13,17,metal[3]);R(cx+8,23,6,2,trim[2]);D(cx+12,18,accent[3]);}
 if(gear==='holster'){R(cx+5,32,5,9,trim[0]);R(cx+6,33,3,5,metal[1]);R(cx+6,33,3,1,metal[3]);}
 if(gear==='rifle'){L(cx+2,33,cx+16,29,ink,4);L(cx+3,32,cx+16,28,metal[2],2);R(cx+8,33,3,4,trim[0]);}
 if(gear==='bag'){R(cx-9,31,5,8,trim[0]);R(cx-8,32,3,6,accent[1]);L(cx-5,33,cx+5,22,trim[2]);}
 if(gear==='orb'){for(const [x,y] of [[5,16],[34,18],[35,41]]){E(x,y,3,3,accent[0]);E(x,y,2,2,accent[2]);D(x-1,y-1,accent[4]);}}
 return result(flip,s.scale||1);
}
const cache=new Map();
function framePaths(pixels,layer){
 const colors=new Map();for(let y=0;y<H;y++){const row=pixels[y];for(let x=0;x<W;){const v=row[x];if(!v||layer&&v[1]!==layer){x++;continue}const c=v[0];let j=x+1;while(j<W&&row[j]?.[0]===c&&(!layer||row[j][1]===layer))j++;colors.set(c,(colors.get(c)||'')+'M'+x+' '+y+'h'+(j-x)+'v1h-'+(j-x)+'z');x=j}}
 return [...colors].map(([c,d])=>'<path fill="'+c+'" d="'+d+'"/>').join('');
}
function asset(name,step,layer){
 const key=name+'|'+step+'|'+(layer||'all');if(cache.has(key))return cache.get(key);
 const frames=Array.from({length:8},(_,d)=>'<g transform="translate('+(d%4*W)+' '+Math.floor(d/4)*H+')">'+framePaths(walkPixels(name,d,step),layer)+'</g>').join('');
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="160" height="112" viewBox="0 0 160 112" shape-rendering="crispEdges">'+frames+'</svg>';
 const url='data:image/svg+xml,'+encodeURIComponent(svg);cache.set(key,url);return url;
}
function fieldSpriteUrl(name,step=0){return asset(name,step,null)}
// Standalone frame for dialogue and image elements. Never pass an 8-way atlas as a portrait.
function fieldFrameUrl(name,direction=0,step=0){
 const d=((Math.trunc(direction)||0)%8+8)%8,key='single|'+name+'|'+d+'|'+step;
 if(cache.has(key))return cache.get(key);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" shape-rendering="crispEdges">'+framePaths(walkPixels(name,d,step),null)+'</svg>';
 const url='data:image/svg+xml,'+encodeURIComponent(svg);cache.set(key,url);return url;
}
function fieldGraphics(name,step=0){return {mode:'layered',width:W,height:H,columns:4,rows:2,directionFrames:WALK_SPEC.directionFrames,order:WALK_SPEC.layers,layers:Object.fromEntries(WALK_SPEC.layers.map(l=>[l,asset(name,step,l)]))}}
const walkNames=Object.keys(palettes).filter(n=>n!=='メイジ');

return {WALK_SPEC,walkPixels,fieldSpriteUrl,fieldFrameUrl,fieldGraphics,walkNames};
})();
modules["docs/v1.7/v1.5/scene-art.js"]=(function(){
const {portraitUrl}=modules["docs/v1.7/v1.5/cast-art.js"];
const {fieldSpriteUrl,walkPixels,WALK_SPEC}=modules["docs/v1.7/v1.5/walk-art.js"];
// Standing illustrations and battle art are separate from the walking renderer.
const costumes={
'四谷':['#e4e3d8','#5a493d','#a7c9df','lab',.98],
'ウェイン':['#41576b','#253951','#b4daef','coat',1],
'メイジ':['#293348','#77849b','#bd373d','coat',1],
'レイン':['#d4d8e6','#30354d','#83bfff','lab',1],
'ロザ':['#29282e','#565054','#ad9380','cloak',1.05],
'那由多':['#a83b36','#29252f','#e6b18b','kimono',.62],
'ジェシカ':['#a5a29c','#37373e','#ff5338','robot',1.12],
'アンジェ':['#c8c7c2','#282d36','#a8dce0','android',.98],
'パッツェ':['#e1d8d7','#39344b','#6d97fa','android',.84],
'ヘルオル':['#ded9d5','#252127','#e7be6b','suit',1.08],
'アルゲノン':['#c2bfce','#29243b','#a36ff6','orb',1.03],
'タチバナ':['#585f67','#7b756f','#e6c698','coat',1],
'ニナ':['#454260','#666487','#f1b7d4','coat',.88],
'ジオ':['#716352','#393542','#dfd0aa','explorer',1],
'ピエロ':['#663b66','#ab4655','#f5b15a','jester',1],
'諮問官':['#485972','#343c4c','#b5e1e2','suit',1],
'議長席':['#49515e','#504a46','#e2d4a8','suit',1.04],
'拷問者':['#5b4345','#221b24','#b88c71','armor',1.1]
};
const alias=n=>n==='社会的責任担当'?'タチバナ':n;
const ink='#1b202a',mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const P=(d,f,s=ink,w=1.25)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const R=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';
const E=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
const L=(d,c,w=1.2)=>P(d,'none',c,w);
const url=s=>'data:image/svg+xml,'+encodeURIComponent(s);
function expressionFor(name,text){
 if(!name||name==='ジェシカ')return 'neutral';
 const t=String(text||'');
 if(/痛[いむっ]|ぐっ|ぐあ|うぐ|苦し|息が|傷が/.test(t))return 'pain';
 if(/許さ|ふざけ|黙れ|やめろ|殺す|くそ|畜生|テメ|てめ/.test(t))return 'anger';
 if(/まさか|なっ[！？!?]|え[っ！？!?]|そんな[！？!?]|なんだと|どういう/.test(t))return 'surprise';
 if(/ありがとう|ありがと|ふふ|はは|よかった|嬉し|おかえり|おめでとう/.test(t))return 'smile';
 if(/ごめん|すま[なん]|さよなら|悲し|寂し|もう会え|失っ/.test(t))return 'sad';
 return 'neutral';
}
const standingCache=new Map();
function standingUrl(name,expression='neutral'){
 const n=alias(name),key=n+'|'+expression;if(standingCache.has(key))return standingCache.get(key);
 const [coat,trim,accent,style,scale]=costumes[n]||['#566071','#353b4c','#c7ad8c','coat',1],hi=mix(coat,'#fff3e0',.32),lo=mix(coat,ink,.48),light=mix(trim,'#eee8dc',.30);
 let a=E(60,176,32,4,'#10152066');
 if(style==='kimono')a+=P('M43 100Q15 124 17 93Q4 104 10 135Q19 155 47 143Z','#a93632')+P('M16 103Q9 112 14 128L25 119Z','#f2cfab','none');
 if(['lab','coat','cloak','orb','explorer','jester'].includes(style))a+=P('M38 54L82 54 95 113 106 154 75 149 60 136 45 151 14 154 25 113Z',lo)+P('M37 60L49 78 39 133 24 148 30 111Z',coat,'none')+P('M83 60L71 78 81 133 96 148 90 111Z',coat,'none')+L('M31 114L23 146M89 114L97 146',hi,2);
 for(const side of [-1,1]){const x=60+side*13;a+=P('M'+(x-10)+' 106H'+(x+10)+'L'+(x+9)+' 137 '+(x+7)+' 163 '+(x+14)+' 170 '+(x+12)+' 176H'+(x-11)+'V169L'+(x-7)+' 160 '+(x-8)+' 138Z',trim)+P('M'+(x-7)+' 110H'+(x-1)+'L'+(x-2)+' 143 '+(x-4)+' 160H'+(x-7)+'Z',light,'none')+P('M'+(x-8)+' 158H'+(x+8)+'L'+(x+14)+' 169V174H'+(x-10)+'Z',ink)+L('M'+(x-7)+' 169H'+(x+10),light,2);}
 if(style==='robot'){
 a+=P('M17 63L36 51H84L103 63 107 104 89 120H31L13 104Z',coat)+P('M33 66L46 58H74L87 66 83 99H37Z',hi)+P('M39 97H81L75 113H45Z',trim);
 for(const x of [7,88])a+=P('M'+x+' 61L'+(x+24)+' 65 '+(x+26)+' 98 '+(x+21)+' 128H'+(x+3)+'L'+(x-2)+' 99Z',coat)+R(x+3,74,17,5,hi)+R(x+3,105,17,7,trim);
 a+=R(49,83,22,4,accent);
 }else{
 for(const side of [-1,1]){const x=60+side*27;a+=P('M'+(x-9)+' 57L'+(x+9)+' 60 '+(x+13)+' 85 '+(x+10)+' 107 '+(x+5)+' 121 '+(x-5)+' 121 '+(x-10)+' 108 '+(x-12)+' 86Z',coat)+L('M'+(x-6)+' 63L'+(x-7)+' 89 '+(x-5)+' 105',hi,2)+P('M'+(x-6)+' 103H'+(x+7)+'V117L'+(x+3)+' 124H'+(x-4)+'Z',trim)+L('M'+(x-3)+' 120H'+(x+4),light);}
 a+=P('M34 57L47 49H73L86 57 83 83 76 101 83 119 60 127 37 119 44 101 37 83Z',coat)+P('M38 60L48 54 57 67 51 98 42 115 38 114 46 101 41 81Z',hi,'none')+P('M66 68L73 54 83 60 79 84 73 101 79 116 65 120Z',lo,'none');
 if(style==='lab'||style==='suit'||style==='orb'){a+=P('M47 51L60 69 73 51 69 99H51Z',trim)+P('M40 54L53 72 48 88 39 67Z M80 54L67 72 72 88 81 67Z',hi)+L('M60 72V109',lo,2)+R(70,80,9,5,trim)+R(71,81,6,1,accent);if(style==='suit')a+=P('M56 65L60 62 64 65 62 73 65 95 60 100 55 95 58 73Z',accent)}
 else if(style==='kimono'){a+=P('M40 57L76 96 66 100 35 68Z',trim)+P('M80 57L48 94 43 87 72 55Z',hi)+P('M39 96H81V107H39Z',trim)+R(42,98,36,2,accent)+P('M43 109L78 109 86 159 34 159Z',coat)+L('M60 113L56 156M70 114L77 156',lo,3);for(const [x,y] of [[46,120],[68,135],[43,147],[76,151]])a+=E(x,y,3,2,accent)+E(x-3,y-2,2,2,hi)}
 else if(style==='android'||style==='armor'){a+=P('M42 64L78 64 82 85 70 97H50L38 85Z',trim)+P('M45 67H75L77 83 67 91H53L43 83Z',hi)+R(56,75,8,11,accent)+R(58,76,4,7,'#e5f7ff');}
 else a+=L('M43 60L76 97',trim,5)+R(55,84,12,3,accent);
 if(style!=='kimono'){a+=P('M40 103H80L82 111H38Z',trim)+R(54,104,12,7,accent)+R(57,106,6,3,ink);}
 }
 if(n==='ロザ'){a+=P('M25 139L93 47 98 51 33 144Z',ink)+P('M29 138L94 50 95 54 34 139Z','#8495a4')+R(79,65,13,4,accent);}
 if(n==='レイン'){a+=P('M75 101L113 87 117 91 110 96 89 106 86 114 79 114Z',trim)+L('M80 102L113 91','#c8d7e1',2)+R(88,101,6,6,ink);}
 if(n==='メイジ')a+=P('M40 55L79 55 76 62 58 65 37 86 29 80 50 63Z','#bd373d')+L('M44 58L72 58','#f0786b',2);
 if(style==='orb')for(const [x,y] of [[15,55],[105,68],[101,137]])a+=E(x,y,7,7,ink)+E(x,y,5,5,accent)+E(x-1,y-2,2,2,'#f9e9ff');
 // Reuse the head artwork for consistency; crop the portrait's shoulders/background.
 const face=decodeURIComponent(portraitUrl(n,expression).split(',').slice(1).join(','));
 const body=face.slice(face.indexOf('>')+1,face.lastIndexOf('</svg>'));
 const cut=body.replace(/<defs>[\s\S]*?<\/defs>/,'').replace(/<rect width="120" height="120" fill="url\(#(?:bg|b)\)"\/>/,'').replace(/<path d="M-?\d+ 0L-?\d+ 120"[^>]*\/>/g,'').replace(/<text[\s\S]*?<\/text>/g,'');
 a+='<svg x="32" y="1" width="56" height="65" viewBox="12 0 96 96" overflow="hidden">'+cut+'</svg>';
 const out=url('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="184" viewBox="0 0 120 184"><g transform="translate('+(60*(1-scale))+' '+(176*(1-scale))+') scale('+scale+')">'+a+'</g></svg>');
 standingCache.set(key,out);return out;
}
const cache=new Map();
function battleGraphics(name,pose=0){
 const n=alias(name),key=n+'|'+pose;if(cache.has(key))return cache.get(key);
 const base=fieldSpriteUrl(n,pose),raw=decodeURIComponent(base.slice(base.indexOf(',')+1)),end=raw.lastIndexOf('</svg>');let gear='';
 for(let d=0;d<8;d++){const x=d%4*40,y=Math.floor(d/4)*56,back=d>=3&&d<=5,flip=d>=5;
 if(n==='レイン')gear+='<g transform="translate('+x+' '+y+')'+(flip?' translate(40 0) scale(-1 1)':'')+'">'+P(back?'M12 27L30 17 33 19 16 31Z':'M20 31L37 25 39 27 36 31 28 33 26 37 22 36Z','#29374a',ink,.7)+L(back?'M14 27L30 18':'M23 31L37 27','#9bc8ef',1.2)+'</g>';
 if(n==='ロザ'&&pose)gear+='<g transform="translate('+x+' '+y+')'+(flip?' translate(40 0) scale(-1 1)':'')+'">'+P('M25 35L36 15 38 16 36 21 28 38Z','#d6dfe3',ink,.7)+R(23,34,7,2,'#ab927c')+'</g>';
 if(n==='那由多'&&pose)gear+='<g transform="translate('+x+' '+y+') translate(7.6 19.76) scale(.62)">'+P('M32 33Q26 26 34 22Q33 28 38 29Q40 35 34 37Z','#f47838','#763b37',.7)+P('M33 34Q31 30 35 28Q38 33 33 34Z','#ffe5a3','none')+'</g>';
 }
 const out={mode:'layered',width:40,height:56,columns:4,rows:2,directionFrames:WALK_SPEC.directionFrames,order:['cast'],layers:{cast:url(raw.slice(0,end)+gear+raw.slice(end))}};cache.set(key,out);return out;
}

return {expressionFor,standingUrl,battleGraphics};
})();
modules["docs/v1.7/v1.5/event-sprites.js"]=(function(){




// Approved 2026-12-13. 4 columns × 2 rows, 160 × 184 px per cell.
// Transparent derivatives; all source frames retain the original design.
const urls={'メイジ':'./story-assets/event-mage.webp','レイン':'./rain-bun/idle8.webp','ロザ':'./story-assets/event-roza.webp','那由多':'./story-assets/event-nayuta.webp'};
const images=new Map();
const phases={'メイジ':0,'レイン':390,'ロザ':770,'那由多':1150};
const eventNames=Object.keys(urls);
function hasEventSprite(n){return Object.prototype.hasOwnProperty.call(urls,n)}
function eventSpriteAsset(n){if(!hasEventSprite(n))return null;if(!images.has(n)){const im=new Image();im.decoding='async';im.src=new URL(urls[n],location.href).href;images.set(n,im);}return images.get(n);}
function warmEventSprites(names=[]){for(const n of names)eventSpriteAsset(n);}
function idleFrame(n,t=0){
 const phase=((Math.max(0,t)+phases[n])%2440);
 // Eight unique frames with a short neutral hold. No animation state shared across actors.
 return Math.min(7,Math.floor(Math.max(0,phase-1000)/180));
}
function paintEventSprite(ctx,n,x,y,w,h,t=0,flip=1){
 const im=eventSpriteAsset(n);if(!im?.complete||im.naturalWidth!==640||im.naturalHeight!==368)return false;
 const f=idleFrame(n,t),s=Math.min(w/160,h/184),dw=160*s,dh=n==='メイジ'?Math.min(h,dw*184/160*(1.06/.89)):184*s;
 ctx.save();ctx.translate(x+w/2,y+h);ctx.scale(flip<0?-1:1,1);ctx.imageSmoothingEnabled=false;
 ctx.drawImage(im,f%4*160,Math.floor(f/4)*184,160,184,-dw/2,-dh,dw,dh);ctx.restore();return true;
}

return {eventNames,hasEventSprite,warmEventSprites,eventSpriteAsset,idleFrame,paintEventSprite};
})();
modules["docs/v1.7/v1.5/rain-drawgun-motion.js"]=(function(){

const DRAW_GUN_MS=560;
let image;
function warmDrawGun(){if(!image){image=new Image();image.decoding='async';image.src=new URL('./story-assets/event-rain-drawgun.png',location.href).href;}return image;}
function drawGunFrame(elapsed){return Math.min(3,Math.max(0,Math.floor(elapsed/140)));}
function paintDrawGun(ctx,x,y,w,h,frame){
 warmDrawGun();if(!image?.complete||image.naturalWidth!==640||image.naturalHeight!==184)return false;
 const k=Math.min(w/160,h/184),left=x+(w-160*k)/2,top=y+h-184*k;
 const art=window.GedouRainSidearm;
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(art&&frame===3){
  // Keep her authored pose; replace the old outline of the prop only.
  ctx.drawImage(image,160*frame+33,0,127,184,left+33*k,top,127*k,184*k);
  art.draw(ctx,left+5*k,top+55*k,1.02*k,Math.PI);
  ctx.fillStyle='#444b61';ctx.fillRect(left+28*k,top+58*k,6*k,5*k);
 }else ctx.drawImage(image,160*frame,0,160,184,left,top,160*k,184*k);
 ctx.restore();return true;
}

return {DRAW_GUN_MS,warmDrawGun,drawGunFrame,paintDrawGun};
})();
modules["docs/v1.7/v1.5/ange-art.js"]=(function(){
// Source: 山上ラボの九人、記念写真.png. Original remains on Drive. Temporary manually masked upper body.
const __default = 'data:image/webp;base64,UklGRiobAABXRUJQVlA4WAoAAAAQAAAAqQAAmgAAQUxQSLMHAAABsIVt2zG72f3MsmPbtv2bQW3btm3Hqm0Hte02tpOFZBkz970RHJ133vfbjogJQIBt/4i0tjcO0PYbOcyw76z85i3y8/Pzc2PYv+0dFcwAINaoVe9/H3zV9MefmD59+ox7T/7/5MmTJw9tXWjYp0UBMwCFY04+b8bLH67bWkmJpBqKN2/evHnT1688cPa0Ad2bZABmoTMDMjsc9sC3pRVx/bkN5Ru++mD2dYe2ACxkZoA1HnbpKxsaJIl774/71d6JuvUPjs4DLFRmQGbnqdO/3i2JpP5skpRU/c0lXdJgFiID0Gjk+W+uq5dIJZ2Udr1yUjvAQmMGpLX6273fl0ki5SalbfP/VgRYUAyIdTrh6d9rJFLuUqr79cZeMVhIkD/k1Be3UiLlNqU9r00tBCwQBvS/8YvihESlIJVYdkOvGMJoyP3bK5WSqNSktOfVqYVBMBSc+mO9SKUulVh2facQoMvVqyQqpUmVXp3nO0Na37m7RaU89ccRGX4zZP7/jQpRHqQ+GAbzGRof/S1F+bFmYUeYv6zzzWspX1LFlxfB/GRIn/B0ifwhauXhaX4yND7+4wZRHiXf6Q/zUqtL1kmUV1R+VQ7MP7FBs7bKu9SnQ7xjyJ7yVo3oofKrsmG+afeKSPmX+nSwf/p9LspL5VfmwDfTNvpJ1KeDYZ45rsRb5VfmwPxygq9EfTrYKzHLvbXWX2VnxeBNM6DJU6J8zWfawXwB5Pc//Ud/UWv/74+8UTd9tiMub1O1N2XDvNBiyu1fVsrr1DvdvWAY8lqVRPpt2wkxeLHgv69Uy/eJ2Y1hPgAGPlPlOeqrwX4wQ89b1/uu9IJMmAdgjbod9WnCa6Kebu6DJsOOfeT9lRX03dJuPuj84JYGeZ9a9Q8fZPztgzjpv61TfACbuDSuABzsBcQmvR/3X9VVmTAPWGzKMtFvkmbk+wGFN5SLvptT5AUYBnzoO+r9nn6AZZ24UfTcbyP9YIZBH0YhM0NsyJxt8nvq2d4AGh3yTq289/uo1DEzw965LQbdupLy3w9DU8QMe2cUdRtxzC3Pf7JH/qeeb5MKZgAsv8vYQ6+ZvvTHHbWS6D9per57ZkB6jymnPvD275trEpJEKogznDMDsnuc8dbG0gbtTZIK5EzHzIDCCde9s1OSSFIBTTyY55IBKJxw54/VEkmFlSo9Iw0ux9r+/Y4fqiVSwaW+GgZzJ9b+mGdXVEukwkvV3pnvjtm4pzcnJFIhpjZMg8FRQ+dn4yKpMFOLu7uDNneUiAo1VX5FtiuGouuLRQXsl3EwOJp5+ApRAefTrZzJmPpNggo3teeCdLhpGPK+qKD9Og7mhKHj3GoGTXyqlSPIOLtYVMCp6ivS4aSh5yJRYds4DeaCIeOckuAt6e5Kz3dFhb3ujlwnDNkXFAeO+u1fMDgx/mtRIad2X13ghKHo3tqwUVWPdoXBiUm/iAoa3+wPg4OGwntqw0b9PDUGJy32/99FBZzaeX4OnDR0fD6usJfd1xbmRtYZ28SAkcuv6wA3DcM/FRVqUvr56Hy4aSi6tTJQJCVVLz00G+ZI2kErRIW6ofiPuUPSYXDS0PuNhMJcV/LrW3efMq4t3M2+dLcYpLqXThrfMc8Ac8Uw8WtRAWbiywnY2wyOGpo8Uq8QU2uPyTQzg7tm/14mBogqvaUJDC4bcm6rD5ISz3WGwbG2L4kKL1VzU445N+KnIEl8txccgx2zPUxU6TkZMJcM2bfUh0nUol6utX1ZVKBKzsmAWyN+CJWoRb1gTh2zI2Al52bAXUPurbXBEvVON5hDrV4UFa5Nh8Bds7//FrTa6zJgjhjaP1avkMfvynHFUHjpTjFg5MvtXUHskBWiQqYv+zhisXFLEwo69etYNwzdXmxQ6EpOgputbisTQ1d5vjlgyLl4h8Lf8FAhLHnpk38Sg0e92jp5hgGLElT4Gx4sTJqh3fRKhY8qO92QbEs7ZbuoCLBsEixJhgGLSEWBRV2TZci/pUpRQPEHCpIF+/tPosJPlZ4RQ3INbZ9oUBSklk+CJcmO2CRGg3e7JMnQ/aUEFQnjDxckx5B9eZkiAbXrpBiSahj9haho8H5/WDIMzabXRgNq88lZSUo7eLWoSFj7SAsYkmjo8XqcioJMfDgChiQaMs4pUSSglh2cYUhO86dJRUBqzw0FSFbrVxUN4q/1hCFJ7d+MBAktmxIzJGvsL1GAqrihEMmbsiUKaMecHjBEHyqx/KK2MSQ9ClB1i6YVwMEooJ2zhsdgTkwOXfzXK9rATbOjdwaN+vXQPJgThpzb6xRwqvq2fMTgSP5Mhe39oTA48zADRq0/PgPupp9VIoaKqp/eDOaMofPCGoXrh7/C4K5h+EdkmKjiS3KdAjKPWCYGSfGnO8LgsqHg2hKFmFpzEAxuGzrMqxND9Fp752AY82EiQOKcRu7B0g9bLYaGKr8wHe4bGl29SwxO8dEw92Do8HhteEqOTQmYjXxfDM2GqakBpB29UgxKQp/3SxUUXFUqMhyUXmmXMuh03Xd1EsNAqfzNKTmpg7yJC9bHRQaASqy8pU8aUrrNYU9slOh9qfzNgxshpc1gbU78sFz+X3Vr3zRYSgEGZA64+LGnPP/03IOLAEPKG5DdrIXvm6bD4D4AVlA4IFATAADQSwCdASqqAJsAPrFMnkonJKKhsllruOAWCUAZg2Afxuqyj6ykZd9NW4G54vTbP1m6eP2Tv3I9JzNDv5X53fF79n4O+Yr6dof4s+0vVB768evAPgF+1d5dAF9f+K3TW/TPYL8mn/W8n/117BP7AddL0Wv2bchGRke6oyxS+Wu7P/93JdLvlftfQ69u27ph2iGl7iRdiW1djIdCczV0uMdXV8PmtjFojNXRSI8EVdmF85Bq+n5MMdyG0cSAz2KYpN6IJo9c7ybFYmuCvUFVi/87zen5PuY9Fx+6r3QsdSFZFn2uM6y2Rawq7Rppvc7k2BpVaDCAaAfasE+OkTs0bQ5GmyHuE0nwSQipsE36ajXfVbHJ5+bitFiTRAFwtzTBoT++f3+VwC740DqtmZLVFSjURezTZWoUaE5I/HeLbs1SPRB9Mha7TXtl7PK9n/morJB/lPZ3QFUn2DxLv9WM3nL3XyKzqgk+weI0hsz+Dc9pRrSu/YntHsT/AKmypajxM3eFMBuqPLCFobvGE2lVRpjERALX4dqisCNfpSUjGrc21bK+rjwEbsz+rxs6kWFtiD7xGI0QtYxNDoBvDLuFApibb82S7+e44IJo7/QKWo5yJDTgOaYpcR6e6uI6R4zG9oTHzVTdFO5gE/M+IedVeQ+NcjQowh0lSJQXuUDnnRvhUoxsYYRPmxabMikbj83dNbXHz8qy0fYdNfpwbeyIg8Ks1bB/ymuceEeJD14vgQnY2czVkgJ/IpHp6uB2M3VTyc/LApHM1CLm/y+SJ7Q3jc2SvVWbyFuFMxq6eXzmYnt6VjN5BZhf+gAA/vz4QAALxzCuKSFOydcaIWC/Kp3TNueMYQ85xVvYrqdpbdBJoRZtVQPRpIkqG7YTaFp/7XSgsrFPM74L+9EqiK/msaa6M5j87oCD0vdvC83YgwH7KWzexfvECnMmv6VMgC9Ddeyb2Xjc+ElJAO9Adzfwzb7mv8WknaCFD5EnQ9k//9vr5JJoDwVau0ixLsXCffJ3J7NLC/DgsA4BamdnWH9ayqGVHYqc/2S3Gnjh0R9lld46UzQRDNEMjxYKqieIFZSO2M/Ul/PjXGfxkTt78IxAUsJv3YUBCrOMhem4kQu5f+suCuPhaB3l4NyWwc33VW5Em6vdNj8N//yeFWqZkLimyBvZQxU72XXIopLiekGJ3Hdsvt8LYpKUGqAlXral8XQmF4E2HLJvZ18X9Ig1tZlAT0hAidrjJ+07cCAgl3fAG8pJhPA/MQKFQ5eM/GFUV07t3ijpoZ5bh05YOwRlBj9BfYGRXk1/dEKajfQADCO1VsstU1B9N/S8/KR6FM/5BW9qGF+NdSOOK3oh+kfF2FJY+c2rqomwNLF2hlnwrhcn2g0bIJ0GuUlrw9yAWIPzk3m/2bT7y+16MRh+64xFYJDNTRlXjrDE+0TiyECwtgthjR5UmrK5Rgc22HFAie/y9FZ2HeD+py+ygr+6ftsraXvOT55ipSjHyJyGN31xLRsv/ZJW3j7zhWM7rnr0Jtax1wpqGArBwNtCPevBNvyYvXoaErGkZGvEr0PNVGfI9VbLCdXQhya5KH63F+I6a19zV10x2Lr05COiDxQ1luq3yYIjJWsjFrBFganhS9z74OsPun7VlCeatbNfrxzJl8EWgynnnqlHBw/yGnptGEQXO/sqmJEHOqYDdjt/DYSd69xD6SzYPLVjgFzRbeH50FdEloYkNV+/c+8AiOqynF+tXgEfR17Kjc79vdLcs0J0yUoMtNeeY2QftgAMNn6t9lWMfnGei11qbZ6jgai/dULx6akklv1AOG6fKzCqQrN1FlBVlXUWq5ZeIZYgOnGrx1ubJnu4Ipyf36653fJxeVD11jorXQAoKsfbWQDAA2U0SCRJcEFBVQLIDhtEg93kcuclWnaKNb6MpHT8UEeI7JMsIyVya3qGp56L1aHF02/cfA+NuNDYeLJdFvk6CtFI/aHodWjXVmOvChETGAhuSq8UpLt7LGAOR9w8KdsVqnMfzOL5EjyBqQC5d36cP0IXRen7xKwjDmLUfAQVy6SKhNvJjphlszm9iYeGUoJC2ZcqmIiFFnfhRnbXfopCRYGB+5uIN1+cBCe/sZ0dKt/hkIplx2wL1uVZvkUJlAmDO+RILmAGbxsJyzgrMj0456Rssi6HGo9USX1vvAbG5kCRGFe4qyDtNTjJEPhK8fypP4NgrGaexIjV3rcHKeBIFLmaD6wzn7aqGvpWDmdjV9oa8XSibdb0HPa65aJR9IGiwSZ/wzq93unAcK/0BlhDDYfJ4tLZ0rolqux9Eal1Q2gMZvUuBFYJJ5mru2hxXr0vcm6E48WsbC9sQQ96uKwnJMVAbLc4BJuBb5HjWg8YsCDohv7FGWMiZRJq2NpuHz+nN+XiZ73GWZnfruXZLKlsspn4M2kSr/ejiVLWp60qe0bpcKc+lvf/6H6id3OU22AnMqTnwpibPtd0pAWdT7c01f1h5aeZ6AqrhZ+U5M9B+buSvT0uoWKCIMJGMAzqZtZKZ5ODGzdXtMCHyoA4bIGd7j8XdPRmjJBIWTHZXMVjm+Vc54xNrVkd/RgazLzq6tvG8pzr1Qw1627acxzIXyp5PgdNlYFuUZPka9Eul8N9DZRfHh27O2Ybnh01iLtY8z1T6CmE2dJonBTcfz+tdAbXycYsBQJqVtUlH1c27e+brdjEnBK4ZqZuP5vxwCGW4Zu1RKfKZCXbFah2MnwHAAsQ2WFWXTOwtd0Quu60tvJ9GJzyv+vRUtGhOt3Uco7t/hC0AtptK6wBAY5WzrqApPkIvPNybA9ds92AU6yIlat0dN+2jqQqMJ1s8Ee2xAOUPFSqwDncvwOKAeheOYsW309szl68isAdZbPUm6KWIt6mGDYykgzD6NT2M9Nz7Pfy9yego7aM9AKjQkbncAgzrUl/REc7RACPvWafsO21jjqcOtxPImc70vjz0S32j//RzZLSXSP4Pi2ZTKXaPvUaTDCKf2LTuysSE2jES++ZNrLP6pO1mpl6P625HbiKWvcyCTBcSwonx92b4bPdu8viu18EMIFq2qllFNm9DydlkQVWmnzVtrhfeiZStGQkEVSoftHarl+jfDGATreV+j6qoY2Z/Lx26Xyz4uli9cWAYRDclmsmoGMZmCO4s2vWYfAR+6bTkwKz2FP88Nsf8AzFcXKOghrXrD2XU62gZJTU3lhsl82NndW+RLHhwZVyAin0vbVdzPuSFBeOd7PjNzKPDT8HjH0ALBwEGSRdfnfbuc9O/agl+I0kHU3aGirlKciZR+2TyLTZiWUUwrycw+3Ji58dD1YQIt+/34oXWv8vrtJrCDstj14VkvX3+R4dtbWbFWJLRmkv6Q3dQfamKWbjEcKgpZPtf+KxvHen03Ufm72dAlSzKFfsT2Nm8BbOoxkH1kWlIT1rjbYKavj6WW6ykJNPvSnE1u6WZM1oidpnwQk2Pr3YiIVSb65GVUpjzyRpPZ9POnSqM0F5FtfuMwUTaUXR5PSucdsl4HmKYQXIBYVTUBU0Qj76SuCNVAazQL347d1WQhKhpVZ0iR1NjJetZ/+gcZN7yMCWe/IQYNTDu7f3VVKnGLOaNgvNUjTZhMHJ3PeZJp3EN4P/aIsQCN+7QcNMgk5WRCjXiWggq8rjOIddJpQ0MVFdqaSWilXzWZtl7kFfe39H4EEPvTvc8RFf65KCNzRlOt0xUQB6eDpDEaREF8ECW5JRvZOWIhd9Z5iqkDWZlFfyoYf9ak7XQRzV3yDbw56zRU+dY5XdcmCxfghBukEizPEbfZxTlJBPocfn3kDGyIUvi0ypzy30G28ceHbUh6xheoR62srueNHYXLmNaewSswvHYkcw/6AYhb/W9tqtGz+v+0uwNHFC+K3IprK3LP6C/o3L7KAmz8M9Dg99M3kgqbsZvlHao7qYVHlf8m4+/oZnz2adjnQ+Ivjioep6d6VqbQ26/YB9Ch2NjE7Hf8ZhSGuaK6WPYC4fyL7Nut6gciRMEgIhXb2+8NxQKikIR+a4ForR0c3PSsfRDXckdvtnuFEYljn80YB4t0FtaAhtojcV1dildc68OLupkSTWq4WOFJKH5Zrxqv0tdzkzE1Jf68L6ZB/y8ILX6z1v3FbPEJfSmGQsPQMNlFd/LkPAwBqMBmxql+FMwki1I1jZCZnc66kOuZFkFv5tmbhLxQILGCWiZSM/Wfk8zTYAdKXIIXKpFQT2r+odBBKCerTc+rVaOTtkGzM/frK5OZkiwTXNoCmluwB77FvfnXiKOBDO42R13y59j2exkbFnfl1HcSXCGue2tfEFTdir+OLYt0N5tUx0Xx49syO+oGkzmhLzp4b5PvzWDPWpa4H4v37K51pXYovdgxgn+Hpcc1iYn7Em6JTt+PzTv9kbFytNiUyt09EQ5Qz+R4To1Fuv3BgYVxT6m2rOsHAln6ePlK9cZgEAfesXt3beNl6RaQrmzrzdU9AMQJ7NO3WtkHv3zXt7P5RlctSwtOKPjLc0H/9zVZhovxE1kjDuKqmqcRdI1L0W28WvkA6I6GWAHfnB78cb+jlpy+m7erFx/bPuAbTT+7zfSbX98/eUu+qn65TQETTORLuXuh04PpfEqVePRkw+lPwFiozyfIT/CFulw20vIfo2BpVhmJ/C0mN5FqeyokDrqanucXO0QCngyOMUmHk+p4QhdQtHHljUrSIHV2tOtixCHNbE4a4CWMtAU16oA7be6my9mgy7mgJ3RsBbUttAOa3jeh7h4SnSTsBEIaY5XVl63swcE9bqDIIgYCWsq7qD2G+oIxiI3ZXzfi8RmHimCwpbhp64cl9xwkehO3pSanA80Twb3rE9/jI4b/WuPD+6gbz5Yt36NLem9BLU8Da0io2SJG6JY+tvbW/cvuLKVOhlvfqdxSgtFffK7WCpb8iYnU77vWJy1bZFALS1QkDyis/ujmmTloabdmQyouh5Qs531uiBrCbFWVlBKMCKapqprVC81F8BLfd8tZvp6xVlnrgW1aZjCELts8eoyKmPCko4ltMyRGzRql5H+wrrEPciL5tv8+C/mOGcuGqI8lUPAT4KdDKSlBI4H4R82+TOlxO9JEeRjQUG9upwMu2iifFhiY0qmbgBgE6YELerMMjHK6HhNAKaExtv+rY122YxKBQq6pOXO+ttJNEgio1q5hFA65Jxejpox1cPn2P28dnR+ouYwp/Ue9dGh3oz1PBEMaA4DE7rcmR5J/RrggWAEAV1mwDxIAhdHtJl1cZHIoCeO95Q/t8gR3LSO08ykP8yk+/R8+s9Ewb87BHMzVZnhESMMETb1l+SsXLU/mFxVZL28p2oD9vbne8bTFke569JVLzFYDDKA47itqCY/gyJTli/l/KxQGddDZDXOYRANZO1VMftItTM4TWDpeOOqUukjpz8bA8X2aJjcYGW01eF7OGbe3SaoYr36EZQlVN91Lt5Kf7RfCofVpZDF6Q8uwknf6ttmNTYa4WjBS+HIFwURMyiUjnOEZiK3ZpR5Lrb2I6Epti87MPTwYBlFqQDapeuxlW/zaZHcDf7s4qYU9HfsGjpi6ywCSkfJ88Vc3klhM3cO2Cfx3WXm/EWPZMK899SopmkWAr7eNRzrN2fc1Mv0isBkc5HBEKK6lip82v/JDq7faF7bhI3S7aKWgFplqQ9EfrfKBbSYH/uoeOLwQkOlaUHEM1thFxfMNBWWM5YJlH0Fr30PSCo+nX2oU6VO+Volmda5AjKi0X8VFaS74SHlc0fDpuzdk19IHml6xtMXHjeWrO0PC1l8re7ijeoTpFh3+wgXgxsLwStAKvrQL08t/22EcT23jqSmbbew0KkgcHGT8vxALq2gUK5K+mX4S9d7jjKZhRg4ffB9x0IIZLUcy4I79fiqReSPaHFOPgCDxlBOxTY60n2zw1tW5RiHQsNowviJM0FBkGgP5Ykz+Z0CnR3WD4Q637VNEpZfbon8Sr2R7OsZBHLZ5vF4o87c+ZTVHpWRt3rYtMxnNmeW4HwBWGvEZP0/x66D62HSIBBSoUB8E/o43U0CWVqI2tWThb7o7BS7yFv2B1ruUGHJaXqjY/OU6jgK2MyYPqLdhk8nyQux0TPNtCd6xBGk/O3rY3WDxAE13olYk8PSZpWePvaH0LOa4YEHjJ1yVGuX6gCOAecm/dG8LoFmoknHfE2uOXYLSG9QofjSYE1/OILdhuVQ75oW8J8c43u1H9pASfvr28r2MBmNaDNPEBwV5XIq3djm62g+CFV7UgyKGIXTpnAc2m0oWbEN9iNWPouALiALlkBjXGQ48D08Skznkg9ljIpOSjuJO2CsGydgvvdLKshctk8wAF6DYBT28UyRjQ49W3QCj5aFt2yupuB1Fj1Uu63+omg0lU+50Ry1rrbyhnzqiBWf1lKRjVmapSgrj3o/mSp7mmJrQC5VpSnHzx3fTJiW/RDDtNMLwRwVHb2WRdBK2mZNEc1UOmk8szvWQMtS9ZqNXa6jJAR4D7YjKI6/XtBus8e9er976wpWmdrTd6Jaq4/RSjhRTlWYagynSKf26tUkYNjZiFhQUWQ1MAyn3zdFniWM/eJtkhrzdXfRNscGdLIRZcPVkP3L39ahdkwAAA=';

return {default:__default};
})();
modules["docs/v1.7/v1.6.2/dialogue-art.js"]=(function(){
const ange=modules["docs/v1.7/v1.5/ange-art.js"].default;
// V1.5 conversation-art adapter. Source artwork stays separate from walking/battle.
// Existing illustrations are sampled in their native coordinate system; no invented
// replacement face is substituted for a principal character when expression changes.
const scene=(file,width,height,x,y,w,h)=>({src:new URL('../v1.3/art/'+file+'.webp',new URL("../v1.6.2/dialogue-art.js",window.location.href).href).href,width,height,x,y,w,h});
const local=(file,width,height,x,y,w,h)=>({src:new URL('../v1.5/art/'+file,new URL("../v1.6.2/dialogue-art.js",window.location.href).href).href,width,height,x,y,w,h});
const birth=(x,y,w,h=w)=>scene('birth',768,960,x,y,w,h);
const party=(x,y,w,h=w)=>scene('party',960,720,x,y,w,h);
const table=(x,y,w,h=w)=>scene('table',960,640,x,y,w,h);
const awakening=(x,y,w,h=w)=>scene('awakening',768,960,x,y,w,h);
const farewell=(x,y,w,h=w)=>scene('farewell',768,960,x,y,w,h);
const patze=(x,y,w,h=w)=>scene('patze',960,600,x,y,w,h);
const hellor=(x,y,w,h=w)=>({src:new URL('../v1.6.2/hellor-character.svg',new URL("../v1.6.2/dialogue-art.js",window.location.href).href).href,width:574,height:568,x,y,w,h});
const orbit=(x,y,w,h=w)=>scene('orbit',960,540,x,y,w,h);
const duel=(x,y,w,h=w)=>scene('duel',768,960,x,y,w,h);
const main={
 'メイジ':{face:birth(112,98,235),bust:party(5,4,252,360),expressions:{smile:table(90,118,220),surprise:awakening(15,270,250),anger:duel(277,335,165),sad:farewell(78,209,150)}},
 'レイン':{face:birth(400,210,250),bust:party(708,25,252,410),expressions:{smile:table(316,65,202),anger:party(727,28,172),sad:farewell(548,315,180),surprise:party(727,28,172)}},
 'ロザ':{face:farewell(312,160,160),bust:farewell(230,160,310,500),expressions:{smile:table(620,164,186),anger:party(300,35,175),pain:party(302,41,180)}},
 '那由多':{face:party(102,255,185),bust:party(55,253,340,390),expressions:{smile:table(731,290,220),sad:table(731,290,220),surprise:party(102,255,185)}},
 'パッツェ':{face:birth(230,280,220),bust:patze(40,0,530,600),expressions:{smile:patze(215,0,310)}},
 'ジェシカ':{face:awakening(307,0,155),bust:awakening(190,0,345,315),expressions:{}},
 'アンジェ':{face:{src:ange,width:170,height:155,x:66,y:0,w:104,h:104,transparent:true},bust:{src:ange,width:170,height:155,x:0,y:0,w:170,h:155,transparent:true},expressions:{}},
 'ヘルオル':{face:hellor(164,0,340),bust:hellor(0,0,574,568),expressions:{}},
 'アルゲノン':{face:orbit(222,177,180),bust:orbit(100,190,430,350),expressions:{anger:duel(450,88,225)}},
 'メイ':{face:awakening(596,405,135),bust:awakening(588,403,165,215),expressions:{}}
};
const npcNames=['諮問官','議長席','四谷真理','ウェイン','ナナシ','拷問者','追手','敵','ＣＡＧＥ'];
const npc=new Map(npcNames.map((n,i)=>{
 const x=i%3*320,y=Math.floor(i/3)*320;
 return [n,{face:local('npc-sheet.webp',960,960,x+49,y+1,222,222),bust:local('npc-sheet.webp',960,960,x,y,320,320),expressions:{}}]
}));
npc.set('タチバナ',{face:local('tachibana.webp',400,400,0,0,400,400),bust:local('tachibana.webp',400,400,0,0,400,400),expressions:{}});
const identityFor=n=>n==='社会的責任担当'?'タチバナ':n==='四谷'?'四谷真理':n;
function expressionForDialogue(name,line){
 if(['ジェシカ','ＣＡＧＥ','メイ'].includes(identityFor(name)))return 'neutral';
 const s=String(line||'');
 if(/痛[いむっ]|苦し|ぐっ|うぐ|傷が/.test(s))return 'pain';
 if(/許さ|ふざけ|黙れ|やめろ|畜生|テメ|てめ/.test(s))return 'anger';
 if(/まさか|なっ[！？!?]|え[っ！？!?]|なんだと/.test(s))return 'surprise';
 if(/ありがと|ふふ|よかった|嬉し|おかえり|おめでとう/.test(s))return 'smile';
 if(/ごめん|すま[なん]|さよなら|悲し|寂し|もう会え|失っ/.test(s))return 'sad';
 return 'neutral';
}
// Face-only variants, so the miniature/sprite and battle designs never change.
const storyFace=(name,size)=>({src:new URL('./story-assets/'+name+'.webp?v=awakeFaces1219',document.baseURI).href,width:size,height:size,x:0,y:0,w:size,h:size});
const adoptedPortraits=new Map([['メイジ','mage'],['ロザ','roza'],['那由多','nayuta']]);
const useAdoptedPortraits=new URLSearchParams(location.search).get('faceArt')!=='original1655';
function artworkFor(name,expression='neutral',kind='face',context=null){
 const who=identityFor(name);
 const detailed=window.GedouDetailedCombatArt?.portrait(who,kind,context);if(detailed)return detailed;
 if(kind==='face'){
  if(who==='パッツェ')return patze(222,16,310,310);
  if((who==='ヒルダ（幼少期）'||who==='幼いヒルダ')&&context?.chapter===14)return {src:new URL('./story-assets/dialogue-hilda-child-1227.png',document.baseURI).href,width:1086,height:1448,x:320,y:150,w:440,h:440,transparent:true};
  const epilogueFace=({'ローブの人影':[248,33,300,300],'テイマー':[248,33,300,300],'ニナ':[920,20,310,310],'ヒルダ':[1637,18,325,325]})[who];
  if(epilogueFace&&context?.chapter===14){const [x,y,w,h]=epilogueFace;return {src:new URL('./story-assets/dialogue-cast-epilogue-1227.png',document.baseURI).href,width:2172,height:724,x,y,w,h,transparent:true};}
  const executive=window.GedouExecutiveCast?.portrait(who);if(executive)return executive;
  if(who==='メイジ'&&context?.chapter===1)return storyFace('mage-awake-face',352);
  if(who==='レイン'){
   const bunKey=context?.rainPrank?'startled':({neutral:'neutral',smile:'smile',laugh:'laugh',sad:'sad',anger:'anger',pain:'cry',surprise:'surprise',relief:'relief',shame:'tease',fear:'startled'}[expression]||'neutral');
   const bun=window.GedouPortraitStudio?.spec('rain-bun-'+bunKey,who);
   if(bun&&new URLSearchParams(location.search).get('rainArt')!=='legacy')return bun;
  }
  // Roza's embarrassment is conveyed by a dry smile or brave face, not blushing.
  if(who==='ロザ'){
   const key=({neutral:'roza-base-1',smile:'roza-natural-3',laugh:'roza-early-3',sad:'roza-more-3',anger:'roza-anger-3',pain:'roza-anger-4',surprise:'roza-early-2',relief:'roza-natural-1',shame:'roza-natural-2',fear:'roza-natural-2'}[expression]||'roza-base-1');
   // The authored 2026-12-20 neutral portrait supersedes the old base face.
   const portrait=key==='roza-base-1'?{...storyFace('adopted-roza-1220',352),src:new URL('../v2.1/story-assets/adopted-roza-1220.webp',document.baseURI).href}:window.GedouPortraitStudio?.spec(key,who);
   if(portrait)return portrait;
  }
  const adopted=adoptedPortraits.get(who);
  if(useAdoptedPortraits&&adopted){ // The adopted neutral portrait is the fallback; old face crops are reserved for explicit scene selections.
   const portrait=storyFace('adopted-'+adopted+'-1220',352);
   return {...portrait,src:new URL('../v2.1/story-assets/adopted-'+adopted+'-1220.webp',document.baseURI).href};
  }
  if(who==='レイン'){
   if(context?.rainPrank)return storyFace('rain-tea-surprise-face',288);
   if(context?.rainCool)return storyFace('rain-cool-face',352);
   if(context?.chapter===1&&new URLSearchParams(location.search).get('rainFace')!=='original'){
     const phase=expression==='smile'?'relief':expression==='surprise'?'startled':'tearful';
     return storyFace('rain-awake-'+phase,352);
   }
   if(expression==='surprise'&&context?.chapter===1)return party(760,49,74);
  }
 }
 const n=identityFor(name),hd=window.GedouMobArt?.portrait(n,kind);if(hd)return hd;const s=main[n]||npc.get(n);if(!s)return null;
 return kind==='bust'?(s.expressions[expression]||s.bust):(s.expressions[expression]||s.face);
}
const cache=new Map();
function load(spec){
 if(!cache.has(spec.src)){const im=new Image();im.src=spec.src;cache.set(spec.src,im)}
 return cache.get(spec.src);
}
function warmArtwork(names){
 for(const n of names){
  for(const kind of ['face','bust'])for(const expression of (n==='レイン'||n==='メイジ'?['neutral','smile','sad','anger','pain','surprise']:['neutral'])){
   const spec=artworkFor(n,expression,kind,{chapter:1});if(spec)load(spec);
  }
 }
}
function paintArtwork(ctx,spec,x,y,w,h){
 if(!spec)return false;const im=load(spec);
 if(!im.complete||!im.naturalWidth)return false;
 const sx=im.naturalWidth/spec.width,sy=im.naturalHeight/spec.height;
 // Crop safely. For a narrow panel fit the image inside instead of clipping the face.
 const cropW=spec.w*sx,cropH=spec.h*sy,scale=Math.min(w/cropW,h/cropH),dw=cropW*scale,dh=cropH*scale;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();if(!spec.transparent){ctx.fillStyle='#171b25';ctx.fillRect(x,y,w,h);}
 ctx.imageSmoothingEnabled=true;ctx.drawImage(im,spec.x*sx,spec.y*sy,cropW,cropH,x+(w-dw)/2,y+(h-dh)/2,dw,dh);ctx.restore();
 return true;
}
function makeFaceImage(spec,who,prepared=null){
 const pic=prepared??document.createElement('img');pic.alt=who;if(!prepared)pic.src=spec.src;pic.draggable=false;
 pic.style.cssText='position:absolute;max-width:none;height:auto;width:'+spec.width/spec.w*100+'%;left:'+(-spec.x/spec.w*100)+'%;top:'+(-spec.y/spec.h*100)+'%;';
 return pic;
}
const artworkNames=[...Object.keys(main),...npc.keys(),'社会的責任担当','四谷',...(window.GedouExecutiveCast?.entries.map(e=>e.name)||[])];
const artSourceNotes={
 ange:'山上ラボの九人、記念写真.png（前列左端）。ジオとリタが家事全般用に製作。背景透過の上半身切り出しは暫定素材。',
 principal:'既存ゲームで使用していた造形資料の実画像から切り出した顔・上半身。表情の異なる別カットがない場合は通常の顔を維持。',
 npc:'Ver.1.5 新規生成9種。造形未確定の人物は暫定。作者による正式採用判断は未実施。',
 tachibana:'造形資料のタチバナの顔を切り出し、社会的責任担当と共通化。',
 fallback:'会話の発言者でない一部人物は従来の暫定素材。'
};

return {identityFor,expressionForDialogue,artworkFor,warmArtwork,paintArtwork,makeFaceImage,artworkNames,artSourceNotes,artworkImage:load};
})();
modules["docs/v1.7/v1.4/story-patch.js"]=(function(){
// V1.4 draft: original event identities remain stable for illustrations and maps.
const additions={
 '0.8':['議場｜議事録が閉じられた。消えた投票灯のあとに、黒い画面だけが残った。'],
 '1.8':['レイン｜立てる？　急がなくていいわ。まず、身体の反応を確かめましょう。'],
 '2.6':['レイン｜観測器を見てから遺跡に入りましょう。父が残した記録がないかもしれないから。'],
 '3.3':['アンジェ｜話は後でいいから、まず中へ。メイも待ってたのよ。'],
 '4.13':['ロザ｜……まさか、俺んちか？　おい、コロはどうした。'],
 '5.7':['荒野｜追っ手の姿が岩陰に消える。ロザはようやく那由多を地面に下ろした。'],
 '6.2':['レイン｜あの子、ひとりで戻ったのね。……メイジ、ロザ。行きましょう。'],
 '7.10':['レイン｜外へ通じる扉と、もうひとつ。……同じ仕組みではなさそうね。'],
 '8.1':['居住区｜いつもなら帰宅する時刻を過ぎていた。玄関にはコロの器が置いてある。','レイン｜連絡がつかないわ。……捜しに行きましょう。','那由多｜私も行く。','回想｜犬を抱き、追手に背を向けたロザの両膝は震えていた。','メイジ｜あの男は、臆病なのだという。','回想｜それでも、あの男はコロから離れなかった。','収容区｜別の場所。閉ざされた部屋で、問い詰める声が響いた。','拷問者｜あの女の居場所を言え。','収容区｜ロザは顔を伏せたまま、答えなかった。','拷問者｜聞こえねえのか？','ロザ｜……。'],
 '8.3':['収容区｜監視兵を退けた一行は奥の部屋へ向かった。','那由多｜ロザ……？','レイン｜メイジ、手を貸して。すぐに連れ帰るわ。','メイジ｜バイタルサインが減衰している。下がっていろ。……私がやる。'],
 '8.6':['帰路｜メイジがロザを支える。那由多は何度も後ろを振り返った。','療養室｜コロがベッドのそばから動こうとしなかった。'],
 '8.7':['療養室｜手すりにつかまって立つ。足を一歩出す。途中で何度も休む。','ロザ｜……なかなか、思うようにいかねえな。','那由多｜ロザ。','ロザ｜那由多……すまんかったな。','那由多｜すまんじゃなくて、ありがとうでしょ！','ロザ｜ああ、すまん……あっ。ありがとな。那由多。','療養室｜那由多は目を逸らしながら、片手を差し出した。','那由多｜……ん。'],
 '8.9':['居住区｜レインは机の上に父の記録を広げた。','レイン｜もう一度、あの遺跡を調べてみたいの。','メイジ｜私も行く。','遺跡｜道をたどるほど、瓦礫は増えた。レインは足を止め、残された痕跡をひとつずつ確かめた。'],
 '8.10':['遺跡｜崩れた石の間を探る。レインの手が止まった。','メイジ｜レイン？','遺跡｜しばらく返事がなかった。'],
 '8.12':['遺跡｜布を結ぶ手が震えた。メイジはそばで待った。'],
 '8.16':['帰路｜二人はほとんど言葉を交わさずに歩いた。'],'8.20':['ラボ｜ジオの足跡を探す旅が終わった。これからは、因果無き災厄を倒すことが一行の目的となる。'],'8.35':['ロザ｜姐さん、メイジ、この戦いが終わったらどうするんだ？……俺の仕事はまだあるのか？','レイン｜そうね、遺跡の研究を続けるつもり。このバリアもね、もっと広めようと思う。うまくいけば、エネルギーで人が争う必要もなくなるかもしれない。','メイジ｜私にはわからない。……だが、遺跡を探索しながら、たまにこうやってのんびりと暮らすのも……悪くはないかもしれない。'],
 '9.6':['ヘルオル｜さあ、どうする？','!ヘルオル｜95｜ロザ,那由多,メイジ,レイン｜1｜hellor','前線｜一行は退路へ下がった。ヘルオルとの決着には至らない。'],
 '9.17':['避難ポッド｜切り離される直前まで、レインは外を見ていた。'],
 '10.20':['戦場｜誰もすぐには言葉を発さなかった。メイジは小さなコアを掌に収めた。'],
 '11.3':['作業場｜ロザは記録を書き足した。試験に使った岩と、紙に書いた数値を交互に見た。'],
 '11.13':['狭間｜通信が途切れる。メイジは振り返らずに進んだ。'],'11.19':['地上｜三人はヘルオルと対峙する。','!ヘルオル｜130｜ロザ,レイン,那由多｜1｜hellor','地上｜攻防の間に、巨大魔法機械が迫ってくる。'],
 '12.4':['狭間｜光が遠ざかる。メイジは前へ踏み出した。'],
 '13.7':['狭間｜しばらく動かなかった。残された道はひとつだった。'],
 '14.3':['荒野｜長い時間を経て、メイジが地上へ帰還する。']
};
const castRules={
 0:[[0,8,['諮問官','議長席','社会的責任担当','ウェイン','四谷','タトール','バルバラッド']]],
 1:[[0,13,['メイジ','レイン']]],
 2:[[0,11,['メイジ','レイン']]],
 3:[[0,7,['メイジ','レイン','アンジェ','ジェシカ','メイ']],[8,12,['メイジ','レイン','ジェシカ','アンジェ']]],
 4:[[0,6,['メイジ','ロザ']],[7,12,['メイジ','ロザ','レイン','追手']],[13,18,['ロザ','コロ']],[19,23,['メイジ','レイン','ロザ','コロ']]],
 5:[[0,7,['メイジ','ロザ','那由多']],[8,12,['メイジ','ロザ','レイン','那由多','ジェシカ']],[13,22,['メイジ','ロザ','レイン','那由多']]],
 6:[[0,1,['アルゲノン','ヘルオル']],[2,3,['メイジ','ロザ','レイン']],[4,8,['アルゲノン','ヘルオル','那由多']],[9,13,['メイジ','レイン','ロザ','那由多','ヘルオル','アルゲノン']],[14,17,['メイジ','ロザ','ナナシ']],[18,20,['メイジ','レイン','ロザ','那由多']]],
 7:[[0,13,['メイジ','レイン','ロザ','那由多','ＣＡＧＥ']]],
 8:[[0,2,['メイジ','レイン','那由多','コロ']],[3,6,['メイジ','レイン','那由多','ロザ']],[7,9,['ロザ','那由多','コロ']],[10,14,['メイジ','レイン']],[15,15,['メイジ','レイン','ロザ']],[16,16,['メイジ','レイン']],[17,20,['メイジ','レイン','ロザ','那由多','ジェシカ']],[21,35,['メイジ','レイン','ロザ','那由多','パッツェ']]],
 9:[[0,17,['メイジ','レイン','ロザ','那由多','ジェシカ','パッツェ']],[18,21,['メイジ','レイン','ロザ','ジェシカ']]],
 10:[[0,4,['メイジ','タチバナ','空絶のカクリ']],[5,7,['ロザ','レイン','那由多','ピエロ']],[8,20,['メイジ','レイン','ロザ','那由多','パッツェ']],[21,21,['メイジ','レイン','ロザ','那由多']]],
 11:[[0,3,['ロザ']],[4,5,['メイジ']],[6,7,['メイジ']],[8,8,['レイン']],[9,10,['メイジ','ロザ']],[11,13,['メイジ']],[14,16,['レイン','ロザ']],[17,26,['レイン','ロザ','那由多','ヘルオル']]],
 12:[[0,1,['メイジ']],[2,4,['メイジ','レイン','ロザ','那由多']],[5,7,['メイジ']]],
 13:[[0,3,['メイジ']],[4,10,['メイジ','アルゲノン']]],
 14:[[0,1,['ロザ','レイン']],[2,3,['レイン']],[4,10,['メイジ']],[11,11,['メイジ','ローブの人影']],[12,12,['ニナ','ヒルダ']],[13,13,[]]]
};
const narration=new Set('回想 議場 議事録 蘇生槽 端末 居住区 街路 路地 屋根裏 勝手口 荒野 食卓 円卓の影 円卓の間 通路 AREA-OASIS 中枢 隔壁 収容区 療養室 遺跡 帰路 ラボ 前哨地 前線 格納庫 戦場 別働隊 警報 作業場 調べる 通信 拘束室 滑走路 通信追記 地上 野狐の影 一本道 狭間 任務 時空の狭間 暗転 遠景 地平線 避難ポッド'.split(' '));
function expand(data){
 for(const c of data){const old=c.events;c.origin=[];c.events=[];old.forEach((e,i)=>{c.origin.push(i);c.events.push(e);for(const a of additions[c.id+'.'+i]||[]){c.origin.push(i);c.events.push(a)}})}
 return data;
}
function castFor(c,i,speaker,line){
 const orig=c.origin[i]??i;let result=(castRules[c.id]?.find(([a,b])=>orig>=a&&orig<=b)?.[2]||[]).slice();
 if(c.id===8&&orig===1){if(speaker==='拷問者'||speaker==='収容区')result=['ロザ','拷問者'];else if(speaker==='回想')result=['ロザ','コロ'];}
 if(speaker&&!narration.has(speaker)&&!['@','!','?','+','%'].includes(speaker[0])&&!result.includes(speaker))result.push(speaker);
 if(c.id===9&&orig>=3&&orig<=9&&!result.includes('ヘルオル'))result.push('ヘルオル');
 if(c.id===7&&orig<2||c.id===7&&orig>9)result=result.filter(n=>n!=='ＣＡＧＥ');
 return result;
}
const objectText={
 '医療ベッド':'メイジが横たわっていた医療用ベッド。生体モニターと機械制御系から伸びるケーブルが残っている。','蘇生槽':'槽の内側に残った水滴が、光を反射している。','記録端末':'生体反応と記憶応答の記録が表示されている。','切れた道':'道が途中で途切れている。','レイン':'レインが足もとの草を見つめている。','観測器':'遺跡の周辺を測定した記録が残っている。','遺跡の入口':'奥から冷たい空気が流れ出てくる。','メイ':'機械の小型犬が砂を落としながら駆け回る。','アンジェ':'「メイを捕まえてくれる？」','ジェシカ':'「気ヲツケナ、メイジ」','裏口':'家の中が荒らされている。コロの姿は見えない。','天井裏':'隅からかすかな物音がする。','勝手口':'外から足音が近づいてくる。','岩陰':'ここなら追手の視線から隠れられる。','退避口':'追手を振り切るための道が開けている。','外壁':'警戒しながら侵入口を探す。','通気口':'奥へ通じる狭い通路がある。','円卓の間':'扉の向こうから声が聞こえてくる。','居住者記録':'居住者の安全を確保するための記録が並ぶ。','隔壁':'外へ出るには中枢の許可が必要らしい。','中枢':'ＣＡＧＥの反応を確認した。','外扉':'乾いた風が吹き込んでくる。','監視室':'奥の部屋へ続く通路を確認した。','奥の部屋':'扉の奥に人の気配がする。','押し葉':'瓦礫のそばに乾いた葉が残っている。レインが足を止めた。','奥の瓦礫':'慎重に瓦礫の隙間を調べる。','岩棚':'足場が悪い。慎重に進もう。','野営地':'荷を下ろして少し休めそうだ。','画材':'絵の具と筆が並んでいる。','花壇':'小さな草にもそれぞれ違った葉がある。','パッツェ':'「ねえ、この草も絵に描くの？」','退避路':'仲間が退避できる経路を確かめた。','避難ポッド':'切り離しの準備ができている。','割れた床':'盾に向かう足場が崩れている。','大盾':'表面にひびが走っている。','残骸':'増援の発生源へ続く道を探す。','巨体の懐':'巨大な敵のすぐ近くまで来た。','試験岩':'出力を抑えた一撃で切断面を確かめる。','助走点':'かつて途切れていた道へ向けて加速する。','時空の狭間':'これより先に帰還経路はない。','第一陣':'敵の最初の隊列を越える。','第二陣':'さらに敵が待ち構えている。','第三陣':'次元城への道を切り開く。','次元城':'目的地に到達した。','アンカー基部':'タイムアンカーを断つための場所だ。','風化した壁':'長い年月を経て、壁は崩れかけている。','肖像画':'青い髪をした女性の肖像画だ。笑顔をたたえている。','地平線':'赤銅色の空が広がっている。'
};
function objectDialogue(name){return objectText[name]||name+'を確認した。';}

return {narration,expand,castFor,objectDialogue};
})();
modules["docs/v1.7/v1.5/middle-chapters.js"]=(function(){
// Ver1.7 restoration: author sources 007 aac38027,d5027f3c,a3f40b68,f4432885,1a961cff,fa5aaa98,26cd217d,9de5a1ca; 009 ed135578; 006 bd452d4f.
// New connecting narration is provisional. Existing confession remains unchanged.
const R={
4:{
'メイジ｜警官だな？　不審な男たちに追われているんだ。':['メイジ｜警官だな？不審な男たちに追われているんだ'],
'ロザ｜いや、俺はもう警官じゃ……それに不審なのはお前じゃないのか。どこの工場から抜けてきたんだ？　製造番号は？':['ロザ｜いや、俺はもう警官じゃ……','ロザ｜それに不審なのはお前じゃないのか。どこの工場から抜けてきたんだ？\n製造番号は？'],
'ロザ｜うわ！　なんだあいつ！？':['ロザ｜うわ！なんだあいつ！？'],
'ロザ｜……俺が元々したかったことってこういうことだったよな。ほとんどあいつ一人で戦ってたケド……':['ロザ｜……俺が元々したかったことってこういうことだったよな','ロザ｜ほとんどあいつ一人で戦ってたケド……'],
'レイン｜あまり好きな言い方じゃないけど……そういうことになるわね。……あ！　来た！':['レイン｜あまり好きな言い方じゃないけど……そういうことになるわね','レイン｜あ！来た！'],
'レイン｜こちらの州では合法！　そんな事言ってたらあなた死ぬわよ！':['レイン｜こちらの州では合法よ。そんなこと言ってたら、あなた死ぬわよ。'],
'ロザ｜ん？　あいつら警官じゃないな……。犬が居るんだ。帰らないと。':[],
'ロザ｜見ろ！家宅捜索受けてるじゃないか！押収された！あぁ、もうダメだ……':['ロザ｜見ろ！家宅捜索受けてるじゃないか！押収された！あぁ、もうダメだ……','ロザ｜ダメだ、もう帰れない……','ロザ｜警官じゃないな……\nなんだあいつら？','ロザ｜犬が居るんだ。帰らないと。','路地｜ロザは物陰を伝い、裏口へ回った。見つかれば命はない。'],
'@ロザの家・裏口｜ロザ｜裏口,天井裏,勝手口':['@ロザの家・裏口｜ロザ｜裏口,天井裏,貴重品,勝手口｜潜入'],
'屋根裏｜いつもの隅っこで、小さな毛玉が震えていた。ロザが両腕を広げると、ようやく鼻を出した。':['勝手口｜天井裏で見つけたコロを抱き、貴重品を一つだけ持って、ロザは家を出た。'],
'ロザ｜お前が臆病でよかったよ。':[],
'レイン｜ごめんなさい……私たちのせいね。ラボに居住区があるから、しばらくそこで暮らしてください。':['レイン｜ごめんなさい……私たちのせいね。ラボに居住区があるから、しばらくそこで暮らしてください'],
'ロザ｜ああ、すみません……なんだこの豪邸は！？':['ロザ｜ああ、すみません……','ロザ｜なんだこの豪邸は！？']
},5:{
'荒野｜追い詰められた妖狐に影が落ちた。狙われているのは、もうこちらの二人ではない。ロザは彼女を脇に抱えた。':['荒野｜追い詰められた妖狐に影が落ちた。ロザは那由多を拾い上げ、頭に乗せて走り出した。'],
'レイン｜……何よ。取って食べやしないわよ。':['レイン｜……何よ、取って食べやしないわよ。私をなんだと思っているの。'],
'那由多｜……私のもあるの！？':['那由多｜え？私のもあるの！？'],
'那由多｜因果無き災厄……私を拾って、認めてくれたのがこの人。レインとメイジは、捕縛対象とされてるの。':['ラボ｜画面に映るアルゲノンを見て、那由多の表情がこわばった。','那由多｜因果無き災厄……私を拾って、認めてくれたのがこの人。','那由多｜レインとメイジは、捕縛対象とされてるの'],
'ロザ｜……俺は？':['ロザ｜俺は？'],
'那由多｜ロザは、何もないわ。':['那由多｜ロザは、なにもないわ。'],
'ロザ｜（その割にはやたら狙われたが……）':['ロザ｜(その割にはやたら狙われたが……)']
},6:{
'円卓の影｜ガキが逃げ出したみてぇだなァ……お前の失策だぞ？　アルゲノンさんよォ？':['円卓の影｜ガキが逃げ出したみてぇだなァ……','円卓の影｜お前の失策だぞ？　アルゲノンさんよォ？'],
'ヘルオル｜ふん、賭けはお前の勝ちのようだなアルゲノン。……それはそうと那由多ぁ。お前の仲間たち、今頃消し炭になってるぜ？':['ヘルオル｜ふん、賭けはお前の勝ちのようだなアルゲノン。','ヘルオル｜……それはそうと那由多ぁ。お前の仲間たち、今頃消し炭になってるぜ？'],
'那由多｜えっ！！？　そんな、約束が違う！':['那由多｜えっ！！？そんな、約束が違う！'],
'ヘルオル｜……やっぱこいつ、ダメだわ。三流は悪党としても三流ってこった。':['ヘルオル｜くっくっく','ヘルオル｜……やっぱこいつ、ダメだわ。','ヘルオル｜アルゲノン。お前が何を買ってるかわからんが……三流は悪党としても三流ってこった。'],
'円卓の間｜外から近づく足音。追いついた三人が姿を現す。':['円卓の間｜ヘルオルが発砲した。その瞬間、レインのバリアが那由多を包んだ。'],
'円卓の間｜那由多の目の前で、光が弾けた。レインが手を伸ばしている。':['円卓の間｜光が弾けた。レインが那由多に手を伸ばしている。'],
'レイン｜帰るわよ。那由多。':['レイン｜帰るわよ。那由多','ヘルオル｜空は真っ赤に染めてやるさ。'],
'レイン｜大体察したわ。何か美味しいものでも食べにいきましょう。……おかえり、那由多。':['レイン｜大体察したわ。何か美味しいものでも食べにいきましょう','レイン｜……おかえり、那由多。']
}};
const extra={
4:{'ロザ｜うわ！　なんだあいつ！？':['街路｜ロザはとっさに剣を構えた。警官ではなくなったばかりの男が、見知らぬ二人の騒動に巻き込まれた。']},
5:{'那由多｜二人とも、動かないで。……あれ？　一人多い。':['荒野｜レインはすぐに銃を構え、メイジとロザに目配せした。'],'ロザ｜まだガキじゃねぇか……やめだ。やめやめ！':['荒野｜ロザは剣を腰の鞘に納めた。レインは妖狐から目を離さなかった。'],'ジェシカ｜アタシハ女ダ。ヤッパお前嫌イ。':['居住区｜ロザが那由多を連れてきたことに、\nジェシカはまだ納得していなかった。']},
6:{'ラボ｜四人目の皿だけが空いている。三人は那由多を迎えに向かった。':['ラボ｜那由多が仲間を巻き込まないために一人で戻ったのだと、レインは察していた。'],'通路｜煙に紛れて四人は逃げ出した。退路でナナシが立ちはだかる。':['通路｜メイジは三人を先に行かせ、ナナシの前に残った。'],'通路｜ナナシが崩れた。メイジは壁から手を離そうとして、一度、失敗した。':['通路｜メイジの身体は磁力の影響を受け、動きが鈍っていた。']}
};
function restoreMiddle(c){
 const r=R[c.id];if(!r)return;
 const events=[],origin=[],casts={},mapping={},source={};
 const add=(e,o,who,label)=>{let i=events.length;events.push(e);origin.push(o);if(who!==undefined)casts[i]=who;if(label)source[i]=label;};
 for(const anchor of Object.keys(r))if(c.events.filter(e=>e===anchor).length!==1)throw Error('Middle chapter anchor missing '+anchor);
 c.events.forEach((e,i)=>{
 mapping[i]=events.length;let cast=c.timelineCast[i];
 if(c.id===4&&e.startsWith('ロザ｜見ろ！'))cast=['メイジ','レイン','ロザ'];
 if(c.id===4&&e.startsWith('屋根裏｜'))cast=['ロザ','コロ'];
 if(c.id===6&&(e.startsWith('円卓の間｜外から')||e.startsWith('レイン｜帰るわよ')))cast=['メイジ','レイン','ロザ','那由多','ヘルオル','アルゲノン'];
 const rs=r[e];if(rs)for(const v of rs)add(v,c.origin[i],cast,/^(路地|ラボ|勝手口|荒野|円卓の間)｜/.test(v)?'provisional':'author-restored');
 else add(e,c.origin[i],cast,c.earlySources?.[i]);
 for(const v of extra[c.id]?.[e]||[])add(v,null,cast,'provisional');
 });
 // Explicit stage membership before Rain's arrival, including added lines with no original index.
 if(c.id===4){
  const arrival=events.indexOf('街路｜追手を退けた後、レインが二人に追いついた。');
  const battle=events.findIndex(e=>e.startsWith('!追手｜'));
  if(arrival<0||battle<0||battle>=arrival)throw Error('Rain arrival boundary missing');
  for(let i=1;i<arrival;i++)casts[i]=['メイジ','ロザ'];
 }
 mapping[c.events.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.middleSources=source;c.rev5Index=mapping;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=mapping[c[k][i]];
}

return {restoreMiddle};
})();
modules["docs/v1.7/v1.5/early-chapters.js"]=(function(){
// Ver.1.6 chapters 1–3 only. Author quotes and prior AI script proposals remain distinguished.
// Sources: 001 b26469de/e4ab9499/f93d0f6b/61070261; 007 24dc9ee5;
// 006 96f6b480/741ae999; 010 9d6f4265 (existing provisional script).
// The childhood grass flashback remains in its existing later scene; no new canon implied.
const pair=['メイジ','レイン'],sisters=['メイジ','レイン','アンジェ','ジェシカ','メイ'];
const additions={
 1:[
  ['レイン｜聞こえる？　……ねえ。目を開けて。','before',pair,'draft010',[
   '蘇生槽｜モニターの数値が変化する。神経系の反応。機械制御系の起動。',
   'レイン｜……お願い。']],
  ['レイン｜……お兄さん！','after',pair,'draft010',[
   'レイン｜よかった……！','レイン｜……本当に……よかった……！']],
  ['メイジ｜……誰だ？','after',pair,'draft010',[
   'レイン｜…………え？','レイン｜……私が分からない？','メイジ｜分からない。']],
  ['レイン｜私よ。レイン。……四谷吏理。あなたの名前は？','after',pair,'draft010',[
   'レイン｜四谷吏理。覚えている？']],
  ['メイジ｜知らない。','after',pair,'draft010',[
   'レイン｜……そう。','レイン｜……そうなのね。','蘇生槽｜レインはゆっくり腕を離す。その目から、先ほどまでの温かさが消えていった。',
   'メイジ｜何か問題があるのか？','レイン｜いいえ。']],
  ['端末｜生体反応、安定。素体、四谷吏理。移植したワーム細胞は定着。記憶応答、該当なし。','after',pair,'provisional',[
   'メイジ｜この身体は、以前は別の人間のものだったのか？',
   'レイン｜……そうよ。あなたの身体にはワームの細胞を使っているわ。',
   'メイジ｜記憶を検索しても、それに該当するものはない。',
   'レイン｜…………。記憶の検査は、これくらいにしましょう。']],
  ['メイジ｜メイジ。……わかった。','after',pair,'draft010',[
   'レイン｜そう。あなたの名前よ。','メイジ｜……メイジ。']]
 ],
 2:[
  ['レイン｜覚えておきましょう。……それより、足もと。そこ、踏まないでね。','after',pair,'provisional',[
   'メイジ｜植物か。','レイン｜ええ。こんなところでも生きていけるのね。',
   'メイジ｜その植物を調べているのか？','レイン｜調べることが好きなのよ。父に似たのかしら。']],
  ['レイン｜父はジオ・バラード。遺跡を一つずつ当たってるの。帰ってこない理由くらい、自分で確かめたいのよ。','before',pair,'provisional',[
   'メイジ｜その髪の色も、遺伝子改良によるものなのか？','レイン｜ええ。昔は嫌いだったのよ、この色。','メイジ｜今は？','レイン｜……今は、好き。']],
  ['レイン｜観測器を見てから遺跡に入りましょう。父が残した記録がないかもしれないから。','after',pair,'provisional',[
   'メイジ｜この身体なら、多少の攻撃は耐えられる。',
   'レイン｜バリアフレームは万能じゃないわ。エネルギーが切れたら、その次は身体に直接ダメージが入るの。',
   'メイジ｜了解した。','レイン｜分かっているなら、無茶はしないことね。']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'draft010',[
   'レイン｜……いい加減にしなさい。']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'author006',[
   'レイン｜バカね……私ばかり守ってどうするの。']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'draft010',[
   'メイジ｜お前を守る必要がある。','レイン｜だからって、あなたが壊れてしまったらどうするの。','メイジ｜私は修復可能だ。','レイン｜そういう問題じゃないわよ！']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'author006',[
   'レイン｜あなたが死んじゃったら、どのみち私も生きていけないじゃない。','レイン｜………………こんな空間じゃ、ってこと！']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'draft010',[
   'メイジ｜……そうか。','レイン｜そうよ。','レイン｜分かったなら、もう少し自分の身体も大事にして。']]
 ],
 3:[
  ['レイン｜この子はジェシカ。私の両親が作ったの。','after',sisters,'provisional',[
   'レイン｜こちらがアンジェ。それに、小さいのがメイ。',
   'レイン｜コールドカラーシスターズって呼んでるの。',
   'メイジ｜シスターズ？','レイン｜そう。ひとくくりに機械といっても、それぞれ違うのよ。',
   'アンジェ｜私は家の仕事をするために作られたの。ジェシカと一緒にね。',
   'ジェシカ｜オ嬢ノ父サンニハ　世話ニナッタゼ。','メイ｜ワン！']],
  ['アンジェ｜あら、メイを捕まえてくれたの？\nじゃ、そのまま足、お願いね。','after',sisters,'provisional',[
   'アンジェ｜逃がさないでね。ほら、また床が砂だらけ。','メイ｜ワン！']],
  ['メイジ｜……四本ともか？','after',sisters,'provisional',[
   'アンジェ｜当たり前じゃない。ふふ。']],
  ['メイジ｜なぜ、私の前に出た。お前にも損傷がある。','after',['メイジ','ジェシカ'],'provisional',[
   'ジェシカ｜オマエモ　傷ダラケジャネエカ。',
   'メイジ｜私の身体は修復可能だ。','ジェシカ｜ソレハ　アタシモ同ジダゼ。',
   'メイジ｜それでも、私を庇う理由にはならない。','ジェシカ｜ヤレヤレ。']],
  ['ジェシカ｜ジャ、ソウイウコトサ。','after',sisters,'provisional',[
   'メイジ｜…………。','レイン｜ジェシカ、損傷を見せて。メイジもこっちへ。',
   'アンジェ｜二人とも、修理が済むまで大人しくしててよ。','ジェシカ｜ヘイヘイ。']]
 ]
};
function expandEarlyChapters(c){
 const rules=additions[c.id];if(!rules)return;
 const old=c.events.slice(),orig=c.origin.slice(),casts=c.timelineCast;
 const events=[],origin=[],nextCast={},map={},source={};
 const push=(e,o,cast,label)=>{const i=events.length;events.push(e);origin.push(o);if(cast!==undefined)nextCast[i]=cast;if(label)source[i]=label;};
 const insert=(e,where)=>{for(const [anchor,when,cast,label,lines] of rules)if(anchor===e&&where===when)for(const line of lines)push(line,null,cast,label);};
 for(const [anchor] of rules)if(old.filter(e=>e===anchor).length!==1)throw Error('Early chapter anchor missing: '+anchor);
 old.forEach((e,i)=>{insert(e,'before');map[i]=events.length;push(e,orig[i],casts[i]);insert(e,'after');});
 map[old.length]=events.length;
 c.events=events;c.origin=origin;c.timelineCast=nextCast;c.earlySources=source;
 c.rev3Index=map;c.rev2Index=map;c.rev1Index=map;
 for(const k of Object.keys(c.priorIndex))c.priorIndex[k]=map[c.priorIndex[k]];
}

return {expandEarlyChapters};
})();
modules["docs/v1.7/v1.6.1/timeline-patch.js"]=(function(){
const {restoreMiddle}=modules["docs/v1.7/v1.5/middle-chapters.js"];
const {expandEarlyChapters}=modules["docs/v1.7/v1.5/early-chapters.js"];
// Timeline continuity revision, Ver.1.5. Existing authored/approved wording is retained.
// Source: Ver1.3 scenario full text; 2026-11-05 scenario integration (author vs old draft);
// 2026-11-14 government/Rain author transcript. New connective prose is provisional.
// Each insertion is anchored to the previous expanded event, not the mutable raw index.
const rows={
0:[
 [0,'before',new URLSearchParams(location.search).get('prologue')==='original'?'時系列｜高次世界　／　第六案件　プロジェクト・ノア':'時系列｜第六案件 議題: プロジェクト・ノア\n　起案: 須藤　煌星',[]]
],
1:[
 [0,'before','時系列｜長い月日が流れた',[]],
 [14,'after','ラボ｜レインは観測を続けた。メイジは、身体の動かし方を一つずつ確かめていった。',['メイジ','レイン']]
],
2:[
 [0,'before','時系列｜歩行試験を終えた後　／　シェルター外縁',[]],
 [8,'before','遺跡｜二人は外縁を離れ、父の記録を探して遺跡へ向かった。',['メイジ','レイン']]
],
3:[
 [0,'before','時系列｜探索から戻った後　／　ラボの居住区',[]],
 [13,'after','居住区｜襲撃が収まった後、ジェシカとアンジェは居住区を片付けた。メイジは、仲間という言葉をまだ十分に理解できずにいた。',['メイジ','レイン','ジェシカ','アンジェ']]
],
4:[
 [0,'before','時系列｜その後　／　州境の街',[]],
 [7,'before','街路｜追手を退けた後、レインが二人に追いついた。',['レイン','メイジ','ロザ']],
 [13,'before','路地｜街での騒ぎを避け、ロザは自宅へ向かった。',['ロザ','メイジ','レイン']],
 [16,'before','ロザ｜見ろ！家宅捜索受けてるじゃないか！押収された！あぁ、もうダメだ……',['ロザ','メイジ','レイン']],
 [22,'before','ロザ｜明日からどうしよう……',['ロザ','コロ','メイジ','レイン']],
 [23,'before','時系列｜その日のうちに　／　ラボへ帰還',[]],
 [24,'after','回想｜あの男は、危険を認識していた。逃走する機会もあった。しかし、他者の救助を優先した。',['ロザ','メイジ']],
 [24,'after','回想｜その後、自身の安全が脅かされている状況で、飼い犬の救出を試みている。いずれも、生存確率を低下させる行動だった。',['ロザ','コロ']],
 [24,'after','メイジ｜…………。彼の判断基準については、引き続き観察が必要だ。',['メイジ']]
],
5:[
 [0,'before','時系列｜しばらく後　／　探索と戦闘を重ねた三人',[]],
 [3,'after','荒野｜ロザは倒れた妖狐に剣を向けなかった。彼女を見逃し、二人はその場を離れた。',['メイジ','ロザ','那由多']],
 [4,'before','時系列｜数日後　／　荒野',[]],
 [4,'before','荒野｜別の場所で、那由多は追い詰められていた。しくじった彼女を始末しようと、ヘルオルが現れた。',['那由多','ヘルオル']],
 [4,'before','荒野｜探索中のロザがその場に出くわす。逃げ道を探すより先に、那由多の方へ走った。',['那由多','ロザ','ヘルオル']],
 [8,'after','荒野｜ロザは那由多を連れてラボへ戻った。追手の気配が消えるまで、外へは出られなかった。',['ロザ','那由多','メイジ']],
 [9,'before','時系列｜翌日　／　ラボの居住区',[]],
 [13,'after','居住区｜最初のうち、那由多はロザのそばを離れようとしなかった。レインの姿を見ると、ロザの後ろに隠れた。',['那由多','ロザ','レイン']],
 [13,'after','レイン｜……何よ。取って食べやしないわよ。',['那由多','ロザ','レイン']],
 [13,'after','那由多｜…………。',['那由多','ロザ','レイン']],
 [13,'after','ロザ｜ぐええッ！　ちょっと、首！',['那由多','ロザ','レイン']],
 [14,'before','時系列｜数日が過ぎた　／　ラボの暮らし',[]],
 [14,'before','居住区｜メイやアンジェとも顔を合わせるようになった。食事の時間になると、四人分の皿が並ぶ。',['那由多','レイン','ロザ','メイジ','アンジェ','メイ']],
 [14,'before','那由多｜……私のもあるの！？',['那由多','レイン','ロザ','メイジ']],
 [14,'before','レイン｜作りすぎちゃったから……。',['那由多','レイン','ロザ','メイジ']],
 [15,'before','時系列｜ある日の食事　／　那由多の過去',[]],
 [20,'before','時系列｜別の日　／　ラボの資料端末',[]],
 [20,'before','ラボ｜那由多は資料に映し出された人物を指した。',['那由多','レイン','ロザ','メイジ']]
],
6:[
 [0,'before','時系列｜一方、因果無き災厄のアジト',[]],
 [2,'before','時系列｜ラボ　／　ある朝',[]],
 [4,'before','ラボ｜四人目の皿だけが空いている。三人は那由多を迎えに向かった。',['レイン','ロザ','メイジ']],
 [5,'before','時系列｜同じ頃　／　円卓の間',[]],
 [5,'before','円卓の間｜那由多は唇を噛んだ。',['那由多','アルゲノン','ヘルオル']],
 [10,'before','円卓の間｜外から近づく足音。追いついた三人が姿を現す。',['レイン','メイジ','ロザ','那由多','アルゲノン','ヘルオル']],
 [14,'before','通路｜煙に紛れて四人は逃げ出した。退路でナナシが立ちはだかる。',['メイジ','レイン','ロザ','那由多','ナナシ']],
 [19,'before','時系列｜アジトを脱出した後',[]]
],
7:[
 [0,'before','時系列｜那由多が戻り、しばらくして　／　AREA-OASIS',[]],
 [14,'after','バベル出口｜外へと続く道が開いた。四人は乾いた風の中へ足を踏み出した。',['メイジ','レイン','ロザ','那由多']]
],
8:[
 [0,'before','時系列｜後日　／　ロザが帰ってこない夜',[]],
 [8,'before','時系列｜一方　／　敵の収容区',[]],
 [13,'before','時系列｜捜索の末　／　収容区への到着',[]],
 [23,'before','時系列｜救出後　／　ラボの療養室',[]],
 [24,'before','療養室｜治療の間、コロは何度もロザのそばへやってきた。那由多は、歩けるようになるのを待った。',['ロザ','那由多','コロ']],
 [24,'after','時系列｜数週間の治療を経て　／　リハビリ',[]],
 [33,'before','時系列｜さらに回復した頃　／　居住区',[]],
 [35,'before','時系列｜その後　／　レインの父を捜す旅を再開',[]],
 [39,'before','遺跡｜捜索を重ね、残された記録と照らし合わせながら、ようやく奥へ向かう。',['メイジ','レイン']],
 [49,'after','時系列｜遺骨を持ち帰った後　／　ラボ',[]],
 [51,'before','時系列｜その後の食事　／　レインのためのシチュー',[]],
 [56,'before','時系列｜しばらく後　／　レインは探索を休止し研究に専念',[]],
 [59,'after','レイン｜それから父の遺したあの遺跡のコアも。',['レイン','メイジ','ロザ','パッツェ']],
 [62,'before','時系列｜パッツェが仲間になってから　／　ラボ',[]],
 [65,'before','時系列｜ある日の中庭　／　パッツェと絵を描く',[]],
 [67,'after','回想｜幼いレインとジオ。父は、足もとの植物を一緒に見に行った。',['レイン','ジオ']],
 [67,'after','レイン｜ざっそうっていうの？',['レイン','ジオ']],
 [67,'after','ジオ｜うん、雑草というのがどんなものか、見に行こうか。',['レイン','ジオ']],
 [67,'after','レイン｜いろんな種類があるね。これは、青色がきれい……',['レイン','ジオ']],
 [67,'after','ジオ｜これはツユクサだよ。\nレイン。本当は雑草という草はないんだ。全ての種は、個性と存在意義を持っている。研究者なら、時には解像度を上げて見ないといけないよ。',['レイン','ジオ']],
 [67,'after','ジオ｜だが、雑草といわれる草はみんな強いね。パパもそうありたいと思っているよ。',['レイン','ジオ']],
 [68,'before','時系列｜中庭　／　現在',[]],
 [71,'before','時系列｜別の日　／　戦いの先の暮らしを語る',[]]
],
9:[
 [0,'before','時系列｜後日　／　戦線から帰投した兵たち',[]],
 [22,'before','時系列｜後日　／　敵に捕らえられたジェシカとの再会',[]],
 [22,'before','格納庫｜逃走を終えた一行は、後にこの場所へたどり着いた。現れた機体には、見覚えのある部品が残っていた。',['メイジ','レイン','ロザ','ジェシカ']]
],
10:[
 [0,'before','時系列｜その後　／　二つに分かれた戦線',[]],
 [5,'before','時系列｜一方　／　別働隊の戦場',[]],
 [8,'before','時系列｜戦線が合流し、増援が現れる',[]],
 [22,'after','戦場｜那由多はパッツェの残した場所を振り返った。そして、仲間たちに別れを告げて修行へ向かった。',['那由多','ロザ','レイン','メイジ']]
],
11:[
 [0,'before','時系列｜那由多が修行に出た後　／　ロザの作業場',[]],
 [2,'before','作業場｜ロザは三つの事例を何度も照らし合わせた。理論を確かめるため、出力を抑えた試験を行う。',['ロザ']],
 [5,'before','時系列｜その頃　／　ラボのメイジ',[]],
 [7,'before','時系列｜後日　／　政府からの命令',[]],
 [9,'before','時系列｜同じ頃　／　レインの拘束先',[]],
 [9,'after','敵｜レイン女史。貴様ならわかるだろう？民草の命がいくら失われようと！所詮は雑草！そこで朽ち果てているような、な！　弱きは駆逐される！それ以上でも以下でもない。',['レイン','敵']],
 [9,'after','レイン｜これはスベリヒユ。\nこんな大地にも根を張るたくましい植物。……雑草という名の草はないわ……人も同じでしょう。',['レイン','敵']],
 [9,'after','敵｜減らず口を！まだわかっていないようだな。私が上、お前は下だ！その事を理解させてやるッ！',['レイン','敵']],
 [9,'after','敵｜その目があの男！ジオ・バラードに似ているッ！　ご自慢の知性も奪い去り！廃人にしてくれるッッ！！',['レイン','敵']],
 [9,'after','拘束室｜レインは隠していたスタングレネードを放ち、脱出した。',['レイン','敵']],
 [10,'before','時系列｜出発前　／　メイジとロザ',[]],
 [14,'before','通信｜レインの名で発令された任務に、彼女自身の言葉が追加された。',['メイジ']],
 [16,'before','時系列｜一方、地上　／　メイジが狭間へ向かった後',[]],
 [20,'before','地上｜修行へ出ていた那由多が、戦線に戻った。',['レイン','ロザ','那由多']],
 [22,'before','地上｜かつて救われた者たちも、次々と戦線に加わる。メイジのいない地上で、残された者たちが人類を守る戦いを続けた。',['レイン','ロザ','那由多']]
],
12:[
 [0,'before','時系列｜地上の総力戦と並行して　／　時空の狭間',[]],
 [8,'before','任務｜次元城の隔離。地上の防衛。達成された任務の表示が切り替わる。',['メイジ']],
 [8,'before','任務｜「生きて帰って来い」　──　任務失敗。',['メイジ']]
],
13:[
 [0,'before','時系列｜タイムアンカーを断った後　／　残された任務',[]]
],
14:[
 [0,'before','時系列｜地上　／　戦いの後',[]],
 [1,'before','時系列｜後の戦争',[]],
 [2,'before','時系列｜さらに年月が流れて',[]],
 [3,'before','時系列｜レインの生涯が終わり、長い時が過ぎた',[]],
 [4,'before','時系列｜時空の狭間からの帰還　／　かつての地上とは異なる時代',[]],
 [12,'before','時系列｜その後　／　荒野',[]]
]};
const overrides={
 '5.4':['ロザ','那由多','ヘルオル'],
 '5.6':['ロザ','那由多'],'5.7':['ロザ','那由多'],'5.8':['ロザ','那由多'],
 '8.8':['ロザ','拷問者'],'8.9':['ロザ','拷問者'],'8.10':['ロザ','拷問者'],'8.11':['ロザ','拷問者'],'8.12':['ロザ','拷問者'],
 '8.48':['ロザ','メイジ','レイン'],'8.50':['メイジ','レイン'],
 '11.9':['レイン','敵'],'11.16':['レイン'],'11.19':['レイン','ロザ','ヘルオル'],'11.20':['レイン','ロザ','那由多']
};
const replacements={'5.4':'荒野｜追い詰められた妖狐に影が落ちた。狙われているのは、もうこちらの二人ではない。ロザは彼女を脇に抱えた。','8.59':'レイン｜パッツェには、メイジの集めた戦闘データとワーム細胞、私の幼少期の思考データを持たせているの。'};

// Author transcript: 主軸シナリオ整理_007, messages 1d10bb35, ccb66719,
// a906e940, 152d49cd, 99206bed. Wording retained, including original spelling.
// The separate 011 exchange about enduring injustice is NOT inserted here.
const nayutaConfession=[
  "レイン｜大事な話があるの。単刀直入に効くわね。あなた、人を殺したことはあるの？",
  "那由多｜………………ある。",
  "レイン｜……それはどうして？",
  "那由多｜レインは、これまでに妖狐を見た事がある？",
  "レイン｜いいえ、あなたがはじめて。",
  "那由多｜そうだよね。とても珍しいんだって。",
  "那由多｜みんなそういうの。お前はとても珍しいって。どこに逃げても追ってくるの。",
  "那由多｜そうやって逃げてるうちに、あの人たちに出会ったの。",
  "那由多｜あの人が指を振ると……私を追いかけてきたハンターの一人が、バラバラになった。",
  "那由多｜お前もやってみろって。お前にはその力があるって。",
  "那由多｜私が手を振ると……目の前の男が炎に包まれて……怖いのに……その時、私は笑っていたと思う",
  "那由多｜それから私は力を磨き続けた……",
  "那由多｜逃げて、殺して、逃げて逃げて、殺して、逃げて、殺して、殺して、殺して、殺して……",
  "レイン｜そんな危なっかしい子、放っとけないじゃない……"
];
function restoreNayutaConfession(c){
 const from=c.events.indexOf('那由多｜レインは、これまでに妖狐を見た事がある？');
 const last=c.events.indexOf('ロザ｜そんなもん、慣れる必要ねえ。',from);
 if(from<0||last<from||!c.events.slice(from,last+1).includes('那由多｜人も、殺したよ。……いいの、慣れてるから。'))throw Error('那由多の原案復元位置が見つかりません');
 const end=last+1,count=end-from,delta=nayutaConfession.length-count,origin=c.origin[from];
 // Map existing v1.5 saved positions, without shifting the anchors used by older saves.
 const map=i=>i<from?i:i>=end?i+delta:from;
 c.rev1Index={};
 for(let i=0;i<=c.events.length;i++)c.rev1Index[i]=map(i);
 c.events.splice(from,count,...nayutaConfession);
 c.origin.splice(from,count,...nayutaConfession.map(()=>origin));
 const casts={};
 for(const [i,v] of Object.entries(c.timelineCast))if(+i<from||+i>=end)casts[map(+i)]=v;
 for(let i=0;i<nayutaConfession.length;i++)casts[from+i]=['メイジ','レイン','ロザ','那由多'];
 c.timelineCast=casts;
 for(const k of Object.keys(c.priorIndex))c.priorIndex[k]=map(c.priorIndex[k]);
}

function addSistersIncident(c){
 if(c.id!==3)return;
 const field=c.events.indexOf('@居住区｜メイジ｜メイ,アンジェ,ジェシカ'),j=c.events.indexOf('ジェシカ｜残リ二本ヲ誰ニ頼ム気ダ？　……伏セナ、メイジ！');
 if(field<0||j<0)throw Error('寒色の姉妹たち：イベント位置不明');
 const cast=['メイジ','レイン','アンジェ','ジェシカ','メイ'];
 const events=[],origins=[],casts={},map={},sources={};
 const add=(e,o,who,label)=>{const i=events.length;events.push(e);origins.push(o);if(who!==undefined)casts[i]=who;if(label)sources[i]=label;};
 c.events.forEach((e,i)=>{
  if(i===field)add('アンジェ｜メイを捕まえてくれる？',null,cast,'author-request');
  map[i]=events.length;
  if(i===j){
   add('ジェシカ｜残リ二本ヲ誰ニ頼ム気ダ？',c.origin[i],cast);
   add('居住区｜ガシャーン！！　入口の方から激しい破壊音が響いた。',null,cast,'author-request');
   add('アンジェ｜な、なに！？',null,cast,'author-request');
   add('居住区｜破壊音の方から侵入体が現れた。',null,cast,'provisional');
   add('ジェシカ｜伏セナ！アンジェ！メイ！\n　オイ　メイジ！行ケルナ！？',c.origin[i],cast);
  }else add(e,c.origin[i],c.timelineCast[i],c.earlySources?.[i]);
 });
 map[c.events.length]=events.length;
 c.events=events;c.origin=origins;c.timelineCast=casts;c.earlySources=sources;c.rev4Index=map;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

// Chapter 7–9 restoration. Author wording is kept separate from provisional connective prose.
// Sources: 009 USER94; 007 85a91fb1, efde6a84; 011 H0225,H0227,H1012,H1014; 012 H0016,H0018.
const lateRows={
 "7": [
  [
   "AREA-OASIS｜居住区の外へ延びる通路。非常口の上の表示が、何年も同じ数字で止まっている。",
   "after",
   [
    "AREA-OASIS｜人々を外界の危険から守るためのシェルター。その出口は、今も閉ざされたままだ。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "provisional"
  ],
  [
   "ＣＡＧＥ｜ガガガ……資格者1名　権限ヲ……移管……",
   "before",
   [
    "中枢｜停止しかけたＣＡＧＥの正面に、メイジが立っている。"
   ],
   [
    "メイジ",
    "ＣＡＧＥ"
   ],
   "provisional"
  ],
  [
   "中枢｜鳥籠の厳父　→　鳥籠の慈母",
   "after",
   [
    "中枢｜権限移管の表示が消える。誰に移されたのかは、表示されなかった。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "provisional"
  ],
  [
   "レイン｜外へ通じる扉と、もうひとつ。……同じ仕組みではなさそうね。",
   "after",
   [
    "隔壁｜片方はシェルターの外へ通じている。もう片方は開かない。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "provisional"
  ]
 ],
 "8": [
  [
   "ロザ｜……。",
   "after",
   [
    "収容区｜問いは繰り返された。それでもロザは、レインの居場所を明かさなかった。"
   ],
   [
    "ロザ",
    "拷問者"
   ],
   "provisional"
  ],
  [
   "収容区｜監視兵を退けた一行は奥の部屋へ向かった。",
   "after",
   [
    "収容区｜扉の向こうに、傷ついたロザの姿があった。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "provisional"
  ],
  [
   "メイジ｜……感情の昂りを覚えた。",
   "after",
   [
    "収容区｜あれほど危険を恐れていた男が、自分の身を守るために仲間を売ることはなかった。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "provisional"
  ],
  [
   "ロザ｜……しゃあねえな。ほれ。",
   "after",
   [
    "居住区｜那由多を背負って歩くロザ。少しずつ、以前の暮らしが戻ってきた。"
   ],
   [
    "ロザ",
    "那由多",
    "コロ"
   ],
   "provisional"
  ],
  [
   "メイジ｜だから、私が背負う。",
   "after",
   [
    "遺跡｜メイジはレインからジオの遺骨を受け取り、自分の背に負った。"
   ],
   [
    "メイジ",
    "レイン"
   ],
   "provisional"
  ],
  [
   "ロザ｜……そうか、親父さん見つかったんだな。…………俺も、手を合わせてもいいか？",
   "after",
   [
    "ラボ｜ロザは静かに手を合わせた。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ"
   ],
   "provisional"
  ],
  [
   "ジェシカ｜……アリガトナ、那由多。",
   "replace",
   [
    "ジェシカ｜那由多、アリガトナ"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ"
   ],
   "author-011-H1012"
  ],
  [
   "レイン｜…………",
   "after",
   [
    "ラボ｜ロザの何気ない一言に、レインはメイジの方を見た。これまでとは違う気持ちが、胸に残った。"
   ],
   [
    "レイン",
    "メイジ",
    "ロザ",
    "パッツェ"
   ],
   "provisional"
  ]
 ],
 "9": [
  [
   "前哨地｜帰投した兵たちが、古い端末の前で順番を待っている。",
   "after",
   [
    "ロザ｜おっ！シントーシュラインだ！手を合わせて行こうぜ！",
    "レイン｜疲れたわね、一息つきましょうか。",
    "那由多｜？？　2回お礼して、2回手を叩いて、1回お礼だっけ？"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-007-85a91fb1"
  ],
  [
   "端末｜セーブ中……",
   "replace",
   [
    "端末｜セーブ中です……電源を切らないでください……"
   ],
   [],
   "author-007-efde6a84"
  ],
  [
   "ヘルオル｜……おいおい。誰が休んでいいっつったよ？",
   "before",
   [
    "前哨地｜記録の途中、ヘルオルがシントーシュラインを破壊した。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ",
    "ヘルオル"
   ],
   "author-setting-007"
  ],
  [
   "ジェシカ｜電磁波カ……スマン、アタシハ　動ケナクナル……オ嬢ト　メイジモ　厳シソウダ。",
   "replace",
   [
    "ジェシカ｜電磁波カ……スマン、アタシハ　動ケナクナル……オ嬢ト　メイジモ　厳シソウダ",
    "ジェシカ｜アレダケ　言ッテテ　スマナイガ、今ハ　ロザト　ナユタガ　頼リダナ……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-012-H0016"
  ],
  [
   "レイン｜照準が……一割も外すなんて。ロザ、那由多、お願い！",
   "replace",
   [
    "メイジ｜む……ジャミングを受けているようだ　反応が遅れてしまう",
    "レイン｜私も銃のフォーカスが絞れないわ……普通の銃って当てるの難しいのね……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-012-H0018"
  ],
  [
   "レイン｜照準が……一割も外すなんて。ロザ、那由多、お願い！",
   "after",
   [
    "前線｜レインの射撃は十発のうち九発が命中した。それでも、普段の精度には及ばない。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-setting-012-H0018"
  ],
  [
   "ジェシカ｜那由多。ロザガ　オ前ヲ生カスト言ッタ時……何甘ッチョロイコト言ッテンダト思ッタ。……デモ、殺サナクテヨカッタヨ。",
   "before",
   [
    "前線｜ジェシカは仲間を背にして、敵に向かってファイティングポーズを取った。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-setting-011-H0225"
  ],
  [
   "ジェシカ｜那由多。ロザガ　オ前ヲ生カスト言ッタ時……何甘ッチョロイコト言ッテンダト思ッタ。……デモ、殺サナクテヨカッタヨ。",
   "after",
   [
    "那由多｜ちょっと！ジェシカも……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0225"
  ],
  [
   "ジェシカ｜ロザ。今ハ　オ前ニ任セル。……メイジ、オ嬢ヲ頼ンダゼ。",
   "replace",
   [
    "ジェシカ｜ロザ　オマエハ　意外ト　骨ノアル　男ダ　ソノママ　励メヨ！",
    "ロザ｜なんだよ……それじゃ、まるで……",
    "ジェシカ｜メイジ！アタシハ　ショウジキ！オマエガ　オ嬢ヲ　泣カシタ日、　殺シテヤロウト　思ッタ！",
    "ジェシカ｜デモ　オマエノ　存在ガ　オ嬢の中デ　大キク　ナルニ　ツレテ…… オ嬢ノ　トナリニ　タツノハ　オマエダッテ　思ッタ　悔シイ　ケドナ！",
    "メイジ｜……",
    "ジェシカ｜レイン　ト　パッツェ　ヲ　守レヨ！",
    "メイジ｜了解した"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0225"
  ],
  [
   "ジェシカ｜パッツェ。オ嬢ノ言ウコト、タマニハ聞イテヤンナ。",
   "replace",
   [
    "ジェシカ｜パッツェ！アンタハ　子ドモダ！最強ニナンテ　ナラナクテイイ！子ドモ　ラシク　遊ビナ！",
    "パッツェ｜……うん……",
    "ジェシカ｜ソシテ　オ嬢！　イヤ、レイン！",
    "ジェシカ｜アンタハ　アタシノ　誇リダ。",
    "ジェシカ｜泣キ虫ダッタ　アンタガ　コンナニ……",
    "ジェシカ｜アンタガ　アタシニ　心ヲ　クレタンダ",
    "ジェシカ｜ドウカ　幸セニナ……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0225"
  ],
  [
   "レイン｜ジェシカ、あなたの場所もあるわ。早く！",
   "replace",
   [
    "レイン｜だめ……あなたも来るのよ、ジェシカ……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0225"
  ],
  [
   "ジェシカ｜オ嬢。ココガ　アタシノ　最終到達点　ナノサ。",
   "replace",
   [
    "前線｜ジェシカはチッチッチ、と指を振った。",
    "ジェシカ｜ココガ　アタシノ　最終到達点　ナノサ"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0225"
  ],
  [
   "前線｜ジェシカは拳を構え、人差し指を左右に振った。",
   "replace",
   [],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0225"
  ],
  [
   "ジェシカ｜ダッテ　ソノ方ガ　カッコイイダロ？",
   "after",
   [
    "レイン｜カッコよくなくていいから……生きて……お願いだから",
    "前線｜敵がなだれ込んできた。直後、脱出ポッドが起動する。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ",
    "パッツェ"
   ],
   "author-011-H0227"
  ]
 ]
};
function restoreLateChapters(c){
 const rows=lateRows[c.id];if(!rows)return;
 const old=c.events, oldOrigin=c.origin, oldCast=c.timelineCast;
 for(const [anchor] of rows)if(old.filter(e=>e===anchor).length!==1)throw Error('Late chapter anchor missing: '+anchor);
 const events=[],origin=[],casts={},map={},sources={};
 const add=(e,o,cast,source)=>{const i=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[i]=cast;if(source)sources[i]=source;};
 old.forEach((e,i)=>{
  const matching=rows.filter(r=>r[0]===e);
  const emit=(where)=>{for(const [,p,lines,cast,label] of matching)if(p===where)for(let j=0;j<lines.length;j++)add(lines[j],where==='replace'&&j===0?oldOrigin[i]:null,cast,label)};
  emit('before');map[i]=events.length;
  if(matching.some(r=>r[1]==='replace'))emit('replace');else add(e,oldOrigin[i],oldCast[i],c.middleSources?.[i]||c.earlySources?.[i]);
  emit('after');
 });
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.lateSources=sources;c.rev6Index=map;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index','rev5Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

// Rev8: chapter 8 author transcript (010 U1682,U1740,U1743,U1747,U1758,U1870).
function restoreRozaTranscript(c){
 if(c.id!==8)return;
 const captive=['ロザ','拷問者'], rescue=['メイジ','レイン','那由多','ロザ'];
 const lab=['メイジ','レイン','ロザ','パッツェ'];
 const revisions={
  '拷問者｜あの女の居場所を言え。':[['拷問者｜ロザぁ。命乞いをしろ。あの女の居場所を言えッッ',captive,'author-010-U1740']],
  '拷問者｜聞こえねえのか？':[['拷問者｜金もくれてやる。さあ吐け！',captive,'author-010-U1743']],
  'ロザ｜……。':[['ロザ｜…………飯がうまいんだよ。',captive,'author-010-U1743'],['拷問者｜そうかあ。お前もういいわ。',captive,'author-010-U1747'],['拷問者｜喜べよ。お前明日のニュースに載るぜ',captive,'author-010-U1747'],['拷問者｜目障りなんだよ、俺たちに刃向かう愚かな5人……お前は今死ぬがな',captive,'author-010-U1758']],
  'ロザ｜……レインの飯が、うまいんだよ。':[['ロザ｜いてて。すまんメイジ、姐さん、那由多。',rescue,'author-010-U1682'],['ロザ｜助かったよ。今度ばかりは死ぬかと思った',rescue,'author-010-U1682']],
  'ロザ｜つまりこの子は……２人の子どもみたいなもんだな！':[['ロザ｜つまりこの子は……',lab,'author-010-U1870'],['ロザ｜2人の子どもみたいなもんだな！',lab,'author-010-U1870']]
 };
 const after={'那由多｜ロザ……？':[['収容区｜那由多は黙り込んだ。メイジもまた、静かに怒っていた。',rescue,'provisional-010-U1921']]};
 for(const anchor of [...Object.keys(revisions),...Object.keys(after)])if(c.events.filter(e=>e===anchor).length!==1)throw Error('Roza transcript anchor missing: '+anchor);
 const events=[],origin=[],casts={},sources={},map={};
 const add=(e,o,cast,label)=>{const i=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[i]=cast;if(label)sources[i]=label;};
 c.events.forEach((e,i)=>{
  map[i]=events.length;
  if(revisions[e])revisions[e].forEach(([v,cast,label],j)=>add(v,j===0?c.origin[i]:null,cast,label));
  else add(e,c.origin[i],c.timelineCast[i],c.lateSources?.[i]);
  for(const [v,cast,label] of after[e]||[])add(v,null,cast,label);
 });
 map[c.events.length]=events.length;
 c.events=events;c.origin=origin;c.timelineCast=casts;c.lateSources=sources;c.rev7Index=map;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index','rev5Index','rev6Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

// Rev9: author transcript / scene restoration, chapters 10–12.
// 005 user 435,439,441,447,451,455; 007 0467,0473,0246,0248;
// 002 user 28; 010 U2259,U2294,U2297; 003-3 user 236; 004 user 313;
// 012 H0174,H0178,H0180,H0182. Added connective lines are marked provisional.
const endingRows={
10:[
 ['戦場｜タチバナが命を賭して刻んだひびが、空絶のカクリの盾を走る。','before',['戦場｜タチバナはカクリの盾だけを執拗に狙っていた。メイジの一撃が、あの盾に阻まれないように。'],['タチバナ','空絶のカクリ'],'author-setting-007-0473'],
 ['タチバナ｜メイジ……あとは任せたよ……','before',['戦場｜盾にひびが入った。タチバナはそれを確かめ、ようやく安堵の表情を浮かべた。'],['タチバナ','メイジ','空絶のカクリ'],'author-setting-007-0467'],
 ['ロザ｜キャンドルエンド……使った奴が、必ず死ぬのかよ。','before',['別働隊｜最後の炎が消える。術者自身の命も、その技に費やされた。'],['ロザ','レイン','那由多','ピエロ'],'author-setting-012-H0174'],
 ['戦場｜また四つ。さらに四つ。那由多の炎が細っていく。奥にそびえる巨大な影から、また同じ姿が降りてきた。','after',['レイン｜あの巨体がネームレスを生産しているのね……。','メイジ｜増援を止めなければ、戦線を維持できない。','戦場｜生産済みの機体も残っていた。倒しても倒しても、仲間の消耗が先に進んでいく。'],['メイジ','レイン','ロザ','那由多','パッツェ'],'provisional-010-U2294-U2297'],
 ['戦場｜メイジの手に、小さなコアが残った。','before',['戦場｜巨体も、残っていたネームレスの群れも、もう動かなかった。'],['メイジ','レイン','ロザ','那由多'],'author-setting-010-U2297']
],
11:[
 ['作業場｜ロザは記録を書き足した。試験に使った岩と、紙に書いた数値を交互に見た。','after',['作業場｜那由多の魔法を間近で見続けてきた経験をもとに、ロザは独自の理論を組み立てていた。'],['ロザ'],'author-setting-012-H0195'],
 ['ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。','before',['時系列｜回想　／　パッツェがまだいた頃','回想｜那由多がメイジを怖いと言っていたのを聞き、ロザは人間性を育てる方法を考えた。'],['ロザ','那由多'],'author-setting-005-435'],
 ['ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。','before',['ロザ｜お前には命助けられたからな……リベラルアーツっていうのか？俺もお前も教養がねえ。文化というものに触れてみようぜ','回想｜ロザは自分の伝手で講師を呼んだ。'],['ロザ','メイジ'],'author-005-439'],
 ['ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。','before',['音楽講師｜なんですかこの不協和音は……もはや兵器ッ！','俳諧講師｜わびさびの心は人種を問わないと思いますが……二進数はちょっと……','身体表現の講師｜すごくヘタだ！才能がねえ！','回想｜帰り路で売れない画家の絵を見て、メイジが立ち止まった。','ロザ｜……やってみるか？','画家｜偉そうな事は言えないが……あなたが今一番に思い描いた人を書くべきだと思います','メイジ｜……','ロザ｜……','ロザ｜……姐さんだろ？','メイジ｜……！','回想｜メイジは描き始めた。'],['ロザ','メイジ'],'author-005-439'],
 ['ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。','before',['レイン｜？？？'],['レイン','メイジ','ロザ'],'author-005-439'],
 ['ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。','before',['時系列｜現在　／　ラボ','ラボ｜襲撃を経ても、絵は焼けずに残っていた。'],['メイジ'],'author-setting-005-439'],
 ['通信｜発令者　レイン・バラード。敵主力を時空の狭間に誘導し、次元城を隔離せよ。帰還経路なし。','after',['任務｜任務達成難易度　B'],['メイジ'],'author-setting-003-3-236'],
 ['メイジ｜…………妥当な判断だ。','after',['ラボ｜メイジとロザは、レインが国から名士として招かれ、一時的に出向しているものと思っていた。'],['メイジ','ロザ'],'author-setting-005-439'],
 ['ロザ｜……おい。これ、持ってけ。餞別だ。','before',['ラボ｜出立前。メイジはレインの肖像画を仕上げようとしていた。ロザが部屋に入ってきた。'],['メイジ','ロザ'],'author-setting-005-439'],
 ['ロザ｜……おい。これ、持ってけ。餞別だ。','before',['ロザ｜お前ここにいたのかよ。','ロザ｜姐さんいないのによくそんな正確に描けるな。','メイジ｜……','ロザ｜……やっぱりお前は帰ってくるべきだよ。'],['メイジ','ロザ'],'author-005-447-451'],
 ['ロザ｜……おい。これ、持ってけ。餞別だ。','replace',['ロザ｜お前にゃ必要ないかも知れないが餞別だ。','ロザ｜使え'],['メイジ','ロザ'],'author-005-455'],
 ['メイジ｜ロザ、お前は守りの要となる。頼んだぞ。','after',['ラボ｜メイジは絵を描き上げ、出発した。'],['メイジ','ロザ'],'author-setting-005-441'],
 ['通信追記｜生きて帰って来い。','after',['任務｜任務達成難易度　B　→　SS'],['メイジ'],'author-setting-003-3-236'],
 ['地上｜レインの前に巨大な魔法機械が立つ。エンジン音が割り込んだ。車体を横滑りさせて、ロザが飛び降りる。','before',['地上｜出力試験に費やした時間のため、ロザの到着はぎりぎりになった。'],['ロザ','レイン'],'author-setting-012-H0180-H0182']
],
12:[
 ['狭間｜明かりがひとつ、開いた戸口から漏れている。皿が四枚。鍋のふたが小刻みに鳴った。','after',['回想｜かつて仲間と囲んだ食卓。遺跡を巡り、時にはのんびり暮らす。手にしていた日常だった。'],['メイジ','レイン','ロザ','那由多'],'provisional-007-60c86f29'],
 ['狭間｜手を伸ばす。温かい。……一度触れたものから、自分で手を離した。','before',['回想｜出発前のラボ。ロザの言葉がよみがえる。'],['メイジ','ロザ'],'provisional'],
 ['狭間｜手を伸ばす。温かい。……一度触れたものから、自分で手を離した。','before',['ロザ｜……やっぱりお前は帰ってくるべきだよ。'],['メイジ','ロザ'],'author-005-447-reprise'],
 ['任務｜次元城の隔離。地上の防衛。達成された任務の表示が切り替わる。','replace',['任務｜次元城を隔離せよ　──　任務完了','任務｜地上を守れ　──　任務完了'],['メイジ'],'author-setting-004-313']
]};
function restoreEndingChapters(c){
 const rows=endingRows[c.id]?.filter(r=>r[1]!=='skip');if(!rows)return;
 const old=c.events, oldOrigin=c.origin, oldCast=c.timelineCast;
 for(const [anchor] of rows)if(old.filter(e=>e===anchor).length!==1)throw Error('Ending chapter anchor missing: '+anchor);
 const events=[],origin=[],casts={},map={},sources={};
 const add=(e,o,cast,source)=>{const i=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[i]=cast;if(source)sources[i]=source;};
 old.forEach((e,i)=>{
  const matching=rows.filter(r=>r[0]===e);
  const emit=(where)=>{for(const [,p,lines,cast,label] of matching)if(p===where)for(let j=0;j<lines.length;j++)add(lines[j],where==='replace'&&j===0?oldOrigin[i]:null,cast,label)};
  emit('before');map[i]=events.length;
  if(matching.some(r=>r[1]==='replace'))emit('replace');else add(e,oldOrigin[i],oldCast[i],c.lateSources?.[i]||c.middleSources?.[i]||c.earlySources?.[i]);
  emit('after');
 });
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.endingSources=sources;c.rev8Index=map;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index','rev5Index','rev6Index','rev7Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

// Rev10: two fireworks scenes (013 festival; 011 mountain lab) and Rain's return (010 af49c5fa).
// Chapter placements and connective narration are provisional. Do not reveal the fireworks' source.
function restoreFestivalAndReturn(c){
 if(![7,8,11].includes(c.id))return;
 const old=c.events,oldOrigin=c.origin,oldCast=c.timelineCast;
 const events=[],origin=[],casts={},sources={},map={};
 const add=(e,o,cast,label)=>{let i=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[i]=cast;if(label)sources[i]=label;};
 const existing=i=>{map[i]=events.length;add(old[i],oldOrigin[i],oldCast[i],c.endingSources?.[i]||c.lateSources?.[i]||c.middleSources?.[i]||c.earlySources?.[i]);};
 const at=anchor=>{const i=old.indexOf(anchor);if(i<0||old.lastIndexOf(anchor)!==i)throw Error('Rev10 anchor missing: '+anchor);return i;};
 const lines=(arr,cast,label)=>arr.forEach(e=>add(e,null,cast,label));
 if(c.id===7){
  const pair=['ロザ','那由多'];
  const start=at('時系列｜那由多が戻り、しばらくして　／　AREA-OASIS');
  if(start!==0)throw Error('Festival insertion point changed');
  lines(['時系列｜那由多が戻った後　／　夏祭り'],[],'provisional-placement');
  lines(['街路｜屋台の並ぶ通りにロザと那由多がやってきた。那由多は射的の景品の簪に目を留めた。'],pair,'author-setting-013-festival');
  lines(['街路｜ロザは何度も射的に挑戦した。ようやく簪を手に入れた頃には、ずいぶんお金を使ってしまっていた。'],pair,'author-setting-013-festival');
  lines(['那由多｜ありがとう！でも、すごくお金使っちゃったね……ごめん……','ロザ｜これくらい全然大丈夫だぜ！！','ロザ｜（明日から昼飯はもやしだな）'],pair,'author-source-013-festival');
  lines(['街路｜夜空に音が響いた。'],pair,'provisional');
  lines(['那由多｜な、なに！？','ロザ｜これ、花火の音だ……でもなんでだ？花火なんてもう何年も見てないぞ'],pair,'author-source-013-festival');
  lines(['街路｜夜空に花火が広がった。'],pair,'author-setting-013-festival');
  lines(['那由多｜きれい……','ロザ｜いいもん見れたな'],pair,'author-source-013-festival');
  old.forEach((e,i)=>existing(i));
 }else if(c.id===8){
  const all=['メイジ','レイン','パッツェ','ロザ','那由多','ジェシカ','メイ','アンジェ','タチバナ'];
  old.forEach((e,i)=>existing(i));
  lines(['時系列｜別の日の夜　／　山上のラボ'],[],'provisional-placement');
  lines(['ラボ｜食事を終えた九人は、庭に出ていた。','ラボ｜メイジ、レイン、パッツェ。少し離れてロザと那由多。食卓のそばにはジェシカ、メイ、アンジェ。タチバナもそこにいた。','ラボ｜丘の向こうから音が響き、夜空に花火が開いた。','ラボ｜九つの花火が夜空を彩る。光が広がるたび、庭にいるみんなの顔がよく見えた。'],all,'author-setting-011-fireworks');
  lines(['遠景｜タチバナは丘の方へ目を向けた。花火の逆光の中に、どこかで見たことのある人影が立っていた。'],['タチバナ'],'author-setting-011-fireworks');
  lines(['ラボ｜庭のみんなは、夜空を見上げていた。'],all,'provisional');
 }else{
  const escape=at('拘束室｜レインは隠していたスタングレネードを放ち、脱出した。');
  const depart=at('滑走路｜かつて道が切れていた場所に、足場がある。踏み込むたびに、仲間の声が遠くなった。');
  const command=at('時系列｜後日　／　政府からの命令');
  const intimidate=at('敵｜減らず口を！まだわかっていないようだな。私が上、お前は下だ！その事を理解させてやるッ！');
  if(escape>=depart)throw Error('Unexpected escape order');
  old.forEach((e,i)=>{
   if(i===escape)return;
   existing(i);
   if(i===command)lines(['ラボ｜バリア技術を人類救済に活用したいという政府からの正式な招請を、レインは受けていた。'],['レイン'],'author-setting-010-519f96b8');
   if(i===intimidate)lines(['拘束室｜男はレインの顎を持ち上げた。レインは視線を逸らさなかった。'],['レイン','敵'],'author-setting-010-3111dec9');
   if(i===depart){
    lines(['時系列｜メイジの出発後　／　レインの拘束先'],[],'author-setting-010-583ef5f9');
    existing(escape);
    lines(['時系列｜翌日　／　ラボ'],[],'author-setting-010-af49c5fa');
    lines(['レイン｜ハァ……ハァ……ロザ！メイジは？','ロザ｜姐さん……昨夜出ていって……すごい衝撃音がしたよ','ロザ｜どうやってメイジをこっちに呼び戻すんだ？','レイン｜……遅かったっ……'],['レイン','ロザ'],'author-010-af49c5fa');
   }
  });
 }
 map[old.length]=events.length;
 c.events=events;c.origin=origin;c.timelineCast=casts;c.rev9Index=map;c.additionalSources=sources;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index','rev5Index','rev6Index','rev7Index','rev8Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

// Rev11: omitted author dialogue and scene beats. 2026-12-07 festival author message,
// 011 U120, 007 4ec2fce1. New transition narration is provisional.
const missingRows={
 6:[
 ['時系列｜アジトを脱出した後','before',['時系列｜一行が去った後　／　アジト'],[],'provisional'],
 ['時系列｜アジトを脱出した後','before',['ナナシ｜ヘルオル……様……','ヘルオル｜ナナシ……お前弱かったんだなァ！','ヘルオル｜ご苦労！安らかに眠れ！'],['ナナシ','ヘルオル'],'author-007-4ec2fce1'],
 ['時系列｜アジトを脱出した後','before',['通路｜ヘルオルは倒れたナナシを足で踏み躙った。'],['ナナシ','ヘルオル'],'author-setting-007-4ec2fce1']
 ],
 7:[
 ['街路｜屋台の並ぶ通りにロザと那由多がやってきた。那由多は射的の景品の簪に目を留めた。','replace',['街路｜屋台の並ぶ通りにロザと那由多がやってきた。','ロザ｜夏祭りだよ。お前はじめてなのか？','ロザ｜給料入ったから、なんでも買ってやるぞ！','ロザ｜昔は花火ってのがあってな。綺麗なんだぜ。また見てえなあ……','那由多｜あ！あれ欲しいな！','ロザ｜かんざしか。あれは射的の景品なんだよ。姐さんならすぐ取れそうだけど……','ロザ｜よし、俺がとってやる'],['ロザ','那由多'],'author-source-20261207-festival']
 ],
 8:[
 ['ラボ｜丘の向こうから音が響き、夜空に花火が開いた。','before',['レイン｜そろそろ、中に戻りましょうか。'],['メイジ','レイン','パッツェ','ロザ','那由多','ジェシカ','メイ','アンジェ','タチバナ'],'author-setting-011-U120']
 ]
};
function restoreOmittedScenes(c){
 const rows=missingRows[c.id];if(!rows)return;
 const old=c.events,oldOrigin=c.origin,oldCast=c.timelineCast;
 for(const [anchor] of rows)if(old.filter(e=>e===anchor).length!==1)throw Error('Rev11 anchor missing: '+anchor);
 const events=[],origin=[],casts={},sources={},map={};
 const add=(e,o,cast,label)=>{let i=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[i]=cast;if(label)sources[i]=label;};
 old.forEach((e,i)=>{
  const matching=rows.filter(r=>r[0]===e);
  const emit=where=>{for(const [,pos,lines,cast,label] of matching)if(pos===where)lines.forEach((v,j)=>add(v,where==='replace'&&j===0?oldOrigin[i]:null,cast,label));};
  emit('before');map[i]=events.length;
  if(matching.some(r=>r[1]==='replace'))emit('replace');else add(e,oldOrigin[i],oldCast[i],c.additionalSources?.[i]||c.endingSources?.[i]||c.lateSources?.[i]||c.middleSources?.[i]||c.earlySources?.[i]);
  emit('after');
 });
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.rev10Index=map;c.omittedSources=sources;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index','rev5Index','rev6Index','rev7Index','rev8Index','rev9Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

// Rev12: corpus audit against 4189 indexed author messages, not AI continuations.
// Ambiguous placement is labeled provisional-placement; source IDs match the archive.
const corpusRows={
2:[
 ['レイン｜守るとか守られるとか勝手に決めないでくれる？　自分のことくらい自分で守れるわよ。','before',['メイジ｜主人を守るのが私の役目だろう','レイン｜やめなさい。\n私はそんな事を望んでいません。'],['メイジ','レイン'],'011-0480/provisional-placement']
],
4:[
 ['ロザ｜なんだこの豪邸は！？','after',['時系列｜居住区で暮らし始めた頃','ロザ｜難しいことはわからねえけどさ……','ロザ｜先を見過ぎて今が楽しめないのはもったいなくねえか？','ロザ｜…………いやすまん、雇用主に対して失礼だったな……すみません','レイン｜いいえ、ありがとうロザ'],['ロザ','レイン'],'010-0264']
],
5:[
 ['ロザ｜ぐええッ！　ちょっと、首！','replace',['居住区｜メイジを見た那由多は、ロザの肩に飛び乗った。','ロザ｜那由多お前……首が……'],['ロザ','那由多','メイジ','レイン'],'007-0026'],
 ['ロザ｜ぐええッ！　ちょっと、首！','after',['レイン｜那由多。あなたなんで私たちを襲ってきたの？'],['レイン','那由多','ロザ'],'007-0027'],
 ['食卓｜レインの顔色をうかがいながら、那由多が鍋を下ろした。皿は四枚。','after',['時系列｜居住区　／　ある日の遊び','那由多｜ロザ！ロザは召使いね！','ロザ｜お嬢様、わたくしめも多忙の身でして……お遊びに付き合っている時間はございません'],['ロザ','那由多'],'007-0070']
],
6:[
 ['ヘルオル｜アルゲノン。お前が何を買ってるかわからんが……三流は悪党としても三流ってこった。','after',['ヘルオル｜わかっただろ？こいつは使えねえ。根っこが俺たちとは違うんだ。','ヘルオル｜同じ世界から来たんだかなんか知らんが、殺すか、どうしても使いたいんなら……まだまだ調整がいるな。俺はそんな価値があるとは思わんが。'],['ヘルオル','アルゲノン','那由多'],'007-0060'],
 ['円卓の間｜光が弾けた。レインが那由多に手を伸ばしている。','after',['アルゲノン｜どうやら客人が来たようだ','ヘルオル｜ほぉ……生きてやがったか'],['アルゲノン','ヘルオル','那由多','レイン','メイジ','ロザ'],'007-0060'],
 ['ヘルオル｜空は真っ赤に染めてやるさ。','before',['ヘルオル｜帰すと思うのか？','レイン｜ええ','円卓の間｜レインは銃を撃った。','ヘルオル｜なんだお前……イカれてんな'],['ヘルオル','レイン','メイジ','ロザ','那由多'],'007-0083'],
 ['ロザ｜煙幕ゥ！','after',['メイジ｜一旦引くぞ。追いつかれたら、私が止める。'],['メイジ','ロザ','レイン','那由多'],'007-0085/pronoun-current'],
 ['ナナシ｜答えは磁力ッ！　もう手遅れだマヌケェ！','before',['ナナシ｜メイジとか言ったな？お前は死ぬッ！','通路｜ナナシの鎌がメイジをかすめた。','ナナシ｜……触れたな？'],['ナナシ','メイジ'],'007-0092/0094']
],
7:[
 ['時系列｜那由多が戻り、しばらくして　／　AREA-OASIS','before',['時系列｜別の日　／　道中','那由多｜ロザはサムライなの？','ロザ｜そんなものは100年前に滅びたよ。\nサムライってのがどんなものか今となってはよくわからないけど、剣を握ってりゃそれってわけじゃないだろうさ。\n\nそれより俺はニンジャが好きだな！','ロザ｜お狐様を見た者は死ぬって逸話があるらしいぞ。お前じゃないよな？','那由多｜何それ！そんなのはじめて聞いた！'],['ロザ','那由多'],'009-0022/011-0144/provisional-placement'],
 ['AREA-OASIS｜人々を外界の危険から守るためのシェルター。その出口は、今も閉ざされたままだ。','before',['時系列｜探索中　／　タチバナとの合流','道中｜共闘した隻腕の男、タチバナが一行に加わった。','タチバナ｜詳しくは言えないが、ある程度の未来が俺には見える……いつか説明するよ。'],['タチバナ','メイジ','レイン','ロザ','那由多'],'007-0325/0353/provisional-placement']
],
8:[
 ['療養室｜コロがベッドのそばから動こうとしなかった。','after',['療養室｜レインが一人でロザを看ていた。','ロザ｜姐さん、面目ない……護衛が助けられてちゃ、世話ねえな……','レイン｜今は無理に話さなくていいから。','レイン｜動かないで。'],['ロザ','レイン'],'010-0314']
],
9:[
 ['那由多｜？？　2回お礼して、2回手を叩いて、1回お礼だっけ？','after',['タチバナ｜セーブポイントだな。寄って行こう。'],['タチバナ','ロザ','レイン','那由多','メイジ'],'007-0375']
],
10:[
 ['タチバナ｜……ほんの少しでいい。ここに、傷がつけば。','before',['タチバナ｜中庸では届かない。','タチバナ｜蛮勇のみが道を開く。'],['タチバナ'],'007-0509/0512'],
 ['戦場｜誰もすぐには言葉を発さなかった。メイジは小さなコアを掌に収めた。','after',['戦場｜レインはメイジのそばから動かなかった。','レイン｜メイジ、そこにいて……'],['メイジ','レイン'],'番外006-0059/current-name'],
 ['戦場｜那由多はパッツェの残した場所を振り返った。そして、仲間たちに別れを告げて修行へ向かった。','after',['時系列｜パッツェを失った後　／　別の戦線','戦場｜タチバナが残した盾の傷を頼りに、メイジはカクリとの決戦に臨む。'],['メイジ','空絶のカクリ'],'番外006-0029']
],
11:[
 ['時系列｜後日　／　政府からの命令','before',['時系列｜決戦前　／　レインとメイジ','レイン｜もう、二人で逃げちゃおうか……','ラボ｜レインはじっとメイジの目を見た。','レイン｜…………','レイン｜…………','レイン｜…………','レイン｜……なんてね。冗談だから真に受けないで。'],['レイン','メイジ'],'番外006-0059/provisional-placement'],
 ['野狐の影｜九つの尾が空を覆う。那由多はちらりとロザを見て、すぐに前を向いた。','after',['ロザ｜もふもふだ……（ゴクリ）いや、いかん！'],['ロザ','那由多','レイン'],'番外006-0027']
],
13:[
 ['!六幹部｜32｜メイジ｜6｜six','before',['幹部｜気でも触れたか？こちらは6人だぞ','後継機｜俺は貴様の後継機……いわば上位互換というものだ','後継機｜反応速度、演算能力、出力。すべて俺が上回っている……圧倒的にィィ！','武人｜お前の相手はこの私だ','幹部｜殲滅スル……','幹部｜スクラップにしてやるよ！','狭間｜最後の一人が無言で武器を展開した。'],['メイジ'],'004-0167/0168/番外006-0191'],
 ['!六幹部｜32｜メイジ｜6｜six','after',['幹部｜俺たちが……たった一人にだとォ！','後継機｜馬鹿なァ！スペックではこの俺がぁぁぁぁ……','武人｜お見事','幹部｜バトルレコードヲ　転送シマシタ','幹部｜クソァ！','狭間｜倒れたはずの最後の一人が、執念の一撃を放つ。'],['メイジ'],'004-0169']
],
14:[
 ['荒野｜砂の上に横たわるメイジの傍らに、ローブをまとった人影が膝をついた。そっと砂を払い、その身体を抱き上げた。','after',['時系列｜後日','テイマー｜ほとんど回路が焼き切れていて……ここまで帰って来たこと自体が不思議なんです。'],['テイマー','那由多'],'011-0423']
 ]
};
function restoreCorpusAudit(c){
 const rows=corpusRows[c.id];if(!rows)return;
 const old=c.events,oldOrigin=c.origin,oldCast=c.timelineCast;
 for(const [anchor] of rows)if(old.filter(e=>e===anchor).length!==1)throw Error('Rev12 anchor missing: '+anchor);
 const events=[],origin=[],casts={},sources={},map={};
 const add=(e,o,cast,label)=>{let i=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[i]=cast;if(label)sources[i]=label;};
 const emit=(e,where,i)=>{for(const [,pos,lines,cast,label] of rows.filter(r=>r[0]===e))if(pos===where)lines.forEach((v,j)=>add(v,where==='replace'&&j===0?oldOrigin[i]:null,cast,label));};
 const existing=i=>{map[i]=events.length;add(old[i],oldOrigin[i],oldCast[i],c.omittedSources?.[i]||c.additionalSources?.[i]||c.endingSources?.[i]||c.lateSources?.[i]||c.middleSources?.[i]||c.earlySources?.[i]);};
 const kakuri=c.id===10?old.indexOf('!空絶のカクリ｜72｜メイジ｜1'):-1;
 old.forEach((e,i)=>{
  if(i===kakuri)return;
  emit(e,'before',i);map[i]=events.length;
  if(rows.some(r=>r[0]===e&&r[1]==='replace'))emit(e,'replace',i);else existing(i);
  emit(e,'after',i);
 });
 if(kakuri>=0)existing(kakuri);
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.rev11Index=map;c.corpusSources=sources;
 for(const k of ['priorIndex','rev1Index','rev2Index','rev3Index','rev4Index','rev5Index','rev6Index','rev7Index','rev8Index','rev9Index','rev10Index'])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

const TIMELINE_REV=100;
function restoreRev17(c){
 const memory='メイジ｜あの男の両膝は震えていた。犬を抱えたまま、あの男は一歩も動かなかった。';
 if(c.id===8){
  const at=c.events.indexOf('回想｜それでも、あの男はコロから離れなかった。')+1;
  if(at<=0)return;
  const map=i=>i<at?i:i+1;
  const count=c.events.length;
  c.rev17Index=Object.fromEntries(Array.from({length:count+1},(_,i)=>[i,map(i)]));
  c.events.splice(at,0,memory);
  c.origin.splice(at,0,null);
  c.timelineCast=Object.fromEntries(Object.entries(c.timelineCast).map(([k,v])=>[map(+k),v]));
  c.timelineCast[at]=['メイジ','レイン','那由多'];
  if(c.corpusSources)c.corpusSources=Object.fromEntries(Object.entries(c.corpusSources).map(([k,v])=>[map(+k),v]));
  for(const k of ['priorIndex',...Array.from({length:16},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])c[k]=Object.fromEntries(Object.entries(c[k]).map(([key,v])=>[key,map(v)]));
  return;
 }
 if(c.id!==4)return;
 const at=c.events.indexOf(memory);
 const greeting='レイン｜ごめんなさい……私たちのせいね。ラボに居住区があるから、しばらくそこで暮らしてください';
 if(at<0||c.events[at+1]!=='ロザ｜明日からどうしよう……'||c.events[at+2]!==greeting)return;
 const map=i=>i<=at?i:i+2;
 const lift=idx=>Object.fromEntries(Object.entries(idx||{}).map(([k,v])=>[k,map(v)]));
 c.rev17Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,map(i)]));
 c.events.splice(at,3,'メイジ｜何故避けなかった？','コロ｜ワン！','メイジ｜……犬を庇ったのか','ロザ｜明日からどうしよう……',
  'レイン｜ごめんなさい……私たちのせいね。\nラボに居住区があるから、\nしばらくそこで暮らしてください');
 c.origin.splice(at,3,c.origin[at],null,null,c.origin[at+1],c.origin[at+2]);
 c.timelineCast=Object.fromEntries(Object.entries(c.timelineCast).map(([k,v])=>[map(+k),v]));
 for(let j=at;j<at+5;j++)c.timelineCast[j]=['メイジ','レイン','ロザ','コロ'];
 if(c.corpusSources)c.corpusSources=Object.fromEntries(Object.entries(c.corpusSources).map(([k,v])=>[map(+k),v]));
 for(const k of ['priorIndex',...Array.from({length:16},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])c[k]=lift(c[k]);
}
const koseiPrologueLine='須藤煌星｜我々には義務があります。\n人類という種として選択をする義務が。';
function restoreRev16(c){
 if(c.id!==0||new URLSearchParams(location.search).get('prologue')==='original')return;
 const anchor=c.events.findIndex(e=>e.startsWith('?先に読む資料を選ぶ｜'));
 if(anchor<0)return;
 const at=anchor+1,map=i=>i<at?i:i+1;
 c.rev15Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,map(i)]));
 c.events.splice(at,0,koseiPrologueLine);c.origin.splice(at,0,null);
 c.timelineCast=Object.fromEntries(Object.entries(c.timelineCast).map(([i,v])=>[map(+i),v]));
 c.timelineCast[at]=['須藤煌星'];
 for(const k of ['priorIndex',...Array.from({length:14},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map(c[k][i]);
}
function applyTimeline(data){
 for(const c of data){
  const prev=c.events.slice(),origin=c.origin.slice(),r=rows[c.id]||[];
  c.events=[];c.origin=[];c.timelineCast={};c.priorIndex={};
  const push=(e,o,cast,oldIndex)=>{
   const i=c.events.length;c.events.push(e);c.origin.push(o);
   if(cast!==undefined)c.timelineCast[i]=cast;
   if(oldIndex!==undefined)c.priorIndex[oldIndex]=i;
  };
  const insert=(i,where)=>{for(const [at,pos,e,cast] of r)if(at===i&&pos===where)push(e,null,cast)};
  for(let i=0;i<prev.length;i++){
   // Roza is at home, not at the excavation site. Preserve his exact line
   // but move it after the return journey and its time/location transition.
   if(c.id===8&&i===48)continue;
   insert(i,'before');push(replacements[c.id+'.'+i]||prev[i],origin[i],overrides[c.id+'.'+i],i);
   // The previous "return road" narration belongs before the home transition.
   if(c.id===8&&i===49)continue;
   insert(i,'after');
   if(c.id===8&&i===50){insert(49,'after');push(prev[48],origin[48],overrides['8.48'],48)}
  }
  c.priorIndex[prev.length]=c.events.length;
  if(c.id===5)restoreNayutaConfession(c);
  if(c.id===4){
   const at=c.events.indexOf('ロザ｜銃刀法違反んんん！');
   if(at<0)throw Error('銃を取り出す場面が見つかりません');
   const map=i=>i<at?i:i+1;
   c.rev2Index={};
   for(let i=0;i<=c.events.length;i++)c.rev2Index[i]=map(i);
   c.rev1Index=c.rev2Index;
   c.events.splice(at,0,'街路｜レインは銃を取り出した。');
   c.origin.splice(at,0,null);
   c.timelineCast=Object.fromEntries(Object.entries(c.timelineCast).map(([i,v])=>[map(+i),v]));
   c.timelineCast[at]=['レイン','メイジ','ロザ'];
   for(const k of Object.keys(c.priorIndex))c.priorIndex[k]=map(c.priorIndex[k]);
  }
  expandEarlyChapters(c);
  addSistersIncident(c);
  restoreMiddle(c);
  restoreLateChapters(c);
  restoreRozaTranscript(c);
  restoreEndingChapters(c);
  restoreFestivalAndReturn(c);
  restoreOmittedScenes(c);
  restoreCorpusAudit(c);
  restoreRev13(c);
  restoreRev14(c);
  restoreRev15(c);
  restoreRev16(c);
 }
 return data;
}
// A revision uses the exact index table from the canonical storyline, not a guessed cap.
function timelineSaveMap(s,data,ch){
 const mapping=ch=>(ch===2&&s.timelineRev>=86&&s.timelineRev<=98?data[ch]?.rev98Index:null)||(ch===5&&Number.isInteger(s.timelineRev)&&s.timelineRev>=78&&s.timelineRev<=97?data[ch]?.rev97Index:null)||(ch===8&&Number.isInteger(s.timelineRev)&&s.timelineRev>=71&&s.timelineRev<=97?data[ch]?.rev97Index:null)||(ch===4&&s.timelineRev===96?data[ch]?.rev96Index:null)||(ch===4&&s.timelineRev===95?data[ch]?.rev95Index:null)||(ch===4&&Number.isInteger(s.timelineRev)&&s.timelineRev>=75&&s.timelineRev<=94?data[ch]?.rev94Index:null)||(ch===14&&Number.isInteger(s.timelineRev)&&s.timelineRev>=82&&s.timelineRev<=90?data[ch]?.rev90Index:null)||(ch===2&&Number.isInteger(s.timelineRev)&&s.timelineRev>=73&&s.timelineRev<=85?data[ch]?.rev85Index:null)||(ch===3?(legacyMapping(ch)||(Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<=83?data[ch]?.rev84Index:null)||(Number.isInteger(s.timelineRev)&&s.timelineRev>=84&&s.timelineRev<=91?data[ch]?.rev91Index:null)||(s.timelineRev===92?data[ch]?.rev92Index:null)||(s.timelineRev===93?data[ch]?.rev93Index:null)):null)||(ch===14&&s.timelineRev===81?data[ch]?.rev81Index:null)||(ch===14&&s.timelineRev===80?data[ch]?.rev80Index:null)||(ch===14&&Number.isInteger(s.timelineRev)&&s.timelineRev>=72&&s.timelineRev<=79?data[ch]?.rev79Index:null)||(ch===11&&Number.isInteger(s.timelineRev)&&s.timelineRev>=72&&s.timelineRev<=78?data[ch]?.rev78Index:null)||(ch===5&&s.timelineRev===77?data[ch]?.rev77Index:null)||(ch===5&&s.timelineRev===76?data[ch]?.rev76Index:null)||(ch===5&&Number.isInteger(s.timelineRev)&&s.timelineRev>=67&&s.timelineRev<=75?data[ch]?.rev75Index:null)||(ch===4&&s.timelineRev===74?data[ch]?.rev74Index:null)||(ch===7&&Number.isInteger(s.timelineRev)&&s.timelineRev>=58&&s.timelineRev<=74?data[ch]?.rev74Index:null)||(ch===4&&Number.isInteger(s.timelineRev)&&s.timelineRev>=46&&s.timelineRev<=73?data[ch]?.rev73Index:null)||(ch===2&&Number.isInteger(s.timelineRev)&&s.timelineRev>=60&&s.timelineRev<=72?data[ch]?.rev72Index:null)||(ch===11&&Number.isInteger(s.timelineRev)&&s.timelineRev>=61&&s.timelineRev<=71?data[ch]?.rev71Index:null)||(ch===14&&Number.isInteger(s.timelineRev)&&s.timelineRev>=64&&s.timelineRev<=71?data[ch]?.rev71Index:null)||(ch===8&&s.timelineRev===70?data[ch]?.rev70Index:null)||legacyMapping(ch)||(ch===8&&Number.isInteger(s.timelineRev)&&s.timelineRev>=61&&s.timelineRev<=69?data[ch]?.rev69Index:null)||(ch===9&&Number.isInteger(s.timelineRev)&&s.timelineRev>=33&&s.timelineRev<=68?data[ch]?.rev68Index:null)||(ch===6&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<=67?data[ch]?.rev67Index:null)||(ch===5&&s.timelineRev===66?data[ch]?.rev66Index:null)||(ch===5&&s.timelineRev===65?data[ch]?.rev65Index:null)||(ch===5&&Number.isInteger(s.timelineRev)&&s.timelineRev>=57&&s.timelineRev<=64?data[ch]?.rev64Index:null)||(ch===14&&s.timelineRev===63?data[ch]?.rev63Index:null)||(ch===14&&s.timelineRev===62?data[ch]?.rev62Index:null)||(ch===14&&Number.isInteger(s.timelineRev)&&s.timelineRev>=39&&s.timelineRev<=61?data[ch]?.rev61Index:null)||(ch===8&&Number.isInteger(s.timelineRev)&&s.timelineRev>=36&&s.timelineRev<=60?data[ch]?.rev60Index:null)||(ch===2&&s.timelineRev===59?data[ch]?.rev59Index:null)||(ch===2&&Number.isInteger(s.timelineRev)&&s.timelineRev>=41&&s.timelineRev<=58?data[ch]?.rev58Index:null)||(ch===7&&Number.isInteger(s.timelineRev)&&s.timelineRev>=48&&s.timelineRev<=57?data[ch]?.rev57Index:null)||(ch===5&&s.timelineRev===56?data[ch]?.rev56Index:null)||(ch===5&&s.timelineRev===55?data[ch]?.rev55Index:null)||(ch===5&&s.timelineRev===54?data[ch]?.rev54Index:null)||(ch===5&&s.timelineRev===53?data[ch]?.rev53Index:null)||(ch===5&&s.timelineRev===52?data[ch]?.rev52Index:null)||(ch===5&&s.timelineRev===51?data[ch]?.rev51Index:null)||(ch===5&&s.timelineRev===50?data[ch]?.rev50Index:null)||(ch===5&&s.timelineRev===49?data[ch]?.rev49Index:null)||(ch===5&&Number.isInteger(s.timelineRev)&&s.timelineRev>=45&&s.timelineRev<=48?data[ch]?.rev48Index:null)||(ch===7&&s.timelineRev===47?data[ch]?.rev47Index:null)||(ch===7&&Number.isInteger(s.timelineRev)&&s.timelineRev>=35&&s.timelineRev<47?data[ch]?.rev46Index:null)||(ch===4&&Number.isInteger(s.timelineRev)&&s.timelineRev>=44&&s.timelineRev<46?data[ch]?.rev45Index:null)||(ch===5&&Number.isInteger(s.timelineRev)&&s.timelineRev>=20&&s.timelineRev<45?data[ch]?.rev44Index:null)||(ch===4&&s.timelineRev===43?data[ch]?.rev43Index:null)||(ch===4&&s.timelineRev===42?data[ch]?.rev42Index:null)||(ch===4&&Number.isInteger(s.timelineRev)&&s.timelineRev>=22&&s.timelineRev<42?data[ch]?.rev41Index:null)||(ch===2&&Number.isInteger(s.timelineRev)&&s.timelineRev>=28&&s.timelineRev<41?data[ch]?.rev40Index:null)||(ch===12&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<40?data[ch]?.rev39Index:null)||(ch===14&&Number.isInteger(s.timelineRev)&&s.timelineRev>=37&&s.timelineRev<39?data[ch]?.rev38Index:null)||(ch===13&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<38?data[ch]?.rev37Index:null)||(ch===14&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<37?data[ch]?.rev36Index:null)||(ch===8&&s.timelineRev===35?data[ch]?.rev35Index:null)||([7,8].includes(ch)&&s.timelineRev===34?data[ch]?.rev34Index:null)||(ch===7&&Number.isInteger(s.timelineRev)&&s.timelineRev>=29&&s.timelineRev<34?data[ch]?.rev33Index:null)||(ch===8&&Number.isInteger(s.timelineRev)&&s.timelineRev>=32&&s.timelineRev<34?data[ch]?.rev33Index:null)||(ch===9&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<33?data[ch]?.rev32Index:null)||(ch===8&&s.timelineRev===31?data[ch]?.rev31Index:null)||(ch===10&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<31?data[ch]?.rev30Index:null)||(ch===8&&s.timelineRev===30?data[ch]?.rev30Index:null)||(ch===8&&Number.isInteger(s.timelineRev)&&s.timelineRev>=27&&s.timelineRev<30?data[ch]?.rev29Index:null)||(ch===8&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<27?data[ch]?.rev26Index:null)||(ch===2&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<28?data[ch]?.rev27Index:null)||(ch===7&&Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<29?data[ch]?.rev28Index:null);
 const legacyMapping=ch=>s.timelineRev>=26?null:s.timelineRev===25?(ch===7?data[ch]?.rev25Index:null):s.timelineRev===24?(ch===7?data[ch]?.rev24Index:null):s.timelineRev===23?(ch===7?data[ch]?.rev23Index:null):s.timelineRev===22?([7,8].includes(ch)?data[ch]?.rev22Index:null):s.timelineRev===21?([4,7,8].includes(ch)?data[ch]?.rev21Index:null):s.timelineRev===20?([4,7,8,11].includes(ch)?data[ch]?.rev20Index:null):s.timelineRev===19?(data[ch]?.rev19Index||([4,11].includes(ch)?data[ch]?.rev20Index:null)||null):s.timelineRev===18?(data[ch]?.rev18Index||null):s.timelineRev===17?(data[ch]?.rev17Index||null):s.timelineRev===16?(data[ch]?.rev16Index||null):s.timelineRev===15?(data[ch]?.rev15Index||null):s.timelineRev===14?(data[ch]?.rev14Index||null):s.timelineRev===13?(data[ch]?.rev13Index||null):s.timelineRev===12?(data[ch]?.rev12Index||null):s.timelineRev===11?(data[ch]?.rev11Index||null):s.timelineRev===10?(data[ch]?.rev10Index||null):s.timelineRev===9?(data[ch]?.rev9Index||null):s.timelineRev===8?(data[ch]?.rev8Index||null):s.timelineRev===7?(data[ch]?.rev7Index||null):s.timelineRev===6?(data[ch]?.rev6Index||null):s.timelineRev===5?(data[ch]?.rev5Index||null):s.timelineRev===4?(data[ch]?.rev4Index||null):s.timelineRev===3?(data[ch]?.rev3Index||null):s.timelineRev===2?(data[ch]?.rev2Index||null):s.timelineRev===1?(data[ch]?.rev1Index||null):data[ch]?.priorIndex;
 return mapping(ch)||(s.timelineRev===99?data[ch]?.rev99Index:null);
}
function timelineSaveLimit(rev,ch,data){
 const c=data[ch];if(!c)return -1;
 if(rev===TIMELINE_REV)return c.events.length;
 const map=timelineSaveMap({timelineRev:rev},data,ch)||(Number.isInteger(rev)&&rev>=1&&rev<=99?data[ch]?.rev99Index:null);
 return map?Math.max(-1,...Object.keys(map).map(Number)):c.events.length;
}
function migrateTimelineSave(s,data){
 if(!s||s.timelineRev===TIMELINE_REV)return s;
 const c=data[s.c],mapping=ch=>timelineSaveMap(s,data,ch),choiceMapping=ch=>mapping(ch)||data[ch]?.rev99Index;
 const prior=mapping(s.c);
 if(Number.isInteger(s.timelineRev)&&s.timelineRev>=1&&s.timelineRev<TIMELINE_REV&&!prior&&c&&Number.isInteger(s.i)){
  const choice={};for(const [key,value] of Object.entries(s.choice||{})){const [ch,i]=key.split('-').map(Number),mapped=choiceMapping(ch)?.[i];choice[Number.isInteger(mapped)?ch+'-'+mapped:key]=value;}
  return {...s,i:c.rev99Index?.[s.i]??s.i,choice,timelineRev:TIMELINE_REV};
 }
 if(!prior||!Number.isInteger(s.i)||!Object.prototype.hasOwnProperty.call(prior,s.i))return null;
 // Rev1/2 of chapter 4 lacked reliable mappings for the final few source rows.
 // Resume at the nearest earlier known scene rather than discard their save.
 let target=prior[s.i],recovered=false;
 if(!Number.isInteger(target)){
  for(let k=s.i-1;k>=0;k--)if(Number.isInteger(prior[k])){target=prior[k];break;}
  if(!Number.isInteger(target))return null;
  recovered=true;
 }
 const choice={};
 for(const [key,value] of Object.entries(s.choice||{})){
  const [ch,i]=key.split('-').map(Number),mapped=choiceMapping(ch)?.[i];
  choice[Number.isInteger(mapped)?ch+'-'+mapped:key]=value;
 }
 const resume=s.c===4&&s.timelineRev<=74&&Number.isInteger(c?.rozaAcceptanceStart)&&target>c.rozaAcceptanceStart&&target<=c.rozaReturnEnd?c.rozaAcceptanceStart:s.c===4&&s.timelineRev>=22&&s.timelineRev<42?Math.min(target,s.i===13||s.i===14?(c.rev99Index?.[13]??13):Infinity):s.timelineRev===19&&s.c===5&&s.i>=33&&s.i<=42?prior[43]:target;
 const rewindHundred=s.c===12&&s.timelineRev<40&&Number.isInteger(c?.hundredStart)&&resume>=c.hundredStart&&resume<c.hundredEnd;
 return {...s,i:rewindHundred?c.preAnchorStart:resume,...((rewindHundred||recovered)?{point:0}:{}),...(recovered&&!s.legacyRecovery?{legacyRecovery:{c:s.c,i:s.i,timelineRev:s.timelineRev,point:s.point}}:{}),choice,timelineRev:TIMELINE_REV};
}
function timelineCast(base,c,i,speaker,line){
 const explicit=c.timelineCast?.[i];
 return explicit!==undefined?explicit.slice():base(c,i,speaker,line);
}

/* Rev13: targeted author-source restoration. Provisional scene positions are recorded separately. */
const rev13Rows={
 "6": [
  [
   "メイジ｜……先に行け。",
   "after",
   [
    "ロザ｜やったか！？……",
    "通路｜ロザはそっと近づき、石を投げた。",
    "ロザ｜大丈夫そうだな。",
    "メイジ｜ああ……急激に熱を失い完全に停止……つまり死んでいる。",
    "ロザ｜……お前が敵でなくてよかったよ。",
    "通路｜那由多は青ざめた。"
   ],
   [
    "メイジ",
    "ロザ",
    "那由多"
   ],
   "007-16064fd3/author; apparent death, subsequent Helol scene retained"
  ]
 ],
 "8": [
  [
   "食卓｜二口目を運ぶ途中で、レインの手が止まった。父を見つけてから、初めて涙が落ちた。",
   "after",
   [
    "ロザ｜姐さん……こんなかよわい背をしてたのか"
   ],
   [
    "レイン",
    "ロザ",
    "那由多"
   ],
   "006-d3a6cf7a/provisional-placement"
  ]
 ],
 "10": [
  [
   "!ネームレス｜28｜メイジ,レイン,パッツェ｜4",
   "after",
   [
    "ロザ｜メイジお前やり過ぎだろ……辺り一面火の海じゃねーか！"
   ],
   [
    "ロザ",
    "メイジ",
    "レイン",
    "パッツェ"
   ],
   "010-ee465c0a/provisional-placement"
  ]
 ],
 "11": [
  [
   "ロザ｜……理論的には、もっといけるな……",
   "before",
   [
    "作業場｜出力を上げすぎず、ロザは岩を斬った。"
   ],
   [
    "ロザ"
   ],
   "012-71be5d84/author-setting"
  ],
  [
   "ロザ｜姐さんいないのによくそんな正確に描けるな。",
   "replace",
   [
    "ロザ｜っていうか、本人がいないのによくそんなに正確に描けるな。"
   ],
   [
    "メイジ",
    "ロザ"
   ],
   "005-c45d3175/author"
  ],
  [
   "敵｜その目があの男！ジオ・バラードに似ているッ！　ご自慢の知性も奪い去り！廃人にしてくれるッッ！！",
   "after",
   [
    "拘束室｜男はジオへの強い劣等感と逆恨みを抱いていた。"
   ],
   [
    "レイン",
    "敵"
   ],
   "010/author-setting; connective narration provisional"
  ],
  [
   "拘束室｜レインは隠していたスタングレネードを放ち、脱出した。",
   "replace",
   [
    "拘束室｜レインは隙を突いて拘束先から脱出した。"
   ],
   [
    "レイン",
    "敵"
   ],
   "010/escape-method unresolved; neutral interim narration"
  ]
 ],
 "14": [
  [
   "時系列｜地上　／　戦いの後",
   "after",
   [
    "時系列｜後日　／　災厄構成員の手記",
    "手記｜生きているのが不思議な状態で生かされていた",
    "手記｜人間があんな風に奇妙に変形するなんて",
    "手記｜肉屋に並んでいる肉よりもひどい状況",
    "地上｜記録に残された男は、ジオを追い詰め、レインを捕縛し、偽の命令でメイジを送り出した政府関係者だった。ジオの命を奪ったのはアルゲノン直下の別動隊だった。"
   ],
   [],
   "010/author-setting; later disclosure placement provisional"
  ],
  [
   "地上｜戦火のあと。白髪のロザが帰った家に、やがて小さな靴が一足増えた。",
   "before",
   [
    "時系列｜戦いの後　／　ロザとレイン",
    "ロザ｜姐さん……いや、レイン。",
    "ロザ｜結婚してくれ。\nこれからの人生を、あなたと並んで生きていきたい。",
    "レイン｜……ありがとう……\nでも、ごめんなさい。",
    "時系列｜それから、年月が流れた"
   ],
   [
    "ロザ",
    "レイン"
   ],
   "012-47222a62/provisional-placement; unchanged eventual marriage"
  ]
 ]
};
function restoreRev13(c){
 const rules=rev13Rows[c.id]||[],old=c.events,oldOrigin=c.origin,oldCast=c.timelineCast;
 for(const [anchor] of rules)if(old.filter(e=>e===anchor).length!==1)throw Error('Rev13 anchor missing: '+anchor);
 const map={},events=[],origin=[],casts={},sources={};
 const put=(e,o,cast,source)=>{const n=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[n]=cast;if(source)sources[n]=source;};
 old.forEach((e,i)=>{
  const matching=rules.filter(r=>r[0]===e);
  const emit=pos=>matching.filter(r=>r[1]===pos).forEach(([,p,lines,cast,label])=>lines.forEach((v,j)=>put(v,p==='replace'&&j===0?oldOrigin[i]:null,cast,label)));
  emit('before');map[i]=events.length;
  if(matching.some(r=>r[1]==='replace'))emit('replace');else put(e,oldOrigin[i],oldCast[i],c.corpusSources?.[i]);
  emit('after');
 });
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.rev13Sources=sources;c.rev12Index=map;
 for(const k of ['priorIndex',...Array.from({length:11},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

/* Rev14: restore chapter 6 author dialogue and the accompanying stage directions.
Sources: author messages 007-0f5154a4, 6f9f956f, 9de5a1ca, 6c001f56, c2012edd, beaaa1e9, fa3a8f6c; 009-ed135578.
No extra combat, no new dialogue, no change to the later direct Helol encounter. */
const rev14Rows=[
 [
  "ヘルオル｜那由多ぁ。よく言うだろ？　井の中の蛙、大海を知らず……",
  "replace",
  [
   "ヘルオル｜那由多ぁ。よく言うだろ？井の中の蛙、大海を知らず……"
  ],
  "007-9de5a1ca; 009-ed135578"
 ],
 [
  "円卓の間｜ヘルオルが発砲した。その瞬間、レインのバリアが那由多を包んだ。",
  "replace",
  [
   "円卓の間｜ヘルオルが那由多に向けて発砲した。"
  ],
  "007-6c001f56"
 ],
 [
  "レイン｜されど、空の深さを知る。",
  "after",
  [
   "円卓の間｜レインのバリアが那由多を守り、銃弾を弾いた。",
   "ヘルオル｜あ？"
  ],
  "007-6c001f56; 007-9de5a1ca"
 ],
 [
  "円卓の間｜光が弾けた。レインが那由多に手を伸ばしている。",
  "replace",
  [
   "円卓の間｜ドガァン！",
   "円卓の間｜レイン、ロザ、メイジが姿を現した。"
  ],
  "007-0f5154a4; scene order follows existing chronology"
 ],
 [
  "レイン｜帰るわよ。那由多",
  "replace",
  [
   "レイン｜……帰るわよ、那由多。"
  ],
  "007-0f5154a4"
 ],
 [
  "円卓の間｜レインは銃を撃った。",
  "replace",
  [
   "円卓の間｜レインはヘルオルに向けて発砲した。"
  ],
  "007-6c001f56"
 ],
 [
  "ヘルオル｜なんだお前……イカれてんな",
  "after",
  [
   "円卓の間｜ヘルオルはニタァと笑った。"
  ],
  "007-6f9f956f"
 ],
 [
  "ロザ｜煙幕ゥ！",
  "after",
  [
   "円卓の間｜ロザは煙玉を床に投げつけた。"
  ],
  "007-c2012edd; 007-beaaa1e9"
 ],
 [
  "メイジ｜一旦引くぞ。追いつかれたら、私が止める。",
  "after",
  [
   "円卓の間｜ヘルオルは「蹂躙する人知」を発動した。",
   "円卓の間｜ヘルオルにけしかけられた部下たちが重火器で襲いかかった。"
  ],
  "007-fa3a8f6c; Helol does not personally engage"
 ]
];
function restoreRev14(c){
 const rules=c.id===6?rev14Rows:[],old=c.events,oldOrigin=c.origin,oldCast=c.timelineCast;
 for(const [anchor] of rules)if(old.filter(e=>e===anchor).length!==1)throw Error('Rev14 anchor missing: '+anchor);
 const map={},events=[],origin=[],casts={},sources={};
 const six=['レイン','ロザ','メイジ','那由多','ヘルオル','アルゲノン'];
 const put=(e,o,cast,source)=>{const n=events.length;events.push(e);origin.push(o);if(cast!==undefined)casts[n]=cast;if(source)sources[n]=source;};
 old.forEach((e,i)=>{
  const matching=rules.filter(r=>r[0]===e);
  const cast=c.id===6&&i>=21&&i<=33?six:oldCast[i];
  const emit=pos=>matching.filter(r=>r[1]===pos).forEach(([,p,lines,label])=>lines.forEach((v,j)=>put(v,p==='replace'&&j===0?oldOrigin[i]:null,six,label)));
  map[i]=events.length;
  if(matching.some(r=>r[1]==='replace'))emit('replace');else put(e,oldOrigin[i],cast,c.rev13Sources?.[i]);
  emit('after');
 });
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.rev14Sources=sources;c.rev13Index=map;
 for(const k of ['priorIndex',...Array.from({length:12},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}


/* Rev15: confirmed author-audit restorations, provisional connective narration and scene placements.
   Source audit ledger 20261214; 018, separate sequel and unassigned lines excluded. */
const rev15Rows={
 "1": [
  [
   "レイン｜そう。あなたの名前よ。",
   "after",
   [
    "回想｜バラード家の前で行き倒れた四谷吏理は、幼いレインを救って瀕死となり、コールドスリープに入れられた。",
    "回想｜年月を経て成長したレインは、その身体を蘇生させた。"
   ],
   [
    "レイン"
   ],
   "001-01; placement provisional; no higher-world reveal"
  ],
  [
   "メイジ｜記憶を検索しても、それに該当するものはない。",
   "after",
   [
    "蘇生槽｜記憶領域には該当するものがない。\nそれでも身体に残った、由来の分からない感覚が断片的に浮かぶ。"
   ],
   [
    "メイジ",
    "レイン"
   ],
   "001-02; narration"
  ]
 ],
 "2": [
  [
   "レイン｜父はジオ・バラード。遺跡を一つずつ当たってるの。帰ってこない理由くらい、自分で確かめたいのよ。",
   "after",
   [
    "レイン｜そうよ。\n父と母の仕事は、今でも誇りに思っているわ。"
   ],
   [
    "メイジ",
    "レイン"
   ],
   "006-06; connective dialogue provisional"
  ],
  [
   "レイン｜守るとか守られるとか勝手に決めないでくれる？　自分のことくらい自分で守れるわよ。",
   "replace",
   [],
   [
    "メイジ",
    "レイン"
   ],
   "012-01; relocate to ch5"
  ]
 ],
 "4": [
  [
   "勝手口｜天井裏で見つけたコロを抱き、貴重品を一つだけ持って、ロザは家を出た。",
   "after",
   [
    "ロザ｜お前が臆病でよかったよ。"
   ],
   [
    "ロザ",
    "コロ"
   ],
   "007-01"
  ],
  [
   "ロザ｜警官じゃないな……\nなんだあいつら？",
   "after",
   [
    "路地｜メイジに協力したと見なされたロザの家まで、追手は踏み込んでいた。"
   ],
   [
    "ロザ"
   ],
   "007-01; narration"
  ],
  [
   "時系列｜その日のうちに　／　ラボへ帰還",
   "before",
   [
    "街路｜レインの案内で、一行はラボへ向かった。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ"
   ],
   "012-02; provisional location"
  ],
  [
   "ロザ｜なんだこの豪邸は！？",
   "after",
   [
    "ロザ｜なあメイジ。レイン。あんたらは何をやってるんだ？",
    "ロザ｜……昨日首になっちまったんでな。",
    "ロザ｜仕事を探してるんだ。",
    "ラボ｜ロザは二人と握手を交わした。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ"
   ],
   "007-02; placement provisional"
  ]
 ],
 "5": [
  [
   "ロザ｜……お前男なのか？",
   "before",
   [
    "ジェシカ｜コレダケハ　言ウマイト　思ッテタンダガ……",
    "レイン｜守るとか守られるとか勝手に決めないでくれる？自分のことくらい自分で守れるわよ。",
    "レイン｜この子ももう、そんな感じじゃないし……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ"
   ],
   "012-01; Jessica orthography aligned"
  ],
  [
   "レイン｜作りすぎちゃったから……。",
   "after",
   [
    "ロザ｜まあ、とりあえず食えよ……うまいぜ、これ"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "010-08"
  ],
  [
   "ロザ｜お嬢様、わたくしめも多忙の身でして……お遊びに付き合っている時間はございません",
   "after",
   [
    "居住区｜那由多は次にメイジを見上げた。メイジまで召使いにされそうになった。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "007-03"
  ],
  [
   "那由多｜そうやって逃げてるうちに、あの人たちに出会ったの。",
   "before",
   [
    "回想｜教師のような身なりのハンターが、逃げていた那由多の前に現れる。",
    "追手｜おや、こんなところにいたのか",
    "追手｜だめじゃないか……生きてちゃ",
    "回想｜逃げ道を残していたはずの男が、先回りして立っていた。",
    "追手｜これはこれはお久しぶりだね"
   ],
   [
    "那由多",
    "追手"
   ],
   "010-01; flashback"
  ],
  [
   "那由多｜あの人が指を振ると……私を追いかけてきたハンターの一人が、バラバラになった。",
   "after",
   [
    "アルゲノン｜抗え。失うことに、奪われることに、軽んじられることに慣れるな。"
   ],
   [
    "那由多",
    "アルゲノン"
   ],
   "010-01"
  ],
  [
   "那由多｜逃げて、殺して、逃げて逃げて、殺して、逃げて、殺して、殺して、殺して、殺して……",
   "after",
   [
    "那由多｜いいの、慣れてるから",
    "ロザ｜そんなもん、慣れる必要ねえ"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "011-07"
  ],
  [
   "那由多｜因果無き災厄……私を拾って、認めてくれたのがこの人。",
   "after",
   [
    "ラボ｜那由多はふわりと浮き上がる。螺旋を描く炎が、小さな身体を包んだ。",
    "那由多｜実は私、その 因果なき災厄 の四天王なの"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "003-05"
  ]
 ],
 "6": [
  [
   "レイン｜されど、空の深さを知る。",
   "before",
   [
    "円卓の間｜那由多の視界。迫った銃弾が、眼前に開いたバリアに弾かれた。"
   ],
   [
    "那由多",
    "レイン",
    "ヘルオル",
    "アルゲノン",
    "ロザ",
    "メイジ"
   ],
   "007音声-04"
  ],
  [
   "円卓の間｜レインのバリアが那由多を守り、銃弾を弾いた。",
   "replace",
   [],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "007音声-04; moved to before reply"
  ],
  [
   "ナナシ｜答えは磁力ッ！　もう手遅れだマヌケェ！",
   "after",
   [
    "通路｜磁力に引かれる装甲を、メイジは自ら砕いた。",
    "メイジ｜欲しければくれてやる"
   ],
   [
    "メイジ",
    "ナナシ"
   ],
   "007-05"
  ],
  [
   "通路｜ナナシが崩れた。メイジは壁から手を離そうとして、一度、失敗した。",
   "before",
   [
    "通路｜一瞬で間合いを詰めたメイジの双掌打が、ナナシを打ち抜いた。",
    "ロザ｜次元が違う……"
   ],
   [
    "メイジ",
    "ロザ",
    "ナナシ"
   ],
   "007-05"
  ]
 ],
 "7": [
  [
   "ロザ｜夏祭りだよ。お前はじめてなのか？",
   "after",
   [
    "街路｜屋台の呼び込みと、祭りを楽しむ人々の声が響いている。"
   ],
   [
    "ロザ",
    "那由多"
   ],
   "012-02; midgame cameo"
  ]
 ],
 "8": [
  [
   "拷問者｜ロザぁ。命乞いをしろ。あの女の居場所を言えッッ",
   "after",
   [
    "ロザ｜……さあ……忘れちまったな。物覚えがいい方じゃねえんだ",
    "拷問者｜思い出させてくれる！",
    "拷問者｜生まれたことを後悔させてやる……じっくりとな"
   ],
   [
    "ロザ",
    "拷問者"
   ],
   "011-06"
  ],
  [
   "収容区｜問いは繰り返された。それでもロザは、レインの居場所を明かさなかった。",
   "after",
   [
    "収容区｜部屋にロザ一人が残された。",
    "ロザ｜クソッ……あの野郎、むちゃくちゃしやがって……"
   ],
   [
    "ロザ"
   ],
   "011-06"
  ],
  [
   "メイジ｜バイタルサインが減衰している。下がっていろ。……私がやる。",
   "after",
   [
    "那由多｜下がれるわけないでしょ！ぶん殴ってやるんだから！"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "010-10"
  ],
  [
   "ロザ｜姐さん……こんなかよわい背をしてたのか",
   "after",
   [
    "ロザ｜こんなかよわい背で……この世界を背負ってきたっていうのか……"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "パッツェ"
   ],
   "006-09; consecutive placement provisional"
  ],
  [
   "ロザ｜2人の子どもみたいなもんだな！",
   "replace",
   [
    "ラボ｜パッツェの仕草を見ていたロザと那由多は、思わず顔を見合わせた。",
    "ロザ｜2人の子どもみたいなもんだな！",
    "ラボ｜その言葉がレインに届いたことに気づき、二人はびくっとした。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "パッツェ"
   ],
   "011-05"
  ],
  [
   "時系列｜別の日の夜　／　山上のラボ",
   "before",
   [
    "時系列｜ある日の食卓",
    "食卓｜普段は飲まないエールに、レインは少し酔っていた。",
    "レイン｜ん？……私の初恋の人。素敵な人だったんだから。でも、もういいの。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "006-08; placement provisional"
  ]
 ],
 "9": [
  [
   "前哨地｜記録の途中、ヘルオルがシントーシュラインを破壊した。",
   "before",
   [
    "ヘルオル｜とりま死んでけやぁ！"
   ],
   [
    "ヘルオル",
    "メイジ",
    "レイン",
    "ロザ",
    "那由多",
    "ジェシカ"
   ],
   "003-02"
  ]
 ],
 "10": [
  [
   "!ネームレス｜28｜メイジ,レイン,パッツェ｜4",
   "replace",
   [
    "!ネームレス｜28｜メイジ,レイン,ロザ｜4"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ"
   ],
   "007音声-02; keep prior Patze encounter"
  ],
  [
   "戦場｜メイジの手に、小さなコアが残った。",
   "after",
   [
    "戦場｜パッツェが残したコアを、メイジは手放さなかった。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ",
    "那由多"
   ],
   "010-07"
  ],
  [
   "!空絶のカクリ｜72｜メイジ｜1",
   "after",
   [
    "時系列｜後日　／　ラボ",
    {text:"ラボ｜パッツェの残したコアを、メイジの左腕へ組み込んだ。左腕の機能が更新された。",eventId:"mage-patze-core-transfer"}
   ],
   [
    "メイジ",
    "レイン"
   ],
   "010-07; no unconfirmed name"
  ]
 ],
 "11": [
  [
   "レイン｜？？？",
   "after",
   [
    "回想｜ロザから絵を描いている理由を聞き、レインはメイジの方を見た。",
    "レイン｜そういう事だったの。",
    "レイン｜あなたはきっと今のままでいい",
    "レイン｜でも絵は見たいわね。……綺麗に描いてね。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ"
   ],
   "005-01"
  ],
  [
   "ラボ｜襲撃を経ても、絵は焼けずに残っていた。",
   "after",
   [
    "ラボ｜メイジは絵の前に立った。"
   ],
   [
    "メイジ"
   ],
   "author correction: remove Shundo-only character"
  ],
  [
   "ラボ｜バリア技術を人類救済に活用したいという政府からの正式な招請を、レインは受けていた。",
   "after",
   [
    "ラボ｜レインはバリアの構造を解析し、弱点を視界に投影する装置をメイジとロザにも渡していた。"
   ],
   [
    "メイジ",
    "レイン",
    "ロザ"
   ],
   "006-06"
  ],
  [
   "敵｜レイン女史。貴様ならわかるだろう？民草の命がいくら失われようと！所詮は雑草！そこで朽ち果てているような、な！　弱きは駆逐される！それ以上でも以下でもない。",
   "replace",
   [
    "ヴィクトール｜レイン女史。貴様ならわかるだろう？民草の命がいくら失われようと！所詮は雑草！そこで朽ち果てているような、な！　弱きは駆逐される！それ以上でも以下でもない。"
   ],
   [
    "レイン",
    "ヴィクトール"
   ],
   "011-08"
  ],
  [
   "敵｜減らず口を！まだわかっていないようだな。私が上、お前は下だ！その事を理解させてやるッ！",
   "replace",
   [
    "ヴィクトール｜減らず口を！まだわかっていないようだな。私が上、お前は下だ！その事を理解させてやるッ！",
    "ヴィクトール｜人類を救おうなどと、思い上がったものだな。お前、自分の身すら守れないというのに"
   ],
   [
    "レイン",
    "ヴィクトール"
   ],
   "011-08"
  ],
  [
   "敵｜その目があの男！ジオ・バラードに似ているッ！　ご自慢の知性も奪い去り！廃人にしてくれるッッ！！",
   "replace",
   [
    "ヴィクトール｜きさまぁーッ　その目で俺を見るな！跪け！命乞いをしろ！！俺に媚びへつらえ！！！",
    "ヴィクトール｜その目があの男！ジオ・バラードに似ているッ！　ご自慢の知性も奪い去り！廃人にしてくれるッッ！！"
   ],
   [
    "レイン",
    "ヴィクトール"
   ],
   "011-08"
  ],
  [
   "地上｜レインの前に巨大な魔法機械が立つ。エンジン音が割り込んだ。車体を横滑りさせて、ロザが飛び降りる。",
   "before",
   [
    "地上｜レインは無骨な半人型の兵器に乗り込んでいた。片眼にモノクル状のスカウター。機体から頭部に配線が伸びている。"
   ],
   [
    "レイン"
   ],
   "006-01"
  ],
  [
   "地上｜ヘルオルの後方から、新たな敵が現れる。飛来した光を、赤い炎が横からさらった。",
   "after",
   [
    "地上｜レインは、何かに気付いたように一瞬だけ目を細めた。すぐに正面の敵へ銃を向け直した。"
   ],
   [
    "レイン",
    "ロザ",
    "ヘルオル"
   ],
   "005-05; no Rita reveal"
  ],
  [
   "!巨大魔法機械｜135｜レイン,那由多,ロザ｜1",
   "after",
   [
    "地上｜解析を続けたレインの片眼は充血し、血の涙が頬を伝った。",
    "地上｜ロザは跳躍した。髪が白く変わっていく。"
   ],
   [
    "レイン",
    "ロザ",
    "那由多"
   ],
   "006-01/02; textual staging"
  ]
 ],
 "12": [
  [
   "@一本道・百の影｜メイジ｜第一陣,第二陣,第三陣,次元城｜百体",
   "after",
   [
    "!狭間の敵｜32｜メイジ｜4"
   ],
   [
    "メイジ"
   ],
   "005-03/010-15; provisional representative wave; makes earlier gift consumption possible"
  ],
  [
   "任務｜「生きて帰って来い」　──　任務失敗。",
   "after",
   [
    "任務｜生還不可能。"
   ],
   [
    "メイジ"
   ],
   "001/004; anchor failure"
  ]
 ],
 "13": [
  [
   "武人｜お前の相手はこの私だ",
   "after",
   [
    "狭間｜武人は、空絶のカクリを倒した相手の力量を自ら確かめようとしていた。"
   ],
   [
    "メイジ",
    "武人"
   ],
   "006-04"
  ],
  [
   "武人｜お見事",
   "after",
   [
    "狭間｜武人はニヤリと笑い、爆裂四散した。"
   ],
   [
    "メイジ",
    "武人"
   ],
   "006-04"
  ],
  [
   "狭間｜倒れたはずの最後の一人が、執念の一撃を放つ。",
   "after",
   [
    "狭間｜その一撃はメイジに命中した。"
   ],
   [
    "メイジ"
   ],
   "006-07"
  ],
  [
   "メイジ｜私がここで退けば、私たちの過去はどうなる。",
   "after",
   [
    "狭間｜アルゲノンが無に還そうとしているのは、仲間たちが生きることのできた歴史だった。"
   ],
   [
    "メイジ",
    "アルゲノン"
   ],
   "004-05"
  ],
  [
   "狭間｜球体がひとつずつ光を失っていく。最後に、小さな音がした。",
   "replace",
   [
    "狭間｜十二の球体がひとつずつ光を失っていく。",
    "狭間｜隠されていた十三個目の球体がメイジを撃った。",
    "狭間｜互いに傷だらけだった。露出した機械の身体で、メイジはなおアルゲノンに迫った。",
    "狭間｜最後にメイジはアルゲノンの喉元に噛みついた。"
   ],
   [
    "メイジ",
    "アルゲノン"
   ],
   "010-03/001-11/004-01; silent return cue moved"
  ]
 ],
 "14": [
  [
   "地上｜記録に残された男は、ジオを追い詰め、レインを捕縛し、偽の命令でメイジを送り出した政府関係者だった。ジオの命を奪ったのはアルゲノン直下の別動隊だった。",
   "after",
   [
    "地上｜その男の名はヴィクトール・ナイスガイ。"
   ],
   [],
   "011-08"
  ],
  [
   "ロザ｜姐さん……いや、レイン。",
   "before",
   [
    "時系列｜メイジが帰らないまま、数年が過ぎた",
    "ロザ｜何やってんだよ……早く帰ってこいよ",
    "時系列｜その翌年"
   ],
   [
    "ロザ"
   ],
   "009-04"
  ],
  [
   "時系列｜それから、年月が流れた",
   "after",
   [
    "地上｜ロザは毎年、レインに人生の伴侶になってほしいと伝えた。やがて二人は結ばれた。"
   ],
   [
    "ロザ",
    "レイン"
   ],
   "009-04"
  ],
  [
   "地上｜後の戦争でロザは帰らなかった。遠い集落に墓ができた。レインは娘をきつく抱きしめた。",
   "replace",
   [
    "地上｜結ばれて十年も経たないうちに、ロザは戦争へ向かった。命を燃やす一撃の代償が、身体に残っていた。",
    "地上｜送り出すレインには、得体の知れない不安があった。",
    "地上｜ロザは帰らなかった。"
   ],
   [
    "レイン",
    "ロザ",
    "ヒルダ"
   ],
   "006-13"
  ],
  [
   "荒野｜長い時間を経て、メイジが地上へ帰還する。",
   "after",
   [
    "任務｜「生きて帰って来い」　──　任務完了。"
   ],
   [
    "メイジ"
   ],
   "004-01; subtle return cue"
  ],
  [
   "時系列｜後日",
   "replace",
   [],
   [],
   "006-16; remove Tamer name disclosure until Shundo"
  ],
  [
   "テイマー｜ほとんど回路が焼き切れていて……ここまで帰って来たこと自体が不思議なんです。",
   "replace",
   [],
   [],
   "006-16; later Shundo dialogue"
  ]
 ]
};
function restoreRev15(c){
 const rules=rev15Rows[c.id]||[],old=c.events,oldOrigin=c.origin,oldCast=c.timelineCast;
 for(const [anchor] of rules)if(old.filter(e=>e===anchor).length!==1)throw Error('Rev15 anchor missing: '+anchor);
 const map={},events=[],origin=[],casts={},sources={},milestoneSources={};
 // Narrative rows may carry permanent semantic IDs; only text is rendered.
 const put=(e,o,cast,source)=>{const n=events.length,row=typeof e==="object"&&e?e:null;events.push(row?row.text:e);origin.push(o);if(cast!==undefined)casts[n]=cast;if(source)sources[n]=source;if(row?.eventId)milestoneSources[n]=row.eventId;};
 old.forEach((e,i)=>{
  const matching=rules.filter(r=>r[0]===e);
  const emit=pos=>matching.filter(r=>r[1]===pos).forEach(([,p,lines,cast,label])=>lines.forEach((v,j)=>put(v,p==='replace'&&j===0?oldOrigin[i]:null,cast,label)));
  emit('before');map[i]=events.length;
  if(matching.some(r=>r[1]==='replace'))emit('replace');else put(e,oldOrigin[i],oldCast[i],c.rev14Sources?.[i]);
  emit('after');
 });
 map[old.length]=events.length;c.events=events;c.origin=origin;c.timelineCast=casts;c.rev15Sources=sources;c.rev14Index=map;if(Object.keys(milestoneSources).length)c.milestoneSources=milestoneSources;
 for(const k of ['priorIndex',...Array.from({length:13},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])for(const i of Object.keys(c[k]))c[k][i]=map[c[k][i]];
}

return {TIMELINE_REV,applyTimeline,migrateTimelineSave,timelineSaveLimit,timelineCast,restoreRev17};
})();

const {spriteUrl,portraitUrl}=modules["docs/v1.7/v1.5/cast-art.js"];
const {fieldFrameUrl}=modules["docs/v1.7/v1.5/walk-art.js"];
const {standingUrl}=modules["docs/v1.7/v1.5/scene-art.js"];
const {hasEventSprite,paintEventSprite,warmEventSprites}=modules["docs/v1.7/v1.5/event-sprites.js"];
const {warmDrawGun,paintDrawGun,drawGunFrame,DRAW_GUN_MS}=modules["docs/v1.7/v1.5/rain-drawgun-motion.js"];
const {artworkFor,paintArtwork,makeFaceImage,expressionForDialogue,warmArtwork,artworkNames,identityFor,artworkImage}=modules["docs/v1.7/v1.6.2/dialogue-art.js"];
const {expand,castFor:baseCastFor,narration,objectDialogue}=modules["docs/v1.7/v1.4/story-patch.js"];
const {applyTimeline,migrateTimelineSave,timelineSaveLimit,timelineCast,TIMELINE_REV,restoreRev17}=modules["docs/v1.7/v1.6.1/timeline-patch.js"];
const castFor=(c,i,speaker,line)=>timelineCast(baseCastFor,c,i,speaker,line);
narration.add('時系列');narration.add('手記');narration.add('バベル出口');
const data=[{"id": 0, "title": "プロローグ", "english": "PROLOGUE", "location": "高次世界／第六案件", "events": ["議場｜窓のない部屋。七人が円卓を囲んでいる。それぞれの席のそばに投票灯があり、ひとつだけ、まだ色がついていない。", "議長席｜プロジェクト・ノア？", "諮問官｜このままでは、あと２年が限界です。", "?先に読む資料を選ぶ｜ノア｜人類の大半をデータ化し、存続に要する資源を抑える。被験者候補は十代。人類を代表する知性を条件とする。｜バベル｜宇宙へ向けて救援を求める。応答が届くまで、人類はここで生き延びなくてはならない。", "議事録｜ウェイン、四谷。技術を担う二人は否認。軍部のタトールと機械工学のバルバラッドは承認。", "社会的責任担当｜こんなこと、倫理的に許されない……と思うんだが……", "議長席｜痛みを伴う選択でしか、道は切り開けない。あなたが最後です。どうか、ご英断を。", "社会的責任担当｜……わかった。同意する。", "議場｜三つ目の灯がともった。誰も拍手をしなかった。"]}, {"id": 1, "title": "覚醒", "english": "AWAKENING", "location": "荒野のシェルター", "events": ["レイン｜聞こえる？　……ねえ。目を開けて。", "蘇生槽｜まぶたを押し上げる。青い髪が、視界いっぱいに広がった。", "レイン｜……お兄さん！", "蘇生槽｜首に回された腕が震えている。動くと、この人の顔が見えなくなる。", "?反応を試す｜腕を上げる｜動いた指先が、彼女の髪に触れる。\n彼女の口角があがり、目元が緩んだ。｜声を出す｜喉が空気を押し出す。彼女が身を寄せて、息を止めた。", "メイジ｜……誰だ？", "レイン｜私よ。レイン。……四谷吏理。あなたの名前は？", "メイジ｜知らない。", "蘇生槽｜腕がほどけた。彼女は濡れた頬を拭い、さっきまで私を見ていた目で、計器を見た。", "@ラボ・歩行試験｜メイジ｜蘇生槽,記録端末", "端末｜生体反応、安定。素体、四谷吏理。移植したワーム細胞は定着。記憶応答、該当なし。", "レイン｜……生きてる。\nそこまでは、うまくいったのね。", "レイン｜Ｍ‐ＡＧＥ。……メイジ。これから、そう呼ぶわ。", "メイジ｜メイジ。……わかった。"]}, {"id": 2, "title": "蒼髪の探究者", "english": "THE AZURE SEEKER", "location": "父の足跡", "events": ["@シェルター外縁｜メイジ｜切れた道,レイン", "メイジ｜道が途切れている。", "レイン｜覚えておきましょう。……それより、足もと。そこ、踏まないでね。", "?何を尋ねる？｜足もとの草｜「雑草という草はない」って。父と歩くと、目の前の草にひとつずつ名前が増えていったの。｜青い髪｜遺伝子を改良したしるし。昔は嫌いだったのよ、この色。……今は、好き。", "レイン｜父はジオ・バラード。遺跡を一つずつ当たってるの。帰ってこない理由くらい、自分で確かめたいのよ。", "メイジ｜私が先に行く。危険があれば、戻れ。", "レイン｜守るとか守られるとか勝手に決めないでくれる？　自分のことくらい自分で守れるわよ。", "@遺跡・外周｜メイジ｜観測器,遺跡の入口｜警戒", "!クリーチャー｜54｜メイジ,レイン｜1", "レイン｜怪我、見せて。……もう塞がってる。", "メイジ｜お前のほうは。", "レイン｜……平気よ。ありがとう。"]}, {"id": 3, "title": "寒色の姉妹たち", "english": "COLD COLOR SISTERS", "location": "ラボの家族", "events": ["アンジェ｜おかえり。メイ！　その足で上がったら、また私が拭くのよ！", "居住区｜小型犬に似た機械が、床に点々と砂を落として逃げた。大きな作業機が一つ目をこちらに向けた。", "ジェシカ｜オ嬢。ソイツ、マタ　自分ノ傷ヲ　数エ忘レテルゼ。", "レイン｜この子はジェシカ。私の両親が作ったの。", "@居住区｜メイジ｜メイ,アンジェ,ジェシカ", "アンジェ｜あら、メイを捕まえてくれたの？\nじゃ、そのまま足、お願いね。", "メイジ｜……四本ともか？", "ジェシカ｜残リ二本ヲ誰ニ頼ム気ダ？　……伏セナ、メイジ！", "!侵入体｜44｜メイジ,ジェシカ｜2", "メイジ｜なぜ、私の前に出た。お前にも損傷がある。", "ジェシカ｜アンタ、次ニ　アタシガ倒レテタラ　ドウスル？", "メイジ｜起こす。", "ジェシカ｜ジャ、ソウイウコトサ。"]}, {"id": 4, "title": "臆病な番犬", "english": "THE TIMID WATCHDOG", "location": "州境の街", "events": ["街路｜同僚の汚職を背負わされ、ロザは職を失ったばかりだった。制服を返しに行く途中で、妙な男に呼び止められた。", "メイジ｜警官だな？　不審な男たちに追われているんだ。", "ロザ｜いや、俺はもう警官じゃ……それに不審なのはお前じゃないのか。どこの工場から抜けてきたんだ？　製造番号は？", "メイジ｜早く対応しないと、人が死ぬぞ。\n……来たぞ。", "ロザ｜うわ！　なんだあいつ！？", "!追手｜40｜メイジ,ロザ｜2", "ロザ｜……俺が元々したかったことってこういうことだったよな。ほとんどあいつ一人で戦ってたケド……", "ロザ｜あなたが彼の所有者か？", "レイン｜あまり好きな言い方じゃないけど……そういうことになるわね。……あ！　来た！", "ロザ｜銃刀法違反んんん！", "レイン｜こちらの州では合法！　そんな事言ってたらあなた死ぬわよ！", "追手｜ジオ・バラードの娘に関わるな。", "ロザ｜誰だよ！？", "路地｜家の中から男が出てくる。引き出しも、鞄も、ひっくり返されていた。", "ロザ｜ん？　あいつら警官じゃないな……。犬が居るんだ。帰らないと。", "@ロザの家・裏口｜ロザ｜裏口,天井裏,勝手口", "屋根裏｜いつもの隅っこで、小さな毛玉が震えていた。ロザが両腕を広げると、ようやく鼻を出した。", "ロザ｜お前が臆病でよかったよ。", "勝手口｜抱いた犬をかばって、あの男が背中を向けた。すぐ後ろにサイボーグが立っている。", "!サイボーグ｜63｜メイジ,レイン｜1", "メイジ｜あの男の両膝は震えていた。犬を抱えたまま、あの男は一歩も動かなかった。", "レイン｜ごめんなさい……私たちのせいね。ラボに居住区があるから、しばらくそこで暮らしてください。", "ロザ｜ああ、すみません……なんだこの豪邸は！？", "ロザ｜こいつ？　名前はコロだよ。なんかコロコロしてるだろ？"]}, {"id": 5, "title": "茜色の妖狐", "english": "THE CRIMSON FOX SPIRIT", "location": "四人目の食卓", "events": ["荒野｜夕暮れ時。小さな妖狐が、居住区とラボを結ぶ道にたたずんでいた。", "那由多｜二人とも、動かないで。……あれ？　一人多い。", "!那由多｜85｜メイジ,ロザ,レイン｜1", "ロザ｜まだガキじゃねぇか……やめだ。やめやめ！", "荒野｜倒れた妖狐に影が落ちた。狙われているのは、もうこちらの二人ではない。ロザは彼女を脇に抱えた。", "@荒野・追跡を振り切れ｜ロザ｜岩陰,退避口｜逃走", "那由多｜……なんで、私まで？", "ロザ｜いいから舌噛むなよ！", "ジェシカ｜反対ダネ。昨日　自分ヲ殺ソウトシタ奴ニ　背中ヲ預ケル馬鹿ガ　ドコニイル？", "ジェシカ｜オット　ココニイタ。\nシカモ　アタシノ　仲間ダ。\n冗談ハ顔ダケニシテクレッテコトサ。", "ジェシカ｜マタ牙ヲ剥イタラ　オ嬢ヲ守レルノカ？　ワガママヲ通スニハ　オ前ハ弱スギル。", "ロザ｜……お前男なのか？", "ジェシカ｜アタシハ女ダ。ヤッパお前嫌イ。", "食卓｜レインの顔色をうかがいながら、那由多が鍋を下ろした。皿は四枚。", "那由多｜レインは、これまでに妖狐を見た事がある？", "レイン｜いいえ、あなたがはじめて。", "那由多｜みんなそういうの。お前はとても珍しいって。どこに逃げても追ってくるの。……そうやって逃げてるうちに、あの人たちに出会ったの。", "那由多｜人も、殺したよ。……いいの、慣れてるから。", "ロザ｜そんなもん、慣れる必要ねえ。", "那由多｜因果無き災厄……私を拾って、認めてくれたのがこの人。レインとメイジは、捕縛対象とされてるの。", "ロザ｜……俺は？", "那由多｜ロザは、何もないわ。", "ロザ｜（その割にはやたら狙われたが……）"]}, {"id": 6, "title": "因果無き災厄 I", "english": "CALAMITY WITHOUT CAUSE I", "location": "帰ってくる者", "events": ["円卓の影｜ガキが逃げ出したみてぇだなァ……お前の失策だぞ？　アルゲノンさんよォ？", "アルゲノン｜いや……あいつは帰ってくるさ……必ずな……", "居住区｜朝。四枚の皿が洗われ、伏せてあった。那由多の姿がない。", "@アジト潜入｜メイジ｜外壁,通気口,円卓の間｜警戒", "アルゲノン｜戻ってくると思っていたぞ……", "ヘルオル｜ふん、賭けはお前の勝ちのようだなアルゲノン。……それはそうと那由多ぁ。お前の仲間たち、今頃消し炭になってるぜ？", "那由多｜えっ！！？　そんな、約束が違う！", "ヘルオル｜……やっぱこいつ、ダメだわ。三流は悪党としても三流ってこった。", "ヘルオル｜那由多ぁ。よく言うだろ？　井の中の蛙、大海を知らず……", "レイン｜されど、空の深さを知る。", "円卓の間｜那由多の目の前で、光が弾けた。レインが手を伸ばしている。", "レイン｜帰るわよ。那由多。", "ロザ｜煙幕ゥ！", "ナナシ｜答えは磁力ッ！　もう手遅れだマヌケェ！", "!ナナシ｜64｜メイジ｜1", "通路｜ナナシが崩れた。メイジは壁から手を離そうとして、一度、失敗した。", "ロザ｜……おい。今の、ひょっとしてギリギリか？", "メイジ｜……先に行け。", "那由多｜レイン、私……", "レイン｜大体察したわ。何か美味しいものでも食べにいきましょう。……おかえり、那由多。", "那由多｜……ただいま！"]}, {"id": 7, "title": "鳥籠の厳父", "english": "THE CAGE", "location": "バベル／閉ざされた扉", "events": ["AREA-OASIS｜居住区の外へ延びる通路。非常口の上の表示が、何年も同じ数字で止まっている。", "@シェルター深部｜メイジ｜居住者記録,隔壁,中枢｜警戒", "ＣＡＧＥ｜外界ノ安全ヲ確認デキマセン。居住者ノ退去ヲ許可シマセン。", "レイン｜……みんなを守ってるのね。ずっと、ここで。", "ロザ｜で、ここにいたくない奴はどうすりゃいいんだよ。", "那由多｜道をあけて。……私がやる。", "!ＣＡＧＥ｜110｜メイジ,ロザ,レイン,那由多｜1｜cage", "+那由多・最大火力｜中枢の残存出力 １　／　通常攻撃では停止しない", "ＣＡＧＥ｜ガガガ……資格者1名　権限ヲ……移管……", "中枢｜鳥籠の厳父　→　鳥籠の慈母", "隔壁｜正面に二つの扉が現れた。片方の向こうから、乾いた風が入ってくる。", "?もう一方の扉も調べる？｜調べる｜高次世界移行準備。扉は応答しない。何度触れても、同じ表示に戻った。｜外の風を確かめる｜砂埃の匂い。足もとに、内側からついた小さな手の跡がある。", "@バベル出口｜那由多｜外扉", "那由多｜外は危ないよ。……それでも行くなら、一緒に行こう。"]}, {"id": 8, "title": "無機の心", "english": "HEARTS OF STEEL", "location": "帰路と新しい家族", "events": ["居住区｜コロが戸口から動かない。帰ってこない主人の足音を待っている。", "メイジ｜あの男は、犬を置いてはいかない。", "@収容区・ロザを捜せ｜メイジ｜監視室,奥の部屋｜警戒", "!監視兵｜42｜メイジ,那由多,レイン｜3", "ロザ｜……レインの飯が、うまいんだよ。", "収容区｜どれだけ問い詰められても、居場所を明かさなかった。メイジは床に膝をつき、ロザを抱き起こした。", "メイジ｜……感情の昂りを覚えた。", "療養室｜数週間。手すりをつかむ指が、少しずつ動くようになった。", "那由多｜ロザ。……足痛い。おんぶして。", "ロザ｜……しゃあねえな。ほれ。", "@遺跡・父の足跡｜メイジ｜押し葉,奥の瓦礫", "レイン｜……お父さん。", "遺跡｜レインは父の遺骨を一つずつ布に包んだ。自分で背負おうと、紐を肩にかける。", "メイジ｜レイン。ジオ・バラードをレインが背負うと、機動性は43%低下する。クリーチャーが跋扈しているなか帰還するにあたり、それは得策ではない。", "メイジ｜だから、私が背負う。", "ロザ｜……そうか、親父さん見つかったんだな。…………俺も、手を合わせてもいいか？", "@帰路｜メイジ｜岩棚,野営地｜警戒", "那由多｜レイン、今日はシチュー作ったよ！　食べて！", "レイン｜……おいしい。", "食卓｜二口目を運ぶ途中で、レインの手が止まった。父を見つけてから、初めて涙が落ちた。", "ジェシカ｜……アリガトナ、那由多。", "ラボ｜しばらく探索を休んでいたレインが、作業台の上から顔を上げた。", "レイン｜……私、天才かも知れないわ。", "ロザ｜知ってる。", "レイン｜パッツェには、メイジの集めた戦闘データとワーム細胞、私の幼少期の思考データを持たせているの。", "ロザ｜つまりこの子は……２人の子どもみたいなもんだな！", "レイン｜…………", "パッツェ｜ねえ、那由多。いま、いっしょに出るんだよ。", "那由多｜せーのっ！", "レイン｜ひゃあっ！？　……あなたたち、いつからそこにいたの！", "@中庭｜メイジ｜画材,花壇,パッツェ", "パッツェ｜ねえ、この雑草も絵に描くの？", "レイン｜これはツユクサよ。\n雑草という草はないのよ。……私も、父に教わったの。", "ロザ｜お前も一枚くらい、何か描いてみたらどうだ？", "メイジ｜……何を描けばいい。", "ロザ｜そこから自分で考えるんだよ。"]}, {"id": 9, "title": "蹂躙する人知", "english": "REASON WITHOUT MERCY", "location": "壊された休息", "events": ["前哨地｜帰投した兵たちが、古い端末の前で順番を待っている。", "+記録を開始｜シントーシュライン", "端末｜セーブ中……", "ヘルオル｜……おいおい。誰が休んでいいっつったよ？", "端末｜接続断。今回の記録に失敗しました。", "ジェシカ｜電磁波カ……スマン、アタシハ　動ケナクナル……オ嬢ト　メイジモ　厳シソウダ。", "レイン｜照準が……一割も外すなんて。ロザ、那由多、お願い！", "@前線・退路確保｜ロザ｜退避路,避難ポッド｜逃走", "!追撃隊｜45｜ロザ,那由多｜2", "前線｜バリアの向こうにいた仲間が倒れた。ヘルオルの「蹂躙する人知」。守りの内側に、容赦なく被害が広がっていく。", "ジェシカ｜那由多。ロザガ　オ前ヲ生カスト言ッタ時……何甘ッチョロイコト言ッテンダト思ッタ。……デモ、殺サナクテヨカッタヨ。", "ジェシカ｜ロザ。今ハ　オ前ニ任セル。……メイジ、オ嬢ヲ頼ンダゼ。", "ジェシカ｜パッツェ。オ嬢ノ言ウコト、タマニハ聞イテヤンナ。", "レイン｜ジェシカ、あなたの場所もあるわ。早く！", "ジェシカ｜オ嬢。ココガ　アタシノ　最終到達点　ナノサ。", "前線｜ジェシカは拳を構え、人差し指を左右に振った。", "ジェシカ｜ダッテ　ソノ方ガ　カッコイイダロ？", "+ポッド起動｜敵襲　／　切り離し", "格納庫｜後日。敵の手で姿を変えられた機体が、かつてと同じ歩幅で迫ってきた。", "!改造機体｜68｜メイジ,ロザ｜1", "レイン｜開けて。まだ間に合うかもしれない。……お願い、お願いだから……", "レイン｜だめだ……メモリーが焦げついてる。ジェシカ……"]}, {"id": 10, "title": "因果無き災厄 II", "english": "CALAMITY WITHOUT CAUSE II", "location": "二つの戦線", "events": ["タチバナ｜……ほんの少しでいい。ここに、傷がつけば。", "@盾の前｜メイジ｜割れた床,大盾", "戦場｜タチバナが命を賭して刻んだひびが、空絶のカクリの盾を走る。", "タチバナ｜メイジ……あとは任せたよ……", "!空絶のカクリ｜72｜メイジ｜1", "別働隊｜ピエロの指先で、蝋燭の最後の炎が大きく揺れた。", "!ピエロ｜90｜ロザ,レイン,那由多｜1", "ロザ｜キャンドルエンド……使った奴が、必ず死ぬのかよ。", "警報｜ネームレスが四体現れた。", "パッツェ｜メイジ、レイン！　いっしょに！", "!ネームレス｜32｜メイジ,レイン,パッツェ｜4", "警報｜ネームレスが四体現れた。", "メイジ｜このままでは追いつかない。……機能の一部を、出力に回す。", "+機能を火に焚べる｜メイジは防護機能の一部を犠牲に出力をあげた。", "!ネームレス｜28｜メイジ,レイン,パッツェ｜4", "戦場｜また四つ。さらに四つ。那由多の炎が細っていく。奥にそびえる巨大な影から、また同じ姿が降りてきた。", "@増援の発生源へ｜パッツェ｜残骸,巨体の懐｜逃走", "戦場｜パッツェが振り向いた。下から見上げているみんなに、にっこり笑いかけた。", "戦場｜もう一度、敵の方を向く。光が白く広がった。……今度は、増援の警報が鳴らなかった。", "レイン｜……パッツェ？", "戦場｜メイジの手に、小さなコアが残った。", "那由多｜……私、行ってくる。もっと、強くなってくる。"]}, {"id": 11, "title": "私たちの世界", "english": "THE WORLD WE CALL OURS", "location": "地上総力戦", "events": ["作業場｜キャンドルエンド。パッツェの最期。メイジが一度だけ、機能を火に焚べたこと。ロザはその仕組みをヒントに、自らの命を出力に変える一撃を考えていた。書きなぐった紙が、床を覆っている。", "ロザ｜あいつがいれば、それとなく聞けたんだがなあ。……レインには聞けねえよな。", "@岩場・出力試験｜ロザ｜試験岩", "ロザ｜……理論的には、もっといけるな……", "ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。", "調べる｜レインの肖像画だ。", "通信｜発令者　レイン・バラード。敵主力を時空の狭間に誘導し、次元城を隔離せよ。帰還経路なし。", "メイジ｜…………妥当な判断だ。", "拘束室｜扉を叩くレインの声は届かない。国が彼女の名で発した命令は、すでに伝達されていた。", "ロザ｜……おい。これ、持ってけ。餞別だ。", "メイジ｜ロザ、お前は守りの要となる。頼んだぞ。", "@滑走路・加速｜メイジ｜助走点,時空の狭間｜加速", "滑走路｜かつて道が切れていた場所に、足場がある。踏み込むたびに、仲間の声が遠くなった。", "通信追記｜生きて帰って来い。", "地上｜レインの前に巨大な魔法機械が立つ。エンジン音が割り込んだ。車体を横滑りさせて、ロザが飛び降りる。", "ロザ｜……間に合った！", "!先遣隊｜42｜レイン,ロザ｜2", "地上｜ヘルオルの後方から、新たな敵が現れる。飛来した光を、赤い炎が横からさらった。", "那由多｜ロザ、レイン、水臭いじゃない！", "野狐の影｜九つの尾が空を覆う。那由多はちらりとロザを見て、すぐに前を向いた。", "+九煉宝燈｜くれんほうとう　／　那由多", "!巨大魔法機械｜135｜レイン,那由多,ロザ｜1", "+命を燃やす一撃｜ロザ　／　出力限界", "敵｜きさま！　まだ生に執着するか！　潔く死ねい！", "ロザ｜……当たり前だろうがッ！", "地上｜白くなった髪。レインの手の中で、ロザの指が、わずかに握り返した。", "敵｜死神を欺きやがった！"]}, {"id": 12, "title": "あのあかりを横切って", "english": "ACROSS THE HAPPY ENDING", "location": "時空の狭間", "events": ["一本道｜地上から遠ざけた敵が、道を埋め尽くしていた。背後に援軍はいない。", "@一本道・百の影｜メイジ｜第一陣,第二陣,第三陣,次元城｜百体", "狭間｜明かりがひとつ、開いた戸口から漏れている。皿が四枚。鍋のふたが小刻みに鳴った。", "?明かりの中で｜食卓に座る｜椅子を引く。四人目の皿が、当たり前のように自分の前に置かれた。｜戸口で呼びかける｜呼び終える前に返事があった。そんなふうに、いつでも帰れる場所だった。", "狭間｜手を伸ばす。温かい。……一度触れたものから、自分で手を離した。", "@次元城・係留区｜メイジ｜アンカー基部", "+タイムアンカーを断つ｜次元城を隔離せよ　／　地上を守れ　／　因果無き災厄を殲滅せよ", "任務｜因果無き災厄を殲滅せよ"]}, {"id": 13, "title": "炎のさだめ", "english": "FATED TO BURN", "location": "残された任務", "events": ["時空の狭間｜道を塞ぐ六人。動力が足りない。切り離せる機能を探す。……記憶領域に空きはない。", "%記憶", "!六幹部｜32｜メイジ｜6｜six", "狭間｜最後の一人が道をあける。その向こうに、十二の球体が浮いていた。", "アルゲノン｜……来たか。", "メイジ｜私がここで退けば、私たちの過去はどうなる。", "メイジ｜ワームが身体に馴染み、すでに同化している。\n記憶や感覚の維持に割いていた出力を、戦闘に回せば……。", "%レイン", "!アルゲノン｜145｜メイジ｜1｜last", "狭間｜球体がひとつずつ光を失っていく。最後に、小さな音がした。", "メイジ｜……帰らなくては。"]}, {"id": 14, "title": "エピローグ「日はまた昇る」", "english": "EPILOGUE: DAWN WILL COME AGAIN", "location": "赤銅色の地平線", "events": ["地上｜戦火のあと。白髪のロザが帰った家に、やがて小さな靴が一足増えた。", "地上｜後の戦争でロザは帰らなかった。遠い集落に墓ができた。レインは娘をきつく抱きしめた。", "地上｜二人で笑う日々。作業台の上の、人によく似た輪郭。年老いたレインが、ひとりで椅子に座っている。", "地上｜二つの墓。風に揺れる草。……それすらない荒野。", "@帰還・荒野｜メイジ｜風化した壁,肖像画", "調べる｜青い髪をした女性の肖像画だ。笑顔をたたえている。", "メイジ｜……守らないと。", "@赤銅色の地平線｜メイジ｜地平線", "メイジ｜……私はまだ……", "メイジ｜戦わないと", "暗転｜　", "荒野｜砂の上に横たわるメイジの傍らに、ローブをまとった人影が膝をついた。そっと砂を払い、その身体を抱き上げた。", "遠景｜ニナが小さな子の手を引いている。別の道で、ヒルダが荒野から街へ歩いていく。", "地平線｜日が、昇る。"]}];
expand(data);applyTimeline(data);
// Author's prologue revision; preserve original lines and existing save/scene indices.
if(new URLSearchParams(location.search).get('prologue')!=='original'){
 for(const [index,original,revised] of [[1,"議場｜窓のない部屋。七人が円卓を囲んでいる。それぞれの席のそばに投票灯があり、ひとつだけ、まだ色がついていない。","議場｜窓のない部屋。\nこの円卓にて、人類にとって重大な決断が下されようとしていた。"],[5,"議事録｜ウェイン、四谷。技術を担う二人は否認。軍部のタトールと機械工学のバルバラッドは承認。","議事録｜投票権を持つのは5名。2名否認。2名承認。"],[9,"議場｜三つ目の灯がともった。誰も拍手をしなかった。","議場｜最後の投票灯がともった。"],[10,"議場｜議事録が閉じられた。消えた投票灯のあとに、黒い画面だけが残った。","議場｜この決断が果たして正しかったのか？\nそれは誰にもわからなかった。"]]){
  const pos=data[0].rev15Index?.[index]??index;
  if(data[0].events[pos]===original)data[0].events[pos]=revised;
 }
}
for(const [ch,from,to] of [[1,"レイン｜……お兄さん！","レイン｜……リリ！"],[1,"レイン｜Ｍ‐ＡＧＥ。……メイジ。これから、そう呼ぶわ。","レイン｜発掘した時に表示されていた情報に、Ｍ‐ＡＧＥとあったの。……メイジ。これから、そう呼ぶわ。"],[2,"?何を尋ねる？｜足もとの草｜「雑草という草はない」って。父と歩くと、目の前の草にひとつずつ名前が増えていったの。｜青い髪｜遺伝子を改良したしるし。昔は嫌いだったのよ、この色。……今は、好き。","?何を尋ねる？｜足もとの草｜「雑草という草はない」って。父と歩くと、目の前の草にひとつずつ名前が増えていったの。｜青い髪｜遺伝子を改良したしるし。昔は嫌いだったのよ、この色。……今は、好き。｜ワームとは？｜古代の技術で作られたと考えられている、オーパーツのようなものよ。生体に移植すると、損傷した部分を修復してくれるの。生物なのか、それすら分かっていないわ。"]]){
 const c=data[ch],hits=c.events.map((e,i)=>e===from?i:-1).filter(i=>i>=0);
 if(hits.length!==1)throw Error('序盤修正の対象が見つかりません：'+from);
 c.events[hits[0]]=to;
}
// Author correction Dec 16: M-AGE wakes on a monitored bed, Rain at the bedside.
{
 const c=data[1],walk=c.events.findIndex(e=>e.startsWith('@ラボ・歩行試験｜'));
 if(walk<0)throw Error('Awakening walk anchor missing');
 const narrationBed={
  'まぶたを押し上げる。青い髪が、視界いっぱいに広がった。':'まぶたを押し上げる。ベッドに横たわったまま、腕や身体に繋がったケーブルを感じた。すぐ傍らに、青い髪の女性がいた。',
  '首に回された腕が震えている。動くと、この人の顔が見えなくなる。':'ベッドの傍らに身を寄せた女性の手が震えている。身体にはまだ、いくつもの機器が繋がっている。',
  '腕がほどけた。彼女は濡れた頬を拭い、さっきまで私を見ていた目で、計器を見た。':'彼女はゆっくり身を起こし、濡れた頬を拭うと、ベッド脇の計器へ目を向けた。',
  'レインはゆっくり腕を離す。その目から、先ほどまでの温かさが消えていった。':'レインはゆっくり手を離す。その目から、先ほどまでの温かさが消えていった。'
 };
 for(let i=0;i<c.events.length;i++)if(c.events[i].startsWith('蘇生槽｜')){
   const line=c.events[i].slice('蘇生槽｜'.length);
   c.events[i]='療養室｜'+(narrationBed[line]||line);
 }
 c.events[walk]=c.events[walk].replace('蘇生槽,','医療ベッド,');
}
// Author correction, Dec 14: preserve event indices and origin metadata.
{const c=data[4],i=c.events.indexOf("勝手口｜抱いた犬をかばって、あの男が背中を向けた。すぐ後ろにサイボーグが立っている。");if(i<0)throw Error('Roza rescue anchor missing');c.events[i]="勝手口｜ロザはコロを抱き、背中でかばった。サイボーグの拳をまともに受け、膝をつく。それでもコロを離さない。致命的な追撃が振り下ろされる寸前、メイジとレインが割って入った。";c.timelineCast[i]=['ロザ','コロ','サイボーグ','メイジ','レイン'];}
// Author corrections: Roza protects civilians, and receives the warning alone.
{const c=data[4];const find=s=>{const i=c.events.indexOf(s);if(i<0||c.events.lastIndexOf(s)!==i)throw Error('Roza correction anchor missing: '+s);return i;};
 const a=find("街路｜ロザはとっさに剣を構えた。警官ではなくなったばかりの男が、見知らぬ二人の騒動に巻き込まれた。"),b=find("街路｜追手を退けた後、レインが二人に追いついた。"),w=find("追手｜ジオ・バラードの娘に関わるな。"),r=find("ロザ｜誰だよ！？"),s=find("路地｜街での騒ぎを避け、ロザは自宅へ向かった。"),h=find("ロザ｜見ろ！家宅捜索受けてるじゃないか！押収された！あぁ、もうダメだ……");
 if(r!==w+1||s!==r+1)throw Error('Roza warning order changed');
 c.events[a]="街路｜追手が迫ると、通りは悲鳴に包まれた。逃げ惑う市民の中で、親子が逃げ遅れている。ロザは「こっちだ！　早く逃げろ！」と声をかけ、二人を逃がすために追手との間に立った。剣を握る手は震えていた。";c.events[b]="街路｜追手を退け、逃げ遅れていた親子も無事に避難できた。市民が通りから離れたのを見届けた頃、レインが二人に追いついた。";
 const wo=c.origin[w],ro=c.origin[r],so=c.origin[s];c.events[w]="路地｜ロザはメイジとレインと別れ、自宅へ向かった。一人になったロザを、追手が呼び止めた。";c.events[r]="追手｜ジオ・バラードの娘に関わるな。";c.events[s]="ロザ｜誰だよ！？";
 c.origin[w]=so;c.origin[r]=wo;c.origin[s]=ro;c.timelineCast[w]=['ロザ'];c.timelineCast[r]=['ロザ','追手'];c.timelineCast[s]=['ロザ','追手'];
 for(const k of ['priorIndex',...Array.from({length:14},(_,i)=>'rev'+(i+1)+'Index')])if(c[k])for(const j of Object.keys(c[k])){const v=c[k][j];if(v===w)c[k][j]=r;else if(v===r)c[k][j]=s;else if(v===s)c[k][j]=w;}
 c.events[h]="ロザ｜うっ！家宅捜索だ！\nおかしなやつらと関わったからか？";
}
// STEP03b: author-source audit (003-04, 007-04, 009-02, 011-05, KK-01).
// Keep event count, origin and save positions; correct text and who is present.
for(const [ch,i,from,to] of [[5,3,"荒野｜レインはすぐに銃を構え、メイジとロザに目配せした。","荒野｜那由多が炎を放とうとした瞬間、レインの銃撃が出鼻をくじいた。レインはメイジとロザに目配せした。"],[5,7,"荒野｜ロザは倒れた妖狐に剣を向けなかった。彼女を見逃し、二人はその場を離れた。","荒野｜ロザは倒れた妖狐に剣を向けなかった。彼女を見逃し、一行はその場を離れた。"],[5,44,"レイン｜大事な話があるの。単刀直入に効くわね。あなた、人を殺したことはあるの？","レイン｜大事な話があるの。単刀直入に聞くわね。あなた、人を殺したことはあるの？"],[6,23,"円卓の間｜那由多の視界。迫った銃弾が、眼前に開いたバリアに弾かれた。","円卓の間｜那由多の視界。迫った銃弾が、眼前に開いたバリアに弾かれた。先に潜入していたレインが、那由多を守っていた。"],[6,27,"円卓の間｜レイン、ロザ、メイジが姿を現した。","アルゲノン｜どうやら客人が来たようだ"],[6,28,"アルゲノン｜どうやら客人が来たようだ","円卓の間｜ロザとメイジが姿を現し、先に入り込んでいたレインと合流した。"],[6,36,"ヘルオル｜空は真っ赤に染めてやるさ。","ヘルオル｜空ごと真っ赤に染めてやるよ"],[8,97,"ラボ｜パッツェの仕草を見ていたロザと那由多は、思わず顔を見合わせた。","ラボ｜パッツェの仕草がメイジやレインに似ていることに気づいたロザと那由多は、思わず顔を見合わせた。ロザは声をひそめた。"],[9,9,"前哨地｜記録の途中、ヘルオルがシントーシュラインを破壊した。","前哨地｜記録の途中、ヘルオルが上空から落下し、シントーシュラインを素手で破壊した。"]]){
 const c=data[ch];if(c.events[i]!==from)throw Error('Mid-chapter audit anchor missing: '+from);
 c.events[i]=to;
}
for(const [ch,i,cast] of [[5,7,["メイジ","レイン","ロザ","那由多"]],[6,21,["那由多","ヘルオル","アルゲノン"]],[6,22,["那由多","ヘルオル","アルゲノン"]],[6,23,["レイン","那由多","ヘルオル","アルゲノン"]],[6,24,["レイン","那由多","ヘルオル","アルゲノン"]],[6,25,["レイン","那由多","ヘルオル","アルゲノン"]],[6,26,["レイン","那由多","ヘルオル","アルゲノン"]],[6,27,["レイン","那由多","ヘルオル","アルゲノン"]]])data[ch].timelineCast[i]=cast;
// Apply the insertions after archived fixed-index text audits, before generating story directions.
for(const c of data)restoreRev17(c);
// First image-led cuts: preserve dialogue text, direct the already implemented motion.
const directedPresets=[{"ch":4,"text":"街路｜レインは銃を取り出した。","direction":{"before":0,"after":0,"speed":0,"expression":"auto","camera":"normal","visualOnly":false,"bgm":"auto"}},{"ch":4,"text":"勝手口｜ロザはコロを抱き、背中でかばった。サイボーグの拳をまともに受け、膝をつく。それでもコロを離さない。致命的な追撃が振り下ろされる寸前、メイジとレインが割って入った。","direction":{"before":0,"after":0,"speed":0,"expression":"auto","camera":"normal","visualOnly":true,"bgm":"auto"}},{"ch":6,"text":"円卓の間｜ヘルオルが那由多に向けて発砲した。","direction":{"before":0,"after":0,"speed":0,"expression":"auto","camera":"normal","visualOnly":true,"bgm":"auto"}},{"ch":8,"text":"レイン｜……お父さん。","direction":{"before":3000,"after":2000,"speed":12,"expression":"sad","camera":"close","visualOnly":false,"bgm":"auto"}}];
for(const c of data)c.directions=c.events.map(text=>window.GedouDirection.normalize(directedPresets.find(p=>p.ch===c.id&&p.text===text)?.direction));
const awakeningMode=new URLSearchParams(location.search).get('awakening');
if(awakeningMode!=='original'){
 for(const [index,original,revised] of [[14,"レイン｜私よ。レイン。……四谷吏理。あなたの名前は？","レイン｜私よ。レイン。……あなたの名前はわかる？"],[27,"レイン｜……そうよ。あなたの身体にはワームの細胞を使っているわ。","レイン｜……そうよ。あなたの身体は……私の大切な人のもの。そこにワーム……特殊な細胞を植え付けたものよ。"],[32,"レイン｜発掘した時に表示されていた情報に、Ｍ‐ＡＧＥとあったの。……メイジ。これから、そう呼ぶわ。","レイン｜ワームを発掘した時に表示されていた情報に、Ｍ‐ＡＧＥとあったの。……メイジ。これから、そう呼ぶわ。"],[35,"回想｜バラード家の前で行き倒れた四谷吏理は、幼いレインを救って瀕死となり、コールドスリープに入れられた。","回想｜かつて、バラード家の前で行き倒れた四谷吏理は、幼いレインを救って瀕死となり、コールドスリープに入れられた。"]]){
  if(data[1].events[index]===original)data[1].events[index]=revised;
 }
 for(const i of [35,36])if(data[1].events[i]?.startsWith('回想｜')){
  data[1].directions[i]=window.GedouDirection.normalize({...data[1].directions[i],effect:'dim'});
 }
}
const firstScarfLines=["レイン｜これ、首に巻いて。見た目はただのマフラーだけど、それ自体がバリアなの。", "メイジ｜何を動力にしている？", "レイン｜あなたの中のワームよ。\n膨大な生体エネルギーを変換して、身体の周りに防壁を張るの。", "外縁｜メイジは、差し出された赤いマフラーを首に巻いた。"];
const scarfPutOn=firstScarfLines[3];
narration.add('外縁');
{
 const c=data[2],i=c.events.findIndex(s=>s.startsWith('@シェルター外縁｜'));
 if(i<0)throw Error('Red scarf gift: field anchor missing');
 const length=firstScarfLines.length,remap=j=>j>=i?j+length:j;
 c.rev16Index=Object.fromEntries(c.events.map((_,j)=>[j,remap(j)]));
 for(const key of ['priorIndex',...Array.from({length:15},(_,j)=>'rev'+(j+1)+'Index')]){
  if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([k,v])=>[k,remap(v)]));
 }
 c.timelineCast=Object.fromEntries(Object.entries(c.timelineCast).map(([j,v])=>[remap(Number(j)),v]));
 firstScarfLines.forEach((_,j)=>{c.timelineCast[i+j]=['メイジ','レイン'];});
 c.events.splice(i,0,...firstScarfLines);
 c.origin.splice(i,0,...firstScarfLines.map(()=>null));
 c.directions.splice(i,0,...firstScarfLines.map(()=>window.GedouDirection.normalize()));
}
// Author correction: Roza's silent festival aside, with the same story position.
if(data[7].events[12]==="ロザ｜（明日から昼飯はもやしだな）")data[7].events[12]="ロザ｜（しばらく昼飯は『もやし』だな……）";
// Recovery dialogue correction at stable row positions.
for(const [i,old,line] of [[55,"ロザ｜ああ、すまん……あっ。ありがとな。那由多。","ロザ｜そうだな……すまん……あっ。\n……ありがとな、那由多。"],[57,"那由多｜……ん。","那由多｜ん……！"]])if(data[8].events[i]===old)data[8].events[i]=line;
// Author-reviewed portraits. Manual edits in the studio still override this baseline.
const reviewPortraits=window.GedouStoryPortraitPlan;
if(new URLSearchParams(location.search).get('faceArt')!=='original1655'&&reviewPortraits){
 for(const chapter of data){
  if(chapter.events.length!==reviewPortraits.sizes[chapter.id])continue;
  for(const [i,id] of (reviewPortraits.byChapter[chapter.id]??[])){
   const who=chapter.events[i]?.split('｜',1)[0];
   if(who&&!chapter.directions[i]?.visualOnly&&window.GedouPortraitStudio?.entry(id,who)){
    chapter.directions[i]=window.GedouDirection.normalize({...chapter.directions[i],facePortrait:id});
   }
  }
 }
}

// Restore author-approved lines and preserve all existing save coordinates.
narration.add('バベル外縁');
const recoveredStoryRows={"7":[{"at":"バベル出口｜外へと続く道が開いた。四人は乾いた風の中へ足を踏み出した。","add":[["時系列｜一方、バベルの外縁",[]],["バベル外縁｜荒野の向こうに、巨塔の輪郭がそびえている。ヘルオルが足を止め、見上げた。",["ヘルオル"]],["ヘルオル｜こいつはバベル。人の切望と欲望の渦巻く、天に届かぬ巨塔よ。",["ヘルオル"]]]}],"11":[{"at":"メイジ｜ロザ、お前は守りの要となる。頼んだぞ。","add":[["メイジ｜ついに、あの感情は理解できなかったな……",["メイジ"],"mage-base-1"]]}],"13":[{"at":"!六幹部｜32｜メイジ｜6｜six","add":[["狭間｜何度も塗り直した絵の色を思い出そうとした。色の名前から先に、ひとつずつ消えていった。",["メイジ"]]]},{"at":"狭間｜十二の球体がひとつずつ光を失っていく。","add":[["狭間｜声の主を思い出せなくなった。顔も、もう浮かばない。それでも、帰らなくてはならないと思った。",["メイジ"]]]}]};
for(const chapter of data){
 const additions=(recoveredStoryRows[chapter.id]??[]).map(row=>({...row,insert:chapter.events.indexOf(row.at)+1})).filter(row=>row.insert>0);
 const remap=i=>i+additions.reduce((n,row)=>n+(row.insert<=i?row.add.length:0),0);
 chapter.rev18Index=Object.fromEntries(Array.from({length:chapter.events.length+1},(_,i)=>[i,remap(i)]));
 if(!additions.length)continue;
 for(const key of ['priorIndex',...Array.from({length:17},(_,i)=>'rev'+(i+1)+'Index')]){
  if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([k,v])=>[k,remap(v)]));
 }
 chapter.timelineCast=Object.fromEntries(Object.entries(chapter.timelineCast).map(([i,cast])=>[remap(+i),cast]));
 for(const {insert,add} of additions.sort((a,b)=>b.insert-a.insert)){
  chapter.events.splice(insert,0,...add.map(row=>row[0]));
  chapter.origin.splice(insert,0,...add.map(()=>null));
  chapter.directions.splice(insert,0,...add.map(row=>window.GedouDirection.normalize(row[2]?{facePortrait:row[2]}:{})));
  if(Array.isArray(chapter.battleRules))chapter.battleRules.splice(insert,0,...add.map(()=>null));
  const start=remap(insert)-add.length;
  add.forEach((row,index)=>{chapter.timelineCast[start+index]=row[1];});
 }
}

// Author correction 2026-12-23: separate discrimination from Nayuta's account of her past.
// Reorder the confession before the everyday-life scenes, preserving all existing save indices.
{
 const chapter=data[5],old=chapter.events,exact=text=>{
  const i=old.indexOf(text);if(i<0||old.lastIndexOf(text)!==i)throw Error('那由多の修正位置が見つかりません: '+text);return i;
 };
 const at=exact('レイン｜那由多。あなたなんで私たちを襲ってきたの？')+1;
 const from=exact('時系列｜ある日の食事　／　那由多の過去');
 const end=exact('レイン｜そんな危なっかしい子、放っとけないじゃない……')+1;
 const skip=new Set([exact('那由多｜いいの、慣れてるから'),exact('ロザ｜そんなもん、慣れる必要ねえ')]);
 const range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
 const order=[...range(0,at),...range(from,end).filter(i=>!skip.has(i)),...range(at,from),...range(end,old.length)];
 const map=Object.fromEntries(order.map((i,j)=>[i,j]));map[old.length]=order.length;
 for(const i of skip)map[i]=map[end-1];
 chapter.rev19Index=map;
 const remapObj=obj=>Object.fromEntries(Object.entries(obj).filter(([i])=>!skip.has(+i)&&map[i]!==undefined).map(([i,v])=>[map[i],v]));
 for(const k of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[k])chapter[k]=remapObj(chapter[k]);
 for(const k of ['priorIndex',...Array.from({length:18},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[k])chapter[k]=Object.fromEntries(Object.entries(chapter[k]).map(([i,v])=>[i,map[v]??v]));
 for(const k of ['events','origin','directions','battleRules'])if(Array.isArray(chapter[k]))chapter[k]=order.map(i=>chapter[k][i]);
 chapter.events[map[from]]='時系列｜その日のうちに　／　那由多の過去';
}
{
 const chapter=data[7],at=chapter.events.indexOf('時系列｜那由多が戻った後　／　夏祭り');
 if(at!==0)throw Error('夏祭り前の挿入位置が見つかりません');
 const rows=[["時系列｜夏祭りの前　／　街路",[]],["街路｜街中を歩くロザと那由多。すれ違う男たちが、那由多の耳に気づく。",["ロザ","那由多"]],["男A｜見ろよ、妖狐だぜ",["ロザ","那由多"]],["男B｜人間ヅラすんなよ",["ロザ","那由多"]],["街路｜ロザが男たちの方を振り返る。那由多はロザの袖を引いた。",["ロザ","那由多"]],["那由多｜大丈夫。慣れてるから",["ロザ","那由多"],"sad"],["ロザ｜……そんなもん慣れなくていい",["ロザ","那由多"],"neutral"],["街路｜二人は再び歩き出した。",["ロザ","那由多"]],["子ども｜何あの子、耳がわんちゃんだよ",["ロザ","那由多"]],["母親｜シッ……",["ロザ","那由多"]],["街路｜那由多はうつむき、耳を伏せる。",["ロザ","那由多"]],["子ども｜かわいー！",["ロザ","那由多"]],["那由多｜……えっ",["ロザ","那由多"],"surprise"],["街路｜思わず顔を上げた那由多に、子どもが笑顔で手を振る。那由多は戸惑いながら、小さく手を振り返した。",["ロザ","那由多"]],["ロザ｜これから先、ああいう子が増えてくるさ。",["ロザ","那由多"],"smile"]];
 const map=i=>i+rows.length;
 chapter.rev19Index=Object.fromEntries(Array.from({length:chapter.events.length+1},(_,i)=>[i,i===0?0:map(i)]));
 for(const k of ['priorIndex',...Array.from({length:18},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[k])chapter[k]=Object.fromEntries(Object.entries(chapter[k]).map(([i,v])=>[i,map(v)]));
 for(const k of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[k])chapter[k]=Object.fromEntries(Object.entries(chapter[k]).map(([i,v])=>[map(+i),v]));
 chapter.events.unshift(...rows.map(r=>r[0]));chapter.origin.unshift(...rows.map(()=>null));chapter.directions.unshift(...rows.map(r=>window.GedouDirection.normalize(r[2]?{expression:r[2]}:{})));
 if(Array.isArray(chapter.battleRules))chapter.battleRules.unshift(...rows.map(()=>null));
 rows.forEach((r,i)=>{chapter.timelineCast[i]=r[1];});
}
// 2026-12-25: play the civilian rescue, rather than narrating the whole event.
const evacuationRows=[
 ['追手A｜民間人に被害が出ています','report',['母親','子ども','追手A','追手B']],
 ['追手B｜何の問題がある？\nくだらない事を報告するな。\nそらっ　邪魔だ　どけい！\nファハハハ！','threat',['母親','子ども','追手A','追手B']],
 ['母子｜うわあっ！','fright',['母親','子ども','追手A','追手B']],
 ['ロザ｜こっちだ！　早く逃げろ！','shield',['母親','子ども','ロザ','メイジ','追手A','追手B']],
 ['母親｜こっちよ！　手を離さないで！','retreat',['母親','子ども','ロザ','メイジ','追手A','追手B']],
 ['母親｜ありがとうございます……！','thanks',['母親','子ども','ロザ','メイジ']],
 ['ロザ｜怪我がなくてよかった。さあ、早く行ってくれ。','leave',['母親','子ども','ロザ','メイジ']]
];
const evacBeats=new Map(evacuationRows.map(([text,beat])=>[text,beat]));
const rozaCourage='ロザ｜怖いさ。でも、ここで逃げ出してこいつらを失うのはもっと怖いんだ。';
for(const chapter of data){
 const old=chapter.events,edits=[];
 if(chapter.id===4){
  const a=old.findIndex(e=>e.startsWith('街路｜追手が迫ると、通りは悲鳴に包まれた。'));
  const b=old.findIndex(e=>e.startsWith('街路｜追手を退け、逃げ遅れていた親子も無事に避難できた。'));
  if(a<0||b<=a)throw Error('親子避難の場面が見つかりません');
  edits.push({at:a,remove:1,rows:evacuationRows.slice(0,5)},{at:b,remove:1,rows:evacuationRows.slice(5)});
 }
 if(chapter.id===11){
  const a=old.indexOf('ロザ｜……当たり前だろうがッ！');
  if(a>=0)edits.push({at:a+1,remove:0,rows:[[rozaCourage,'',['ロザ','レイン','那由多']]]});
 }
 const remap=i=>i+edits.reduce((n,e)=>n+(e.at<i||e.remove===0&&e.at===i?e.rows.length-e.remove:0),0);
 chapter.rev20Index=Object.fromEntries(Array.from({length:old.length+1},(_,i)=>[i,remap(i)]));
 if(!edits.length){chapter.rev21Index=chapter.rev20Index;continue;}
 for(const key of ['priorIndex',...Array.from({length:19},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[remap(+i),v]));
 for(const {at,remove,rows} of edits.slice().sort((a,b)=>b.at-a.at)){
  const origin=remove?chapter.origin[at]:null;
  chapter.events.splice(at,remove,...rows.map(r=>r[0]));
  chapter.origin.splice(at,remove,...rows.map((_,i)=>i===0?origin:null));
  chapter.directions.splice(at,remove,...rows.map(()=>window.GedouDirection.normalize({})));
  if(Array.isArray(chapter.battleRules))chapter.battleRules.splice(at,remove,...rows.map(()=>null));
  const start=remap(at)-(remove===0?rows.length:0);
  rows.forEach((row,i)=>{chapter.timelineCast[start+i]=row[2];});
 }
 const first=chapter.events.indexOf(evacuationRows[0][0]),delta=chapter.id===4?2:0;
 chapter.rev21Index=Object.fromEntries(Array.from({length:chapter.events.length-delta+1},(_,i)=>[i,chapter.id===4&&i>first?i+2:i]));
}
const streetVoices=new Set(['男A','男B','子ども','母親','母子','追手A','追手B']);

const reordered=true;
const ririOpening=reordered;
 const finaleParams=new URLSearchParams(location.search),gate=window.GedouRainGate;
 const authorMode=['author-verify','author-release'].includes(finaleParams.get('view'))?finaleParams.get('view'):null;
 const authorCatalogOnly=finaleParams.get('view')==='author-catalog';
 const trialMode=finaleParams.get('view')==='trial'||!!authorMode;
 let fullRun=false,rainRoute=false,rainMusic=null,rainMusicStarted=false,rainCueSeen=new Set(),groundPaused=false,rainBytes=null,rainBuffer=null,rainSource=null,rainGain=null,rainOffset=0,rainAt=0,rainFallback=false,rainDecoding=false;
 let rainNativePending=false;
 const LOOP_START=39.58199546485261,LOOP_END=186.556462585034;
 const rainTitle=()=>{const u=new URL(authorMode?'./live-author.html':'./two-part-index.html',location.href);if(finaleParams.get('qa')==='1')u.searchParams.set('qa','1');location.assign(u.href);};
 const startGround=()=>data[11].events.findIndex(e=>e.startsWith('時系列｜一方、地上'));
 // Keep all legacy coordinates unchanged for portraits, maps, rules, and saved indices.
 const mageReflections={
 1:['そう。あなたの名前よ。','メイジ。……私を指す言葉らしい。'],
 2:['分かったなら、もう少し自分の身体も大事にして。','私の損傷は修復可能だ。それでもレインは、私の身体を気にかける。'],
 3:['アンタ、次ニ　アタシガ倒レテタラ　ドウスル？','ジェシカが倒れたら、私は起こす。……それを仲間と呼ぶのか。'],
 4:['何故避けなかった？','あの男は、危険を認識していた。逃走する機会もあった。しかし、他者の救助を優先した。'],
 5:['え？私のもあるの！？','那由多はかつて私たちを襲った。今は、同じ食卓にいる。'],
 6:['……おかえり、那由多。','……おかえり。……ただいま。あの二つの言葉を、記憶した。'],
 7:['外は危ないよ。……それでも行くなら、一緒に行こう。','安全な場所を出ることを、彼らは望んでいた。……安全だけでは、不十分なのか。'],
 8:['九つの花火が夜空を彩る。','もう少し、見ていたい。'],
 9:['アンタ、次ニ　アタシガ倒レテタラ　ドウスル？','……起こすことが、できなかった。'],
 10:['メイジ、そこにいて……','……ここにいるのか。'],
 12:['……やっぱりお前は帰ってくるべきだよ。','……私も、あの食卓に帰りたかった。']
 };
 const routeRanges={mage:{11:[[9,48],[59,71],[79,82]],14:[[25,38]]},rain:{11:[[0,8],[42,45],[49,58],[72,81],[83,data[11].events.length-1]],14:[[0,24],[39,41]]}};
 const finaleVisible=(part,c,i)=>!routeRanges[part]?.[c]||routeRanges[part][c].some(([a,b])=>i>=a&&i<=b);
 const routePart=()=>rainRoute?'rain':'mage';
 const finalBiteMovedRows=new Set(["狭間｜十二の球体がひとつずつ光を失っていく。","狭間｜隠されていた十三個目の球体がメイジを撃った。","狭間｜互いに傷だらけだった。露出した機械の身体で、メイジはなおアルゲノンに迫った。","狭間｜最後にメイジはアルゲノンの喉元に噛みついた。"]);
 // Only the four exact cinematic duplicates are hidden after the real cut plays.
 // The intervening memory-loss row remains visible, and old save indices stay intact.
 const skipFinalBiteNarration=(c,i)=>c===13&&state?.c===13&&state.finalBitePresented===true&&finalBiteMovedRows.has(data[c].events[i]);
 const skipNayutaPreBattleNarration=(c,i)=>c===5&&data[c]?.events[i]==='荒野｜那由多が炎を放とうとした瞬間、レインの銃撃が出鼻をくじいた。レインはメイジとロザに目配せした。'&&data[c]?.events[i+1]?.startsWith('!那由多｜');
 // Author 2027-01-01: reserve the six Roza output-limit scenes for later reuse. Keep source rows/indexes intact.
 const deferredRozaOutputRows=new Set([
  "+命を燃やす一撃｜ロザ　／　出力限界",
  "敵｜きさま！　まだ生に執着するか！　潔く死ねい！",
  "ロザ｜……当たり前だろうがッ！",
  "ロザ｜怖いさ。でも、ここで逃げ出してこいつらを失うのはもっと怖いんだ。",
  "地上｜白くなった髪。レインの手の中で、ロザの指が、わずかに握り返した。",
  "敵｜死神を欺きやがった！"
]);
 const skipDeferredAuthorRows=(c,i)=>(c===11&&deferredRozaOutputRows.has(data[c]?.events[i]))||(c===4&&['ロザ｜……まさか、俺んちか？','ロザ｜ダメだ、もう帰れない……'].includes(data[4]?.events[i]))||(c===8&&['ロザ｜姐さん……こんなかよわい背をしてたのか','ロザ｜こんなかよわい背で……この世界を背負ってきたっていうのか……'].includes(data[c]?.events[i]))||(c===9&&data[c]?.events[i]==='前線｜レインの射撃は十発のうち九発が命中した。それでも、普段の精度には及ばない。')||(c===11&&data[11]?.events[i]==='ロザ｜もふもふだ……（ゴクリ）いや、いかん！')||(c===14&&i>data[14].events.indexOf('メイジ｜戦わないと')&&i<data[14].events.findIndex(e=>e.startsWith('荒野｜砂の上に横たわるメイジの傍らに'))&&['暗転｜　','時系列｜その後　／　荒野'].includes(data[14].events[i]));
 // Keep retired rows in saved coordinates, but exclude them consistently from player navigation.
 const routeRetiredRow=(c,i)=>(c===12&&data[12]?.events[i]==='!狭間の敵｜32｜メイジ｜4')||skipBlueFollowup(c,i)||skipHellorBarrierNarration(c,i)||skipNayutaPreBattleNarration(c,i)||skipDeferredAuthorRows(c,i);
 const routeNext=(part,c,i)=>{while(i<data[c].events.length&&(!finaleVisible(part,c,i)||routeRetiredRow(c,i)||skipFinalBiteNarration(c,i)))i++;return i;};
 const routePrev=(part,c,i)=>{while(i>=0&&(!finaleVisible(part,c,i)||routeRetiredRow(c,i)||skipFinalBiteNarration(c,i)))i--;return i;};
 const routeDisplay=(part,c)=>part==='mage'&&(c===11||c===12)?{id:11,title:data[12].title,english:data[12].english}:part==='mage'&&(c===13||c===14)?{id:12,title:data[13].title,english:data[13].english}:part==='rain'&&c===11?{id:13,title:data[11].title,english:data[11].english}:data[c];
 function routeProgress(part,c,i){
  const chapters=part==='mage'&&(c===11||c===12)?[11,12]:part==='mage'&&(c===13||c===14)?[13,14]:[c];
  const rows=chapters.flatMap(ch=>data[ch].events.flatMap((_,i)=>finaleVisible(part,ch,i)&&!routeRetiredRow(ch,i)?[[ch,i]]:[]));
  return {number:Math.max(1,rows.findIndex(([ch,j])=>ch===c&&j===i)+1),total:rows.length};
 }
 if (data[11].events.at(-1)!=='敵｜死神を欺きやがった！'||data[14].events.length!==39||startGround()!==83||!data[14].events[25].includes('時空の狭間からの帰還'))throw Error('二部構成の境界が変更されています。');
 // Author-requested expression: serious/plain as Roza explains the festival prize.
{
 const chapter=data[7],at=chapter.events.findIndex(row=>row==='ロザ｜かんざしか。あれは射的の景品なんだよ。姐さんならすぐ取れそうだけど……');
 if(at>=0)chapter.directions[at]=window.GedouDirection.normalize({...chapter.directions[at],facePortrait:'roza-base-1',expression:'neutral'});
}
// Author correction: Rain calmly cautions recovering Roza.
{
 const chapter=data[8],at=chapter.events.findIndex(row=>row==='レイン｜動かないで。');
 if(at>=0)chapter.directions[at]=window.GedouDirection.normalize({...chapter.directions[at],facePortrait:'rain-base-1',expression:'neutral'});
}
// Author correction: Nayuta's shy gesture in the rehabilitation room.
{
 const chapter=data[8],at=chapter.events.findIndex((row,i)=>/^那由多｜(?:ん……[！。]|……ん。)$/.test(row)&&chapter.events[i-1]?.includes('片手を差し出した'));
 if(at>=0){chapter.events[at]='那由多｜ん……。';chapter.directions[at]=window.GedouDirection.normalize({...chapter.directions[at],expression:'neutral',facePortrait:'nayuta-base-1'});}
}
// Author's two additional beats, retaining every existing saved-position mapping.
const geoDiscoveryRows=['レイン｜……お父さん。','遺跡｜肩に銃痕がある……','レイン｜お父さん、辛かったね……帰ろう'];
{
 const chapter=data[8],found=chapter.events.indexOf(geoDiscoveryRows[0]);
 if(found>=0&&!chapter.events.includes(geoDiscoveryRows[1])){
  chapter.directions[found]=window.GedouDirection.normalize({...chapter.directions[found],camera:'normal'});
  const at=found+1,rows=geoDiscoveryRows.slice(1),remap=i=>i>=at?i+rows.length:i;
  chapter.rev22Index=Object.fromEntries(Array.from({length:chapter.events.length+1},(_,i)=>[i,remap(i)]));
  if(!chapter.rev19Index)chapter.rev19Index={...chapter.rev20Index};
  for(const key of ['priorIndex',...Array.from({length:21},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[i,remap(v)]));
  for(const key of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[remap(+i),v]));
  chapter.events.splice(at,0,...rows);
  chapter.origin.splice(at,0,null,null);
  chapter.directions.splice(at,0,window.GedouDirection.normalize({}),window.GedouDirection.normalize({facePortrait:'rain-bun-sad',expression:'sad'}));
  if(Array.isArray(chapter.battleRules))chapter.battleRules.splice(at,0,null,null);
  rows.forEach((row,i)=>{chapter.timelineCast[at+i]=['レイン','メイジ'];});
 }
}
// Author's kanzashi callback after the summer festival, before the next journey.
const kanzashiRows=[
 ['時系列｜夏祭りの後　／　居住区',[],null],
 ['レイン｜あら、綺麗なかんざし。',['レイン','那由多'],'rain-bun-smile'],
 ['那由多｜ロザにとってもらったの！',['レイン','那由多'],'nayuta-early-3'],
 ['レイン｜よかったね。すごく似合ってる。',['レイン','那由多'],'rain-bun-smile'],
 ['那由多｜〜〜〜♪',['レイン','那由多'],'nayuta-early-3'],
 ['レイン｜そういえば、吏理も祭りに連れて行ってくれたな……',['レイン'],'rain-bun-relief'],
 ['レイン｜…………あの二人、かんざしをもらう意味、知ってるのかしら。',['レイン'],'rain-bun-surprise','surprise']
];
{
 const chapter=data[7],at=chapter.events.indexOf('時系列｜別の日　／　道中');
 if(at>=0&&!chapter.events.includes(kanzashiRows[1][0])){
  const remap=i=>i>=at?i+kanzashiRows.length:i;
  chapter.rev24Index=Object.fromEntries(Array.from({length:chapter.events.length+kanzashiRows.length},(_,i)=>[i,i>=at+5?i+1:i]));
  chapter.rev23Index=Object.fromEntries(Array.from({length:chapter.events.length+1},(_,i)=>[i,remap(i)]));
  chapter.rev22Index={...chapter.rev23Index};
  if(!chapter.rev19Index)chapter.rev19Index={...chapter.rev20Index};
  for(const key of ['priorIndex',...Array.from({length:21},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[i,remap(v)]));
  for(const key of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[remap(+i),v]));
  chapter.events.splice(at,0,...kanzashiRows.map(r=>r[0]));
  chapter.origin.splice(at,0,...kanzashiRows.map(()=>null));
  chapter.directions.splice(at,0,...kanzashiRows.map(r=>window.GedouDirection.normalize(r[2]?{facePortrait:r[2],expression:r[3]||'neutral'}:{})));
  if(Array.isArray(chapter.battleRules))chapter.battleRules.splice(at,0,...kanzashiRows.map(()=>null));
  kanzashiRows.forEach((r,i)=>{chapter.timelineCast[at+i]=r[1];});
 }
}
// Revision 26: preserve old resume positions when Roza speaks.
{
 const chapter=data[7],at=chapter.events.indexOf('街路｜ロザが男たちの方を振り返る。那由多はロザの袖を引いた。');
 if(at>=0&&!chapter.events.includes('ロザ｜お前らっ……')){
  const remap=i=>i>=at?i+1:i;
  for(const key of ['priorIndex',...Array.from({length:24},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[i,remap(v)]));
  chapter.rev25Index=Object.fromEntries(Array.from({length:chapter.events.length+1},(_,i)=>[i,i===at?at:remap(i)]));
  for(const key of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[remap(+i),v]));
  chapter.events.splice(at,0,'ロザ｜お前らっ……');chapter.origin.splice(at,0,null);
  chapter.directions.splice(at,0,window.GedouDirection.normalize({expression:'anger'}));
  if(Array.isArray(chapter.battleRules))chapter.battleRules.splice(at,0,null);
  chapter.timelineCast[at]=['ロザ','那由多'];
 }
}
// Revision 27: Rain hesitates before Mage offers to carry Geo.
// Preserve the chapter's existing event identities and all save coordinates.
{
 const chapter=data[8],at=chapter.events.indexOf('メイジ｜だから、私が背負う。');
 if(at<1||!chapter.events[at-1].endsWith('それは得策ではない。'))throw Error('ジオ発見後の会話位置が見つかりません');
 const remap=i=>i>=at?i+1:i;
 chapter.rev26Index=Object.fromEntries(Array.from({length:chapter.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:25},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[remap(+i),v]));
 chapter.events.splice(at,0,'レイン｜わかっているわ。メイジ……\n　でも…………');
 chapter.origin.splice(at,0,null);
 chapter.directions.splice(at,0,window.GedouDirection.normalize({facePortrait:'rain-bun-sad',expression:'sad'}));
 if(Array.isArray(chapter.battleRules))chapter.battleRules.splice(at,0,null);
 chapter.timelineCast[at]=['レイン','メイジ'];
}
// Revision 28: author review of the opening and Azure Seeker.
// Newlines do not alter event IDs. All earlier coordinates are preserved through explicit remapping.
{
 const c=data[1];
 const edits=[
  ['レイン｜私よ。レイン。……あなたの名前はわかる？','レイン｜私よ。レイン。\n……あなたの名前はわかる？'],
  ['療養室｜レインはゆっくり手を離す。その目から、先ほどまでの温かさが消えていった。','療養室｜レインはゆっくり手を離す。\nその目から、先ほどまでの温かさが消えていった。'],
  ['レイン｜立てる？　急がなくていいわ。まず、身体の反応を確かめましょう。','レイン｜立てる？急がなくていいわ。\nまず、身体の反応を確かめましょう。'],
  ['端末｜生体反応、安定。素体、四谷吏理。移植したワーム細胞は定着。記憶応答、該当なし。','端末｜生体反応、安定。素体、四谷吏理。\n移植したワーム細胞は定着。\n記憶応答、該当なし。'],
  ['レイン｜……そうよ。あなたの身体は……私の大切な人のもの。そこにワーム……特殊な細胞を植え付けたものよ。','レイン｜……そうよ。あなたの身体は……\n私の大切な人のもの。\nそこにワーム……特殊な細胞を植え付けたものよ。'],
  ['レイン｜ワームを発掘した時に表示されていた情報に、Ｍ‐ＡＧＥとあったの。……メイジ。これから、そう呼ぶわ。','レイン｜ワームを発掘した時に表示されていた情報に、M-AGEと書いてあったの。\n……メイジ。これから、そう呼ぶわ。'],
  ['ラボ｜レインは観測を続けた。メイジは、身体の動かし方を一つずつ確かめていった。','ラボ｜レインは観測を続けた。\nメイジは、身体の動かし方を一つずつ確かめていった。']
 ];
 for(const [from,to] of edits){const at=c.events.indexOf(from);if(at>=0)c.events[at]=to;else if(!['original'].includes(awakeningMode))throw Error('覚醒の改行位置がありません：'+from);}
}
const azureQuestions='何を尋ねる？';let blueQuestionIndex=data[2].events.findIndex(e=>e.startsWith('?'+azureQuestions+'｜'));
const blueFollowupRows=new Set([
 'メイジ｜その髪の色も、遺伝子改良によるものなのか？',
 'レイン｜ええ。昔は嫌いだったのよ、この色。',
 'メイジ｜今は？',
 'レイン｜……今は、好き。'
]);
{
 const c=data[2],old=c.events.slice(),find=(prefix)=>{const i=old.findIndex(row=>row.startsWith(prefix));if(i<0)throw Error('蒼髪の探究者の会話位置がありません：'+prefix);return i;};
 const father=find('レイン｜父はジオ・バラード。'),parents=find('レイン｜そうよ。\n父と母の仕事は'),obs=find('レイン｜観測器を見てから'),body=find('メイジ｜この身体なら、多少の攻撃は耐えられる。'),end=find('レイン｜分かっているなら、無茶はしないことね。');
 if(body!==obs+1||parents!==father+1||end<body)throw Error('蒼髪の探究者の会話順が変わっています。');
 const rows=old.map((text,i)=>({text,i})),newRows=[];
 for(const row of rows){
  if(row.i===obs)continue;
  if(row.i===father)newRows.push({text:'メイジ｜レイン。何を探しているんだ？',i:null});
  if(row.i===parents)newRows.push({text:'メイジ｜父親も遺跡の調査をしていたのか？',i:null});
  const text=row.i===father?'レイン｜父よ。ジオ・バラード。遺跡を一つずつ当たってるの。帰ってこない理由くらい、自分で確かめたいのよ。\nニナ……妹も、行方がわからないの。':row.text==='メイジ｜主人を守るのが私の役目だろう'?'メイジ｜主人を守るのが私の役目だろう？':row.text;
  newRows.push({...row,text});
  if(row.i===end)newRows.push({text:'レイン｜観測器を見てから遺跡に入りましょう。父が残した記録があるかもしれないから。',i:obs});
 }
 const map=Object.fromEntries(newRows.flatMap((r,i)=>r.i===null?[]:[[r.i,i]]));map[old.length]=newRows.length;
 c.rev27Index=map;
 for(const key of ['priorIndex',...Array.from({length:26},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,map[v]??v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[map[i],v]));
 for(const key of ['origin','directions','battleRules'])if(Array.isArray(c[key])){const prior=c[key];c[key]=newRows.map(r=>r.i===null?(key==='directions'?window.GedouDirection.normalize({expression:'neutral'}):null):prior[r.i]);}
 c.events=newRows.map(r=>r.text);newRows.forEach((r,i)=>{if(r.i===null)c.timelineCast[i]=['メイジ','レイン'];});
}
// Ver.2.1 chapter 7: Tachibana tests Mage before giving his explanation of the future.
{
 const c=data[7],anchor='タチバナ｜詳しくは言えないが、ある程度の未来が俺には見える……いつか説明するよ。',at=c.events.indexOf(anchor);
 if(at<0)throw Error('タチバナとの合流位置が見つかりません');
 const rows=['タチバナ｜メイジ、少し手合わせしてくれ。','!タチバナ｜500｜メイジ｜1｜tachibana-duel','タチバナ｜メイジお前……なんでそんなに弱いんだ？計算が合わないぞ'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev28Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:27},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);
 c.origin.splice(at,0,null,null,null);
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null,null);
 rows.forEach((_,j)=>{c.timelineCast[at+j]=['メイジ','タチバナ'];});
}
// Ver.2.1 D52, author 12/27: Mage asks about Riri over ale; this anticipates burning his memory.
{
 const c=data[8],anchor='レイン｜ん？……私の初恋の人。素敵な人だったんだから。でも、もういいの。',at=c.events.indexOf(anchor);
 if(at<0||c.events.lastIndexOf(anchor)!==at)throw Error('吏理の回想位置が見つかりません');
 const rows=['メイジ｜四谷吏理は、どんな人間だったんだ？','レイン｜……リリ？　優しい人だったわ。\n小さい頃、よく一緒に遊んでくれたの。','レイン｜あの日も、私をかばってくれた。\n……大切な人だったわ。','メイジ｜(私はレインから彼を奪ったのだな……)','レイン｜……メイジ。あなたはあなたのままでいいのよ。'];
 const remap=i=>i>at?i+rows.length-1:i;
 c.rev29Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:28},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 const cast=c.timelineCast[at]||['メイジ','レイン','ロザ','那由多'];
 c.events.splice(at,1,...rows);
 c.origin.splice(at,1,c.origin[at],...rows.slice(1).map(()=>null));
 c.directions.splice(at,1,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,1,...rows.map(()=>null));
 rows.forEach((_,j)=>{c.timelineCast[at+j]=cast.slice();if(c.lateSources)c.lateSources[at+j]='author-20261227-D52';});
}
// D53: Nayuta's small, quiet gesture after Roza sees Rain's grief.
{
 const c=data[8],anchor='ロザ｜こんなかよわい背で……この世界を背負ってきたっていうのか……',at=c.events.indexOf(anchor)+1;
 if(at<1||c.events[at]!=='ジェシカ｜那由多、アリガトナ')throw Error('那由多の食卓イベント位置が見つかりません');
 const rows=['食卓｜ロザはレインのそばに座り直し、そっと水の入ったコップを置いた。','那由多｜……ロザ。レインのそばにいてあげて。','ロザ｜……ああ。メイジ、俺も用事を思い出したんだ。姐さんを頼む。','食卓｜那由多はそっとかんざしに触れ、台所へ戻った。'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev30Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:29},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);
 c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map((_,j)=>window.GedouDirection.normalize(j===2?{expression:'neutral',facePortrait:'roza-base-1',visualOnly:false}:{expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,j)=>{c.timelineCast[at+j]=['レイン','ロザ','那由多','メイジ'];if(c.lateSources)c.lateSources[at+j]='author-20261227-D53';});
}
// Ver.2.1 D51: Tachibana's quiet funeral at AREA-OASIS.
{
 const c=data[10],anchor='時系列｜後日　／　ラボ',at=c.events.indexOf(anchor);
 if(at<0||c.events.lastIndexOf(anchor)!==at||!c.events[at-1]?.startsWith('!空絶のカクリ｜'))throw Error('タチバナの弔い挿入位置が見つかりません');
 const rows=['時系列｜戦いの後　／　AREA-OASISの教会','AREA-OASIS｜教会の人々は、行き倒れになったタチバナを荼毘に付し、静かに見送った。','AREA-OASIS｜灰の中に、きれいなままの義眼が一つ残っていた。それを教会の奥に納めた。'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev30Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:29},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,j)=>{c.timelineCast[at+j]=[];if(c.lateSources)c.lateSources[at+j]='author-20261227-D51/011-524-526';});
}
// Author 12/27: Nayuta almost tells Roza what she thinks of him.
{
 const c=data[8],anchor='食卓｜ロザはレインのそばに座り直し、そっと水の入ったコップを置いた。',at=c.events.indexOf(anchor)+1;
 if(at<1||c.events[at]!=='那由多｜……ロザ。レインのそばにいてあげて。')throw Error('那由多の追加会話位置が見つかりません');
 const rows=['那由多｜……ロザだってカッコいいよ','ロザ｜ん？なんか言った？','那由多｜……調子に乗るから言わない！'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev31Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:30},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,j)=>{c.timelineCast[at+j]=['レイン','ロザ','那由多','メイジ'];if(c.lateSources)c.lateSources[at+j]='author-20261227-Nayuta';});
}
// Author 12/27: Jessica's farewell is brisk, not a lengthy speech.
{
 const c=data[9],old=c.events.slice(),revisions=new Map([
 ['ジェシカ｜那由多。ロザガ　オ前ヲ生カスト言ッタ時……何甘ッチョロイコト言ッテンダト思ッタ。……デモ、殺サナクテヨカッタヨ。','ジェシカ｜那由多。……オ前ヲ　殺サナクテヨカッタヨ。'],
 ['ジェシカ｜ロザ　オマエハ　意外ト　骨ノアル　男ダ　ソノママ　励メヨ！','ジェシカ｜ロザ。意外ト　骨ノアル男ダナ。励メヨ！'],
 ['ジェシカ｜メイジ！アタシハ　ショウジキ！オマエガ　オ嬢ヲ　泣カシタ日、　殺シテヤロウト　思ッタ！','ジェシカ｜メイジ！オ嬢ヲ　泣カセタ時ハ　殺ソウト思ッタゼ。'],
 ['ジェシカ｜デモ　オマエノ　存在ガ　オ嬢の中デ　大キク　ナルニ　ツレテ…… オ嬢ノ　トナリニ　タツノハ　オマエダッテ　思ッタ　悔シイ　ケドナ！','ジェシカ｜……悔シイガ、今ハ　オマエニ任セル。'],
 ['ジェシカ｜パッツェ！アンタハ　子ドモダ！最強ニナンテ　ナラナクテイイ！子ドモ　ラシク　遊ビナ！','ジェシカ｜パッツェ！最強ニナンテ　ナラナクテイイ。子ドモラシク　遊ビナ！'],
 ['ジェシカ｜ソシテ　オ嬢！　イヤ、レイン！','ジェシカ｜オ嬢！……イヤ、レイン。アンタハ　アタシノ誇リダ。'],
 ['ジェシカ｜アンタハ　アタシノ　誇リダ。',null],
 ['ジェシカ｜泣キ虫ダッタ　アンタガ　コンナニ……',null],
 ['ジェシカ｜アンタガ　アタシニ　心ヲ　クレタンダ','ジェシカ｜アンタガ　アタシニ　心ヲクレタ。幸セニナ……'],
 ['ジェシカ｜ドウカ　幸セニナ……',null],
 ['ジェシカ｜ダッテ　ソノ方ガ　カッコイイダロ？',null],
 ['レイン｜カッコよくなくていいから……生きて……お願いだから','レイン｜生きて……お願いだから']
 ]);
 for(const line of revisions.keys())if(old.filter(e=>e===line).length!==1)throw Error('ジェシカの最期の修正位置が見つかりません：'+line);
 const keep=[],map={};
 old.forEach((e,i)=>{if(revisions.has(e)&&revisions.get(e)===null)return;map[i]=keep.length;keep.push({i,text:revisions.get(e)??e});});
 map[old.length]=keep.length;
 const target=(i,forward=false)=>{let p=i;while(map[p]===undefined&&p>=0&&p<=old.length)p+=forward?1:-1;return map[p];};
 for(let i=0;i<old.length;i++)if(map[i]===undefined)map[i]=target(i,old[i]==='ジェシカ｜ダッテ　ソノ方ガ　カッコイイダロ？');
 c.rev32Index=map;
 for(const key of ['priorIndex',...Array.from({length:31},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,map[v]??v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(keep.flatMap((r,j)=>c[key][r.i]===undefined?[]:[[j,c[key][r.i]]]));
 for(const key of ['origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=keep.map(r=>c[key][r.i]);
 c.events=keep.map(r=>r.text);
}
// Author 12/27: move the three-line compliment to the summer-festival shooting prize,
// allowing Rain's grief at the dinner table to remain uninterrupted.
{
 const from=data[8],to=data[7],lines=['那由多｜……ロザだってカッコいいよ','ロザ｜ん？なんか言った？','那由多｜……調子に乗るから言わない！'];
 const src=from.events.indexOf(lines[0]),dst=to.events.indexOf("ロザ｜（しばらく昼飯は『もやし』だな……）")+1;
 if(src<0||dst<1||lines.some((line,i)=>from.events[src+i]!==line)||from.events[src+3]!=='那由多｜……ロザ。レインのそばにいてあげて。'||to.events[dst]!=='街路｜夜空に音が響いた。')throw Error('那由多の台詞移動位置が見つかりません');
 function remapChapter(c,at,delta,remove){
  const old=c.events.length,translate=i=>remove?(i<at?i:i<at+3?at:i-3):(i<at?i:i+3);
  c.rev33Index=Object.fromEntries(Array.from({length:old+1},(_,i)=>[i,translate(i)]));
  for(const key of ['priorIndex',...Array.from({length:32},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,translate(v)]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).filter(([i])=>!remove||+i<at||+i>=at+3).map(([i,v])=>[translate(+i),v]));
  if(remove){
   c.events.splice(at,3);for(const key of ['origin','directions','battleRules'])if(Array.isArray(c[key]))c[key].splice(at,3);
  }else{
   c.events.splice(at,0,...lines);
   c.origin.splice(at,0,null,null,null);
   c.directions.splice(at,0,...lines.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
   if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null,null);
   lines.forEach((_,i)=>{c.timelineCast[at+i]=['ロザ','那由多'];if(c.lateSources)c.lateSources[at+i]='author-20261227-Nayuta-festival';});
  }
 }
 remapChapter(from,src,-3,true);remapChapter(to,dst,3,false);
}
// Author 12/27 follow-up: the compliment belongs to the rehabilitation scene,
// immediately after Nayuta takes Roza's hand; keep the summer festival's original pacing.
{
 const from=data[7],to=data[8],lines=['那由多｜……ロザだってカッコいいよ','ロザ｜ん？なんか言った？','那由多｜……調子に乗るから言わない！'];
 const src=from.events.indexOf(lines[0]),dst=to.events.indexOf('時系列｜さらに回復した頃　／　居住区');
 if(src<0||dst<1||lines.some((line,i)=>from.events[src+i]!==line)||from.events[src+3]!=='街路｜夜空に音が響いた。'||to.events[dst-1]!=='那由多｜ん……。')throw Error('那由多のリハビリ台詞位置が見つかりません');
 function remapChapter(c,at,remove){
  const old=c.events.length,translate=i=>remove?(i<at?i:i<at+3?at:i-3):(i<at?i:i+3);
  c.rev34Index=Object.fromEntries(Array.from({length:old+1},(_,i)=>[i,translate(i)]));
  for(const key of ['priorIndex',...Array.from({length:33},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,translate(v)]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).filter(([i])=>!remove||+i<at||+i>=at+3).map(([i,v])=>[translate(+i),v]));
  if(remove){
   c.events.splice(at,3);for(const key of ['origin','directions','battleRules'])if(Array.isArray(c[key]))c[key].splice(at,3);
  }else{
   c.events.splice(at,0,...lines);c.origin.splice(at,0,null,null,null);
   c.directions.splice(at,0,...lines.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
   if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null,null);
   lines.forEach((_,i)=>{c.timelineCast[at+i]=['ロザ','那由多'];if(c.lateSources)c.lateSources[at+i]='author-20261227-Nayuta-rehab';});
  }
 }
 remapChapter(from,src,true);remapChapter(to,dst,false);
}
// Author 12/27: Rain reacts with surprise, then quietly accepts Mage's help.
{
 const c=data[8],anchor='メイジ｜だから、私が背負う。',at=c.events.indexOf(anchor)+1;
 if(at<1||c.events[at]!=='遺跡｜メイジはレインからジオの遺骨を受け取り、自分の背に負った。')throw Error('レインの返答位置が見つかりません');
 const rows=['レイン｜……！','レイン｜……ええ……ありがとう、メイジ。\n　お願いするわね。'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev35Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:34},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'surprise',facePortrait:'rain-bun-surprise'}),window.GedouDirection.normalize({expression:'sad',facePortrait:'rain-bun-sad'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 rows.forEach((_,i)=>{c.timelineCast[at+i]=['メイジ','レイン'];if(c.lateSources)c.lateSources[at+i]='author-20261227-Geo-help';});
}
// Author 12/27: the hooded observer gives Mage his name back in the UI, not his memories.
const mageNameReturnedLine='ローブの人影｜彼がメイジ……';
{
 const c=data[14],anchor='荒野｜砂の上に横たわるメイジの傍らに、ローブをまとった人影が膝をついた。そっと砂を払い、その身体を抱き上げた。',at=c.events.indexOf(anchor)+1;
 if(at<1||c.events[at]!== '遠景｜ニナが小さな子の手を引いている。別の道で、ヒルダが荒野から街へ歩いていく。')throw Error('ローブの人影の会話位置が見つかりません');
 const rows=[mageNameReturnedLine,'ローブの人影｜はじめまして……おつかれさま'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev36Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:35},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 rows.forEach((_,i)=>{c.timelineCast[at+i]=['メイジ','ローブの人影'];if(c.lateSources)c.lateSources[at+i]='author-20261227-Tamer-name';});
}
// Author 12/27: Algenon's offer is a deliberate false choice before the final battle.
const algenonOfferChoice='?私の元に下るか？｜はい｜存外つまらん男だな。興を削がれた。\nだが約束は守ってやろう。｜いいえ｜戦闘開始';
{
 const c=data[13],at=c.events.findIndex(row=>row.startsWith('!アルゲノン｜')&&row.endsWith('｜last'));
 if(at<1||c.events[at-1]!=='狭間｜しばらく動かなかった。残された道はひとつだった。')throw Error('アルゲノンの選択位置が見つかりません');
 const rows=['アルゲノン｜私はお前を買っている。','アルゲノン｜お前が私の元に下るならお前の仲間たちを私の世界に複製してやる。',algenonOfferChoice];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev37Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:36},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,i)=>{c.timelineCast[at+i]=['メイジ','アルゲノン'];if(c.lateSources)c.lateSources[at+i]='author-20261227-Algenon-offer';});
}
// Establish the stakes of the two worlds before the offer, without exposing the Ark's later mystery.
{
 const c=data[13],anchor='メイジ｜私がここで退けば、私たちの過去はどうなる。',at=c.events.indexOf(anchor)+1;
 if(at<1||c.events[at]!=='狭間｜アルゲノンが無に還そうとしているのは、仲間たちが生きることのできた歴史だった。')throw Error('代理戦争の説明位置が見つかりません');
 const rows=['アルゲノン｜これは、互いの世界の存亡をかけた代理戦争だ。','アルゲノン｜私が勝てばお前の世界が消える。\nお前が勝てば、私の世界が消える。\n……無論、負けんがね。','アルゲノン｜那由多……あれも私たちの世界から来たのだ。覚えてはいないだろうがな'];
 const remap=i=>i>=at?i+rows.length:i;
 for(const key of ['priorIndex',...Array.from({length:37},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,i)=>{c.timelineCast[at+i]=['メイジ','アルゲノン'];if(c.lateSources)c.lateSources[at+i]='author-20261227-Proxy-war';});
}
// Author 12/31: the child walking with Nina is her own child, distinct from adult Hilda.
{
 const c=data[14],old='遠景｜ニナが小さな子の手を引いている。別の道で、ヒルダが荒野から街へ歩いていく。',at=c.events.indexOf(old);
 if(at<0||c.events.lastIndexOf(old)!==at)throw Error('ヒルダの遠景位置が見つかりません');
 const rows=['遠景｜ニナが小さな子の手を引いている。','遠景｜別の道で、ヒルダが荒野から街へ歩いていく。'];
 const remap=i=>i>at?i+1:i;
 c.rev38Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:37},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,1,...rows);c.origin.splice(at,1,c.origin[at],null);
 c.directions.splice(at,1,window.GedouDirection.normalize({expression:'neutral'}),window.GedouDirection.normalize({expression:'neutral'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,1,null,null);
 c.timelineCast[at]=['ニナ'];c.timelineCast[at+1]=['ヒルダ'];
 if(c.lateSources){c.lateSources[at]='author-20261231-Nina-child';c.lateSources[at+1]='author-20261227-Hilda-adult';}
}
// Author: the anchor is cut and survival declared impossible before the hundred shadows.
{
 const c=data[12],old=c.events,first=old.findIndex(x=>x.startsWith('一本道｜地上から遠ざけた敵が')),end=old.findIndex(x=>x.startsWith('狭間｜明かりがひとつ、開いた戸口')),cut=old.findIndex(x=>x==='任務｜生還不可能。'),anchor=old.findIndex(x=>x.startsWith('+タイムアンカーを断つ｜'));
 if(first<0||end<=first||anchor<end||cut<=anchor||!old.slice(first,end).some(x=>x.startsWith('@一本道・百の影｜')))throw Error('百の影とタイムアンカーの並べ替え位置が見つかりません');
 const range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i),order=[...range(0,first),...range(end,old.length),...range(first,end)];
 const map=Object.fromEntries(order.map((oldIndex,newIndex)=>[oldIndex,newIndex]));map[old.length]=order.length;
 c.rev39Index=map;c.hundredStart=map[first];c.hundredEnd=map[end-1]+1;c.preAnchorStart=map[end];
 for(const key of ['priorIndex',...Array.from({length:38},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,map[v]??v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[map[+i]??i,v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>c[key][i]);
 // Ground-side objectives end with the anchor severed. The remaining task is Mage's own.
 c.events[map[anchor]]='+タイムアンカーを断つ｜次元城を隔離せよ　／　地上を守れ';
 const extra=c.events.indexOf('任務｜因果無き災厄を殲滅せよ');if(extra>=0)c.events[extra]='任務｜追加任務\nこの世界が存在した事実を守れ。\n因果無き災厄を殲滅せよ。';
}
// Author: remove only the extra scolding line from 蒼髪の探求者.
{
 const c=data[2],removed='レイン｜……いい加減にしなさい。',at=c.events.indexOf(removed),awkward='レイン｜………………こんな空間じゃ、ってこと！';
 if(at<0||c.events.lastIndexOf(removed)!==at)throw Error('削除する蒼髪の探求者の台詞が見つかりません');
 const remap=i=>i>at?i-1:i;
 c.rev40Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:39},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).filter(([i])=>+i!==at).map(([i,v])=>[remap(+i),v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key].splice(at,1);
 const awkwardAt=c.events.indexOf(awkward);
 if(awkwardAt<0)throw Error('レインの言い直しが見つかりません');
 c.events[awkwardAt]='レイン｜………………\nこんな空間じゃ、ってこと！';
 c.directions[awkwardAt]=window.GedouDirection.normalize({...c.directions[awkwardAt],facePortrait:'rain-bun-sad',expression:'sad'});
}
// The greeting is a single authored scene: all three bodies face Mei's side as directed.
const sistersGreeting='アンジェ｜おかえり。メイ！\nその足で上がったら、また私が拭くのよ！';
{
 const c=data[3],i=c.events.indexOf('アンジェ｜おかえり。メイ！　その足で上がったら、また私が拭くのよ！');
 if(i<0)throw Error('寒色の姉妹たちの出迎えが見つかりません');
 c.events[i]=sistersGreeting;
}
// Author: Roza reflects on his old vocation once the mother and child have left.
{
 const c=data[4],old=c.events,first=old.indexOf('ロザ｜……俺が元々したかったことってこういうことだったよな'),leave=old.indexOf('ロザ｜怪我がなくてよかった。さあ、早く行ってくれ。');
 if(first<0||leave!==first+3||old[first+1]!=='ロザ｜ほとんどあいつ一人で戦ってたケド……'||old[first+2]!=='母親｜ありがとうございます……！')throw Error('親子の退避後に移す台詞の位置が見つかりません');
 const order=Array.from({length:old.length},(_,i)=>i);
 order.splice(first,4,first+2,first+3,first,first+1);
 const map=Object.fromEntries(order.map((oldIndex,newIndex)=>[oldIndex,newIndex]));map[old.length]=order.length;
 c.rev41Index=map;
 for(const key of ['priorIndex',...Array.from({length:40},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,map[v]??v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[map[+i]??i,v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>c[key][i]);
}
// Restore the arrival narration displaced when the civilian evacuation was expanded.
const rainStreetArrival='街路｜追手を退けた後、遅れてレインが二人に追いついた。';
{
 const c=data[4],at=c.events.indexOf('ロザ｜あなたが彼の所有者か？');
 if(at<1||c.events[at-1]!=='ロザ｜ほとんどあいつ一人で戦ってたケド……')throw Error('レインの合流位置が見つかりません');
 const remap=i=>i>=at?i+1:i;
 for(const key of ['priorIndex',...Array.from({length:41},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,rainStreetArrival);
 c.origin.splice(at,0,null);c.directions.splice(at,0,window.GedouDirection.normalize({}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=['メイジ','ロザ','レイン'];
}
// The pursuer backs down before Roza's comic retort.
const streetEntranceRow='レイン｜あ！来た！',streetWarning='レイン｜引きなさい。この距離から外した事は一度もないわよ。',streetSurrender='追手｜……まっ　待て！';
{
 const c=data[4],at=c.events.indexOf('ロザ｜銃刀法違反んんん！');
 if(at<1||c.events[at-1]!=='街路｜レインは銃を取り出した。')throw Error('銃を構える場面の位置が見つかりません');
 const rows=[streetWarning,streetSurrender],remap=i=>i>=at?i+2:i;
 c.rev42Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:41},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-resolve'}),window.GedouDirection.normalize({expression:'surprise'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 rows.forEach((_,j)=>{c.timelineCast[at+j]=['ロザ','メイジ','レイン','追手'];});
 c.directions[at+2]=window.GedouDirection.normalize({...c.directions[at+2],expression:'surprise',facePortrait:'roza-comic-1'});
 const ownership=c.events.indexOf('ロザ｜あなたが彼の所有者か？');
 if(ownership>=0)c.directions[ownership]=window.GedouDirection.normalize({...c.directions[ownership],expression:'neutral',facePortrait:'roza-base-1'});
 const join=c.events.indexOf(rainStreetArrival),arrival=c.events.indexOf(streetEntranceRow),reflection=c.events.indexOf('ロザ｜……俺が元々したかったことってこういうことだったよな');
 if(reflection<0||join<=reflection||arrival<=join||arrival>=at)throw Error('追手の再登場位置が見つかりません');
 for(let i=reflection;i<join;i++)c.timelineCast[i]=['メイジ','ロザ'];
 for(let i=join;i<arrival;i++)c.timelineCast[i]=['ロザ','メイジ','レイン'];
 for(let i=arrival;i<=at+1;i++)c.timelineCast[i]=['ロザ','メイジ','レイン','追手'];
}
// Author staging: Roza remains alone until the actual rescue; Koro is only shown after discovery.
{
 const c=data[4],e=c.events;
 const parting=e.findIndex(x=>x.startsWith('路地｜ロザはメイジとレインと別れ')),field=e.findIndex(x=>x.startsWith('@ロザの家・裏口｜')),rescue=e.findIndex(x=>x.startsWith('勝手口｜ロザはコロを抱き、背中でかばった。'));
 if(parting<0||field<=parting||rescue<=field)throw Error('ロザ単独行動の場面が見つかりません');
 for(let i=parting;i<field;i++){
  const row=e[i];
  c.timelineCast[i]=(row.startsWith('追手｜')||row.startsWith('ロザ｜誰だよ'))?['ロザ','追手']:['ロザ'];
 }
 for(let i=field+1;i<rescue;i++)c.timelineCast[i]=['ロザ','コロ'];
 const house=e.indexOf('ロザ｜……まさか、俺んちか？　おい、コロはどうした。'),dog=e.indexOf('ロザ｜犬が居るんだ。帰らないと。');
 if(house<0||dog<=house)throw Error('コロを案じる台詞の位置が見つかりません');
 e[house]='ロザ｜……まさか、俺んちか？';e[dog]='ロザ｜冗談じゃねえ。コロだっているんだぞ……';
 const raid=e.indexOf('路地｜メイジに協力したと見なされたロザの家まで、追手は踏み込んでいた。');
 if(raid<0)throw Error('家宅捜索の指示場面が見つかりません');
 e[raid]='サイボーグ｜バラードの娘から何か受け取っているかも知れん。\n探せッ！証拠は残すなよ。\n家ごと燃やせ！！';
 c.timelineCast[raid]=['サイボーグ','追手'];
 c.directions[raid]=window.GedouDirection.normalize({...c.directions[raid],expression:'anger',visualOnly:false});
 const unable=e.indexOf('ロザ｜ダメだ、もう帰れない……');
 if(unable>=0)c.directions[unable]=window.GedouDirection.normalize({...c.directions[unable],facePortrait:'roza-more-2',expression:'sad'});
 const legal=e.indexOf('レイン｜こちらの州では合法よ。そんなこと言ってたら、あなた死ぬわよ。');
 if(legal>=0)c.directions[legal]=window.GedouDirection.normalize({...c.directions[legal],facePortrait:'rain-bun-neutral',expression:'neutral'});
 const ownershipAnswer=e.findIndex(row=>row.startsWith('レイン｜あまり好きな言い方じゃないけど……'));
 if(ownershipAnswer>=0)c.directions[ownershipAnswer]=window.GedouDirection.normalize({...c.directions[ownershipAnswer],facePortrait:'rain-bun-neutral',expression:'neutral'});
}
// Author's comic beat, staying in the same residential scene.
const jessicaWomanLine='ジェシカ｜ドウ見テモ　アタシハ　女ダロ。';
const jessicaHeard='ジェシカ｜今、男ッテ　言ッタ？聞コエタゾ。';
const jessicaRozaSurprise='ロザ｜えっ？';
const jessicaSnubReply='ジェシカ｜デリカシーノ　無イ　男ニ\n話ス　コトハ　無イ。';
const angeSeriousFace={src:new URL('./story-assets/ange-serious-1228.webp',location.href).href,x:199,y:0,w:329,h:329,width:528,height:482,transparent:true};
const angeReprimand='アンジェ｜ロザくん、今のは流石によくないよ。';
const jessicaOilNarration='居住区｜ロザはジェシカに詫び、釈然としないまま最高級のオイルを買わされた。';
const jessicaComedyRows=[
 'ロザ｜……あの、ジェシカ？',jessicaSnubReply,
 angeReprimand,'メイ｜ワンワン！','コロ｜くぅん……',
 'ロザ｜お、俺が悪いのか……',jessicaOilNarration,'ロザ｜？？？？'
];
{
 const c=data[5],i=c.events.indexOf('ジェシカ｜アタシハ女ダ。ヤッパお前嫌イ。'),at=i+1;
 if(i<0)throw Error('ジェシカの会話の位置が見つかりません');
 const rozaAt=c.events.indexOf('ロザ｜……お前男なのか？');
 if(rozaAt<0||rozaAt>=i)throw Error('ロザの台詞の位置が見つかりません');
 c.events[rozaAt]='ロザ｜ジェシカ、お前ほどの男が言うならそうなんだろう……でも那由多は大丈夫だよ。';
 const questionAt=c.events.indexOf('那由多｜レインは、これまでに妖狐を見た事がある？');
 if(questionAt<0)throw Error('那由多の問いかけが見つかりません');
 c.events[questionAt]='那由多｜……少し長くなるんだけど……\nレインは、これまでに妖狐を見たことがある？';
 c.directions[rozaAt]=window.GedouDirection.normalize({...c.directions[rozaAt],expression:'neutral',facePortrait:'roza-natural-3'});
 const n=jessicaComedyRows.length,remap=k=>k>=at?k+n:k;
 c.rev44Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,k)=>[k,remap(k)]));
 for(const key of ['priorIndex',...Array.from({length:43},(_,k)=>'rev'+(k+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([k,v])=>[k,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([k,v])=>[remap(+k),v]));
 c.events[i]=jessicaWomanLine;c.events.splice(at,0,...jessicaComedyRows);
 c.origin.splice(at,0,...jessicaComedyRows.map(()=>null));
 c.directions.splice(at,0,...jessicaComedyRows.map(row=>window.GedouDirection.normalize({expression:'neutral',...(row.startsWith('ロザ｜')?{facePortrait:row.endsWith('？？？？')?'roza-comic-3':'roza-natural-2'}:{})})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...jessicaComedyRows.map(()=>null));
 for(let k=i;k<at+n;k++)c.timelineCast[k]=['ロザ','ジェシカ','アンジェ','メイ','コロ'];
}
// Author: preserve the Mage's discovery, then Rain's unspoken recollection.
const rozaDogDiscovery='メイジ｜……犬を庇ったのか……',rainKoroCheck='レイン｜その子、怪我はない？あなたも背中見せて。',rozaSilentRecollection='レイン｜……';
{
 const c=data[4],discovery=c.events.indexOf('メイジ｜……犬を庇ったのか'),at=discovery+1;
 if(discovery<0||c.events[at]!=='ロザ｜明日からどうしよう……')throw Error('コロ救出後の会話の位置が見つかりません');
 const remap=i=>i>=at?i+2:i;
 c.rev45Index=Object.fromEntries(Array.from({length:c.events.length+2},(_,i)=>[i,i>=at?i+1:i]));
 c.rev43Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:42},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events[discovery]=rozaDogDiscovery;c.events.splice(at,0,rainKoroCheck,rozaSilentRecollection);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-neutral'}),window.GedouDirection.normalize({expression:'sad',facePortrait:'rain-bun-sad'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 c.timelineCast[at]=c.timelineCast[at+1]=['メイジ','レイン','ロザ','コロ'];
 c.directions[at+2]=window.GedouDirection.normalize({...c.directions[at+2],expression:'neutral',facePortrait:'roza-natural-2'});
}
// All three choices already contain Rain's answer. Resume shared dialogue only at the author's common anchor.
function azureCommonIndex(){return data[2].events.indexOf('メイジ｜レイン。何を探しているんだ？');}
function skipBlueFollowup(c,i){
 if(c!==2)return false;
 const start=data[2].events.findIndex(row=>row.startsWith('?'+azureQuestions+'｜')),end=azureCommonIndex();
 return start>=0&&end>start&&i>start&&i<end&&blueFollowupRows.has(data[2].events[i]);
}
const hellorBarrierCutRow='円卓の間｜ヘルオルが那由多に向けて発砲した。';
const hellorBarrierNarrationRow='円卓の間｜那由多の視界。迫った銃弾が、眼前に開いたバリアに弾かれた。先に潜入していたレインが、那由多を守っていた。';
const hellorBarrierReplyRow='レイン｜されど、空の深さを知る。';
// Keep the retired narration at its original saved position; the animation now shows its content.
function skipHellorBarrierNarration(c,i){
 const rows=data[c]?.events;
 return c===6&&rows?.[i]===hellorBarrierNarrationRow&&rows[i-1]===hellorBarrierCutRow&&rows[i+1]===hellorBarrierReplyRow;
}
function hellorBarrierReplayIndex(c,i){
 return c===6&&data[c].events[i]===hellorBarrierReplyRow&&skipHellorBarrierNarration(c,i-1)?i-2:-1;
}
const rainClear=()=>{try{return gate.cleared(localStorage)}catch{return false}};
function groundLoopOffset(v){return v<LOOP_END?Math.max(0,v):LOOP_START+(v-LOOP_START)%(LOOP_END-LOOP_START);}
// Scope the persistent ground-battle loop to the battle timeline, not the following day.
function groundBattleMusicScene(){const start=startGround(),end=data[11].events.indexOf('時系列｜翌日　／　地上');return rainRoute&&state?.c===11&&start>=0&&end>start&&state.i>=start&&state.i<end;}
function rainAllowed(){return rainMusicStarted&&audible&&!document.hidden&&!groundPaused&&groundBattleMusicScene()&&mode!=='end';}
function prepareRainTrack(){if(rainBytes)return;const url=new URL('./rain-finale-theme-v4-leadin.mp3',location.href);rainMusic=new Audio(url.href);rainMusic.preload='auto';rainMusic.volume=.62;rainMusic.setAttribute('playsinline','');rainMusic.addEventListener('ended',()=>{if(rainAllowed()&&!rainSource){rainOffset=LOOP_START;rainMusic.currentTime=LOOP_START;updateRainMusic();}});rainMusic.addEventListener('timeupdate',()=>{if(rainAllowed()&&!rainSource&&rainMusic.currentTime>=LOOP_END)rainMusic.currentTime=LOOP_START;});rainBytes=fetch(url).then(r=>{if(!r.ok)throw Error('BGM '+r.status);return r.arrayBuffer()}).catch(()=>null);}
function pauseRainTrack(){document.body.dataset.groundBgm='paused';if(rainSource){rainOffset=groundLoopOffset(rainOffset+ac.currentTime-rainAt);try{rainSource.stop()}catch{}rainSource.disconnect();rainSource=null;}else if(rainMusic&&!rainMusic.paused){rainOffset=groundLoopOffset(rainMusic.currentTime);}rainMusic?.pause();}
function updateRainMusic(){if(!rainMusicStarted)return;if(!rainAllowed()){pauseRainTrack();return;}if(rainBuffer&&ac?.state==='running'){if(!rainSource){if(rainMusic&&!rainMusic.paused)rainOffset=groundLoopOffset(rainMusic.currentTime);rainMusic?.pause();rainGain??=ac.createGain();rainGain.gain.value=.62;rainGain.disconnect();rainGain.connect(ac.destination);rainSource=ac.createBufferSource();rainSource.buffer=rainBuffer;rainSource.loop=true;rainSource.loopStart=LOOP_START;rainSource.loopEnd=Math.min(LOOP_END,rainBuffer.duration);rainSource.connect(rainGain);rainAt=ac.currentTime;rainSource.start(0,Math.min(rainOffset,rainBuffer.duration-.01));}document.body.dataset.groundBgm='webaudio';document.body.dataset.groundBgmOffset=String(rainOffset);return;}if(rainSource)pauseRainTrack();if(rainMusic?.paused&&!rainNativePending){try{rainMusic.currentTime=rainOffset;}catch{}rainNativePending=true;document.body.dataset.groundBgm='starting';try{Promise.resolve(rainMusic.play()).then(()=>{if(!rainAllowed()||rainSource)rainMusic.pause();else{document.body.dataset.groundBgm='native';document.body.dataset.groundBgmOffset=String(rainMusic.currentTime);}}).catch(()=>{if(rainAllowed()&&!rainSource)document.body.dataset.groundBgm='retry';}).finally(()=>{rainNativePending=false;});}catch{rainNativePending=false;}}}
function startRainMusic(){if(!groundBattleMusicScene()){if(rainMusicStarted)finishRainMusic();return;}prepareRainTrack();rainMusicStarted=true;if(ac&&!rainDecoding&&!rainBuffer&&!rainFallback){rainDecoding=true;rainBytes.then(async bytes=>{try{if(!bytes)throw Error('BGM unavailable');const decoded=await ac.decodeAudioData(bytes.slice(0));if(decoded.duration<LOOP_END-.1)throw Error('BGM duration');rainBuffer=decoded;}catch{rainFallback=true;}finally{rainDecoding=false;updateRainMusic();}});}updateRainMusic();}
 function finishRainMusic(){rainMusicStarted=false;pauseRainTrack();rainOffset=0;if(rainMusic)try{rainMusic.currentTime=0;}catch{}}
const draftMode=!!authorMode;
const studioPreview=null;
const authorBundle=window.__GEDOU_AUTHOR_ACTIVE;
let manualPreview=null;
if(studioPreview==='1'){
 try {
  const staged=localStorage.getItem(window.GedouScenario.previewKey);
  if(staged)manualPreview=window.GedouScenario.validate(JSON.parse(staged));
 }catch(e){console.warn('試遊用の編集データは無効です。標準版で開始します。',e.message);}
}
// The samurai exchange and ninja banter are individually paced.
{
 const c=data[7],old='ロザ｜そんなものは100年前に滅びたよ。\nサムライってのがどんなものか今となってはよくわからないけど、剣を握ってりゃそれってわけじゃないだろうさ。\n\nそれより俺はニンジャが好きだな！',at=c.events.indexOf(old);
 if(at<0||c.events.lastIndexOf(old)!==at)throw Error('サムライの会話位置が見つかりません');
 const rows=['ロザ｜そんなものは100年前に滅びたよ。','ロザ｜サムライってのがどんなものか今となってはよくわからないけど、\n剣を握ってりゃそれってわけじゃないだろうさ。','ロザ｜それより俺はニンジャが好きだな！','那由多｜ニンジャ！？イガ、コウガとかいうやつ？','ロザ｜そんなんだったかな？なんか爆裂四散するやつ……','那由多｜それ本当にニンジャなの！？'],remap=i=>i>at?i+5:i;
 const cast=c.timelineCast[at]??['ロザ','那由多'],d=c.directions[at];
 c.rev46Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 c.rev47Index=Object.fromEntries(Array.from({length:c.events.length+3},(_,i)=>[i,i>at+2?i+3:i]));
 for(const key of ['priorIndex',...Array.from({length:45},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,1,...rows);c.origin.splice(at+1,0,...rows.slice(1).map(()=>null));
 c.directions.splice(at+1,0,...rows.slice(1).map((_,i)=>window.GedouDirection.normalize(i===3?{expression:'neutral',facePortrait:'roza-natural-2'}:{expression:i<2?d?.expression??'auto':'auto'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at+1,0,...rows.slice(1).map(()=>null));
 for(const i of rows.slice(1).map((_,i)=>at+i+1)){c.timelineCast[i]=[...cast];if(c.corpusSources)c.corpusSources[i]='author-20261228-samurai';}
}
// Author: reluctant oil purchase, Roza appeals to Mage, Mage looks away.
const oilRozaCall='ロザ｜めっ　メイジ！',oilMageReply='メイジ｜……意志を押し通すには、時には代償が必要だ。';
{
 const c=data[5],anchor=c.events.indexOf('ロザ｜？？？？'),at=anchor+1;
 if(anchor<0||c.events.lastIndexOf('ロザ｜？？？？')!==anchor)throw Error('オイル購入会話の位置が見つかりません');
 const rows=[oilRozaCall,oilMageReply],remap=i=>i>=at?i+rows.length:i;
 c.rev48Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:47},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'roza-comic-1'}),window.GedouDirection.normalize({expression:'neutral',facePortrait:'mage-comic-2'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 jessicaComedyRows.push(...rows);
 for(let i=c.events.indexOf(jessicaWomanLine);i<at+rows.length;i++)c.timelineCast[i]=['ロザ','メイジ','ジェシカ','アンジェ','メイ','コロ'];
 if(c.corpusSources){c.corpusSources[at]='author-20261228-oil';c.corpusSources[at+1]='author-20261228-oil';}
}
// Author: Jessica specifies the extravagant oil before the reluctant purchase.
const jessicaPremiumLines=['ジェシカ｜最高級プレミアムミレニアムナチュラルオイル。\nソレデ　手ヲ打ッテ　ヤル。\n通信販売モ　アルゾ。','ジェシカ｜ビンテージ　モノ　ノナ。\n混ゼ物ハ　スグニ　ワカル　カラナ。'];
{
 const c=data[5],at=c.events.indexOf(jessicaOilNarration);
 if(at<0||c.events.lastIndexOf(jessicaOilNarration)!==at)throw Error('オイル注文の位置が見つかりません');
 const rows=jessicaPremiumLines,remap=i=>i>=at?i+rows.length:i,cast=c.timelineCast[at];
 c.rev49Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:48},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 jessicaComedyRows.push(...rows);
 for(let i=at;i<at+rows.length;i++){c.timelineCast[i]=[...cast];if(c.corpusSources)c.corpusSources[i]='author-20261228-premium-oil';}
}
// Author: Rain quietly reassures Roza before the iris-out.
const oilRainAside='レイン｜大丈夫、経費で落としてあげるから。';
const oilRozaThanks='ロザ｜姐さん！',oilRainHalf='レイン｜半分はね。';
{
 const c=data[5],anchor=c.events.indexOf(oilMageReply),at=anchor+1;
 if(anchor<0||c.events.lastIndexOf(oilMageReply)!==anchor)throw Error('レインの小声の位置が見つかりません');
 const remap=i=>i>=at?i+1:i,cast=c.timelineCast[anchor];
 c.rev50Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:49},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,oilRainAside);c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-neutral'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 jessicaComedyRows.push(oilRainAside);
 c.timelineCast[at]=['レイン',...cast.filter(n=>n!=='レイン')];
 if(c.corpusSources)c.corpusSources[at]='author-20261228-expenses';
}
// Author: Jessica's three indignant lines are paced as three separate dialogue windows.
{
 const c=data[5],anchor=c.events.indexOf(jessicaWomanLine),at=anchor+1;
 if(anchor<0||c.events.lastIndexOf(jessicaWomanLine)!==anchor)throw Error('ジェシカの台詞分割位置が見つかりません');
 const rows=['ジェシカ｜モノアイモ　ユメイロ　ナノニ。','ジェシカ｜ヤッパ　オマエ　キライ。'],remap=i=>i>=at?i+rows.length:i,cast=c.timelineCast[anchor];
 c.rev51Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:50},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 jessicaComedyRows.push(...rows);
 for(let i=at;i<at+rows.length;i++){c.timelineCast[i]=[...cast];if(c.corpusSources)c.corpusSources[i]='author-20261228-dream-color';}
}
// Author: Let Roza rejoice before Rain delivers the punchline.
{
 const c=data[5],anchor=c.events.indexOf(oilRainAside),at=anchor+1;
 if(anchor<0||c.events.lastIndexOf(oilRainAside)!==anchor)throw Error('経費の台詞位置が見つかりません');
 const rows=[oilRozaThanks,oilRainHalf],remap=i=>i>=at?i+rows.length:i,cast=c.timelineCast[anchor];
 c.rev52Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:51},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'smile',facePortrait:'roza-natural-3'}),window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-neutral'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 jessicaComedyRows.push(...rows);
 for(let i=at;i<at+rows.length;i++){c.timelineCast[i]=[...cast];if(c.corpusSources)c.corpusSources[i]='author-20261228-oil-half';}
}
// Author: Roza's bewilderment interrupts Jessica's first line.
{
 const c=data[5],anchor=c.events.indexOf(jessicaWomanLine),at=anchor+1;
 if(anchor<0||c.events.lastIndexOf(jessicaWomanLine)!==anchor||c.events[at]!=='ジェシカ｜モノアイモ　ユメイロ　ナノニ。')throw Error('ジェシカの台詞位置が見つかりません');
 const remap=i=>i>=at?i+1:i,cast=c.timelineCast[anchor];
 c.rev53Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:52},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,jessicaRozaSurprise);c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'surprise',facePortrait:'roza-comic-1'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 jessicaComedyRows.push(jessicaRozaSurprise);
 c.timelineCast[at]=[...cast];if(c.corpusSources)c.corpusSources[at]='author-20261228-jessica-reaction';
}
// Author: First encounter — Nayuta introduces herself on the ground; she rises as Roza starts speaking.
const nayutaIntroName='那由多｜私は因果なき災厄　四天王が一人！\n茜色の　ナユタ！';
const nayutaIntroRoza='ロザ｜すまんが最近のアニメはわからねーんだ。\n遊ぶなら友達と……浮いてる！';
const nayutaIntroDemand='那由多｜レインとメイジ、二人とも動かないで。';
const nayutaIntroSurprise='那由多｜あれ？一人多い。　？？？';
{
 const c=data[5],old='那由多｜二人とも、動かないで。……あれ？　一人多い。',at=c.events.indexOf(old);
 if(at<0||c.events.lastIndexOf(old)!==at)throw Error('那由多の初登場位置が見つかりません');
 const rows=[nayutaIntroName,nayutaIntroDemand,nayutaIntroSurprise],remap=i=>i>at?i+rows.length-1:i,cast=['メイジ','ロザ','レイン','那由多'];
 c.rev54Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:53},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,1,...rows);c.origin.splice(at+1,0,null,null);
 c.directions.splice(at,1,...['neutral','neutral','surprise'].map(expression=>window.GedouDirection.normalize({expression})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at+1,0,null,null);
 for(let i=at;i<at+rows.length;i++){c.timelineCast[i]=[...cast];if(c.corpusSources)c.corpusSources[i]='author-20261228-nayuta-intro';}
 const later=c.events.indexOf('那由多｜実は私、その 因果なき災厄 の四天王なの');
 if(later>=0)c.events[later]='那由多｜私を四天王の一人にしてくれたのも、この人なの。';
}
let nayutaRozaBeat=null;
function activeNayutaRozaBeat(){return nayutaRozaBeat?.epoch===directionEpoch?nayutaRozaBeat:null;}
function nayutaEntranceLift(row,age,reduced){
 const p=Math.max(0,Math.min(1,age/650));
 if(row===nayutaIntroName)return 0;
 if(row===nayutaIntroRoza)return reduced?22:22*p*p*(3-2*p);
 if(row===nayutaIntroDemand||row===nayutaIntroSurprise||row===nayutaIntroExtra)return reduced?22:22+1.5*Math.sin(age/180);
 if(row.startsWith('荒野｜那由多が炎を放とうとした瞬間'))return reduced?0:22*Math.max(0,1-age/380);
 return 0;
}
// Author: Jessica explicitly catches Roza's remark before her rebuttal.
{
 const c=data[5],at=c.events.indexOf(jessicaWomanLine);
 if(at<0||c.events.lastIndexOf(jessicaWomanLine)!==at)throw Error('ジェシカの聞き返し位置が見つかりません');
 const remap=i=>i>=at?i+1:i,cast=c.timelineCast[at];
 c.rev55Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:54},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,jessicaHeard);c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 jessicaComedyRows.push(jessicaHeard);
 c.timelineCast[at]=[...cast];if(c.corpusSources)c.corpusSources[at]='author-20261228-jessica-heard';
}
// Author: Roza initially mistakes Nayuta for a child playing, then notices her levitation.
{
 const c=data[5],anchor=c.events.indexOf(nayutaIntroName),at=anchor+1;
 if(anchor<0||c.events[at]!==nayutaIntroDemand)throw Error('那由多の名乗り後の位置が見つかりません');
 const remap=i=>i>=at?i+1:i,cast=c.timelineCast[anchor];
 c.rev56Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:55},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,nayutaIntroRoza);c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'surprise',facePortrait:'roza-comic-1'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=[...cast];if(c.corpusSources)c.corpusSources[at]='author-20261228-nayuta-roza';
}
// Tachibana teaches reversible output distribution, not memory sacrifice.
const mageStanceLesson=Object.freeze({text:'道中｜メイジは「出力配分」を覚えた。',eventId:'mage-output-allocation-learned'});
{
 const c=data[7],anchor='タチバナ｜メイジお前……なんでそんなに弱いんだ？計算が合わないぞ',at=c.events.indexOf(anchor)+1;
 if(at<=0)throw Error('出力配分の習得位置が見つかりません');
 const rows=['タチバナ｜お前なら、攻撃と防御に回す出力を切り替えられるはずだ。','タチバナ｜守りを薄くすれば力が出る。逆も同じだ。元に戻せる範囲でやるんだ。\nそれ以上はダメだ。お前がお前で無くなるからな。',mageStanceLesson.text],remap=i=>i>=at?i+rows.length:i;
 c.rev57Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:56},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null,null);
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null,null);
 for(let i=at;i<at+rows.length;i++){c.timelineCast[i]=['メイジ','タチバナ'];if(c.corpusSources)c.corpusSources[i]='author-20261228-mage-stance';}
 // Remapped with the same *Sources index tables as every later timeline revision.
 (c.milestoneSources??={})[at+rows.length-1]=mageStanceLesson.eventId;
}
// Both milestones are semantic IDs assigned when their rows are generated. The
// current event index travels via the established *Sources remaps, just like
// scene/route metadata. Old saves still migrate their canonical c/i first.
const SKILL_MILESTONE=Object.freeze({stance:'mage-output-allocation-learned',patze:'mage-patze-core-transfer'});
function storyMilestoneIndex(chapters,chapter,id){
 const ch=chapters[chapter],hits=Object.entries(ch?.milestoneSources||{}).filter(([,value])=>value===id).map(([i])=>Number(i));
 return hits.length===1&&Number.isInteger(hits[0])&&hits[0]>=0&&hits[0]<(ch?.events?.length??0)?hits[0]:-1;
}
function storyMilestoneReached(chapters,progress,chapter,id,inclusive=false){
 const i=storyMilestoneIndex(chapters,chapter,id);
 return i>=0&&!!progress&&(progress.c>chapter||progress.c===chapter&&(inclusive?progress.i>=i:progress.i>i));
}
function patzeCoreTransplanted(chapters,progress){
 return storyMilestoneReached(chapters,progress,10,SKILL_MILESTONE.patze);
}
function mageStanceLearned(chapters,progress){
 return storyMilestoneReached(chapters,progress,7,SKILL_MILESTONE.stance);
}
// Author: Rain's small response immediately after the scarf is put on.
{
 const c=data[2],at=c.events.indexOf(scarfPutOn)+1;
 if(at<=0)throw Error('マフラーを巻いた場面が見つかりません');
 const remap=i=>i>=at?i+1:i;
 c.rev58Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:57},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,'レイン｜……うん、似合ってる。');c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'smile'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=['メイジ','レイン'];if(c.corpusSources)c.corpusSources[at]='author-20261229-scarf';
 blueQuestionIndex=c.events.findIndex(e=>e.startsWith('?'+azureQuestions+'｜'));
}
// The early cliff is a mystery, not a premature launch tutorial.
const azureRoadView="レイン｜向こう側にも何かあるのだけど……\nわからないの。";
{
 const c=data[2],at=c.events.indexOf('メイジ｜道が途切れている。')+1;
 if(at<=0)throw Error('切れた道の会話位置がありません');
 const rows=[
  'レイン｜底が見えないくらいに深いから、絶対に落ちないで。',
  'メイジ｜この先には何があるんだ？',
  azureRoadView,
  'レイン｜子どもの頃、父からここには近づいてはならないと聞かされていたわ。',
  'メイジ｜……いずれ、渡れるようになるかもしれないな。'
 ],remap=i=>i>=at?i+rows.length:i;
 c.rev59Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:58},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 for(let i=at;i<at+rows.length;i++){c.timelineCast[i]=['メイジ','レイン'];if(c.corpusSources)c.corpusSources[i]='author-20261229-road';}
 blueQuestionIndex=c.events.findIndex(e=>e.startsWith('?'+azureQuestions+'｜'));
}
// Author 12/29: Rain accepts Riri and Mage as separate people.
{
 const c=data[8],anchor='レイン｜……メイジ。あなたはあなたのままでいいのよ。',at=c.events.indexOf(anchor);
 if(at<0||c.events.lastIndexOf(anchor)!==at||c.events[at-1]!=='メイジ｜(私はレインから彼を奪ったのだな……)')throw Error('吏理の食卓会話位置が見つかりません');
 const rows=['レイン｜……吏理は吏理。メイジはメイジ。\n今なら、素直にそう思える……。\nあなたはあなたのままでいい。','レイン｜飲みすぎたわ……私、寝るわね……'];
 const remap=i=>i>at?i+1:i;
 c.rev60Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:59},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 const cast=c.timelineCast[at]||['メイジ','レイン','ロザ','那由多'];
 c.events.splice(at,1,...rows);c.origin.splice(at,1,c.origin[at],null);
 c.directions.splice(at,1,window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-closed-1229'}),window.GedouDirection.normalize({expression:'smile',facePortrait:'rain-bun-smile'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,1,null,null);
 rows.forEach((_,j)=>{c.timelineCast[at+j]=cast.slice();if(c.lateSources)c.lateSources[at+j]='author-20261229-riri-ale';});
}
// Author 12/29: the day after the ground battle. Only the Rain route sees these rows.
const groundAfterRozaRows=[
 '時系列｜翌日　／　地上',
 'ロザ｜レイ……姐さん。',
 'レイン｜レインでいいわよ。昨日もそう呼んでいたでしょう。',
 'ロザ｜あれはとっさに……いや、レイン。\n目は、大丈夫なのか？',
 'ロザ｜レインの背中、こんなに小さかったっけ。',
 'ロザ｜メイジ……早く帰って来いよ……',
 '那由多｜ロザ、レインの具合はどうなの。',
 'ロザ｜だいぶ視力が落ちているけど、失明は免れたんだ。',
 '那由多｜ロザ……ロザは大丈夫だよね？',
 'ロザ｜この通り元気いっぱいだぜ！',
 '那由多｜ちょっと！傷口が開くわよ！',
 '那由多｜……ほんとバカなんだから……\nでも安心した。'
];
{
 const c=data[11],at=c.events.length;
 if(c.events.at(-1)!=='敵｜死神を欺きやがった！')throw Error('地上決戦の終端が見つかりません');
 c.events.push(...groundAfterRozaRows);c.origin.push(...groundAfterRozaRows.map(()=>null));
 c.directions.push(...groundAfterRozaRows.map((row,j)=>window.GedouDirection.normalize(({2:{expression:'smile',facePortrait:'rain-bun-smile'},6:{expression:'sad',facePortrait:'nayuta-more-3'},8:{expression:'sad',facePortrait:'nayuta-more-3'},9:{expression:'smile',facePortrait:'roza-natural-3'},10:{expression:'surprise',facePortrait:'nayuta-early-1'},11:{expression:'smile',facePortrait:'nayuta-early-3'}}[j])||(row.startsWith('ロザ｜')?{expression:'neutral',facePortrait:'roza-base-1'}:{expression:'neutral'}))));
 if(Array.isArray(c.battleRules))c.battleRules.push(...groundAfterRozaRows.map(()=>null));
 groundAfterRozaRows.forEach((_,j)=>{c.timelineCast[at+j]=j>=6?['ロザ','那由多']:j?['ロザ','レイン']:[];if(c.corpusSources)c.corpusSources[at+j]='author-20261229-ground-aftermath';});
 routeRanges.rain[11].at(-1)[1]=c.events.length-1;
}
// Author 12/29: one year later, Nayuta leaves for Kunlun Mountain, without saying the words in her heart.
const nayutaFarewellFire='那由多｜ほら。前より強くなってるでしょ。心配ないよ！';
const nayutaFarewellExit='地上｜那由多は去っていった。';
const nayutaFarewellRows=[
 '時系列｜メイジが帰らないまま、一年が過ぎた',
 '那由多｜ロザ、レイン',
 '那由多｜前から決めてたんだけど……\n私、崑崙山に住むわ。',
 'ロザ｜崑崙山って、あの……雪山か。',
 'レイン｜パッツェ……',
 '那由多｜あそこなら人も来ないし……私みたいな獣人が安心して暮らせるコミュニティを作りたいの。',
 'レイン｜でも、よりによってあんな過酷な場所……',
 nayutaFarewellFire,
 '那由多｜レイン、たまに遊びに来るね！',
 '那由多｜ロザ……',
 '那由多｜…………',
 '那由多｜レインを困らせるんじゃないわよ！',
 'ロザ｜余計なお世話だ！たまには連絡しろよ！',
 '那由多｜ええ！',
 'レイン｜……那由多。元気でね。\nパッツェのこと、ありがとう。',
 nayutaFarewellExit
];
{
 const c=data[14],anchor='時系列｜メイジが帰らないまま、数年が過ぎた',at=c.events.indexOf(anchor);
 if(at<0||c.events.lastIndexOf(anchor)!==at)throw Error('那由多の旅立ち位置が見つかりません');
 const remap=i=>i>=at?i+nayutaFarewellRows.length:i;
 c.rev61Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 const priorDeparture=at+nayutaFarewellRows.length-2;
 c.rev62Index=Object.fromEntries(Array.from({length:c.events.length+nayutaFarewellRows.length},(_,i)=>[i,i>=priorDeparture?i+1:i]));
 for(const key of ['priorIndex',...Array.from({length:60},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events[at]='時系列｜それから、何年もメイジを待ち続けた';
 c.events.splice(at,0,...nayutaFarewellRows);c.origin.splice(at,0,...nayutaFarewellRows.map(()=>null));
 const expressions={3:{expression:'neutral',facePortrait:'roza-base-1'},4:{expression:'sad',facePortrait:'rain-bun-sad'},6:{expression:'neutral',facePortrait:'rain-bun-neutral'},7:{expression:'smile',facePortrait:'nayuta-early-3'},8:{expression:'smile',facePortrait:'nayuta-early-3'},9:{expression:'smile',facePortrait:'nayuta-early-3'},10:{expression:'sad',facePortrait:'nayuta-more-3'},11:{expression:'smile',facePortrait:'nayuta-early-3'},12:{expression:'neutral',facePortrait:'roza-natural-3'},13:{expression:'smile',facePortrait:'nayuta-early-3'},14:{expression:'smile',facePortrait:'rain-bun-smile'}};
 c.directions.splice(at,0,...nayutaFarewellRows.map((_,j)=>window.GedouDirection.normalize(expressions[j]||{expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...nayutaFarewellRows.map(()=>null));
 nayutaFarewellRows.forEach((_,j)=>{c.timelineCast[at+j]=j?['ロザ','レイン','那由多']:[];if(c.corpusSources)c.corpusSources[at+j]='author-20261229-nayuta-kunlun';});
 for(const part of ['mage','rain'])routeRanges[part][14]=routeRanges[part][14].map(([a,b])=>[remap(a),remap(b)]);
 // Roza has already begun calling her Rain immediately after the ground battle.
 const oldAddress=c.events.indexOf('ロザ｜姐さん……いや、レイン。');
 if(oldAddress>at)c.events[oldAddress]='ロザ｜……レイン。';
}
// Author 12/29: Helor alone, after Nayuta's departure and before the years of waiting.
{
 const c=data[14],at=c.events.indexOf(nayutaFarewellExit)+1;
 if(at<=0||c.events[at]!=='時系列｜それから、何年もメイジを待ち続けた')throw Error('ヘルオルの独白位置が見つかりません');
 const rows=['時系列｜その頃　／　ヘルオル','ヘルオル｜生き残ったのは俺だけか。','ヘルオル｜アルゲノンが戻ってこないのはそういうことか……。','ヘルオル｜ロザもレインも、もうおもちゃにもならねえな。\n別のおもちゃを探すかねェ。'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev63Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:62},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,j)=>{c.timelineCast[at+j]=j?['ヘルオル']:[];if(c.corpusSources)c.corpusSources[at+j]='author-20261229-helor-epilogue';});
 for(const part of ['mage','rain'])routeRanges[part][14]=routeRanges[part][14].map(([a,b])=>[remap(a),remap(b)]);
}
// Author: Rain responds to the child's call before Nayuta introduces herself.
const nayutaIntroIdentify='那由多｜メイジとレインだよね！',nayutaIntroRainReply='レイン｜レインは私よ。あなたは？\nこの辺り一人じゃ危ないわよ。',nayutaIntroExtra='那由多｜おまけの人も、動かないでね。\n命までは取らないから。';
{
 const c=data[5],at=c.events.indexOf(nayutaIntroName),cast=['メイジ','ロザ','レイン','那由多'];
 if(at<0||c.events[at+1]!==nayutaIntroRoza||c.events[at+2]!==nayutaIntroDemand||c.events[at+3]!==nayutaIntroSurprise)throw Error('那由多の冒頭会話位置が見つかりません');
 const remap=i=>i<at?i:i===at+2?at+5:i===at+3?at+4:i<at+4?i+2:i+3;
 c.rev64Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 const from65=i=>i===at+2?at+4:i===at+3||i===at+4?i-1:i>=at+6?i+1:i;
 c.rev65Index=Object.fromEntries(Array.from({length:c.events.length+3},(_,i)=>[i,from65(i)]));
 for(const key of ['priorIndex',...Array.from({length:63},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 const reorder=array=>{const v=array.slice(at,at+4);array.splice(at,4,null,null,v[0],v[1],v[3],v[2],null);};
 c.events.splice(at,4,nayutaIntroIdentify,nayutaIntroRainReply,nayutaIntroName,nayutaIntroRoza,nayutaIntroSurprise,nayutaIntroDemand,nayutaIntroExtra);
 reorder(c.origin);reorder(c.directions);if(Array.isArray(c.battleRules))reorder(c.battleRules);
 c.directions[at]=window.GedouDirection.normalize({expression:'smile',facePortrait:'nayuta-early-3'});
 c.directions[at+1]=window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-neutral'});
 c.directions[at+6]=window.GedouDirection.normalize({expression:'neutral',facePortrait:'nayuta-base-1'});
 for(const i of [at,at+1,at+6]){c.timelineCast[i]=[...cast];if(c.corpusSources)c.corpusSources[i]='author-20261229-nayuta-identifies';}
}
// Author: answer Rain's question directly before the subsequent conversation about Nayuta's past.
{
 const c=data[5],question='レイン｜那由多。あなたなんで私たちを襲ってきたの？',at=c.events.indexOf(question)+1;
 if(at<=0||c.events[at-1]!==question||!c.events[at]?.startsWith('時系列｜その日のうちに'))throw Error('那由多の返答位置が見つかりません');
 const row='那由多｜レインとメイジを捕まえてこいって言われたの。\n私を拾ってくれた人たちの役に立ちたかったから……。',remap=i=>i>=at?i+1:i;
 c.rev66Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:65},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,row);c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'nayuta-base-1'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=['レイン','那由多','ロザ'];if(c.corpusSources)c.corpusSources[at]='author-20261229-nayuta-answer';
}
// Author 12/29: Roza cautiously checks the fallen Nanashi with a pebble.
const nanashiCheckStart='ロザ｜やったか……！？',nanashiCheckSneak='ロザ｜そろーり',nanashiCheckThrow='通路｜ロザは小石を投げた。',nanashiCheckLast='ロザ｜……お前が敵でなくてよかったよ。';
{
 const c=data[6],start=c.events.indexOf('ロザ｜やったか！？……'),at=start+1;
 if(start<0||c.events[at]!=='通路｜ロザはそっと近づき、石を投げた。')throw Error('ナナシ戦後の小石投げの位置が見つかりません');
 const remap=i=>i>=at?i+1:i;
 c.rev67Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:66},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events[start]=nanashiCheckStart;c.events[at]=nanashiCheckThrow;
 c.events.splice(at,0,nanashiCheckSneak);c.origin.splice(at,0,null);
 const neutral=window.GedouDirection.normalize({expression:'neutral',facePortrait:'roza-base-1'});
 c.directions[start]=neutral;c.directions.splice(at,0,neutral);
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 const last=c.events.indexOf(nanashiCheckLast);
 for(let j=start;j<=last;j++){c.timelineCast[j]=['メイジ','ロザ','ナナシ'];if(c.corpusSources)c.corpusSources[j]='author-20261229-nanashi-pebble';}
}
// Roza is still held in the inner room; only the rescuers approach it.
{
 const c=data[8],at=c.events.indexOf('収容区｜監視兵を退けた一行は奥の部屋へ向かった。');
 if(at<0||c.events[at+1]!=='収容区｜扉の向こうに、傷ついたロザの姿があった。')throw Error('収容区のロザ発見場面が見つかりません');
 c.timelineCast[at]=['メイジ','レイン','那由多'];
}
// Author 12/29: the rescued prisoner remains restrained until he is lifted up.
{
 const c=data[8],find=e=>{const at=c.events.indexOf(e);if(at<0)throw Error('収容区の台詞が見つかりません: '+e);return at;};
 const arrival=find('収容区｜扉の向こうに、傷ついたロザの姿があった。');
 const beforeRelease=find('収容区｜どれだけ問い詰められても、居場所を明かさなかった。メイジは床に膝をつき、ロザを抱き起こした。');
 for(let i=arrival;i<beforeRelease;i++)c.timelineCast[i]=['メイジ','レイン','那由多','ロザ'];
 const protest=find('那由多｜下がれるわけないでしょ！ぶん殴ってやるんだから！');
 const discovery=find('那由多｜ロザ……？');
 const hears=find('ロザ｜ん？なんか言った？');
 c.directions[hears]=window.GedouDirection.normalize({...c.directions[hears],expression:'neutral',facePortrait:'roza-base-1'});
 c.directions[discovery]=window.GedouDirection.normalize({...c.directions[discovery],facePortrait:'nayuta-more-3'});
 c.directions[protest]=window.GedouDirection.normalize({...c.directions[protest],facePortrait:'nayuta-scene-6'});
 c.events[find('収容区｜那由多は黙り込んだ。メイジもまた、静かに怒っていた。')]='収容区｜那由多は黙り込んだ。';
 const emotion=find('メイジ｜……感情の昂りを覚えた。');
 c.events[emotion]='収容区｜メイジはこれまでにない感情の昂りを覚えた。';
 c.timelineCast[emotion]=['メイジ','レイン','那由多','ロザ'];
}
const rozaCaptiveFace={src:new URL('./story-assets/roza-captive-chair-1229.webp',location.href).href,width:280,height:499,x:15,y:4,w:230,h:230,transparent:true};
function rozaCaptivityScene(ch,i){
 if(ch!==8)return '';
 const e=data[8].events,interrogation=e.indexOf('収容区｜別の場所。閉ざされた部屋で、問い詰める声が響いた。'),search=e.indexOf('時系列｜捜索の末　／　収容区への到着'),rescue=e.indexOf('収容区｜扉の向こうに、傷ついたロザの姿があった。'),release=e.indexOf('収容区｜どれだけ問い詰められても、居場所を明かさなかった。メイジは床に膝をつき、ロザを抱き起こした。');
 return interrogation>=0&&i>=interrogation&&i<search?'interrogation':rescue>=0&&i>=rescue&&i<release?'rescue':'';
}
// Childhood memory: use the original prologue child and younger Geo, not the adult dialogue cast.
function childhoodPlantRecall(ch,i){
 if(ch!==8)return false;
 const rows=data[8].events,start=rows.indexOf('回想｜幼いレインとジオ。父は、足もとの植物を一緒に見に行った。'),end=rows.indexOf('時系列｜中庭　／　現在');
 return start>=0&&end>start&&i>=start&&i<end;
}
const childhoodRainFace={src:new URL('./opening-assets/12a.webp',document.baseURI).href,width:1440,height:720,x:895,y:80,w:300,h:300,transparent:false};
const childhoodGeoFace={src:new URL('./opening-assets/12.webp',document.baseURI).href,width:1600,height:800,x:1018,y:0,w:295,h:295,transparent:false};
// Author: Helor presents the interference, Rain recognizes it, and Jessica's existing warning follows.
{
 const c=data[9],at=c.events.findIndex(e=>e.startsWith('ジェシカ｜電磁波カ……スマン')),last=c.events.indexOf('ヘルオル｜さあ、どうする？');
 if(at<0||last<=at||!c.events[last+1]?.startsWith('!ヘルオル｜'))throw Error('シントーシュラインの妨害会話が見つかりません');
 const rows=['ヘルオル｜そぉら、プレゼントだ！','レイン｜金属片、電波妨害材……まずいわ！'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev68Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:67},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events[last]='ヘルオル｜特別に見せてやるよ。力の使い方ってやつをなァ！';
 c.events.splice(at,0,...rows);c.origin.splice(at,0,...rows.map(()=>null));
 c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rows.map(()=>null));
 rows.forEach((_,j)=>{c.timelineCast[at+j]=['メイジ','レイン','ロザ','那由多','ジェシカ','パッツェ','ヘルオル'];if(c.corpusSources)c.corpusSources[at+j]='author-20261229-helor-present';});
}
// Roza is exasperated here, not blushing.
{
 const c=data[10],at=c.events.indexOf('ロザ｜メイジお前やり過ぎだろ……辺り一面火の海じゃねーか！');
 if(at<0)throw Error('ロザの火の海発言位置が見つかりません');
 c.directions[at]=window.GedouDirection.normalize({...c.directions[at],expression:'neutral',facePortrait:'roza-anger-1'});
}
// Patze's last stand is a continuous sprite scene. The original illustrations stay in the gallery.
const patzeRainFace={src:new URL('./story-assets/rain-patze-battleworn-1229.webp',location.href).href,width:352,height:352,x:0,y:0,w:352,h:352,transparent:false};
const patzeEndRows=Object.freeze({
 '戦場｜生産済みの機体も残っていた。倒しても倒しても、仲間の消耗が先に進んでいく。':'exhausted',
 '戦場｜パッツェが振り向いた。下から見上げているみんなに、にっこり笑いかけた。':'smile',
 '戦場｜もう一度、敵の方を向く。光が白く広がった。……今度は、増援の警報が鳴らなかった。':'light',
 'レイン｜……パッツェ？':'after',
 '戦場｜巨体も、残っていたネームレスの群れも、もう動かなかった。':'still',
 '戦場｜メイジの手に、小さなコアが残った。':'core',
 '戦場｜パッツェが残したコアを、メイジは手放さなかった。':'core',
 '戦場｜誰もすぐには言葉を発さなかった。メイジは小さなコアを掌に収めた。':'core'
});
function patzeEndBeat(ch,i){return ch===10?(patzeEndRows[data[ch]?.events[i]]||''):'';}
const PATZE_SMILE_MS=1500,PATZE_LIGHT_MS=2700,PATZE_OUTRAGE_MS=18700;
const PATZE_ANIM_MS=Object.freeze({smile:PATZE_SMILE_MS,light:PATZE_LIGHT_MS,exhausted:PATZE_OUTRAGE_MS});
const patzeImpactTimes=[920,1400,1820,2400,2890,3380,3770,4210,4670,6800,7700,8400,9260];
const patzeCreakTimes=[7770,8360];
function patzeCreak(index){
 if(!audible||ac?.state!=='running'||document.hidden)return;
 try{
  const t=ac.currentTime,d=.62,rate=ac.sampleRate,b=ac.createBuffer(1,Math.floor(rate*d),rate),s=b.getChannelData(0);
  let seed=38011+index*521,phase=0;
  for(let j=0;j<s.length;j++){
   const x=j/rate;seed=Math.imul(seed,1664525)+1013904223>>>0;
   const f=71+index*17+38*Math.sin(x*23)+26*x/d;phase+=2*Math.PI*f/rate;
   const gate=.45+.55*Math.pow(Math.abs(Math.sin(x*(41+index*12))),2);
   const env=Math.min(1,x/.045)*Math.exp(-x*2.6)*Math.min(1,(d-x)/.09);
   s[j]=(.38*Math.sin(phase)+.18*Math.sin(phase*2.09)+.14*Math.sin(phase*4.1)+.3*(seed/2147483648-1))*gate*env;
  }
  const src=ac.createBufferSource(),band=ac.createBiquadFilter(),gain=ac.createGain();src.buffer=b;band.type='lowpass';band.frequency.value=890+index*140;gain.gain.value=.28;src.connect(band).connect(gain).connect(ac.destination);src.start(t);
 }catch{}
}
let patzeImpactVisit=null,patzeHummingStarted=false,patzeHummingCut=false;
function patzeOutrageCue(age){
 if(!patzeImpactVisit||patzeImpactVisit.start!==puppetStart)patzeImpactVisit={start:puppetStart,played:new Set()};
 if(!audible||document.hidden||ac?.state!=='running')return;
 patzeImpactTimes.forEach((at,i)=>{
  if(age>=at&&!patzeImpactVisit.played.has(i)){patzeImpactVisit.played.add(i);if(age-at<160)window.GedouStoryEffects.stomp(ac,ac.destination,i>=6,i%4);}
 });
 patzeCreakTimes.forEach((at,i)=>{const k='creak'+i;if(age>=at&&!patzeImpactVisit.played.has(k)){patzeImpactVisit.played.add(k);if(age-at<180)patzeCreak(i);}});
}
// Four artist/teacher encounters in the liberal-arts recollection use distinct authored characters.
const lecturerSlots=Object.freeze({'音楽講師':0,'俳諧講師':1,'身体表現の講師':2,'画家':3});
{
 const c=data[11];
 c.events.forEach((e,i)=>{const who=e.split('｜',1)[0];if(Object.hasOwn(lecturerSlots,who))c.timelineCast[i]=['ロザ','メイジ',who];});
 const painter=c.events.findIndex(e=>e.startsWith('画家｜偉そうな事は言えないが'));
 if(painter>=2&&c.events[painter-2].startsWith('回想｜帰り路で売れない画家の絵を見て'))for(let i=painter-2;i<=painter+2;i++)c.timelineCast[i]=['ロザ','メイジ','画家'];
}
const lecturerFaceURL=new URL('./story-assets/art-lecturers-1229b.webp',location.href).href;
function lecturePortrait(name){return Object.hasOwn(lecturerSlots,name)?{src:lecturerFaceURL,width:1408,height:704,x:lecturerSlots[name]*352,y:352,w:352,h:352,transparent:true}:null;}
// Author: preserve the original food remark and its sequel as three distinct dialogue beats.
{
 const c=data[8],at=c.events.indexOf('ロザ｜…………飯がうまいんだよ。')+1;
 if(at<=0)throw Error('ロザの拷問場面が見つかりません');
 const rows=['拷問者｜あぁん！！？','ロザ｜姐さんの飯がうめえんだ。'];
 const remap=i=>i>=at?i+rows.length:i;
 c.rev69Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:68},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 rows.forEach((_,j)=>{c.timelineCast[at+j]=['ロザ','拷問者'];if(c.corpusSources)c.corpusSources[at+j]='author-20261229-roza-food';});
}
// Author: Rain notices the thought before her unchanged words of reassurance.
{
 const c=data[8],at=c.events.indexOf('メイジ｜(私はレインから彼を奪ったのだな……)')+1;
 if(at<=0||!c.events[at].startsWith('レイン｜……吏理は吏理。'))throw Error('吏理の会食挿入位置が見つかりません');
 const cast=(c.timelineCast[at]||['メイジ','レイン','ロザ','那由多']).slice();
 const remap=i=>i>=at?i+1:i;
 c.rev70Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:69},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,'レイン｜メイジその顔……大体何考えてるかわかるわよ。');c.origin.splice(at,0,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'rain-bun-neutral'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=cast;if(c.corpusSources)c.corpusSources[at]='author-20261229-rain-reads-mage';
}
// Author: the two quiet Roza observations belong to the ground epilogue,
// just after "戦いの後／ロザとレイン", before Nayuta's one-year farewell.
{
 const from=data[11],to=data[14],first=from.events.indexOf('ロザ｜レインの背中、こんなに小さかったっけ。');
 const at=to.events.indexOf('時系列｜戦いの後　／　ロザとレイン')+1;
 if(first<0||at<=0||from.events[first+1]!=='ロザ｜メイジ……早く帰って来いよ……'||!to.events[at].startsWith('時系列｜メイジが帰らないまま、一年'))throw Error('ロザの地上後日談移動位置が見つかりません');
 const count=2,deleted=i=>i<first?i:i<first+count?first:i-count,inserted=i=>i>=at?i+count:i;
 const rows=from.events.slice(first,first+count),origins=from.origin.slice(first,first+count),directions=from.directions.slice(first,first+count),rules=from.battleRules?.slice(first,first+count);
 const casts=rows.map((_,j)=>(from.timelineCast[first+j]||['ロザ','レイン']).slice());
 for(const [c,remap,remove] of [[from,deleted,true],[to,inserted,false]]){
  c.rev71Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
  for(const key of ['priorIndex',...Array.from({length:70},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key]){
   c[key]=Object.fromEntries(Object.entries(c[key]).filter(([i])=>!remove||+i<first||+i>=first+count).map(([i,v])=>[remap(+i),v]));
  }
 }
 from.events.splice(first,count);from.origin.splice(first,count);from.directions.splice(first,count);if(Array.isArray(from.battleRules))from.battleRules.splice(first,count);
 to.events.splice(at,0,...rows);to.origin.splice(at,0,...origins);to.directions.splice(at,0,...directions);if(Array.isArray(to.battleRules))to.battleRules.splice(at,0,...(rules||[null,null]));
 rows.forEach((_,j)=>{to.timelineCast[at+j]=casts[j];if(to.corpusSources)to.corpusSources[at+j]='author-20261229-ground-aftermath';});
 for(const part of ['mage','rain']){
  routeRanges[part][11]=routeRanges[part][11].map(([a,b])=>[deleted(a),deleted(b)]);
  routeRanges[part][14]=routeRanges[part][14].map(([a,b])=>[inserted(a),inserted(b)]);
 }
}
// Author: split Rain's account of her missing father and sister into consecutive dialogue messages.
{
 const c=data[2],anchor='レイン｜父よ。ジオ・バラード。遺跡を一つずつ当たってるの。帰ってこない理由くらい、自分で確かめたいのよ。\nニナ……妹も、行方がわからないの。',at=c.events.indexOf(anchor);
 if(at<0||c.events.lastIndexOf(anchor)!==at)throw Error('レインの父と妹の会話位置が見つかりません');
 const next=at+1,remap=i=>i>=next?i+1:i,cast=(c.timelineCast[at]||['メイジ','レイン']).slice();
 c.rev72Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:71},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,1,'レイン｜父よ。ジオ・バラード。\n遺跡を一つずつ当たってるの。\n帰って来ない理由くらい、自分で確かめたいのよ。','レイン｜ニナ……妹も、行方がわからないの。');
 c.origin.splice(next,0,null);c.directions.splice(next,0,window.GedouDirection.normalize({...c.directions[at]}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(next,0,null);
 c.timelineCast[next]=cast;if(c.corpusSources)c.corpusSources[next]='author-20261230-rain-missing-sister';
 blueQuestionIndex=c.events.findIndex(e=>e.startsWith('?'+azureQuestions+'｜'));
}
// Author: let Roza answer Rain before the journey to the lab begins.
{
 const c=data[4],greeting='レイン｜ごめんなさい……私たちのせいね。\nラボに居住区があるから、\nしばらくそこで暮らしてください',at=c.events.indexOf(greeting);
 const travel='街路｜レインの案内で、一行はラボへ向かった。',returnCue='時系列｜その日のうちに　／　ラボへ帰還',answer='ロザ｜ああ、すみません……';
 if(at<0||c.events[at+1]!==travel||c.events[at+2]!==returnCue||c.events[at+3]!==answer||c.events[at+4]!=='ロザ｜なんだこの豪邸は！？')throw Error('ロザの居住区への案内と返答の位置が見つかりません');
 const order=Array.from({length:c.events.length},(_,i)=>i);
 order.splice(at+1,0,...order.splice(at+3,1));
 const remap=old=>!Number.isInteger(old)||old<0||old>=order.length?old:order.indexOf(old);
 c.rev73Index=Object.fromEntries(Array.from({length:order.length+1},(_,i)=>[i,remap(i)]));
 // Carry the previous revisions and per-scene metadata with each moved event.
 for(const key of ['priorIndex',...Array.from({length:72},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>c[key][i]);
 // Roza's answer remains in the rescue scene; only after it do they leave for the lab.
 c.timelineCast[at+1]=(c.timelineCast[at]||['メイジ','レイン','ロザ','コロ']).slice();
 c.rozaAcceptanceStart=at+1;c.rozaReturnEnd=at+3;
}
// Author: move Roza's advice to Rain from the early move-in to the summer festival aftermath.
// This is before Roza's capture. Preserve the four original lines and all existing save positions.
{
 const from=data[4],to=data[7];
 const lines=['時系列｜居住区で暮らし始めた頃','ロザ｜難しいことはわからねえけどさ……','ロザ｜先を見過ぎて今が楽しめないのはもったいなくねえか？','ロザ｜…………いやすまん、雇用主に対して失礼だったな……すみません','レイン｜いいえ、ありがとうロザ'];
 const first=from.events.indexOf(lines[0]),after=to.events.indexOf('レイン｜…………あの二人、かんざしをもらう意味、知ってるのかしら。'),at=after+1,count=lines.length;
 if(first<0||lines.some((line,i)=>from.events[first+i]!==line)||after<0||to.events.includes(lines[1]))throw Error('ロザの助言を夏祭り後へ移す位置が見つかりません');
 const rows=from.events.slice(first,first+count),directions=from.directions.slice(first,first+count),rules=from.battleRules?.slice(first,first+count);
 rows[0]='居住区｜那由多が部屋を出たあと、レインは机に広げた遺跡の資料に目を戻した。';
 directions[0]=window.GedouDirection.normalize({expression:'neutral'});
 const sourceKeys=Object.keys(from).filter(k=>k.endsWith('Sources'));
 const sources=Object.fromEntries(sourceKeys.map(k=>[k,lines.map((_,j)=>from[k]?.[first+j])]));
 const deleted=i=>i<first?i:i<first+count?first:i-count,inserted=i=>i>=at?i+count:i;
 for(const [c,remap,remove] of [[from,deleted,true],[to,inserted,false]]){
  c.rev74Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
  for(const key of ['priorIndex',...Array.from({length:73},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).filter(([i])=>!remove||+i<first||+i>=first+count).map(([i,v])=>[remap(+i),v]));
 }
 from.events.splice(first,count);from.origin.splice(first,count);from.directions.splice(first,count);if(Array.isArray(from.battleRules))from.battleRules.splice(first,count);
 to.events.splice(at,0,...rows);to.origin.splice(at,0,...rows.map(()=>null));to.directions.splice(at,0,...directions);
 if(Array.isArray(to.battleRules))to.battleRules.splice(at,0,...(rules||rows.map(()=>null)));
 rows.forEach((_,j)=>{to.timelineCast[at+j]=j===0?['レイン']:['ロザ','レイン'];for(const k of sourceKeys){if(sources[k][j]!==undefined){to[k]??={};to[k][at+j]=sources[k][j];}}});
}
// Author: postpone the oil-purchase narration until after Rain's punchline.
{
 const c=data[5],from=c.events.indexOf(jessicaOilNarration),before=c.events.findIndex(row=>row.startsWith('居住区｜ロザが那由多を連れてきたことに、'));
 if(from<0||before<=from||c.events.lastIndexOf(jessicaOilNarration)!==from)throw Error('オイル購入の移動位置が見つかりません');
 const order=Array.from({length:c.events.length},(_,i)=>i);
 order.splice(before-1,0,...order.splice(from,1));
 const remap=i=>!Number.isInteger(i)||i<0||i>=order.length?i:order.indexOf(i);
 c.rev75Index=Object.fromEntries(Array.from({length:order.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:74},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>c[key][i]);
}
// Rain speaks from serious concern rather than with a smile.
{
 const c=data[5],at=c.events.indexOf('レイン｜そんな危なっかしい子、放っとけないじゃない……');
 if(at<0)throw Error('レインの心配する台詞位置が見つかりません');
 c.directions[at]=window.GedouDirection.normalize({...c.directions[at],expression:'neutral',facePortrait:'rain-bun-resolve'});
}
// Author: Rain immediately asks Nayuta why she attacked, then hears her answer.
{
 const c=data[5],after=c.events.findIndex(row=>row.startsWith('居住区｜ロザが那由多を連れてきたことに、')),from=c.events.indexOf('レイン｜那由多。あなたなんで私たちを襲ってきたの？');
 if(after<0||from<=after+1||!c.events[from+1]?.startsWith('那由多｜レインとメイジを捕まえてこいって言われたの。'))throw Error('那由多への質問の移動位置が見つかりません');
 const order=Array.from({length:c.events.length},(_,i)=>i);
 order.splice(after+1,0,...order.splice(from,2));
 const remap=i=>!Number.isInteger(i)||i<0||i>=order.length?i:order.indexOf(i);
 c.rev76Index=Object.fromEntries(Array.from({length:order.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:75},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>c[key][i]);
}
// Author: on the first day, the still-wary Nayuta is fed by Rain;
// the playful shoulder ride is a later, separate scene.
{
 const c=data[5],head=c.events.indexOf('居住区｜メイジを見た那由多は、ロザの肩に飛び乗った。'),
  day=c.events.indexOf('時系列｜数日が過ぎた　／　ラボの暮らし'),
  meal=c.events.findIndex(row=>row.startsWith('居住区｜メイやアンジェとも顔を合わせるようになった。')),
  past=c.events.indexOf('時系列｜その日のうちに　／　那由多の過去');
 if(head<0||c.events[head+1]!=='ロザ｜那由多お前……首が……'||past<=head+1||day<=past||meal!==day+1||c.events[meal+1]!=='那由多｜え？私のもあるの！？'||c.events[meal+2]!=='レイン｜作りすぎちゃったから……。')throw Error('那由多の夕食と数日後の場面の移動位置が見つかりません');
 const order=Array.from({length:c.events.length},(_,i)=>i).filter(i=>!([head,head+1,meal,meal+1,meal+2].includes(i)));
 // Insert the first dinner before the existing same-day recollection, and the shoulder scene after the later timecard.
 order.splice(order.indexOf(past),0,meal,meal+1,meal+2);
 order.splice(order.indexOf(day)+1,0,-1,head,head+1);
 const oldLen=c.events.length,remap=i=>!Number.isInteger(i)||i<0?i:i===oldLen?order.length:i>oldLen?i+1:order.indexOf(i);
 c.rev77Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:76},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 const newCast=(c.timelineCast[meal]||['那由多','レイン','ロザ','メイジ','アンジェ','メイ']).slice();
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events[meal]='食卓｜その日の夕食。レインは那由多の分も用意した。四人分の皿が並んだ。';
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>i===-1?(key==='events'?'居住区｜メイやアンジェとも顔を合わせるようになった。':key==='directions'?window.GedouDirection.normalize({expression:'neutral'}):null):c[key][i]);
 c.timelineCast[remap(meal)]=['レイン','那由多','ロザ','メイジ'];
 const newAt=order.indexOf(-1);c.timelineCast[newAt]=newCast;if(c.corpusSources)c.corpusSources[newAt]='author-20261231-nayuta-first-dinner';
}
// Author: after Rain's eyesight is discussed, Roza explains why their fighting is over.
{
 const c=data[11],anchor='ロザ｜だいぶ視力が落ちているけど、失明は免れたんだ。',at=c.events.indexOf(anchor)+1;
 if(at<=0||c.events[at]!=='那由多｜ロザ……ロザは大丈夫だよね？')throw Error('決戦後の視力の会話が見つかりません');
 const row='ロザ｜……けど、もう戦うのは無理だな。\nヴィクトールの野郎も因果なき災厄も壊滅したんだ、狙ってくるやつらも、もういないだろうけど。';
 const remap=i=>i>=at?i+1:i,oldLen=c.events.length,cast=(c.timelineCast[at-1]||['ロザ','那由多']).slice();
 c.rev78Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:77},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,row);c.origin.splice(at,0,null);c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',facePortrait:'roza-white-neutral-1231'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=cast;if(c.corpusSources)c.corpusSources[at]='author-20261231-rain-postwar-battle';
 for(const part of ['mage','rain'])routeRanges[part][11]=routeRanges[part][11].map(([a,b])=>[remap(a),remap(b)]);
}
// Author: Roza's two observations occur after the one-year timecard, not immediately after the battle.
{
 const c=data[14],first=c.events.indexOf('ロザ｜レインの背中、こんなに小さかったっけ。'),year=c.events.indexOf('時系列｜メイジが帰らないまま、一年が過ぎた');
 if(first<0||year!==first+2||c.events[first+1]!=='ロザ｜メイジ……早く帰って来いよ……')throw Error('一年後のロザの地上後日談移動位置が見つかりません');
 const order=Array.from({length:c.events.length},(_,i)=>i);
 order.splice(first,3,year,first,first+1);
 const remap=i=>i===first?first+1:i===first+1?first+2:i===year?first:i;
 c.rev79Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:78},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(i=>c[key][i]);
 for(const part of ['mage','rain']){
  const ranges=routeRanges[part][14],visible=new Set(ranges.flatMap(([a,b])=>Array.from({length:b-a+1},(_,j)=>remap(a+j))));
  const sorted=[...visible].sort((a,b)=>a-b),next=[];
  for(const i of sorted){const last=next.at(-1);if(last&&last[1]+1===i)last[1]=i;else next.push([i,i]);}
  routeRanges[part][14]=next;
 }
}

// Author: visualize the same ground history as the Algenon monitor using sprite atlases.
// Add only the epilogue's Rain-route scenes; preserve previous canonical rows and saved event identities.
const epilogueHistoryScenes=new Map([["地上｜窓辺の灯りは、まだ消えなかった。","wait"],["地上｜小さなヒルダは、父のもとへ駆けていった。","play"],["地上｜ロザの足跡をたどり、レインとヒルダは遠い集落に辿り着いた。","shrine"],["住人B｜こちらの剣も、お持ちになりますか。","shrine"],["地上｜レインは、剣をこの地に残すことにした。\nきっと、ロザもその方が喜ぶだろうと思ったからだ。","shrine"],["地上｜ヒルダは、年老いた母の手を握った。","bedside"],["地上｜ヒルダは二人の墓に花を手向けた。","graves"],["地上｜二つの墓。風に揺れる草。……それすらない荒野。","wasteland"],["遠景｜ニナが小さな子の手を引いている。","nina"],["遠景｜別の道で、ヒルダが荒野から街へ歩いていく。","hilda"],["地平線｜日が、昇る。","dawn"],["地上｜戦火のあと。白髪のロザが帰った家に、やがて小さな靴が一足増えた。","birth"],["地上｜結ばれて十年も経たないうちに、ロザは戦争へ向かった。命を燃やす一撃の代償が、身体に残っていた。","depart"],["地上｜送り出すレインには、得体の知れない不安があった。","depart"],["地上｜ロザは帰らなかった。","embrace"],["地上｜二人で笑う日々。作業台の上の、人によく似た輪郭。年老いたレインが、ひとりで椅子に座っている。","work"],["住人A｜かつてこの集落を賊の侵略から守ってくれた人の持ち物だそうです。","shrine"]]);
{
 const c=data[14],old=c.events.slice(),insertions=[["ロザ｜何やってんだよ……早く帰ってこいよ","地上｜窓辺の灯りは、まだ消えなかった。",["レイン"],"wait"],["時系列｜後の戦争","地上｜小さなヒルダは、父のもとへ駆けていった。",["ロザ","レイン","ヒルダ（幼少期）"],"play"],["時系列｜さらに年月が流れて","地上｜ロザの足跡をたどり、レインとヒルダは遠い集落に辿り着いた。",["レイン","ヒルダ（幼少期）","住人A","住人B"],"shrine"],["時系列｜さらに年月が流れて","住人A｜かつてこの集落を賊の侵略から守ってくれた人の持ち物だそうです。",["レイン","ヒルダ（幼少期）","住人A","住人B"],"shrine"],["時系列｜さらに年月が流れて","住人B｜こちらの剣も、お持ちになりますか。",["レイン","ヒルダ（幼少期）","住人A","住人B"],"shrine"],["時系列｜さらに年月が流れて","地上｜レインは、剣をこの地に残すことにした。\nきっと、ロザもその方が喜ぶだろうと思ったからだ。",["レイン","ヒルダ（幼少期）","住人A","住人B"],"shrine"],["時系列｜レインの生涯が終わり、長い時が過ぎた","地上｜ヒルダは、年老いた母の手を握った。",["レイン","ヒルダ","テイマー","那由多"],"bedside"],["地上｜二つの墓。風に揺れる草。……それすらない荒野。","地上｜ヒルダは二人の墓に花を手向けた。",["ヒルダ","テイマー"],"graves"]];
 const byIndex=new Map();
 for(const [anchor,row,cast,scene] of insertions){
  const i=old.indexOf(anchor);
  if(i<0||old.lastIndexOf(anchor)!==i)throw Error('終章の追加場面の位置が見つかりません: '+anchor);
  if(!byIndex.has(i))byIndex.set(i,[]);byIndex.get(i).push({row,cast,scene});
 }
 const order=[],added=[],remap={};
 for(let i=0;i<old.length;i++){
  for(const item of byIndex.get(i)||[]){added.push([order.length,item]);order.push({new:item});}
  remap[i]=order.length;order.push({old:i});
 }
 remap[old.length]=order.length;
 c.rev80Index=remap;
 for(const key of ['priorIndex',...Array.from({length:79},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap[v]??v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap[i],v]));
 for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(c[key]))c[key]=order.map(o=>o.new?(key==='events'?o.new.row:key==='directions'?window.GedouDirection.normalize({expression:'neutral',picture:'hide'}):null):c[key][o.old]);
 for(const [i,item] of added){c.timelineCast[i]=item.cast.slice();if(c.corpusSources)c.corpusSources[i]='author-20261231-epilogue-history-sprites';}
 for(const part of ['mage','rain']){
  const visible=new Set(routeRanges[part][14].flatMap(([a,b])=>Array.from({length:b-a+1},(_,j)=>remap[a+j])));
  if(part==='rain')for(const [i] of added)visible.add(i);
  const ranges=[];for(const i of [...visible].sort((a,b)=>a-b)){const tail=ranges.at(-1);if(tail&&tail[1]+1===i)tail[1]=i;else ranges.push([i,i]);}routeRanges[part][14]=ranges;
 }
}

// Author: keep the narrated embrace as its own row; a silent beetle comedy follows it.
const hildaSilentBuzzRow='地上｜（無言のアニメーション）';
{
 const c=data[14],anchor='地上｜小さなヒルダは、父のもとへ駆けていった。',at=c.events.indexOf(anchor)+1,oldLen=c.events.length;
 if(at<=0||c.events[at]!=='時系列｜後の戦争')throw Error('ヒルダの抱擁と虫のアニメの分割位置が見つかりません');
 const remap=i=>i>=at?i+1:i;
 c.rev81Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:80},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,hildaSilentBuzzRow);c.origin.splice(at,0,null);c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral',picture:'hide',visualOnly:true}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=['ロザ','レイン','ヒルダ（幼少期）'];if(c.corpusSources)c.corpusSources[at]='author-20270101-hilda-silent-buzz';
 epilogueHistoryScenes.set(hildaSilentBuzzRow,'hildaBuzz');
 for(const part of ['mage','rain']){
  const visible=new Set(routeRanges[part][14].flatMap(([a,b])=>Array.from({length:b-a+1},(_,j)=>remap(a+j))));
  if(part==='rain')visible.add(at);
  const ranges=[];for(const i of [...visible].sort((a,b)=>a-b)){const tail=ranges.at(-1);if(tail&&tail[1]+1===i)tail[1]=i;else ranges.push([i,i]);}routeRanges[part][14]=ranges;
 }
}
// Author: the three passages of Rain's life are separate, player-advanced animated pages.
// A pre-Rev91 checkpoint at the original combined event resumes at the first page.
{
 const c=data[14],combined='地上｜二人で笑う日々。作業台の上の、人によく似た輪郭。年老いたレインが、ひとりで椅子に座っている。',at=c.events.indexOf(combined),oldLen=c.events.length;
 if(at<0||c.events.lastIndexOf(combined)!==at)throw Error('レインの生涯・三場面の分割位置が見つかりません');
 const scenes=['地上｜二人で笑う日々。','地上｜作業台の上の、人によく似た輪郭。','地上｜年老いたレインが、ひとりで椅子に座っている。'];
 const remap=i=>i>at?i+2:i;
 c.rev90Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:89},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,1,...scenes);
 c.origin.splice(at+1,0,null,null);
 c.directions.splice(at,1,...scenes.map(()=>window.GedouDirection.normalize({...c.directions[at],expression:'neutral',picture:'hide',visualOnly:false})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at+1,0,null,null);
 const casts=[['レイン','ヒルダ（幼少期）'],['レイン','テイマー'],['レイン']],beats=['rainHildaLaugh','work','rainOldChair'];
 for(let j=0;j<scenes.length;j++){
  c.timelineCast[at+j]=casts[j];if(c.corpusSources)c.corpusSources[at+j]='author-20270101-rain-life-three-scenes';
  epilogueHistoryScenes.set(scenes[j],beats[j]);
 }
 epilogueHistoryScenes.delete(combined);
 for(const part of ['mage','rain']){
  const ranges=routeRanges[part][14],visible=new Set(ranges.flatMap(([a,b])=>Array.from({length:b-a+1},(_,j)=>remap(a+j))));
  if(visible.has(at)){visible.add(at+1);visible.add(at+2);}
  const next=[];for(const i of [...visible].sort((a,b)=>a-b)){const tail=next.at(-1);if(tail&&tail[1]+1===i)tail[1]=i;else next.push([i,i]);}
  routeRanges[part][14]=next;
 }
}

// Keep these archived events available to the editor, but not to the playable route or skill-demo list.
{
 const ranges=[];
 for(const [a,b] of routeRanges.rain[11])for(let i=a;i<=b;i++){
  if(deferredRozaOutputRows.has(data[11].events[i]))continue;
  const tail=ranges.at(-1);if(tail&&tail[1]===i-1)tail[1]=i;else ranges.push([i,i]);
 }
 routeRanges.rain[11]=ranges;
}
let selectedScenario=null;
if(!selectedScenario&&draftMode&&!authorMode&&new URLSearchParams(location.search).get('author')!=='1'){
 try{
  const t=localStorage.getItem(window.GedouScenario.previewKey);
  if(t)selectedScenario=window.GedouScenario.validate(JSON.parse(t));
 }catch(e){console.warn('編集版のシナリオを読み込めませんでした。標準版で試遊します。',e.message);}
}
if(selectedScenario&&!['preview','original'].includes(awakeningMode)){
 const p=window.GedouScenario.validate(selectedScenario);
 p.chapters.forEach((c,i)=>{const ch=data[i],keepIndices=ch.events.length===c.rows.length&&c.rows.every((r,j)=>r.origin===(ch.origin[j]??null));ch.title=c.title;ch.english=c.english;ch.location=c.location;ch.events=c.rows.map(r=>r.text);ch.battleRules=c.rows.map(r=>r.battleRules??null);ch.directions=c.rows.map(r=>r.direction);ch.origin=c.rows.map(r=>r.origin);ch.timelineCast=Object.fromEntries(c.rows.flatMap((r,j)=>r.cast===null?[]:[[j,r.cast]]));if(!keepIndices)ch.priorIndex=Object.fromEntries(ch.events.map((_,j)=>[j,j]));});
}
if(ririOpening){for(const chapter of data.slice(1))chapter.events=chapter.events.map(row=>row.replaceAll('高次世界移行準備','移行準備'));}

const storyBeats={
 found:'回想｜バラード家が荒野で見つけた少年は、土に汚れた制服を着ていた。',
 findAfter:'回想｜幼いレインは、その少年のそばにしゃがみ込んだ。',
 funeral:'回想｜母の棺にすがった幼いレインは、長いあいだ顔を上げなかった。',
 rozaRain:rozaSilentRecollection,
 rozaEnd:'メイジ｜彼の行動は引き続き観察が必要だ。',
 accident:'回想｜レインの前に、リリの背があった。',
 sleep:'回想｜小さなラボで、リリは生命維持装置につながれた。'
};
function replaceStory(ch,find,newText){
 const i=data[ch].events.findIndex(e=>e.startsWith(find));if(i<0)throw Error('新構成に必要な場面が見つかりません: '+ch);
 data[ch].events[i]=newText;return i;
}
// Rev86: exchange adjacent cliff dialogue pages without losing a saved position.
{const c=data[2],a=c.events.indexOf(azureRoadView),b=c.events.indexOf('レイン｜子どもの頃、父からここには近づいてはならないと聞かされていたわ。');
 if(a<0||b!==a+1)throw Error('断崖会話の順番が不正');
 const swap=i=>i===a?b:i===b?a:i;
 c.rev85Index=Object.fromEntries(Array.from({length:c.events.length+1},(_,i)=>[i,swap(i)]));
}
const altIllustrations=new Map();
const algenonCrashRecallRow='アルゲノン｜那由多……あれも私たちの世界から来たのだ。覚えてはいないだろうがな';
{const i=data[2].events.indexOf(azureRoadView);if(i>=0)altIllustrations.set('2.'+i,['../../v2.1/story-assets/opening-cut-broken-road-1229','断崖の向こうへ続く道を見つめるメイジとレイン']);}
// This narration refers to the life being defended, not the fight that has yet to begin.
{const c=data[13],i=c.events.indexOf('狭間｜アルゲノンが無に還そうとしているのは、仲間たちが生きることのできた歴史だった。');if(i>=0)altIllustrations.set('13.'+i,['../../v2.1/finale-memory-v2/memory-10','仲間たちが囲んだ食卓']);}
for(const row of geoDiscoveryRows){const i=data[8].events.indexOf(row);if(i>=0)altIllustrations.set('8.'+i,['../../v2.1/rain-bun/geo-remains','瓦礫の隙間でジオの遺骨を見つけたレイン']);}
const altAsset=id=>new URL('./opening-assets/'+id+'.webp'+(id.endsWith('/opening-cut-broken-road-1229')?'?v=shelter1229':''),document.baseURI).href;
if(reordered){
 const first=replaceStory(1,'回想｜かつて、バラード家の前で行き倒れた',storyBeats.found);
 replaceStory(1,'回想｜年月を経て成長したレイン',storyBeats.findAfter);
 for(const i of [first,first+1])altIllustrations.set('1.'+i,['12','バラード一家が荒野で少年を見つける']);
 const end3=data[3].events.length;data[3].events.push(storyBeats.funeral);data[3].origin.push(null);data[3].directions.push(window.GedouDirection.normalize({effect:'dim'}));
 altIllustrations.set('3.'+end3,['../../v2.1/story-assets/14-no-riri-1231','リタの葬儀']);
 // The discovery and silent recollection are now independent dialogue rows.
 const rozaEndAt=replaceStory(4,'メイジ｜…………。彼の判断基準については',storyBeats.rozaEnd);
 data[4].directions[rozaEndAt]=window.GedouDirection.normalize({...data[4].directions[rozaEndAt],visualOnly:false,expression:'neutral',facePortrait:'mage-base-1'});
 replaceStory(7,'隔壁｜片方はシェルターの外へ通じている。', 'メイジ｜手前の扉なら、六百ニュートンまでは蝶番がもつ。奥の扉は、押しても開く構造ではない。');
}

// Author: Rain declines with restrained downcast eyes, not anger or tears.
{const c=data[14],i=c.events.indexOf('レイン｜……ありがとう……\nでも、ごめんなさい。');if(i>=0)c.directions[i]=window.GedouDirection.normalize({...c.directions[i],expression:'sad',facePortrait:'rain-bun-downcast-0101'});}

// Author: Jessica warns Rain, then greets Mage, in two consecutive dialogue pages.
if(!selectedScenario){
 const c=data[3],old='ジェシカ｜オ嬢。ソイツ、マタ　自分ノ傷ヲ　数エ忘レテルゼ。',at=c.events.indexOf(old),oldLen=c.events.length;
 if(at<0||c.events.lastIndexOf(old)!==at)throw Error('ジェシカの挨拶を差し替える位置が見つかりません');
 const remap=i=>i>at?i+1:i;
 c.rev84Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:83},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,remap(v)]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events[at]='ジェシカ｜オ嬢、変ナ　ヤツラガ　カギマワッテイル　ミタイダゼ。\n気ヲ　ツケロヨ。';
 c.events.splice(at+1,0,'ジェシカ｜メイジ。改メテ　ヨロシクナ。\nオ前ハ　中々　筋ガ　良サソウダ。\n荒事モ　コレカラ　多ク　ナリソウ\nナンデナ。頼ムゾ。');
 c.origin.splice(at+1,0,null);
 c.directions.splice(at+1,0,window.GedouDirection.normalize({...c.directions[at]}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at+1,0,null);
 if(c.timelineCast[at])c.timelineCast[at+1]=c.timelineCast[at].slice();
 else c.timelineCast[at+1]=['メイジ','レイン','アンジェ','ジェシカ','メイ'];
 if(c.corpusSources){c.corpusSources[at]='author-20270101-jessica-greeting';c.corpusSources[at+1]='author-20270101-jessica-greeting';}
 // Preserve the farewell illustration on its original logical event.
 for(const [key,value] of [...altIllustrations])if(key.startsWith('3.')){altIllustrations.delete(key);altIllustrations.set('3.'+remap(Number(key.slice(2))),value);}
}

// Author: first establish Mei as the small mechanical dog, then Rain calls her inside.
const sistersMeiArrival='居住区｜機械の犬が駆け回っている。';
const sistersRainGreeting='レイン｜メイ、ただいま。あなたももうお家に入りましょう。';
if(!selectedScenario){
 const c=data[3],oldLen=c.events.length,at=1,remap=i=>i<at?i:i+2;
 if(c.events[0]!=='時系列｜探索から戻った後　／　ラボの居住区'||c.events[at]!==sistersGreeting)throw Error('メイの出迎えを入れる位置が見つかりません');
 c.rev91Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:90},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,sistersMeiArrival,sistersRainGreeting);c.origin.splice(at,0,null,null);
 c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral'}),window.GedouDirection.normalize({expression:'smile'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
 c.timelineCast[at]=['レイン','メイジ','メイ'];c.timelineCast[at+1]=['レイン','メイジ','メイ'];
 if(c.corpusSources){c.corpusSources[at]='author-20270101-mei-arrival';c.corpusSources[at+1]='author-20270101-mei-arrival';}
 for(const [key,value] of [...altIllustrations])if(key.startsWith('3.')){altIllustrations.delete(key);altIllustrations.set('3.'+remap(Number(key.slice(2))),value);}
}
// Ange first greets Mei, then notices Rain and the awakened Riri.
const sistersAngeSurprise='アンジェ｜ってレインちゃん！\nリリくん起きたの！！？';
if(!selectedScenario){
 const c=data[3],oldLen=c.events.length,at=c.events.indexOf(sistersGreeting)+1;
 if(at!==4||oldLen!==44)throw Error('アンジェの出迎えに続く位置が見つかりません');
 const remap=i=>i<at?i:i+1,cast=c.timelineCast[at-1]||['メイジ','レイン','アンジェ','ジェシカ','メイ'];
 c.rev92Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:91},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,sistersAngeSurprise);c.origin.splice(at,0,null);c.directions.splice(at,0,window.GedouDirection.normalize({expression:'surprise'}));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null);
 c.timelineCast[at]=cast.slice();if(c.corpusSources)c.corpusSources[at]='author-20270101-ange-awakening-surprise';
 for(const [key,value] of [...altIllustrations])if(key.startsWith('3.')){altIllustrations.delete(key);altIllustrations.set('3.'+remap(Number(key.slice(2))),value);}
}
// Ange recognizes Riri's body, hears Rain's correction, and welcomes Mage.
const sistersMageIntroduction=Object.freeze(['レイン｜……いいえ、違うの……彼はメイジよ。','アンジェ｜……そっか……よろしくね、メイジくん。','メイジ｜……よろしく頼む。']);
if(!selectedScenario){
 const c=data[3],oldLen=c.events.length,at=c.events.indexOf(sistersAngeSurprise)+1;
 if(at!==5||oldLen!==45)throw Error('メイジへの出迎えの位置が見つかりません');
 const remap=i=>i<at?i:i+sistersMageIntroduction.length,cast=c.timelineCast[at-1]||['メイジ','レイン','アンジェ','ジェシカ','メイ'];
 c.rev93Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
 for(const key of ['priorIndex',...Array.from({length:92},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
 for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
 c.events.splice(at,0,...sistersMageIntroduction);c.origin.splice(at,0,null,null,null);
 c.directions.splice(at,0,...['sad','neutral','neutral'].map(expression=>window.GedouDirection.normalize({expression})));
 if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null,null);
 for(let n=0;n<sistersMageIntroduction.length;n++){c.timelineCast[at+n]=cast.slice();if(c.corpusSources)c.corpusSources[at+n]='author-20270101-ange-mage-greeting';}
 for(const [key,value] of [...altIllustrations])if(key.startsWith('3.')){altIllustrations.delete(key);altIllustrations.set('3.'+remap(Number(key.slice(2))),value);}
}
// Author: Mage learns Koro's name; keep the answer and saves on the same logical beat.
const koroNameRows=Object.freeze(['メイジ｜名前を教えてくれ。','ロザ｜こいつ？コロだよ。\nなんかコロコロしてるだろ？']);
const rozaCivilianRecallRow='回想｜あの男は、危険を認識していた。逃走する機会もあった。しかし、他者の救助を優先した。';
const rozaDogRecallRow='回想｜その後、自身の安全が脅かされている状況で、飼い犬の救出を試みている。いずれも、生存確率を低下させる行動だった。';
if(!selectedScenario){
 const c=data[4],oldLen=c.events.length,at=c.events.findIndex(e=>e.startsWith('ロザ｜こいつ？')&&e.includes('コロコロしてるだろ？'));
 if(at>=0){
  const remap=i=>i>at?i+1:i;
  c.rev94Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
  for(const key of ['priorIndex',...Array.from({length:93},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
  c.events.splice(at,1,...koroNameRows);c.origin.splice(at+1,0,null);
  c.directions.splice(at+1,0,window.GedouDirection.normalize({expression:'neutral'}));
  if(Array.isArray(c.battleRules))c.battleRules.splice(at+1,0,null);
  for(const i of [at,at+1]){c.timelineCast[i]=['メイジ','レイン','ロザ','コロ'];if(c.corpusSources)c.corpusSources[i]='author-20270102-koro-name';}
  for(const [key,value] of [...altIllustrations])if(key.startsWith('4.')){altIllustrations.delete(key);altIllustrations.set('4.'+remap(Number(key.slice(2))),value);}
 }
}
// Restore the 2026-10-29 18:17 joining dialogue, from source 007-0048.
const rozaJobStart='ロザ｜なあメイジ。レイン。あんたらは何をやってるんだ？';
const rozaJobHandshake='ラボ｜ロザはレインと握手を交わした。';
const rozaJobRows=Object.freeze(["レイン｜……そうだったのね。","ロザ｜ああ。汚職の嫌疑をかけられてな。まあ、やってないんだけどさ……","メイジ｜つまり現在は無職か。","ロザ｜そうだよ！悪いか！","メイジ｜悪いとは言っていない。","ロザ｜……ったく。","レイン｜私たちは……人を探しているの。","ロザ｜人探し？","レイン｜ええ。私の父よ。ジオ・バラード。","ロザ｜……ジオ・バラード？","ロザ｜……ああっ！！\nあんたか！昨日、俺を殺そうとした奴が言ってたのは！","レイン｜……そうだったの。","ロザ｜で、父親を探して、何してるんだ？","レイン｜地中の施設を調べているの。父に関する手掛かりが残っているかもしれないから。","ロザ｜……あの化け物みたいな連中と戦いながら？","メイジ｜そうだ。","ロザ｜……割に合わなさそうだな。","レイン｜ふふっ。否定はできないわね。","ロザ｜……でも、調査なら警官時代にもやってた。多少は役に立つと思う。","レイン｜……一緒に来てくれるの？","ロザ｜まあ、雇ってもらえるんならな。","メイジ｜戦闘能力については改善の余地が大きい。","ロザ｜うるせえな！お前と比べんなよ！","メイジ｜ただし、昨日の交戦では逃走可能な状況から自発的に戦闘へ参加した。\n行動上の信頼性はある。","レイン｜……ふふっ。メイジもこう言ってるし。\nそれじゃあ、お願いしようかしら。","ロザ｜おっ、本当か！","レイン｜ただし、危険な仕事よ。昨日みたいなことが、またあるかもしれない。","ロザ｜まあ、なんとかなるだろ！","ロザ｜それに……こいつの飯代も稼がなきゃならんしな。"]);
const rozaJobMorning='時系列｜翌朝　／　ラボの居住区';
if(!selectedScenario){
 const c=data[4],oldLen=c.events.length,start=c.events.indexOf(rozaJobStart),at=c.events.indexOf('ラボ｜ロザは二人と握手を交わした。');
 if(start>=0&&at===start+3){
  const add=rozaJobRows.length,remap=i=>i+(i>=start?1:0)+(i>=at?add:0);
  c.rev95Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
  for(const key of ['priorIndex',...Array.from({length:94},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
  c.events[at]=rozaJobHandshake;
  c.events.splice(at,0,...rozaJobRows);c.origin.splice(at,0,...rozaJobRows.map(()=>null));
  c.directions.splice(at,0,...rozaJobRows.map(row=>window.GedouDirection.normalize({expression:row.includes('うるせえな')?'anger':row.includes('ふふっ')||row.includes('本当か')?'smile':row.includes('そうだったの')?'sad':'neutral'})));
  if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,...rozaJobRows.map(()=>null));
  c.events.splice(start,0,rozaJobMorning);c.origin.splice(start,0,null);c.directions.splice(start,0,window.GedouDirection.normalize({}));if(Array.isArray(c.battleRules))c.battleRules.splice(start,0,null);
  c.timelineCast[start]=[];
  for(let j=0;j<add;j++){const i=at+1+j;c.timelineCast[i]=j===add-1?['メイジ','レイン','ロザ','コロ']:['メイジ','レイン','ロザ'];if(c.corpusSources)c.corpusSources[i]='source-007-0048-20261029';}
  c.timelineCast[remap(at)]=['メイジ','レイン','ロザ'];
  c.directions[remap(at)]=window.GedouDirection.normalize({expression:'neutral',picture:'hide'});
  for(const [key,value] of [...altIllustrations])if(key.startsWith('4.')){altIllustrations.delete(key);altIllustrations.set('4.'+remap(Number(key.slice(2))),value);}
 }
}
// Author: after identifying Koro, Mage explicitly asks Roza's own name.
const rozaNameRows=Object.freeze(['メイジ｜……記憶した。\n……お前の名前は。','ロザ｜あ、すまん。俺はロザ。\nロザ・ウィルハットだ。よろしくな。']);
if(!selectedScenario){
 const c=data[4],at=c.events.indexOf(koroNameRows[1])+1,oldLen=c.events.length;
 if(at>0){
  const add=rozaNameRows.length,remap=i=>i>=at?i+add:i;
  c.rev96Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
  for(const key of ['priorIndex',...Array.from({length:95},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
  c.events.splice(at,0,...rozaNameRows);c.origin.splice(at,0,null,null);
  c.directions.splice(at,0,window.GedouDirection.normalize({expression:'neutral'}),window.GedouDirection.normalize({expression:'smile'}));
  if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
  for(let j=0;j<add;j++){c.timelineCast[at+j]=['メイジ','レイン','ロザ','コロ'];if(c.corpusSources)c.corpusSources[at+j]='author-20270102-roza-name';}
  for(const [key,value] of [...altIllustrations])if(key.startsWith('4.')){altIllustrations.delete(key);altIllustrations.set('4.'+remap(Number(key.slice(2))),value);}
 }
}
// Author 2027-01-02: the princess game comes after Patze's birth, never during early chapter 5.
const servantPlayRows=['時系列｜居住区　／　ある日の遊び','那由多｜ロザ！ロザは召使いね！','ロザ｜お嬢様、わたくしめも多忙の身でして……お遊びに付き合っている時間はございません','居住区｜那由多は次にメイジを見上げた。メイジまで召使いにされそうになった。'];
const patzeGlanceRow='ラボ｜（無言のアニメーション）';
const patzeRainGlanceRow='ラボ｜（レインの視線）';
if(!selectedScenario){
 const from=data[5],to=data[8],src=from.events.indexOf(servantPlayRows[0]),dst=to.events.indexOf('時系列｜ある日の中庭　／　パッツェと絵を描く');
 if(src>=0&&dst>=0&&servantPlayRows.every((row,j)=>from.events[src+j]===row)){
  const N=servantPlayRows.length;
  function moveMap(ch,at,remove){
   const oldLen=ch.events.length,map=i=>!Number.isInteger(i)?i:remove?(i<at?i:i<at+N?at:i-N):(i<at?i:i+N);
   ch.rev97Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,map(i)]));
   for(const key of ['priorIndex',...Array.from({length:96},(_,i)=>'rev'+(i+1)+'Index')])if(ch[key])ch[key]=Object.fromEntries(Object.entries(ch[key]).map(([i,v])=>[i,map(v)]));
   for(const key of ['timelineCast',...Object.keys(ch).filter(k=>k.endsWith('Sources'))])if(ch[key])ch[key]=Object.fromEntries(Object.entries(ch[key]).filter(([i])=>!remove||+i<at||+i>=at+N).map(([i,v])=>[map(+i),v]));
   for(const [key,value] of [...altIllustrations])if(key.startsWith(ch.id+'.')){const i=+key.slice(key.indexOf('.')+1);altIllustrations.delete(key);if(remove&&i>=at&&i<at+N)altIllustrations.set('8.'+(dst+i-at),value);else altIllustrations.set(ch.id+'.'+map(i),value);}
  }
  const orig=from.origin.slice(src,src+N),directions=from.directions.slice(src,src+N),rules=Array.isArray(from.battleRules)?from.battleRules.slice(src,src+N):Array(N).fill(null);
  moveMap(to,dst,false);moveMap(from,src,true);
  for(const key of ['events','origin','directions','battleRules'])if(Array.isArray(from[key]))from[key].splice(src,N);
  to.events.splice(dst,0,...servantPlayRows);to.origin.splice(dst,0,...orig);to.directions.splice(dst,0,...directions);if(Array.isArray(to.battleRules))to.battleRules.splice(dst,0,...rules);
  for(let j=0;j<N;j++){to.timelineCast[dst+j]=j===0?[]:j===N-1?['ロザ','那由多','パッツェ','メイジ','レイン']:['ロザ','那由多','パッツェ'];if(to.corpusSources)to.corpusSources[dst+j]='author-20261027-0125-0129/20270102';}
  to.directions[dst+1]=window.GedouDirection.normalize({...to.directions[dst+1],expression:'smile',facePortrait:'nayuta-more-1'});
  to.directions[dst+2]=window.GedouDirection.normalize({...to.directions[dst+2],expression:'neutral',facePortrait:'roza-natural-1'});
 }
 const q=to.events.indexOf('ラボ｜その言葉がレインに届いたことに気づき、二人はびくっとした。');
 if(q>=0){
  to.events[q]=patzeGlanceRow;
  to.directions[q]=window.GedouDirection.normalize({...to.directions[q],picture:'hide',visualOnly:true});
  if(to.events[q+1]==='レイン｜…………')to.directions[q+1]=window.GedouDirection.normalize({...to.directions[q+1],expression:'surprise',facePortrait:'rain-bun-surprise'});
  if(to.events[q-2]?.startsWith('ラボ｜パッツェの仕草がメイジやレインに似ていることに気づいた'))to.events[q-2]='ラボ｜ロザは声をひそめた。';
  if(to.events[q+2]?.startsWith('ラボ｜ロザの何気ない一言に、レインはメイジの方を見た。')){to.events[q+2]=patzeRainGlanceRow;to.directions[q+2]=window.GedouDirection.normalize({...to.directions[q+2],picture:'hide',visualOnly:true});}
 }
}
// Author: Mage's early rationale and his later, restrained compassion.
const geoCarryStart='メイジ｜レイン。ジオ・バラードをレインが背負うと、機動性は43%低下する。クリーチャーが跋扈しているなか帰還するにあたり、それは得策ではない。';
const geoCarryEnd='遺跡｜メイジはレインからジオの遺骨を受け取り、自分の背に負った。';
function geoCarryBeat(ch,i){const a=data[8].events.indexOf(geoCarryStart),z=data[8].events.indexOf(geoCarryEnd);return ch===8&&a>=0&&z>=a&&i>=a&&i<=z;}
if(!selectedScenario){
 const c=data[2],at=c.events.indexOf('メイジ｜私が先に行く。危険があれば、戻れ。'),oldLen=c.events.length;
 const rows=['メイジ｜生死も分からない者のために、お前が危険を冒す理由が分からない。','レイン｜……私にとっては、大切な家族なの。'];
 if(at>=0&&!c.events.includes(rows[0])){
  const add=rows.length,remap=i=>i>=at?i+add:i;
  c.rev98Index=Object.fromEntries(Array.from({length:oldLen+1},(_,i)=>[i,remap(i)]));
  for(const key of ['priorIndex',...Array.from({length:97},(_,i)=>'rev'+(i+1)+'Index')])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[i,Number.isInteger(v)?remap(v):v]));
  for(const key of ['timelineCast',...Object.keys(c).filter(k=>k.endsWith('Sources'))])if(c[key])c[key]=Object.fromEntries(Object.entries(c[key]).map(([i,v])=>[remap(+i),v]));
  c.events.splice(at,0,...rows);c.origin.splice(at,0,null,null);c.directions.splice(at,0,...rows.map(()=>window.GedouDirection.normalize({expression:'neutral'})));
  if(Array.isArray(c.battleRules))c.battleRules.splice(at,0,null,null);
  for(let j=0;j<add;j++)c.timelineCast[at+j]=['メイジ','レイン'];
  for(const [key,value] of [...altIllustrations])if(key.startsWith('2.')){altIllustrations.delete(key);altIllustrations.set('2.'+remap(Number(key.slice(2))),value);}
 }
 const g=data[8],a=g.events.indexOf(geoCarryStart),z=g.events.indexOf(geoCarryEnd);
 if(a>=0&&z>=a){
  for(let i=a;i<=z;i++){
   const row=g.events[i];g.timelineCast[i]=['メイジ','レイン'];
   if(row.startsWith('レイン｜'))g.events[i]=row.replace(/\n[　 \t]+/g,'\n');
   if(row.startsWith('メイジ｜'))g.directions[i]=window.GedouDirection.normalize({...g.directions[i],expression:'neutral'});
  }
 }
}
// Author: Rain's offer of dinner is matter-of-fact, not teasing.
{const c=data[5],i=c.events.indexOf('レイン｜作りすぎちゃったから……。');if(i>=0)c.directions[i]=window.GedouDirection.normalize({...c.directions[i],expression:'neutral',facePortrait:'rain-bun-neutral'});}
{const i=data[13].events.indexOf(algenonCrashRecallRow);if(i>=0)altIllustrations.set('13.'+i,['../../v2.1/story-assets/algenon-crash-memory-0102','不時着の記憶']);}
// Rev100 (author-approved 2027-01-03): restore missing canon from the original author logs.
// Existing row coordinates, split routes and legacy save maps remain authoritative.
// No deferred author rows or sequel-only revelations are restored here.
const restoredPursuerLine='追手B｜お前は刑事(デカ)を殺れ……\n俺はこいつをスクラップにしておくからよ';
if(!selectedScenario){
 const gaps=[
  {ch:4,anchor:'!追手｜40｜メイジ,ロザ｜2',before:true,rows:[
   [restoredPursuerLine,['ロザ','メイジ','追手A','追手B'],'author-004-08/20261224','anger']
  ]},
  {ch:5,anchor:'荒野｜ロザは剣を腰の鞘に納めた。レインは妖狐から目を離さなかった。',rows:[
   ['レイン｜道をあけて。私がやる。',['ロザ','レイン','メイジ','那由多'],'author-20261225-D06','neutral']
  ]},
  {ch:7,anchor:'タチバナ｜詳しくは言えないが、ある程度の未来が俺には見える……いつか説明するよ。',rows:[
   ['タチバナ｜私はなんでも知ることが出来るが、多くの事を語ることは出来ないんだ。',['タチバナ','メイジ','レイン','ロザ','那由多'],'author-007-047fb7f6','neutral'],
   ['道中｜未来を覗くことはできても、知ったことを伝えてよいとは限らない。介入が限度を越えれば、この世界は選定から外れてしまう。その限度を、タチバナ自身も知らなかった。',['タチバナ'],'author-setting-007-4894d9d1/f1ff59b9/21b90ee6'],
   ['タチバナ｜（最初は気味が悪いとさえ思った。だが……彼らは人間と何が違うんだ？）',['タチバナ'],'author-setting-007-22ad9d9c','neutral']
  ]},
  {ch:10,anchor:'タチバナ｜中庸では届かない。',before:true,rows:[
   ['タチバナ｜（リタを救いたいと思いながら、あの時は踏み出せなかった……）',['タチバナ'],'author-setting-007-47b85067','sad'],
   ['タチバナ｜（今は、身を挺してでも守りたい者がいる。）',['タチバナ'],'author-setting-007-22ad9d9c','neutral'],
   ['戦場｜タチバナには、メイジの最強の一撃がカクリの盾に阻まれる未来が見えていた。盾を傷つければ未来が変わるという保証はない。',['タチバナ','空絶のカクリ'],'author-setting-007-1c65db23/9114753b']
  ]},
  {ch:10,anchor:'戦場｜盾にひびが入った。タチバナはそれを確かめ、ようやく安堵の表情を浮かべた。',before:true,rows:[
   ['戦場｜盾にひびが入った瞬間、義眼に映る未来が変わった。今度はメイジの一撃が盾を越えていた。',['タチバナ','空絶のカクリ'],'author-setting-007-9114753b']
  ]},
  {ch:11,anchor:'ラボ｜バリア技術を人類救済に活用したいという政府からの正式な招請を、レインは受けていた。',before:true,rainOnly:true,rows:[
   ['時系列｜かつて　／　研究成果の報告会',[],'author-setting-012-0760fc28','neutral'],
   ['ヴィクトール｜ところで、どこまでがお父上の成果なのかね？',['ヴィクトール','レイン'],'author-requested-scene-012-a79fd148','neutral'],
   ['レイン｜父から助言はいただきましたが、今回の実験と解析は私が行ったものです。',['レイン','ヴィクトール'],'author-requested-scene-012-a79fd148','neutral'],
   ['ヴィクトール｜君の研究が続けられるのは誰のおかげか、よく考えたまえ。',['ヴィクトール','レイン'],'author-requested-scene-012-a79fd148','anger'],
   ['レイン｜私の研究に問題があるのでしたら、ご指摘ください。父のことは関係ありませんから。',['レイン','ヴィクトール'],'author-requested-scene-012-a79fd148','neutral'],
   ['ヴィクトール｜……親子揃って、忌々しい目をしおって……',['ヴィクトール'],'author-requested-scene-012-a79fd148','anger'],
   ['時系列｜現在　／　政府からの命令',[],'author-setting-010-519f96b8'],
   ['政府｜裏からレインを捕らえ、メイジを破壊する工作は行き詰まっていた。ヴィクトールは手段を変え、政府からの正式な招請を利用した。',['ヴィクトール'],'author-setting-010-519f96b8']
  ]},
  {ch:11,anchor:'拘束室｜男はジオへの強い劣等感と逆恨みを抱いていた。',before:true,rows:[
   ['ヴィクトール｜ジオ！ジオ！ジオ！ジオジオジオジオぉ！\nどいつもこいつもモノの価値がわからん愚物ばかりだ！！',['ヴィクトール','レイン'],'author-011-41e13567','anger']
  ]},
  {ch:11,anchor:'地上｜かつて救われた者たちも、次々と戦線に加わる。メイジのいない地上で、残された者たちが人類を守る戦いを続けた。',before:true,rows:[
   ['地上｜かつて州境の街でロザに助けられた母親が、子どもとともに避難してくる人々を案内していた。',['母親','子ども'],'author-setting-002-04/ground-support'],
   ['母親｜こちらです！　手を離さないで！',['母親','子ども'],'connective-20270103','neutral'],
   ['地上｜シェルターの住人たちは負傷者を運び、途切れかけた補給をつないでいた。',['住人A','住人B'],'author-setting-KK-12/ground-support'],
   ['アンジェ｜メイ、こっちをお願い！　まだ避難できてない人がいるよ！',['アンジェ','メイ'],'connective-20270103','neutral'],
   ['地上｜母親の案内で、人々は安全な場所へと向かった。残った住人たちは救急箱を手に、前線を支えた。',['母親','住人A','住人B'],'author-setting-002-04/ground-support']
  ]},
  {ch:11,anchor:'地上｜三人はヘルオルと対峙する。',before:true,rows:[
   ['地上｜ニナの手引きで現れた精鋭たちが、三人の眼前に立ちはだかった。',['レイン','ロザ','那由多'],'author-setting-010-ad8cee14/ade761c6'],
   ['!ナナシ級精鋭部隊｜100｜レイン,ロザ,那由多｜3｜ground-elites',['レイン','ロザ','那由多'],'author-setting-010-ad8cee14/ade761c6']
  ]},
  {ch:14,anchor:'地上｜その男の名はヴィクトール・ナイスガイ。',rows:[
   ['地上｜アルゲノンはその思惑を見抜いていた。気にも留めなかった。やがてヴィクトールには利用価値がなくなった。',['アルゲノン'],'author-setting-010-395051a5/a4814514'],
   ['手記｜彼の処分を進言したのはヘルオルだった。',[],'author-setting-010-a5aa6cc3']
  ]}
 ];
 const captive=data[8],oldRoza='ロザ｜クソッ……あの野郎、むちゃくちゃしやがって……';
 const captiveAt=captive.events.indexOf(oldRoza);
 if(captiveAt<0)throw Error('拷問後のロザの台詞が見つかりません');
 captive.events[captiveAt]='ロザ｜ガハッ……\nはぁはぁ……クソっ　サド野郎が……\n今度ばかりはダメかも知れないな……';
 captive.directions[captiveAt]=window.GedouDirection.normalize({...captive.directions[captiveAt],expression:'sad'});
 if(captive.corpusSources)captive.corpusSources[captiveAt]='author-010-126dabca';
 for(const chapter of data){
  const rules=gaps.filter(g=>g.ch===chapter.id);if(!rules.length)continue;
  const rainOnlyRows=new Set(rules.filter(g=>g.rainOnly).flatMap(g=>g.rows));
  const events=chapter.events.slice(),oldLen=events.length,before=new Map(),after=new Map(),newRows=[],remap={},addedByAnchor=new Map();
  for(const rule of rules){
   const at=events.indexOf(rule.anchor);
   if(at<0||events.lastIndexOf(rule.anchor)!==at)throw Error('原案復元の位置が見つかりません: '+rule.anchor);
   const target=rule.before?before:after;target.set(at,[...(target.get(at)||[]),...rule.rows]);
  }
  const emit=(rows,anchor)=>{for(const row of rows||[]){const i=newRows.length;newRows.push({row});if(!addedByAnchor.has(anchor))addedByAnchor.set(anchor,[]);addedByAnchor.get(anchor).push(i);}};
  events.forEach((e,i)=>{emit(before.get(i),i);remap[i]=newRows.length;newRows.push({old:i});emit(after.get(i),i);});
  remap[oldLen]=newRows.length;
  chapter.rev99Index=remap;
  for(const key of ['priorIndex',...Array.from({length:98},(_,i)=>'rev'+(i+1)+'Index')])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[i,Number.isInteger(v)?remap[v]:v]));
  for(const key of ['timelineCast',...Object.keys(chapter).filter(k=>k.endsWith('Sources'))])if(chapter[key])chapter[key]=Object.fromEntries(Object.entries(chapter[key]).map(([i,v])=>[remap[+i],v]));
  for(const key of ['rozaAcceptanceStart','rozaReturnEnd','hundredStart','hundredEnd','preAnchorStart'])if(Number.isInteger(chapter[key]))chapter[key]=remap[chapter[key]];
  const source=chapter.corpusSources||(chapter.corpusSources={});
  for(const key of ['events','origin','directions','battleRules']){
   if(!Array.isArray(chapter[key]))continue;
   const old=chapter[key];
   chapter[key]=newRows.map(v=>v.row?(key==='events'?v.row[0]:key==='directions'?window.GedouDirection.normalize({picture:'hide',expression:v.row[3]||'neutral'}):null):old[v.old]);
  }
  newRows.forEach((v,i)=>{if(v.row){chapter.timelineCast[i]=v.row[1];source[i]=v.row[2];}});
  const oldArt=[...altIllustrations].filter(([key])=>key.startsWith(chapter.id+'.'));for(const [key] of oldArt)altIllustrations.delete(key);for(const [key,value] of oldArt)altIllustrations.set(chapter.id+'.'+remap[Number(key.split('.')[1])],value);
  for(const part of ['mage','rain']){
   const ranges=routeRanges[part]?.[chapter.id];if(!ranges)continue;
   const visible=new Set(ranges.flatMap(([a,b])=>Array.from({length:b-a+1},(_,k)=>a+k)).flatMap(i=>[remap[i],...(addedByAnchor.get(i)||[]).filter(index=>part!=='mage'||!rainOnlyRows.has(newRows[index]?.row))]));
   const merged=[];for(const i of [...visible].filter(Number.isInteger).sort((a,b)=>a-b)){const tail=merged.at(-1);if(tail&&tail[1]+1===i)tail[1]=i;else merged.push([i,i]);}
   routeRanges[part][chapter.id]=merged;
  }
 }
 evacBeats.set(restoredPursuerLine,'confront');
}
// All canonical scenario mutations are complete. The title uses this identical source
// solely for save validation, and returns before any UI/audio/stored-progress work.
if(!gate?.configure(data,TIMELINE_REV,(saved)=>migrateTimelineSave(saved,data),(rev,ch)=>timelineSaveLimit(rev,ch,data),routeRanges,p=>p.c>=1&&!mageBeforeScarf(data[p.c],p.i)))throw Error('セーブ用のシナリオ情報を構成できませんでした。');
window.GedouStoryFlags?.configureDerived([
 {id:'mageNamed',label:'メイジの名前を知っている',read:p=>p.c>=1&&!beforeMageNaming(data[p.c],p.i)},
 {id:'rainNamed',label:'レインの名前を知っている',read:p=>p.c>=1&&!beforeRainNaming(data[p.c],p.i)},
 {id:'mageScarf',label:'メイジのマフラー入手後',read:p=>p.c>=1&&!mageBeforeScarf(data[p.c],p.i)},
 {id:'mageStanceLearned',label:'メイジの出力配分習得済み',read:p=>mageStanceLearned(data,p)},
 {id:'patzeCoreTransplanted',label:'パッツェのコア移植済み',read:p=>patzeCoreTransplanted(data,p)},
 {id:'nayutaKanzashi',label:'那由多の簪入手済み',read:p=>nayutaHasKanzashi(data,p)},
 {id:'nayutaTrained',label:'那由多の修行完了',read:p=>nayutaTrainingComplete(data,p)}
]);
window.GedouSaveMetaFor=(p,part)=>{if(!p||!data[p.c])return {};const row=data[p.c].events[p.i]||'',field=row.startsWith('@')?row.slice(1).split('｜'):null;const hero=field?.[1]||(part==='rain'?'レイン':'メイジ');return {hero,party:[hero],chapter:routeDisplay(part,p.c)?.title||data[p.c].title,place:field?.[0]||data[p.c].location||'記録地点不明'};};
if(document.currentScript?.hasAttribute('data-save-model-only'))return;
if(!trialMode&&!authorCatalogOnly)await window.GedouDurableSave?.recover(gate,localStorage);

// The actor retains its internal identity; only player-facing labels follow the reveal.
function mageBeforeScarf(chapter,i){
 if(chapter?.id===1)return true;
 if(chapter?.id!==2)return false;
 const equipped=chapter.events.indexOf(scarfPutOn);
 return equipped>=0&&i>=0&&i<equipped;
}
// The bed portrait belongs only to the actual bedside conversation.
// The post-examination Mage wears a plain undershirt until the scarf is equipped.
function mageUndershirtPortraitId(chapter,i,line){
 if(chapter?.id===1){const walked=chapter.events.findIndex(e=>e.startsWith('@ラボ・歩行試験｜'));if(walked<0||i<=walked)return '';}
 else if(chapter?.id!==2||!mageBeforeScarf(chapter,i))return '';
 return /[？?]$/.test(line||'')?'mage-undershirt-question-0101':/記憶を検索|……メイジ。/.test(line||'')?'mage-undershirt-thoughtful-0101':'mage-undershirt-neutral-0101';
}
function beforeMageNaming(chapter,i){
 if(chapter?.id!==1)return false;
 const namedAt=chapter.events.findIndex(e=>/^レイン｜.*メイジ.*そう呼ぶわ/s.test(e));
 return namedAt<0||i<=namedAt;
}
// Keep the internal Rain identity for art and character behavior, reveal only after her introduction.
function beforeRainNaming(chapter,i){
 if(chapter?.id!==1)return false;
 const namedAt=chapter.events.findIndex(e=>e.startsWith('レイン｜私よ。レイン。'));
 return namedAt>=0&&i<=namedAt;
}
function speakerLabel(chapter,i,name){
 if(name==='レイン'&&beforeRainNaming(chapter,i))return '青い髪の女性';
 if(chapter?.id===13){const text=chapter.events[i]||"";if(name==='狭間'&&text.includes('最後の一人が無言で武器を展開した。'))return '九龍（クーロン）';return window.GedouExecutiveCast?.speakerName(name,text)??name;}
 return name==='メイジ'&&beforeMageNaming(chapter,i)?'':name;
}
function awakeningCaption(chapter,i,label){
 return beforeMageNaming(chapter,i)&&label==='医療ベッドで目覚めるメイジと傍らのレイン'
  ?(beforeRainNaming(chapter,i)?'医療ベッドでの目覚めと、傍らの青い髪の女性':'医療ベッドでの目覚めと、傍らのレイン'):label;
}
// Data-driven authoring for the actual current build. The source timeline stays canonical;
// replacements affect display or battle parameters; new events are linked after an existing row.
const liveAuthor=window.GedouLiveAuthor;
let authorRuntime=null;
if(authorCatalogOnly||authorMode){
 const catalog=liveAuthor.catalog(data,finaleVisible);
 if(authorCatalogOnly){
  if(parent!==window){
   const flags=window.GedouStoryFlags,flagDerived={labels:{},byScene:{}};
   for(const ch of catalog)for(const row of ch.rows||[]){
    const c=row.chapter??ch.chapter,i=row.index;if(!Number.isInteger(c)||!Number.isInteger(i))continue;
    const vals=flags?.describeDerived({c,i,point:0,lost:[],choice:{},complete:false})||[];
    const values={};for(const d of vals){flagDerived.labels[d.id]=d.label;values[d.id]=d.value;}flagDerived.byScene[c+'-'+i]=values;
   }
   parent.postMessage({type:'gedou-live-catalog',catalog,revision:TIMELINE_REV,flagPrologue:{id:0,title:data[0].title,events:data[0].events},flagDerived},location.origin);
  }
  window.__gedouStarted=true;clearTimeout(window.__gedouBootTimer);return;
 }
 try{
  const config=authorMode==='author-verify'?liveAuthor.draft(catalog):liveAuthor.release(catalog)?.data;
  if(!config)throw Error('承認版の制作データはまだありません。');
  authorRuntime=liveAuthor.resolve(config,catalog);
  for(const e of authorRuntime.data.edits){if(e.direction)data[e.anchor.chapter].directions[e.anchor.index]={...data[e.anchor.chapter].directions[e.anchor.index],...e.direction};}
  if(authorMode==='author-verify'&&finaleParams.get('flags')!=='1')liveAuthor.receipt(authorRuntime.data);
 }catch(error){
  const box=document.querySelector('#ui section');box.textContent='編集データを開けません：'+error.message;
  const a=document.createElement('a');a.href=new URL('./live-author.html',location.href).href;a.textContent='エディターへ戻る';box.append(document.createElement('br'),a);
  window.__gedouStarted=true;clearTimeout(window.__gedouBootTimer);return;
 }
}
const stageApi=window.GedouStage, stageEdition=new URLSearchParams(location.search).get('stage');
let stageCfg=null, stageError='';
if(draftMode&&stageApi&&['verify','release','published'].includes(stageEdition)){
 try{
  stageCfg=stageEdition==='published'?window.__GEDOU_STAGE_PUBLISHED:stageEdition==='verify'?stageApi.draft():stageApi.released()?.data;
  if(!stageCfg)throw Error(window.__GEDOU_STAGE_PUBLISH_ERROR||'承認版はこのブラウザーにまだありません。');
  if(stageApi.missing(stageCfg,data).length)throw Error('本編の接続先が変更されました。制作画面で選び直してください。');
 }catch(e){stageCfg=null;stageError=e.message;}
}
const stageReceipt=key=>{if(stageEdition==='verify'&&stageCfg){try{stageApi.receipt(stageCfg,key);}catch(e){console.warn('Verification receipt not saved',e);}}};
const $=id=>document.getElementById(id),ui=$('ui'),art=$('art'),cover=$('cover'),stage=$('stage'),ctx=document.querySelector('canvas').getContext('2d')
ctx.canvas.width=1200;ctx.canvas.height=612;ctx.scale(3,3);
const audioPreference='gedo-field-sound-enabled-v1';
function readAudioPreference(){try{return localStorage.getItem(audioPreference)!=='off'}catch{return true}}
let ac,audible=readAudioPreference(),mode='',pos=61,dest=61,travel=null,night=false
const storyMusic=window.GedouStoryMusic?.createStoryMusic();
const silentOpening=ririOpening?null:window.GedouOpeningMontage;
let altTimer=0,altAudio=null,shortOPPlayed=false,accidentPlayed=false;
// The missing-persons coda has no music. Continuous, non-tonal broadcast static
// is scoped to this visit (including the final still), and follows the sound setting.
let umiEndingVisit=null,umiNoiseSource=null,umiNoiseResume=null;
const umiCodaActive=()=>!!(umiEndingVisit&&!umiEndingVisit.done&&umiEndingVisit.state===state);
function stopUmiNoise(){
 const src=umiNoiseSource;umiNoiseSource=null;
 if(src){try{src.stop();}catch{}try{src.disconnect();}catch{}}
}
function syncUmiNoise(){
 if(!umiCodaActive()||!audible||document.hidden){stopUmiNoise();return;}
 if(umiNoiseSource)return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac??=new C();
  if(ac.state!=='running'){
   if(umiNoiseResume)return;
   const visit=umiEndingVisit;
   umiNoiseResume=Promise.resolve(ac.resume()).then(()=>{umiNoiseResume=null;if(umiEndingVisit===visit&&ac.state==='running')syncUmiNoise();},()=>{umiNoiseResume=null;});
   return;
  }
  const rate=ac.sampleRate,duration=4,length=Math.round(rate*duration),buffer=ac.createBuffer(1,length,rate),samples=buffer.getChannelData(0);
  let seed=70831,low=0,previous=0;
  for(let i=0;i<length;i++){
   const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const n=seed/2147483648-1;low+=.16*(n-low);
   const band=(n-low)*.64+(n-previous)*.13;previous=n;
   // Irregular short bursts resemble a failing radio signal rather than a musical pulse.
   const burst=.53+.28*Math.pow(Math.sin(Math.PI*(t*3+.18*Math.sin(t*6.1))),2)+.14*Math.pow(Math.sin(t*13.7),8);
   const seam=Math.min(1,i/(rate*.012),(length-1-i)/(rate*.012));
   samples[i]=band*burst*.31*seam;
  }
  const source=ac.createBufferSource();source.buffer=buffer;source.loop=true;
  source.connect(ac.destination);source.start();umiNoiseSource=source;
 }catch(error){console.warn('Umi coda static unavailable',error);}
}
function syncStoryAudio(){
 audible=readAudioPreference();$('sound').textContent=audible?'音 ON':'音 OFF';$('sound').title='音 ON/OFF (F9)';$('sound').setAttribute('aria-pressed',String(audible));if(!audible){stopFestivalFirework();stopInvasionCrash();stopOilPurchase();}
 {const selection=selectedMusic();gameDirector.music.select(selection,audible&&(!hundredThemeActive()||!hundredThemePaused)&&(!rozaJoinBattleActive()||!rozaJoinThemePaused));}
 if(mode==='opening-montage'){silentOpening?.sound(audible);if(altAudio){altAudio.muted=!audible;if(audible&&altAudio.paused&&!document.hidden)altAudio.play().catch(()=>{});else if(!audible)altAudio.pause();}}
  const movie=$('mage-extinction-video');if(movie)movie.muted=!audible;
  updateRainMusic();syncUmiNoise();
 }
function unlockStoryAudio(){
 if(audible!==readAudioPreference())syncStoryAudio();
 if(!audible||document.hidden)return;
 if(umiCodaActive()){syncUmiNoise();return;}
 try{const Context=window.AudioContext||window.webkitAudioContext;if(Context){ac??=new Context();if(ac.state!=='running')ac.resume().then(()=>{if(rainMusicStarted)updateRainMusic();}).catch(()=>{});}}catch{}
 if(mode==='opening-montage'){silentOpening?.sound(true);if(altAudio?.paused){altAudio.muted=false;altAudio.play().catch(()=>{});}}
 else if(rainMusicStarted)startRainMusic();else storyMusic?.retry(true);
 if(isInvasionCrashScene())invasionCrash();oilPurchaseCue();
}

function note(f,d=.14,time=0){if(!umiCodaActive()&&audible&&ac?.state==='running')window.GedouStoryEffects.note(ac,ac.destination,f,d,time);}
// One-shot generated impact/crash. No external audio dependency; respect sound toggle.
// Original one-shot fireworks: rising whistle, rounded boom, then scattered crackles.
const festivalFireworkLine='街路｜夜空に音が響いた。';
let festivalFireworkSource=null,festivalFireworkSeen=false;
function stopFestivalFirework(){try{festivalFireworkSource?.stop();}catch{}festivalFireworkSource=null;}
function festivalFirework(){
 if(festivalFireworkSeen||!audible||document.hidden||!ac)return;
 if(ac.state!=='running'){
  ac.resume().then(()=>{if(mode==='dialogue'&&state?.c===7&&data[7].events[state.i]===festivalFireworkLine)festivalFirework();}).catch(()=>{});
  return;
 }
 festivalFireworkSeen=true;stopFestivalFirework();
 try{
  const src=window.GedouStoryEffects.firework(ac,ac.destination);festivalFireworkSource=src;src.onended=()=>{if(festivalFireworkSource===src)festivalFireworkSource=null;};
 }catch(e){console.warn('Fireworks audio unavailable',e);}
}
let invasionCrashVisit=null,invasionCrashSource=null;
function isInvasionCrashScene(){return mode==='dialogue'&&state?.c===3&&data[3].events[state.i]?.startsWith('居住区｜ガシャーン！！');}
function stopInvasionCrash(){try{invasionCrashSource?.stop();}catch{}invasionCrashSource=null;}
function invasionCrash(){
 if(!isInvasionCrashScene())return;
 if(!invasionCrashVisit||invasionCrashVisit.state!==state||invasionCrashVisit.index!==state.i)invasionCrashVisit={state,index:state.i,played:false,resuming:false};
 const visit=invasionCrashVisit;if(visit.played||!audible||document.hidden)return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac??=new C();
  if(ac.state!=='running'){
   if(visit.resuming)return;visit.resuming=true;
   Promise.resolve(ac.resume()).then(()=>{visit.resuming=false;if(invasionCrashVisit===visit&&ac?.state==='running'&&isInvasionCrashScene())invasionCrash();},()=>{visit.resuming=false;});return;
  }
  stopInvasionCrash();const src=window.GedouStoryEffects.glassBreak(ac,ac.destination);invasionCrashSource=src;visit.played=true;
  src.onended=()=>{if(invasionCrashSource===src)invasionCrashSource=null;};
 }catch(e){console.warn('Invasion glass sound unavailable',e);}
}
let oilPurchaseVisit=null,oilPurchaseSource=null;
function stopOilPurchase(){try{oilPurchaseSource?.stop();}catch{}oilPurchaseSource=null;}
function oilPurchaseCue(){
 const active=mode==='dialogue'&&state?.c===5&&data[5].events[state.i]===jessicaOilNarration;
 if(!active){oilPurchaseVisit=null;return;}
 if(!oilPurchaseVisit||oilPurchaseVisit.state!==state||oilPurchaseVisit.index!==state.i)oilPurchaseVisit={state,index:state.i,played:false,resuming:false};
 const visit=oilPurchaseVisit;if(visit.played||!audible||document.hidden)return;
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac??=new C();
  if(ac.state!=='running'){
   if(visit.resuming)return;visit.resuming=true;
   Promise.resolve(ac.resume()).then(()=>{visit.resuming=false;if(oilPurchaseVisit===visit&&ac?.state==='running')oilPurchaseCue();},()=>{visit.resuming=false;});return;
  }
  stopOilPurchase();const src=window.GedouStoryEffects.coinClink(ac,ac.destination);oilPurchaseSource=src;visit.played=true;
  src.onended=()=>{if(oilPurchaseSource===src)oilPurchaseSource=null;};
 }catch(e){console.warn('Oil purchase sound unavailable',e);}
}
$('sound').onclick=()=>{const next=!readAudioPreference();try{localStorage.setItem(audioPreference,next?'on':'off')}catch{audible=next;}syncStoryAudio();if(audible){unlockStoryAudio();note(440);}};
function storyAudioGesture(event){
 if(!event.isTrusted||event.target.closest?.('#sound')||event.key==='F9'||event.repeat)return;
 if(event.type==='pointerdown'&&event.pointerType==='touch')return;
 unlockStoryAudio();
}
for(const type of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(type,storyAudioGesture,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopUmiNoise();stopFestivalFirework();stopInvasionCrash();stopOilPurchase();gameDirector.music.pause();silentOpening?.sound(false);altAudio?.pause();pauseRainTrack();}else{syncStoryAudio();if(isInvasionCrashScene())invasionCrash();oilPurchaseCue();if(altAudio&&audible)altAudio.play().catch(()=>{});}});
window.addEventListener('pagehide',()=>{stopUmiNoise();stopFestivalFirework();stopInvasionCrash();stopOilPurchase();gameDirector.music.pause();silentOpening?.sound(false);pauseRainTrack();});
 window.addEventListener('storage',e=>{if(e.key===audioPreference||e.key===null)syncStoryAudio();});
window.addEventListener('pageshow',()=>syncStoryAudio());
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
const hdSkies=new Map();
let azureRoadSkyImage=null;
function azureRoadSkyActive(){
 if(mode!=='dialogue'||state?.c!==2||state.i<1)return false;
 const ruins=data[2].events.findIndex(row=>row.startsWith('@遺跡・外周｜'));
 return (ruins<0||state.i<ruins)&&!altIllustrations.has('2.'+state.i);
}
function azureRoadSky(){
 if(!azureRoadSkyImage){azureRoadSkyImage=new Image();azureRoadSkyImage.decoding='async';azureRoadSkyImage.src=new URL('../v2.1/story-assets/opening-cut-broken-road-bg-1229.webp?v=shelter1229',document.baseURI).href;}
 return azureRoadSkyImage;
}
const localStoryBackgrounds=new Map();
function localStoryBackground(){
 if(mode!=='dialogue'||!state)return null;
 const row=data[state.c]?.events[state.i];
 const file=state.c===5&&['食卓｜その日の夕食。レインは那由多の分も用意した。四人分の皿が並んだ。','那由多｜え？私のもあるの！？','レイン｜作りすぎちゃったから……。'].includes(row)?'lab-dinner-bg-0102.webp':state.c===8&&(geoCarryBeat(8,state.i)||row==='遺跡｜レインは父の遺骨を一つずつ布に包んだ。自分で背負おうと、紐を肩にかける。')?'geo-ruins-bg-0102.webp':null;
 if(!file)return null;
 if(!localStoryBackgrounds.has(file)){const im=new Image();im.decoding='async';im.src=new URL('./story-assets/'+file,location.href).href;localStoryBackgrounds.set(file,im);}
 return localStoryBackgrounds.get(file);
}
function cinematicSky(dark){
 if(hdSkies.has(dark))return hdSkies.get(dark);
 const a=document.createElement('canvas');a.width=1200;a.height=612;const c=a.getContext('2d');c.scale(3,3);
 let seed=76;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const sky=c.createLinearGradient(0,0,0,204);
 (dark?['#080c22','#1c2b4b','#79546d','#d68f7a','#171c31']:['#211a3d','#6f355c','#d06962','#ffba78','#342236']).forEach((x,i)=>sky.addColorStop(i/4,x));c.fillStyle=sky;c.fillRect(0,0,400,204);
 const halo=c.createRadialGradient(290,74,5,290,74,110);halo.addColorStop(0,'#fff0bacc');halo.addColorStop(.25,'#ffce8677');halo.addColorStop(1,'#ff997000');c.fillStyle=halo;c.fillRect(0,0,400,180);
 const sun=c.createRadialGradient(280,62,1,290,79,38);sun.addColorStop(0,'#fff7d1');sun.addColorStop(.7,'#ffe2a6');sun.addColorStop(1,'#ffac73');c.fillStyle=sun;c.beginPath();c.arc(290,79,34,0,Math.PI*2);c.fill();
 for(let j=0;j<100;j++){const x=rand()*450-25,y=rand()*125,w=12+rand()*100,h=1+rand()*6;const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#f6bc9b00');g.addColorStop(.45,dark?'#d7b7d026':'#ffdbb343');g.addColorStop(1,'#ffb58a00');c.fillStyle=g;c.beginPath();c.ellipse(x+w/2,y+h/2,w/2,h,0,0,Math.PI*2);c.fill();}
 for(let k=0;k<4;k++){const base=112+k*14;for(let x=-10;x<400;){const w=5+Math.floor(rand()*19),y=base-10-rand()*30-8*Math.sin(x/23+k);const g=c.createLinearGradient(x,y,x+w,base+20);g.addColorStop(0,['#a96170','#69405c','#35304a','#202138'][k]);g.addColorStop(1,['#73425f','#422e49','#252439','#131927'][k]);c.fillStyle=g;c.fillRect(x,y,w,164-y);c.fillStyle='#ffcc9635';c.fillRect(x,y,w,0.8);if(rand()>.5){c.fillStyle='#292235';c.fillRect(x+w*.25,y-5,w*.5,5);}if(rand()>.7){c.strokeStyle='#3a2943';c.lineWidth=.7;c.beginPath();c.moveTo(x+w*.5,y);c.lineTo(x+w*.5,y-13);c.stroke();}for(let yy=y+5;yy<151;yy+=5)for(let xx=x+2;xx<x+w-1;xx+=4)if(rand()>.71){c.fillStyle=rand()>.5?'#ffc78388':'#e59d6866';c.fillRect(xx,yy,1.6,2);}x+=w+1;}}
 for(const x of [16,365]){const d=x>200?-1:1;c.fillStyle='#151525';c.fillRect(x,8,13,151);c.strokeStyle='#725267';c.lineWidth=.7;c.strokeRect(x,8,13,151);c.fillStyle='#272139';c.fillRect(x-5,24,23,7);c.strokeStyle='#252032';c.lineWidth=2;c.beginPath();c.moveTo(x+6,22);c.quadraticCurveTo(x+d*47,72,x+d*85,55);c.stroke();}
 const ground=c.createLinearGradient(0,157,0,204);ground.addColorStop(0,'#34253a');ground.addColorStop(1,'#111625');c.fillStyle=ground;c.fillRect(0,158,400,46);c.fillStyle='#e8a16e';c.fillRect(0,157,400,1.2);
 for(let j=0;j<150;j++){c.fillStyle=j%2?'#9d64752e':'#050e1d66';c.fillRect(rand()*400,160+rand()*43,3+rand()*28,.5+rand()*1.5);}
 const vignette=c.createRadialGradient(210,85,50,200,102,224);vignette.addColorStop(0,'#0000');vignette.addColorStop(1,'#040718b0');c.fillStyle=vignette;c.fillRect(0,0,400,204);
 hdSkies.set(dark,a);return a;
}
 function paintGroundArrival(t){
  if(!rainRoute||mode!=='dialogue'||state?.c!==11)return false;
  const row=data[11].events[state.i]||'';
  const bike=row.includes('エンジン音が割り込んだ');
  const fox=row.includes('修行へ出ていた那由多が、戦線に戻った');
  if(!bike&&!fox)return false;
  const age=Math.max(0,(t-puppetStart)/1000),p=puppetMotion.matches?1:Math.min(1,age/1.5);
  ctx.save();ctx.fillStyle='#1d2636';ctx.fillRect(0,148,400,56);ctx.strokeStyle='#a5a7b058';ctx.beginPath();ctx.moveTo(0,183);ctx.lineTo(400,183);ctx.stroke();
  sceneSprite('レイン',271,178,1.0,-1,t);
  if(bike){
   trackStoryImage(rozaBikeAtlas);
   if(rozaBikeAtlas.complete&&rozaBikeAtlas.naturalWidth===1536&&rozaBikeAtlas.naturalHeight===288){
    const ms=puppetMotion.matches?ROZA_BIKE_MS:Math.max(0,t-puppetStart),q=Math.max(0,Math.min(1,ms/850)),frame=ms<850?0:ms<1320?1:ms<1820?2:3;
    const x=-95+245*(1-Math.pow(1-q,2.6))+7*Math.max(0,Math.min(1,(ms-850)/470)),feet=178,k=124/240;
    ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(rozaBikeAtlas,frame*384,0,384,288,x-192*k,feet-274*k,384*k,288*k);ctx.restore();
    if(!puppetMotion.matches&&ms<1320){ctx.fillStyle='#b9a89950';for(let j=0;j<8;j++){ctx.fillRect(x-55-j*8,feet-4+(j%3)*2,13-j,2);}}
   }
  }else{
   const x=420-222*(1-Math.pow(1-p,3));sceneSprite('ロザ',110,180,1,1,t);sceneSprite('那由多',x,178-40*Math.sin(Math.PI*p),1,-1,t);
   ctx.fillStyle='#ef874c88';for(let j=0;j<8;j++){ctx.beginPath();ctx.arc(x+14+j*5,170+Math.sin(t/170+j)*14,3,0,Math.PI*2);ctx.fill();}
  }ctx.restore();return true;
 }
 function groundSound(row){
  if(!rainRoute||rainCueSeen.has(row)||!audible)return;
  if(row.includes('エンジン音が割り込んだ')){rainCueSeen.add(row);if(ac?.state==='running'){
   window.GedouStoryEffects.engine(ac,ac.destination);
  }}else if(row.includes('修行へ出ていた那由多が、戦線に戻った')){rainCueSeen.add(row);note(392,.22);note(523,.3,.12);note(659,.4,.25);}
 }
const frameStoryImages=new Set();let storyLoadingNav=null,rozaEndVisit=null;
function trackStoryImage(im){if(im)frameStoryImages.add(im);}
function finishStoryFrame(images){for(const im of images)frameStoryImages.add(im);const sceneFace=mode==='dialogue'&&[4,5].includes(state?.c)?(state.c===4?rozaJobPortrait(data[4].events[state.i]):null)??sceneRozaPortrait(data[state.c].events[state.i]):null;if(sceneFace)trackStoryImage(artworkImage(sceneFace));const active=mode==='dialogue',pending=active&&(art.dataset.picturePending==='true'||art.dataset.cutAssetPending==='true'||[...frameStoryImages].some(im=>!im.complete)),error=active&&(art.dataset.pictureError==='true'||[...frameStoryImages].some(im=>im.complete&&!im.naturalWidth));art.toggleAttribute('data-asset-loading',pending);art.toggleAttribute('data-asset-error',!pending&&error);const nav=$('nav');if(pending){if(nav&&!nav.inert){nav.inert=true;storyLoadingNav=nav;}puppetStart=performance.now();if(active&&state?.c===4&&line===gunDrawLine)drawGunStart=puppetStart;}
 else if(storyLoadingNav){storyLoadingNav.inert=false;storyLoadingNav=null;}
 const finale=active?patzeEndBeat(state.c,state.i):'';
 if(!pending&&finale==='exhausted'&&!patzeHummingStarted&&(puppetMotion.matches||performance.now()-puppetStart>=7400)){patzeHummingStarted=true;syncStoryAudio();}
 if(!pending&&finale==='light'&&!patzeHummingCut&&!puppetMotion.matches&&performance.now()-puppetStart>=1350){patzeHummingCut=true;syncStoryAudio();}
 if(finale==='exhausted'){
  const age=performance.now()-puppetStart,reduced=puppetMotion.matches,name=$('name'),say=$('say');
  const threat=reduced||age>=9600&&age<13200;
  const label=threat?'巨大な敵':'戦場',body=threat?'こいつ、不死身か？\nええい、粉微塵にしてやる！':age>=13200?'……':data[state.c].events[state.i].split('｜')[1];
  if(name&&name.textContent!==label)name.textContent=label;
  if(say&&say.textContent!==body){say.textContent=body;say.style.whiteSpace='pre-wrap';}
 }
 if(Object.hasOwn(PATZE_ANIM_MS,finale)){
  const advance=$('nav')?.querySelector('button:last-child');
  if(advance&&!puppetMotion.matches)advance.disabled=pending||performance.now()-puppetStart<PATZE_ANIM_MS[finale];
 }
 if(active&&state.c===13&&data[13].events[state.i]===kowloonLastStrikeLine){const next=$('nav')?.querySelector('button:last-child');if(next&&!puppetMotion.matches)next.disabled=pending||performance.now()-puppetStart<KOWLOON_STRIKE_MS;}
 const execDuration=active?executiveAftermathDuration(state.c,state.i):0;
 if(execDuration){const next=$('nav')?.querySelector('button:last-child');if(next&&!puppetMotion.matches)next.disabled=pending||performance.now()-puppetStart<execDuration;}
 const collapse=active?returnedMageBeat():'';
 if(collapse){const next=$('nav')?.querySelector('button:last-child'),elapsed=performance.now()-puppetStart;if(collapse==='fall'){if(next&&!puppetMotion.matches)next.disabled=pending||elapsed<MAGE_COLLAPSE_MS;}else{const chars=Array.from(MAGE_LAST_TEXT),n=pending?0:Math.min(chars.length,Math.max(0,Math.floor((elapsed-MAGE_LAST_DELAY)/MAGE_LAST_CHAR_MS)+1)),say=$('say'),text=chars.slice(0,n).join('');if(say&&say.textContent!==text)say.textContent=text;if(next)next.disabled=pending||n<chars.length;}}
 if(active&&rainRoute&&state.c===11&&data[11].events[state.i]?.includes('エンジン音が割り込んだ')){const next=$('nav')?.querySelector('button:last-child');if(next&&!puppetMotion.matches)next.disabled=pending||performance.now()-puppetStart<ROZA_BIKE_MS;}
 if(active&&activeRozaShoulderPat()){const next=$('nav')?.querySelector('button:last-child');if(next)next.disabled=pending||(!puppetMotion.matches&&performance.now()-puppetStart<ROZA_PAT_MS);}
 if(active&&activeKuren()){const age=performance.now()-puppetStart,next=$('nav')?.querySelector('button:last-child');if(!pending&&age>=1750&&!kurenAction.goodbye){kurenAction.goodbye=true;speaker='那由多';line='さようなら、ヘルオル……';const say=$('say');if(say)say.textContent=line;faceOf(speaker);}if(next)next.disabled=pending||age<KUREN_MS;}
 if(active&&patzeGlanceActive()){const next=$('nav')?.querySelector('button:last-child');if(next)next.disabled=pending||(!puppetMotion.matches&&performance.now()-puppetStart<1050);}
 if(active&&epilogueHistoryBeat()==='hildaBuzz'){const next=$('nav')?.querySelector('button:last-child');if(next&&!puppetMotion.matches)next.disabled=pending||performance.now()-puppetStart<HILDA_FAMILY_PLAY_MS;}
 if(active&&tamerRescueBeat()==='lift'){const next=$('nav')?.querySelector('button:last-child');if(next&&!puppetMotion.matches)next.disabled=pending||performance.now()-puppetStart<TAMER_RESCUE_MS;}
 const pebble=active?nanashiPebbleBeat():'';

 if(pebble==='sneak'||pebble==='throw'){
  const advance=$('nav')?.querySelector('button:last-child');
  if(advance&&!puppetMotion.matches)advance.disabled=pending||performance.now()-puppetStart<(pebble==='sneak'?NANA_SNEAK_MS:NANA_THROW_MS);
 }
 if(active&&state?.c===4&&data[4].events[state.i]===rozaJobHandshake){const next=$('nav')?.querySelector('button:last-child');if(next)next.disabled=pending||!puppetMotion.matches&&performance.now()-puppetStart<1400;}
 if(active&&state?.c===4&&data[4].events[state.i]===storyBeats.rozaEnd){
  if(pending&&rozaEndVisit)rozaEndVisit.start=null;
  const next=$('nav')?.querySelector('button:last-child');
  if(next)next.disabled=pending||rozaEndVisit?.start==null||performance.now()-rozaEndVisit.start<990;
 }
 if(active&&state?.c===4&&(line===gunDrawLine||rozaRetortLine()||warningExitLine()||streetEntranceLine()||streetJoinLine())){
  const advance=$('nav')?.querySelector('button:last-child');
  if(advance&&!puppetMotion.matches)advance.disabled=pending||performance.now()-(line===gunDrawLine?drawGunStart:puppetStart)<(line===gunDrawLine?DRAW_GUN_MS:warningExitLine()?WARNING_EXIT_MS:streetEntranceLine()?STREET_ENTRANCE_MS:streetJoinLine()?STREET_JOIN_MS:820);
 }
}
// Reset the canvas state when a scene changes or a draw fails (including a late image decode).
function resetStoryCanvas(){ctx.canvas.width=ctx.canvas.width;ctx.setTransform(3,0,0,3,0,0);}
let storyFrameErrorKey='';
function draw(t){
 requestAnimationFrame(draw);if(art.hidden)return;
 const module=window.GedouDedicatedDialogueCast;frameStoryImages.clear();module?.beginFrame();
 const transform=ctx.getTransform?.();
 if(transform&&(transform.a!==3||transform.b!==0||transform.c!==0||transform.d!==3||transform.e!==0||transform.f!==0))resetStoryCanvas();
 ctx.setTransform(3,0,0,3,0,0);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;ctx.shadowColor='transparent';
 ctx.clearRect(0,0,400,204);
 ctx.save();
 let failed=false;
 try{
  ctx.imageSmoothingEnabled=true;const localBg=localStoryBackground(),roadScene=azureRoadSkyActive(),horizon=returnHorizonScene(),pan=localBg||horizon?0:streetPanAt(t),sky=localBg||(horizon?returnHorizonArt:roadScene?azureRoadSky():cinematicSky(!!night));
  if((localBg||roadScene||horizon)&&(!sky.complete||!sky.naturalWidth)){trackStoryImage(sky);return;}
  ctx.drawImage(sky,-pan,0,400,204);
  if(pan>0){ctx.save();try{ctx.translate(800-pan,0);ctx.scale(-1,1);ctx.drawImage(sky,0,0,400,204);}finally{ctx.restore();}}
  let seed=91;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  if(!localBg)for(let j=0;j<48;j++){const x=(rand()*420+t*(.001+rand()*.006))%420-10,y=190-(rand()*140+t*.005)%140,r=.25+rand()*.8;ctx.fillStyle=j%3?'#ffc9919a':'#ffeed0c4';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
  if(mode==='opening-montage'&&silentOpening?.draw(ctx,t))return;
  if(reordered&&mode==='dialogue'&&state?.c===4&&data[4].events[state.i]===storyBeats.rozaEnd){
   const cast=window.GedouDedicatedDialogueCast;
    const rozaX=125,mageX=272,feet=174,dogArt=window.GedouKoroArt;
    if(!cast?.draw(ctx,'ロザ',rozaX,feet,111,130,{time:t,chapter:4,facing:'W',reduced:puppetMotion.matches}))sceneSprite('ロザ',rozaX,feet,1,-1,t);
    if(!cast?.draw(ctx,'メイジ',mageX,feet,114,143,{time:t,chapter:4,facing:'W',reduced:puppetMotion.matches}))sceneSprite('メイジ',mageX,feet,1.15,-1,t);
    trackStoryImage(dogArt?.prepare?.());
    if(!rozaEndVisit||rozaEndVisit.epoch!==directionEpoch)rozaEndVisit={epoch:directionEpoch,start:null,barked:false};
    if(rozaEndVisit.start==null&&$('say')?.textContent===line&&!art.hasAttribute('data-asset-loading'))rozaEndVisit.start=t;
    const age=rozaEndVisit.start==null?-1:Math.max(0,t-rozaEndVisit.start),barkAt=480,barking=age>=barkAt&&age<barkAt+230;
    const hop=puppetMotion.matches?0:age>=barkAt&&age<barkAt+330?Math.sin(Math.PI*(age-barkAt)/330)*7:0;
    const dogFeet=49-hop;
    dogArt?.draw(ctx,rozaX+1,dogFeet,27,{direction:'E',happy:age>=barkAt,barking});
    if(barking&&!puppetMotion.matches){ctx.save();ctx.strokeStyle='#ffe4ac';ctx.lineWidth=1.5;ctx.lineCap='round';for(const [x,y,X,Y] of [[rozaX+20,dogFeet-21,rozaX+26,dogFeet-25],[rozaX+23,dogFeet-15,rozaX+30,dogFeet-15]]){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();}ctx.restore();}
    if(age>=barkAt&&!rozaEndVisit.barked){rozaEndVisit.barked=true;if(audible&&ac?.state==='running')window.GedouStoryEffects?.koroBark?.(ac,ac.destination);}
    return;
  }
  if(!paintGroundArrival(t)&&!paintRescueCut(t))cast(t);
 }catch(e){
  failed=true;resetStoryCanvas();const key=String(state?.c)+'.'+String(state?.i)+'|'+String(e);
  if(storyFrameErrorKey!==key){storyFrameErrorKey=key;console.warn('Story canvas frame recovered:',e);}
 }finally{
  if(!failed)ctx.restore();
  finishStoryFrame(module?.endFrame()||[]);
  if(failed)art.setAttribute('data-asset-loading','');
 }
}
requestAnimationFrame(draw)
const key='gedou.shakudo.story.1.7.v1.6.54'+(selectedScenario&&!draftMode?'.project.'+(authorBundle?.id||'installed'):'');
let state,preview=false,line='',speaker='',memoryOnly=false,drawGunStart=0;
let badEndingWindEnabled=false,hundredThemePaused=false,rozaJoinThemePaused=false,defeatMovieCleanup=null;
function rozaJoinBattleActive(){return mode==='play'&&state?.c===4&&/^!追手｜[^｜]+｜メイジ,ロザ｜/.test(data[4]?.events[state.i]||'');}
// One parent-owned playback across the hundred-shadow field, nearby battle and six-executive encounter. Keep the intervening memory and anchor exploration cues; restart when survival becomes impossible.
function hundredThemeActive(){if(rainRoute||!state||!(['dialogue','play'].includes(mode)||mode==='end'&&state.c===12&&!trialMode))return false;const rows=data[state.c]?.events||[],row=rows[state.i]||'';if(state.c===12){const cut=rows.findIndex(x=>/^任務｜(?:生還|生存)不可能。?$/.test(x));return cut>=0&&state.i>=cut;}if(state.c===13){const six=rows.findIndex(x=>x.startsWith('!六幹部｜')&&x.endsWith('｜six'));return six>=0&&state.i<=six;}return false;}

// Carry the very same wind across the two wasteland maps and intervening lines.
function horizonWindActive(){if(!['dialogue','play'].includes(mode)||state?.c!==14)return false;const rows=data[14]?.events||[],start=rows.findIndex(x=>x.startsWith('@帰還・荒野｜メイジ｜')),end=rows.findIndex((x,i)=>i>start&&x.startsWith('荒野｜砂の上に横たわるメイジの傍らに'));return start>=0&&end>start&&state.i>=start&&state.i<end;}
let directionTimer=null,directionEpoch=0,travelReturn=null,revisitMode=false;
// Device-local read-history. The current save, editor and trial state are never used as storage.
let readHistory=null,readSkipper=null,readSkipCurrent=null;
try{const api=window.GedouReadSkip;if(api){let storage=null;try{storage=localStorage;}catch{}readHistory=api.createHistory(storage,{qa:finaleParams.get('qa')==='1'});readSkipper=api.createController({history:readHistory});}}catch(error){console.warn('Read-skip unavailable',error);}
const mainReadMode=()=>!!readSkipper&&!trialMode&&!draftMode&&!authorMode&&!preview&&!revisitMode&&!!state&&!state.complete&&(fullRun||rainRoute);
const readDialogueNames=new Set(['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','アンジェ','メイ','コロ','ジオ','リリ','ニナ','リタ','ヘルオル','タチバナ','ナナシ','カクリ','空絶のカクリ','ジェド','ウェイン','クロイツ','シス','ヒルダ','タトール','アルゲノン','テイマー','ネームレス','バルバラッド','男A','男B','追手','監視兵','サイボーグ']);
function stopReadSkip(){readSkipper?.stop();updateReadSkipButton();}
function updateReadSkipButton(){
 const q=readSkipCurrent;if(!q?.button?.isConnected)return;
 const known=!!q.key&&readHistory?.has(q.key),on=!!readSkipper?.active;
 q.button.textContent='既読スキップ '+(on?'ON':'OFF');q.button.setAttribute('aria-pressed',String(on));
 const why=q.canSkip?(known?'既読の会話を連続で送る（F8）':'未読のため自動スキップしません'):q.key?'重要な進行のため自動停止':'会話以外の進行・演出は手動で確認します';
 q.button.title=why;q.button.setAttribute('aria-label',q.button.textContent+'。'+why);
 q.button.disabled=!on&&(!known||!q.canSkip);
}
function readDialogueSafe(c,l,advance,nav){
 if(!advance||!readDialogueNames.has(l.split('｜',1)[0])||c.id<=0||c.id>=12||advance.disabled)return false;
 // Buttons with custom actions, optional subevents and all dramatic cuts must remain interactive.
 if([...nav.querySelectorAll('button')].some(x=>x!==advance&&x.textContent!=='前の台詞'))return false;
 if(l===oilRainHalf||l===ROZA_SHOULDER_ROW||l==='ロザ｜よし、俺がとってやる'||l==='レイン｜あの日も、私をかばってくれた。\n……大切な人だったわ。')return false;
 if(c.id===4&&(evacBeats.has(l)||streetReflectionRow(l)||homeRaidOrderRow()||l===streetWarning||l===streetSurrender||l===storyBeats.rozaRain||l===storyBeats.rozaEnd||gunHoldLine()||rozaRetortLine()||warningExitLine()||streetEntranceLine()||streetJoinLine()))return false;
 if(c.id===5&&([nayutaIntroIdentify,nayutaIntroRainReply,nayutaIntroName,nayutaIntroRoza,nayutaIntroDemand,nayutaIntroSurprise,nayutaIntroExtra,jessicaWomanLine].includes(l)||jessicaComedyRows.includes(l)||l===rozaNeckLine))return false;
 if(c.id===6&&(nanashiStompLeadRows.has(l)||l===hellorBarrierReplyRow||nanashiPebbleBeat()))return false;
 if(c.id===7&&kanzashiRows.some(row=>row[0]===l))return false;
 if(c.id===10&&patzeEndBeat(c.id,state.i))return false;
 if(c.id===11&&(groundAfterRozaRows.includes(l)||nayutaFarewellRows.some(row=>Array.isArray(row)?row[0]===l:row===l)))return false;
 return true;
}
function mountReadSkip(c,l,name,say,nav,advance,markable){
 if(!mainReadMode()){stopReadSkip();return;}
 const d=currentDirection(),epoch=directionEpoch,index=state.i,chapter=state.c;
 const key=markable&&!d.visualOnly&&say.textContent.trim()?window.GedouReadSkip.readKey({data,chapter:c,index,route:routePart(),speaker:name.hidden?'':storyMemoryText(name.textContent),text:storyMemoryText(say.textContent),choices:state.choice}):null;
 const next=c.events[routeNext(routePart(),c.id,index+1)]||'';
 const directionOrdinary=!d.before&&!d.after&&!d.speed&&!d.visualOnly&&(d.effect??'none')==='none'&&(d.se??'none')==='none'&&(d.camera??'normal')==='normal'&&(d.bgm??'auto')==='auto'&&(d.picture??'auto')==='auto'&&!d.bgmHold&&!d.pictureHold;
 const canSkip=!!key&&directionOrdinary&&!!next&&!('@!?+%'.includes(next[0]))&&!advance.disabled;
 const button=document.createElement('button');button.id='read-skip-toggle';button.type='button';ui.firstElementChild?.firstElementChild?.append(button);
 const ready=()=>mainReadMode()&&mode==='dialogue'&&state.c===chapter&&state.i===index&&directionEpoch===epoch&&advance?.isConnected&&!advance.disabled&&!nav.inert&&!document.hidden&&!document.querySelector('dialog[open]')&&!art.dataset.cutAssetPending;
 const q={key,canSkip,button,ready,advance};readSkipCurrent=q;
 const schedule=()=>readSkipper.queue({id:key,eligible:canSkip,ready,advance:()=>advance.click(),onStop:updateReadSkipButton});
 button.onclick=()=>{if(readSkipper.active){stopReadSkip();return;}if(!ready()||!readSkipper.start(key,canSkip)){updateReadSkipButton();return;}updateReadSkipButton();schedule();};
 if(advance&&key){
  const original=advance.onclick;
  advance.onclick=event=>{
   const automatic=readSkipper.automated;
   if(automatic&&!ready()){stopReadSkip();return;}
   if(!automatic){if(ready())readHistory.mark(key);stopReadSkip();}
   // Automatic advancement uses exactly the ordinary next-event action, without rapid click beeps.
   if(automatic&&canSkip)forward();else original?.call(advance,event);
  };
 }
 if(!canSkip||!readHistory.has(key))readSkipper.stop();
 updateReadSkipButton();if(readSkipper.active)schedule();
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopReadSkip();});
window.addEventListener('blur',stopReadSkip);
document.addEventListener('keydown',event=>{if(event.key==='F8'&&!event.repeat&&readSkipCurrent?.button?.isConnected){event.preventDefault();if(readSkipper?.active)stopReadSkip();else if(!readSkipCurrent.button.disabled)readSkipCurrent.button.click();}},true);

// Non-destructive exit menu for formal story screens.
const formalExitMenu=()=>!trialMode&&!draftMode&&!authorMode;
const quitMenu=$('story-game-menu'),quitWarning=$('story-quit-warning');
let quitResume=null,quitPending=false;
function holdQuitMenu(){if(quitResume===null){stopReadSkip();quitResume=window.shakudo?.pauseForQuit?.()||(()=>{});}}
function releaseQuitMenu(){if(quitPending||quitMenu?.open||quitWarning?.open)return;const resume=quitResume;quitResume=null;resume?.();}
function openStoryMenu(){if(!formalExitMenu())return false;if(!quitMenu||!quitWarning)return requestStoryQuit();holdQuitMenu();$('story-quit-context').hidden=!(travelReturn!==null||revisitMode);if(!quitMenu.open&&!quitWarning.open)quitMenu.showModal();return true;}
function requestStoryQuit(){if(!formalExitMenu())return false;if(!quitWarning){if(confirm('ゲームを終えてトップへ戻りますか？\n保存されていない進行は失われることがあります。既存のセーブデータは削除されません。'))finishStoryQuit();return true;}holdQuitMenu();if(quitMenu?.open)quitMenu.close();if(!quitWarning.open)quitWarning.showModal();return true;}
function finishStoryQuit(){quitPending=true;finishRainMusic();const u=new URL('../../',location.href);if(finaleParams.get('qa')==='1')u.searchParams.set('qa','1');location.assign(u.href);}
if(quitMenu&&quitWarning){
$('story-menu-close').onclick=()=>quitMenu.close();
$('story-quit-request').onclick=requestStoryQuit;
$('story-quit-context').onclick=()=>{quitMenu.close();leaveTravel();};
$('story-quit-cancel').onclick=()=>quitWarning.close();
$('story-quit-confirm').onclick=finishStoryQuit;
quitMenu.addEventListener('close',releaseQuitMenu);quitWarning.addEventListener('close',releaseQuitMenu);
}
if(formalExitMenu())window.GedouGameExit={request:requestStoryQuit};
const currentDirection=()=>mode==='dialogue'?data[state?.c]?.directions?.[state?.i]??window.GedouDirection.defaults:window.GedouDirection.defaults;
const resolvedMedia=key=>mode==='dialogue'?window.GedouDirection.resolve(data[state?.c]?.directions??[],state?.i??0,key):window.GedouDirection.defaults;
function patzeApproachField(){return mode==='play'&&state?.c===10&&data[10].events[state.i]?.startsWith('@増援の発生源へ｜パッツェ｜');}
function selectedMusic(){if(umiCodaActive())return {cue:null,volume:0};if(mode==='bad-ending')return badEndingWindEnabled?{cue:'badEndingWind',volume:.72}:{cue:null,volume:0};
 // Use the author's own humming melody, not a quotation from any other song.
 if(patzeApproachField()||mode==='dialogue'&&state?.c===10&&['smile','light'].includes(patzeEndBeat(10,state.i))||mode==='dialogue'&&state?.c===10&&patzeEndBeat(10,state.i)==='exhausted'&&patzeHummingStarted){
  const d=resolvedMedia('bgm');return {cue:d.bgm==='mute'||patzeHummingCut?null:'humming',volume:d.volume/100};
 }
 // The morning after the ground battle: warmth, not the battle's victory cue.
 if(rainRoute&&mode==='dialogue'&&state?.c===11){
  const rows=data[11].events,first=rows.indexOf(groundAfterRozaRows[0]),last=rows.indexOf(groundAfterRozaRows.at(-1));
  if(first>=0&&last>=first&&state.i>=first&&state.i<=last){const d=resolvedMedia('bgm');return {cue:d.bgm==='mute'?null:'warmth',volume:d.volume/100};}
 }if(horizonWindActive())return {cue:'horizonWind',volume:.75};if(rozaJoinBattleActive())return {cue:'rozaHero',volume:resolvedMedia('bgm').volume/100};if(hundredThemeActive()&&(mode==='play'||mode==='end'||resolvedMedia('bgm').bgm==='auto'))return {cue:'hundredShadows',volume:.72};if(rainRoute&&state?.c===11&&state.i>=startGround())return {cue:null,volume:0};if(mode==='opening-montage')return {cue:null,volume:0};const d=resolvedMedia('bgm'), chapter=state?.c??0;
 const authorCue=d.bgm==='authorLab'||d.bgm==='authorFast';
 const defaultCue=d.bgm==='auto'||(mode==='dialogue'&&chapter===1&&authorCue);
 // Character themes are confined to exact authored dialogue windows. Overrides/mute still take priority.
 if(mode==='dialogue'&&defaultCue){
  const rows=data[chapter]?.events||[],span=(a,b,inclusive=true)=>{const x=rows.indexOf(a),y=rows.indexOf(b);return x>=0&&y>=x&&state.i>=x&&(inclusive?state.i<=y:state.i<y);};
  if(chapter===6&&span('円卓の間｜ヘルオルが那由多に向けて発砲した。','ロザ｜煙幕ゥ！',false))return {cue:'rainRescue',volume:d.volume/100};
  if(chapter===4&&span('ロザ｜こっちだ！　早く逃げろ！','ロザ｜ほとんどあいつ一人で戦ってたケド……')||chapter===6&&span('ロザ｜煙幕ゥ！','メイジ｜一旦引くぞ。追いつかれたら、私が止める。'))return {cue:'rozaHero',volume:d.volume/100};
 }
 // Chapter 7's festival starts only after the discrimination exchange, then returns
 // to the ordinary chapter music at the next dated scene. Text anchors survive row insertions.
 if(mode==='dialogue'&&chapter===7&&defaultCue){
  const rows=data[7].events,first=rows.indexOf('時系列｜那由多が戻った後　／　夏祭り'),last=rows.indexOf('時系列｜別の日　／　道中');
  if(first>=0&&last>first&&state.i>=first&&state.i<last)return {cue:'festival',volume:d.volume/100};
 }
 return {cue:d.bgm==='mute'?null:defaultCue?window.GedouStoryMusic.cueFor(mode,chapter,state?.i??0):d.bgm,volume:d.volume/100};}
// Composition root: browser/legacy adapter bindings, never accessed by typed domain systems.
const gameDirector=GedouCore.createGame({
 host:{mount(frame,bridge,url){window.shakudo=bridge;if(formalExitMenu())bridge.storyQuit=requestStoryQuit;
  if(String(url).includes('field-story-fit.html')){
   const nav=$('game');bridge.fieldNavigation={
    exitLabel:trialMode?'試遊一覧':revisitMode?'探索を終えて戻る':'ゲームを終えてトップへ',quit:formalExitMenu()&&revisitMode?requestStoryQuit:null,worldAvailable:!$('travel-field').hidden,
    ready(){if(window.shakudo===bridge)nav.dataset.fieldNav='menu';},
    parentPaused(){return !!document.querySelector('dialog[open]');},
    exit(){if(window.shakudo!==bridge)return;if(trialMode)trialMenu();else if(revisitMode)leaveTravel();else requestStoryQuit();},
    world(){if(window.shakudo===bridge&&!$('travel-field').hidden)$('travel-field').click();}
   };
  }
  frame.src=url;$('host').append(frame)},unmount(){delete $('game').dataset.fieldNav;window.shakudo=null;$('host').replaceChildren()}},
 assets:{
  scene(request){const e=request.event,t=Date.now(),draft=draftMode?'&draft=1':'';if(request.kind==='field'){const runway=!request.revisit&&request.chapter===11&&e[0]==='滑走路・加速'&&e[1]==='メイジ',patzeWalkField=!request.revisit&&request.chapter===10&&e[0]==='増援の発生源へ';return '../v2.1/field-story-fit.html?'+(runway?'runway=2&':'')+(runway?'rev=recovery0103':patzeWalkField?'rev=recovery0103':'rev=recovery0103')+'&fieldRev=recovery0103&t='+t+draft}return '../v2.1/two-part-encounter.html?grid=1&rev=recovery0103&cageBoost=1&cageHard=1&hellorRematch=1&hellorFirst=1&rozaFast=1&nayutaBoost=1&motion4=1'+(rainRoute&&request.chapter===11?'&rainFinale=1':'')+(new URLSearchParams(location.search).get('graphics')==='legacy'?'&graphics=legacy':'')+(new URLSearchParams(location.search).get('rushArt')==='legacy'?'&rushArt=legacy':'')+'&t='+t+draft},
  picture:id=>id==='awakening'?new URL('../v2.1/story-assets/awakening-bed.webp?v=soft1225',document.baseURI).href:['table','farewell','portrait','birth'].includes(id)?new URL('../v2.1/rain-bun/recall-'+id+'.webp?v=1226',document.baseURI).href:window.GedouDirection.pictureURL(id),
  character:(name,expression,kind,context)=>artworkFor(name,expression,kind,context),
  portrait:(name,expression)=>portraitUrl(name,expression),
  standing:(name,expression)=>standingUrl(name,expression),
  fieldFrame:(name,direction)=>fieldFrameUrl(name,direction)
 },
 audio:{update:(cue,enabled,volume)=>storyMusic?.update(cue,enabled,volume),retry:()=>storyMusic?.retry(),pause:()=>storyMusic?.pause()},
 storage:{getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)},
 migrate:value=>migrateTimelineSave(value,data),validate:valid
});
const expressionForScene=(name,text)=>{const e=currentDirection().expression;return e==='auto'?expressionForDialogue(name,text):e;};
const gunDrawLine='レインは銃を取り出した。';
const rozaRescueApology=text=>state?.c===4&&text.startsWith('ごめんなさい……私たちのせいね。\nラボに居住区があるから、');
const koroRescueBeat=()=>state?.c===4&&(line==='何故避けなかった？'||line==='ワン！'&&speaker==='コロ'||line==='……犬を庇ったのか……'||data[4].events[state.i]===rainKoroCheck||(line==='……'&&speaker==='レイン'&&data[4].events[state.i-1]===rainKoroCheck)||line==='明日からどうしよう……'||rozaRescueApology(line)||line==='ああ、すみません……'&&speaker==='ロザ');
const rainApologyFace=window.GedouPortraitStudio?.spec('rain-bun-sad','レイン')||{src:new URL('../v1.6.54/story-assets/rain-awake-tearful.webp',document.baseURI).href,width:352,height:352,x:0,y:0,w:352,h:352,transparent:true};
const gunHoldLine=()=>state?.c===4&&(line===gunDrawLine||data[4].events[state.i]===streetWarning||data[4].events[state.i]===streetSurrender);
const num=n=>String(n).padStart(2,'0')
function valid(s){return s&&Number.isInteger(s.c)&&data[s.c]&&Number.isInteger(s.i)&&s.i>=0&&s.i<=data[s.c].events.length&&Array.isArray(s.lost)}
function read(){try{return gate.read(localStorage)}catch{return null}}
// Cumulative foreground story play time, independent of scene indices and branch saves.
let playClockAt=performance.now(),playClockActive=false,playClockPending=0;
function liveSaveAllowed(){
 if(gate.sessionCurrent(localStorage))return true;
 const text='別のタブで標準セーブが切り替わったため、この画面での保存を停止しました。表題から開き直してください。';
 const status=$('save');if(status)status.textContent=text;
 if(!$('save-conflict-notice')){
  const box=document.createElement('div'),close=document.createElement('button');box.id='save-conflict-notice';box.setAttribute('role','alert');
  box.style.cssText='position:fixed;z-index:2147483647;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);width:min(96%,650px);padding:12px;border:2px solid #ff7474;border-radius:9px;background:#351d20;color:#fff;box-shadow:0 4px 24px #000;display:flex;gap:12px;align-items:center;font:700 14px/1.5 system-ui';
  close.textContent='表題へ';close.style.cssText='flex:none;min-height:44px';close.onclick=rainTitle;box.append(document.createTextNode(text),close);document.body.append(box);
 }
 return false;
}
window.addEventListener('storage',e=>{if(!trialMode&&(fullRun||rainRoute)&&(e.key===gate.SAVE||e.key===null)&&!gate.sessionCurrent(localStorage))liveSaveAllowed();});
function isTimedPlay(){return !formalSaveSession&&!document.getElementById('gedou-manual-save-dialog')?.open&&!trialMode&&!draftMode&&!!state&&!state.complete&&(fullRun||rainRoute)&&!document.hidden&&!['title','list','pick','tools','trial-list','trial-pick','gallery'].includes(mode);}
function playClockTick(force=false){
 const now=performance.now(),delta=Math.max(0,Math.min(30000,now-playClockAt));playClockAt=now;
 if(playClockActive)playClockPending+=delta;playClockActive=isTimedPlay();
 if(force||playClockPending>=10000){const ms=Math.floor(playClockPending);if(ms>0){if(!gate.sessionCurrent(localStorage)){playClockPending=0;playClockActive=false;return;}if(gate.addPlayTime(localStorage,ms))playClockPending-=ms;}}
}
setInterval(()=>playClockTick(false),1000);
document.addEventListener('visibilitychange',()=>playClockTick(true));
window.addEventListener('pagehide',()=>playClockTick(true));
function claimYardPlayTime(token){if(!token)return;try{const key='gedou.shakudo.playtime.prologue.'+token,ms=Number(sessionStorage.getItem(key)||0);if(Number.isSafeInteger(ms)&&ms>0&&gate.addPlayTime(localStorage,ms))sessionStorage.removeItem(key);}catch{}}
let manualFieldAllowed=false,formalSaveSession=null;
function syncManualSaveButtons(){for(const id of ['manual-save','manual-save-field']){const b=$(id);if(b)b.hidden=true;}}
function openToriiSave(bridge,request){
 const allowed=()=>!trialMode&&!draftMode&&!authorMode&&!!state&&(fullRun||rainRoute)&&liveSaveAllowed()&&mode==='play'&&manualFieldAllowed&&window.shakudo===bridge&&bridge.fieldSaveAllowed===true&&!!request?.canSave?.();
 if(!allowed()||formalSaveSession||typeof request.open!=='function'||typeof request.prepare!=='function')return false;
 playClockTick(true);formalSaveSession=request;
 const close=()=>{if(formalSaveSession===request)formalSaveSession=null;request.onClose?.();};
 const beforeSave=()=>{
  if(!allowed()||request.prepare()===false)return false;
  if(!bridge.revisit){if(!save())return false;const rec=gate.record(localStorage),p=rainRoute?rec.rainProgress:rec.progress;return !!p&&p.slot===state.slot&&p.c===state.c&&p.i===state.i&&p.point===state.point;}
  const place=revisitPlaces().find(p=>p.c===bridge.c&&p.i===bridge.i&&p.name===bridge.event[0]),pos=request.captureRevisit?.();
  if(!place||!pos)return false;
  const next={...state,revisitLocation:{...pos,c:place.c,i:place.i,name:place.name}};
  const valid=gate.validateRecord({...gate.record(localStorage),[rainRoute?'rainProgress':'progress']:next}),p=valid?.[rainRoute?'rainProgress':'progress'];
  if(!p?.revisitLocation?.mapFingerprint)return false;
  const previous=state.revisitLocation;state.revisitLocation=p.revisitLocation;const written=save();
  const saved=gate.record(localStorage)[rainRoute?'rainProgress':'progress'];
  if(written&&saved?.slot===state.slot&&saved.c===state.c&&saved.i===state.i&&saved.point===state.point&&JSON.stringify(saved.revisitLocation)===JSON.stringify(state.revisitLocation))return true;
  if(previous)state.revisitLocation=previous;else delete state.revisitLocation;return false;
 };
 const liveSnapshot=()=>{
  if(!allowed())return null;
  const field=request.captureLiveField?.(),record=gate.record(localStorage),next={...state};
  if(bridge.revisit){const place=revisitPlaces().find(p=>p.c===bridge.c&&p.i===bridge.i&&p.name===bridge.event[0]),pos=request.captureRevisit?.();if(!place||!pos)return null;next.revisitLocation={...pos,c:place.c,i:place.i,name:place.name};}
  else if(Number.isInteger(field?.cursor))next.point=field.cursor;
  const clean=gate.validateRecord({...record,[rainRoute?'rainProgress':'progress']:next});if(!clean)return null;
  const fields=window.GedouManualSaves?.snapshot(gate,localStorage)?.manualFields||[];
  if(!bridge.revisit&&field?.prefix&&field.raw){const index=fields.findIndex(x=>x.prefix===field.prefix&&x.slot===state.slot);const row={prefix:field.prefix,slot:state.slot,raw:field.raw};if(index>=0)fields[index]=row;else fields.push(row);}
  return {...clean,manualFields:fields};
 };
 const ok=request.open({gate,storage:localStorage,mode:'save',route:rainRoute?'rain':'mage',isAllowed:allowed,beforeSave,liveSnapshot,describe:()=>({...request.describe?.(),chapter:routeDisplay(rainRoute?'rain':'mage',state.c)?.title||data[state.c]?.title||''}),chapterLabel:(p,part)=>routeDisplay(part,p.c)?.title||data[p.c]?.title||'第'+p.c+'章',onDone:index=>{$('save').textContent='トリイ・FILE '+String(index).padStart(2,'0')+' 保存済み';},onClose:close});
 if(!ok)close();return !!ok;
}
function brokenToriiRecording(chapter,index,rows){
 if(chapter!==9||!Array.isArray(rows))return null;
 const begin=rows.findIndex(row=>row.startsWith('+記録を開始｜シントーシュライン'));
 const end=rows.findIndex((row,i)=>i>begin&&row.startsWith('端末｜接続断。今回の記録に失敗'));
 if(begin<0||end<begin||index<begin||index>end)return null;
 return index===end?'今回の記録に失敗しました（以前の記録は保持）':'記録中…';
}
function save(){
 if(!trialMode&&(fullRun||rainRoute)&&!liveSaveAllowed())return false;
 // This story event depicts an interrupted recording, not a real overwrite.
 // Keep the last canonical checkpoint and all named save slots untouched until the next ordinary scene.
 const interrupted=!trialMode&&!draftMode&&!preview&&(fullRun||rainRoute)&&brokenToriiRecording(state?.c,state?.i,data[state?.c]?.events);
 if(interrupted){$('save').textContent=interrupted;return false;}
 if(state&&window.GedouInventory?.withScarf)state.inventory=window.GedouInventory.withScarf(state.inventory,state.c>=1&&!mageBeforeScarf(data[state.c],state.i),window.GedouInventory.scarfMemoryLost(state));
 if(state?.slot&&window.GedouRpgGrowth)state.growth=window.GedouRpgGrowth.read(trialMode?null:localStorage,state.slot,state.growth);
 if(!trialMode)playClockTick(true);
 if(trialMode){$('save').textContent='試遊中・セーブなし';return;}
 if(rainRoute){state.timelineRev=TIMELINE_REV;try{const saved=gate.saveRain(localStorage,state);$('save').textContent=saved?'第二部・一時記録済み':'保存不可';return saved;}catch{$('save').textContent='保存不可';return false;}}
 if(preview||draftMode||!fullRun){$('save').textContent='本編の記録は変わりません';return;}
 state.timelineRev=TIMELINE_REV;
 try{
  const saved=gate.save(localStorage,state);$('save').textContent=saved?'一時記録済み（正式保存は鳥居へ）':'保存不可';
  // A new-game launch token is deliberately single-use. Once its initial save is durable,
  // reload/back-forward must reopen Continue instead of trying the consumed token again.
  if(saved&&finaleParams.has('run')){try{const url=new URL(location.href);url.searchParams.delete('run');url.searchParams.set('continue','1');history.replaceState(null,'',url.href);finaleParams.delete('run');}catch(error){console.warn('Continue URL',error);}}
  return saved;
 }catch{$('save').textContent='保存不可';return false;}
}
function btn(text,fn,gold=false){const b=document.createElement('button');b.textContent=text;if(gold)b.className='gold';b.onclick=()=>{note(330,.08);fn()};return b}
function compactSceneSkip(button,label='演出をスキップ'){button.textContent='SKIP';button.setAttribute('aria-label',label);button.title=label;Object.assign(button.style,{minWidth:'48px',width:'auto',maxWidth:'70px',minHeight:'32px',height:'32px',padding:'3px 9px',font:'700 11px/1 system-ui,sans-serif',flex:'0 0 auto',display:'block',marginInlineStart:'auto',alignSelf:'flex-end'});return button;}
function archiveEntry(id=''){const b=btn('蔵書室へ寄る',async()=>{b.disabled=true;try{const m=await import(new URL('./archive-subevent.js?v=1',location.href).href);if(b.isConnected)m.openArchive({returnFocus:b});}catch(error){console.warn('Archive',error);b.textContent='蔵書室（再試行）';}finally{b.disabled=false;}});if(id)b.id=id;return b;}

// Coordinates in the uncropped illustration, measured in its preview space.
const faces={
 メイジ:['party',960,190,61,100,'#ef9364'],
 レイン:['party',960,799,110,154,'#79baff'],
 ロザ:['party',960,388,126,153,'#bdada3'],
 那由多:['party',960,218,355,160,'#ff7461'],
 パッツェ:['patze',960,378,135,246,'#bfb5ff'],
 ジェシカ:['awakening',768,392,67,134,'#fd855d'],
 アンジェ:['awakening',768,571,239,164,'#b3dbd9'],
 ヘルオル:['hellor',574,334,136,305,'#ff9c66'],
 アルゲノン:['orbit',960,310,258,178,'#c2a0ff'],
 メイ:['awakening',768,650,481,124,'#83d5ff']
};
const moods={
 メイジ:{smile:['table',960,203,201,148],surprise:['awakening',768,141,391,232],anger:['duel',768,350,395,126],sad:['farewell',768,149,280,143],pain:['awakening',768,141,391,232]},
 レイン:{smile:['table',960,418,155,165],sad:['birth',768,506,360,220],surprise:['awakening',768,307,350,208]},
 ロザ:{smile:['table',960,710,251,156],sad:['farewell',768,400,235,150]},
 那由多:{smile:['table',960,842,413,194],sad:['party',960,218,355,160]},
 パッツェ:{surprise:['birth',768,340,374,157],sad:['birth',768,340,374,157]},
 アルゲノン:{anger:['duel',768,557,196,172]}
};
function actualFace(name,expression='neutral'){
 const f=faces[name];if(!f)return null;const v=moods[name]?.[expression];return v?[...v,f[5]]:f;
}
const originalScenes={
 '1.3':['awakening','医療ベッドで目覚めるメイジと傍らのレイン'],
 '6.5':['hellor','ヘルオル'],
 '8.24':['birth','パッツェの誕生'],
 '10.18':['light','戦場を覆う光'],
 '11.10':['farewell','別れを前にした三人'],
 '12.2':['table','四人の食卓'],
 '13.4':['orbit','アルゲノンと十二の球体'],
 '14.5':['portrait','青い髪の女性の肖像画']
}
const scenes={};for(const c of data){for(const [k,v] of Object.entries(originalScenes)){const [ch,i]=k.split('.').map(Number);if(ch===c.id)scenes[ch+'.'+c.origin.indexOf(i)]=v;}}
// Awakening picture remains on screen through the whole bedside exchange, not just one line.
{const c=data[1],end=c.events.findIndex(e=>e.startsWith('@ラボ・歩行試験｜'));for(let i=1;i<end;i++)scenes['1.'+i]=['awakening','医療ベッドで目覚めるメイジと傍らのレイン'];}
// Decode the bedside picture while the title/wordless montage is playing.
const awakeBedPicture=new Image();
awakeBedPicture.decoding='async';
let awakeBedStatus='pending',awakeBedWaited=false,awakeBedGate=null;
const awakeBedReady=new Promise(resolve=>{
 const settle=async()=>{
  if(!awakeBedPicture.naturalWidth){awakeBedStatus='failed';resolve();return;}
  try{await awakeBedPicture.decode?.();}catch{}
  awakeBedStatus='ready';resolve();
 };
 awakeBedPicture.addEventListener('load',settle,{once:true});
 awakeBedPicture.addEventListener('error',settle,{once:true});
 awakeBedPicture.src=gameDirector.dialogue.picture('awakening');
 if(awakeBedPicture.complete)settle();
});
function awakeBedApplies(){
 if(state?.c!==1||state.i===0||scenes['1.'+state.i]?.[0]!=='awakening')return false;
 const d=window.GedouDirection.resolve(data[1].directions??[],state.i,'picture');
 return d.picture==='auto';
}
function cancelAwakeBedGate(){
 const g=awakeBedGate;if(!g)return;
 awakeBedGate=null;
 clearTimeout(g.timer);g.note?.remove();
 if(g.nav){g.nav.inert=false;g.nav.removeAttribute('aria-busy');}
}
function waitForAwakeBed(){
 if(!awakeBedApplies()||awakeBedStatus!=='pending'||awakeBedWaited)return false;
 if(awakeBedGate)return true;
 const nav=$('nav'),g=awakeBedGate={index:state.i,epoch:directionEpoch,nav};
 if(nav){nav.inert=true;nav.setAttribute('aria-busy','true');}
 g.note=document.createElement('small');g.note.setAttribute('role','status');
 g.note.textContent='療養室の一枚絵を読み込み中…';
 (nav?.parentNode??ui.firstElementChild)?.append(g.note);
 const proceed=()=>{
  if(awakeBedGate!==g)return;
  awakeBedWaited=true;cancelAwakeBedGate();
  if(state.c===1&&state.i===g.index&&directionEpoch===g.epoch)show();
 };
 g.timer=setTimeout(proceed,2400);
 awakeBedReady.then(proceed);
 return true;
}
const sprites=new Map();
const sourceImages=new Map();
function sourceImage(file){if(!sourceImages.has(file)){const im=new Image();im.src=file==='hellor'?'../v1.6.2/hellor-character.svg':'../v1.3/art/'+file+'.webp';sourceImages.set(file,im)}return sourceImages.get(file)}
const rozaWhiteBody=new Image();rozaWhiteBody.decoding='async';rozaWhiteBody.src=new URL('./story-assets/dialogue-mage-roza-proportions-0101.webp',location.href).href;
function rozaWhiteHairActive(){
 if(!rainRoute||mode!=='dialogue'||!state)return false;
 if(state.c===14)return true;
 const at=data[11]?.events?.findIndex(row=>row==='地上｜ロザは跳躍した。髪が白く変わっていく。')??-1;
 return state.c===11&&at>=0&&state.i>=at;
}
// Treatment is confined to the day immediately after the surface battle.
function postwarTreatmentStage(){
 if(!rainRoute||mode!=='dialogue'||state?.c!==11)return '';
 const rows=data[11]?.events||[],start=rows.indexOf('時系列｜翌日　／　地上'),split=rows.indexOf('那由多｜ロザ、レインの具合はどうなの。'),end=rows.indexOf('那由多｜……ほんとバカなんだから……\nでも安心した。');
 return start>=0&&split>start&&end>=split&&state.i>=start&&state.i<=end?(state.i<split?'ward':'visitors'):'';
}
// Original generated alpha atlas: six explicit source bounding boxes, with padded edges.
const postwarBandagedAtlas=new Image();postwarBandagedAtlas.decoding='async';postwarBandagedAtlas.src=new URL('./story-assets/postwar-bandaged-cast-0101.png',location.href).href;
// During treatment Rain's hair is loose, spread on the pillow; keep the old shared atlas intact.
const postwarRainLooseHair=new Image();postwarRainLooseHair.decoding='async';postwarRainLooseHair.src=new URL('./story-assets/rain-postwar-bed-loose-hair-0101.png',location.href).href;
// Complete side-on recumbent patient + bed: two aligned breathing frames, without separate blanket overlay.
const postwarRainBedAtlas=new Image();postwarRainBedAtlas.decoding='async';postwarRainBedAtlas.src=new URL('./story-assets/rain-postwar-natural-bed-sheet-0101.png',location.href).href;
const POSTWAR_RAIN_PORTRAIT={src:new URL('./story-assets/portrait-studio/rain-postwar-bandaged-loose-hair-0101.png',location.href).href,width:1254,height:1254,x:0,y:0,w:1254,h:1254,transparent:false};
const postwarBandagedCells=[[200,23,172,452],[671,23,184,452],[1151,23,184,451],[173,549,215,436],[656,544,237,441],[1059,672,405,188]];
function postwarBandagedReady(){
 trackStoryImage(postwarBandagedAtlas);
 return postwarBandagedAtlas.complete&&postwarBandagedAtlas.naturalWidth===1536&&postwarBandagedAtlas.naturalHeight===1024;
}
function drawPostwarBandagedStanding(frame,cx,feet,height){
 if(!postwarBandagedReady())return false;
 const [x,y,w,h]=postwarBandagedCells[frame],scale=height/452;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(postwarBandagedAtlas,x,y,w,h,cx-w*scale/2,feet-h*scale,w*scale,h*scale);ctx.restore();return true;
}
// The theatrical three-pose sequence is a separate authored bandaged atlas.
const postwarRozaFlexAtlas=new Image();postwarRozaFlexAtlas.decoding='async';postwarRozaFlexAtlas.src=new URL('./story-assets/postwar-roza-bodybuilder-0101.png',location.href).href;
const postwarRozaFlexCells=[[169,14,393,696],[887,14,349,696],[1661,14,280,696]];
function drawPostwarRozaFlex(frame,cx,feet,height){
 trackStoryImage(postwarRozaFlexAtlas);
 if(!postwarRozaFlexAtlas.complete||postwarRozaFlexAtlas.naturalWidth!==2172||postwarRozaFlexAtlas.naturalHeight!==724)return false;
 const [x,y,w,h]=postwarRozaFlexCells[frame],scale=height/696;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(postwarRozaFlexAtlas,x,y,w,h,cx-w*scale/2,feet-h*scale,w*scale,h*scale);ctx.restore();return true;
}
// After the comic flinch, Roza tries to reassure Nayuta with an embarrassed smile.
const postwarRozaSweatSprite=new Image();postwarRozaSweatSprite.decoding='async';postwarRozaSweatSprite.src=new URL('./story-assets/postwar-roza-sweat-smile-0101.png',location.href).href;
const POSTWAR_ROZA_SWEAT_FACE={src:new URL('./story-assets/portrait-studio/roza-white-sweat-smile-0101.png',location.href).href,width:1254,height:1254,x:0,y:0,w:1254,h:1254,transparent:false};
function drawPostwarRozaSweat(cx,feet,height){
 trackStoryImage(postwarRozaSweatSprite);
 if(!postwarRozaSweatSprite.complete||postwarRozaSweatSprite.naturalWidth!==1024||postwarRozaSweatSprite.naturalHeight!==1536)return false;
 const [x,y,w,h]=[226,58,632,1402],k=height*436/452/h;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(postwarRozaSweatSprite,x,y,w,h,cx-w*k/2,feet-h*k,w*k,h*k);ctx.restore();return true;
}
const ROZA_CHEER_ROW='ロザ｜この通り元気いっぱいだぜ！',ROZA_CHEER_PAIN_AT=1320,ROZA_CHEER_SETTLE_AT=1600,ROZA_CHEER_MS=1870;
let rozaCheerEpoch=-1,rozaCheerStart=0,rozaCheerPainEpoch=-1,rozaCheerSweatEpoch=-1;
function activeRozaCheer(){return rainRoute&&mode==='dialogue'&&state?.c===11&&data[11]?.events[state.i]===ROZA_CHEER_ROW;}
function rozaCheerPhase(age,reduced){return reduced?5:age<120?0:age<520?1:age<920?2:age<ROZA_CHEER_PAIN_AT?3:age<ROZA_CHEER_SETTLE_AT?4:5;}
function drawRozaPainAccent(cx,feet,k,sy){
 // Three angular manga attention marks above and in front of the face. Drawn inside
 // the same sprite transform, never on the pupils or the hair silhouette.
 ctx.save();ctx.translate(cx-96*k,feet-209*sy);ctx.scale(k,sy);
 const marks=[[[135,39],[141,29],[144,38],[151,24]],[[143,54],[153,48],[153,55],[164,48]],[[141,68],[150,70],[149,64],[161,71]]];
 ctx.lineJoin='miter';ctx.lineCap='round';
 for(const [color,width] of [['#332530',2.8],['#ffe2ac',1.6]]){
  ctx.strokeStyle=color;ctx.lineWidth=width;
  for(const points of marks){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();}
 }
 ctx.restore();
}
function drawWhiteRoza(n,cx,feet,width,height,t=performance.now()){
 if(n!=='ロザ'||!rozaWhiteHairActive())return false;
 const k=Math.min(width/146,height/190),sy=k*(puppetMotion.matches?1:1+Math.sin(t/920+2.2)*.009);
 if(postwarTreatmentStage()){
  const active=activeRozaCheer()&&rozaCheerEpoch===directionEpoch;
  const age=Math.max(0,t-rozaCheerStart),phase=active?rozaCheerPhase(age,puppetMotion.matches):0;
  const flex=phase>=1&&phase<=3,elapsed=age-[0,120,520,920][phase];
  const lift=flex&&!puppetMotion.matches?Math.sin(Math.min(1,elapsed/150)*Math.PI)*2.5*k:0;
  ctx.save();ctx.translate(cx,feet-lift);if(phase===4&&!puppetMotion.matches)ctx.rotate(.055);ctx.translate(-cx,-feet);
  // All authored poses face left; the caller mirrors Roza toward Nayuta.
  if(flex){if(!drawPostwarRozaFlex(phase-1,cx,feet,height*.95))drawPostwarBandagedStanding(1,cx,feet,height*.95);}
  else if(phase===5){if(!drawPostwarRozaSweat(cx,feet,height*.95))drawPostwarBandagedStanding(1,cx,feet,height*.95);}
  else drawPostwarBandagedStanding(phase===4?2:0,cx,feet,height*.95);
  if(phase===4&&!puppetMotion.matches){
   ctx.save();ctx.translate(cx*2,0);ctx.scale(-1,1);drawRozaPainAccent(cx,feet,k,sy);ctx.restore();
  }
  ctx.restore();return true; // Never flash the unbandaged body or synthetic rectangles while loading.
 }
 trackStoryImage(rozaWhiteBody);
 if(rozaWhiteBody.naturalWidth!==576||rozaWhiteBody.naturalHeight!==440)return true;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(rozaWhiteBody,384,0,192,220,cx-96*k,feet-209*sy,192*k,220*sy);ctx.restore();return true;
}
const dialogueHeight=n=>n==='那由多'?.8:n==='メイジ'?1.06:1;
const dialogueWidth=n=>n==='メイジ'?.89:dialogueHeight(n);
function sceneSprite(n,x,y,scale,flip,t=performance.now(),maskFace=false){
 if(!maskFace&&(drawDrinkSprite(n,x,y,Math.min(155,scale*116)*dialogueHeight(n))||drawFinalWearSprite(n,x,y,Math.min(155,scale*116))||drawNayutaNineTail(n,x,y,Math.min(155,scale*116))))return;
 if(n==="コロ"&&window.GedouKoroArt?.draw(ctx,x,y,Math.min(48,scale*46),{direction:flip<0?"W":"E"}))return;
 scale*=dialogueHeight(n);
 if(n==='ロザ'&&!maskFace&&rozaWhiteHairActive()){ctx.save();if(flip>0){ctx.translate(x*2,0);ctx.scale(-1,1);}drawWhiteRoza(n,x,y,Math.min(120,scale*96),Math.min(155,scale*116),t);ctx.restore();return;}
 if(n==='ロザ'&&!maskFace&&state?.c!==14&&window.GedouDedicatedDialogueCast?.hasCanonical(n)){window.GedouDedicatedDialogueCast.draw(ctx,n,x,y,Math.min(120,scale*96),Math.min(155,scale*116),{time:t,chapter:state?.c??0,facing:flip<0?'W':'E'});return;}
 if(n==='那由多'&&!maskFace){const cast=window.GedouDedicatedDialogueCast;if(cast?.hasCanonical(n)){cast.draw(ctx,n,x,y,Math.min(120,scale*96),Math.min(155,scale*116),{time:t,chapter:state?.c??0,nayutaKanzashi:nayutaHasKanzashi(data,state),facing:flip<0?'W':'E'});return;}}
 if((n!=='那由多'||nayutaHasKanzashi(data,state))&&hasEventSprite(n)){const h=Math.min(155,scale*116),w=h*160/184*dialogueWidth(n)/dialogueHeight(n);if(paintEventSprite(ctx,n,x-w/2,y-h,w,h,t,flip)){if(maskFace){const k=h/184;rect(x-16*k,y-h+19*k,32*k,32*k,'#000');}return;}trackStoryImage(eventSpriteAsset(n));return;}
 const expression=n===speaker?expressionForScene(n,line):'neutral',spec=gameDirector.dialogue.character(n,expression,'bust');
 if((n!=='那由多'||nayutaHasKanzashi(data,state))&&spec?.transparent&&!maskFace){const h=Math.min(150,scale*116),w=h*spec.w/spec.h;if(paintArtwork(ctx,spec,x-w/2,y-h,w,h))return;trackStoryImage(artworkImage(spec));return;}
 const key=n+'|neutral'+(n==='那由多'&&!nayutaHasKanzashi(data,state)?'|no-kanzashi':'');
 const smallSprite=['コロ','メイ','クリーチャー'].includes(n)||n==='那由多'&&!nayutaHasKanzashi(data,state);
 if(!sprites.has(key)){const im=new Image();im.src=smallSprite?gameDirector.assets.fieldFrame(n,1):gameDirector.assets.standing(n,'neutral');sprites.set(key,im)}
 const im=sprites.get(key);if(!im.complete||!im.naturalWidth)return;
 ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.imageSmoothingEnabled=true;
 const h=Math.min(130,scale*96),w=h*(smallSprite?40/56:120/184);ctx.imageSmoothingEnabled=!smallSprite;ctx.drawImage(im,-w/2,-h,w,h);if(maskFace){const k=h/184;rect(-20*k,-h+17*k,40*k,40*k,'#000');}ctx.restore();
}
// STABLE_DIALOGUE_ART: do not tear down decoded portraits or repeat an identical picture.
// The street ownership question and Jessica exchange use approved Roza portraits.
function rozaJobPortrait(row){
 if(!row||![rozaJobStart,'ロザ｜……昨日首になっちまったんでな。','ロザ｜仕事を探してるんだ。',...rozaJobRows,...koroNameRows,...rozaNameRows].includes(row))return null;
 const who=row.split('｜',1)[0],st=window.GedouPortraitStudio;
 if(who==='ロザ'){
  const id=/汚職の嫌疑|ったく|割に合わなさそう|仕事を探してる|首になっちまった|飯代/.test(row)?'roza-natural-2':/本当か|なんとかなるだろ|こいつ？コロだよ|ロザ・ウィルハットだ/.test(row)?'roza-natural-3':/ああっ！！|悪いか！|うるせえな！/.test(row)?'roza-early-2':null;
  if(id){const f=st?.spec(id,who);if(f)return f;}
 }
 if(who==='レイン'){
  const id=/ふふっ|お願いしよう/.test(row)?'rain-bun-smile':/そうだったの/.test(row)?'rain-bun-sad':'rain-bun-neutral';
  const f=st?.spec(id,who);if(f)return f;
 }
 if(who==='メイジ'||who==='ロザ')return {src:new URL('../v2.1/story-assets/adopted-'+(who==='メイジ'?'mage':'roza')+'-1220.webp',document.baseURI).href,width:352,height:352,x:0,y:0,w:352,h:352};
 return null;
}
function sceneRozaPortrait(row){
 if(!row?.startsWith('ロザ｜'))return null;
 const id=row===nayutaIntroRoza?(activeNayutaRozaBeat()?.surprised?'roza-comic-1':'roza-base-1'):row==='ロザ｜あなたが彼の所有者か？'?'roza-base-1':row.startsWith('ロザ｜ジェシカ、お前ほどの男が')?'roza-natural-3':(row===oilRozaCall||row===jessicaRozaSurprise)?'roza-comic-1':row===oilRozaThanks?'roza-natural-3':jessicaComedyRows.includes(row)?(row.endsWith('？？？？')?'roza-comic-3':'roza-natural-2'):null;
 return id?window.GedouPortraitStudio?.spec(id,'ロザ')||null:null;
}
const portraitRenders=new WeakMap();
// Use the in-story beat, not an absolute row number, so inserted dialogue does not shift the change.
const rainCoolBeat=data[1].events.findIndex(e=>e.includes('先ほどまでの温かさが消えていった'));
function faceTimeline(ch,i,text){
 const origin=data[ch]?.origin?.[i];
 const cut=rainCoolBeat>=0?rainCoolBeat:data[1].events.findIndex((_,j)=>data[1].origin[j]===8);
 return {chapter:ch,rainCool:ch>=2||(ch===1&&cut>=0&&i>=cut),
  rainPrank:ch===8&&(origin===29||(/ひゃあ/.test(text)&&/いつからそこに/.test(text)))};
}
// Appearance ledger IDs aid the asset editor and visual QA; never reveal in speaker text.
// These phase anchors follow the source event wording, not saved row numbers.
function appearanceVersionId(name,c=state?.c,i=state?.i,part=rainRoute?'rain':'mage'){
 if(!name)return '';
 const row=String(data[c]?.events?.[i]||'');
 const eventAt=(chapter,prefix)=>data[chapter]?.events?.findIndex(line=>line.startsWith(prefix))??-1;
 const since=(chapter,prefix)=>{const at=eventAt(chapter,prefix);return at>=0&&(c>chapter||c===chapter&&i>=at);};
 const during=(chapter,start,end)=>c===chapter&&since(chapter,start)&&!since(chapter,end);
 const ver=(n,k)=>n+'_'+String(k).padStart(2,'0');
 if(name==='メイジ'){
  if(c===14&&since(14,'荒野｜長い時間を経て、メイジが地上へ帰還する。')||c===13&&since(13,'!アルゲノン｜'))return ver(name,6);
  if(c===13&&since(13,'!六幹部｜')&&i>eventAt(13,'!六幹部｜'))return ver(name,5);
  if(storyMilestoneReached(data,{c,i},10,SKILL_MILESTONE.patze,true)&&!(c===11&&during(11,'時系列｜回想　／　パッツェがまだいた頃','時系列｜現在　／　ラボ')))return ver(name,4);
  if(c===1&&!since(1,'@ラボ・歩行試験｜'))return ver(name,1);
  return ver(name,mageBeforeScarf(data[c],i)?2:3);
 }
 if(name==='レイン'){
  if(childhoodPlantRecall(c,i)||c===1&&row.startsWith('回想｜幼いレイン'))return ver(name,1);
  if(c===14)return ver(name,since(14,'地上｜年老いたレインが')?7:6);
  if(c===11&&part==='rain'&&since(11,'時系列｜翌日　／　地上'))return ver(name,5);
  if(c===11&&part==='rain'&&since(11,'地上｜レインは無骨な半人型の兵器に乗り込んでいた。'))return ver(name,4);
  if(during(10,'戦場｜もう一度、敵の方を向く。光が白く広がった。','時系列｜パッツェを失った後'))return ver(name,3);
  return ver(name,2);
 }
 if(name==='ロザ'){
  if(c===14)return ver(name,7);
  if(c===11&&part==='rain'&&since(11,'時系列｜翌日　／　地上'))return ver(name,6);
  if(c===11&&part==='rain'&&since(11,'地上｜ロザは跳躍した。髪が白く変わっていく。'))return ver(name,5);
  if(rozaCaptivityScene(c,i))return ver(name,2);
  if(during(8,'収容区｜どれだけ問い詰められても','時系列｜さらに回復した頃'))return ver(name,3);
  return ver(name,since(8,'時系列｜さらに回復した頃')?4:1);
 }
 if(name==='那由多'){
  if(c===14)return ver(name,5);
  if(c===11&&part==='rain'&&since(11,'時系列｜翌日　／　地上'))return ver(name,4);
  if(c===11&&part==='rain'&&since(11,'地上｜修行へ出ていた那由多が、戦線に戻った。'))return ver(name,3);
  return ver(name,nayutaHasKanzashi(data,{c,i})?2:1);
 }
 if(name==='ジェシカ'||name==='改造機体'&&c===9)return ver('ジェシカ',since(9,'時系列｜後日　／　敵に捕らえられたジェシカとの再会')?3:since(9,'ジェシカ｜電磁波カ……')?2:1);
 if(name==='パッツェ')return ver(name,since(10,'戦場｜メイジの手に、小さなコアが残った。')?3:since(10,'@増援の発生源へ｜')?2:1);
 if(name==='ヒルダ（幼少期）'||name==='幼いヒルダ')return ver('ヒルダ',1);
 if(name==='ヒルダ')return ver(name,since(14,'地上｜年老いたレインが')?2:1);
 if(name==='ローブの人影')return ver('テイマー',2);
 if(name==='テイマー')return ver(name,1);
 if(name==='ニナ')return ver(name,c===14&&since(14,'遠景｜ニナが小さな子の手を引いている。')?2:1);
 if(name==='アルゲノン')return ver(name,c===13&&since(13,'狭間｜互いに傷だらけだった。')?3:c===13&&since(13,'!アルゲノン｜')?2:1);
 if(name==='ナナシ')return ver(name,nanashiDownAfterBattle(c,i)?2:1);
 if(name==='ジオ')return ver(name,childhoodPlantRecall(c,i)?1:2);
 return ver(name,1);
}
window.GedouCharacterAppearanceId=appearanceVersionId;
// Roza_03: released prisoner, bedside care, then carefully re-learning to walk.
// These are visual phases only. Do not change scenario row positions, flags or save data.
function rozaRehabPhase(ch,i){
 if(ch!==8||appearanceVersionId('ロザ',ch,i)!=='ロザ_03')return '';
 const rows=data[8].events,ward=rows.findIndex(e=>e.startsWith('時系列｜救出後　／　ラボの療養室')),
  rail=rows.findIndex(e=>e.startsWith('療養室｜数週間。手すりをつかむ指')),
  therapy=rows.findIndex(e=>e.startsWith('時系列｜数週間の治療を経て　／　リハビリ'));
 if(ward>=0&&i>=ward&&(rail<0||i<rail)&&(therapy<0||i<therapy))return 'bed';
 if((rail>=0&&i>=rail)||(therapy>=0&&i>=therapy))return 'rail';
 return 'standing';
}
function rozaRehabFaceSpec(ch,i,text,expression){
 if(!rozaRehabPhase(ch,i))return null;
 const row=String(text||'');
 const cell=/ん[？?]なんか言った/.test(row)||expression==='surprise'?3:
  /ありがと|助かった|カッコいい|そうだな/.test(row)||['smile','relief','laugh'].includes(expression)?2:
  /なかなか|思うよう|いてて|苦し|痛い/.test(row)||expression==='pain'?1:0;
 const ids=['roza-rehab-neutral-0103','roza-rehab-pain-0103','roza-rehab-1','roza-rehab-surprise-0103'];
 const resolved=window.GedouPortraitStudio?.spec(ids[cell],'ロザ');
 if(resolved?.file==='roza-rehab-faces-0103.webp')return resolved;
 // A cached older portrait selector may still point roza-rehab-1 at the coat atlas.
 return {
  src:new URL('./story-assets/portrait-studio/roza-rehab-faces-0103.webp',location.href).href,
  width:704,height:704,x:cell%2*352,y:Math.floor(cell/2)*352,w:352,h:352,transparent:false
 };
}
let rozaRehabAtlas=null;
function warmRozaRehab(){
 if(!rozaRehabAtlas){rozaRehabAtlas=new Image();rozaRehabAtlas.decoding='async';rozaRehabAtlas.src=new URL('./story-assets/roza-rehab-motion-0103.webp',location.href).href;}
 return rozaRehabAtlas;
}
function rozaRehabMotionCell(phase,row,facing,age,reduced){
 if(phase==='bed')return 5;
 if(phase==='rail'){
  // A single slow supported step, then stillness. No perpetual walking or movement during dialogue.
  const stepping=String(row).startsWith('療養室｜手すりにつかまって立つ。足を一歩出す。');
  return stepping&&(reduced||age>=560)?4:3;
 }
 return facing==='W'?1:facing==='E'?2:0;
}
function drawRozaRehab(n,c,i,cx,feet,width,height,facing,t){
 if(n!=='ロザ'||mode!=='dialogue')return false;
 const phase=rozaRehabPhase(c,i);if(!phase)return false;
 const im=warmRozaRehab();trackStoryImage(im);
 // Never momentarily show the coat or the captive chair while the dedicated art decodes.
 if(!im.complete||im.naturalWidth!==768||im.naturalHeight!==512)return true;
 const row=data[c].events[i]||'',cell=rozaRehabMotionCell(phase,row,facing,Math.max(0,t-puppetStart),puppetMotion.matches),
  k=Math.min(height/218,width/(cell===5?240:cell>=3?220:130));
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 ctx.drawImage(im,cell%3*256,Math.floor(cell/3)*256,256,256,cx-128*k,feet-244*k,256*k,256*k);
 ctx.restore();return true;
}
let illustrationGeneration=0,lastDialogueChapter=null;
function faceOf(who){
 const box=$('speaker-picture');
 let view=portraitRenders.get(box);
 if(!view){view={request:null,shown:null};portraitRenders.set(box,view);}
 const streetFace=state.c===7&&who==='男A'&&line==='見ろよ、妖狐だぜ'?window.GedouPortraitStudio?.spec('festival-man-a-sneer','男A'):state.c===7&&who==='男B'&&line==='人間ヅラすんなよ'?window.GedouPortraitStudio?.spec('festival-man-b-contempt','男B'):state.c===7&&who==='子ども'&&['何あの子、耳がわんちゃんだよ','かわいー！'].includes(line)?window.GedouPortraitStudio?.spec('festival-girl-delighted','子ども'):state.c===7&&who==='母親'&&line==='シッ……'?window.GedouPortraitStudio?.spec('festival-mother-worried','母親'):null;
 const silentExecutive=state.c===13&&who==='狭間'&&line.startsWith('九龍（クーロン）は無言');
 if(!who||(state.c===14&&/^住人[AB]$/.test(who))||(streetVoices.has(who)&&!streetFace)||narration.has(who)&&!silentExecutive||'@!?+%'.includes(who[0])||state.lost.includes(who)){
  view.request=null;box.hidden=true;return;
 }
 const council=state.c===0?window.GedouCouncilArt:null;
 const councilFace=council?.portrait(who);
 // Chapter zero portraits are only for actual people seated at the council.
 if(state.c===0&&!councilFace){view.request=null;box.hidden=true;return;}
 const executiveName=silentExecutive?'九龍':state.c===13?window.GedouExecutiveCast?.speakerName(who,line):null;
 const executiveFace=executiveName?window.GedouExecutiveCast?.portrait(executiveName):null;
 const identity=identityFor(who),expression=expressionForScene(identity,line);
 const requestedPortrait=currentDirection().facePortrait;
 const undershirtId=identity==='メイジ'?mageUndershirtPortraitId(data[state.c],state.i,line):'';
 const undershirtFace=undershirtId?window.GedouPortraitStudio?.spec(undershirtId,identity):null;
 const safeRozaPortrait=identity==='ロザ'&&rozaRetortLine()?'roza-comic-1':identity==='ロザ'?({'roza-more-1':'roza-natural-2','roza-comic-1':'roza-natural-2','roza-comic-2':'roza-natural-1','roza-comic-4':'roza-natural-1','roza-festival-1':'roza-natural-1'}[requestedPortrait]||requestedPortrait):requestedPortrait;
 const currentRozaFace=identity==='ロザ'&&(safeRozaPortrait==='roza-base-1'||(state.c===8&&line==='ん？なんか言った？')||(state.c===7&&!nayutaHasKanzashi(data,state)&&line==='……そんなもん慣れなくていい'))?gameDirector.dialogue.character(identity,'neutral','face',faceTimeline(state.c,state.i,line)):null;
 // Hair ornaments are a story state for portraits too: before Roza wins it, use verified bareheaded variants.
 const preGiftNayuta=identity==='那由多'&&!nayutaHasKanzashi(data,state);
 const bareheadedNayutaIds=new Set(['nayuta-base-1','nayuta-early-1','nayuta-early-2','nayuta-early-3','nayuta-more-1','nayuta-more-2','nayuta-more-3','nayuta-more-4','nayuta-anger-1','nayuta-anger-2','nayuta-anger-3','nayuta-anger-4','nayuta-comic-1','nayuta-comic-2','nayuta-comic-3','nayuta-comic-4']);
 const bareheadedRemap={'nayuta-scene-1':'nayuta-anger-4','nayuta-scene-2':'nayuta-anger-3','nayuta-scene-3':'nayuta-anger-4','nayuta-scene-4':'nayuta-more-3','nayuta-scene-5':'nayuta-more-3','nayuta-scene-6':'nayuta-anger-2','nayuta-scene-7':'nayuta-more-3','nayuta-festival-1':'nayuta-early-3','nayuta-festival-2':'nayuta-more-3'};
 const bareheadedId=line==='大丈夫。慣れてるから'?'nayuta-more-3':bareheadedNayutaIds.has(requestedPortrait)?requestedPortrait:bareheadedRemap[requestedPortrait]||({neutral:'nayuta-base-1',smile:'nayuta-early-3',laugh:'nayuta-early-3',sad:'nayuta-more-3',anger:'nayuta-more-4',pain:'nayuta-early-2',surprise:'nayuta-early-1',relief:'nayuta-early-3',shame:'nayuta-more-2',fear:'nayuta-more-3'}[expression]||'nayuta-base-1');
 const bareheadedFace=preGiftNayuta?(!requestedPortrait&&expression==='neutral'?gameDirector.dialogue.character(identity,'neutral','face',faceTimeline(state.c,state.i,line)):window.GedouPortraitStudio?.spec(bareheadedId,identity)):null;
 const bareNeutral=preGiftNayuta?window.GedouPortraitStudio?.spec('nayuta-base-1',identity):null;
 const bareFallback=bareNeutral&&bareNeutral.src===bareheadedFace?.src?window.GedouPortraitStudio?.spec('nayuta-more-3',identity):bareNeutral;
 const comedyRozaFace=[4,5].includes(state.c)&&identity==='ロザ'?sceneRozaPortrait(data[state.c].events[state.i]):null;
 const instructorFace=state.c===11?lecturePortrait(identity):null;
 const woundedRainFace=identity==='レイン'&&patzeEndBeat(state.c,state.i)==='after'?patzeRainFace:null;
 const childhoodFace=childhoodPlantRecall(state.c,state.i)?identity==='レイン'?childhoodRainFace:identity==='ジオ'?childhoodGeoFace:null:null;
 const prisonerFace=identity==='ロザ'&&rozaCaptivityScene(state.c,state.i)?rozaCaptiveFace:null;
 const rehabRozaFace=identity==='ロザ'?rozaRehabFaceSpec(state.c,state.i,line,expression):null;
 const rescueNayutaId=identity==='那由多'&&state.c===8?(line==='ロザ……？'?'nayuta-more-3':line.startsWith('下がれるわけないでしょ！')?'nayuta-scene-6':''):'';
 const rescueNayutaFace=rescueNayutaId?window.GedouPortraitStudio?.spec(rescueNayutaId,identity):null;
 const farewellNayutaFace=identity==='那由多'&&rainRoute&&state.c===11&&line==='さようなら、ヘルオル……'?window.GedouPortraitStudio?.spec('nayuta-farewell-1231',identity):null;
 const wornMagePortrait=identity==='メイジ'&&finalMageWearStage(state.c,state.i)>0?finaleMageFace:null;
 const rozaD53Face=identity==='ロザ'&&state.c===8&&line==='……ああ。メイジ、俺も用事を思い出したんだ。姐さんを頼む。'?{src:new URL('./story-assets/adopted-roza-1220.webp',location.href).href,width:352,height:352,x:0,y:0,w:352,h:352}:null;
 const whiteRozaFace=identity==='ロザ'&&rozaWhiteHairActive()?(activeRozaCheer()&&rozaCheerSweatEpoch===directionEpoch?POSTWAR_ROZA_SWEAT_FACE:(state.c===11&&line.startsWith('……けど、もう戦うのは無理だな。')||activeRozaCheer()&&rozaCheerPainEpoch===directionEpoch)?window.GedouPortraitStudio?.spec('roza-white-worried-1231',identity):window.GedouPortraitStudio?.spec(line==='この通り元気いっぱいだぜ！'||expression==='smile'||expression==='laugh'?'roza-white-smile-1231':'roza-white-neutral-1231',identity)):null;
 const wardRainFace=identity==='レイン'&&postwarTreatmentStage()==='ward'?POSTWAR_RAIN_PORTRAIT:null;
 const jobFace=state.c===4?rozaJobPortrait(data[4].events[state.i]):null;
 const geoMageFace=identity==='メイジ'&&geoCarryBeat(state.c,state.i)?gameDirector.dialogue.character(identity,'neutral','face',faceTimeline(8,data[8].events.indexOf(geoCarryStart),geoCarryStart)):null;
 const dinnerRainFace=identity==='レイン'&&state.c===5&&line==='作りすぎちゃったから……。'?window.GedouPortraitStudio?.spec('rain-bun-neutral',identity):null;
 const assigned=dinnerRainFace??geoMageFace??wardRainFace??jobFace??undershirtFace??whiteRozaFace??rehabRozaFace??farewellNayutaFace??rozaD53Face??wornMagePortrait??instructorFace??woundedRainFace??childhoodFace??prisonerFace??rescueNayutaFace??(identity==='アンジェ'&&state.c===5&&data[5].events[state.i]===angeReprimand?angeSeriousFace:null)??comedyRozaFace??bareheadedFace??currentRozaFace??window.GedouPortraitStudio?.spec(safeRozaPortrait,identity);
 const standard=undershirtFace??instructorFace??woundedRainFace??childhoodFace??prisonerFace??rehabRozaFace??rescueNayutaFace??executiveFace??streetFace??councilFace??bareFallback??(identity==='コロ'?window.GedouKoroArt?.portrait():identity==='レイン'&&rozaRescueApology(line)?rainApologyFace:null)??gameDirector.dialogue.character(identity,expression,'face',faceTimeline(state.c,state.i,line));
 // A missing or not-yet-loaded authored face must not become a procedural SVG.
 const mobKind=window.GedouMobArt?.kind(identity);
 const mobFace=mobKind?{src:new URL("../v1.6.54/mob-assets/"+mobKind+".webp",location.href).href,width:768,height:576,x:54,y:0,w:84,h:84,transparent:true}:null;
 const spec=undershirtId?undershirtFace:executiveFace??assigned??standard??mobFace;
 if(!spec){view.request=null;view.shown=null;box.replaceChildren();box.hidden=true;return;}
 const src=spec.src;
 const label=council?.label(who)??storyMemoryText(speakerLabel(data[state.c],state.i,who));
 const appearanceId=appearanceVersionId(executiveName||identity,state.c,state.i);
 const key=JSON.stringify([who,label,appearanceId,src,spec?.x,spec?.y,spec?.w,spec?.h,spec?.width,spec?.height,!!spec?.transparent]);
 if(view.shown===key&&box.firstElementChild){view.request=null;box.hidden=false;return;}
 if(view.request?.key===key)return;
 const request={key};view.request=request;
 if(box.firstElementChild?.alt!==label||undershirtId||rehabRozaFace||prisonerFace)box.hidden=true;
 const prepared=assigned?null:council?.preparePortrait(who);
 // Reuse decoded art only for the selected source. A high-priority face must
 // not inherit the old atlas image while receiving the new portrait crop.
 const warmRoza=comedyRozaFace??currentRozaFace;
 const matchedImage=jobFace===spec||whiteRozaFace===spec||rehabRozaFace===spec||warmRoza?.src===spec.src?artworkImage(spec):prepared?.status==='ready'&&prepared.image?.src===spec.src?prepared.image:null;
 const pic=makeFaceImage(spec,label,matchedImage);
 if(!spec){pic.alt=label;pic.src=src;pic.style.cssText='position:static;width:100%;height:100%;object-fit:cover';}
 function showFace(){
  if(view.request!==request||!box.isConnected)return;
  if(!pic.naturalWidth)return;
  view.request=null;view.shown=key;
  box.classList.toggle('transparent-cutout',!!spec?.transparent);
  box.style.borderColor=spec?.transparent?'transparent':spec?'#bc9d73':'#536475';
  pic.dataset.appearanceExpected=appearanceId;
  box.replaceChildren(pic);
  box.hidden=box.closest('#line')?.dataset.visualOnly==='true'||art.hidden;
 }
 pic.onload=showFace;
 pic.onerror=()=>{
  if(view.request!==request||!box.isConnected)return;
  if(assigned&&pic.src===assigned.src){
   if([wornMagePortrait,whiteRozaFace,wardRainFace,prisonerFace,rehabRozaFace].filter(Boolean).includes(assigned)){view.request=null;view.shown=null;box.replaceChildren();box.hidden=true;return;}
   if(standard&&standard.src!==assigned.src){makeFaceImage(standard,label,pic);pic.src=standard.src;}
   else if(preGiftNayuta||currentRozaFace){view.request=null;box.replaceChildren();box.hidden=true;}
   else{view.request=null;box.replaceChildren();box.hidden=true;}
   return;
  }
  view.request=null;
  if(box.firstElementChild?.alt!==label){view.shown=null;box.replaceChildren();box.hidden=true;}
 };
 // A different expression or speaker replaces the prior image only once decoded/loaded.
 if(pic.complete&&pic.naturalWidth)showFace();
}
function portraitContrastScene(ch,i){
 const row=data[ch]?.events[i]||'';
 if(row==='調べる｜レインの肖像画だ。'||row==='ラボ｜出立前。メイジはレインの肖像画を仕上げようとしていた。ロザが部屋に入ってきた。')return {file:'rain-portrait-before-1229',caption:'絵筆を取り、レインの肖像画を仕上げるメイジ',full:true};
 if(ch===14&&row==='調べる｜青い髪をした女性の肖像画だ。笑顔をたたえている。')return {file:'rain-portrait-after-1229',caption:'荒れた部屋で青い髪の女性の肖像画を見つめる、傷ついたメイジ',full:true};
 return null;
}
function illustration(){
 const generation=++illustrationGeneration;delete art.dataset.picturePending;delete art.dataset.pictureError;delete art.dataset.memoryCanvas;
 if(state.c===4&&[rozaCivilianRecallRow,rozaDogRecallRow].includes(data[4].events[state.i])){art.dataset.memoryCanvas='roza-civilian';stage.replaceChildren();return;}
 if(postwarTreatmentStage()||epilogueHistoryBeat()||patzeEndBeat(state.c,state.i)){stage.replaceChildren();return;}
 if(speaker==="メイジ"&&line==="ロザ、お前は守りの要となる。頼んだぞ。"){stage.replaceChildren();return;}
 const d=resolvedMedia('picture');
 const manual=d.picture!=='auto';
 const contrast=portraitContrastScene(state.c,state.i)||epilogueStillScene();
 const alt=altIllustrations.get(state.c+'.'+state.i);
 const spec=contrast?[contrast.file,contrast.caption]:alt?[alt[0],alt[1]]:d.picture==='hide'?null:manual?[d.picture,window.GedouDirection.catalog.pictures[d.picture]]:scenes[state.c+'.'+state.i];
 if(!spec){if(state.c===8&&speaker==='回想'||childhoodPlantRecall(state.c,state.i))art.dataset.memoryCanvas='true';stage.replaceChildren();return;}
 const [file,caption]=spec,captionAlt=awakeningCaption(data[state.c],state.i,caption),src=contrast?new URL('./story-assets/'+file+'.webp',location.href).href:alt?altAsset(file):gameDirector.dialogue.picture(file);
 if(!src){if(state.c===8&&speaker==='回想'||childhoodPlantRecall(state.c,state.i))art.dataset.memoryCanvas='true';stage.replaceChildren();return;}
 // 回想用エフェクト: apply to explicitly retrospective illustrations; add other approved rows here.
 const memoryEffect=speaker==='回想'||childhoodPlantRecall(state.c,state.i)||(state.c===13&&data[13].events[state.i]===algenonCrashRecallRow);
 const key=JSON.stringify([src,captionAlt,manual,manual&&d.picturePosition,manual&&d.pictureOpacity,manual&&d.pictureSize,memoryEffect]);
 if(stage.firstElementChild?.dataset.illustrationKey===key)return;
 art.dataset.picturePending='true';stage.replaceChildren();
 const shot=document.createElement('button'),pic=awakeBedApplies()&&awakeBedStatus==='ready'?awakeBedPicture:document.createElement('img');
 shot.className='scene';shot.dataset.illustrationKey=key;if(memoryEffect)shot.dataset.memoryEffect='true';
 if(manual){shot.dataset.manualPicture='true';shot.dataset.position=d.picturePosition;shot.style.opacity=String(d.pictureOpacity/100);shot.style.setProperty('--picture-size',Math.max(1,d.pictureSize)+'%');}
 shot.setAttribute('aria-label',captionAlt+'を拡大');
 pic.alt=captionAlt;
 let openedContrast=false;
 const reveal=()=>{if(generation===illustrationGeneration&&mode==='dialogue'&&pic.naturalWidth){if(memoryEffect)shot.style.setProperty('--memory-aspect',String(pic.naturalWidth/pic.naturalHeight));delete art.dataset.picturePending;stage.replaceChildren(shot);if(contrast?.full&&!openedContrast){openedContrast=true;const dlg=$('viewer'),big=$('fullpic');big.src=src;big.alt=captionAlt;dlg.onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();}}};
 pic.onload=reveal;
 pic.onerror=()=>{if(generation===illustrationGeneration){delete art.dataset.picturePending;stage.replaceChildren();art.dataset.pictureError='true';}};
 if(pic!==awakeBedPicture)pic.src=src;
 shot.style.backgroundImage='url("'+src+'")';
 const icon=document.createElement('span');icon.textContent='⤢　拡大';
 if(memoryEffect){const frame=document.createElement('div');frame.className='memory-illustration-frame';frame.append(pic);shot.append(frame,icon);}else shot.append(pic,icon);
 shot.onclick=()=>{
  const dlg=$('viewer'),big=$('fullpic');
  big.src=src;big.alt=pic.alt;
  dlg.onclick=()=>dlg.close();dlg.showModal();
 };
 if(pic.complete&&pic.naturalWidth)reveal();
}

function clear(m,{keepStage=false}={}){
 readSkipper?.cancel();readSkipCurrent=null;if(m!=='dialogue')readSkipper?.stop();
 playClockTick(true);
 resetStoryCanvas();
 if(m==='dialogue'||m==='play'&&state?.c===10&&data[10].events[state.i]?.startsWith('@増援の発生源へ｜パッツェ｜')){patzeHummingStarted=false;patzeHummingCut=false;}
 if(m!=='bad-ending'){defeatMovieCleanup?.();badEndingWindEnabled=false;}
 document.getElementById('final-defeat-abandon')?.remove();
 if(m!=='dialogue'){stopFestivalFirework();festivalFireworkSeen=false;}
 else if(state?.c!==7||data[7].events[state.i]!==festivalFireworkLine)festivalFireworkSeen=false;
 if(m!=='dialogue'||state?.c!==3||!data[3].events[state.i]?.startsWith('居住区｜ガシャーン！！'))invasionCrashVisit=null;
 if(m!=='dialogue'||state?.c!==5||data[5].events[state.i]!==jessicaOilNarration)oilPurchaseVisit=null;
 if(mode==='opening-montage'&&reordered)stopAltPlayback();
 cancelCouncilFaceGate();cancelAwakeBedGate();
 if(mode==='opening-montage'){silentOpening?.stop();delete ctx.canvas.dataset.openingShot;delete ctx.canvas.dataset.openingStatus;}
 document.querySelector('main').classList.toggle('opening-playing',m==='opening-montage');
 document.querySelector('main').classList.toggle('world-navigation',['world-map','trial-list','trial-pick','travel'].includes(m));
 $('travel-field').textContent='ワールドマップ';
 document.getElementById('archive-field-entry')?.remove();
 clearTimeout(directionTimer);directionEpoch++;delete art.dataset.picturePending;delete art.dataset.pictureError;delete art.dataset.memoryCanvas;delete art.dataset.cutAssetPending;delete art.dataset.assetLoading;delete art.dataset.assetError;delete art.dataset.camera;delete art.dataset.effect;art.style.removeProperty('--effect-ms');
 art.querySelectorAll('.memory-flash').forEach(image=>image.remove());
 rescueCut=null;
 if(!keepStage){illustrationGeneration++;stage.replaceChildren();}
 const formal=formalExitMenu();for(const id of ['home','exit']){const b=$(id);b.textContent=formal?'☰':trialMode?'試遊一覧':rainRoute?'表題へ':preview?'章選択':'表題へ';if(formal){b.dataset.gedouMenuTrigger='true';b.setAttribute('aria-label','ゲームメニュー');b.title='ゲームメニュー';}else{delete b.dataset.gedouMenuTrigger;b.removeAttribute('aria-label');b.removeAttribute('title');}}mode=m;manualFieldAllowed=false;formalSaveSession=null;playClockTick(false);document.body.dataset.storyMode=m;groundPaused=false;hundredThemePaused=false;rozaJoinThemePaused=false;line='';speaker='';night=[0,1,3,6,7,9,12,13].includes(state?.c)&&m!=='title'
 $('game').hidden=true;gameDirector.close();document.querySelector('main').hidden=false;art.hidden=false;art.className='';cover.replaceChildren();ui.innerHTML='<section></section>';window.scrollTo(0,0);syncStoryAudio();updateTravelButtons();syncManualSaveButtons();
}
const panel=html=>ui.firstChild.innerHTML=html
function portrait(name,x,y,scale=1,flip=1){
 const hair={レイン:'#419adb',ロザ:'#242133',那由多:'#d7382f',メイジ:'#d4dce4',パッツェ:'#6fbdf0',ジェシカ:'#6f849a',ヘルオル:'#fc762f',ニナ:'#bbc9ed',タチバナ:'#fff1dc',アルゲノン:'#b9aaa7'}
 const c=hair[name]||'#655574',fox=name==='那由多',dress=fox?'#b83239':name==='レイン'?'#c7dbed':name==='パッツェ'?'#77d6db':'#283549'
 ctx.save();ctx.translate(x,y);ctx.scale(scale*flip,scale)
 rect(-11,-2,22,3,'#0c0c19')
 if(name==='ジェシカ'){rect(-13,-26,26,22,c);rect(-9,-33,18,11,'#2b3444');rect(-4,-31,9,5,'#fa7258');rect(-18,-22,6,16,'#485267');rect(12,-22,6,16,'#485267');rect(-9,-6,17,6,'#28334b')}
 else{
 if(fox){for(let i=0;i<13;i++)rect(-16+i,-22+i,6,9,i<4?'#ffdaac':c);for(let j of [-7,4])for(let i=0;i<7;i++)rect(j,-43+i,1+i/2,1,c)}
 rect(-6,-12,4,12,'#15192a');rect(2,-12,4,12,'#15192a')
 rect(-7,-24,14,16,dress);rect(-8,-12,17,4,dress);rect(-7,-17,14,2,'#b88651')
 rect(-6,-36,13,12,c);rect(-8,-34,15,8,c);rect(-2,-32,10,8,'#fed29f');rect(5,-31,2,3,'#282433');rect(-5,-34,13,3,c);rect(-7,-37,10,2,c)
 rect(-8,-26,15,3,name==='メイジ'?'#d44035':'#edb25e')
 if(name==='レイン'||fox||name==='パッツェ')rect(-9,-32,6,20,c)
 if(name==='メイジ')for(let i=0;i<17;i++)rect(-8-i,-26+Math.sin(performance.now()/350+i/5)*2+i/3,1,3,'#d44035')
 if(state?.lost?.includes(name))rect(-10,-41,21,17,'#151526')
 }
 ctx.restore()
}

// Event-only canvas animation. No combat rules or shared art are changed.
let rescueCut=null;
const rescueImages=new Map();
// The dog rescue uses the same newest sprites as their playable counterparts.
// Specific existing damage/kneeling frames are preserved rather than shrinking the standing art.
const dogArtRoot=new URL('../v1.6.54/',document.currentScript?.src||document.baseURI);
const dogAtlases=Object.freeze({
 koro:'rescue-koro.webp',
 roza:'sprite-art/active-chibi-roza.webp',
 mage:'../v2.1/story-assets/mage-proportions-active-0101.webp',
 rain:'../v2.1/rain-bun/field.webp',
 injured:'../v1.6.52/sprite-art/roza-redrawn-actions.webp',
 cyborg:'../v1.6.52/mob-assets/cyborg.webp'
});
const dogReceives=[128,2160,128,144,64,118],dogKneels=[640,2304,128,144,64,118];
function dogAtlas(id){
 const key='dog-atlas|'+id;
 if(!rescueImages.has(key)){
  const image=new Image();image.decoding='async';image.src=new URL(dogAtlases[id],dogArtRoot).href;rescueImages.set(key,image);
 }
 return rescueImages.get(key);
}
function paintDogActor(id,x,y,scale,frame){
 const img=dogAtlas(id),[sx,sy,w,h,px,py]=frame;
 if(!img.complete||img.naturalWidth<sx+w||img.naturalHeight<sy+h)return false;
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.drawImage(img,sx,sy,w,h,Math.round(x-px*scale),Math.round(y-py*scale),Math.round(w*scale),Math.round(h*scale));
 ctx.restore();return true;
}
function dogSprite(actor,x,y,t){
 if(actor==='コロ')return paintDogActor('koro',x,y,.54,[t>=.86?3*96:0,0,96,80,48,68]);
 if(actor==='ロザ'){
  if(t>=1.1)return paintDogActor('injured',x,y,.98,dogKneels);
  if(t>=.86)return paintDogActor('injured',x,y,.98,dogReceives);
  return paintDogActor('roza',x,y,.96,[2*128,128,128,128,64,112]);
 }
 if(actor==='メイジ'){
  const moving=t<2.11,frame=moving?[3*128,2*128,128,128,64,112]:[2*128,128,128,128,64,112];
  return paintDogActor('mage',x,y,1.10,frame);
 }
 if(actor==='レイン'){
  const moving=t<2.09,row=moving?1+Math.floor(Math.max(0,t-1.67)/.103)%4:0;
  return paintDogActor('rain',x,y,1.01,[2*128,row*144,128,144,64,118]);
 }
 if(actor==='サイボーグ')return paintDogActor('cyborg',x,y,.42,[2*192,288,192,288,96,274]);
 return false;
}
function rescueDogSprite(actor,x,y,h,d,t,step=0){
 if(!dogSprite(actor,x,y,t))cutSprite(actor,x,y,h,d,t,step);
}

const clamp01=v=>Math.max(0,Math.min(1,v));
const smooth=v=>{v=clamp01(v);return v*v*(3-2*v)};
const mix=(a,b,v)=>a+(b-a)*v;
function cutSprite(n,x,y,h,d,t,step=0){
 const key=n+'|'+d+'|'+step;
 if(!rescueImages.has(key)){const im=new Image();im.src=fieldFrameUrl(n,d,step);rescueImages.set(key,im);}
 const im=rescueImages.get(key);
 if(im.complete&&im.naturalWidth){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(im,x-h*40/56/2,y-h,h*40/56,h);ctx.restore();}
 else if(n==='コロ'){ctx.save();ctx.translate(x,y);ctx.fillStyle='#b69d7f';ctx.fillRect(-12,-13,22,11);ctx.fillRect(3,-19,11,12);ctx.fillStyle='#42352d';ctx.fillRect(11,-17,4,4);ctx.fillRect(-8,-5,4,5);ctx.fillRect(6,-5,4,5);ctx.restore();}
 else portrait(n,x,y,h/40,d===2?1:-1);
}
function cutCaption(s){if(currentDirection().visualOnly)return;ctx.fillStyle='#080c17bb';ctx.fillRect(0,180,400,24);ctx.fillStyle='#f8ead5';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText(s,200,195);}
function cutLine(x,y,X,Y,color,width){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
function cutSpark(x,y,p,color='#fbe0a1'){if(p<0||p>1)return;ctx.save();ctx.globalAlpha=1-p;for(let i=0;i<12;i++){const a=i*Math.PI/6,r=5+25*p;cutLine(x+Math.cos(a)*r,y+Math.sin(a)*r,x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8),color,1.5);}ctx.restore();}
function cutBarrier(x,y,ry,p){if(p<0)return;const a=smooth(p*9);ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;ctx.fillStyle='#4dd7ff24';ctx.strokeStyle='#a3f0ff';ctx.lineWidth=2;ctx.shadowBlur=10;ctx.shadowColor='#66d9ff';ctx.beginPath();ctx.ellipse(0,0,ry*.37*a,ry*a,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#90e7ff88';ctx.lineWidth=.8;for(let j=-2;j<=2;j++){const yy=j*ry/3;const xx=Math.sqrt(Math.max(0,1-(yy/ry)**2))*ry*.36*a;cutLine(-xx,yy*a,xx,yy*a,'#8fe8ff88',.8);}ctx.restore();}
function cutBullet(x,y,r,dx){ctx.save();ctx.shadowColor='#ffd38b';ctx.shadowBlur=9;cutLine(x-dx*27,y,x,y,'#ffc46b',Math.max(1,r*.45));ctx.fillStyle='#fff5ce';ctx.beginPath();ctx.ellipse(x,y,r*1.5,r*.58,0,0,Math.PI*2);ctx.fill();ctx.restore();}
function cutSound(c,t,key,at,f,d){if(t>=at&&!c.sounds.has(key)){c.sounds.add(key);note(f,d);}}
function cutPolygon(points,color,stroke=null){
 ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.closePath();
 ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.2;ctx.stroke();}
}
function cyborgFist(sx,sy,ex,ey,fx,fy,weight=1){
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 // Dark joints and broad, beveled plates matching the cyborg's armored sprite.
 ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.atan2(ey-sy,ex-sx));ctx.scale(1,weight);
 const arm=Math.max(8,Math.hypot(ex-sx,ey-sy)),plate=ctx.createLinearGradient(0,-12,0,12);
 plate.addColorStop(0,'#393d48');plate.addColorStop(.22,'#9ba0ac');plate.addColorStop(.51,'#626877');plate.addColorStop(1,'#22262e');
 cutPolygon([[-10,-2],[-6,-8],[1,-11],[arm*.35,-10],[arm-3,-8],[arm+4,-4],[arm+4,5],[arm-3,8],[arm*.28,9],[-5,8]],plate,'#191e26');
 const im=dogAtlas('cyborg');
 if(im.complete&&im.naturalWidth){
  ctx.save();ctx.clip();ctx.globalAlpha=.58;
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,472,327,38,50,-9,-11,arm+14,21);
  ctx.restore();
 }
 cutLine(-3,-6,arm*.38,-7,'#a4aab9',1.4);cutLine(arm*.34,6,arm-5,5,'#262b35',2.8);
 ctx.restore();
 ctx.beginPath();ctx.ellipse(ex,ey,8*weight,7*weight,0,0,Math.PI*2);ctx.fillStyle='#353a45';ctx.fill();
 cutLine(ex-4,ey-4,ex+3,ey-5,'#6c7482',1.5);
 ctx.translate(ex,ey);ctx.rotate(Math.atan2(fy-ey,fx-ex));ctx.scale(1,weight);
 const L=Math.max(12,Math.hypot(fx-ex,fy-ey)),steel=ctx.createLinearGradient(0,-11,0,12);
 steel.addColorStop(0,'#b8c0cd');steel.addColorStop(.26,'#888c96');steel.addColorStop(.63,'#555b67');steel.addColorStop(1,'#292d36');
 cutPolygon([[-6,-6],[4,-10],[L-8,-9],[L-5,-5],[L-6,8],[8,11],[-4,5]],steel,'#151921');
 if(im.complete&&im.naturalWidth){
  ctx.save();ctx.clip();ctx.globalAlpha=.55;
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,463,377,37,63,-6,-11,L+3,23);
  ctx.restore();
 }
 cutPolygon([[4,-8],[L-9,-7],[L-11,-5],[9,-4]],'#9298a4');
 cutLine(1,4,L-11,6,'#383e49',2);
 cutPolygon([[L-10,-7],[L-6,-10],[L-1,-9],[L+1,-5],[L,5],[L-5,9],[L-11,5]],'#626976','#1b202a');
 for(let y=-5;y<=4;y+=3)cutLine(L-6,y,L-1,y+1,'#a7acb7',1.4);
 ctx.restore();
}
function rainAim(x,y,p=1,flash=0){
 const lift=smooth(p),hx=x+mix(11,32,lift)-flash*3,hy=y-mix(49,63,lift);
 ctx.save();ctx.lineCap='round';
 const shoulderX=x+4,shoulderY=y-68,elbowX=x+13,elbowY=y-57;
 const sleeve=ctx.createLinearGradient(x,y-72,x+12,y-54);
 sleeve.addColorStop(0,'#e2def1');sleeve.addColorStop(.36,'#a8a9cd');sleeve.addColorStop(1,'#454b74');
 cutPolygon([[shoulderX-4,shoulderY-4],[shoulderX+3,shoulderY-5],[elbowX+3,elbowY-2],[elbowX,elbowY+6],[elbowX-5,elbowY+4],[shoulderX-5,shoulderY+3]],sleeve,'#242538');
 cutLine(shoulderX-2,shoulderY-2,shoulderX+5,shoulderY-3,'#b79758',1.6);
 cutPolygon([[elbowX-3,elbowY-1],[elbowX+1,elbowY-3],[hx+1,hy-3],[hx+2,hy+3],[elbowX+1,elbowY+5]],'#414969','#24283f');
 cutLine(elbowX,elbowY-1,hx+1,hy-2,'#8291b2',1.5);
 ctx.fillStyle='#282c41';ctx.fillRect(hx-1,hy-4,6,7);
 cutLine(hx,hy-2,hx+3,hy-2,'#777b91',1);
 const muzzle=hx+19;
 window.GedouRainSidearm?.draw(ctx,muzzle,hy-5,.84);
 if(flash>0){cutSpark(muzzle+1,hy-5,1-flash,'#ffcf8e');ctx.fillStyle='#fff5d9';ctx.fillRect(muzzle,hy-6,5,2);}
 ctx.restore();
}

// Dedicated high-resolution Round Table cinematics. Three authored full-width frames,
// composited with timed camera motion, a travelling projectile and the actual protection effect.
let hellorCinematicSheet=null;
function warmHellorCinematic(){
 if(hellorCinematicSheet)return hellorCinematicSheet;
 const im=new Image();im.decoding='async';
 im.src=new URL('./rain-bun/hellor-barrier-cinematic-left-no-kanzashi.webp?v=1227',location.href).href;
 hellorCinematicSheet=im;return im;
}
function paintHellorCinematic(c,t){
 const im=warmHellorCinematic();
 if(!im.complete||!im.naturalWidth||im.naturalHeight<3)return false;
 const W=400,H=204,shot=.68,travel=1.02,arrival=1.60,block=1.90,end=3.75;
 const frame=t<travel?0:t<arrival?1:2;
 const sy=Math.round(im.naturalHeight*frame/3)+2;
 const sh=Math.round(im.naturalHeight/3)-4,sw=im.naturalWidth;
 const phase=frame===0?t/travel:frame===1?(t-travel)/(arrival-travel):(t-arrival)/(end-arrival);
 const recoil=frame===0&&t>=shot?Math.exp(-(t-shot)*13)*Math.sin((t-shot)*45):0;
 const impact=frame===2&&t>=block?Math.exp(-(t-block)*9)*Math.sin((t-block)*55):0;
 const reveal=frame===2?smooth((t-arrival)/.28):1;
 // The two extremely wide action strips offer close-up pans rather than displaying
 // an unreadably small miniature. Last frame widens to hold both actors in view.
 const follow=frame===0?smooth((t-.35)/.32):0;
 const left=frame===0?mix(.045,.52,follow):frame===1?.60:mix(.30,.29,reveal);
 const span=frame===0?mix(.38,.39,follow):frame===1?.37:mix(.39,.64,reveal);
 const sx=sw*left,cw=sw*span;
 const scale=Math.min(W/cw,H/sh),dw=cw*scale,dh=sh*scale;
 const ox=(W-dw)*.5+(frame===0?-1.5*recoil:frame===2?4*impact:0),oy=(H-dh)*.5+impact*2;
 ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();ctx.imageSmoothingEnabled=true;
 // Use dark cinematic bars for the source's panoramic aspect ratio.
 ctx.fillStyle='#090b15';ctx.fillRect(0,0,W,H);
 ctx.drawImage(im,sx,sy,cw,sh,ox,oy,dw,dh);
 // Externally supplied coordinates reference the source frame and follow its camera.
 const at=(x,y)=>[ox+(x-left)*sw*scale,oy+y*dh];
 // Restrict all effects to the art frame (except a brief impact flash).
 ctx.beginPath();ctx.rect(ox,oy,dw,dh);ctx.clip();
 const since=t-shot;
 if(frame===0&&since>=0&&since<.23){
  const [x,y]=at(.805,.19);
  const a=1-since/.23;
  ctx.save();ctx.globalAlpha=a;ctx.shadowColor='#ffdca1';ctx.shadowBlur=20;
  cutPolygon([[x-5,y],[x+5,y-5],[x+21,y-19],[x+17,y-4],[x+44,y],[x+19,y+5],[x+28,y+20],[x+5,y+6]],'#ffba54');
  cutPolygon([[x,y],[x+12,y-4],[x+28,y],[x+11,y+5]],'#fffce4');
  ctx.restore();
  cutBullet(x+28+since*105,y,2.1,1);
 }
 if(frame===1){
  const q=clamp01((t-travel)/(arrival-travel)),[x,y]=at(.60+.15*q,.57-.03*q);
  ctx.save();ctx.globalAlpha=.75;
  for(let j=0;j<7;j++){const yy=y-24+j*8;cutLine(Math.max(0,x-73-j*3),yy,x+6,yy,'#e6f2ff77',.6);}
  ctx.restore();cutBullet(x,y,2+q*2.2,1);
 }
 if(frame===2){
  const u=t-block,[bx,by]=at(.34,.53),radius=Math.min(92,dh*.45);
  if(u<0){const q=clamp01((t-arrival)/(block-arrival));cutBullet(mix(0,bx,q),by,2.8,1);}
  // Bloom, expanding rim, layered ripples and glancing ricochet; characters are never hit.
  const shieldAge=t-(block-.15);
  if(shieldAge>=0){
   const expand=smooth(shieldAge/.15),pulse=u>=0?Math.exp(-u*4):0;
   ctx.save();ctx.globalAlpha=expand*(.84+.16*pulse);
   ctx.shadowColor='#6ee9ff';ctx.shadowBlur=11+20*pulse;
   const g=ctx.createRadialGradient(bx,by,5,bx,by,radius);
   g.addColorStop(0,'#91f5ff0c');g.addColorStop(.68,'#70dfff0c');g.addColorStop(1,'#66dfff58');
   ctx.strokeStyle='#99f2ff';ctx.lineWidth=1.5+2*pulse;ctx.fillStyle=g;
   ctx.beginPath();ctx.ellipse(bx,by,radius*.35*expand,radius*expand,-.11,0,Math.PI*2);ctx.fill();ctx.stroke();
   ctx.shadowBlur=0;ctx.strokeStyle='#d7fbffbb';ctx.lineWidth=.75;
   ctx.beginPath();ctx.ellipse(bx,by,radius*.30*expand,radius*.93*expand,-.11,0,Math.PI*2);ctx.stroke();
   ctx.restore();
  }
  if(u>=0&&u<.7){
   cutSpark(bx,by,u/.7,'#defcff');
   const ring=8+u*72;ctx.save();ctx.globalAlpha=1-u/.7;ctx.strokeStyle='#cffaff';ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(bx,by,ring*.45,ring,-.11,0,Math.PI*2);ctx.stroke();ctx.restore();
   if(u<.25)cutBullet(bx-80*u/.25,by-48*u/.25,Math.max(1,3-u*7),-1);
  }
  if(u>=0&&u<.12){ctx.fillStyle='rgba(203,245,255,'+(.22*(1-u/.12))+')';ctx.fillRect(0,0,W,H);}
 }
 // Never leave the face obscured by a caption or cover text.
 ctx.restore();
 cutSound(c,t,'gun',shot,96,.17);cutSound(c,t,'barrier',block,850,.25);cutSound(c,t,'ricochet',block+.08,1320,.17);
 return true;
}
// High-resolution, original full-body animation atlases. No drawn-on arms or stick weapons.
const DOG_APPROACH_SECONDS=1.8,DOG_CHALLENGE='マヌケがぁ！犬の匂いがすんだよぉーッ！',DOG_BATTLE_DECLARATION='ザコどもが。あいにく俺は魔改造タイプでね。\nお前たちをミンチにするのに1分とかかるまいよ。';
const dogAttackSheets=new Map();
let rozaRescueRecall=null;
function dogAttackSheet(key){
 if(!dogAttackSheets.has(key)){const im=new Image();im.decoding='async';im.src=new URL('./story-assets/rescue-'+key+'-1228.webp',location.href).href;dogAttackSheets.set(key,im);}
 return dogAttackSheets.get(key);
}
function warmDogAttack(){if(!rozaRescueRecall){rozaRescueRecall=new Image();rozaRescueRecall.src=altAsset('riri-shields-rain');}return ['cyborg','rain','roza-shield'].map(dogAttackSheet);}
function paintDogAttack(key,index,x,feet,height){
 const im=dogAttackSheet(key),cyborg=key==='cyborg',w=cyborg?320:272,h=cyborg?320:362,base=cyborg?310:321,body=cyborg?300:278;
 if(im.naturalWidth!==w*4||im.naturalHeight!==h*(cyborg?2:1))return false;
 const k=height/body;ctx.save();ctx.imageSmoothingEnabled=true;
 ctx.drawImage(im,index%4*w,Math.floor(index/4)*h,w,h,x-w*k*.5,feet-base*k,w*k,h*k);ctx.restore();return true;
}
function dogRozaShield(frame,x,feet){
 const im=dogAttackSheet('roza-shield'),w=320,h=320,k=.28; // Match the head scale of the proportion-corrected Mage.
 if(im.naturalWidth!==w*4||im.naturalHeight!==h)return false;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,frame*w,0,w,h,x-w*k/2,feet-306*k,w*k,h*k);ctx.restore();return true;
}
function dogRozaStanding(x,y,h,time){
 const cast=window.GedouDedicatedDialogueCast;
 if(!cast?.draw(ctx,'ロザ',x,y,h*.82,h,{chapter:4,time,facing:'E',reduced:puppetMotion.matches}))rescueDogSprite('ロザ',x,y,h,2,0);
}
function dogBackDoor(){
 // Recessed back entry: the vanishing point is inside the house and the pavement comes forward.
 ctx.save();
 const wall=ctx.createLinearGradient(259,14,388,125);wall.addColorStop(0,'#33313a');wall.addColorStop(1,'#171e2a');ctx.fillStyle=wall;ctx.fillRect(262,12,110,94);
 ctx.fillStyle='#10131a';ctx.fillRect(288,24,54,83);ctx.strokeStyle='#64626b';ctx.lineWidth=3;ctx.strokeRect(288,24,54,83);
 ctx.fillStyle='#424049';ctx.fillRect(343,24,11,83);
 for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#524a4a':'#3b383f';ctx.fillRect(343,i*10+27,11,8);}
 ctx.fillStyle='#b2aaa280';ctx.fillRect(349,63,3,4);
 const floor=ctx.createLinearGradient(0,100,0,169);floor.addColorStop(0,'#211f2a');floor.addColorStop(1,'#312d39');ctx.fillStyle=floor;
 ctx.beginPath();ctx.moveTo(288,106);ctx.lineTo(342,106);ctx.lineTo(395,169);ctx.lineTo(206,169);ctx.closePath();ctx.fill();
 for(let i=0;i<5;i++){const p=i/4,y=106+63*p;ctx.strokeStyle='#71616b44';ctx.beginPath();ctx.moveTo(288-82*p,y);ctx.lineTo(342+53*p,y);ctx.stroke();}
 ctx.restore();
}
function dogChallenge(c,body=DOG_CHALLENGE,phase='approach'){
 const line=$('line');if(!line)return;
 const existing=$('dog-challenge');if(existing)existing.remove();
 const notice=document.createElement('div');notice.id='dog-challenge';
 const name=document.createElement('h2');name.textContent='サイボーグ';name.style.margin='13px 0 0';
 const text=document.createElement('article');text.textContent=body;text.style.cssText='font-size:clamp(15px,3.6vw,22px);line-height:1.5;color:#fbe7d4;font-weight:600;margin:8px 0 12px;white-space:pre-wrap';
 if(phase==='declaration'){
  const spec=gameDirector.dialogue.character('サイボーグ','anger','face',{chapter:4});
  if(spec){
   notice.style.cssText='display:grid;grid-template-columns:clamp(60px,15vw,110px) minmax(0,1fr);gap:10px;align-items:start;';
   const face=document.createElement('div');face.style.cssText='position:relative;aspect-ratio:1;overflow:hidden;border:1px solid #88735b;border-radius:5px;background:#151b27;margin-top:8px';face.append(makeFaceImage(spec,'サイボーグ'));
   const copy=document.createElement('div');copy.append(name,text);notice.append(face,copy);
  }else notice.append(name,text);
 }else notice.append(name,text);
 line.before(notice);c.speech=notice;c.speechPhase=phase;
}
function paintRescueCut(now){
 const c=rescueCut;if(!c||mode!=='dialogue')return false;
 if(c.kind==='nanashi-stomp')return paintNanashiStomp(now,c);
 const t=Math.min(c.duration,Math.max(0,(now-c.start)/1000));
 ctx.save();ctx.fillStyle='#111827';ctx.fillRect(0,0,400,204);
 const bg=ctx.createLinearGradient(0,0,0,170);bg.addColorStop(0,'#20293b');bg.addColorStop(1,c.kind==='dog'?'#564052':'#25334f');ctx.fillStyle=bg;ctx.fillRect(0,0,400,169);
 for(let i=0;i<5;i++){ctx.fillStyle='#131d2e';ctx.fillRect(14+i*91,13,20,155);}
 ctx.fillStyle='#172132';ctx.fillRect(0,169,400,35);cutLine(0,169,400,169,'#687487',1);
 if(c.kind==='dog'){
  dogBackDoor();
  if(t<DOG_APPROACH_SECONDS){
   const q=puppetMotion.matches?1:smooth(t/DOG_APPROACH_SECONDS),pace=smooth(t/.60),height=mix(27,118,q);
   const dx=mix(314,280,q),dy=mix(106,166,q),runFrame=Math.min(3,Math.floor((t/DOG_APPROACH_SECONDS)*4));
   rescueDogSprite('コロ',mix(169,96,pace),167,30,2,0);
   const shield=smooth((t-1.03)/.70);if(t<1.03)dogRozaStanding(143,163,100,now);else dogRozaShield(shield<.63?0:1,mix(143,127,shield),166);
   paintDogAttack('cyborg',runFrame,dx,dy,height);
   if(!puppetMotion.matches)for(let i=0;i<3;i++)cutSound(c,t,'run'+i,.22+i*.43,78+i*9,.09);
   ctx.restore();return true;
  }
  if(c.speechPhase==='approach'){c.speech?.remove();c.speech=null;c.speechPhase='attack';}
  const u=t-DOG_APPROACH_SECONDS,hit=.86,threat=1.65,intervene=2.12;
  const p=smooth((u-.30)/.55),hurt=smooth((u-hit)/.26);
  const rx=127-5*hurt,ry=166;
  let cy=280-63*p+37*smooth((u-1.35)/.45)-20*smooth((u-1.82)/.35)+58*smooth((u-intervene)/.30);
  rescueDogSprite('コロ',96,167-3*hurt,30,2,u);
  dogRozaShield(u<hit?1:u<hit+.24?2:3,rx,ry);
  let frame=u<.61?4:u<1.05?5:u<threat?6:u<2.03?7:u<2.27?5:6;
  if(frame===5&&u<hit)cy-=8*smooth((u-.61)/.25);
  if(frame===5&&u<1.05){ctx.save();ctx.translate(cy+20,166);ctx.rotate(-.40);paintDogAttack('cyborg',frame,0,0,118);ctx.restore();}else paintDogAttack('cyborg',frame,cy,166,118);
  if(u>=hit){
   cutSpark(rx+42,112,(u-hit)/.26,'#ffe1ac');cutSound(c,u,'hit',hit,62,.22);
   const j=clamp01((u-hit)/.14);if(j<1){ctx.save();ctx.globalAlpha=(1-j)*.8;for(let i=0;i<3;i++)cutLine(rx+40+i*3,108+i*6,rx+27-i*2,104+i*8,'#e8c7a7',1.1);ctx.restore();}
  }
  if(u>=1.65){
   const q=smooth((u-1.65)/.46),r=smooth((u-1.70)/.39),px=mix(-25,59,r);
   rescueDogSprite('メイジ',mix(12,178,q),166,110,2,u,Math.floor(u*10)%4);
   const rainFrame=u<1.91?0:u<2.02?1:u<2.13?2:3;
   paintDogAttack('rain',rainFrame,px,173,101);
  }
  if(u>=intervene){cutBarrier(193,110,55,(u-intervene));cutSpark(196,98,(u-intervene)/.55,'#b5edff');cutSound(c,u,'block',intervene,650,.28);}
  cutCaption(u<hit?'コロをかばうロザ':u<intervene?'被弾しても、コロを離さない。':'追撃寸前、メイジとレインが割って入る。');
 }else if(c.kind==='rain-shot'){
  const shot=.62,fireAge=t-shot,flash=fireAge>=0&&fireAge<.12?1-fireAge/.12:0;
  const x=97,y=168;
  // A short close angle follows the gun and muzzle flash, not a replacement for the wider dialogue staging.
  ctx.save();ctx.translate(-35,-24);ctx.scale(1.21,1.21);
  rescueDogSprite('レイン',x,y,101,2,2.18);rainAim(x,y,(t-.15)/.28,flash);
  if(fireAge>=0&&fireAge<.18)cutBullet(mix(x+51,350,fireAge/.18),100,1.8,1);
  ctx.restore();
  cutSound(c,t,'rain-shot',shot,101,.13);
 }else{
  if(paintHellorCinematic(c,t)){ctx.restore();return true;}
  // Fallback if the special cinematic sheet is unavailable.
  const shot=.42,pov=.82,block=1.48;
  if(t<pov){
   cutSprite('ヘルオル',78,164,124,2,t);cutSprite('那由多',320,166,78,6,t);
   cutLine(92,99,118,98,'#c1c7d4',5);
   if(t>=shot){const q=clamp01((t-shot)/(pov-shot));cutBullet(mix(119,230,q),98,3,1);cutSpark(119,98,(t-shot)/.18);cutSound(c,t,'gun',shot,96,.17);}
   cutCaption('ヘルオルの銃撃');
  }else{
   // Forced perspective: the projectile rapidly enlarges toward the viewer.
   const q=clamp01((t-pov)/(block-pov));
   cutSprite('ヘルオル',200,143,65,0,t);
   for(let j=0;j<10;j++){const a=j*Math.PI/5;cutLine(200+Math.cos(a)*70,96+Math.sin(a)*42,200+Math.cos(a)*(88+q*125),96+Math.sin(a)*(60+q*85),'#9baac344',1);}
   if(t<block){cutBullet(mix(200,209,q),mix(90,103,q),2+q*q*15,1);}
   if(t>=block){const u=t-block;cutBarrier(209,103,82,u);cutSpark(209,103,u/.55,'#c8f7ff');if(u<.55)cutBullet(209+u*180,103-u*75,Math.max(2,13-u*20),1);cutSound(c,t,'barrier',block,850,.25);cutSound(c,t,'ricochet',block+.08,1320,.17);}
   if(t>block&&t<block+.12){ctx.fillStyle='#c6f3ff55';ctx.fillRect(0,0,400,180);}
   cutCaption(t<block?'那由多の視界 — 迫る銃弾':'直撃寸前、バリアが展開する。');
  }
 }
 ctx.restore();return true;
}
function waitStoryImage(im){return new Promise((resolve,reject)=>{if(!im){reject(Error('missing image'));return;}if(im.complete){im.naturalWidth?resolve(im):reject(Error('image unavailable'));return;}let timer;const clean=()=>{clearTimeout(timer);im.removeEventListener('load',ok);im.removeEventListener('error',fail);},ok=()=>{clean();resolve(im)},fail=()=>{clean();reject(Error('image unavailable'));};im.addEventListener('load',ok,{once:true});im.addEventListener('error',fail,{once:true});timer=setTimeout(fail,15000);});}
function startRescueCut(kind,advance,replay,onFinish=null){
 const epoch=directionEpoch,valid=()=>mode==='dialogue'&&directionEpoch===epoch&&advance.isConnected;
 advance.disabled=true;replay.disabled=true;delete art.dataset.pictureError;art.dataset.cutAssetPending='true';
 const cast=window.GedouDedicatedDialogueCast;
 const requested=kind==='barrier'?[warmHellorCinematic()]:kind==='dog'?[...warmDogAttack(),...['koro','mage'].map(dogAtlas),...(cast?.prepare('ロザ')||[])]:kind==='rain-shot'?[dogAtlas('rain')]:kind==='nanashi-stomp'?[...['ナナシ','ヘルオル'].flatMap(name=>cast?.prepare(name)||[]),...(cast?.warmNanashiDown?.()||[])]:[];
 Promise.all(requested.map(waitStoryImage)).then(()=>{
  if(!valid())return;delete art.dataset.cutAssetPending;
  const c={kind,start:performance.now(),duration:kind==='nanashi-stomp'?3.20:kind==='dog'?DOG_APPROACH_SECONDS+3.1:kind==='rain-shot'?1.24:3.75,sounds:new Set()};rescueCut=c;if(kind==='dog')dogChallenge(c);
  setTimeout(()=>{if(rescueCut!==c||!valid())return;if(onFinish){onFinish();return;}if(kind==='dog')dogChallenge(c,DOG_BATTLE_DECLARATION,'declaration');advance.disabled=false;replay.disabled=false;},c.duration*1000);
 }).catch(()=>{if(!valid())return;delete art.dataset.cutAssetPending;art.dataset.pictureError='true';if(kind==='dog')dogChallenge({},DOG_BATTLE_DECLARATION,'declaration');advance.disabled=false;replay.disabled=false;});
}
// Preload the existing field art without blocking game startup.
function warmRescue(){warmHellorCinematic();warmGeoDiscovery();warmRehabHand();for(const id of Object.keys(dogAtlases))dogAtlas(id);for(const n of ['ロザ','コロ','サイボーグ','メイジ','レイン','那由多','ヘルオル'])for(const d of [0,2,6]){try{const im=new Image();im.src=fieldFrameUrl(n,d,0);rescueImages.set(n+'|'+d+'|0',im);}catch{}}}

// Chapter 6 authored defeat beat: grounded actor, stomp, hissing sparks and mechanical burst.
const nanashiStompRow='通路｜ヘルオルは倒れたナナシを足で踏み躙った。';
const nanashiBattleAt=data[6].events.findIndex(e=>e.startsWith('!ナナシ｜')),nanashiExitAt=data[6].events.indexOf('時系列｜アジトを脱出した後');
const nanashiDownAfterBattle=(chapter,i)=>chapter===6&&nanashiBattleAt>=0&&i>nanashiBattleAt&&(nanashiExitAt<0||i<nanashiExitAt);
const nanashiStompLeadRows=new Set(['ナナシ｜ヘルオル……様……','ヘルオル｜ナナシ……お前弱かったんだなァ！','ヘルオル｜ご苦労！安らかに眠れ！']);
let roundTableBoomVisit=null;
function playRoundTableBoom(row){
 if(state.c!==6||row!=="円卓の間｜ドガァン！"){roundTableBoomVisit=null;return;}
 if(roundTableBoomVisit===state.i)return;roundTableBoomVisit=state.i;
 if(!audible||document.hidden)return;
 if(ac?.state==="running"){nanashiStompFx(true);return;}
 unlockStoryAudio();const visit=state.i;
 if(ac?.state==="running")nanashiStompFx(true);
 else ac?.resume().then(()=>{if(audible&&!document.hidden&&mode==="dialogue"&&state.c===6&&state.i===visit&&roundTableBoomVisit===visit)nanashiStompFx(true);}).catch(()=>{});
}
function nanashiStompFx(boom,index=0){if(audible&&ac?.state==='running')window.GedouStoryEffects.stomp(ac,ac.destination,boom,index);}
function nanashiStompActor(name,x,y,h,now){
 const cast=window.GedouDedicatedDialogueCast;if(cast?.hasCanonical(name)){cast.draw(ctx,name,x,y,h*.85,h,{chapter:6,time:now,reduced:true});return;}
 cutSprite(name,x,y,h,2,now);
}
function paintNanashiStomp(now,c=null){
 const reduced=puppetMotion.matches;
 const t=c?Math.min(c.duration,Math.max(0,(now-c.start)/1000)):-1;
 const hit=.77,boom=1.80,age=t-boom;
 const flash=t>=boom?(1-clamp01(age/.18)):0;
 ctx.save();
 if(!reduced&&age>=0&&age<.33){const a=(1-age/.33)*5;ctx.translate(Math.cos(age*121)*a,Math.sin(age*163)*a);}
 const bg=ctx.createLinearGradient(0,0,0,204);
 bg.addColorStop(0,'#131925');bg.addColorStop(.7,'#283447');bg.addColorStop(.8,'#171e2a');bg.addColorStop(1,'#10151c');
 ctx.fillStyle=bg;ctx.fillRect(-10,-10,420,224);
 for(let j=0;j<5;j++){ctx.fillStyle='#121a29';ctx.fillRect(16+j*93,9,24,151);cutLine(37+j*93,9,37+j*93,160,'#445161',1);}
 cutLine(-10,166,410,166,'#5c6778',1);
 for(let j=0;j<5;j++)cutLine(200+(j-2)*92,166,200+(j-2)*162,204,'#3c4655',.8);
 // Nanashi is already fully horizontal, not a standing silhouette. Floor shadow anchors the rotated sprite.
 if(t<boom){
  // Reuse the authored prone frame, rather than rotating a standing body.
  if(!window.GedouDedicatedDialogueCast?.drawNanashiDown?.(ctx,251,164,145,140)){
  ctx.save();ctx.fillStyle='#05081080';ctx.beginPath();ctx.ellipse(251,161,70,5,0,0,Math.PI*2);ctx.fill();
  ctx.translate(181,139);ctx.rotate(Math.PI/2);
  nanashiStompActor('ナナシ',0,0,117,now);ctx.restore();
  }
 }
 const approach=c?smooth(t/.40):0;
 const raise=c&&t< hit?smooth((t-.34)/.22)*(1-smooth((t-.59)/.18)):0;
 const press=c?smooth((t-hit)/.06)*(1-smooth((t-1.72)/.12)):0;
 const hx=151+approach*48,hy=166-press*3;
 // Draw rear body separately from the front boot; swing the actual clipped artwork about the knee.
 const pivotX=hx+9,pivotY=hy-45;
 ctx.save();ctx.beginPath();ctx.rect(0,0,400,204);ctx.rect(hx+1,hy-51,40,56);ctx.clip('evenodd');nanashiStompActor('ヘルオル',hx,hy,143,now);ctx.restore();
 ctx.save();ctx.translate(pivotX,pivotY);ctx.rotate(-raise*.94-press*.23);
 ctx.translate(-pivotX,-pivotY);ctx.beginPath();ctx.rect(hx+1,hy-51,40,56);ctx.clip();nanashiStompActor('ヘルオル',hx,hy,143,now);ctx.restore();
 const fx=231,fy=146,pulses=[hit,.99,1.23,1.49];
 if(c){
  for(const [j,at] of pulses.entries()){
   const u=t-at;
   if(u>=0&&!c.sounds.has('hiss'+j)){c.sounds.add('hiss'+j);if(u<.17)nanashiStompFx(false,j);}
   if(u>=0&&u<.25){
    ctx.save();ctx.globalAlpha=(1-u/.25);ctx.shadowColor='#ffa45f';ctx.shadowBlur=7;
    for(let k=0;k<10+j*2;k++){const a=k*2.399+j*.77,r=3+u*(120+j*32);cutLine(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.44,fx+Math.cos(a)*(r+8+j*2),fy+Math.sin(a)*(r+8)*.62,k%3?'#ffdcb0':'#6cdeff',1.3);}
    ctx.restore();
   }
  }
  if(age>=0&&!c.sounds.has('boom')){c.sounds.add('boom');if(age<.65)nanashiStompFx(true);}
  if(age>=0){
   const u=clamp01(age/1.17);ctx.save();ctx.globalAlpha=1-u;
   for(let i=0;i<44;i++){
    const a=i*2.399,spd=35+(i*47%130),r=spd*age;
    const x=fx+Math.cos(a)*r,y=fy-10+Math.sin(a)*r*.6-age*36+age*age*51;
    if(y>169)continue;
    if(i%4===0){ctx.save();ctx.translate(x,y);ctx.rotate(a+age*4);cutPolygon([[-4,-2],[5,-1],[3,3],[-3,4]],i%8?'#a8aeb8':'#354452','#151e29');ctx.restore();}
    else{cutLine(x,y,x-Math.cos(a)*(6+age*6),y-Math.sin(a)*5,i%3?'#ffd593':'#9deeff',1.5);}
   }
   for(let j=0;j<5;j++){
    const r=8+age*(38+j*13);ctx.beginPath();ctx.arc(fx+(j-2)*15,fy-12+j%2*6-age*7,r,0,Math.PI*2);
    ctx.fillStyle=j%2?'#34425235':'#71839924';ctx.fill();
   }
   ctx.restore();
   if(flash>0&&!reduced){ctx.fillStyle='rgba(255,240,197,'+(flash*.44)+')';ctx.fillRect(-10,-10,420,224);}
   if(age<.48){ctx.save();ctx.globalAlpha=(1-age/.48)*.7;ctx.strokeStyle='#ffd28b';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(fx,fy,12+age*150,5+age*80,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
  }
 }
 ctx.restore();return true;
}
function nanashiPebbleBeat(){
 if(mode!=='dialogue'||state?.c!==6)return '';
 const rows=data[6].events,first=rows.indexOf(nanashiCheckStart),last=rows.indexOf(nanashiCheckLast);
 if(first<0||state.i<first||state.i>last)return '';
 const row=rows[state.i];return row===nanashiCheckStart?'start':row===nanashiCheckSneak?'sneak':row===nanashiCheckThrow?'throw':'after';
}
const NANA_SNEAK_MS=1050,NANA_THROW_MS=1180;
function paintNanashiPebble(now){
 const beat=nanashiPebbleBeat();if(!beat)return false;
 const cast=window.GedouDedicatedDialogueCast;if(!cast)return false;
 const reduced=puppetMotion.matches,age=Math.max(0,now-puppetStart),foot=158;
 const p=beat==='sneak'?(reduced?1:Math.min(1,age/NANA_SNEAK_MS)):beat==='start'?0:1;
 const ease=p*p*(3-2*p),rx=182+39*ease,nx=326;
 // All three use their existing HD conversation sprites; Nanashi remains prone throughout.
 ctx.save();try{
  ctx.translate(140,0);ctx.scale(-1,1);cast.draw(ctx,'メイジ',70,foot,110,147,{chapter:6,time:now,reduced:true,neutralPreview:true});
 }finally{ctx.restore();}
 cast.drawNanashiDown(ctx,nx,foot,139,141);
 cast.drawRozaPebble(ctx,rx,foot,125,141,{beat,age,reduced});
 if(beat==='throw'||beat==='after'){
  // Release from Roza's hand, arc toward Nanashi's armor, bounce once and settle.
  const elapsed=beat==='after'||reduced?NANA_THROW_MS:age;
  if(elapsed>=350){
   const q=Math.min(1,(elapsed-350)/390),bounce=Math.max(0,Math.min(1,(elapsed-740)/300));
   const sx=q<1?rx+34+(nx-15-rx-34)*q:nx-15+13*bounce;
   const sy=q<1?foot-69+53*q-31*Math.sin(Math.PI*q):foot-16+15*bounce-8*Math.sin(Math.PI*bounce);
   ctx.save();ctx.translate(sx,sy);ctx.rotate(q*4+bounce*3);ctx.fillStyle='#292b34';ctx.strokeStyle='#c3b9a5';ctx.lineWidth=.65;
   ctx.beginPath();ctx.moveTo(-2.7,-1);ctx.lineTo(-.7,-2.6);ctx.lineTo(2.6,-1.2);ctx.lineTo(2,1.8);ctx.lineTo(-1.4,2.5);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.restore();
  }
 }
 ctx.save();ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.shadowOffsetY=1;ctx.textAlign='center';
 for(const [n,x] of [['メイジ',70],['ロザ',rx],['ナナシ',nx]]){ctx.fillStyle=n===speaker?'#ffe9c0':'#d8e0e8';ctx.font=(n===speaker?'bold ':'')+'11px sans-serif';ctx.fillText(n,x,foot+12,114);}
 ctx.restore();return true;
}
function paintNanashiStompLead(now){
 if(mode!=='dialogue'||state?.c!==6||!nanashiStompLeadRows.has(data[6].events[state.i]))return false;
 return paintNanashiStomp(now);
}

// Title artwork uses the active saved scenario, not a fixed cast.
function resolveTitleCast(chapters, progress, resolveCast) {
  const initial=['メイジ','レイン'];
  const chapter=progress && chapters[progress.c];
  if(!chapter || !chapter.events.length) return initial;
  // Author-directed title tableau: Azure Seeker, final confrontation and its aftermath.
  if(progress.c===2||progress.c===13||progress.c===14)return initial;
  const i=Math.min(Math.max(0,progress.i),chapter.events.length-1);
  const event=chapter.events[i]||'';
  const parts=event.split('｜');
  const party=event[0]==='@'?parts[1]:event[0]==='!'?parts[2]:null;
  const names=party?party.split(','):resolveCast(chapter,i,parts[0],parts[1]||'');
  return [...new Set(names.map(n=>n.trim()).filter(n=>n&&!progress.lost?.includes(n)))];
}
function titleRainMasked(progress){return Boolean(progress?.lost?.includes('レイン'));}
let titleCharacters=[];
// A finite beat tied to accepted dialogue navigation; no timer or input state.
const puppetMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const rozaRetortLine=()=>state?.c===4&&speaker==='ロザ'&&/^銃刀法違反ん{2,}[！!]+$/.test(line);
const warningExitLine=()=>state?.c===4&&speaker==='ロザ'&&line==='誰だよ！？';
const streetEntranceLine=()=>state?.c===4&&data[4].events[state.i]===streetEntranceRow;
const streetJoinLine=()=>state?.c===4&&data[4].events[state.i]===rainStreetArrival;
const streetReflectionRow=row=>row==='ロザ｜……俺が元々したかったことってこういうことだったよな'||row==='ロザ｜ほとんどあいつ一人で戦ってたケド……';
const STREET_JOIN_MS=900,STREET_PAN=72;
const streetJoinProgress=(age,reduced)=>{const p=reduced?1:Math.max(0,Math.min(1,age/STREET_JOIN_MS));return p*p*(3-2*p);};
function streetPanAt(t){if(mode!=='dialogue'||state?.c!==4)return 0;const events=data[4].events,join=events.indexOf(rainStreetArrival),finish=events.indexOf('レイン｜こちらの州では合法よ。そんなこと言ってたら、あなた死ぬわよ。');if(state.i<join||state.i>finish)return 0;return STREET_PAN*(state.i===join?streetJoinProgress(t-puppetStart,puppetMotion.matches):1);}
const STREET_ENTRANCE_MS=580;
const streetEntryProgress=(age,reduced)=>reduced?1:Math.max(0,Math.min(1,age/STREET_ENTRANCE_MS));
const WARNING_EXIT_DELAY=100,WARNING_EXIT_MOTION=600,WARNING_EXIT_MS=WARNING_EXIT_DELAY+WARNING_EXIT_MOTION;
const warningExitProgress=(age,reduced)=>reduced?1:Math.max(0,Math.min(1,(age-WARNING_EXIT_DELAY)/WARNING_EXIT_MOTION));
let rozaRetortSheet=null;
function warmRozaRetort(){
 if(!rozaRetortSheet){
  rozaRetortSheet=new Image();rozaRetortSheet.decoding='async';
  rozaRetortSheet.src=new URL('./story-assets/roza-retort.webp',document.baseURI).href;
 }
}
function paintRozaRetort(t,cx,base,bw,bh){
 const im=rozaRetortSheet;
 if(im?.naturalWidth!==640||im.naturalHeight!==184)return false;
 const age=Math.max(0,t-puppetStart),i=puppetMotion.matches?1:age<40?0:age<165?1:age<265?2:3;
 const k=Math.min(bw/160,bh/184),w=160*k,h=184*k;
 ctx.imageSmoothingEnabled=false;ctx.drawImage(im,160*i,0,160,184,cx-w/2,base-h,w,h);
 return true;
}

let puppetStart=-Infinity;
function puppetPose(t,n,names,c){
 if(n==='ロザ'&&activeRozaCheer())return;
 if(t-puppetStart>250||mode!=='dialogue'||puppetMotion.matches||c===0||rescueCut||stage.querySelector('.scene:not([hidden])')||!names.includes(speaker)||line===gunDrawLine)return;
 const loud=/[！!]/.test(line),gag=c===4&&/銃刀法違反|こちらの州では合法/.test(line);
 const quiet=[12,13,14].includes(c)||/死んだ|遺骨|葬|ごめん|死な|帰ってこない/.test(line);
 // Rain and M-AGE keep stable marks in ordinary dialogue; authored gags/cuts remain.
 if((n==='レイン'||n==='メイジ')&&!gag)return;
 const active=n===speaker||c===6&&n==='ヘルオル'&&line.endsWith('アルゲノンさんよォ？');
 const partner=names.find(a=>a!==speaker&&(gag?(a==='ロザ'||a==='レイン'):true));
 if(!active&&(n!==partner||quiet||(!loud&&!gag)))return;
 // The held weapon sprite stays on its established marks.
 if(n==='レイン'&&gunHoldLine())return;
 const p=(t-puppetStart-(active?0:32))/(gag?218:active?185:150);
 if(p<=0||p>=1)return;
 const peak=Math.sin(p*Math.PI), recoil=Math.sin(p*Math.PI*2)*(1-p);
 const power=quiet?.24:gag?1.4:loud?1:.46,side=active?1:-1;
 return [side*recoil*2.8*power,-peak*(active?8:4)*power,side*recoil*.105*power,1+peak*(active?.035:.017)*power];
}
let openingEarthAge=-1,shelterPanSkipped=false;
const nayutaBattleAt=data[5].events.findIndex(e=>e.startsWith('!那由多｜'));
const nayutaTimeskipAt=data[5].events.findIndex((e,i)=>i>nayutaBattleAt&&(e.startsWith('時系列｜')||e.startsWith('@')));
const nayutaHeadLine='メイジを見た那由多は、ロザの肩に飛び乗った。';
const rozaNeckLine='那由多お前……首が……';
const evacuationSheet=new Image();
evacuationSheet.src=new URL('../v2.1/evacuation-family.webp',document.baseURI).href;
const centaurSheet=new Image();
centaurSheet.src=new URL('../v2.1/evacuation-centaur.webp',document.baseURI).href;
function paintRozaDogRecall(){
 if(mode!=='dialogue'||state?.c!==4||data[4].events[state.i]!==rozaDogRecallRow)return false;
 trackStoryImage(dogAttackSheet('roza-shield'));trackStoryImage(dogAtlas('koro'));
 ctx.save();
 const bg=ctx.createLinearGradient(0,0,0,169);bg.addColorStop(0,'#20293b');bg.addColorStop(1,'#564052');ctx.fillStyle=bg;ctx.fillRect(0,0,400,169);
 for(let i=0;i<5;i++){ctx.fillStyle='#131d2e';ctx.fillRect(14+i*91,13,20,155);}
 ctx.fillStyle='#172132';ctx.fillRect(0,169,400,35);cutLine(0,169,400,169,'#687487',1);
 dogBackDoor();
 // Reuse the actual rescue pose; the loyal dog remains under Roza's body.
 ctx.translate(200,167);ctx.scale(1.48,1.48);ctx.translate(-127,-166);
 rescueDogSprite('コロ',96,164,30,2,1.1);
 dogRozaShield(3,122,166);
 ctx.restore();return true;
}
function drawEvacuation(t){
 if(mode!=='dialogue'||state?.c!==4)return false;
 const rowText=data[4].events[state.i];
 const reflect=streetReflectionRow(rowText);
 const beat=evacBeats.get(rowText)||(rowText===rozaCivilianRecallRow?'recall':reflect?'reflect':streetJoinLine()?'join':null);if(!beat)return false;
 const reduced=puppetMotion.matches,age=Math.max(0,t-puppetStart),progress=reduced?1:smooth(age/950);
 const early=['report','threat','fright'].includes(beat);
 if(early)window.GedouDedicatedDialogueCast?.warm(['ロザ','メイジ']);
 const recoil=beat==='fright'&&!reduced?Math.sin(Math.PI*progress)*12:0;
 const familyX=beat==='recall'?mix(108,36,progress):early?108-recoil:beat==='shield'?mix(108,80,progress):beat==='retreat'?mix(72,-126,progress):beat==='thanks'?58:mix(58,-100,progress);
 const running=['shield','retreat','leave','recall'].includes(beat)&&progress<1;
 const frame=running&&Math.floor(age/125)%2===1?1:0;
 const family=(row,x,y,h,pose=frame)=>{
  if(evacuationSheet.naturalWidth===384&&evacuationSheet.naturalHeight===440){
   const k=h/190,w=192*k,dy=y-209*k;
   ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(evacuationSheet,pose*192,row*220,192,220,x-w/2,dy,w,220*k);ctx.restore();
  }else{
   cutSprite(row?'子ども':'母親',x,y,h,6,t,running?1+pose:0);
  }
 };
 // A street tableau: the civilians stay on the protected side of Roza.
 const threatened=early||['shield','retreat','confront'].includes(beat);
 const adult=(n,x,y,h,shake=false,turn=false)=>{
  const a=shake&&!reduced?Math.sin(t/48)*1.8:0;
  ctx.save();ctx.translate(a,0);if(turn){ctx.translate(x*2,0);ctx.scale(-1,1);}
  if(!window.GedouDedicatedDialogueCast?.draw(ctx,n,x,y,110,h,{chapter:4,time:t,age,reduced}))sceneSprite(n,x,y,h/116,1,t);
  ctx.restore();
 };
 if(beat==='reflect'||beat==='join'){
  const q=beat==='join'?streetJoinProgress(age,reduced):0,pan=beat==='join'?streetPanAt(t):0;
  adult('ロザ',194-pan,170,135,false,q>.18);adult('メイジ',248-pan,170,138,false,q>.18);
  if(beat==='join')adult('レイン',mix(500,326,q)-pan,170,124);
  return true;
 }
 // Roza rushes in first when he actually intervenes; Mage follows a beat later.
 const shielding=beat==='shield',faceThreat=shielding||beat==='retreat'||beat==='confront';
 const rp=shielding&&!reduced?smooth(age/380):1,mp=shielding&&!reduced?smooth((age-430)/480):1;
 const heroes=early?[]:[
  {n:'ロザ',x:mix(-70,194,rp),y:170-16*Math.sin(Math.PI*rp),h:135,visible:!shielding||reduced||age>=0,shake:threatened&&rp===1},
  {n:'メイジ',x:mix(-80,248,mp),y:170-11*Math.sin(Math.PI*mp),h:138,visible:!shielding||reduced||age>=430,shake:false}
 ];
 const renderHero=v=>{if(v.visible)adult(v.n,v.x,v.y,v.h,v.shake,faceThreat);}
 // Keep the family in view as the heroes cross behind them before taking their positions.
 const behind=v=>shielding&&v.x<familyX+52;
 heroes.filter(behind).forEach(renderHero);
 if(beat==='retreat'){
  // The running poses have outstretched hands. Their scaled hand points coincide
  // at familyX+32,105, so the pair travels and bobs as one linked unit.
  if(progress<1){
   const bob=Math.sin(age/52)*1.8,rock=Math.sin(age/83)*.035;
   ctx.save();ctx.translate(familyX+32,105+bob);ctx.rotate(rock);ctx.translate(-(familyX+32),-105);
   family(0,familyX,167,104,1);family(1,familyX+63,160,82,1);ctx.restore();
  }
 }else if(beat==='recall'){family(0,familyX,167,104,running?frame:1);family(1,familyX+63,160,82,running?frame:1);}
 else if(beat!=='confront'&&(beat!=='leave'||progress<1)){family(0,familyX,167,104);family(1,familyX+35,169,67);}
 heroes.filter(v=>!behind(v)).forEach(renderHero);
 if(threatened){
  adult('追手',382,167,115);
  const cx=beat==='report'?330:beat==='threat'?mix(310,300,progress):beat==='fright'?300:326;
  if(centaurSheet.naturalWidth===512&&centaurSheet.naturalHeight===256){
   const frame=beat==='threat'||beat==='fright'?1:0,k=.78;
   ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(centaurSheet,frame*256,0,256,256,cx-128*k,171-238*k,256*k,256*k);ctx.restore();
  }else adult('サイボーグ',cx,170,130);
 }
 return true;
}
// Dedicated rehab keyframes: Nayuta looks away, offers her hand, grips Roza's hand.
// Keep the discovery art visible even before the expandable illustration layer finishes painting.
let geoDiscoveryImage=null;
function warmGeoDiscovery(){
 if(geoDiscoveryImage)return geoDiscoveryImage;
 const im=new Image();im.decoding='async';im.src=new URL('./rain-bun/geo-remains.webp',location.href).href;return geoDiscoveryImage=im;
}
function paintGeoDiscovery(){
 if(mode!=='dialogue'||state?.c!==8||!geoDiscoveryRows.includes(data[8].events[state.i]))return false;
 const im=warmGeoDiscovery();if(!im.complete||!im.naturalWidth){trackStoryImage(im);return true;}
 const W=400,H=204,k=Math.min(W/im.naturalWidth,H/im.naturalHeight),dw=im.naturalWidth*k,dh=im.naturalHeight*k;
 ctx.save();ctx.fillStyle='#090b15';ctx.fillRect(0,0,W,H);ctx.imageSmoothingEnabled=true;ctx.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);ctx.restore();return true;
}
let rehabHandSheet=null;
function warmRehabHand(){
 if(rehabHandSheet)return rehabHandSheet;
 const im=new Image();im.decoding='async';im.src=new URL('./story-assets/nayuta-rehab-hand.webp?v=1225',location.href).href;return rehabHandSheet=im;
}
function paintRehabHand(t){
 if(mode!=='dialogue'||state?.c!==8||data[8].events[state.i]!=='那由多｜ん……。'||!data[8].events[state.i-1]?.includes('片手を差し出した'))return false;
 const im=warmRehabHand();if(!im.complete||!im.naturalWidth||!im.naturalHeight){trackStoryImage(im);puppetStart=performance.now();return true;}
 const age=puppetMotion.matches?2000:Math.max(0,t-puppetStart);
 const cuts=[0,300,740,1150],frame=age>=cuts[3]?3:age>=cuts[2]?2:age>=cuts[1]?1:0;
 const cw=Math.floor(im.naturalWidth/2),ch=Math.floor(im.naturalHeight/2),W=400,H=204;
 const scale=Math.min(W/(cw-4),H/(ch-4)),dw=(cw-4)*scale,dh=(ch-4)*scale,ox=(W-dw)/2,oy=(H-dh)/2;
 const drawFrame=f=>ctx.drawImage(im,(f%2)*cw+2,Math.floor(f/2)*ch+2,cw-4,ch-4,ox,oy,dw,dh);
 ctx.save();ctx.fillStyle='#090b15';ctx.fillRect(0,0,W,H);ctx.imageSmoothingEnabled=true;
 const blend=frame?Math.min(1,(age-cuts[frame])/80):1;
 if(frame&&blend<1){drawFrame(frame-1);ctx.globalAlpha=blend;}drawFrame(frame);
 ctx.restore();return true;
}
let refusalStance=null;
let refusalMage=null,refusalSfx=null;
function prepareRefusal(){if(!refusalMage){refusalMage=new Image();refusalMage.decoding='async';refusalMage.src=new URL('../v1.6.54/sprite-art/active-chibi-mage.webp',location.href).href;}if(!refusalSfx){refusalSfx=new Audio(new URL('./refusal-shing.mp3?v=1227',location.href).href);refusalSfx.preload='auto';refusalSfx.volume=.90;refusalSfx.setAttribute('playsinline','');}}
function refusalShing(){
 audible=readAudioPreference();if(!audible)return;prepareRefusal();
 unlockStoryAudio();const ring=()=>{if(!ac||ac.state!=='running'||refusalStance?.epoch!==directionEpoch)return;
  try{const t=ac.currentTime;
   for(const [hz,amp,d] of [[1740,.11,.22],[3310,.085,.33],[4870,.035,.21]]){
    const o=ac.createOscillator(),g=ac.createGain();o.type=hz===1740?'triangle':'sine';o.frequency.setValueAtTime(hz*1.14,t);o.frequency.exponentialRampToValueAtTime(hz,t+.07);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.011);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.01);
   }
  }catch(e){console.warn('Stance audio unavailable',e);}
 };
 const alternate=()=>{if(ac?.state==='running')ring();else ac?.resume().then(ring).catch(()=>{});};
 // Start the recorded original sound from the actual choice gesture, not a delayed timer.
 try{refusalSfx.currentTime=0;const p=refusalSfx.play();if(p?.catch)p.catch(alternate);}catch{alternate();}
}
function paintRefusalStance(t){
 if(mode!=='dialogue'||state?.c!==13||data[13].events[state.i]!==algenonOfferChoice||refusalStance?.epoch!==directionEpoch)return false;
 const age=t-refusalStance.start,p=puppetMotion.matches?1:Math.max(0,Math.min(1,age/190)),mageX=110+p*7;
 if(refusalMage?.complete&&refusalMage.naturalWidth){
  const cw=refusalMage.naturalWidth/8,ch=refusalMage.naturalHeight/3,i=p<.3?0:p<.7?1:2;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(refusalMage,i*cw,(p<.3?0:1)*ch,cw,ch,mageX-72,28+p*4,144,145);ctx.restore();
 }else if(!window.GedouDedicatedDialogueCast?.draw(ctx,'メイジ',mageX,174,135,147,{chapter:13,time:t,reduced:true}))sceneSprite('メイジ',mageX,174,1.1,1,t);
 if(!window.GedouDedicatedDialogueCast?.draw(ctx,'アルゲノン',289,174,132,147,{chapter:13,time:t,reduced:true}))sceneSprite('アルゲノン',289,174,1.1,-1,t);
 if(age<430&&!puppetMotion.matches){
   ctx.save();ctx.globalAlpha=Math.max(0,1-age/430)*.68;ctx.strokeStyle='#fff3d8';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(mageX-32,142);ctx.lineTo(mageX+30,113);ctx.stroke();ctx.restore();
 }
 return true;
}
// The flame is an effect behind Nayuta's current, ornamented sprite, not an earlier costume.
function paintFarewellFoxFire(ctx,cx,feet,width,age,reduced){
 const phase=reduced?1:age/155,q=reduced?1:Math.min(1,age/330);
 const k=width/112;ctx.save();ctx.translate(cx,feet-10);ctx.scale(k,k);
 ctx.globalAlpha=q;
 const glow=ctx.createRadialGradient(0,-47,8,0,-47,65);
 glow.addColorStop(0,'rgba(255,234,164,.55)');glow.addColorStop(.45,'rgba(255,98,30,.35)');glow.addColorStop(1,'rgba(255,58,0,0)');
 ctx.fillStyle=glow;ctx.fillRect(-68,-114,136,128);
 for(let j=0;j<6;j++){
  const side=j%2?1:-1,x=side*(30+j%3*6),hi=35+20*(.5+.5*Math.sin(phase+j*1.2)),sway=Math.sin(phase*.8+j*1.7)*10;
  const g=ctx.createLinearGradient(x,0,x,-hi-35);g.addColorStop(0,'rgba(255,42,8,.05)');g.addColorStop(.35,'#ff6d24');g.addColorStop(.7,'#ffb738');g.addColorStop(1,'rgba(255,234,149,.27)');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x-10,-22);ctx.bezierCurveTo(x-18,-42,x+sway-9,-hi-23,x+sway,-hi-39);ctx.bezierCurveTo(x+sway+8,-hi-22,x+18,-37,x+10,-22);ctx.quadraticCurveTo(x,-11,x-10,-22);ctx.fill();
 }
 for(let j=0;j<13;j++){const a=j*2.399+phase*.45,dy=(j*13+phase*11)%87,px=Math.sin(a)*(38+dy/5),py=-17-dy;ctx.fillStyle=j%3===0?'#fff2ad':'#ff9a43';ctx.beginPath();ctx.arc(px,py,j%3===0?1.6:1,0,Math.PI*2);ctx.fill();}
 ctx.restore();
}
// Author: Nayuta waves back toward the pair while flying right, surrounded by a faint flame spiral.
const nayutaFarewellFlightImage=new Image();
nayutaFarewellFlightImage.decoding='async';
nayutaFarewellFlightImage.src=new URL('./story-assets/nayuta-farewell-wave-0101.webp',location.href).href;
const NAYUTA_FAREWELL_FLIGHT_MS=2100;
// On Nayuta's departure only, the grounded pair returns her wave. Pixel anchors
// are measured independently per atlas cell so neither sprite slides between frames.
const farewellPairImage=new Image();
farewellPairImage.decoding='async';
farewellPairImage.src=new URL('./story-assets/epilogue-farewell-pair-wave-0101.png',location.href).href;
const FAREWELL_PAIR_WAVE_FRAMES={
 'ロザ':[{x:153,y:0,h:640,foot:629,body:616},{x:708,y:0,h:640,foot:629,body:616}],
 'レイン':[{x:157,y:655,h:645,foot:636,body:626},{x:715,y:655,h:645,foot:636,body:626}]
};
function paintFarewellPair(ctx,n,cx,feet,width,height,age,reduced){
 const poses=FAREWELL_PAIR_WAVE_FRAMES[n],im=farewellPairImage;
 if(!poses)return false;
 trackStoryImage(im);if(!im.complete||im.naturalWidth!==1200||im.naturalHeight!==1310)return false;
 const frame=reduced||age>=NAYUTA_FAREWELL_FLIGHT_MS?0:Math.floor(Math.max(0,age)/210+(n==='レイン'?.5:0))%2;
 const p=poses[frame],k=Math.min(height*.99/p.body,width/330);
 ctx.save();ctx.imageSmoothingEnabled=true;
 ctx.drawImage(im,p.x,p.y,330,p.h,cx-165*k,feet-p.foot*k,330*k,p.h*k);
 ctx.restore();return true;
}
function nayutaFarewellFlightPose(age,reduced){
 const t=Math.max(0,Math.min(NAYUTA_FAREWELL_FLIGHT_MS,age));
 const p=Math.max(0,(t-360)/(NAYUTA_FAREWELL_FLIGHT_MS-360)),q=p*p*(3-2*p);
 const rise=Math.min(1,t/390);
 return {dx:205*q,dy:-24*rise-64*q,frame:[0,1,2,3,2,1][Math.floor(t/145)%6],alpha:reduced||t>=NAYUTA_FAREWELL_FLIGHT_MS?0:1,phase:t/105};
}
function paintNayutaFarewellFlight(ctx,cx,feet,width,height,age,reduced){
 const p=nayutaFarewellFlightPose(age,reduced);if(!p.alpha)return;
 const im=nayutaFarewellFlightImage;trackStoryImage(im);
 if(!im.complete||!im.naturalWidth||im.naturalWidth%4)return;
 const k=Math.min(width/80,height/88),ramp=Math.min(1,age/220);
 ctx.save();ctx.translate(cx+p.dx,feet+p.dy);ctx.scale(k,k);
 const spiral=(front)=>{
  ctx.save();ctx.globalAlpha=ramp*(front?.29:.19);ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();let open=false;
  for(let a=0;a<=108;a++){
   const u=a/108,theta=p.phase+u*4.6*Math.PI,x=Math.sin(theta)*(34-10*u),y=-7-u*89;
   if((Math.cos(theta)>0)!==front){open=false;continue;}
   if(open)ctx.lineTo(x,y);else{ctx.moveTo(x,y);open=true;}
  }
  ctx.strokeStyle='#ff8a36';ctx.lineWidth=4.2;ctx.shadowColor='#ff561a';ctx.shadowBlur=7;ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#ffdb8b';ctx.lineWidth=1.4;ctx.stroke();
  ctx.restore();
 };
 spiral(false);
 const sw=im.naturalWidth/4,sh=im.naturalHeight,dh=112,dw=dh*sw/sh;
 ctx.imageSmoothingEnabled=true;ctx.drawImage(im,p.frame*sw,0,sw,sh,-dw/2,-112,dw,dh);
 spiral(true);
 ctx.save();ctx.globalAlpha=ramp*.26;
 for(let j=0;j<9;j++){const a=p.phase+j*2.399,dy=(j*11+p.phase*5)%94;ctx.fillStyle=j%3===0?'#ffeaad':'#ff8b39';ctx.beginPath();ctx.arc(Math.sin(a)*(32+dy/9),-8-dy,j%3===0?1.4:.8,0,Math.PI*2);ctx.fill();}
 ctx.restore();ctx.restore();
}
function patzeMageMotion(age){
 const kf=[
 [0,81,125,0],[480,145,119,0],[920,184,102,1],[1400,182,50,2],[1580,91,64,4],[1820,55,123,3],
 [2110,196,78,1],[2400,145,101,4],[2500,42,92,4],[2630,198,75,1],[2890,155,55,3],[3100,201,70,2],
 [3380,188,121,5],[3770,126,151,6],[3990,64,108,4],[4210,40,150,6],
 [4400,55,124,6],[4670,58,147,7],[5100,63,146,7],[5450,66,134,6],[5850,86,112,0],[6300,164,108,0],
 [6800,145,127,4],[7030,132,142,6],[7350,129,147,7],[7700,134,151,7],[8400,131,153,7],[8900,133,152,7],
 [9260,95,125,4],[9450,63,145,7],[9600,63,146,7]];
 let i=kf.findIndex(v=>v[0]>age);if(i<0)i=kf.length-1;if(i===0)i=1;
 const a=kf[i-1],b=kf[i],q=Math.max(0,Math.min(1,(age-a[0])/(b[0]-a[0])));
 // On contact change poses sharply, while the flight trajectory carries physical momentum.
 return {x:a[1]+(b[1]-a[1])*q,y:a[2]+(b[2]-a[2])*q,frame:q<.42?a[3]:b[3]};
}
function paintPatzeDebris(age){
 const hit=patzeImpactTimes.findLastIndex(at=>age>=at),elapsed=age-patzeImpactTimes[hit];
 if(hit<0||elapsed>220)return;
 const pose=patzeMageMotion(patzeImpactTimes[hit]),a=1-elapsed/220;
 ctx.save();ctx.globalAlpha=a*.78;
 for(let k=0;k<7;k++){
  const theta=k*Math.PI*2/7+hit*.7,d=5+elapsed*.10;
  ctx.strokeStyle=k%2?'#ffbb86':'#f7dda1';ctx.lineWidth=k%3===0?2:1;
  ctx.beginPath();ctx.moveTo(pose.x+Math.cos(theta)*d,pose.y+Math.sin(theta)*d);
  ctx.lineTo(pose.x+Math.cos(theta)*(d+8),pose.y+Math.sin(theta)*(d+8));ctx.stroke();
 }
 if(hit>=6){ctx.fillStyle='#c7b2a588';for(let k=0;k<9;k++){const dx=(k-4)*8*a;ctx.beginPath();ctx.ellipse(pose.x+dx,153-(k%3)*2,8+elapsed*.026,3+elapsed*.013,0,0,Math.PI*2);ctx.fill();}}
 ctx.restore();
}
function paintPatzeFinale(t){
 if(mode!=='dialogue')return false;
 const beat=patzeEndBeat(state?.c,state?.i);if(!beat)return false;
 const cast=window.GedouDedicatedDialogueCast;if(!cast)return false;
 const age=Math.max(0,t-puppetStart),reduced=puppetMotion.matches,light=beat==='light',outrage=beat==='exhausted',gone=['after','still','core'].includes(beat)||light&&(reduced||age>=2100);
 if(outrage)cast.warmPatzeFinale?.();
 const lerp=(a,b,q)=>a+(b-a)*q,clamp01=x=>Math.max(0,Math.min(1,x));
 ctx.save();try{
  // Through smoky dusk the battlefield is nearly dark; the authentic enemy sprites occupy the far side.
  const sky=ctx.createLinearGradient(0,0,0,204);sky.addColorStop(0,'rgba(14,9,23,.85)');sky.addColorStop(.56,'rgba(42,19,29,.87)');sky.addColorStop(1,'#251e25');
  ctx.fillStyle=sky;ctx.fillRect(0,0,400,204);
  const ember=ctx.createRadialGradient(200,100,3,200,100,170);ember.addColorStop(0,'#bc3b2428');ember.addColorStop(1,'#08101c00');ctx.fillStyle=ember;ctx.fillRect(0,0,400,204);
  ctx.fillStyle='#24212a';ctx.beginPath();ctx.moveTo(0,124);ctx.lineTo(400,112);ctx.lineTo(400,204);ctx.lineTo(0,204);ctx.closePath();ctx.fill();
  for(let j=0;j<18;j++){const x=(j*71+7)%400,y=125+(j*31)%78;ctx.fillStyle=j%3===0?'#685454':'#38343c';ctx.beginPath();ctx.moveTo(x-7,y);ctx.lineTo(x-1,y-3);ctx.lineTo(x+9,y-2);ctx.lineTo(x+11,y+1);ctx.lineTo(x-7,y);ctx.closePath();ctx.fill();}
  if(outrage&&!reduced&&age<6900){
   const robotFrame=age<920?0:age<1400?1:age<1820?2:age<2110?1:age<2400?2:age<2630?1:age<2890?2:age<3380?1:3;
   if(!cast.drawPatzeManipulator?.(ctx,robotFrame,202,70,162))cast.drawPatzeEnemy?.(ctx,'giant',235,113,110,false);
  }else if(!outrage)cast.drawPatzeEnemy?.(ctx,'giant',235,113,110,gone);
  // Stomp/core poses are drawn later so the raised foot actually occludes Mage.
  for(const [x,y,k] of [[112,112,57],[288,108,56],[337,120,50]])cast.drawPatzeEnemy?.(ctx,'nameless',x,y,k,gone);
  if(!gone){
   let x=192,feet=151,frame=0;
   if(outrage){x=151;feet=151;}
   if(beat==='smile'){
    frame=reduced?1:age<300?0:1; // finish facing the people she loves
   }else if(light){
    frame=age<320?1:age<650?0:age<1300?2:3;
    const p=clamp01((age-650)/800);x=lerp(192,216,p);feet=lerp(151,133,p);
   }
   if(!outrage||age<7400&&!reduced)cast.drawPatzeFarewell?.(ctx,x,feet,87,frame);
   if(light&&age>=650){
    const q=clamp01((age-650)/1000),radius=12+q*34,glow=ctx.createRadialGradient(x,feet-54,1,x,feet-54,radius);
    glow.addColorStop(0,'rgba(255,255,244,.94)');glow.addColorStop(.25,'rgba(255,240,190,.5)');glow.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=glow;ctx.fillRect(x-radius,feet-54-radius,radius*2,radius*2);
   }
  }
  // None of the four allies can stand. Their own authored damaged bodies are anchored to the ground.
  if(outrage&&!reduced&&age<9600){
   const p=patzeMageMotion(age),pinned=age>=7650&&age<9000,jitter=pinned?Math.sin(age/24)*1.35:0;
   if(cast.drawPatzeOutrage?.(ctx,p.frame,p.x+jitter,p.y,91)){patzeOutrageCue(age);paintPatzeDebris(age);}
   else cast.drawPatzeDown?.(ctx,'メイジ',63,158,104,true);
  }else cast.drawPatzeDown?.(ctx,'メイジ',63,158,104,true);
  if(outrage){
   if(!reduced&&age>=6900){
    const robot=age<7650?0:age<9000?1:age<9600?2:3;
    const press=age>=7650&&age<9000?Math.sin(age/27)*1.35:0;
    if(!cast.drawPatzeCoreMachine?.(ctx,robot,195,83+press,163))cast.drawPatzeEnemy?.(ctx,'giant',230,148,132,false);
   }else if(reduced)cast.drawPatzeCoreMachine?.(ctx,3,195,83,163);
   if(reduced||age>=7400){
    const q=reduced?1:clamp01((age-7400)/4650),walkX=lerp(151,205,q),walkY=lerp(112,122,q);
    const step=reduced||q===1?3:[0,1,2,1][Math.floor((age-7400)/250)%4];
    cast.drawPatzeWalk?.(ctx,step,walkX,walkY,79);
   }
  }
  // The battered Mage comes back to shield Patze. The enemy charges its fictional energy ray,
  // but the waiting shot is interrupted by Patze's next scene, not fired here.
  if(outrage&&(reduced||age>=9600)){
   const pulse=reduced?.7:.55+.16*Math.sin(age/100),charge=ctx.createRadialGradient(202,78,1,202,78,31);
   charge.addColorStop(0,'rgba(255,255,222,.95)');charge.addColorStop(.22,'rgba(255,180,80,.75)');charge.addColorStop(1,'rgba(255,49,30,0)');
   ctx.save();ctx.globalAlpha=pulse;ctx.fillStyle=charge;ctx.fillRect(171,47,62,62);
   ctx.strokeStyle='rgba(255,190,88,.57)';ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(202,78);ctx.lineTo(63,145);ctx.stroke();ctx.restore();
  }
  // Nina takes advantage of the confusion. Only the player sees the quiet action.
  if(outrage&&(reduced||age>=13200)&&age<18200){
   const n=reduced?7950:age-7600;
   let nx=104,ny=128,frame=8,flip=false,opacity=1;
   if(n<6800){nx=lerp(215,104,clamp01((n-5600)/1200));opacity=clamp01((n-5600)/250);}
   else if(n<7700){frame=9;}
   else if(n<8750){frame=10;}
   else if(n<9450){frame=11;}
   else {frame=8;flip=true;nx=lerp(104,215,clamp01((n-9450)/950));opacity=1-clamp01((n-10000)/400);}
   cast.drawPatzeOutrage?.(ctx,frame,nx,ny,74,flip,opacity);
  }
  cast.drawPatzeDown?.(ctx,'レイン',319,164,118,false);
  cast.drawPatzeDown?.(ctx,'ロザ',65,196,116,true);
  cast.drawPatzeDown?.(ctx,'那由多',321,197,108,false);
  if(beat==='core'){
   const x=107,y=151,g=ctx.createRadialGradient(x,y,1,x,y,11);g.addColorStop(0,'#fffbe0');g.addColorStop(.4,'#e9c28799');g.addColorStop(1,'#e9c28700');ctx.fillStyle=g;ctx.fillRect(x-11,y-11,22,22);ctx.fillStyle='#f3d9a5';ctx.beginPath();ctx.arc(x,y,2.5,0,Math.PI*2);ctx.fill();
  }
  // One slow wash of white, then silence; no strobing or generic miniature graphic.
  if(light&&!reduced){
   const a=age<1350?0:age<1900?clamp01((age-1350)/550):age<2100?1:1-clamp01((age-2100)/600);
   if(a>0){ctx.fillStyle='rgba(255,251,236,'+a+')';ctx.fillRect(0,0,400,204);}
  }
 }finally{ctx.restore();}
 return true;
}
function homeRaidOrderRow(){return mode==='dialogue'&&state?.c===4&&data[4].events[state.i]?.startsWith('サイボーグ｜バラードの娘から何か受け取っているかも知れん。');}
function paintHomeRaid(t){
 if(!homeRaidOrderRow())return false;
 dogBackDoor();
 const cast=window.GedouDedicatedDialogueCast,age=Math.max(0,t-puppetStart),reduced=puppetMotion.matches;
 const draw=(name,x,feet,width,height,turn=false)=>{ctx.save();if(turn){ctx.translate(x*2,0);ctx.scale(-1,1);}
 try{if(!cast?.draw(ctx,name,x,feet,width,height,{chapter:4,time:t,age,reduced}))sceneSprite(name,x,feet,height/116,1,t);}finally{ctx.restore();}};
 // The armed subordinate waits at the house entrance while the cyborg orders the search.
 draw('追手',318,169,102,124);
 draw('サイボーグ',173,170,156,151,true);
 ctx.save();ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.shadowColor='#101018';ctx.shadowBlur=4;ctx.fillStyle='#ffe9c0';ctx.fillText('サイボーグ',173,187);ctx.font='11px sans-serif';ctx.fillStyle='#d8e0e8';ctx.fillText('追手',318,187);ctx.restore();return true;
}

const epilogueAtlasFiles={family:'epilogue-history-family-1231.webp',journey:'epilogue-history-journey-1231.webp',notice:'epilogue-history-notice-1231.webp',legacy:'epilogue-history-legacy-tamer-nayuta-1231.webp',wasteland:'epilogue-wasteland-1231.webp',hildaBuzz:'epilogue-hilda-buzz-0101.webp',departDogs:'epilogue-roza-depart-koro-family-0101.webp',rainYears:'epilogue-rain-years-0101.png'};
const epilogueBeats={wait:['family',0],birth:['family',1],play:['family',2],depart:['departDogs',0],shrine:['journey',1],embrace:['notice',0],work:['legacy',0],bedside:['legacy',1],graves:['legacy',2],wasteland:['wasteland',0],rainHildaLaugh:['rainYears',0],rainOldChair:['rainYears',1]};
const epilogueAtlases=new Map();
function epilogueHistoryBeat(){
 if(!rainRoute||mode!=='dialogue'||state?.c!==14)return null;
 const beat=epilogueHistoryScenes.get(data[14].events[state.i]);return ['nina','hilda','dawn'].includes(beat)?null:beat||null;
}
// Author 2026-12-31: Hilda later expanded farmland and distanced humankind from famine.
// Small cultivated plots beside the wilderness foreshadow that future, without adding dialogue.
function epilogueStillScene(){
 if(!rainRoute||mode!=='dialogue'||state?.c!==14)return null;
 const beat=epilogueHistoryScenes.get(data[14].events[state.i]);
 return beat==='nina'?{file:'epilogue-nina-child-1231',caption:'ニナが小さな子の手を引いて歩く遠景'}:beat==='hilda'?{file:'epilogue-hilda-village-dog-0101',caption:'犬とともに荒野から人里へと降りていくヒルダ'}:beat==='dawn'?{file:'epilogue-true-dawn-1231',caption:'赤銅色の地平線に昇る、待ち望んだ暁の光'}:null;
}
function epilogueAtlas(group){
 if(!epilogueAtlases.has(group)){const im=new Image();im.decoding='async';im.src=new URL('./story-assets/'+epilogueAtlasFiles[group],location.href).href;epilogueAtlases.set(group,im);}
 return epilogueAtlases.get(group);
}
// Atlases contain 3 timed frames; finite actions end on the final pose. Ending stills use the full-resolution illustration layer.
// Keep the ordinary dialogue and controls above the custom canvas, and show the last pose for reduced motion.
const HILDA_FAMILY_PLAY_MS=3000;
let hildaBuzzSoundEpoch=-1;
function hildaFamilyFrame(age,reduced=false){
 if(reduced)return {group:'hildaBuzz',row:1,col:2};
 const col=age<600?0:age<950?1:age<1400?2:age<2000?3:age<2550?4:5;
 return {group:'hildaBuzz',row:Math.floor(col/3),col:col%3};
}
function hildaBuzzFx(){
 if(!audible||ac?.state!=='running')return;
 try{const now=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter(),flutter=ac.createOscillator(),mod=ac.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(133,now);o.frequency.linearRampToValueAtTime(202,now+.18);o.frequency.linearRampToValueAtTime(117,now+.62);
  f.type='bandpass';f.frequency.setValueAtTime(890,now);f.Q.value=.7;flutter.frequency.value=23;mod.gain.value=.015;flutter.connect(mod);mod.connect(g.gain);
  g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.043,now+.11);g.gain.linearRampToValueAtTime(.026,now+.37);g.gain.linearRampToValueAtTime(0,now+.67);
  o.connect(f);f.connect(g);g.connect(ac.destination);o.start(now);flutter.start(now);o.stop(now+.69);flutter.stop(now+.69);
 }catch(e){console.warn('Hilda insect sound',e);}
}
function paintHildaFamily(t){
 const age=Math.max(0,t-puppetStart),reduced=puppetMotion.matches,pose=hildaFamilyFrame(age,reduced);
 const im=epilogueAtlas('hildaBuzz');trackStoryImage(im);
 if(!im.complete||!im.naturalWidth)return true;
 const w=im.naturalWidth/3,h=im.naturalHeight/2,scale=Math.min(400/w,204/h),dw=w*scale,dh=h*scale;
 ctx.save();try{ctx.imageSmoothingEnabled=true;ctx.fillStyle='#100f16';ctx.fillRect(0,0,400,204);ctx.drawImage(im,pose.col*w,pose.row*h,w,h,(400-dw)/2,(204-dh)/2,dw,dh);}finally{ctx.restore();}
 if(!reduced&&age>=600&&age<1150&&hildaBuzzSoundEpoch!==directionEpoch){hildaBuzzSoundEpoch=directionEpoch;hildaBuzzFx();}
 return true;
}
function paintEpilogueHistory(t){
 const beat=epilogueHistoryBeat();if(!beat)return false;
 if(beat==='hildaBuzz')return paintHildaFamily(t);
 const [group,row]=epilogueBeats[beat],im=epilogueAtlas(group);trackStoryImage(im);
 if(!im.complete||!im.naturalWidth)return true;
 const age=puppetMotion.matches?9999:Math.max(0,t-puppetStart);
 const rowText=data[14].events[state.i];
 const fixedFrame=beat==='shrine'?(rowText.startsWith('地上｜レインは、剣をこの地に残すことにした。')?2:/^住人[AB]｜/.test(rowText)?1:null):beat==='depart'&&rowText.startsWith('地上｜送り出すレイン')?2:null;
 const oneRow=group==='notice'||group==='wasteland';
 const frame=fixedFrame??(beat==='wasteland'?(age<1600?0:age<3200?1:2):(age<850?0:age<1750?1:2));
 const w=im.naturalWidth/3,h=im.naturalHeight/(group==='departDogs'||group==='rainYears'?2:oneRow?1:3);
 const departureFrame=group==='departDogs'?(fixedFrame===2?5:Math.min(5,Math.floor(age/430))):null;
 const col=departureFrame===null?frame:departureFrame%3,drawRow=departureFrame===null?row:Math.floor(departureFrame/3);
 ctx.save();
 try{
  ctx.imageSmoothingEnabled=true;ctx.fillStyle='#100f16';ctx.fillRect(0,0,400,204);
  // Preserve the authored frame aspect, no stretching or scale jumps.
  const scale=Math.min(400/w,204/h),dw=w*scale,dh=h*scale;
  ctx.drawImage(im,col*w,drawRow*h,w,h,(400-dw)/2,(204-dh)/2,dw,dh);
 }finally{ctx.restore();}
 return true;
}

function paintPostwarCare(t){
 const beat=postwarTreatmentStage();if(!beat)return false;
 const dedicated=window.GedouDedicatedDialogueCast;
 if(!dedicated)return false;
 const reduced=puppetMotion.matches;
 const room=ctx.createLinearGradient(0,0,0,204);room.addColorStop(0,'#283b49');room.addColorStop(.63,'#4d5f68');room.addColorStop(.64,'#76818a');room.addColorStop(1,'#303b44');
 ctx.save();ctx.fillStyle=room;ctx.fillRect(0,0,400,204);
 ctx.fillStyle='#1e2e38';ctx.fillRect(9,11,111,87);ctx.fillStyle='#78909c';ctx.fillRect(12,14,105,81);
 const windowLight=ctx.createLinearGradient(0,14,0,94);windowLight.addColorStop(0,'#b4c3cc');windowLight.addColorStop(.7,'#e9d7b4');windowLight.addColorStop(1,'#899ca5');ctx.fillStyle=windowLight;ctx.fillRect(15,17,99,75);
 ctx.fillStyle='#596d79';ctx.fillRect(64,17,3,75);ctx.fillRect(15,54,99,3);
 ctx.fillStyle='#313f4a';ctx.fillRect(312,18,74,99);ctx.fillStyle='#54626c';ctx.fillRect(315,21,68,94);
 for(let i=1;i<4;i++){ctx.fillStyle='#2b3b46';ctx.fillRect(315,21+i*23,68,2);ctx.fillStyle='#a9b4b0';ctx.fillRect(345,29+i*23,9,1);}
 ctx.strokeStyle='#43545c';ctx.lineWidth=.7;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(i*83-20,128);ctx.lineTo(i*115-45,204);ctx.stroke();}
 const label=(n,x,y)=>{ctx.save();ctx.textAlign='center';ctx.font=(speaker===n?'bold ':'')+'10px sans-serif';ctx.fillStyle=speaker===n?'#ffe9c0':'#d8e0e8';ctx.shadowColor='#121825';ctx.shadowBlur=4;ctx.fillText(n,x,y);ctx.restore();};
 const roza=(x,y,size)=>{ctx.save();ctx.translate(x*2,0);ctx.scale(-1,1);drawWhiteRoza('ロザ',x,y,size*.77,size,t);ctx.restore();label('ロザ',x,y+12);};
 const nayuta=(x,y,size)=>{drawPostwarBandagedStanding(4,x,y,size*.95);label('那由多',x,y+12);};
 if(beat==='visitors'){
  roza(119,151,132);nayuta(278,151,106);ctx.restore();return true;
 }
 // Dedicated horizontal patient art shows the genuine cloth wrapped around Rain's head.
 const x=153,y=91,w=158,h=50;
 // Ange repeatedly leans toward the patient's pillow, gently checking the eye dressing.
 const careLean=reduced?.13:.09+.035*Math.sin(t/710);
 ctx.save();ctx.translate(124,137);ctx.rotate(careLean);ctx.translate(-124,-137);
 dedicated.draw(ctx,'アンジェ',124,137,75,100,{time:t,chapter:11,angeSerious:true,reduced:true});
 ctx.restore();
 trackStoryImage(postwarRainBedAtlas);
 if(postwarRainBedAtlas.complete&&postwarRainBedAtlas.naturalWidth===1774&&postwarRainBedAtlas.naturalHeight===887){
  const frame=reduced?0:Math.floor(t/1600)%2,sy=frame?444:0,sh=frame?443:444;
  // Both rows share identical bed geometry and alpha padding. Only breathing changes.
  const sx=190,sw=1390,dw=177,dh=sh*dw/sw;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(postwarRainBedAtlas,sx,sy,sw,sh,148,171-dh,dw,dh);ctx.restore();
  label('レイン',236,184);
 }else{
 ctx.fillStyle='#202e39';ctx.fillRect(x+7,y+h+3,5,28);ctx.fillRect(x+w-12,y+h+3,5,28);
 ctx.fillStyle='#24313b';ctx.beginPath();ctx.roundRect(x-5,y-5,w+10,h+11,5);ctx.fill();
 const mattress=ctx.createLinearGradient(x,y,x,y+h);mattress.addColorStop(0,'#f2e4cf');mattress.addColorStop(1,'#939fa8');
 ctx.fillStyle=mattress;ctx.beginPath();ctx.roundRect(x,y,w,h,5);ctx.fill();
 ctx.fillStyle='#f5f2e5';ctx.beginPath();ctx.roundRect(x+4,y+5,49,38,6);ctx.fill();ctx.strokeStyle='#b7b8ac';ctx.lineWidth=1;ctx.stroke();
 trackStoryImage(postwarRainLooseHair);
 if(postwarRainLooseHair.complete&&postwarRainLooseHair.naturalWidth===1858&&postwarRainLooseHair.naturalHeight===846){
  // Exact alpha bounding box, padded inside the source image. Maintain the bed and pillow scale.
  const [sx,sy,sw,sh]=[51,26,1772,802],dh=44,dw=sw*dh/sh;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(postwarRainLooseHair,sx,sy,sw,sh,x+5,y+3,dw,dh);ctx.restore();
 }
 const blanket=ctx.createLinearGradient(x+55,y,x+w,y+h);blanket.addColorStop(0,'#829fa9');blanket.addColorStop(.65,'#617e91');blanket.addColorStop(1,'#344d61');
 ctx.fillStyle=blanket;ctx.beginPath();ctx.roundRect(x+65,y+3,w-67,h-6,4);ctx.fill();
 ctx.strokeStyle='#aabbbd';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+69,y+5);ctx.lineTo(x+69,y+h-6);ctx.stroke();
 ctx.strokeStyle='#486377';ctx.lineWidth=1;for(let k=1;k<3;k++){ctx.beginPath();ctx.moveTo(x+69+k*22,y+7);ctx.lineTo(x+76+k*22,y+h-7);ctx.stroke();}

 label('レイン',x+79,y+h+11);
 }

 // Nurse Ange at the bedside and Mei beside the supply tray; no new text or dialogue.
 label('アンジェ',124,149);
 ctx.fillStyle='#334450';ctx.fillRect(285,150,32,5);ctx.fillRect(287,154,3,18);ctx.fillRect(312,154,3,18);
 ctx.fillStyle='#a8b7ba';ctx.fillRect(284,147,34,4);ctx.fillStyle='#e9e7d7';ctx.fillRect(288,144,10,3);ctx.fillStyle='#93c3ce';ctx.fillRect(303,138,5,9);
 const meiX=337+(reduced?0:1.6*Math.sin(t/820));sceneSprite('メイ',meiX,144,.54,-1,t);label('メイ',337,155);
 roza(57,151,113);
 ctx.restore();return true;
}
// Use the same eight-direction mechanical-dog walking frames as field play.
// The runner keeps its feet on the floor and turns naturally at both ends.
const sistersMeiFrames=new Map();
function sistersMeiFrame(direction,pose){
 const key=direction+'|'+pose;
 if(!sistersMeiFrames.has(key)){const im=new Image();im.decoding='async';im.src=fieldFrameUrl('メイ',direction,pose);sistersMeiFrames.set(key,im);}
 return sistersMeiFrames.get(key);
}
function sistersMeiPose(age,greeting,reduced){
 const t=Math.max(0,age);
 if(reduced)return {x:greeting?218:283,d:6,pose:0,bob:0};
 if(greeting){
  const p=Math.min(1,t/650),q=p*p*(3-2*p);
  return {x:283-65*q,d:6,pose:p>=1?0:[1,0,2,0][Math.floor(t/83)%4],bob:p>=1?0:Math.abs(Math.sin(t/83*Math.PI))*2.6};
 }
 const phase=(t%2400)/1200,progress=phase<=1?phase:2-phase;
 return {x:215+118*progress,d:phase<1?2:6,pose:[1,0,2,0][Math.floor(t/83)%4],bob:Math.abs(Math.sin(t/83*Math.PI))*2.6};
}
function paintSistersMeiIntro(t){
 if(mode!=='dialogue'||state?.c!==3)return false;
 const row=data[3].events[state.i];
 if(row!==sistersMeiArrival&&row!==sistersRainGreeting)return false;
 const greeting=row===sistersRainGreeting,reduced=puppetMotion.matches,age=Math.max(0,t-puppetStart),
  p=sistersMeiPose(age,greeting,reduced),actors=window.GedouDedicatedDialogueCast;
 const label=(n,x,y)=>{ctx.save();ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.textAlign='center';ctx.font=(greeting&&n==='レイン'?'bold ':'')+'11px sans-serif';ctx.fillStyle=greeting&&n==='レイン'?'#ffe9c0':'#d8e0e8';ctx.fillText(n,x,y);ctx.restore();};
 if(!state.lost?.includes('メイジ')){if(!actors?.draw(ctx,'メイジ',65,158,92,130,{time:t,chapter:3,reduced,facing:'E'}))sceneSprite('メイジ',65,158,1.3,1,t);label('メイジ',65,170);}
 if(!state.lost?.includes('レイン')){if(!actors?.draw(ctx,'レイン',150,158,100,130,{time:t,chapter:3,action:'rain-look-right',age,reduced}))sceneSprite('レイン',150,158,1.3,1,t);label('レイン',150,170);}
 if(!state.lost?.includes('メイ')){
  const frames=[sistersMeiFrame(2,0),sistersMeiFrame(2,1),sistersMeiFrame(2,2),sistersMeiFrame(6,0),sistersMeiFrame(6,1),sistersMeiFrame(6,2)];
  for(const frame of frames)trackStoryImage(frame);
  const im=sistersMeiFrame(p.d,p.pose);
  ctx.save();ctx.globalAlpha=.28;ctx.fillStyle='#0b1425';ctx.beginPath();ctx.ellipse(p.x,156,14,3,0,0,Math.PI*2);ctx.fill();ctx.restore();
  if(im.complete&&im.naturalWidth){
   ctx.save();ctx.imageSmoothingEnabled=true;const h=58,w=h*40/56;
   ctx.drawImage(im,p.x-w/2,155-h-p.bob+8,w,h);ctx.restore();
  }
  label('メイ',p.x,170);
 }
 return true;
}
function patzeGlanceActive(){return mode==='dialogue'&&state?.c===8&&[patzeGlanceRow,patzeRainGlanceRow].includes(data[8].events[state.i]);}
function paintPatzeGlance(t){
 if(!patzeGlanceActive())return false;
 const studio=window.GedouPortraitStudio,age=Math.max(0,t-puppetStart),reduced=puppetMotion.matches,rainBeat=data[8].events[state.i]===patzeRainGlanceRow;
 const mageSpec={src:new URL('../v2.1/story-assets/adopted-mage-1220.webp',document.baseURI).href,width:352,height:352,x:0,y:0,w:352,h:352};
 const specs=rainBeat?[studio?.spec('rain-bun-surprise','レイン'),mageSpec,studio?.spec('rain-bun-smile','レイン'),mageSpec]:[studio?.spec('roza-comic-3','ロザ'),studio?.spec('nayuta-early-1','那由多'),studio?.spec('roza-natural-2','ロザ'),studio?.spec('nayuta-comic-2','那由多')];
 for(const spec of specs)if(spec)trackStoryImage(artworkImage(spec));
 const turn=reduced||age>=320,side2=reduced||age>=470;
 ctx.save();
 try{
  const bg=ctx.createLinearGradient(0,0,400,204);bg.addColorStop(0,'#182233');bg.addColorStop(.5,'#0d1524');bg.addColorStop(1,'#261e36');ctx.fillStyle=bg;ctx.fillRect(0,0,400,204);
  const lift=reduced||rainBeat?0:Math.sin(Math.PI*Math.min(1,age/230))*4;
  const left=turn?specs[2]:specs[0],right=side2?specs[3]:specs[1];
  paintArtwork(ctx,left,14,9-lift,180,180);paintArtwork(ctx,right,206,9-lift*.72,180,180);
  ctx.strokeStyle='#9c8b6d88';ctx.lineWidth=.8;ctx.strokeRect(14,9-lift,180,180);ctx.strokeRect(206,9-lift*.72,180,180);
  // Roza glances right and Nayuta glances left; the ear notch remains on the canonical side.
  if(!turn&&!reduced&&!rainBeat){ctx.strokeStyle='#fff0b4';ctx.lineWidth=1.6;for(const x of [34,367]){ctx.beginPath();ctx.moveTo(x,14);ctx.lineTo(x+(x<200?-6:6),6);ctx.stroke();ctx.beginPath();ctx.moveTo(x+(x<200?7:-7),13);ctx.lineTo(x+(x<200?8:-8),3);ctx.stroke();}}
  return true;
 }finally{ctx.restore();}
}
// Dialogue-only blocking: turn toward a partner without changing their positions.
function neutralDialogueFacing(names,n,speaker,line,cols){
 if(!names.includes(speaker)||names.length<2||names.length>4||n==='コロ'||n==='メイ')return '';
 const pos=name=>{const j=names.indexOf(name);return j%cols-(Math.min(cols,names.length-Math.floor(j/cols)*cols)-1)/2;};
 let target=speaker;
 if(n===speaker){
  const other=names.filter(name=>name!==n&&name!=='コロ'&&name!=='メイ');
  if(!other.length)return '';
  // A name used as a direct form of address takes priority over the group centre.
  const addressed=other.find(name=>String(line||'').replace(/^[\s…・「『]+/,'').startsWith(name));
  if(addressed)target=addressed;else if(other.length===1)target=other[0];else{
   const centre=other.reduce((sum,name)=>sum+pos(name),0)/other.length;
   return Math.abs(centre-pos(n))<.01?'':centre>pos(n)?'E':'W';
  }
 }
 const delta=pos(target)-pos(n);
 return delta>0?'E':delta<0?'W':'';
}
function cast(t){
 if(art.dataset.picturePending||art.dataset.pictureError||art.dataset.cutAssetPending)return;
 if(paintPostwarCare(t)||paintSistersMeiIntro(t)||paintPatzeGlance(t))return;
 const c=state?.c||0
 if(epilogueStillScene())return;
 if(paintEpilogueHistory(t)||paintRozaShoulderPat(t)||paintKurenAttack(t)||paintTamerRescue(t)||paintReturnedMageCollapse(t)||paintExecutivesAftermath(t)||paintKowloonLastStand(t)||paintRefusalStance(t)||paintPatzeFinale(t))return;
 if(paintGeoDiscovery()||paintRehabHand(t))return;
 if(mode==='dialogue'&&c===4&&data[4].events[state.i]===rozaJobHandshake&&window.GedouDedicatedDialogueCast?.drawRozaHandshake?.(ctx,{time:t,age:Math.max(0,t-puppetStart),reduced:puppetMotion.matches}))return;
 if(paintRozaDogRecall()||drawEvacuation(t)||paintHomeRaid(t)||paintNanashiStompLead(t)||paintNanashiPebble(t))return;
 if(mode==='dialogue'&&childhoodPlantRecall(c,state.i)){
  const cast=window.GedouDedicatedDialogueCast;
  cast?.drawChildhoodPlant?.(ctx,'レイン',125,158);
  cast?.drawChildhoodPlant?.(ctx,'ジオ',275,158);
  ctx.save();ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.textAlign='center';
  for(const [n,x] of [['レイン',125],['ジオ',275]]){ctx.font=(speaker===n?'bold ':'')+'11px sans-serif';ctx.fillStyle=speaker===n?'#ffe9c0':'#d8e0e8';ctx.fillText(n,x,170);}
  ctx.restore();return;
 }
 if(c===1&&state?.i===0&&mode==='dialogue'&&window.GedouWasteland){
  const still=shelterPanSkipped||puppetMotion.matches;
  window.GedouWasteland.draw(ctx,still?window.GedouWasteland.duration:Math.max(0,t-puppetStart),still);
  return;
 }
 // Do not flash conversation miniatures underneath a late bedside image.
 if(mode==='dialogue'&&awakeBedApplies())return;
 const council=mode==='dialogue'&&c===0?window.GedouCouncilArt:null;
 if(mode==='title'){
  openingEarthAge=-1;
  const count=titleCharacters.length, spacing=Math.min(77,176/Math.max(1,count)), scale=Math.min(1.35,spacing/56);
  titleCharacters.forEach((name,i)=>sceneSprite(name,296+(i-(count-1)/2)*spacing,166,scale,i<count/2?1:-1,t,name==='レイン'&&titleRainMasked(state)));
  return;
 }
 if(council){
  const step=state?.i??0,age=Math.max(0,t-puppetStart),reduce=puppetMotion.matches;
  if(step===0&&council.drawEarth){
   openingEarthAge=age;council.drawEarth(ctx,age,reduce);return;
  }
  const drafterAt=data[0].events.findIndex(e=>e.startsWith('須藤煌星｜'));
  const ballotStep=step-(drafterAt>=0&&step>drafterAt?1:0);
  if(council.drawMeeting(ctx,ballotStep,speaker)){
   if(step===1&&openingEarthAge>=0&&age<750&&!reduce&&council.drawEarth){
    const p=age/750;council.drawEarth(ctx,openingEarthAge,false,1-p*p*(3-2*p));
   }else openingEarthAge=-1;
   return;
  }
 }else openingEarthAge=-1;
 if([1,3,7].includes(c)||speaker==='ラボ'){
 for(let i=0;i<4;i++){let x=37+i*96;rect(x,21,40,122,'#192639');rect(x+4,26,32,106,'#367284');rect(x+8,29,4,101,'#71b8bc');rect(x+16,52,10,60,'#30566b');rect(x+6,136,27,2,'#92e3db')}
 }
 if(c===14&&line.includes('肖像画')){rect(239,63,55,75,'#ad7648');rect(243,67,47,67,'#313044');const face=window.GedouPortraitStudio?.spec('rain-bun-neutral','レイン');if(face&&!paintArtwork(ctx,face,244,74,45,45))trackStoryImage(artworkImage(face));rect(242,117,49,17,'#313044');sceneSprite('メイジ',169,159,1.2,1,t);return}
 const afterNayutaFight=mode==='dialogue'&&c===5&&nayutaBattleAt>=0&&state.i>nayutaBattleAt&&(nayutaTimeskipAt<0||state.i<nayutaTimeskipAt);
 if(afterNayutaFight&&!state?.lost?.some(n=>['レイン','メイジ','ロザ','那由多'].includes(n))&&window.GedouNayutaScene?.drawAftermath(ctx,{beat:state.i-nayutaBattleAt-1,age:Math.max(0,t-puppetStart),reduced:puppetMotion.matches,active:speaker}))return;
 const farewellDeparture=mode==='dialogue'&&c===14&&data[14].events[state.i]===nayutaFarewellExit;
 const farewellFlame=mode==='dialogue'&&c===14&&data[14].events[state.i]===nayutaFarewellFire;
 const departure=farewellDeparture||mode==='dialogue'&&c===7&&data[7].events[state.i]===kanzashiRows[4][0];
 const departAge=Math.max(0,t-puppetStart),departP=puppetMotion.matches?1:Math.min(1,departAge/1150);
 const protectStart=c===6?data[6].events.indexOf('レイン｜されど、空の深さを知る。'):-1,protectEnd=c===6?data[6].events.indexOf('円卓の間｜ドガァン！'):-1;
 const rainProtectFormation=mode==='dialogue'&&c===6&&protectStart>=0&&protectEnd>protectStart&&state.i>=protectStart&&state.i<protectEnd;
 const streetStart=c===4?data[c].events.indexOf(rainStreetArrival):-1;
 const streetEntranceAt=c===4?data[c].events.indexOf(streetEntranceRow):-1;
 const streetEnd=c===4?data[c].events.indexOf(streetSurrender):-1;
 const streetGagEnd=c===4?data[c].events.indexOf('レイン｜こちらの州では合法よ。そんなこと言ってたら、あなた死ぬわよ。'):-1;
 const streetConfrontation=mode==='dialogue'&&streetStart>=0&&state.i>=streetStart&&state.i<=streetEnd;
 const streetAftermath=mode==='dialogue'&&streetEnd>=0&&state.i>streetEnd&&state.i<=streetGagEnd;
 const streetEntering=streetConfrontation&&streetEntranceLine(),streetBeforeArrival=streetConfrontation&&state.i<streetEntranceAt;
 const fleeingPursuer=streetConfrontation&&data[c].events[state.i]===streetSurrender;
 const warningExit=mode==='dialogue'&&warningExitLine();
 const streetSwap=streetAftermath&&rozaRetortLine();
 const swapAge=Math.max(0,t-puppetStart),swapProgress=streetSwap&&!puppetMotion.matches?Math.min(1,swapAge/480):1,swapEase=swapProgress*swapProgress*(3-2*swapProgress);
 const streetShrug=streetAftermath&&state.i===streetGagEnd;
 const koroNameDialogue=mode==='dialogue'&&c===4&&[...koroNameRows,...rozaNameRows].includes(data[c].events[state.i]);
 const rozaJobDialogue=mode==='dialogue'&&c===4&&[rozaJobStart,'ロザ｜……昨日首になっちまったんでな。','ロザ｜仕事を探してるんだ。',...rozaJobRows,rozaJobHandshake].includes(data[c].events[state.i]);
 const rozaDogTogether=mode==='dialogue'&&c===4&&(data[c].events[state.i]?.startsWith('勝手口｜天井裏で見つけたコロを抱き')||data[c].events[state.i]==='ロザ｜お前が臆病でよかったよ。');
 const entranceRow=mode==='dialogue'&&c===5?data[c].events[state.i]??'':'',nayutaEntrance=[nayutaIntroName,nayutaIntroRoza,nayutaIntroDemand,nayutaIntroSurprise,nayutaIntroExtra].includes(entranceRow)||entranceRow.startsWith('荒野｜那由多が炎を放とうとした瞬間');
 const nayutaMeeting=mode==='dialogue'&&c===5&&(entranceRow===nayutaIntroIdentify||entranceRow===nayutaIntroRainReply||nayutaEntrance);
 const nayutaTurnReady=nayutaMeeting&&(entranceRow!==nayutaIntroIdentify||puppetMotion.matches||Math.max(0,t-puppetStart)>=90);
 const names=(nayutaMeeting?['メイジ','ロザ','レイン','那由多']:rozaDogTogether?['ロザ','コロ']:streetConfrontation?(streetBeforeArrival?['ロザ','メイジ','レイン']:['ロザ','メイジ','レイン','追手']):streetAftermath?['メイジ','ロザ','レイン']:rainProtectFormation?['那由多','レイン','ヘルオル','アルゲノン']:afterNayutaFight?['那由多','ロザ','メイジ','レイン']:castFor(data[c],state?.i||0,speaker,line)).filter(n=>!state?.lost?.includes(n));
 const jessicaComedy=mode==='dialogue'&&c===5&&(data[c].events[state.i]===jessicaWomanLine||jessicaComedyRows.includes(data[c].events[state.i]));
 const snubAt=jessicaComedy?data[c].events.indexOf(jessicaSnubReply):-1,oilAt=jessicaComedy?data[c].events.indexOf('ロザ｜？？？？'):-1;
 const jessicaSnub=jessicaComedy&&state.i>=snubAt&&state.i<oilAt&&!jessicaPremiumLines.includes(data[c].events[state.i])&&(state.i>snubAt||puppetMotion.matches||t-puppetStart>=200);
 const riding=mode==='dialogue'&&c===5&&(line===nayutaHeadLine||line===rozaNeckLine)&&names.includes('ロザ')&&names.includes('那由多');
 const rideAge=Math.max(0,t-puppetStart);
 const rideP=riding&&line===nayutaHeadLine&&!puppetMotion.matches?Math.min(1,rideAge/460):1;
 const shoulderLanded=riding&&rideP>=.86&&window.GedouNayutaScene?.shoulderReady();
 let perch=null,riderStart=null;
 // All present participants are retained; render characters on the scene, without opaque portrait cards.
 const streetLayout=streetConfrontation||streetAftermath;
 const streetPan=streetLayout?streetPanAt(t):0,streetCenters=streetAftermath?{'メイジ':194,'ロザ':248,'レイン':326,'追手':410}:{'ロザ':194,'メイジ':248,'レイン':326,'追手':410};
 const streetHeights={'ロザ':135,'メイジ':138,'レイン':124,'追手':115};
 const rows=jessicaComedy?1:names.length>4?2:1,cols=streetLayout?4:Math.ceil(names.length/rows),gap=5,w=Math.min(rows===1?145:93,(384-gap*(cols-1))/Math.max(1,cols)),h=rows===1?158:77;
 names.forEach((n,i)=>{
  const row=Math.floor(i/cols),idx=i%cols,count=streetLayout?4:Math.min(cols,names.length-row*cols);
  const standardX=200-(count*w+(count-1)*gap)/2+idx*(w+gap),protectCenters={'那由多':76,'レイン':112,'ヘルオル':252,'アルゲノン':348};
  const swapping=streetSwap&&swapProgress<1&&['ロザ','メイジ'].includes(n);
  const swapOffset=swapping?(n==='メイジ'?1:-1)*(streetLayout?54:w+gap)*(1-swapEase):0;
  const swapLift=swapping?(n==='メイジ'?-1:1)*Math.sin(Math.PI*swapProgress)*3:0;
  const x=(streetLayout?streetCenters[n]-streetPan-w/2:rozaDogTogether?(n==='ロザ'?175:221)-w/2:rainProtectFormation?protectCenters[n]-w/2:standardX)+swapOffset,y=(streetLayout?29:rainProtectFormation&&n==='那由多'?14:rows===1?17:10+row*(h+10))+swapLift,active=n===speaker;
  if((rozaDogTogether||jessicaComedy||koroNameDialogue||rozaJobDialogue)&&n==='コロ'&&window.GedouKoroArt?.draw(ctx,x+w/2,y+h-17,42,{direction:'W'})){ctx.save();ctx.fillStyle='#d8e0e8';ctx.font='11px sans-serif';ctx.textAlign='center';ctx.fillText('コロ',x+w/2,y+h-5);ctx.restore();return;}
  if(riding&&n==='那由多'){riderStart={x:x+w/2,y:y+h-17};return;}
  if(n==='ロザ'&&mode==='dialogue'&&rozaCaptivityScene(c,state.i)){
   const cx=x+w/2,feet=y+h-17;
   window.GedouDedicatedDialogueCast?.drawCaptiveRoza?.(ctx,cx,feet,w,h-17);
   ctx.save();ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font=(active?'bold ':'')+'11px sans-serif';ctx.textAlign='center';ctx.fillText(storyMemoryText(n),cx,y+h-5,w-4);ctx.restore();return;
  }
  if(n==='ナナシ'&&mode==='dialogue'&&nanashiDownAfterBattle(c,state.i)){
   const cx=x+w/2,feet=y+h-17;
   window.GedouDedicatedDialogueCast?.drawNanashiDown?.(ctx,cx,feet,Math.min(145,w*1.12),h-17);
   ctx.save();ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font=(active?'bold ':'')+'11px sans-serif';ctx.textAlign='center';ctx.fillText(storyMemoryText(n),cx,y+h-5,w-4);ctx.restore();return;
  }
  if(afterNayutaFight){
   const cx=x+w/2,feet=y+h-17,age=Math.max(0,t-puppetStart);
   const beat=state.i-nayutaBattleAt-1;
   const cast=window.GedouDedicatedDialogueCast;
   const posed=n==='那由多'?cast?.drawNayutaDown(ctx,cx,feet,w,h-17):
    n==='レイン'?cast?.draw(ctx,n,cx,feet,w,h-17,{action:'rain-aim-left',chapter:5,age:230,reduced:true}):
    n==='メイジ'?(()=>{ctx.save();ctx.translate(cx,0);ctx.scale(-.76,1);ctx.translate(-cx,0);try{return cast?.drawAftermathGuard(ctx,n,cx,feet,w,h-17,{beat,age,reduced:puppetMotion.matches});}finally{ctx.restore();}})():cast?.drawAftermathGuard(ctx,n,cx,feet,w,h-17,{beat,age,reduced:puppetMotion.matches});
   if(posed){
    ctx.save();ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font=(active?'bold ':'')+'11px sans-serif';ctx.textAlign='center';
    ctx.fillText(mode==='dialogue'?storyMemoryText(n):n,cx,y+h-5,w-4);ctx.restore();return;
   }
  }
  if(farewellDeparture&&['ロザ','レイン'].includes(n)&&paintFarewellPair(ctx,n,x+w/2,y+h-17,w*dialogueWidth(n),(h-17)*dialogueHeight(n),departAge,puppetMotion.matches)){
   ctx.save();ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.shadowOffsetY=1;
   ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font=(active?'bold ':'')+(rows===1?11:9)+'px sans-serif';ctx.textAlign='center';
   ctx.fillText(storyMemoryText(n),x+w/2,y+h-5,w-4);ctx.restore();return;
  }
  if(farewellDeparture&&n==='那由多'){paintNayutaFarewellFlight(ctx,x+w/2,y+h-17,w*dialogueWidth(n),(h-17)*dialogueHeight(n),departAge,puppetMotion.matches);return;}
  if(departure&&n==='那由多'&&departP>=1)return;
  const warningP=n==='追手'&&warningExit?warningExitProgress(t-puppetStart,puppetMotion.matches):0;
  const flee=n==='追手'&&fleeingPursuer&&!puppetMotion.matches?Math.max(0,Math.min(1,(t-puppetStart-420)/900)):0;
  if(warningP>=1)return;
  if(flee>=1)return;
  ctx.save();
  if(flee>0){ctx.translate(flee*180,-Math.abs(Math.sin(flee*18))*5);}
  if(warningP>0){ctx.translate(warningP*218,-Math.abs(Math.sin(warningP*24))*3);}
  if(streetEntering&&n==='追手'){const p=streetEntryProgress(t-puppetStart,puppetMotion.matches),remain=(1-p)*(1-p);ctx.translate(145*remain,-Math.abs(Math.sin(p*24))*3*Math.sin(Math.PI*p));}
  if(departure&&n==='那由多'){ctx.translate(190*departP,-Math.abs(Math.sin(departAge/95))*3);if(!farewellDeparture){ctx.fillStyle='#fce4a2';ctx.font='bold 14px sans-serif';ctx.fillText('♪',x+w/2+6,45+Math.sin(departAge/160)*3);}}
  if(n==='コロ'&&mode==='dialogue'&&koroRescueBeat()){
   const roza=names.indexOf('ロザ'),rozaX=x+w/2-(idx-roza)*(w+gap);
   const age=Math.max(0,t-puppetStart),reveal=line==='ワン！';
   const q=line==='何故避けなかった？'?0:reveal&&!puppetMotion.matches?Math.min(1,age/340):1;
   if(q>0){
    const k=q*q*(3-2*q),dogX=rozaX+(x+w/2-rozaX)*k,feet=y+h-17-(reveal?Math.sin(Math.PI*q)*4:0);
    ctx.beginPath();ctx.rect(rozaX+11,0,400-rozaX,184);ctx.clip();
    window.GedouKoroArt?.draw(ctx,dogX,feet,43,{direction:reveal&&q<1?'E':'W'});
    if(q>.76){ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText(mode==='dialogue'?storyMemoryText(n):n,x+w/2,y+h-5,w-4);}
   }
   ctx.restore();return;
  }
  if(n==='レイン'&&mode==='dialogue'&&rozaRescueApology(line)){
   const fx=x+w/2,fy=y+h-17;
   ctx.translate(fx,fy);ctx.rotate(-.055);ctx.translate(-fx,-fy);
  }
  if(c===6&&n==='ヘルオル'&&line.endsWith('アルゲノンさんよォ？')&&!puppetMotion.matches){const q=Math.min(1,Math.max(0,(t-puppetStart)/270)),fx=x+w/2,fy=y+h-17;ctx.translate(fx,fy);ctx.rotate(-.055*q);ctx.translate(-fx,-fy);}
  if(farewellFlame&&n==='那由多')paintFarewellFoxFire(ctx,x+w/2,y+h-17,Math.min(w,112),Math.max(0,t-puppetStart),puppetMotion.matches);
  const rozaBeat=entranceRow===nayutaIntroRoza?activeNayutaRozaBeat():null;
   const entranceAge=Math.max(0,t-(rozaBeat?.riseAt??puppetStart));
   const floating=nayutaEntrance&&entranceRow!==nayutaIntroName&&n==='那由多'&&(!rozaBeat||rozaBeat.riseAt!==null),lift=floating?nayutaEntranceLift(entranceRow,entranceAge,puppetMotion.matches):0;
  if(floating){
   const fx=x+w/2,fy=y+h-17;
   ctx.save();ctx.fillStyle='rgba(10,5,10,.28)';ctx.beginPath();ctx.ellipse(fx,fy+1,18-lift/4,3,0,0,Math.PI*2);ctx.fill();
   const entranceBeat=entranceRow===nayutaIntroRoza?'rise':entranceRow===nayutaIntroSurprise?'puzzled':(entranceRow===nayutaIntroDemand||entranceRow===nayutaIntroExtra)?'hover':'fall';
   const entranceDrawn=window.GedouDedicatedDialogueCast?.drawNayutaEntrance?.(ctx,fx,fy-lift,w*dialogueWidth(n),(h-17)*dialogueHeight(n),{beat:entranceBeat,age:entranceAge,reduced:puppetMotion.matches});
   if(entranceDrawn){ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font=(active?'bold ':'')+'11px sans-serif';ctx.textAlign='center';ctx.fillText(storyMemoryText(n),fx,y+h-5,w-4);ctx.restore();ctx.restore();return;}
   if(lift>1){const phase=puppetMotion.matches?0:t/210,g=ctx.createRadialGradient(fx,fy-lift-8,1,fx,fy-lift-8,25);g.addColorStop(0,'rgba(248,128,48,.22)');g.addColorStop(1,'rgba(255,81,18,0)');ctx.fillStyle=g;ctx.fillRect(fx-25,fy-lift-33,50,50);
    for(let j=0;j<7;j++){const a=phase+j*2.399,dy=(phase*12+j*11)%32,px=fx+Math.sin(a)*(13+dy*.25),py=fy-lift+10-dy;ctx.fillStyle=j%3===0?'#ffe9a1':'rgba(255,105,38,.82)';ctx.beginPath();ctx.arc(px,py,j%3===0?1.3:.8,0,Math.PI*2);ctx.fill();}
   }ctx.restore();ctx.save();ctx.translate(0,-lift);
  }
  const puppet=(floating||riding&&n==='ロザ'||streetLayout||warningExit&&n==='追手')?null:puppetPose(t,n,names,c);
  if(puppet){const [dx,dy,tilt,stretch]=puppet;const fx=x+w/2,fy=y+h-17;ctx.save();ctx.translate(fx+dx,fy+dy);ctx.rotate(tilt);ctx.scale(1/stretch,stretch);ctx.translate(-fx,-fy);}
  const exp=active?expressionForScene(n,line):'neutral',spec=gameDirector.dialogue.character(n,exp,'bust');
  const ratio=streetLayout?110/w:n==='メイジ'&&(koroRescueBeat()||koroNameDialogue)?1.04:dialogueWidth(n),spriteH=streetLayout?streetHeights[n]:(h-17)*dialogueHeight(n);
  const cue=n==='レイン'&&c===14&&data[14].events[state.i]==='レイン｜……ありがとう……\nでも、ごめんなさい。'?'rain-proposal-downcast':rainProtectFormation&&n==='レイン'?'rain-protect-right':rainProtectFormation&&n==='ヘルオル'?'hellor-face-left':n==='ヘルオル'&&c===6&&line.endsWith('アルゲノンさんよォ？')?'hellor-glasses':n==='レイン'&&(streetEntering||nayutaMeeting&&entranceRow===nayutaIntroIdentify)?'rain-turn-right':n==='レイン'&&nayutaMeeting?'rain-look-right':n==='レイン'&&(koroRescueBeat()||rozaJobDialogue||koroNameDialogue)?'rain-look-right':n==='レイン'&&gunHoldLine()?(line===gunDrawLine?'rain-raise-gun':'rain-aim-right'):n==='レイン'&&streetShrug?'rain-shrug':n==='レイン'&&streetSwap&&swapProgress<1?'rain-lower-gun':n==='ロザ'&&streetSwap&&!swapping?'roza-retort':n==='追手'&&fleeingPursuer?'pursuer-surrender':n==='メイジ'&&mageBeforeScarf(data[c],state.i)?'mage-awakening':'';
  const age=cue==='rain-raise-gun'?Math.max(0,t-drawGunStart):cue==='roza-retort'&&!puppetMotion.matches?Math.max(0,swapAge-480):swapAge;
  const newCast=mode==='dialogue'&&!council&&!rescueCut?window.GedouDedicatedDialogueCast:null;
  const anticipation=false;
  const isPerch=riding&&n==='ロザ';
  const landing=rideP>=.86?Math.sin(Math.min(1,(rideP-.86)/.14)*Math.PI)*3:0;
  const soles=y+h-17+(isPerch?landing:0);
  if(isPerch){
   const k=Math.min(w*ratio/146,spriteH/190);
   perch={x:x+w/2-2*k,y:soles-(209-91)*k+3,adultHeight:178*k};
  }
  const paired=isPerch&&shoulderLanded&&window.GedouNayutaScene?.drawShoulder(ctx,x+w/2,soles,{age:rideAge,reduced:puppetMotion.matches,landing,adultHeight:perch.adultHeight,neckGag:line===rozaNeckLine});
  // In Awakening and two-person Azure Seeker dialogue, Mage faces Rain with his entire current body, including after the scarf is equipped.
  const awakeningMageRight=n==='メイジ'&&names.indexOf('レイン')>i&&(cue==='mage-awakening'||c===2&&names.length===2);
  const postwarRozaFacesRain=mode==='dialogue'&&c===11&&n==='ロザ'&&rozaWhiteHairActive()&&names.length===2&&names[0]==='ロザ'&&['レイン','那由多'].includes(names[1]);
  // Author: the year-later pair looks right; keep both looking toward Nayuta throughout her farewell.
  const epilogueLookAt=data[14].events.indexOf('ロザ｜レインの背中、こんなに小さかったっけ。'),epilogueLookEnd=data[14].events.indexOf(nayutaFarewellExit);
  const epilogueFacesRight=mode==='dialogue'&&c===14&&epilogueLookAt>=0&&epilogueLookEnd>=epilogueLookAt&&state.i>=epilogueLookAt&&state.i<=epilogueLookEnd&&['ロザ','レイン'].includes(n);
  const proposalStart=data[14].events.indexOf('ロザ｜……レイン。'),proposalEnd=data[14].events.indexOf('レイン｜……ありがとう……\nでも、ごめんなさい。');
  const proposalRozaRight=mode==='dialogue'&&c===14&&n==='ロザ'&&names.length===2&&names[0]==='ロザ'&&names[1]==='レイン'&&proposalStart>=0&&proposalEnd>=proposalStart&&state.i>=proposalStart&&state.i<=proposalEnd;
  const marriageRozaRight=mode==='dialogue'&&c===14&&n==='ロザ'&&data[14].events[state.i]==='地上｜ロザは毎年、レインに人生の伴侶になってほしいと伝えた。やがて二人は結ばれた。';
  const turnAway=marriageRozaRight||proposalRozaRight||epilogueFacesRight||postwarRozaFacesRain||(mode==='dialogue'&&rozaCaptivityScene(c,state.i)==='rescue'&&['メイジ','レイン','那由多'].includes(n))||awakeningMageRight||(n==='メイジ'&&nayutaTurnReady)||(warningExit&&(n==='ロザ'||warningP>0&&n==='追手'))||(streetLayout&&['ロザ','メイジ'].includes(n)&&cue!=='roza-retort'&&!(swapping&&n==='メイジ'));
  if(turnAway){ctx.save();ctx.translate((x+w/2)*2,0);ctx.scale(-1,1);}
  const explicitGreeting=c===3&&[sistersGreeting,sistersAngeSurprise,...sistersMageIntroduction].includes(data[c].events[state.i]);
  // Preserve authored choreography, including the oil gag and the rehab hand offered with averted eyes.
  const sceneRow=data[c].events[state.i]||'';
  const authoredBlocking=streetLayout||warningExit||rainProtectFormation||nayutaMeeting||afterNayutaFight||jessicaComedy||riding||departure||farewellFlame||koroNameDialogue||rozaJobDialogue||rozaDogTogether||koroRescueBeat()||geoCarryBeat(c,state.i)||explicitGreeting||epilogueFacesRight||proposalRozaRight||postwarRozaFacesRain||rozaCaptivityScene(c,state.i)||nayutaNineTailScene()||c===8&&(/目を逸らしながら、片手を差し出した|那由多｜ん……。/.test(sceneRow))||c===7&&/花火|きれい……/.test(sceneRow);
  const dialogueFacing=mode==='dialogue'&&!council&&!rescueCut&&!turnAway&&!authoredBlocking&&!cue&&!finalMageWearStage(c,state.i)&&!rozaWhiteHairActive()?neutralDialogueFacing(names,n,speaker,line,cols):'';
  const dedicated=paired||drawRozaRehab(n,c,state.i,x+w/2,soles,w*ratio,spriteH,dialogueFacing,t)||drawWhiteRoza(n,x+w/2,soles,w*ratio,spriteH,t)||drawDrinkSprite(n,x+w/2,soles,spriteH)||drawFinalWearSprite(n,x+w/2,soles,spriteH)||drawNayutaNineTail(n,x+w/2,soles,spriteH)||window.GedouDetailedCombatArt?.drawNpcStory(ctx,n,c,x+w/2,soles,spriteH,cue,dialogueFacing)||newCast?.draw(ctx,n,x+w/2,soles,w*ratio,spriteH,{
   time:t,chapter:c,action:anticipation?'':cue,age,reduced:puppetMotion.matches,
   facing:geoCarryBeat(c,state.i)?(n==='メイジ'?'E':n==='レイン'?'W':''):nayutaEntrance?(n==='那由多'?'W':n==='ロザ'?'E':''):streetLayout?'':n==='メイジ'&&(koroRescueBeat()||rozaJobDialogue||koroNameDialogue)?'E':jessicaComedy&&n==='ジェシカ'?(jessicaSnub?'E':'W'):jessicaComedy&&n==='ロザ'?'E':jessicaComedy&&n==='メイジ'?(data[c].events[state.i]===oilMageReply?'E':'W'):jessicaComedy&&n==='アンジェ'?'W':rozaDogTogether&&n==='ロザ'?'E':c===3&&[sistersGreeting,sistersAngeSurprise,...sistersMageIntroduction].includes(data[c].events[state.i])?({'メイジ':'E','アンジェ':'W','ジェシカ':'E'}[n]||''):dialogueFacing,
   angeSerious:jessicaComedy&&data[c].events[state.i]===angeReprimand,nayutaKanzashi:nayutaHasKanzashi(data,state),neutralPreview:n!=='レイン'||(c!==1&&!faceTimeline(c,state.i,line).rainPrank)||faceTimeline(c,state.i,line).rainCool&&c===1
  })===true;
  const canonical=!!newCast?.hasCanonical(n);
  const special=!dedicated&&!canonical&&n==='レイン'&&gunHoldLine()&&paintDrawGun(ctx,x,y,w,h-17,line===gunDrawLine?drawGunFrame(t-drawGunStart):3);
  const councilDrawn=council?.draw(ctx,n,x+w/2,y+h-18,w-7,67,active);
  const miniRetort=false;
  const animated=councilDrawn||special||miniRetort||dedicated||canonical||(
    (n!=='那由多'||nayutaHasKanzashi(data,state))&&hasEventSprite(n)&&paintEventSprite(ctx,n,x+w*(1-ratio)/2,y+(h-17)-spriteH,w*ratio,spriteH,t,1)
  );
  if(!animated){if((n!=='那由多'||nayutaHasKanzashi(data,state))&&spec?.transparent){if(!paintArtwork(ctx,spec,x+w*(1-ratio)/2,y+(h-17)-spriteH,w*ratio,spriteH))sceneSprite(n,x+w/2,y+h-16,(h-18)/116,1,t);}else{sceneSprite(n,x+w/2,y+h-16,Math.min((h-18)/96,w/80),1,t);}}
  if(turnAway)ctx.restore();
  if(puppet)ctx.restore();
  if(floating)ctx.restore();
  ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.shadowOffsetY=1;
  ctx.fillStyle=active?'#ffe9c0':'#d8e0e8';ctx.font=(active?'bold ':'')+(rows===1?11:9)+'px sans-serif';ctx.textAlign='center';
  if(!streetLayout)ctx.fillText(paired?'ロザ・那由多':(council?.label(n)??(n==='ヒルダ（幼少期）'?'ヒルダ':mode==='dialogue'?storyMemoryText(n):n)),x+w/2,y+h-5,w-4);ctx.restore();
 });
 if(riding&&!shoulderLanded&&perch&&riderStart){
  const q=rideP*rideP*(3-2*rideP);
  const x=riderStart.x+(perch.x-riderStart.x)*q;
  const feet=riderStart.y+(perch.y-riderStart.y)*q-14*Math.sin(Math.PI*rideP);
  if(!window.GedouDedicatedDialogueCast?.draw(ctx,'那由多',x,feet,62,76,{time:t,chapter:c,reduced:puppetMotion.matches,nayutaKanzashi:nayutaHasKanzashi(data,state)})){
   sceneSprite('那由多',x,feet,.62,-1,t);
  }
 }

}
function title(){
  finishRainMusic();rainTitle();return;
  travelReturn=null;revisitMode=false;preview=draftMode;state=draftMode?null:read();titleCharacters=resolveTitleCast(data,state,castFor);clear('title')
 cover.innerHTML='<strong>外道不覚悟　／　STORY</strong><h1>灼道</h1><span>赤銅色の地平線</span>'
 panel('<label>V1.7 / 全画面版　・　全15章　／　一人用試作</label><h2>いま、誰のために戦うのか。</h2><div id="menu"></div><p class="muted">場面ごとにこの端末へ自動保存。章別試遊では本編の記録を上書きしません。<br>台詞の補完・戦闘設定・マップ・人物の絵は仮のものです。</p>')
 if(['verify','release','published'].includes(stageEdition)){
 const p=document.createElement('p');p.textContent=stageError|| (stageEdition==='verify'?'検証版・公開データに反映しません。':stageEdition==='published'?'公開用の承認データ。':'承認版プレビュー・この端末の承認データのみ。');$('menu').before(p);
 if(!stageError)$('menu').append(btn('章を選んで試す',chapters,true));$('menu').append(btn('本編接続エディター',()=>{location.href='../v1.6.55/author-stage.html'}));return;
 }
 if(draftMode){$('menu').append(btn('編集データを章別試遊',chapters,true),btn('戦闘練習',()=>{location.href='../v2.1/practice.html'}),btn('対戦モード',()=>{location.href='../v2.1/versus-fit.html?rev=victory-art0101'}),btn('エディタに戻る',()=>{window.location.href='../v1.6.55/author.html'}));$('save').textContent='編集データ専用・本編保存なし';return;}
 if(state&&!state.complete)$('menu').append(btn('続きから　'+num(state.c)+'　'+data[state.c].title,()=>{if(!resumeSavedRevisit())show();},true))
 $('menu').append(btn('はじめから',()=>{if(!state||state.complete||confirm('本編の進行を最初からにしますか？'))begin(0,false)},!state||state.complete),btn('章別試遊',chapters),btn('対戦モード',()=>{window.location.href='../v2.1/versus-fit.html?rev=victory-art0101'}))
 if(state)$('menu').append(btn('記憶の記録',gallery));if(revisitPlaces().length)$('menu').append(btn('訪問済みフィールド',travelMenu));
 const tools=btn('その他・開発ツール',otherMenu);tools.className='other-menu-entry';$('menu').append(tools);
}
function otherMenu(){
 if(mode!=='title'||draftMode)return;
 clear('tools');art.hidden=true;
 panel('<h2>その他・開発ツール</h2><div id="tool-list" class="tool-list"></div><details id="archive-menu" class="archive-menu"><summary>旧バージョン・試験版</summary><p class="muted">旧版は現在のゲームとは別の画面に移動します。</p><div id="archive-list" class="tool-list"></div></details><button id="tools-back" class="tools-back" type="button">タイトルへ戻る</button>');
 const open=path=>()=>{window.location.href=path};
 for(const [label,path] of [['戦闘練習・マップ制作','../v2.1/practice.html'],['万能型メイジ（フィールドテスト）','../next/'],['サウンドテスト','./sound-test.html'],['制作メニュー','../v1.6.55/author.html'],['制作工房','../studio/'],['素材図鑑','./assets.html']])$('tool-list').append(btn(label,open(path)));
 const archives=[
  ['旧版 v1.6.53','../v1.6.53/'],
  ['旧版 v1.6.52','../v1.6.52/'],
  ['旧版 v1.6.51','../v1.6.51/'],
  ['旧版 v1.6.50','../v1.6.50/'],
  ['旧版 v1.6.49','../v1.6.49/'],
  ['旧版 v1.6.48','../v1.6.48/'],
  ['旧版 v1.6.47','../v1.6.47/'],
  ['旧版 v1.6.46','../v1.6.46/'],
  ['旧版 v1.6.45','../v1.6.45/'],
  ['旧版 v1.6.44','../v1.6.44/'],
  ['旧版 v1.6.43','../v1.6.43/'],['旧版 v1.6.42','../v1.6.42/'],['旧版 v1.6.41','../v1.6.41/'],['旧版 v1.6.40','../v1.6.40/'],['旧版 v1.6.39','../v1.6.39/'],['旧版 v1.6.38','../v1.6.38/'],['旧版 v1.6.37','../v1.6.37/'],['旧版 v1.6.36','../v1.6.36/'],['旧版 v1.6.35','../v1.6.35/'],['旧版 v1.6.34','../v1.6.34/'],['旧版 v1.6.33','../v1.6.33/'],['旧版 v1.6.32','../v1.6.32/'],['旧版 v1.6.31','../v1.6.31/'],['旧版 v1.6.30','../v1.6.30/'],['旧版 v1.6.29','../v1.6.29/'],['旧版 v1.6.28','../v1.6.28/'],
  ['V1.1 フィールド・通信','../next/'],['旧自由戦闘・通信','../v1.3/battle.html?grid=1'],
  ['旧戦闘版','../battle/?grid=1'],['オンライン協力・対戦（試験版）','../next/battle/online/'],['簡易アリーナ','../next/online/'],
  ['戦闘VER1（保存版）','../battle/ver1/'],['戦闘VER2（保存版）','../battle/ver2/?grid=1'],['戦闘VER3（保存版）','../battle/ver3/'],['戦闘VER4（保存版）','../battle/ver4/']
 ];
 for(const [label,path] of archives)$('archive-list').append(btn(label,()=>{if(confirm(label+' を開きますか？'))window.location.href=path}));
 $('tools-back').onclick=title;
}

const trialGroups=[
 ...Array.from({length:10},(_,i)=>({part:'mage',chapters:[i+1],title:data[i+1].title})),
 {part:'mage',chapters:[11,12],title:'あのあかりを横切って'},
 {part:'mage',chapters:[13,14],title:'炎のさだめ'},
 {part:'rain',chapters:[11],title:'私たちの世界'},
 {part:'rain',chapters:[14],title:'日はまた昇る'}
];
const trialGroupFor=(part,c)=>trialGroups.find(g=>g.part===part&&g.chapters.includes(c));
const trialFirst=(group)=>{const c=group.chapters[0];return [c,routeNext(group.part,c,0)];};
// Public labels follow the displayed chapter and the same continuous ordinal as story progress.
// Keep c/i untouched: they remain canonical event coordinates for launch, replay and saves.
const trialSceneLabel=(part,c,i)=>num(routeDisplay(part,c).id)+'-'+num(routeProgress(part,c,i).number);
let jessicaDemoTier=0;
function trialStart(part,c,i,trainingDemo=0){
 if(!trialMode||!trialGroupFor(part,c)||!Number.isInteger(i)||i<0||i>=data[c].events.length||!finaleVisible(part,c,i)){trialMenu();return;}
 jessicaDemoTier=part==='mage'&&c===2&&data[c].events[i].startsWith('@シェルター外縁｜')&&[1,2,3,4].includes(trainingDemo)?trainingDemo:0;
 finishRainMusic();travelReturn=null;revisitMode=false;preview=true;fullRun=false;rainRoute=part==='rain';
 shortOPPlayed=false;accidentPlayed=false;rainCueSeen.clear();
 if(rainRoute)prepareRainTrack();
 state={c,i,point:0,lost:part==='mage'&&c===14?['レイン']:[],...(part==='mage'&&c===14?{burnedChoices:['ep01'],lostEpisodes:[1]}:{}),slot:'trial-'+Date.now().toString(36),choice:{},complete:false};
 if(jessicaDemoTier>1){const api=window.GedouJessicaCurriculum,flags=window.GedouStoryFlags;for(let tier=1;tier<jessicaDemoTier;tier++){const key=api.keys[tier];state=flags.define(state,{key,label:'ジェシカ戦闘訓練：'+api.names[tier]+'修了',type:'switch',defaultValue:false});state=flags.apply(state,'custom.switch.'+key,true);}}
 if(authorMode==='author-verify'&&finaleParams.get('flags')==='1'){
  try{
   const P=window.GedouStoryFlagPreview;if(!P)throw Error('検証フラグ設定を読み込めません。');
   state=P.applyProfile(state,P.read(),TIMELINE_REV,true).progress;
  }catch(error){
   trialMenu();
   const notice=document.createElement('p');notice.textContent='検証フラグを適用できません：'+error.message;notice.setAttribute('role','alert');notice.style.color='#ffc0b0';ui.firstElementChild?.prepend(notice);return;
  }
 }
 if(jessicaDemoTier===4){visitField(jessicaExamPlace());return;}
 show();
}
function trialFinalBattle(){
 const i=data[11].events.findIndex(e=>e.startsWith('!巨大魔法機械｜'));
 if(i>=0)trialStart('rain',11,i);else trialMenu();
}
function trialMenu(){
 jessicaDemoTier=0;
 ensureWorldStyle();finishRainMusic();travelReturn=null;revisitMode=false;preview=true;fullRun=false;rainRoute=false;
 clear('trial-list');art.hidden=true;
 panel('<label>PLAYTEST / NO SAVE</label><h2>最新版・章別試遊</h2><p class="muted">本編と同じ戦闘・演出です。セーブもクリア記録も変わりません。終盤のネタバレを含みます。</p><div id="trial-shortcuts" class="row"></div><div class="shelf" id="trial-chapters"></div><div class="row" id="trial-nav"></div>');
 const shortcuts=$('trial-shortcuts');
 const shortcut=(label,short,icon,fn)=>{
  const button=btn('',fn,true);button.title=label;button.setAttribute('aria-label',label);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
  for(const d of icon){const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);svg.append(path);}
  const name=document.createElement('span');name.textContent=short;button.append(svg,name);return button;
 };
 shortcuts.append(shortcut('ワールドマップ','マップ',['M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z','M9 3v15M15 6v15'],()=>worldMap(true)),shortcut('レイン・最終決戦へ','レイン決戦',['M4 20L19 5M15 5h4v4M3 14l7 7M5 16l-2 5 5-2'],trialFinalBattle));
 if(!authorMode){const trainingIndex=data[2].events.findIndex(e=>e.startsWith('@シェルター外縁｜'));if(trainingIndex>=0)for(let tier=1;tier<=4;tier++){const full='ジェシカ・'+window.GedouJessicaCurriculum.names[tier];const icon=tier===4?['M12 2l2.8 5.5 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 8.4l6.2-.9z']:['M12 3l8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z',tier===1?'M12 8v7':tier===2?'M9 8v7M15 8v7':'M8 8v7M12 8v7M16 8v7'];shortcuts.append(shortcut(full,['','訓練・初級','訓練・中級','訓練・上級','卒業試験'][tier],icon,()=>trialStart('mage',2,trainingIndex,tier)));}}
 const intro=btn('',()=>{const url=new URL('./two-part-yard.html?view=trial&rev=recovery0103',location.href);if(finaleParams.get('qa')==='1')url.searchParams.set('qa','1');location.assign(url.href);});intro.className='chapter';const prologueLabel=document.createElement('small');prologueLabel.textContent='プロローグ';intro.append(prologueLabel,document.createTextNode('ある日の中庭'));$('trial-chapters').append(intro);
 trialGroups.forEach((g,i)=>{const c=btn('',()=>trialPick(g));c.className='chapter';const a=document.createElement('small');a.textContent=(g.part==='rain'?'第二部':'第一部')+'　'+num(i+1);c.append(a,document.createTextNode(g.title));$('trial-chapters').append(c);});
 if(authorMode){$('trial-nav').append(btn('エディターへ戻る',rainTitle));const h=ui.querySelector('h2');if(h)h.textContent=authorMode==='author-verify'?'編集データ・検証版':'編集データ・承認版';}else $('trial-nav').append(btn('正式版の表題へ',rainTitle));
}
function trialPick(g){
 ensureWorldStyle();preview=true;clear('trial-pick');art.hidden=true;
 const [startC,startI]=trialFirst(g);
 panel('<label>SCENE SELECT / NO SAVE</label><h2 id="trial-current-title"></h2><div class="row" id="trial-pick-nav"></div><p class="muted">章の冒頭、各フィールド、各戦闘、代表的な会話から開始できます。</p><div id="trial-scenes" class="shelf"></div>');
 $('trial-current-title').textContent=g.title;
 $('trial-pick-nav').append(btn('章の冒頭から',()=>trialStart(g.part,startC,startI),true),btn('章選択へ',trialMenu));
 for(const c of g.chapters){
  data[c].events.forEach((l,i)=>{
   if(!finaleVisible(g.part,c,i)||routeRetiredRow(c,i))return;
   const image=scenes[c+'.'+i],previous=scenes[c+'.'+(i-1)];
   const kind={'@':'探索','!':'戦闘','?':'選択','+':'操作','%':'記憶'}[l[0]];
   if(!kind&&(!image||image===previous)&&i%5!==0)return;
   const [speaker,body='']=l.split('｜');
   const item=btn('',()=>trialStart(g.part,c,i));item.className='chapter';const label=document.createElement('small');label.textContent=trialSceneLabel(g.part,c,i)+'　'+(kind||'会話');
   item.append(label,document.createTextNode(kind?speaker.slice(1):speakerLabel(data[c],i,speaker)+(body?'「'+Array.from(body).slice(0,16).join('')+'…」':'')));
   $('trial-scenes').append(item);
  });
 }
}
// Chapter-end presentation uses the very same episode tableau as the memory-burning UI.
function chapterEndPanel({title,heading,label,reflection=null,chapter=state.c,part=routePart()}){
 art.hidden=true;
 panel('<div class="chapter-end-head"><label id="chapter-end-label"></label><h1 id="chapter-end-title"></h1><p id="chapter-end-heading"></p></div><div id="chapter-end-memory" hidden></div>'+(reflection?'<div class="chapter-reflection"><small>回想</small><p id="reflection-memory"></p><h3>メイジ</h3><article id="reflection-thought"></article></div>':'')+'<div class="row" id="nav"></div>');
 ui.firstElementChild.id='chapter-end';
 $('chapter-end-label').textContent=label;
 $('chapter-end-title').textContent=title;
 $('chapter-end-heading').textContent=heading&&heading!==title?heading:'';
 const epNumber=part==='mage'?(chapter===12?11:chapter>=1&&chapter<=10?chapter:0):0;
 const album=window.GedouMemoryCollection,ep=epNumber?album?.ep('ep'+num(epNumber)):null;
 if(ep){
  const memory=$('chapter-end-memory');
  const scene=album.scene({...ep,lost:state.lost||[],fallback:name=>gameDirector.assets.fieldFrame(name,1)});
  if(scene){memory.hidden=false;memory.append(scene);memory.setAttribute('role','img');memory.setAttribute('aria-label',ep.title+'の記憶');}
 }
 if(reflection){$('reflection-memory').textContent=reflection[0];$('reflection-thought').textContent=reflection[1];}
}
function trialEnd(){
 if(routePart()==='rain'&&state.c===14&&umiEndingVisit?.done){finishRainMusic();clear('end');cover.innerHTML='<h1 lang="en">END</h1><span lang="en">Thank you for playing.</span>';panel('<div class="row" id="nav"></div>');$('nav').append(btn('試遊一覧へ',trialMenu,true));return;}
 finishRainMusic();const g=trialGroupFor(routePart(),state.c),i=trialGroups.indexOf(g),next=trialGroups[i+1];
 const reflection=routePart()==='mage'?mageReflections[state.c]:null;
 clear('end');
 chapterEndPanel({title:g?.title||'試遊',heading:g?.part==='mage'&&state.c===14?'青い髪の……':'章の終わり',label:'試遊終了・記録変更なし',reflection});
 if(next){const [c,k]=trialFirst(next);$('nav').append(btn('次の章へ',()=>trialStart(next.part,c,k),true));}
 $('nav').append(btn('試遊一覧へ',trialMenu));
}

function chapters(){
  if(trialMode){trialMenu();return;}
  if(fullRun||rainRoute){finishRainMusic();rainTitle();return;}
  preview=false;clear('list');art.hidden=true
 panel('<label>CHAPTER SELECT</label><h2>章別試遊</h2><p class="muted">好きな章を本編と別に試せます。終盤の章には結末が含まれます。</p><div class="shelf" id="shelf"></div>')
 for(const c of (ririOpening?data.slice(1):data)){let b=btn('',()=>pick(c));b.className='chapter';b.innerHTML='<small>'+num(c.id)+'　'+c.english+'</small>'+c.title;$('shelf').append(b)}
}
function pick(c){
 preview=true;clear('pick');art.hidden=true
 panel('<label>'+num(c.id)+'　'+c.english+'</label><h2>'+c.title+'</h2><div class="row" id="from"></div><p class="muted">途中から試す場合は下の場面を選択してください。本編のセーブは変わりません。</p><div id="scenes" class="shelf"></div>')
 $('from').append(btn('章の冒頭から',()=>begin(c.id,true),true))
 if(c.id===0&&silentOpening)$('from').append(btn('オープニングを見る',()=>{silentOpening.warm(true);begin(0,true,c.events.length-1);startWordlessOpening();}));
 c.events.forEach((l,i)=>{
 const image=scenes[c.id+'.'+i],previous=scenes[c.id+'.'+(i-1)];
 const kind={'@':'探索','!':'戦闘','?':'選択','+':'操作','%':'記憶'}[l[0]];
 const newImage=!!image&&(!previous||image[0]!==previous[0]||image[1]!==previous[1]);
 const prefix=kind||(newImage?'一枚絵':'会話');
 const [speaker,body='']=l.split('｜');
 if(!kind&&!image&&i%5!==0)return;
 const b=btn('',()=>begin(c.id,true,i));b.className='chapter';
 const caption=document.createElement('small');caption.textContent=num(i+1)+'　'+prefix;
 const preview=body.length>14?Array.from(body).slice(0,14).join('')+'…':body;
 const label=kind?speaker.slice(1):newImage?awakeningCaption(c,i,image[1]):speakerLabel(c,i,speaker)+(preview?'「'+preview+'」':'');
 b.append(caption,document.createTextNode(label));
 $('scenes').append(b)
 })
}
function gallery(){
 clear('gallery');art.hidden=true
 panel('<label>MEMORIES</label><h2>記憶の記録</h2><div id="entries"></div>')
 const album=window.GedouMemoryCollection,entries=$('entries'),lost=state.lost||[];
 for(const e of album?.episodes||[]){
  const chapters=e.number===11?[11,12]:[e.number];
  if(!state.complete&&state.c<=chapters.at(-1)||state.lostEpisodes?.includes(e.number))continue;
  const card=album.card(e.id,{lost,fallback:name=>gameDirector.assets.fieldFrame(name,1),displayText:storyMemoryText});
  if(card)entries.append(card);
  const details=document.createElement('details'),sum=document.createElement('summary');sum.textContent="会話の記憶";details.append(sum);
  for(const ch of chapters)for(const [i,l] of data[ch].events.entries()){
   if(!finaleVisible("mage",ch,i)||routeRetiredRow(ch,i)||'@!?+%'.includes(l[0]))continue;
   let [a,s]=l.split('｜');a=speakerLabel(data[ch],i,a);const p=document.createElement('p');
   for(const n of lost){const pattern=n==='メイ'?/メイ(?!ジ)/g:n;a=a.replaceAll(pattern,'■■■');s=s.replaceAll(pattern,'■■■')}
   p.textContent=storyMemoryText(a?a+'　'+s:s);details.append(p);
  }entries.append(details);
 }
 if(!entries.children.length)entries.textContent='残っている思い出はない。'
}

function begin(c,test,i=0){
 preview=test||draftMode;state={c,i,point:0,lost:[],slot:globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),choice:{},complete:false}
 if(c===14){state.lost=['レイン'];if(test&&!rainRoute){state.burnedChoices=['ep01'];state.lostEpisodes=[1];}}
 if(fullRun&&!preview&&c===1&&i===0){if(!gate.bindSession(localStorage,'mage',state.slot,{replace:true})){rainTitle();return;}save();}
 show()
}
let councilOpeningTimer=0, councilOpeningArmed=false;
function cueCouncilOpening(){
 clearTimeout(councilOpeningTimer);
 const slot=state.slot;
 const beginOpening=()=>{
  if(mode!=='dialogue'||state?.c!==0||state?.slot!==slot||state?.i!==data[0].events.length-1)return;
  if(document.hidden){councilOpeningTimer=setTimeout(beginOpening,400);return;}
  startWordlessOpening();
 };
 councilOpeningTimer=setTimeout(beginOpening,1400);
}
function startWordlessOpening(){
 if(!silentOpening||mode==='opening-montage')return;
 clearTimeout(councilOpeningTimer);councilOpeningArmed=false;
 clear('opening-montage');
 panel('<div class="row" id="nav"></div>');
 $('nav').append(compactSceneSkip(btn('SKIP',()=>silentOpening.finish()),'オープニングをスキップ'));
 // No dialogue or narration during the montage, and no intermediate save index.
 silentOpening.play(()=>{
  state.c=1;state.i=0;state.point=0;show();
 },audible);
}


 function stopAltPlayback(){
  clearTimeout(altTimer);
  if(altAudio){altAudio.pause();altAudio=null;}
 }
 const shortOPCuts=[
  ['opening-cut-01-walk.webp','荒野を歩くメイジとレインの後ろ姿'],
  ['opening-cut-02-ruins.webp','遺跡を見つめるレイン'],
  ['opening-cut-03-scarf.webp','赤いマフラーが風になびくメイジ'],
  ['opening-cut-04-horizon.webp','赤銅色の地平線']
 ];
 let shortOPImages=null;
 function warmShortOP(){
  if(shortOPImages)return shortOPImages;
  return shortOPImages=shortOPCuts.map(([file,alt])=>{const image=new Image();image.src=new URL('./story-assets/'+file,location.href).href;image.alt=alt;image.decoding='async';return image;});
 }
 function shortOP(next){
  shortOPPlayed=true;
  clear('opening-montage');
  const images=warmShortOP();
  const card=document.createElement('div');card.id='short-op-title';card.innerHTML='<small>外道不覚悟</small>灼道<small>赤銅色の地平線</small>';
  panel('<div class="row" id="nav"></div>');
  let finished=false,scene=0;
  const finish=()=>{if(finished)return;finished=true;stopAltPlayback();if(mode==='opening-montage')next();};
  $('nav').append(compactSceneSkip(btn('SKIP',finish,true),'オープニングをスキップ'));
  altAudio=new Audio(altAsset('b007-opening-arranged').replace(/\.webp$/,'.m4a'));altAudio.volume=.48;altAudio.muted=!audible;if(audible)altAudio.play().catch(()=>{});
  const cuts=[4700,4700,4700,5900];
  function frame(){
   if(finished||mode!=='opening-montage')return;
   const picture=images[scene];picture.id='short-op-shot';picture.style.setProperty('--short-cut-time',cuts[scene]+'ms');
   const valid=()=>!finished&&mode==='opening-montage'&&picture===images[scene];
   const show=()=>{if(!valid())return;stage.replaceChildren(picture);if(scene===3)stage.append(card);altTimer=setTimeout(()=>{if(++scene<images.length)frame();else finish()},cuts[scene]);};
   if(!picture.complete){const loading=document.createElement('span');loading.textContent='画像を読み込み中…';loading.className='scene-asset-status';stage.replaceChildren(loading);}
   waitStoryImage(picture).then(show).catch(()=>{if(!valid())return;const error=document.createElement('span');error.textContent='画像を読み込めませんでした';error.className='scene-asset-status';stage.replaceChildren(error);altTimer=setTimeout(()=>{if(++scene<images.length)frame();else finish()},1300);});
  }
  frame();
 }
 // The courtyard ends before the accident and long treatment can be read as one sequence.
 // Attach this short, chronological bridge to the existing first Awakening row rather than
 // inserting events, so all save positions, editor coordinates and the later ale recall remain intact.
 let awakeningBridgeVisit=null;
 const awakeningBridgeCopy='あの日から、吏理は眠り続けた。';
 const awakeningBridgeCards=[
  ['17a','コールドスリープ中の吏理と幼いレイン',3600],
  ['18-field-survey-hats','父娘が遺跡でM-AGEを発掘する',3400],
  ['19','レインと吏理の生命維持槽、M-AGEの研究槽',3600]
 ];
 function awakeningBridge(){
  const visit=awakeningBridgeVisit=state;
  clear('dialogue');const epoch=directionEpoch;
  const stillHere=()=>state===visit&&state.c===1&&state.i===0&&directionEpoch===epoch&&mode==='dialogue';
  const pictures=awakeningBridgeCards.map(([id,alt])=>{const picture=new Image();picture.alt=alt;picture.decoding='async';picture.src=altAsset(id);return picture;});
  let card=0,serial=0,lastCard=-1;
  const finish=()=>{if(!stillHere())return;clearTimeout(directionTimer);serial++;show();};
  panel('<div class="row"><label>01　覚醒</label><small id="awakening-bridge-count">1 / '+awakeningBridgeCards.length+'</small></div><div id="line"><div id="speaker-picture" hidden></div><h2 id="name" hidden></h2><article id="say"></article></div><div class="row" id="nav"></div>');
  $('say').textContent=awakeningBridgeCopy;$('say').style.whiteSpace='pre-wrap';
  const paint=()=>{
   if(!stillHere())return;
   clearTimeout(directionTimer);const token=++serial,valid=()=>stillHere()&&serial===token;
   const [id,alt,hold]=awakeningBridgeCards[card],picture=pictures[card];
   // The first cut is the long sleep; the second jumps forward to the excavation.
   // Show the passage of years with a silent visual beat, not another caption.
   const timeJump=lastCard===0&&card===1;lastCard=card;
   const shot=document.createElement('div');shot.className='scene';shot.dataset.awakeningBridge=String(card+1);shot.style.background='#0b1019';
   const fade=timeJump&&!puppetMotion.matches&&typeof picture.animate==='function';
   picture.style.objectFit='contain';picture.style.opacity=fade?'0':'';shot.append(picture);stage.replaceChildren(shot);
   const status=document.createElement('span');status.className='scene-asset-status';status.textContent='画像を読み込み中…';
   if(!picture.complete||!picture.naturalWidth)shot.append(status);
   $('awakening-bridge-count').textContent=(card+1)+' / '+awakeningBridgeCards.length;
   const nav=$('nav'),step=delta=>{if(!valid())return;clearTimeout(directionTimer);if(card+delta>=awakeningBridgeCards.length)finish();else if(card+delta>=0){card+=delta;paint();}};
   nav.replaceChildren();
   if(card)nav.append(btn('前へ',()=>step(-1)));
   nav.append(btn('次へ　›',()=>step(1),true),compactSceneSkip(btn('SKIP',finish),'覚醒前の演出をスキップ'));
   // Keep the single caption mounted; only cycle through the three illustrations.
   // Do not auto-advance a background tab; a visible return starts a fresh hold.
   const schedule=()=>{
    if(!valid())return;
    if(document.hidden){directionTimer=setTimeout(schedule,350);return;}
    directionTimer=setTimeout(()=>{if(!valid())return;if(document.hidden)schedule();else step(1);},hold);
   };
   waitStoryImage(picture).then(()=>{if(!valid())return;status.remove();
    picture.style.opacity='';if(fade)picture.animate([{opacity:0,offset:0},{opacity:0,offset:.42},{opacity:1,offset:1}],{duration:760,easing:'ease-out'});
    schedule();
   }).catch(()=>{if(!valid())return;status.remove();picture.style.opacity='';schedule();});
  };
  paint();
 }
 function laterMemory(next){
  accidentPlayed=true;clear('story-memory');let card=0;
  const cards=[
   ['riri-shields-rain','リリがレインをかばう','レイン','……私をかばって、'],
   ['16-rain-outfit-continuity','倒れたリリに駆け寄るレイン','レイン','リリは倒れたの。'],
   ['17a','リリの生命維持装置','レイン','父と一緒に、この人を眠らせた。目を覚ます日が来ると思ってた。']
  ];
  const paint=()=>{
   stage.replaceChildren();const [id,alt,who,copy]=cards[card];
   const shot=document.createElement('div');shot.className='scene';shot.dataset.memoryEffect='true';
   const frame=document.createElement('div');frame.className='memory-illustration-frame';
   const pic=document.createElement('img');pic.style.objectFit='contain';pic.alt=alt;
   frame.append(pic);shot.append(frame);stage.append(shot);
   const reveal=()=>{if(pic.naturalWidth&&pic.naturalHeight)shot.style.setProperty('--memory-aspect',String(pic.naturalWidth/pic.naturalHeight));};
   pic.onload=reveal;pic.src=altAsset(id);if(pic.complete)reveal();
   panel('<label>回想</label><h2 id="memory-name"></h2><article id="memory-line"></article><div class="row" id="nav"></div>');
   $('memory-name').textContent=who;$('memory-line').textContent=copy;
   const current=card,readyAt=performance.now()+400;
   let acted=false;const forwardCard=()=>{if(acted||current!==card||performance.now()<readyAt||!pic.complete||!pic.naturalWidth)return;acted=true;if(card===cards.length-1)next();else{card++;paint();}};
   $('nav').append(btn(card?'戻る':'スキップ',()=>{if(acted||current!==card)return;acted=true;if(card){card--;paint();}else next();}),btn('次へ',forwardCard,true));
  };
  paint();
 }

// A Showa-style comedy iris-out: only the existing baffled Roza portrait survives the closing aperture.
function showOilIris(done){
 if(document.getElementById('roza-oil-iris'))return;
 const spec=window.GedouPortraitStudio?.spec('roza-comic-3','ロザ');
 const image=spec&&artworkImage(spec);
 if(!spec||!image){done();return;}
 const main=document.querySelector('main'),overlay=document.createElement('div'),canvas=document.createElement('canvas');
 overlay.id='roza-oil-iris';overlay.setAttribute('role','img');overlay.setAttribute('aria-label','ロザの顔へアイリスアウト');
 overlay.style.cssText='position:fixed;inset:0;z-index:3200;background:#050506;display:grid;place-items:center;overflow:hidden;touch-action:none;';
 canvas.width=720;canvas.height=720;canvas.style.cssText='width:min(82vw,82dvh,620px);height:auto;max-height:82dvh;aspect-ratio:1;display:block;';
 overlay.append(canvas);const previous=main.inert;main.inert=true;document.body.append(overlay);
 const g=canvas.getContext('2d'),reduced=puppetMotion.matches,started=performance.now();let first=null,raf=0,finished=false;
 const finish=()=>{if(finished)return;finished=true;cancelAnimationFrame(raf);overlay.remove();main.inert=previous;done();};
 const paint=now=>{
  g.fillStyle='#050506';g.fillRect(0,0,720,720);
  if(!image.complete||!image.naturalWidth){if(now-started>1500){finish();return;}raf=requestAnimationFrame(paint);return;}
  if(first===null)first=now;
  const elapsed=now-first,close=Math.max(0,Math.min(1,(elapsed-360)/760)),radius=360*(1-close*close);
  if(radius>0&&(!reduced||elapsed<620)){
   g.save();g.beginPath();g.arc(360,360,radius,0,Math.PI*2);g.clip();
   paintArtwork(g,spec,0,0,720,720);g.restore();
  }
  if(elapsed>=1260){finish();return;}
  raf=requestAnimationFrame(paint);
 };
 raf=requestAnimationFrame(paint);
}
function groundAftermathFade(done){
 if(document.getElementById('ground-aftermath-fade'))return;
 const overlay=document.createElement('div'),main=document.querySelector('main'),wasInert=main.inert,visit=state,epoch=directionEpoch,reduced=puppetMotion.matches;
 overlay.id='ground-aftermath-fade';overlay.setAttribute('aria-hidden','true');
 overlay.style.cssText='position:fixed;inset:0;z-index:3300;background:#000;pointer-events:auto;opacity:0;transition:opacity '+(reduced?0:280)+'ms ease-in-out';
 (document.fullscreenElement||document.body).append(overlay);main.inert=true;
 requestAnimationFrame(()=>{overlay.style.opacity='1';});
 setTimeout(()=>{
  if(state!==visit||directionEpoch!==epoch){overlay.remove();main.inert=wasInert;return;}
  done();
  // Hold black briefly after replacing the next scene, then reveal it.
  setTimeout(()=>{overlay.style.opacity='0';setTimeout(()=>{overlay.remove();main.inert=wasInert;if(!wasInert)document.querySelector('#nav button:last-child')?.focus({preventScroll:true});},reduced?0:300);},350);
 },reduced?300:620);
}
function forward(afterConnectedMap=false,afterGallery=false,afterAuthorEvents=false){
 if(document.getElementById('ground-aftermath-fade'))return;
 if(!afterConnectedMap&&!afterGallery&&state.c===7&&data[state.c]?.events[state.i]==='ロザ｜よし、俺がとってやる'&&window.GedouRozaGallery){
  try{if(window.GedouRozaGallery.open({done:()=>forward(false,true),audio:()=>ac,enabled:()=>audible})){
   // Checkpoint the ordinary following dialogue: a reload during this optional game
   // resumes the existing expense narrative, not an endless mini-game.
   if(fullRun&&!trialMode&&!preview&&!draftMode){const i=state.i,point=state.point;try{state.i=i+1;state.point=0;save();}finally{state.i=i;state.point=point;}}
   return;
  }}catch(e){console.warn('Festival gallery unavailable',e);}
 }

 if(authorRuntime&&!afterAuthorEvents){
  const events=authorRuntime.extra(state.c,state.i);
  if(events.length){runAuthorExtras(events,()=>forward(afterConnectedMap,afterGallery,true));return;}
 }
 if(reordered&&!afterConnectedMap){
  const line=data[state.c]?.events[state.i]??'';
  const next=()=>{state.i++;state.point=0;show();};
  if(state.c===2&&!shortOPPlayed&&line.startsWith('遺跡｜二人は外縁を離れ')){shortOP(next);return;}
  // The two Riri memory cards belong to the ale conversation, not the later lab research scene.
  if(state.c===8&&!accidentPlayed&&line==='レイン｜あの日も、私をかばってくれた。\n……大切な人だったわ。'){laterMemory(next);return;}
 }
 if(stageCfg&&!afterConnectedMap){
  const link=stageApi.find(stageCfg,state.c,state.i,data[state.c]?.events[state.i]);
  if(link){const map=stageApi.userMap(stageCfg,link);play('@',[map.name,link.actor,'出口','制作マップ'],{map,link});return;}
 }
 if(state.c===0&&state.i===data[0].events.length-1&&silentOpening){startWordlessOpening();return;}
 if(state.c===0&&state.i===data[0].events.length-2&&silentOpening&&!draftMode&&!preview){
  councilOpeningArmed=true;silentOpening.arm?.(audible);
 }
 if(rainRoute&&state.c===11&&data[11].events[state.i]===groundAfterRozaRows[3]){groundAftermathFade(()=>{state.i++;state.point=0;show();});return;}
 state.i++;state.point=0;show()
}
function runAuthorExtras(list,complete){
 const chapter=state.c,anchor=state.i,slot=state.slot;let at=0;
 const next=()=>{
  if(state?.slot!==slot||state.c!==chapter||state.i!==anchor)return;
  const e=list[at++];if(!e){complete();return;}
  if(e.kind==='field'){
   const m=authorRuntime.map(e.mapNo);
   return play('@',[m.name,e.actor,'出口','制作マップ'],{map:liveAuthor.mapBridge(m),link:{chapter,index:anchor,map:m.id,actor:e.actor,message:e.message}},next);
  }
  if(e.kind==='battle')return play('!',[e.enemy,String(e.hp),e.party.join(','),String(e.count),'','1'],null,next,e.rules);
  clear('dialogue');art.hidden=true;lastDialogueChapter=null;speaker=e.speaker;line=e.body;
  panel('<div class="row"><label>追加イベント</label></div><div id="line"><div id="speaker-picture" hidden></div><h2 id="name"></h2><article id="say"></article></div><div id="nav" class="row"></div>');
  $('name').textContent=storyMemoryText(e.speaker);$('say').textContent=storyMemoryText(e.body);$('say').style.whiteSpace='pre-wrap';
  faceOf(e.speaker);$('nav').append(btn('次へ　›',next,true));
 };
 next();
}
function playDirectionSE(id){if(audible&&ac?.state==='running')window.GedouStoryEffects.direction(ac,ac.destination,id);}
function storyMemoryText(text){
 if(text==='レイン'&&state&&beforeRainNaming(data[state.c],state.i))return '青い髪の女性';
 if(typeof text!=="string"||rainRoute||!state||state.c<13)return text;
 // The erased name remains absent beyond victory. Only the hooded observer's
 // spoken recognition releases the display alias; the burn data stays intact.
 const revealAt=data[14]?.events.indexOf(mageNameReturnedLine)??-1;
 const nameRecognized=state.c===14&&revealAt>=0&&state.i>=revealAt;
 const used=state.burnedChoices||[],lost=state.lostEpisodes||[];
 let out=!nameRecognized&&(used.includes('ep01')||lost.includes(1))?text.replace(/(?:\[|［)(?:メイジ|M-AGE|MAGE)(?:\]|］)|メイジ|\bM-AGE\b|\bMAGE\b/g,'[Null]'):text;
 if(used.includes('algenon')||(state.lost||[]).includes('アルゲノン'))out=out.replaceAll('アルゲノン','Unknown');return out;
}
function applyDirection(l,say,name,nav){
 name.textContent=storyMemoryText(name.textContent);say.textContent=storyMemoryText(say.textContent);
 const d=currentDirection();if('@!?+%'.includes(l[0]))return;
 art.dataset.camera=d.camera;art.dataset.effect=d.effect;art.style.setProperty('--effect-ms',d.effectMs+'ms');playDirectionSE(d.se);
 if(epilogueHistoryBeat()==='hildaBuzz'||patzeGlanceActive()){$('line').dataset.visualOnly='true';name.hidden=true;say.hidden=true;$('speaker-picture').hidden=true;return;}
 if(d.visualOnly){$('line').dataset.visualOnly='true';name.hidden=true;say.hidden=true;$('speaker-picture').hidden=true;const reveal=btn('原文を見る',()=>{say.hidden=!say.hidden;name.hidden=say.hidden||name.hasAttribute('data-anonymous');reveal.textContent=say.hidden?'原文を見る':'原文を隠す';});$('line').append(reveal);}
 const text=say.textContent,chars=Array.from(text),epoch=directionEpoch;
 const beat=activeNayutaRozaBeat();
 if(l===nayutaIntroRoza&&beat&&text.endsWith('遊ぶなら友達と……浮いてる！')){
  const prefix=text.slice(0,-'……浮いてる！'.length);
  let finished=false,skip;
  const valid=()=>!finished&&epoch===directionEpoch&&say.isConnected;
  const finish=()=>{if(!valid())return;finished=true;clearTimeout(directionTimer);if(beat.riseAt===null)beat.riseAt=performance.now()-650;beat.surprised=true;say.textContent=text;faceOf('ロザ');nav.inert=false;nav.removeAttribute('aria-busy');skip?.remove();};
  const later=(fn,ms)=>{directionTimer=setTimeout(()=>{if(valid())fn()},ms);};
  say.textContent=prefix;nav.inert=true;nav.setAttribute('aria-busy','true');
  skip=compactSceneSkip(btn('SKIP',finish));skip.id='direction-skip';nav.after(skip);
  later(()=>{beat.riseAt=performance.now();later(()=>{say.textContent=prefix+'…';later(()=>{say.textContent=prefix+'……';later(finish,420);},320);},650);},1500);
  return;
 }else if(beat){beat.riseAt=performance.now()-650;beat.surprised=true;faceOf('ロザ');}
 if(!d.before&&!d.after&&!d.speed)return;
 let finished=false,skip;
 function end(){if(finished||epoch!==directionEpoch)return;finished=true;clearTimeout(directionTimer);say.textContent=text;nav.inert=false;nav.removeAttribute('aria-busy');skip?.remove();}
 nav.inert=true;nav.setAttribute('aria-busy','true');
 skip=compactSceneSkip(btn('SKIP',end));skip.id='direction-skip';nav.after(skip);
 const later=(fn,ms)=>{directionTimer=setTimeout(()=>{if(epoch===directionEpoch&&!finished)fn()},ms)};
 if(!d.visualOnly)say.textContent='';
 function after(){if(d.after)later(end,d.after);else end();}
 function reveal(){if(d.visualOnly||!d.speed){say.textContent=text;after();return;}
 let i=0;const tick=()=>{say.textContent=chars.slice(0,++i).join('');if(i<chars.length)later(tick,1000/d.speed);else after();};tick();}
 if(d.before)later(reveal,d.before);else reveal();
}
const prologueBreaks=new Map([
 [
  "投票権を持つのは5名。2名否認。2名承認。",
  "投票権を持つのは5名。\n2名否認。2名承認。"
 ],
 [
  "こんなこと、倫理的に許されない……と思うんだが……",
  "こんなこと、倫理的に許されない……\nと思うんだが……"
 ],
 [
  "痛みを伴う選択でしか、道は切り開けない。あなたが最後です。どうか、ご英断を。",
  "痛みを伴う選択でしか、\n道は切り開けない。\nあなたが最後です。\nどうか、ご英断を。"
 ],
 [
  "……わかった。同意する。",
  "……わかった。\n同意する。"
 ],
 [
  "人類の大半をデータ化し、存続に要する資源を抑える。被験者候補は十代。人類を代表する知性を条件とする。",
  "人類の大半をデータ化し、\n存続に要する資源を抑える。\n被験者候補は十代。\n人類を代表する知性を条件とする。"
 ],
 [
  "宇宙へ向けて救援を求める。応答が届くまで、人類はここで生き延びなくてはならない。",
  "宇宙へ向けて救援を求める。\n応答が届くまで、人類はここで生き延びなくてはならない。"
 ]
]);
const prologueCopy=text=>prologueBreaks.get(text)??text;
const councilFaceWaited=new Set();
let councilFaceGate=null;
function cancelCouncilFaceGate(){
 const gate=councilFaceGate;
 if(!gate)return;
 councilFaceGate=null;
 gate.cleanup?.();
}
function waitForCouncilFace(name){
 const council=window.GedouCouncilArt,face=council?.portrait(name);
 if(!face)return false;
 const request=council.preparePortrait(name);
 if(councilFaceGate)return true;
 if(request.status!=='pending'||councilFaceWaited.has(face.src))return false;
 const gate={chapter:state.c,index:state.i,epoch:directionEpoch};
 councilFaceGate=gate;
 const nav=$('nav');
 if(nav)nav.inert=true;
 let status;
 const hint=setTimeout(()=>{
  if(councilFaceGate!==gate||state.c!==gate.chapter||state.i!==gate.index||directionEpoch!==gate.epoch)return;
  status=document.createElement('small');
  status.id='council-face-loading';status.setAttribute('role','status');
  status.textContent='顔グラフィックを読み込み中…';
  (nav?.parentNode??ui.firstElementChild)?.append(status);
 },150);
 gate.cleanup=()=>{
  clearTimeout(hint);status?.remove();
  if(nav)nav.inert=false;
 };
 Promise.race([request.done,new Promise(resolve=>setTimeout(resolve,1200))]).then(()=>{
  if(councilFaceGate!==gate)return;
  councilFaceWaited.add(face.src);
  cancelCouncilFaceGate();
  if(state.c===gate.chapter&&state.i===gate.index&&directionEpoch===gate.epoch)show();
 });
 return true;
}
// Retain the event index for existing saves and the editor, but let the silent sixth
// executive's face convey the surprise instead of spelling it out in narration.
const kowloonLastStrikeLine='狭間｜倒れたはずの最後の一人が、執念の一撃を放つ。';
const kowloonImpactLine='狭間｜その一撃はメイジに命中した。';
const KOWLOON_STRIKE_MS=1850;
// The six executives retain their own battle sprites. Only this post-battle
// dialogue gets a new right-facing Mage and an eight-frame metallic burst.
const EXEC_DEFEAT_MS=2050,EXEC_BURST_START=760,EXEC_BURST_MS=1080;
const executiveAftermathCast=Object.freeze([
 {name:'ギルバート',file:'recast-executive-01.webp',x:143,y:172,h:94,sfx:'31_explosion_metal.wav'},
 {name:'ピークス',file:'recast-executive-04.webp',x:190,y:172,h:94,sfx:'32_final_collision.wav'},
 {name:'グスタフ',file:'recast-martial-officer.webp',x:237,y:172,h:99,sfx:'30_explosion_heavy.wav'},
 {name:'六式',file:'recast-executive-02.webp',x:283,y:171,h:88,sfx:'31_explosion_metal.wav'},
 {name:'ヴェノム',file:'recast-executive-03.webp',x:329,y:172,h:91,sfx:'30_explosion_heavy.wav'},
 {name:'九龍',file:'recast-executive-05.webp',x:374,y:171,h:91,sfx:'32_final_collision.wav'}
]);
const executiveAftermathImages=new Map(),executiveSoundBuffers=new Map();
let executiveSoundEpoch=-1,executiveSoundSource=null;
function aftermathImage(path){
 if(!executiveAftermathImages.has(path)){const im=new Image();im.decoding='async';im.src=new URL(path,location.href).href;executiveAftermathImages.set(path,im);}
 const im=executiveAftermathImages.get(path);trackStoryImage(im);return im;
}
function executiveAftermathBeat(ch,i){
 if(ch!==13||!Number.isInteger(i))return null;
 const row=data[13]?.events[i]||'';
 if(row.startsWith('幹部｜俺たちが……たった一人'))return {index:0,explode:true};
 if(row.startsWith('後継機｜馬鹿なァ！'))return {index:1,explode:true};
 if(row==='武人｜お見事')return {index:2,explode:false};
 if(row.startsWith('狭間｜武人はニヤリ'))return {index:2,explode:true};
 if(row.startsWith('幹部｜バトルレコードヲ'))return {index:3,explode:true};
 if(row.startsWith('幹部｜クソァ！'))return {index:4,explode:true};
 return null;
}
function executiveAftermathDuration(ch,i){const beat=executiveAftermathBeat(ch,i);return beat?.explode?EXEC_DEFEAT_MS:ch===13&&data[13]?.events[i]===kowloonImpactLine?1600:0;}
function warmExecutiveBlastSound(){
 if(!ac)return;
 for(const file of new Set(executiveAftermathCast.map(e=>e.sfx))){
  if(executiveSoundBuffers.has(file))continue;
  executiveSoundBuffers.set(file,{buffer:null});
  fetch(new URL('./sfx/metal-impact-1229/'+file,location.href)).then(r=>{if(!r.ok)throw Error('SFX unavailable');return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(buffer=>{executiveSoundBuffers.get(file).buffer=buffer;}).catch(()=>{});
 }
}
function playExecutiveBlast(index){
 if(executiveSoundEpoch===directionEpoch||!audible||document.hidden||!ac||ac.state!=='running')return;
 executiveSoundEpoch=directionEpoch;
 const file=executiveAftermathCast[index]?.sfx,buffer=executiveSoundBuffers.get(file)?.buffer;
 if(!buffer){nanashiStompFx(true,index);return;}
 try{
  executiveSoundSource?.stop();const src=ac.createBufferSource(),gain=ac.createGain(),now=ac.currentTime;
  src.buffer=buffer;src.playbackRate.value=[1,0.96,1.02,1.06,1.03,.98][index]||1;
  gain.gain.setValueAtTime(.82,now);gain.gain.setValueAtTime(.82,now+.9);gain.gain.linearRampToValueAtTime(.001,now+1.25);
  src.connect(gain).connect(ac.destination);src.start(now,0,Math.min(buffer.duration,1.35));executiveSoundSource=src;
 }catch(e){nanashiStompFx(true,index);}
}
function drawAftermathMage(cx,feet,height){
 const im=aftermathImage('./story-assets/mage-worn-right-0101.webp');
 if(!im.complete)return false;
 if(!im.naturalWidth){ctx.save();ctx.translate(cx*2,0);ctx.scale(-1,1);drawWornBody(0,cx,feet,height);ctx.restore();return true;}
 const width=height*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,cx-width/2,feet-height,width,height);return true;
}
function drawExecutiveBody(member,age,active){
 const im=aftermathImage('../v1.6.54/sprite-art/'+member.file);
 if(!im.complete||!im.naturalWidth)return;
 const cw=im.naturalWidth/4,ch=im.naturalHeight/2,k=member.h/(ch*.81);
 const tremble=active&&!puppetMotion.matches?Math.sin(age/48)*1.1:0;
 // West-facing, separated visual bodies; floor anchor is fixed throughout the collapse.
 ctx.save();ctx.translate(member.x+tremble,member.y);ctx.rotate(active?Math.min(.075,Math.max(0,age-180)/900*.075):0);
 ctx.drawImage(im,2*cw,ch,cw,ch,-cw*k/2,-ch*.83*k,cw*k,ch*k);ctx.restore();
}
function drawExecutiveBurst(cx,cy,age,scale=1){
 const im=aftermathImage('./story-assets/executive-burst-0101.webp');
 if(age<0||age>=EXEC_BURST_MS||!im.complete||!im.naturalWidth)return;
 const frame=Math.min(7,Math.floor(age/(EXEC_BURST_MS/8))),cw=im.naturalWidth/4,ch=im.naturalHeight/2,size=150*scale;
 ctx.save();ctx.globalAlpha=age>800?Math.max(.0,(EXEC_BURST_MS-age)/(EXEC_BURST_MS-800)):1;
 ctx.drawImage(im,(frame%4)*cw,Math.floor(frame/4)*ch,cw,ch,cx-size/2,cy-size/2,size,size);ctx.restore();
}
function paintExecutivesAftermath(t){
 if(mode!=='dialogue'||state?.c!==13)return false;
 const beat=executiveAftermathBeat(state.c,state.i);if(!beat)return false;
 warmExecutiveBlastSound();
 const active=executiveAftermathCast[beat.index],reduced=puppetMotion.matches;
 const age=reduced?EXEC_DEFEAT_MS:Math.max(0,t-puppetStart),burst=beat.explode?age-EXEC_BURST_START:-1;
 // Preload each surviving character and both effect images for the current row.
 aftermathImage('./story-assets/mage-worn-right-0101.webp');if(beat.explode)aftermathImage('./story-assets/executive-burst-0101.webp');
 for(const member of executiveAftermathCast.slice(beat.index))aftermathImage('../v1.6.54/sprite-art/'+member.file);
 ctx.save();try{
  if(!reduced&&burst>=0&&burst<220){const q=(1-burst/220)*2.6;ctx.translate(Math.sin(burst/12)*q,Math.cos(burst/17)*q);}
  ctx.imageSmoothingEnabled=true;
  const alive=executiveAftermathCast.slice(beat.index).sort((a,b)=>a.y-b.y);
  for(const member of alive){const current=member===active;if(current&&beat.explode&&burst>=170)continue;
   ctx.fillStyle='rgba(13,8,15,.30)';ctx.beginPath();ctx.ellipse(member.x,member.y+1,member.h*.19,3,0,0,Math.PI*2);ctx.fill();drawExecutiveBody(member,age,current);
  }
  drawAftermathMage(65,172,133);
  if(beat.explode&&burst>=0){if(!reduced)drawExecutiveBurst(active.x,active.y-active.h*.53,burst,active.h/105);if(reduced||burst<EXEC_BURST_MS)playExecutiveBlast(beat.index);}
  ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.shadowColor='#080913';ctx.shadowBlur=4;ctx.fillStyle='#ffe5c3';ctx.fillText(storyMemoryText('メイジ'),65,187);
  if(!beat.explode||burst<0)ctx.fillText(active.name,active.x,active.y+12);
 }finally{ctx.restore();}
 return true;
}
const finaleWornAtlas=new Image();finaleWornAtlas.decoding='async';finaleWornAtlas.src=new URL('./story-assets/finale-worn-sprites-1229.webp',location.href).href;
const finaleWornFaceURL=new URL('./story-assets/finale-worn-faces-1229.webp',location.href).href;
const finaleMageFace={src:finaleWornFaceURL,width:704,height:352,x:0,y:0,w:352,h:352};
const mageCollapseAtlas=new Image();mageCollapseAtlas.decoding='async';mageCollapseAtlas.src=new URL('./story-assets/mage-collapse-1229.webp',location.href).href;
const tamerRescueAtlas=new Image();tamerRescueAtlas.decoding='async';tamerRescueAtlas.src=new URL('./story-assets/tamer-rescue-1229.webp',location.href).href;
const returnHorizonArt=new Image();returnHorizonArt.decoding='async';returnHorizonArt.src=new URL('./story-assets/opening-cut-04-horizon.webp',location.href).href;
const TAMER_RESCUE_MS=3400;
const rozaBikeAtlas=new Image();rozaBikeAtlas.decoding='async';rozaBikeAtlas.src=new URL('./story-assets/roza-motorcycle-arrival-1229.webp',location.href).href;
const ROZA_BIKE_MS=2150;
const KUREN_MS=2800;let kurenAction=null;
const ROZA_SHOULDER_ROW='ロザ｜……ああ。メイジ、俺も用事を思い出したんだ。姐さんを頼む。';
const ROZA_PAT_MS=1350;let rozaShoulderPat=null;
const tableDrinksAtlas=new Image();tableDrinksAtlas.decoding='async';tableDrinksAtlas.src=new URL('./story-assets/table-drinks-1229.webp',location.href).href;
function drawDrinkSprite(n,cx,feet,height){
 if(mode!=='dialogue'||state?.c!==8)return false;
 const rows=data[8].events,first=rows.indexOf('食卓｜普段は飲まないエールに、レインは少し酔っていた。'),last=rows.indexOf('レイン｜飲みすぎたわ……私、寝るわね……'),idx=['メイジ','レイン','ロザ','那由多'].indexOf(n);
 if(first<0||last<first||state.i<first||state.i>last||idx<0)return false;
 trackStoryImage(tableDrinksAtlas);
 if(!tableDrinksAtlas.complete||tableDrinksAtlas.naturalWidth!==1280)return true;
 const k=height/(idx===3?192:218);
 ctx.drawImage(tableDrinksAtlas,idx*320,0,320,256,cx-160*k,feet-244*k,320*k,256*k);
 return true;
}
const rozaShoulderAtlas=new Image();rozaShoulderAtlas.decoding='async';rozaShoulderAtlas.src=new URL('./story-assets/roza-mage-shoulder-1229.webp',location.href).href;
const rainBackAtlas=new Image();rainBackAtlas.decoding='async';rainBackAtlas.src=new URL('./rain-bun/field.webp',location.href).href;
function activeRozaShoulderPat(){return !!(rozaShoulderPat&&mode==='dialogue'&&state?.c===8&&data[8].events[state.i]===ROZA_SHOULDER_ROW&&rozaShoulderPat.epoch===directionEpoch);}
function beginRozaShoulderPat(nav,name,say){
 rozaShoulderPat={epoch:directionEpoch,sounded:false};puppetStart=performance.now();speaker='';line='';name.textContent='';name.hidden=true;say.textContent='';faceOf('');
 nav.replaceChildren(btn('前の台詞',()=>{rozaShoulderPat=null;show()}),btn('次へ　›',forward,true));nav.lastElementChild.disabled=true;
}
function paintRozaShoulderPat(t){
 if(!activeRozaShoulderPat())return false;
 trackStoryImage(rozaShoulderAtlas);trackStoryImage(rainBackAtlas);
 if(!rozaShoulderAtlas.complete||rozaShoulderAtlas.naturalWidth!==768||!rainBackAtlas.complete||!rainBackAtlas.naturalWidth)return true;
 const age=puppetMotion.matches?ROZA_PAT_MS:Math.max(0,t-puppetStart),frame=age<520?0:1,k=148/220,cx=279,feet=170;
 ctx.save();try{
  // The blue-haired woman is turned completely away; this is a quiet private gesture.
  const cw=rainBackAtlas.naturalWidth/8,ch=rainBackAtlas.naturalHeight/5,rr=119/108;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(rainBackAtlas,4*cw,0,cw,ch,58-cw*rr/2,feet-120*rr,cw*rr,ch*rr);
  sceneSprite('那由多',123,171,.89,1,t);
  ctx.drawImage(rozaShoulderAtlas,frame*384,0,384,256,cx-192*k,feet-244*k,384*k,256*k);
  if(!puppetMotion.matches&&age>=520&&age<730){let q=1-(age-520)/210;ctx.globalAlpha=q;ctx.strokeStyle='#f5dfab';ctx.lineWidth=1.4;for(let j=0;j<3;j++){const a=-.8+j*.6;ctx.beginPath();ctx.moveTo(294+Math.cos(a)*6,87+Math.sin(a)*6);ctx.lineTo(294+Math.cos(a)*13,87+Math.sin(a)*13);ctx.stroke();}ctx.globalAlpha=1;}
  if(age>=520&&!rozaShoulderPat.sounded){rozaShoulderPat.sounded=true;note(170,.045);}
 }finally{ctx.restore();}return true;
}
function activeKuren(){return !!(kurenAction&&mode==='dialogue'&&state?.c===11&&data[11].events[state.i]?.startsWith('+九煉宝燈｜')&&kurenAction.epoch===directionEpoch);}
function beginKurenAttack(nav,name,say){
 if(activeKuren())return;
 kurenAction={epoch:directionEpoch,goodbye:false,sounded:false};puppetStart=performance.now();speaker='那由多';line='九煉宝燈ッ！';name.textContent=speaker;say.textContent=line;faceOf(speaker);note(145,.35);
 nav.replaceChildren(btn('次へ　›',forward,true));nav.lastElementChild.disabled=true;
}
// Layered cylindrical flame: depth separates the back of each spiral from its bright front.
function paintKurenVortex(age,q,front){
 const clamp=v=>Math.max(0,Math.min(1,v)),charge=clamp(age/530),release=clamp((age-650)/310),fade=1-clamp((age-1790)/610);
 const a=charge*fade;if(a<.015)return;
 ctx.save();ctx.globalCompositeOperation='screen';
 const ring=(point,count,alpha,width)=>{
  if(alpha<.012)return;
  let run=[];
  const stroke=()=>{
   if(run.length<2){run=[];return;}
   ctx.beginPath();ctx.moveTo(run[0].x,run[0].y);for(let j=1;j<run.length;j++)ctx.lineTo(run[j].x,run[j].y);
   ctx.lineCap='round';ctx.lineJoin='round';
   ctx.strokeStyle='rgba(255,49,8,'+(alpha*.30)+')';ctx.lineWidth=width*2.35;ctx.stroke();
   ctx.strokeStyle='rgba(255,106,17,'+(alpha*.77)+')';ctx.lineWidth=width*1.08;ctx.stroke();
   ctx.strokeStyle='rgba(255,209,67,'+(alpha*.94)+')';ctx.lineWidth=width*.56;ctx.stroke();
   ctx.strokeStyle='rgba(255,249,181,'+(alpha*.78)+')';ctx.lineWidth=Math.max(.65,width*.16);ctx.stroke();run=[];
  };
  for(let j=0;j<=count;j++){const p=point(j/count);if((p.depth>=0)===front)run.push(p);else stroke();}stroke();
 };
 const time=age*.010;
 // Nine-tail caster: fire climbs in stacked revolving ribbons, behind and in front of the tails.
 for(let k=0;k<3;k++){
  ring(u=>{
   const theta=u*Math.PI*5.8-time+k*Math.PI*2/3,r=(25+24*charge)*(1-.40*u)+5*Math.sin(u*15+time+k);
   return {x:189+Math.cos(theta)*r,y:160-u*112+Math.sin(theta)*12,depth:Math.sin(theta)};
  },108,a*(front?.71:.48)*(1-release*.2),front?4.0:3.7);
 }
 if(release>.006){
  // Nine distinct rotating columns leave the caster in a three-by-three wave.
  const reach=48+release*183,spread=19+release*42;
  for(let k=0;k<9;k++){
   const row=k%3,col=Math.floor(k/3),delay=col*82+row*34,progress=clamp((age-650-delay)/440);
   if(progress<=0)continue;
   const cx=190+progress*(40+col*51)+q*(67+9*col),cy=108+(row-1)*(12+39*progress)+Math.sin(time*.74+k)*3;
   const radius=(6+10*progress)*(1-.15*q),height=(21+19*progress)*(1-.10*q),theta0=time*1.2+k*.90;
   const strength=a*progress*(front?.94:.66);
   // Each flame vortex has its own hot central streak and two interleaving curls.
   if(!front){
    const halo=ctx.createRadialGradient(cx,cy,1,cx,cy,Math.max(3,radius*1.95));
    halo.addColorStop(0,'rgba(255,153,34,'+(strength*.30)+')');halo.addColorStop(.5,'rgba(255,63,8,'+(strength*.18)+')');halo.addColorStop(1,'rgba(255,40,0,0)');ctx.fillStyle=halo;ctx.fillRect(cx-radius*2.5,cy-height*.65,radius*5,height*1.3);
   }
   for(let curl=0;curl<2;curl++)ring(u=>{
    const theta=u*Math.PI*5.1-theta0+curl*Math.PI,rad=radius*(.38+.62*Math.sin(Math.PI*u*.82))*(1+.10*Math.sin(theta*2));
    return {x:cx+Math.cos(theta)*rad+u*progress*8,y:cy+height*(.51-u)+Math.sin(theta)*rad*.29,depth:Math.sin(theta)};
   },66,strength,front?2.9:2.5);
   // Flame tongues ride the rings so the nine streams read as burning vortices, not neon springs.
   for(let j=0;j<8;j++){
    const u=(j*.127+age*.0011)%1,th=u*Math.PI*5.1-theta0,rad=radius*(.38+.62*Math.sin(Math.PI*u*.82));
    if((Math.sin(th)>=0)!==front)continue;
    const x=cx+Math.cos(th)*rad+u*progress*8,y=cy+height*(.51-u)+Math.sin(th)*rad*.29;
    const drift=-Math.sin(th)*4,flame=(5+7*progress)*(1-.55*u);
    ctx.fillStyle='rgba(255,65,10,'+(strength*.52)+')';ctx.beginPath();
    ctx.moveTo(x-3,y+3);ctx.bezierCurveTo(x-5,y-2,x+drift-3,y-flame*.58,x+drift,y-flame);
    ctx.bezierCurveTo(x+drift+1,y-flame*.46,x+5,y-2,x+3,y+3);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,191,46,'+(strength*.74)+')';ctx.beginPath();ctx.moveTo(x-1.8,y+1);ctx.quadraticCurveTo(x-2,y-flame*.38,x+drift*.75,y-flame*.72);ctx.quadraticCurveTo(x+3,y-1,x+1.8,y+1);ctx.closePath();ctx.fill();
   }
  }
  for(let j=0;j<42;j++){
   const u=(j*.173+age*.00085)%1,theta=j*2.399+time*1.4+u*18;
   if((Math.cos(theta)>=0)!==front)continue;
   const x=206+reach*u,y=110+Math.sin(theta)*(spread*(.4+.65*u)+j%5),flicker=.52+.48*Math.sin(time*1.3+j);
   ctx.globalAlpha=a*release*(.3+.6*flicker);ctx.fillStyle=j%4===0?'#fff3a6':'#ff8b22';
   ctx.beginPath();ctx.ellipse(x,y,1.0+j%3*.65,2+j%4,.7+theta,0,Math.PI*2);ctx.fill();
  }
 }
 ctx.restore();
}
function paintKurenAttack(t){
 if(!activeKuren())return false;
 const age=puppetMotion.matches?KUREN_MS:Math.max(0,t-puppetStart),q=Math.max(0,Math.min(1,(age-650)/1420)),impact=age>=650;
 if(!nayutaNineTailImage.complete||!nayutaNineTailImage.naturalWidth){trackStoryImage(nayutaNineTailImage);return true;}
 ctx.save();try{
  ctx.fillStyle='rgba(28,6,23,.38)';ctx.fillRect(0,0,400,204);
  if(!puppetMotion.matches&&age<2400){
   const glow=Math.min(1,age/500)*(1-Math.max(0,Math.min(1,(age-1790)/610)));
   ctx.save();ctx.globalCompositeOperation='screen';
   const flare=ctx.createRadialGradient(219+50*q,107,7,219+50*q,107,113);
   flare.addColorStop(0,'rgba(255,174,42,'+(.28*glow)+')');flare.addColorStop(.44,'rgba(239,67,11,'+(.23*glow)+')');flare.addColorStop(1,'rgba(250,64,5,0)');
   ctx.fillStyle=flare;ctx.fillRect(132,0,268,204);ctx.restore();
   paintKurenVortex(age,q,false);
  }
  const groundCast=window.GedouDedicatedDialogueCast;
  groundCast?.draw(ctx,'レイン',55,172,110,141,{chapter:11,time:t,reduced:puppetMotion.matches});
  groundCast?.draw(ctx,'ロザ',112,172,110,141,{chapter:11,time:t,reduced:puppetMotion.matches});
  drawNayutaNineTail('那由多',189,172,140);
  const hx=319+130*q,hy=172-54*Math.sin(Math.PI*q),tilt=1.45*q;
  if(q<.98){ctx.save();ctx.translate(hx,hy);ctx.rotate(tilt);ctx.globalAlpha=1-Math.max(0,(q-.7)/.3);const cast=window.GedouDedicatedDialogueCast;if(!cast?.draw(ctx,'ヘルオル',0,0,116,144,{chapter:11,time:t,facing:'W',reduced:true}))sceneSprite('ヘルオル',0,0,1.15,-1,t);ctx.restore();}
  if(!puppetMotion.matches&&age<2400)paintKurenVortex(age,q,true);
  if(impact&&!kurenAction.sounded){kurenAction.sounded=true;nanashiStompFx(false,1);note(80,.16);}
 }finally{ctx.restore();}return true;
}
const nayutaNineTailImage=new Image();nayutaNineTailImage.decoding='async';nayutaNineTailImage.src=new URL('./story-assets/nayuta-nine-tail-1229.webp',location.href).href;
const MAGE_COLLAPSE_MS=2700,MAGE_LAST_DELAY=420,MAGE_LAST_CHAR_MS=430,MAGE_LAST_TEXT='たたかわないと';
const finaleKowloonFace={src:finaleWornFaceURL,width:704,height:352,x:352,y:0,w:352,h:352};
let kowloonImpactSoundEpoch=-1;
function finalMageWearStage(ch,i){
 if(!Number.isInteger(i))return 0;
 const rows=data[ch]?.events||[];
 if(ch===14){const start=rows.findIndex(e=>e==='荒野｜長い時間を経て、メイジが地上へ帰還する。');const last=rows.indexOf('メイジ｜戦わないと');return start>=0&&last>=start&&i>=start&&i<=last?2:0;}
 if(ch!==13)return 0;
 const six=rows.findIndex(e=>e.startsWith('!六幹部｜')),last=rows.findIndex(e=>e.startsWith('!アルゲノン｜'));
 if(last>=0&&i>last)return 2;
 return six>=0&&i>six?1:0;
}
function nayutaNineTailScene(){
 if(!rainRoute||mode!=='dialogue'||state?.c!==11)return false;
 const rows=data[11].events,begin=rows.findIndex(e=>e.startsWith('那由多｜ロザ、レイン、水臭いじゃない')),end=rows.findIndex((e,i)=>i>begin&&e==='時系列｜翌日　／　地上');
 return begin>=0&&end>begin&&state.i>=begin&&state.i<end;
}
function drawNayutaNineTail(name,cx,feet,height){
 if(name!=='那由多'||!nayutaNineTailScene())return false;
 const im=nayutaNineTailImage;trackStoryImage(im);
 if(im.complete&&im.naturalWidth){const k=Math.min(200/im.naturalWidth,(height+26)/im.naturalHeight);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(im,cx-im.naturalWidth*k/2,feet-im.naturalHeight*k,im.naturalWidth*k,im.naturalHeight*k);ctx.restore();}
 return true;
}
function drawWornBody(frame,cx,feet,height){
 trackStoryImage(finaleWornAtlas);
 const im=finaleWornAtlas;
 if(!im.complete||im.naturalWidth!==960||im.naturalHeight!==512)return false;
 const k=height/220;ctx.save();ctx.imageSmoothingEnabled=true;
 ctx.drawImage(im,(frame%3)*320,Math.floor(frame/3)*256,320,256,cx-160*k,feet-244*k,320*k,256*k);
 ctx.restore();return true;
}
function drawFinalWearSprite(name,cx,feet,height){
 const wear=mode==='dialogue'&&state?finalMageWearStage(state.c,state.i):0;
 if(name!=='メイジ'||!wear)return false;
 drawWornBody(wear===2?2:0,cx,feet,height);
 return true; // Keep the authored frame pending, never fall back to intact or simplified art.
}
function returnedMageBeat(){
 if(mode!=='dialogue'||state?.c!==14)return '';
 const row=data[14]?.events[state.i];
 return row==='メイジ｜……私はまだ……'?'fall':row==='メイジ｜戦わないと'?'last':'';
}
function returnHorizonScene(){
 if(mode!=='dialogue'||state?.c!==14)return false;
 const rows=data[14].events,start=rows.indexOf('荒野｜長い時間を経て、メイジが地上へ帰還する。'),end=rows.indexOf('ローブの人影｜はじめまして……おつかれさま');
 return start>=0&&end>start&&state.i>=start&&state.i<=end;
}
function tamerRescueBeat(){
 if(mode!=='dialogue'||state?.c!==14)return '';
 const r=data[14].events[state.i];
 if(r.startsWith('荒野｜砂の上に横たわるメイジの傍らに'))return 'lift';
 if(r==='ローブの人影｜彼がメイジ……'||r==='ローブの人影｜はじめまして……おつかれさま')return 'carry';
 return '';
}
function paintTamerRescue(t){
 const beat=tamerRescueBeat();if(!beat)return false;
 trackStoryImage(tamerRescueAtlas);
 if(!tamerRescueAtlas.complete||tamerRescueAtlas.naturalWidth!==1536||tamerRescueAtlas.naturalHeight!==288)return true;
 const age=beat==='carry'||puppetMotion.matches?TAMER_RESCUE_MS:Math.max(0,t-puppetStart),frame=age<900?0:age<1830?1:age<2720?2:3;
 const cx=200,feet=172,k=148/240;
 ctx.save();try{
  ctx.fillStyle='rgba(18,8,12,.28)';ctx.beginPath();ctx.ellipse(cx,feet+2,47,5,0,0,Math.PI*2);ctx.fill();
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(tamerRescueAtlas,frame*384,0,384,288,cx-192*k,feet-274*k,384*k,288*k);
  ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.textAlign='center';ctx.font='bold 10px sans-serif';ctx.fillStyle='#ffe9c0';
  ctx.fillText(storyMemoryText('メイジ'),cx-41,189);ctx.fillText('ローブの人影',cx+49,189);
 }finally{ctx.restore();}
 return true;
}
function paintReturnedMageCollapse(t){
 const beat=returnedMageBeat();if(!beat)return false;
 trackStoryImage(mageCollapseAtlas);
 if(!mageCollapseAtlas.complete||mageCollapseAtlas.naturalWidth!==1280||mageCollapseAtlas.naturalHeight!==256)return true;
 const time=beat==='last'||puppetMotion.matches?MAGE_COLLAPSE_MS:Math.max(0,t-puppetStart);
 const progress=Math.min(1,time/MAGE_COLLAPSE_MS),frame=time<650?0:time<1420?1:time<2190?2:3;
 const k=148/220,cx=200-22*progress,feet=172;
 ctx.save();try{
  const shadow=progress<.7?16:42;
  ctx.fillStyle='rgba(17,8,12,.38)';ctx.beginPath();ctx.ellipse(cx,feet+1,shadow,4,0,0,Math.PI*2);ctx.fill();
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(mageCollapseAtlas,frame*320,0,320,256,cx-160*k,feet-244*k,320*k,256*k);
  ctx.shadowColor='#080b13';ctx.shadowBlur=4;ctx.fillStyle='#ffe9c0';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText(storyMemoryText('メイジ'),cx,187);
 }finally{ctx.restore();}
 return true;
}
function paintKowloonLastStand(t){
 if(mode!=='dialogue'||state?.c!==13)return false;
 const row=data[13].events[state.i];
 if(row!==kowloonLastStrikeLine&&row!==kowloonImpactLine)return false;
 trackStoryImage(finaleWornAtlas);
 if(!finaleWornAtlas.complete||!finaleWornAtlas.naturalWidth)return true;
 const reduced=puppetMotion.matches,impact=row===kowloonImpactLine,age=impact||reduced?KOWLOON_STRIKE_MS:Math.max(0,t-puppetStart);
 const clamp=x=>Math.max(0,Math.min(1,x)),p=clamp((age-600)/520),hit=age>=1050,fall=clamp((age-1210)/440);
 const exponent=p*p;
 const strikeX=280-82*exponent+8*fall,mageX=120-20*clamp((age-1050)/260);
 ctx.save();try{
  // Leave the two bodies readable throughout the attack rather than using a floating portrait alone.
  ctx.fillStyle='rgba(9,5,19,.45)';ctx.fillRect(0,0,400,204);
  if(!reduced&&hit&&age<1230){const a=(1-(age-1050)/180)*3;ctx.translate(Math.sin(age/14)*a,Math.cos(age/19)*a);}
  if(hit)drawWornBody(1,mageX,172,148);else drawAftermathMage(mageX,172,140);
  const impactAge=reduced?1600:Math.max(0,t-puppetStart);
  if(impact){warmExecutiveBlastSound();aftermathImage('./story-assets/executive-burst-0101.webp');
   if(impactAge<400)drawWornBody(5,strikeX,172,148);
   if(impactAge>=250){if(!reduced)drawExecutiveBurst(strikeX,118,impactAge-250,1.05);if(reduced||impactAge<250+EXEC_BURST_MS)playExecutiveBlast(5);}
  }else drawWornBody(age<600?3:age<1280?4:5,strikeX,172,148);
  // Brief close-up of the visibly battered executive, in addition to the full action.
  if(!impact&&!reduced&&age>=125&&age<565){
   const im=artworkImage(finaleKowloonFace);trackStoryImage(im);
   if(im.complete&&im.naturalWidth){ctx.save();ctx.globalAlpha=clamp((age-125)/90)*clamp((565-age)/100);ctx.fillStyle='#070814';ctx.fillRect(269,7,86,86);ctx.drawImage(im,352,0,352,352,272,10,80,80);ctx.restore();}
  }
  if(hit&&age<1270&&!reduced){
   const q=clamp((1270-age)/220),g=ctx.createRadialGradient(143,106,1,143,106,35);
   g.addColorStop(0,'rgba(255,248,220,'+q+')');g.addColorStop(1,'rgba(245,166,90,0)');ctx.fillStyle=g;ctx.fillRect(102,65,82,82);
   ctx.strokeStyle='#fff2c8';ctx.globalAlpha=q;ctx.lineWidth=1.5;for(let j=0;j<10;j++){const a=j*2.399;ctx.beginPath();ctx.moveTo(143+Math.cos(a)*5,106+Math.sin(a)*5);ctx.lineTo(143+Math.cos(a)*(15+24*(1-q)),106+Math.sin(a)*(15+24*(1-q)));ctx.stroke();}ctx.globalAlpha=1;
  }
  if(!impact&&!reduced&&hit&&kowloonImpactSoundEpoch!==directionEpoch){kowloonImpactSoundEpoch=directionEpoch;nanashiStompFx(false,1);note(92,.12);}
  ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.shadowColor='#080913';ctx.shadowBlur=4;ctx.fillStyle='#ffe5c3';ctx.fillText(storyMemoryText('メイジ'),mageX,187);if(!impact||impactAge<250)ctx.fillText('九龍',strikeX,187);
 }finally{ctx.restore();}
 return true;
}

// Second-route coda: missing-persons motion study, Ukai's two final lines, and END. Static only.
// No new timeline or save indices.
function playUmiEndingCoda(){
 if(umiEndingVisit?.state===state)return umiEndingVisit.done===false;
 const visit=umiEndingVisit={state,done:false};
 finishRainMusic();clear('end');art.hidden=true;
 const main=document.querySelector('main');
 const overlay=document.createElement('section');overlay.id='umi-ending-coda';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','最後の場面');
 overlay.style.cssText='position:fixed;inset:0;z-index:3000;background:#07090e;display:grid;place-items:center;overflow:hidden;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);';
 const picture=document.createElement('img');picture.alt='失踪者情報を見て拳を握る青年';
 picture.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#07090e;opacity:0;';
 picture.decoding='async';picture.src=new URL('./story-assets/umi-missing-report-clench-1231.webp',location.href).href;
 const movie=document.createElement('video');movie.muted=true;movie.defaultMuted=true;movie.playsInline=true;movie.setAttribute('playsinline','');movie.preload='auto';movie.controls=false;
 movie.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#07090e;';
 const next=document.createElement('button');next.type='button';next.className='gold';next.textContent='次へ　›';next.hidden=true;
 next.style.cssText='position:absolute;right:max(12px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));z-index:2;';
 const caption=document.createElement('div');caption.hidden=true;caption.setAttribute('aria-live','polite');
 caption.style.cssText='position:absolute;z-index:2;left:max(14px,env(safe-area-inset-left));right:max(14px,env(safe-area-inset-right));bottom:max(64px,calc(env(safe-area-inset-bottom) + 52px));border:1px solid rgba(215,181,136,.45);padding:12px 16px;background:rgba(8,13,22,.82);border-radius:6px;color:#f7e5c8;box-sizing:border-box;max-width:900px;margin:0 auto;font-size:clamp(16px,2.1vw,26px);line-height:1.6;';
 const captionText=document.createElement('div');caption.append(captionText);
 const words=['リタ……四谷先輩……','待ってろよ…………俺が助けに行くから……'];let wordAt=0;
 overlay.append(movie,picture,caption,next);document.body.append(overlay);main.inert=true;
 let finalShown=false,closed=false,fallback;
 const finish=()=>{if(closed)return;closed=true;clearTimeout(fallback);movie.pause();movie.removeAttribute('src');movie.load();overlay.remove();main.inert=false;visit.done=true;stopUmiNoise();if(state===visit.state)show();};
 const reveal=()=>{if(finalShown||closed)return;finalShown=true;clearTimeout(fallback);movie.pause();movie.hidden=true;picture.style.opacity='1';captionText.textContent=words[0];caption.hidden=false;next.hidden=false;next.focus();};
 next.addEventListener('click',()=>{if(!finalShown||closed)return;if(wordAt+1<words.length){wordAt++;captionText.textContent=words[wordAt];return;}finish();});
 movie.addEventListener('ended',reveal,{once:true});movie.addEventListener('error',reveal,{once:true});
 if(puppetMotion.matches)reveal();else{movie.src=new URL('./story-assets/umi-missing-report-motion-1231.mp4',location.href).href;fallback=setTimeout(reveal,9500);try{Promise.resolve(movie.play()).catch(reveal);}catch{reveal();}}
 return true;
}

function show(){
 // Ordinary story play must not carry a stale free-exploration checkpoint.
 if(state?.revisitLocation&&!revisitMode){delete state.revisitLocation;save();}
 // Old saves or direct trial entries inside the retired duplicate answer continue at the common conversation.
 while(skipBlueFollowup(state.c,state.i)){state.i++;state.point=0;}
 // Old saves and direct trial/editor entry on the retired row resume at the actual reply.
 while((state.c===12&&data[12]?.events[state.i]==='!狭間の敵｜32｜メイジ｜4')||skipHellorBarrierNarration(state.c,state.i)||skipNayutaPreBattleNarration(state.c,state.i)||skipDeferredAuthorRows(state.c,state.i)){state.i++;state.point=0;}
  if(fullRun||rainRoute||trialMode){
 const part=routePart(),next=routeNext(part,state.c,state.i);
 if(next!==state.i){state.i=next;state.point=0;}
 if(part==='mage'&&state.c===11&&state.i===data[11].events.length){state.c=12;state.i=0;state.point=0;return show();}
 if(part==='mage'&&state.c===13&&state.i===data[13].events.length){state.c=14;state.i=routeRanges.mage[14][0][0];state.point=0;return show();}
 }
 // Reconcile on every navigation, including rewinding a dialogue or reopening a save.
 if(groundBattleMusicScene()){if(!rainMusicStarted)startRainMusic();}else if(rainMusicStarted)finishRainMusic();
 const c=data[state.c],l=c.events[state.i],shown=routeDisplay(routePart(),state.c),rp=routeProgress(routePart(),state.c,state.i)
 if(reordered&&awakeningMode!=='original'&&!rainRoute&&state.c===1&&state.i===0&&l==='時系列｜長い月日が流れた'&&awakeningBridgeVisit!==state){awakeningBridge();return;}
 if(state.c===6&&nanashiBattleAt>=0&&state.i>=Math.max(0,nanashiBattleAt-3)&&(nanashiExitAt<0||state.i<nanashiExitAt))window.GedouDedicatedDialogueCast?.warmNanashiDown?.();
 if(state.c===11&&state.i>=c.events.indexOf('回想｜ロザは自分の伝手で講師を呼んだ。')-2&&state.i<=c.events.findIndex(e=>e.startsWith('画家｜偉そうな事は言えないが'))+2){window.GedouDedicatedDialogueCast?.warmLecturers?.();const f=lecturePortrait('音楽講師');if(f)artworkImage(f);}
 if(state.c===10&&state.i>=c.events.indexOf('戦場｜また四つ。さらに四つ。那由多の炎が細っていく。奥にそびえる巨大な影から、また同じ姿が降りてきた。')-2&&state.i<=c.events.indexOf('戦場｜誰もすぐには言葉を発さなかった。メイジは小さなコアを掌に収めた。')){window.GedouDedicatedDialogueCast?.warmPatzeFinale?.();artworkImage(patzeRainFace);}
 if(state.c===8&&state.i>=c.events.indexOf('回想｜幼いレインとジオ。父は、足もとの植物を一緒に見に行った。')-2&&state.i<c.events.indexOf('時系列｜中庭　／　現在')){window.GedouDedicatedDialogueCast?.warmChildhoodPlant?.();artworkImage(childhoodRainFace);artworkImage(childhoodGeoFace);}
 if(state.c===8&&Math.abs(state.i-c.events.indexOf('ロザ｜ん？なんか言った？'))<=3){const f=window.GedouPortraitStudio?.spec('roza-base-1','ロザ');if(f)artworkImage(f);}
 if(state.c===8&&state.i<=c.events.indexOf('収容区｜どれだけ問い詰められても、居場所を明かさなかった。メイジは床に膝をつき、ロザを抱き起こした。'))window.GedouDedicatedDialogueCast?.warmCaptiveRoza?.();
 if(state.c===8&&rozaRehabPhase(state.c,state.i)){warmRozaRehab();const face=rozaRehabFaceSpec(state.c,state.i,'','neutral');if(face)artworkImage(face);}
 if(state.c===6&&state.i>=nanashiBattleAt&&state.i<=c.events.indexOf(nanashiCheckLast))window.GedouDedicatedDialogueCast?.warmRozaPebble?.();
 if(state.c===5&&state.i<=c.events.indexOf(nayutaIntroSurprise)+1){window.GedouDedicatedDialogueCast?.warmNayutaEntrance?.();for(const id of ['roza-base-1','roza-comic-1']){const spec=window.GedouPortraitStudio?.spec(id,'ロザ');if(spec)artworkImage(spec);}}
 if(state.c===5&&state.i>=Math.max(0,c.events.indexOf(jessicaWomanLine)-5)&&state.i<=c.events.indexOf(jessicaWomanLine)+jessicaComedyRows.length){artworkImage(angeSeriousFace);for(const id of ['roza-natural-3','roza-comic-3','roza-comic-1','mage-comic-2']){const spec=window.GedouPortraitStudio?.spec(id,'ロザ');if(spec)artworkImage(spec);}}
 if(state.c===4&&state.i<=c.events.indexOf('レイン｜こちらの州では合法よ。そんなこと言ってたら、あなた死ぬわよ。')){window.GedouDedicatedDialogueCast?.warmStreet?.();const neutral=window.GedouPortraitStudio?.spec('roza-base-1','ロザ');if(neutral)artworkImage(neutral);}
 if(awakeBedGate&&(state.c!==1||state.i!==awakeBedGate.index||directionEpoch!==awakeBedGate.epoch))cancelAwakeBedGate();
 if(l&&waitForAwakeBed())return;
 if(councilFaceGate&&(state.c!==councilFaceGate.chapter||state.i!==councilFaceGate.index||directionEpoch!==councilFaceGate.epoch))cancelCouncilFaceGate();
 if(state.c===0&&l&&waitForCouncilFace(l.split('｜',1)[0]))return;
 clearTimeout(councilOpeningTimer);
 if(!l&&state.c===0&&silentOpening&&!draftMode&&c.events.length){
  state.i=c.events.length-1;show();return;
 }
 if(state.c===0&&state.i>=6)silentOpening?.warm(true);
 save()
 if(!l){
  if(rainRoute&&state.c===14&&playUmiEndingCoda())return;
  if(trialMode){trialEnd();return;}
  if(rainRoute&&state.c===11){finishRainMusic();clear('end');cover.innerHTML='<strong>私たちの世界</strong><h1>地上決戦</h1>';chapterEndPanel({title:'私たちの世界',heading:'次章　日はまた昇る',label:'第二部　決戦を終えて'});$('nav').append(btn('次章へ',()=>{state.c=14;state.i=0;state.point=0;show()},true));return;}
 if(rainRoute&&state.c===14){finishRainMusic();state.complete=true;const ok=gate.finishRain(localStorage,state,c.events.length);clear('end');cover.innerHTML='<h1 lang="en">END</h1><span lang="en">Thank you for playing.</span>';panel('<div class="row" id="nav"></div>'+(ok?'':'<p>第二部のクリア記録を保存できませんでした。</p>'));$('nav').append(btn('表題へ',rainTitle,true));if(!ok)$('nav').append(btn('保存を再試行',()=>{state.complete=false;show()}));return;}
  clear('end');cover.innerHTML='<strong>CHAPTER '+num(shown.id)+'</strong><h1 style="font-size:clamp(20px,5vw,43px)">'+shown.title+'</h1><span>'+shown.english+'</span>'
 const final=state.c===data.length-1
 if(final){state.complete=true;
    if(fullRun){const ok=gate.finish(localStorage,fullRun,state,c.events.length);fullRun=false;
      panel('<label>おわり</label><h2>青い髪の……</h2><div class="row" id="nav"></div>'+(ok?'<p>新たな物語が解放されました。表題へ戻ると選べます。</p>':'<p>クリア記録を保存できませんでした。表題へ戻る前に端末の保存設定をご確認ください。</p>'));
      $('nav').append(btn('表題へ（再起動）',rainTitle,true));if(!ok)$('nav').append(btn('保存を再試行',()=>{state.complete=false;fullRun=true;show()},false));return;}
  }
 const reflection=fullRun&&!rainRoute?mageReflections[c.id]:null;
 chapterEndPanel({title:shown.title,heading:final?'日はまた昇る':'次章　'+routeDisplay(routePart(),c.id+1).title,label:final?'灼道　終':'第'+num(shown.id)+'章　完',reflection});
 if(!final&&(!preview||ririOpening))$('nav').append(btn('次章へ',()=>{state.c++;state.i=0;show()},true))
 if(!formalExitMenu()||final)$('nav').append(btn(preview?'章選択へ':'表題へ',preview?chapters:title));return
 }
 const kind=l[0],params=l.slice(1).split('｜')
 if(kind==='@'||kind==='!'){
  if(kind==='@'&&offerExplorationMap()){travelReturn='story';return worldMap(false);}
  return play(kind,params);
 }

 const sameDialogue=mode==='dialogue'&&lastDialogueChapter===state.c;
 const priorPortrait=sameDialogue?$('speaker-picture'):null;
 clear('dialogue',{keepStage:sameDialogue});
 lastDialogueChapter=state.c;
 const [a,b]=l.split('｜');speaker=a;line=b||'';if(state.c===13&&a==='狭間'){if(line==='最後の一人が無言で武器を展開した。')line='九龍（クーロン）は無言で武器を展開した。';else if(line.startsWith('武人は、')||line.startsWith('武人はニヤリ'))line=line.replace(/^武人/,'グスタフ');}puppetStart=performance.now();nayutaRozaBeat=state.c===5&&l===nayutaIntroRoza?{epoch:directionEpoch,riseAt:null,surprised:false}:null;if(state.c===4&&(line.startsWith('天井裏で見つけたコロを抱き')||line==='お前が臆病でよかったよ。'))warmDogAttack();if(state.c===4&&(rozaRetortLine()||line===gunDrawLine))warmRozaRetort();if(state.c===4&&line===gunDrawLine)drawGunStart=performance.now();
 const earthOpening=state.c===0&&state.i===0&&a==='時系列';
 const shelterOpening=state.c===1&&state.i===0&&a==='時系列'&&!!window.GedouWasteland;
 if(shelterOpening)shelterPanSkipped=false;
 if(!earthOpening&&!shelterOpening&&(a==='暗転'||a==='時系列'))art.className='dark';
 if(state.c===14&&!rainRoute&&l==='任務｜「生きて帰って来い」　──　任務完了。')note(440,.13);
 if(isInvasionCrashScene())invasionCrash();oilPurchaseCue();
 playRoundTableBoom(l);
 if(state.c===7&&l===festivalFireworkLine)festivalFirework();
 panel('<div class="row"><label>'+num(shown.id)+'　'+shown.title+'</label><small>'+rp.number+' / '+rp.total+'</small></div><div id="track"><div style="width:'+(rp.number*100/rp.total)+'%"></div></div><div id="line"><div id="speaker-picture" hidden></div><h2 style="margin:13px 0 0" id="name"></h2><article id="say"></article></div><div class="row" id="nav"></div>')
 if(priorPortrait)$('speaker-picture').replaceWith(priorPortrait);
 const nav=$('nav'),name=$('name'),say=$('say');let readSkipAdvance=null;
 name.textContent=state.c===0&&a==='議長席'&&b==='プロジェクト・ノア？'?'議長':((state.c===0?window.GedouCouncilArt?.label(a):null)??speakerLabel(c,state.i,a));
 if(state.c===8&&l==='拷問者｜あぁん！！？')name.textContent='拷問官';
 const anonymous=a==='メイジ'&&!name.textContent;name.toggleAttribute('data-anonymous',anonymous);name.hidden=anonymous;
 if(state.c===0)say.dataset.prologueCopy='';
 say.textContent=state.c===0?prologueCopy(b||''):b||'';
 // Author-requested closing narration, preserving the original timeline event key.
 if(rainRoute&&state.c===11&&l==='地上｜ロザは跳躍した。髪が白く変わっていく。'){say.textContent=(b||'')+'\n\n気づけば、こちらに刃を向ける者は誰もいなくなっていた。';say.style.whiteSpace='pre-wrap';}
 // The Six Exemplars of Lost History: presentation-only names; original event keys, save indices and scripted combat cues stay intact.
 if(state.c===13){
  const introductions={
   '幹部｜気でも触れたか？こちらは6人だぞ':'逸史六傑、鉄陣のギルバートだ。\n気でも触れたか？こちらは6人だぞ',
   '後継機｜俺は貴様の後継機……いわば上位互換というものだ':'凌駕のピークス。\n俺は貴様の後継機……いわば上位互換というものだ',
   '武人｜お前の相手はこの私だ':'不動のグスタフ。\nお前の相手はこの私だ',
   '幹部｜殲滅スル……':'殲滅ノ六式。\n殲滅スル……',
   '幹部｜スクラップにしてやるよ！':'暴砕のヴェノムだ！\nスクラップにしてやるよ！',
   '狭間｜最後の一人が無言で武器を展開した。':'終刃の九龍（クーロン）。\n最後の一人が無言で武器を展開した。'
  };
  if(Object.prototype.hasOwnProperty.call(introductions,l)){say.textContent=introductions[l];say.style.whiteSpace='pre-wrap';}
 }
 // The dream preface is presentation-only: retain the original event key used by timeline remapping.
 if(state.c===12&&l.startsWith('狭間｜明かりがひとつ、開いた戸口から漏れている。')){say.textContent='夢を見た。かつてあった、あの日の夢。\n'+(b||'');say.style.whiteSpace='pre-wrap';}
 if(state.c===13&&l===kowloonLastStrikeLine)say.textContent='九龍は、メイジと刺し違える覚悟で最後の一撃を放った。';
 if(state.c===14&&l==='メイジ｜戦わないと')say.textContent='';
 if(state.c===14&&l==='ローブの人影｜彼がメイジ……')say.textContent='あなたがメイジ……';
 if(state.c===7&&l===festivalFireworkLine)say.textContent='ひゅるるるる、ドーン、パチパチパチ……';
 if(rainRoute&&state.c===11&&l.startsWith('地上｜かつて救われた者たちも'))say.textContent='街の武器屋と研究者が、手を取り合って補給の準備を始めた。\n避難を終えた住人たちも、アンジェとメイと共に地上の戦線へ向かう。';
 if(b?.includes('\n'))say.style.whiteSpace='pre-wrap';
 faceOf(a);if(rainRoute&&state.c===11&&l.startsWith('+九煉宝燈｜')){illustrationGeneration++;stage.replaceChildren();}else if(rainRoute&&state.c===11&&(/エンジン音が割り込んだ|修行へ出ていた那由多が、戦線に戻った/.test(l))){illustrationGeneration++;stage.replaceChildren();groundSound(l);}else if(shelterOpening||state.c===4&&(evacBeats.has(l)||streetReflectionRow(l)||streetJoinLine()||homeRaidOrderRow())){illustrationGeneration++;stage.replaceChildren();}else illustration();
 if(reordered&&state.c===4&&l===storyBeats.rozaRain&&data[4].events[state.i-1]===rainKoroCheck&&!puppetMotion.matches){
  const flash=document.createElement('img');flash.className='memory-flash';flash.src=altAsset('riri-shields-rain');flash.alt='';art.append(flash);
  flash.addEventListener('animationend',()=>flash.remove(),{once:true});setTimeout(()=>flash.remove(),950);
 }
 if(reordered&&state.c===4&&l===storyBeats.rozaEnd){stage.replaceChildren();name.hidden=false;}
 if(a==='時系列'){
  if(earthOpening&&b.startsWith('第六案件 議題:')){name.textContent='';name.hidden=true;$('line').dataset.prologueAgenda='';}
  else{name.textContent='';name.hidden=true;}
  const sceneLabel=(b||'').replace(/\s*／\s*/g,'／\n');
  if(sceneLabel!==b){say.textContent=sceneLabel;say.style.whiteSpace='pre-line';}
  if(!earthOpening&&!shelterOpening){cover.innerHTML='<h1 style="font-size:clamp(16px,4vw,26px);line-height:1.6;white-space:pre-line"></h1>';cover.querySelector('h1').textContent=sceneLabel;}
  // Keep the reserved portrait lane, but align every chronology card with ordinary dialogue text.
  say.style.textAlign='left';say.style.textIndent='0';say.style.letterSpacing='normal';
 }
 if(kind==='?'){
 if(state.c===13&&l===algenonOfferChoice){
  prepareRefusal();window.GedouDedicatedDialogueCast?.warm(['メイジ','レイン','ロザ','那由多','パッツェ','アルゲノン','ネームレス']);name.textContent='アルゲノン';say.textContent=params[0];speaker='アルゲノン';line=params[0];faceOf('アルゲノン');
  const choiceKey=c.id+'-'+state.i;
  nav.append(btn('はい',()=>{
   state.choice[choiceKey]='はい';warmBadEndingBones();
   speaker='アルゲノン';line=params[2];name.textContent='アルゲノン';say.textContent=line;say.style.whiteSpace='pre-wrap';faceOf('アルゲノン');
   const epoch=directionEpoch;let ended=false;
   const execute=()=>{if(ended||epoch!==directionEpoch||state.c!==13||data[13].events[state.i]!==algenonOfferChoice)return;ended=true;clearTimeout(directionTimer);nav.replaceChildren();showAlgenonOfferEnding();};
   nav.replaceChildren(btn('次へ　›',execute,true));
  }),btn('いいえ',()=>{
    state.choice[choiceKey]='いいえ';const epoch=directionEpoch;refusalStance={epoch,start:performance.now()};
    nav.replaceChildren();speaker='';line='';name.hidden=true;say.textContent='';$('line').dataset.visualOnly='true';$('speaker-picture').hidden=true;
    illustrationGeneration++;stage.replaceChildren();const reply=()=>{if(epoch!==directionEpoch||state.c!==13||data[13].events[state.i]!==algenonOfferChoice)return;
     delete $('line').dataset.visualOnly;speaker='アルゲノン';line='……それでこそだ。';name.hidden=false;name.textContent='アルゲノン';say.textContent=line;faceOf('アルゲノン');nav.replaceChildren(btn('戦闘開始ッ！',forward,true));};
    refusalShing();directionTimer=setTimeout(reply,780);
   },true));
 }else{
 name.textContent='選択';say.textContent=params[0]
 const firstDocument=state.c===0&&params.length===5&&[params[1],params[3]].includes('ノア')&&[params[1],params[3]].includes('バベル');
 const choiceKey=c.id+'-'+state.i;
 function presentDocument(k){name.textContent=params[k];say.textContent=prologueCopy(params[k+1]);}
 for(let k=1;k+1<params.length;k+=2)nav.append(btn(params[k],()=>{
  if(firstDocument){
   state.choice[choiceKey]=params[k];presentDocument(k);
   const remaining=k===1?3:1;
   const second=btn(params[remaining]+'の資料を読む　›',()=>{
    presentDocument(remaining);
    const next=btn('次へ　›',forward,true);nav.replaceChildren(next);next.focus();
   },true);
   nav.replaceChildren(second);second.focus();return;
  }
  const azure=state.c===2&&params[0]===azureQuestions;
  state.choice[choiceKey]=params[k];
  const afterAnswer=()=>nav.replaceChildren(...(azure?[btn('他の質問をする',show)]:[]),btn('次へ　›',forward,true));
  if(azure&&params[k]==='青い髪'){
   const pages=[
    ['メイジ','その髪は染めているのか？私のデータベースによると、自然界に青い髪の人間はいないということだが……'],
    ['レイン','元々この色よ。母譲りなの。遺伝子を改良したしるし。'],
    ['レイン','妹には、この色は遺伝しなかったみたい。珍しいようね。'],
    ['レイン','昔は嫌いだったのよ、この色。\n……今は、好き。']
   ];
   const present=i=>{
    [speaker,line]=pages[i];name.textContent=speaker;say.textContent=line;say.style.whiteSpace=line.includes('\n')?'pre-wrap':'';faceOf(speaker);
    if(i+1<pages.length)nav.replaceChildren(btn('次へ　›',()=>present(i+1),true));
    else afterAnswer();
   };
   present(0);return;
  }
  name.textContent=params[k];say.textContent=params[k+1];if(params[k+1].includes('\n'))say.style.whiteSpace='pre-wrap';
  if(azure||params[k]==='ワームとは？'){speaker='レイン';line=params[k+1];name.textContent='レイン';faceOf('レイン');}
  const azureFollowup=azure?({'ワームとは？':'父の遺跡探索に同行した時に見つけたの。','足もとの草':'これはタンポポ。少し苦味があるけど、食べることも出来るの。'}[params[k]]||''):'';
  if(azureFollowup){
   nav.replaceChildren(btn('次へ　›',()=>{
    speaker='レイン';line=azureFollowup;
    name.textContent='レイン';say.textContent=line;faceOf('レイン');afterAnswer();
   },true));
  }else afterAnswer();
 }))
 }
 }else if(kind==='+'){
 name.textContent='ACTION';
 if(state.c===10&&params[0]==='機能を火に焚べる')say.textContent=params[1]||'メイジは防護機能の一部を犠牲に出力をあげた。';
 if(state.c===11&&params[0]==='九煉宝燈'){name.hidden=false;illustrationGeneration++;stage.replaceChildren();beginKurenAttack(nav,name,say);}
 else nav.append(btn(params[0],()=>{note(120,.7);forward()},true))
 }else if(kind==='%'){
  // The final duel owns sacrifice state. Keep timeline markers/old save indices intact.
  name.textContent='炎のさだめ';
  say.textContent=params[0]==='レイン'?'……まだ、手放したくないものがある。':'動力を得るため、何を切り離すべきか。';
  nav.append(btn(params[0]==='レイン'?'戦いへ　›':'次へ　›',forward,true));
 }else{
 const replayBarrierIndex=hellorBarrierReplayIndex(state.c,state.i);
 const prevIndex=routePrev(routePart(),state.c,replayBarrierIndex>=0?replayBarrierIndex-1:state.i-1);
 if(prevIndex>=0&&!('@!?+%'.includes(c.events[prevIndex][0])))nav.append(btn('前の台詞',()=>{stopReadSkip();state.i=prevIndex;show()}))
 if(state.c===8&&l==='時系列｜ある日の中庭　／　パッツェと絵を描く')nav.append(archiveEntry());
 let nextIndex=routeNext(routePart(),state.c,state.i+1);const next=c.events[nextIndex]?.[0];const atOpening=state.c===0&&state.i===c.events.length-1&&silentOpening;if(atOpening)silentOpening.warm(true);const advance=btn(atOpening?'オープニングへ　›':next==='@'?'フィールドへ　›':next==='!'?'戦闘へ　›':'次へ　›',state.c===5&&l===oilRainHalf?()=>showOilIris(()=>forward()):state.c===8&&l===ROZA_SHOULDER_ROW?()=>beginRozaShoulderPat(nav,name,say):forward,true);nav.append(advance);readSkipAdvance=advance;
 if(shelterOpening&&!puppetMotion.matches){
  advance.disabled=true;
  const finish=(skip=false)=>{
   if(!advance.isConnected)return;
   if(skip)shelterPanSkipped=true;
   advance.disabled=false;skipPan.remove();
   if(skip)advance.focus({preventScroll:true});
  };
  const skipPan=compactSceneSkip(btn('SKIP',()=>{clearTimeout(panTimer);finish(true);}));
  nav.append(skipPan);
  const panTimer=setTimeout(finish,window.GedouWasteland.duration);
 }
 if(activeRozaCheer()){
  const epoch=directionEpoch;rozaCheerEpoch=epoch;rozaCheerStart=performance.now();rozaCheerPainEpoch=-1;rozaCheerSweatEpoch=-1;
  const painSpec=window.GedouPortraitStudio?.spec('roza-white-worried-1231','ロザ');if(painSpec)artworkImage(painSpec);artworkImage(POSTWAR_ROZA_SWEAT_FACE);
  if(puppetMotion.matches){rozaCheerSweatEpoch=epoch;faceOf('ロザ');}
  else{
   advance.disabled=true;
   setTimeout(()=>{if(epoch===directionEpoch&&activeRozaCheer()){rozaCheerPainEpoch=epoch;faceOf('ロザ');}},ROZA_CHEER_PAIN_AT);
   setTimeout(()=>{if(epoch===directionEpoch&&activeRozaCheer()){rozaCheerSweatEpoch=epoch;rozaCheerPainEpoch=-1;faceOf('ロザ');}},ROZA_CHEER_SETTLE_AT);
   setTimeout(()=>{if(advance.isConnected&&epoch===directionEpoch&&activeRozaCheer())advance.disabled=false;},ROZA_CHEER_MS);
  }
 }
 if(state.c===10&&Object.hasOwn(PATZE_ANIM_MS,patzeEndBeat(state.c,state.i))&&!puppetMotion.matches)advance.disabled=true;
 if(state.c===6&&[nanashiCheckSneak,nanashiCheckThrow].includes(l)&&!puppetMotion.matches)advance.disabled=true;
 if(state.c===4&&evacBeats.has(l)&&['threat','fright','shield','retreat','leave'].includes(evacBeats.get(l))&&!puppetMotion.matches){advance.disabled=true;setTimeout(()=>{if(advance.isConnected)advance.disabled=false},970);}
 if(state.c===4&&line===gunDrawLine){advance.disabled=true;setTimeout(()=>{advance.disabled=false},DRAW_GUN_MS); }
 if(state.c===4&&l===streetSurrender&&!puppetMotion.matches){advance.disabled=true;setTimeout(()=>{if(advance.isConnected)advance.disabled=false},1320);}
 if(state.c===4&&rozaRetortLine()&&!puppetMotion.matches){advance.disabled=true;setTimeout(()=>{if(advance.isConnected)advance.disabled=false},820);}
 if(state.c===4&&warningExitLine()&&!puppetMotion.matches){advance.disabled=true;setTimeout(()=>{if(advance.isConnected)advance.disabled=false},WARNING_EXIT_MS);}
 if(state.c===4&&streetEntranceLine()&&!puppetMotion.matches){advance.disabled=true;setTimeout(()=>{if(advance.isConnected)advance.disabled=false},STREET_ENTRANCE_MS);}
 if(state.c===4&&streetJoinLine()&&!puppetMotion.matches){advance.disabled=true;setTimeout(()=>{if(advance.isConnected)advance.disabled=false},STREET_JOIN_MS);}
 if(replayBarrierIndex>=0)nav.append(btn('演出をもう一度',()=>{state.i=replayBarrierIndex;state.point=0;show()}));
 const cut=state.c===6&&l===nanashiStompRow?'nanashi-stomp':state.c===4&&l==="勝手口｜ロザはコロを抱き、背中でかばった。サイボーグの拳をまともに受け、膝をつく。それでもコロを離さない。致命的な追撃が振り下ろされる寸前、メイジとレインが割って入った。"?'dog':state.c===6&&l==='円卓の間｜ヘルオルが那由多に向けて発砲した。'?'barrier':state.c===6&&l==='円卓の間｜レインはヘルオルに向けて発砲した。'?'rain-shot':null;
 if(cut){
  illustrationGeneration++;stage.replaceChildren();
  const autoFinish=cut==='barrier'&&skipHellorBarrierNarration(state.c,state.i+1)?()=>forward():null;
  const replay=btn('演出をもう一度',()=>startRescueCut(cut,advance,replay,autoFinish));nav.append(replay);startRescueCut(cut,advance,replay,autoFinish);
 }
 }
 // Keep canonical speaker/line for scripted animations; only the authored visible copy changes.
 const editedText=authorRuntime?.edit(state.c,state.i)?.text;
 if(editedText&&kind!==('@')&&kind!==('!')&&!['?','+','%'].includes(kind)){
  const split=editedText.indexOf('｜'),newSpeaker=editedText.slice(0,split),newBody=editedText.slice(split+1);
  if(!anonymous&&newSpeaker!==a){name.textContent=newSpeaker;name.hidden=false;faceOf(newSpeaker);}
  say.textContent=newBody;say.style.whiteSpace='pre-wrap';
 }
 try{const markable=mainReadMode()&&readDialogueSafe(c,l,readSkipAdvance,nav);mountReadSkip(c,l,name,say,nav,readSkipAdvance,markable);}catch(error){stopReadSkip();console.warn('Read-skip interface unavailable',error);}
 applyDirection(l,say,name,nav);
 if(!preview&&!draftMode&&councilOpeningArmed&&c.id===0&&state.i===c.events.length-1&&silentOpening){
  cueCouncilOpening();
 }
}
// Map choices never change the active story event or its saved checkpoint.
const additionalRevisits=new Set(['アジト潜入','収容区・ロザを捜せ','前線・退路確保','盾の前','増援の発生源へ']);
const freeExplorationMissions=new Set(['シェルター外縁','遺跡・外周','居住区','アジト潜入','シェルター深部','バベル出口','収容区・ロザを捜せ','遺跡・父の足跡','帰路','中庭','岩場・出力試験']);
function jessicaExamPlace(){const i=data[1].events.findIndex(e=>e.startsWith('@ラボ・歩行試験｜'));return i<0?null:{name:'ラボ裏',label:'ラボ裏・ジェシカ卒業試験',c:1,i,event:['ラボ裏','メイジ','ジェシカ','自由探索']};}
function revisitPlaces(){
 if(preview||draftMode)return [];
 const base=window.GedouTravel.allowed(state,data);
 // Respect the existing one-way departure and finale restriction.
 if(!base.length)return base;
 const visited=new Map(base.map(p=>[p.name,p]));
 for(const c of data){
  if(c.id>state.c)break;
  for(let i=0;i<c.events.length&&(c.id<state.c||i<state.i);i++){
   const row=c.events[i];if(!row.startsWith('@'))continue;
   const event=row.slice(1).split('｜'),name=event[0];
   if(additionalRevisits.has(name)&&!visited.has(name))visited.set(name,{name,label:name,c:c.id,i,event});
  }
 }
 const exam=jessicaExamPlace();if(exam&&!rainRoute&&!state.lost?.includes('ジェシカ')&&window.GedouJessicaCurriculum.allowed(state.flags,mageStanceLearned(data,state),4))visited.set(exam.name,exam);
 return [...visited.values()].sort((a,b)=>a.c-b.c||a.i-b.i);
}
function missionDestination(){
 if(preview||draftMode||trialMode||!state||state.complete||state.c<2||state.c>11)return null;
 const row=data[state.c]?.events[state.i];
 if(!row?.startsWith('@'))return null;
 const event=row.slice(1).split('｜'),name=event[0];
 // Preserve the existing irreversible departure and trial/editor boundaries.
 if(!window.GedouTravel.names.includes(name)&&!additionalRevisits.has(name))return null;
 const departure=data[11]?.events.findIndex(e=>e.startsWith('@滑走路・加速｜'))??-1;
 if(state.c===11&&(departure<0||state.i>=departure))return null;
 return {name,label:name,c:state.c,i:state.i,event,mission:true};
}
function offerExplorationMap(){
 const mission=missionDestination();
 return !!mission&&freeExplorationMissions.has(mission.name)&&!(Number(state.point)>0)&&revisitPlaces().length>0;
}
function worldDestinations(){
 const mission=missionDestination(),places=revisitPlaces().filter(p=>p.name!==mission?.name);
 return mission?[mission,...places]:places;
}
function resumeMission(place=missionDestination()){
 const live=missionDestination();
 if(!place||!live||place.name!==live.name||place.c!==live.c||place.i!==live.i)return false;
 travelReturn=null;revisitTravelSnapshot=null;revisitMode=false;
 if(state?.revisitLocation){delete state.revisitLocation;save();}
 play('@',live.event);return true;
}
function updateTravelButtons(){const can=trialMode||worldDestinations().length>0;$('travel').textContent='ワールドマップ';$('travel').hidden=!can||!['title','dialogue','end'].includes(mode);$('travel-field').hidden=true;}
function leaveTravel(){const dest=travelReturn;travelReturn=null;revisitTravelSnapshot=null;revisitMode=false;if(state?.revisitLocation){delete state.revisitLocation;save();}if(dest==='title')title();else if(!resumeMission())show();}

// Author's proximity ordering. This is a schematic, not compass directions or measured distances.
const worldAreas=[
 {id:'wild',title:'荒野',x:17,y:10,match:/^帰還・荒野$|^赤銅色の地平線$|^荒野$/},
 {id:'wildnear',title:'荒野（近辺）',x:50,y:10,match:/荒野・追跡|帰路|岩場/},
 {id:'babel',title:'バベル',x:83,y:10,match:/バベル|シェルター深部/},
 {id:'boundary',title:'シェルターと外界の境目',x:83,y:30,match:/シェルター外縁/},
 {id:'outer',title:'シェルター外周',x:50,y:30,match:/滑走路|シェルター外周/},
 {id:'lab',title:'シェルターラボ',x:17,y:30,match:/ラボ/},
 {id:'residence',title:'シェルター居住区（拠点）',x:17,y:50,match:/居住区|中庭/},
 {id:'road',title:'街への街道',x:50,y:50,match:/街への街道|街道/,geographyOnly:true},
 {id:'town',title:'街',x:83,y:50,match:/アジト|収容区|街(?!道)/},
 {id:'stateborder',title:'州境',x:83,y:70,match:/州境/,geographyOnly:true},
 {id:'roza-home',title:'ロザの家',x:50,y:70,match:/ロザの家/},
 {id:'ruins',title:'遺跡',x:17,y:70,match:/遺跡/},
 {id:'between',title:'時空の狭間',x:17,y:90,match:/次元城|百の影|係留区/},
 {id:'front',title:'崑崙山・地上の戦線',x:83,y:90,match:/前線|退路|盾の前|増援|地上/}
];
const worldLinks=[['wild','wildnear'],['wildnear','babel'],['babel','boundary'],['boundary','outer'],['outer','lab'],['lab','residence'],['residence','road'],['road','town'],['town','stateborder'],['stateborder','roza-home']];
const areaFor=name=>worldAreas.find(a=>a.match.test(name))?.id||'front';
const worldMapEntries=()=>{
 const entries=[];
 for(const chapter of data)for(const [i,text] of chapter.events.entries()){
   if(!text.startsWith('@'))continue;
   const event=text.slice(1).split('｜');
   for(const part of ['mage','rain']){
    if(!trialGroupFor(part,chapter.id)||!finaleVisible(part,chapter.id,i))continue;
    entries.push({name:event[0],label:event[0],c:chapter.id,i,event,part});
   }
 }
 return entries;
};
function ensureWorldStyle(){
 if(document.getElementById('world-map-style'))return;
 const style=document.createElement('style');style.id='world-map-style';style.textContent=`
 main.world-navigation{display:block!important;max-width:760px;margin:auto;padding:max(8px,env(safe-area-inset-top)) 12px 20px;min-height:100dvh}
 main.world-navigation #art{display:none!important}
 .world-board{position:relative;height:clamp(390px,75vw,520px);isolation:isolate;overflow:hidden;border-radius:10px;border:1px solid #6f6858;background:radial-gradient(ellipse at 23% 24%,#506659b8 0%,transparent 24%),radial-gradient(ellipse at 76% 24%,#8a74605e 0%,transparent 26%),radial-gradient(ellipse at 21% 74%,#67645582 0%,transparent 29%),radial-gradient(ellipse at 74% 74%,#89665975 0%,transparent 25%),linear-gradient(155deg,#333d44,#242d36 66%,#35334d)}
 .world-board:before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-radial-gradient(ellipse at 35% 42%,transparent 0 25px,#9cb2ad12 27px 28px);z-index:-1}
 .world-board svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .world-board .world-node{position:absolute;transform:translate(-50%,-50%);width:27%;max-width:178px;min-height:42px;padding:5px 4px;border:1px solid #bfb08d;background:#172b32ed;color:#fff0d8;text-align:center;font:700 clamp(10px,2.6vw,15px)/1.15 system-ui;border-radius:8px;box-shadow:0 2px 10px #1119}
 .world-board .world-node:active:enabled{transform:translate(-50%,-50%) scale(.98);touch-action:manipulation;}
 .world-node small{display:block;font-size:10px;color:#cad4dc;padding-top:3px}
 .world-node[aria-pressed="true"]{border-color:#ffda91;background:#674e36;box-shadow:0 0 13px #ffc57588}
 .world-node:disabled{opacity:.65;background:#141b25;border-color:#596572}
 .world-legend{font-size:12px;color:#b8c7d1}
 #trial-shortcuts.row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0 10px;align-items:stretch}
 #trial-shortcuts.row>button.gold{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:44px;height:44px;max-height:44px;width:100%;padding:3px 4px;margin:0;font:700 12px/1.15 system-ui,sans-serif;letter-spacing:0;white-space:nowrap;word-break:normal;border-radius:7px}
 #trial-shortcuts.row>button.gold svg{width:16px;height:16px;flex:0 0 16px}
 #trial-shortcuts.row>button.gold span{white-space:nowrap;min-width:0}
 @media(min-width:660px){#trial-shortcuts.row{grid-template-columns:repeat(6,minmax(0,1fr))}}
 @media(max-width:345px){#trial-shortcuts.row{grid-template-columns:repeat(2,minmax(0,1fr))}}
 .world-selection{margin:12px 0 7px;font-size:16px;font-weight:bold;color:#f7dba9}
 `;document.head.append(style);
}
let revisitTravelSnapshot=null;
// Revisit party is an authored story-phase roster, not the cinematic speaker/cast list.
// All phase boundaries are existing scenario rows: no save/timeline migration is needed.
function revisitStoryParty(chapters,progress,part,live){
 const {c,i}=progress,rows=chapters[c]?.events||[],lost=new Set(progress.lost||[]);
 const after=(anchor)=>{const k=rows.findIndex(x=>x===anchor||x.startsWith(anchor));return k>=0&&i>=k;};
 const M='メイジ',R='レイン',Z='ロザ',N='那由多',P='パッツェ',J='ジェシカ',T='タチバナ';
 let team=[M,R],leader=M;
 switch(c){
 case 0: case 1: team=[M];break;
 case 2: team=[M,R];break;
 case 3: team=after('!侵入体｜')?[M,R,J]:[M,R];break;
 case 4:
  if(!after('メイジ｜警官だな？')){leader=Z;team=[Z];}
  else if(!after('街路｜追手を退けた後'))team=[M,Z];
  else if(!after('路地｜ロザはメイジとレインと別れ'))team=[M,R,Z];
  else if(!after('勝手口｜ロザはコロを抱き、背中でかばった。')){leader=Z;team=[Z];}
  else if(!after('街路｜レインの案内で、一行はラボへ向かった。'))team=[M,R];
  else team=[M,R,Z];break;
 case 5:
  team=[M,R,Z];
  if(after('時系列｜数日後　／　荒野')&&!after('時系列｜翌日　／　ラボの居住区')){leader=Z;team=[Z,N];}
  else if(after('食卓｜その日の夕食。レインは那由多の分も用意した。'))team.push(N);
  break;
 case 6:
  team=after('円卓の間｜ロザとメイジが姿を現し')?[M,R,Z,N]:[M,R,Z];break;
 case 7:
  team=[M,R,Z,N];
  if(after('道中｜共闘した隻腕の男、タチバナが一行に加わった。')&&!after('@シェルター深部｜'))team.push(T);
  break;
 case 8:
  team=[M,R,N];
  if(after('時系列｜さらに回復した頃　／　居住区'))team=[M,R,Z,N];
  if(after('メイジ｜私も行く。')&&!after('時系列｜遺骨を持ち帰った後'))team=[M,R];
  if(after('時系列｜しばらく後　／　レインは探索を休止し研究に専念'))team=[M,Z,N];
  if(after('時系列｜パッツェが仲間になってから'))team=[M,Z,N,P];
  break;
 case 9:
  team=[M,R,Z,N,P,J,T];
  if(after('ジェシカ｜電磁波カ……'))team=[M,R,Z,N,P,T];
  if(after('@前線・退路確保｜')&&!after('時系列｜後日　／　敵に捕らえられたジェシカとの再会')){leader=Z;team=[Z,N];}
  if(after('時系列｜後日　／　敵に捕らえられたジェシカとの再会'))team=[M,R,Z,N,P,T];
  break;
 case 10:
  team=[M,T];
  if(after('時系列｜一方　／　別働隊の戦場')){leader=Z;team=[Z,R,N];}
  if(after('時系列｜戦線が合流し、増援が現れる')){leader=M;team=[M,R,Z,N,P];}
  if(after('戦場｜もう一度、敵の方を向く。光が白く広がった。'))team=team.filter(x=>x!==P);
  if(after('戦場｜那由多はパッツェの残した場所を振り返った。'))team=team.filter(x=>x!==N);
  break;
 case 11:
  team=[M,R,Z];
  if(after('時系列｜後日　／　政府からの命令'))team=[M,Z];
  if(after('@滑走路・加速｜'))team=[M];
  if(part==='rain'){
   leader=R;team=[R];
   if(after('時系列｜翌日　／　ラボ'))team.push(Z);
   if(after('地上｜修行へ出ていた那由多が、戦線に戻った。'))team.push(N);
  }
  break;
 default: team=[M];break;
 }
 const row=rows[i]||'';
 // Some scenes are genuine action splits, whose leader and team are authored explicitly.
 // Never import the party of the historical destination being revisited.
 const fields={
  '1:ラボ・歩行試験':[M],'2:シェルター外縁':[M,R],'2:遺跡・外周':[M,R],'3:居住区':[M,R],
  '4:ロザの家・裏口':[Z],'5:荒野・追跡を振り切れ':[Z,N],'6:アジト潜入':[M,Z],
  '7:シェルター深部':[M,Z,R,N],'7:バベル出口':[N,M,Z,R],
  '8:収容区・ロザを捜せ':[M,N,R],'8:遺跡・父の足跡':[M,R],'8:帰路':[M,R],
  '8:中庭':[M,Z],'9:前線・退路確保':[Z,N],'10:盾の前':[M,T],
  '10:増援の発生源へ':[P],'11:岩場・出力試験':[Z],'11:滑走路・加速':[M]
 };
 if(row.startsWith('@')){
  const [scene,hero]=row.slice(1).split('｜'),field=fields[c+':'+scene];
  if(field){team=field;leader=hero;}
 }
 team=[...new Set(team)].filter(n=>!lost.has(n));
 // The matching live snapshot may change which present team member is controlled,
 // but may never introduce a historically unavailable companion or erase the story team.
 const hero=[live?.hero,leader,...team].find(n=>team.includes(n))||leader;
 return {hero,roster:[hero,...team.filter(n=>n!==hero)].filter(n=>!lost.has(n))};
}
function currentRevisitContext(){
 const n=window.GedouRpgGrowth,inv=window.GedouInventory,lost=[...(state.lost||[])];
 const stamp=state.slot+':'+state.c+':'+state.i;
 const live=revisitTravelSnapshot?.stamp===stamp?revisitTravelSnapshot:null;
 const {hero:candidate,roster}=revisitStoryParty(data,state,rainRoute?'rain':'mage',live);
 const growth=n?.read(trialMode||draftMode||authorMode?null:localStorage,state.slot,state.growth)??state.growth??null;
 return {hero:candidate,roster:roster.length?roster:[candidate],c:state.c,i:state.i,slot:state.slot,liveHP:live?.hero===candidate&&Number.isFinite(live.hp)&&live.hp>0?live.hp:null,
  liveMaxHP:live?.hero===candidate&&Number.isFinite(live.maxHp)&&live.maxHp>0?live.maxHp:null,
  growth:n?.normalize(growth)??null,inventory:inv?.normalize(state.inventory)??null,lostParty:lost,burnedChoices:[...(state.burnedChoices||[])],flags:state.flags?JSON.parse(JSON.stringify(state.flags)):null,
  playerNameHidden:beforeMageNaming(data[state.c],state.i),playerDisplayName:storyMemoryText('メイジ')==='[Null]'?'[Null]':null,
  mageStanceLearned:mageStanceLearned(data,state),nayutaTrained:nayutaTrainingComplete(data,state),patzeCoreTransplanted:patzeCoreTransplanted(data,state),nayutaKanzashi:nayutaHasKanzashi(data,state)};
}
function worldMap(isTrial=false){
 if(!isTrial&&!revisitMode&&travelReturn===null){
  const live=mode==='play'&&window.shakudo?.captureRevisitContext?.();
  revisitTravelSnapshot=live&&state?{...live,stamp:state.slot+':'+state.c+':'+state.i}:null;
 }
 ensureWorldStyle();
 const places=isTrial?worldMapEntries():worldDestinations();
 if(!isTrial&&!places.length)return;
 if(!isTrial&&travelReturn===null)travelReturn=mode==='title'?'title':'story';
 if(isTrial)finishRainMusic();
 revisitMode=false;clear('world-map');art.hidden=true;
 panel('<label>WORLD MAP</label><h2>ワールドマップ</h2><p class="world-legend">'+(isTrial?'試遊：各地域・マップから直接開始できます。セーブなし。':'本編の目的地か、訪問済みの地域を選んで移動できます。再訪で本編の進行は変わりません。')+'　※地理的な位置関係の概略。線は近さを示し、方角・距離・道路の実在を示すものではありません。</p><div class="world-board" id="world-board"></div><div class="world-selection" id="world-selection"></div><div class="shelf" id="world-destinations"></div><div class="row" id="world-nav"></div>');
 const board=$('world-board'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 const ns='http://www.w3.org/2000/svg',nodes=new Map();
 for(const [from,to] of worldLinks){const a=worldAreas.find(v=>v.id===from),b=worldAreas.find(v=>v.id===to),line=document.createElementNS(ns,'line');line.setAttribute('x1',a.x);line.setAttribute('y1',a.y);line.setAttribute('x2',b.x);line.setAttribute('y2',b.y);line.setAttribute('stroke',places.some(p=>areaFor(p.name)===from)&&places.some(p=>areaFor(p.name)===to)?'#d9b982':'#7b7c80');line.setAttribute('stroke-width','.65');line.setAttribute('stroke-dasharray','2 1.5');svg.append(line);}
 board.append(svg);
 const select=area=>{
  const subset=places.filter(p=>areaFor(p.name)===area.id);
  $('world-selection').textContent=area.title+'　'+subset.length+'マップ';
  $('world-destinations').replaceChildren();for(const [key,node] of nodes)node.setAttribute('aria-pressed',String(key===area.id));
  for(const place of subset){const item=btn('',()=>isTrial?trialStart(place.part,place.c,place.i):place.mission?resumeMission(place):visitField(place));item.className='chapter'+(place.mission?' gold':'');
   const tag=document.createElement('small');tag.textContent=place.mission?'本編の目的地'+(Number(state.point)>0?'・続きから':''):isTrial?(place.part==='rain'?'第二部':'第一部')+'　'+trialSceneLabel(place.part,place.c,place.i):'訪問済み・自由探索';item.append(tag,document.createTextNode(place.label));$('world-destinations').append(item);}
 };
 for(const area of worldAreas){
  const count=places.filter(p=>areaFor(p.name)===area.id).length;
  const node=btn('',()=>select(area));node.className='world-node';node.style.left=area.x+'%';node.style.top=area.y+'%';node.disabled=!count;
  node.setAttribute('aria-pressed','false');node.append(document.createTextNode(count||isTrial||area.geographyOnly?area.title:'未踏地域'));const small=document.createElement('small');small.textContent=places.some(p=>p.mission&&areaFor(p.name)===area.id)?'★ 本編の目的地':count?count+' マップ':area.geographyOnly?'地理情報のみ':'未解放';node.append(small);nodes.set(area.id,node);board.append(node);
 }
 const first=worldAreas.find(a=>places.some(p=>p.mission&&areaFor(p.name)===a.id))||worldAreas.find(a=>places.some(p=>areaFor(p.name)===a.id));if(first)select(first);
 $('world-nav').append(btn('賞金首掲示板',()=>openWantedBoard(),false));
 $('world-nav').append(btn(isTrial?'試遊一覧へ':missionDestination()&&travelReturn!=='title'?'本編の目的地へ戻る':'元の場面へ戻る',isTrial?trialMenu:leaveTravel,true));
 if(isTrial)$('world-nav').append(btn('正式版の表題へ',rainTitle));
}

function travelMenu(){
 if(trialMode){worldMap(true);return;}
 worldMap(false);return;
 const places=revisitPlaces();if(!places.length)return;
 if(travelReturn===null)travelReturn=mode==='title'?'title':'story';
 revisitMode=false;clear('travel');art.hidden=true;
 panel('<label>FIELD TRAVEL</label><h2>訪問済みフィールド</h2><p>探索済みの場所を再訪できます。過去の任務は再発生せず、本編の進行は変わりません。</p><div class="shelf" id="travel-list"></div><div class="row" id="travel-nav"></div>');
 for(const place of places){const item=btn(place.label,()=>visitField(place));item.className='chapter';$('travel-list').append(item);}
 $('travel-nav').append(btn('元の場面へ戻る',leaveTravel,true));
}
// Wanted notices are derived from saved progress, not the location being revisited.
function wantedPhase(s,part='mage'){
 if(!s)return null;
 const rows=data[11].events,order=rows.findIndex(e=>e.startsWith('時系列｜後日　／　政府からの命令')),ended=rows.findIndex(e=>e.startsWith('時系列｜翌日　／　地上'));
 if((s.c===11&&order>=0&&s.i>=order&&(ended<0||s.i<ended))||(!s.complete&&part==='mage'&&[12,13].includes(s.c)))return 'late';
 if([5,6].includes(s.c))return 'early';
 return null;
}
function wagahaiPeriod(s){
 if(!s||s.complete||s.lost?.includes('ロザ'))return false;
 const onset=data[8].events.indexOf('那由多｜……ロザだってカッコいいよ'),depart=data[11].events.findIndex(e=>e.startsWith('@滑走路・加速｜'));
 return (s.c===8&&onset>=0&&s.i>=onset)||[9,10].includes(s.c)||s.c===11&&depart>=0&&s.i<depart;
}
function bountyBoardRows(s,all=false){
 const api=window.GedouBounties,chapter=s?.c||1,phase=wantedPhase(s,rainRoute?'rain':'mage');
 const rows=(api?.CONTRACTS||[]).filter(c=>all||chapter>=(c.availableFromChapter||c.chapter)||api.claimed(s?.flags,c.id)).map(c=>({
  id:c.id,name:c.name,scene:c.scene,reward:c.reward,skill:c.skillName,status:api.claimed(s?.flags,c.id)?(c.nonlethal?'勝負済':'討伐済'):c.sparOnly?(c.id==='bounty-wagahai'?(wagahaiPeriod(s)||all?'手合わせ受付中（ロザ同行時のみ）':'手合わせ期間終了'):'手合わせ受付中'):c.nonlethal?'手合わせ':'DEAD or ALIVE',nonlethal:c.nonlethal
 }));
 if(phase==='early')rows.push({id:'early-nayuta',name:'那由多',status:'DEAD or ALIVE',wanted:true,issuer:'指名手配'});
 if(phase==='late')for(const name of ['メイジ','ロザ','那由多'])rows.push({id:'late-'+name,name,status:'DEAD or ALIVE',wanted:true,issuer:'政府・対立勢力の指名手配'});
 return {rows,phase};
}
let wantedBoardPopup=null;
function openWantedBoard({onClose,roster}={}){
 if(wantedBoardPopup)return false;
 const view=bountyBoardRows(state,!!trialMode),d=document,overlay=d.createElement('div'),sheet=d.createElement('section');
 const savedFocus=d.activeElement;wantedBoardPopup=overlay;
 overlay.setAttribute('role','presentation');overlay.style.cssText='position:fixed;inset:0;z-index:40000;background:#090909dc;display:grid;place-items:center;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom));';
 sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','賞金首掲示板');sheet.setAttribute('aria-modal','true');
 sheet.style.cssText='width:min(780px,100%);max-height:92dvh;overflow:auto;background:linear-gradient(130deg,#4c2f1d,#2b2119);color:#f2dfb7;border:5px double #c09258;padding:14px;border-radius:9px;box-shadow:0 12px 40px #000;overscroll-behavior:contain;';
 const head=d.createElement('header');head.style.cssText='position:sticky;top:0;z-index:2;background:#38281e;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0 10px;';
 const title=d.createElement('h2');title.textContent='賞金首掲示板';title.style.margin='0';const close=d.createElement('button');close.type='button';close.textContent='閉じる';close.style.cssText='padding:8px 18px;color:#f9e6be;background:#6a4327;border:1px solid #e5c68e;border-radius:6px;';head.append(title,close);sheet.append(head);
 const desc=d.createElement('p');desc.textContent='手配書・挑戦状　｜　討伐状況は現在の記録に連動';desc.style.cssText='margin:4px 0 12px;font-size:12px';sheet.append(desc);
 const cards=d.createElement('div'),wantedCards=d.createElement('div');cards.style.cssText=wantedCards.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(142px,100%),1fr));gap:10px;';
 if(view.phase){sheet.append(textLineHeading('現在の指名手配'),wantedCards);}
 function textLineHeading(value){const h=d.createElement('h3');h.textContent=value;h.style.cssText='color:#ffdfa6;font-size:15px;margin:12px 0 8px;';return h;}

 const textLine=(tag,value,style='')=>{const x=d.createElement(tag);x.textContent=value;x.style.cssText=style;if(tag==='small')x.style.color='#472c1c';return x;};
 for(const row of view.rows){
  const card=d.createElement('article');card.style.cssText='position:relative;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center;padding:9px;background:linear-gradient(145deg,#e4c899,#baa176);color:#2c1e16;border:2px solid #59402b;box-shadow:2px 4px 4px #1118;transform:rotate('+(row.wanted?-.5:.3)+'deg);';
  card.append(textLine('small',row.nonlethal?'CHALLENGE':'WANTED','font:bold 14px Georgia,serif;letter-spacing:1px'));
  const picture=d.createElement('div');picture.style.cssText='position:relative;width:100%;aspect-ratio:1;max-width:160px;overflow:hidden;border:2px solid #60462f;background:#ad956e;';
  const wantedArt=row.wanted&&({'ロザ':'wanted-roza-0102.webp','那由多':'wanted-nayuta-0102.webp'}[row.name]);const spec=wantedArt?{src:new URL('./story-assets/'+wantedArt,location.href).href,width:512,height:512,x:0,y:0,w:512,h:512}:row.wanted?gameDirector.dialogue.character(row.name,'neutral','face',faceTimeline(state?.c||8,state?.i||0,'')):window.GedouDetailedCombatArt?.portrait(row.name,'face',{nonBattle:true});
  if(spec){const img=makeFaceImage(spec,row.name);img.style.filter='sepia(.85) contrast(1.25) saturate(.55)';picture.append(img);}
  if(row.id==='late-メイジ'){
   const svg=d.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 100 100');svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
   for(const path of ['M60 57q-8 9-20 12','M61 58q-2 13-14 19','M62 58q6 11 1 18','M63 58q12 7 15 15','M64 57q12 3 20 7']){const p=d.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',path);p.setAttribute('fill','none');p.setAttribute('stroke','#2a1811');p.setAttribute('stroke-width','1.9');p.setAttribute('stroke-linecap','round');svg.append(p);}picture.append(svg);
  }
  card.append(picture,textLine('strong',row.name,'font-size:16px;line-height:1.3;margin-top:5px;'),textLine('b',row.status,'font:900 14px system-ui;color:'+(row.status==='討伐済'||row.status==='勝負済'?'#155838':'#8a1814')+';padding:4px 2px;'));
  if(row.wanted)card.append(textLine('small',row.issuer,'font-size:11px;'));
  else {card.append(textLine('small',row.scene,'font-size:11px;'),textLine('small',row.nonlethal?('非殺傷の手合わせ'+(row.reward?'　賞金 $'+Number(row.reward).toLocaleString('en-US'):'')):'賞金 $'+Number(row.reward).toLocaleString('en-US'),'font-size:11px;'));if(row.skill)card.append(textLine('small','習得：'+row.skill,'font-size:11px;'));}
  (row.wanted?wantedCards:cards).append(card);
 }
 if(!view.rows.length)cards.append(textLine('p','現在掲示中の手配書はありません。'));
 if(view.phase==='late'){
  const participants=roster||['メイジ','ロザ','那由多','レイン'],react=d.createElement('div');react.style.cssText='margin-top:14px;padding:12px;color:#fff1d5;background:#241b14;border:1px solid #c2a16d;border-radius:6px;';
  for(const [who,quote] of [['ロザ','なんでこんな悪役面なんだよ！'],['メイジ','こんなに鼻毛の生えている人間は存在しない。'],['ロザ','……なんだか悪意を感じるぜ！'],['那由多','ちょっと！何よこれ！'],['レイン','私のは、無いのね……']])if(participants.includes(who)&&!state?.lost?.includes(who))react.append(textLine('p',who+'「'+quote+'」','margin:4px 0;font-size:15px;'));
  if(react.childElementCount)sheet.append(react);
 }
 sheet.append(textLineHeading('賞金首・挑戦状'),cards);
 const finish=()=>{if(wantedBoardPopup!==overlay)return;wantedBoardPopup=null;overlay.remove();d.removeEventListener('keydown',key,true);onClose?.();savedFocus?.focus?.();};
 const key=e=>{if(e.key==='Escape'||e.key==='z'||e.key==='Z'){e.preventDefault();e.stopImmediatePropagation();finish();}else if(e.key!=='Tab'){e.stopPropagation();}};
 close.onclick=finish;overlay.addEventListener('click',e=>{if(e.target===overlay)finish();});d.addEventListener('keydown',key,true);overlay.append(sheet);d.body.append(overlay);close.focus();return true;
}

function escapeGuideBridge(bridge,event,ch,enabled){
 const guide=window.GedouEscapeGuide;
 if(!guide)return {};
 function transact(action,enemyName,enemyHp){
  if(!enabled||trialMode||draftMode||authorMode||rainRoute||window.shakudo!==bridge||!state||!gate.sessionCurrent(localStorage))return null;
  const current=gate.record(localStorage).progress;
  if(!current||current.slot!==state.slot||current.c!==state.c||current.i!==state.i||current.point!==state.point)return null;
  const base={...state,flags:current.flags,inventory:current.inventory};
  const result=action==='hire'?guide.hire(base,event[0],ch,window.GedouStoryFlags,window.GedouInventory):action==='escape'?guide.spend(base,enemyName,enemyHp,window.GedouStoryFlags):null;
  if(!result?.ok)return result;
  const next={...state,flags:result.flags,inventory:result.inventory??current.inventory};
  if(!gate.save(localStorage,next))return {ok:false,reason:'記録できませんでした。'};
  state.flags=next.flags;state.inventory=bridge.inventory=next.inventory;
  if(bridge.revisitContext){bridge.revisitContext.flags=next.flags;bridge.revisitContext.inventory=next.inventory;}
  return {ok:true,data:result.data,inventory:next.inventory,cost:result.cost??0};
 }
 return {escapeGuideState:()=>guide.state(state?.flags),escapeGuideEnabled:!!enabled,hireEscapeGuide:()=>transact('hire'),spendEscapeGuide:(enemy,hp)=>transact('escape',enemy,hp)};
}
function bountyBridge(bridge,event,ch,enabled){
 const api=window.GedouBounties,wagahaiPresent=()=>event[0]==='シェルター外縁'&&wagahaiPeriod(state)&&(bridge.revisitContext?.roster||revisitStoryParty(data,state,rainRoute?'rain':'mage',null).roster).includes('ロザ');return {...escapeGuideBridge(bridge,event,ch,enabled),bountyActive:!!enabled&&!!api,wagahaiAllowed:wagahaiPresent(),openBountyBoard:(args)=>openWantedBoard(args),bountyTrial:trialMode===true,bountyClaimed:id=>api?.claimed(state.flags,id)===true,bountySkills:[...new Set([...(api?.skills(state.flags)||[]),...(rainRoute&&!trialMode&&!draftMode&&!authorMode?api?.skills(gate.record(localStorage).progress?.flags)||[]:[])])],claimBounty(id,hero){
  if(!enabled||trialMode||draftMode||authorMode||rainRoute||window.shakudo!==bridge||!state)return null;
  const current=gate.record(localStorage).progress;if(!current||current.slot!==state.slot||current.c!==state.c||current.i!==state.i||current.point!==state.point)return null;
  if(id==='bounty-wagahai'&&!wagahaiPresent())return null;
  const result=api.claim({...state,flags:current.flags,inventory:current.inventory},id,event[0],ch,window.GedouStoryFlags,window.GedouInventory,hero);if(!result)return null;
  const next={...state,flags:result.flags,inventory:result.inventory};if(!gate.save(localStorage,next))return null;
  state.flags=result.flags;state.inventory=result.inventory;bridge.inventory=result.inventory;bridge.bountySkills=api.skills(result.flags);return {ok:true,earned:result.earned,skillName:result.contract.skillName||null};
 }};
}
function jessicaTrainingBridge(bridge,enabled){
 const api=window.GedouJessicaCurriculum;
 const stance=()=>trialMode&&jessicaDemoTier>=3||mageStanceLearned(data,state);
 const available=()=>api.next(state.flags,stance());
 return {trainingStatus:()=>({tier:available(),stance:stance(),completed:[1,2,3,4].filter(t=>api.completed(state.flags,t)),examAvailable:api.allowed(state.flags,stance(),4)}),completeJessicaTraining(tier,result){
  if(window.shakudo!==bridge||!state||!(tier===4?bridge.event[0]==='ラボ裏'&&bridge.c===1:bridge.event[0]==='シェルター外縁'&&bridge.c===2)||!api||!api.allowed(state.flags,stance(),tier))return null;
  if(!enabled){if(!trialMode&&!draftMode&&!authorMode)return null;const next=api.withCompletion(state,window.GedouStoryFlags,tier,stance(),result);if(!next)return null;state.flags=next.flags;return {ok:true,saved:false};}
  const current=gate.record(localStorage).progress;if(!current||current.slot!==state.slot||current.c!==state.c||current.i!==state.i||current.point!==state.point)return null;
  const next=api.withCompletion({...state,flags:current.flags},window.GedouStoryFlags,tier,stance(),result);if(!next||!gate.save(localStorage,next))return null;
  state.flags=next.flags;return {ok:true,saved:true};
 }};
}
function resumeSavedRevisit(){
 if(trialMode||draftMode||authorMode||!state?.revisitLocation||state.complete)return false;
 const loc=state.revisitLocation,place=revisitPlaces().find(p=>p.c===loc.c&&p.i===loc.i&&p.name===loc.name);
 if(!place||place.name===missionDestination()?.name)return false;
 travelReturn='story';visitField(place);return true;
}
function visitField(place){
 if(!place||(!(trialMode&&jessicaDemoTier===4&&place.name==='ラボ裏')&&!revisitPlaces().some(p=>p.name===place.name&&p.c===place.c&&p.i===place.i))||place.name===missionDestination()?.name)return;
 revisitMode=true;clear('play');art.hidden=true;document.querySelector('main').hidden=true;$('game').hidden=false;
 $('exit').textContent='元の場面へ';$('travel-field').textContent='ワールドマップ';$('travel-field').hidden=false;
 if(place.name==='中庭')$('travel-field').after(archiveEntry('archive-field-entry'));
 const f=document.createElement('iframe'),action=$('act'),h=$('hint');f.title=place.label+'・自由探索';f.allowFullscreen=true;f.allow='autoplay; fullscreen';
 action.hidden=true;h.textContent=place.label+'　読込中…';let ready=false,watch;
 const revisitContext=currentRevisitContext();
 if(trialMode&&jessicaDemoTier===4){revisitContext.c=7;revisitContext.hero='メイジ';revisitContext.roster=['メイジ'];revisitContext.mageStanceLearned=true;}
 const bridge={revisit:true,fieldSaveAllowed:false,authorFields:authorRuntime?.data.fields,patzeCoreTransplanted:patzeCoreTransplanted(data,state),nayutaKanzashi:nayutaHasKanzashi(data,state),event:[place.name,revisitContext?.hero||'メイジ',place.event[2],'自由探索'],c:place.c,i:place.i,point:0,slot:'revisit-'+state.slot,allowedNPCs:place.name==='ラボ裏'?['ジェシカ']:window.GedouTravel.availableActors(state,data).filter(n=>n!=='レイン'),playerNameHidden:beforeMageNaming(data[state.c],state.i),objectDialogue:()=>'',reached:()=>{},done:()=>{if(window.shakudo===bridge){if(trialMode&&jessicaDemoTier===4)trialMenu();else travelMenu();}},
 ...(revisitContext?{revisitContext,playerNameHidden:revisitContext.playerNameHidden,playerDisplayName:revisitContext.playerDisplayName,lostParty:revisitContext.lostParty,burnedChoices:revisitContext.burnedChoices,mageStanceLearned:revisitContext.mageStanceLearned,nayutaTrained:revisitContext.nayutaTrained,patzeCoreTransplanted:revisitContext.patzeCoreTransplanted,nayutaKanzashi:revisitContext.nayutaKanzashi}:{}),
 fail(reason){if(window.shakudo!==bridge||ready)return;clearTimeout(watch);h.textContent='読み込み失敗：'+String(reason).slice(0,100);action.hidden=false;action.textContent='再読込';action.onclick=()=>visitField(place);},
 hint(msg,ok,label){if(window.shakudo!==bridge)return;ready=true;clearTimeout(watch);h.textContent=place.label+'　'+msg;action.hidden=!ok;action.textContent=label||'A 話す';action.onclick=()=>{bridge.act?.();f.focus();};}};
 const packed=state.revisitLocation;
 const formalRevisit=!trialMode&&!draftMode&&!authorMode&&!preview&&!!state.slot&&(fullRun||rainRoute)&&!state.complete;
 manualFieldAllowed=formalRevisit;
 Object.assign(bridge,{fieldSaveAllowed:formalRevisit,openToriiSave:request=>openToriiSave(bridge,request),revisitResume:packed?.c===place.c&&packed?.i===place.i&&packed?.name===place.name?packed:null});
 if(bridge.revisitContext?.roster?.includes(bridge.revisitResume?.hero)){bridge.revisitContext.hero=bridge.revisitResume.hero;bridge.event[1]=bridge.revisitResume.hero;}
 Object.assign(bridge,bountyBridge(bridge,bridge.event,place.c,!trialMode&&!draftMode&&!authorMode&&!rainRoute&&!!state.slot));
 // Revisit rewards use the same map/enemy stamp as its original story visit. Save EXP, mastery, business income and first-time bounty in one canonical transaction.
 Object.assign(bridge,{rpgProgressEnabled:formalRevisit,growth:revisitContext.growth,inventory:revisitContext.inventory,saveSessionCurrent:()=>!formalRevisit||gate.sessionCurrent(localStorage),commitRevisitDefeat(id,hero,exp,uses,isBounty){
  if(!formalRevisit||trialMode||draftMode||authorMode||preview||!revisitMode||window.shakudo!==bridge||!gate.sessionCurrent(localStorage)||!state||!revisitContext.roster.includes(hero)||typeof id!=='string'||!id||id.length>100||!Number.isInteger(exp)||exp<0||exp>20)return null;
  const rec=gate.record(localStorage),current=rainRoute?rec.rainProgress:rec.progress;
  if(!current||current.slot!==state.slot||current.c!==state.c||current.i!==state.i||current.point!==state.point)return null;
  const growth=window.GedouRpgGrowth,inventory=window.GedouInventory,api=window.GedouBounties;
  const stamp=place.c+':'+place.i+':'+place.name+':'+id;
  const previous=growth.read(localStorage,state.slot,growth.merge(current.growth,state.growth));
  let stock=inventory.normalize(current.inventory),flags=current.flags,bounty=null;
  if(isBounty){
   if(!bridge.bountyActive)return null;
   const contract=api.byId(id);if(!contract||contract.sparOnly)return null;
   const claim=api.claim({...state,flags,inventory:stock},id,place.name,place.c,window.GedouStoryFlags,inventory,hero);if(!claim)return null;
   stock=claim.inventory;flags=claim.flags;exp=contract.xp;
   bounty={ok:true,earned:claim.earned,skillName:contract.skillName||null};
  }
  const result=exp>0?growth.apply(previous,stamp,[hero],exp,uses):{data:previous,awarded:0,changes:[]};
  let earned=0;if(result.awarded){const money=inventory.reward(stock,'field:'+stamp,result.awarded);if(money.ok){stock=money.data;earned=money.earned;}}
  if(!result.awarded&&!bounty)return {data:previous,awarded:0,changes:[],earned:0,bounty:null};
  const next={...state,growth:result.data,inventory:stock,flags};
  if(!(rainRoute?gate.saveRain(localStorage,next):gate.save(localStorage,next)))return null;
  state.growth=bridge.growth=revisitContext.growth=result.data;state.inventory=bridge.inventory=revisitContext.inventory=stock;state.flags=revisitContext.flags=flags;
  if(bounty)bridge.bountySkills=api.skills(flags);
  if(gate.sessionCurrent(localStorage))growth.write(localStorage,state.slot,result.data);
  return {...result,earned,bounty};
 }});
 Object.assign(bridge,jessicaTrainingBridge(bridge,!trialMode&&!draftMode&&!authorMode&&!rainRoute&&!!state.slot));
 watch=setTimeout(()=>bridge.fail('読込時間超過'),15000);f.addEventListener('error',()=>bridge.fail('通信エラー'));gameDirector.open({kind:'field',chapter:place.c,event:bridge.event,revisit:true},f,bridge);
}
// The kanzashi is a story costume, derived from the gift event rather than a save flag.
function nayutaHasKanzashi(chapters, progress){
 if(!progress||!Number.isInteger(progress.c)||progress.c<7)return false;
 if(progress.c>7)return true;
 const rows=chapters[7]?.events||[];
 const awarded=rows.findIndex(row=>row.includes('ロザは何度も射的に挑戦した。')&&/簪|かんざし/.test(row)&&row.includes('手に入れた'));
 const callback=rows.findIndex(row=>row==='時系列｜夏祭りの後　／　居住区');
 const acquire=awarded>=0?awarded:callback;
 return acquire>=0&&progress.i>=acquire;
}
function nayutaTrainingComplete(chapters,progress){
 const chapter=chapters[11];
 const returned=chapter?.events?.findIndex(row=>row==='地上｜修行へ出ていた那由多が、戦線に戻った。')??-1;
 return returned>=0&&!!progress&&(progress.c>11||(progress.c===11&&progress.i>returned));
}
// The agreement is a separate, non-clear ending, never a battle defeat or a route unlock.
let badEndingBonesImage=null,badEndingClothedBonesImage=null,badEndingMageImage=null,badEndingRainChairImage=null,badEndingFloorBodiesImage=null,badEndingConfrontationImage=null;
function warmBadEndingConfrontation(retry=false){if(!badEndingConfrontationImage||retry){const im=new Image();im.decoding='async';const url=new URL('../v2.1/story-assets/algenon-bad-ending-henchman-echo-1231.png',document.baseURI);if(retry)url.searchParams.set('retry',String(Date.now()));im.src=url.href;badEndingConfrontationImage=im;}return badEndingConfrontationImage;}
function warmBadEndingFloorBodies(retry=false){if(!badEndingFloorBodiesImage||retry){const im=new Image();im.decoding='async';const url=new URL('../v2.1/story-assets/algenon-bad-ending-floor-bodies-1230.png',document.baseURI);if(retry)url.searchParams.set('retry',String(Date.now()));im.src=url.href;badEndingFloorBodiesImage=im;}return badEndingFloorBodiesImage;}
function warmBadEndingRainChair(retry=false){if(!badEndingRainChairImage||retry){const im=new Image();im.decoding='async';const url=new URL('../v2.1/story-assets/algenon-bad-ending-rain-chair-1229.webp',document.baseURI);if(retry)url.searchParams.set('retry',String(Date.now()));im.src=url.href;badEndingRainChairImage=im;}return badEndingRainChairImage;}
function warmBadEndingClothedBones(retry=false){if(!badEndingClothedBonesImage||retry){const im=new Image();im.decoding='async';const url=new URL('../v2.1/story-assets/algenon-bad-ending-clothed-bones-1229.webp',document.baseURI);if(retry)url.searchParams.set('retry',String(Date.now()));im.src=url.href;badEndingClothedBonesImage=im;}return badEndingClothedBonesImage;}
function warmBadEndingMage(retry=false){if(!badEndingMageImage||retry){const im=new Image();im.decoding='async';const url=new URL('../v2.1/story-assets/algenon-bad-ending-mage-1229.webp',document.baseURI);if(retry)url.searchParams.set('retry',String(Date.now()));im.src=url.href;badEndingMageImage=im;}return badEndingMageImage;}
function warmBadEndingBones(retry=false){
 if(!badEndingBonesImage||retry){const im=new Image();im.decoding='async';const url=new URL('../v2.1/story-assets/algenon-bad-ending-bones-1228.webp',document.baseURI);if(retry)url.searchParams.set('retry',String(Date.now()));im.src=url.href;badEndingBonesImage=im;}
 warmBadEndingClothedBones(retry);warmBadEndingMage(retry);warmBadEndingRainChair(retry);warmBadEndingFloorBodies(retry);warmBadEndingConfrontation(retry);
 return badEndingBonesImage;
}
const badEndingBonesReady=im=>im?.naturalWidth===1152&&im?.naturalHeight===384;
function showAlgenonOfferEnding(){
 badEndingWindEnabled=true;clear('bad-ending');finishRainMusic();art.hidden=true;
 const main=document.querySelector('main');main.inert=true;
 const ending=document.createElement('section');ending.id='algenon-offer-ending';ending.setAttribute('role','dialog');ending.setAttribute('aria-modal','true');ending.setAttribute('aria-label','アルゲノンの誘いを受けた結末');
 const screen=document.createElement('div');screen.className='offer-ending-screen';
 const picture=document.createElement('canvas');picture.width=960;picture.height=540;picture.setAttribute('role','img');screen.append(picture);
 const message=document.createElement('div');message.className='offer-ending-message';
 const face=document.createElement('div');face.className='offer-ending-face';face.hidden=true;
 const copy=document.createElement('div'),speakerNode=document.createElement('h2'),say=document.createElement('p');copy.className='offer-ending-copy';copy.append(speakerNode,say);
 message.append(face,copy);
 const next=document.createElement('button');next.className='gold offer-ending-next';next.type='button';next.textContent='次へ　›';
 const endLabel=document.createElement('strong');endLabel.className='offer-ending-end';endLabel.textContent='END';endLabel.hidden=true;
 ending.append(screen,message,endLabel,next);document.body.append(ending);
 const ctx=picture.getContext('2d'),W=960,H=540,reduced=puppetMotion.matches;
 let bonesAtlas=warmBadEndingBones(),clothedBonesAtlas=warmBadEndingClothedBones(),mageAtlas=warmBadEndingMage(),rainChairArt=warmBadEndingRainChair(),floorBodiesArt=warmBadEndingFloorBodies(),confrontationArt=warmBadEndingConfrontation();
 let floorBodyBounds=null;
 const beats=[
  {scene:'extinction',ms:2200,alt:'元の世界の仲間たちの姿が消えていく'},
  {scene:'extinction',narration:true,line:'彼らが生きた歴史は、はじめから無かったかのように消えた。\nもう一つの世界だけが、その先に続いた。',alt:'仲間たちが消えた世界'},
  {scene:'chair',ms:2300,alt:'メイジがただ一人、大きな椅子に座っている'},
  {scene:'confrontation',who:'住民',line:'うわぁぁッ！　「災厄の懐刀」が来たぞ！！',alt:'逃げる母子を左に、銀色の兜の守備兵と機械兵が中央に並び、右から迫る災厄の懐刀メイジに立ち塞がる。'},
  {scene:'confrontation',who:'守備兵',line:'子ども達を避難させろ！',continuation:true,alt:'銀色の兜の守備兵と機械兵がメイジを阻み、後方で大人たちが子どもを安全な場所へ誘導する。'},
  {scene:'court',ms:2300,alt:'血に染まったメイジがアルゲノンに跪き、敵のヘルメットと機械の頭部を捧げる'},
  {scene:'nameless',ms:2300,alt:'メイジの後ろに並ぶネームレス'},
  {scene:'mansion',who:'メイジ',line:'ただいま。',alt:'血に染まったメイジが屋敷へ戻る'},
  {scene:'mansion',who:'一同',line:'おかえりなさいませ！',alt:'屋敷の複製たちが一斉に迎える'} ,
  {scene:'mansion',who:'メイジ',line:'レイン……',alt:'メイジの屋敷。レイン、ロザ、那由多、パッツェがいる'},
  {scene:'mansion',who:'レイン',line:'メイジ様、どうかなさいましたか',alt:'メイジに従うレインの複製'},
  {scene:'mansion',who:'メイジ',line:'……なんでもない、なんでもないんだ',alt:'屋敷の仲間たちとメイジ'},
  {scene:'duplicates',ms:2600,alt:'同じ姿のレインが三人、ロザが二人。メイジの隣の椅子には力なく傾いたレインの複製。手前に倒れた二人と衣服を着た白骨が混じる大量の白骨'},
  {scene:'duplicates',who:'メイジ',line:'また壊れてしまった……アルゲノン様に複製してもらわないとな……',alt:'レインとロザの複製が倒れ、白骨が散らばっている'},
  {scene:'iris',who:'メイジ',line:'……私は幸せだ。そうだろう？',slow:true,alt:'暗い部屋、丸く残った光に照らされたメイジ'},
  {scene:'end',alt:'END'}
 ];
 let index=0,t0=performance.now(),timer=0,raf=0,closed=false,faceToken=0,irisClosingAt=null;
 const mageBadArtReady=im=>im?.naturalWidth===640&&im?.naturalHeight===340;
 const rainChairReady=im=>im?.naturalWidth===320&&im?.naturalHeight===340;
 const floorBodiesReady=im=>im?.naturalWidth>=600&&im?.naturalHeight>=200;
 const confrontationReady=im=>im?.naturalWidth>=900&&im?.naturalHeight>=520;
 const requiredBadArt=beat=>{let list=[];if(beat.scene==='confrontation')list.push({im:confrontationArt,ready:confrontationReady});if(['chair','court','nameless','mansion','duplicates','iris'].includes(beat.scene))list.push({im:mageAtlas,ready:mageBadArtReady});if(beat.scene==='duplicates')list.push({im:bonesAtlas,ready:badEndingBonesReady},{im:clothedBonesAtlas,ready:badEndingBonesReady},{im:rainChairArt,ready:rainChairReady},{im:floorBodiesArt,ready:floorBodiesReady});return list;};
 const assetNames=['メイジ','レイン','ロザ','那由多','パッツェ','ジェシカ','タチバナ','アンジェ','アルゲノン','ネームレス'];
 const actorArt=new Map(),fallback=new Map();const off=document.createElement('canvas');off.width=320;off.height=340;const octx=off.getContext('2d');
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
 // Keep the canonical art unchanged; a restrained, local costume stain pass on cheek and gauntlets.
 function mageCostumeStains(target,kneeling=false){
  const specks=kneeling?[[167,146,2.3,1.25,-.3],[170,148,1.05,.75,.2],[174,144,.9,.7,0],[135,228,3.5,1.6,-.5],[141,232,1.8,1.0,.4],[169,234,3.2,1.7,-.2],[177,236,1.65,.9,.2]]:[[151,116,2.4,1.35,-.35],[156,119,1.0,.8,.4],[149,121,.85,.7,0],[104,214,3.1,1.8,.55],[109,219,1.5,1.1,-.4],[191,216,3.2,1.7,-.25],[195,220,1.2,.9,.1]];
  target.save();for(const [i,[x,y,rx,ry,angle]] of specks.entries()){target.fillStyle=i%3===1?'#592727c7':'#762a2bd9';target.beginPath();target.ellipse(x,y,rx,ry,angle,0,Math.PI*2);target.fill();}target.restore();
 }
 function getActor(n){
  if(actorArt.has(n))return actorArt.get(n);
  octx.clearRect(0,0,320,340);
  if(n==='メイジ'){
   if(!mageBadArtReady(mageAtlas))return null;
   octx.imageSmoothingEnabled=true;octx.drawImage(mageAtlas,0,0,320,340,0,0,320,340);mageCostumeStains(octx);
   const im=document.createElement('canvas');im.width=320;im.height=340;im.getContext('2d').drawImage(off,0,0);actorArt.set(n,im);return im;
  }
  if(window.GedouDedicatedDialogueCast?.draw(octx,n,160,319,234,285,{chapter:13,reduced:true,time:0,neutralPreview:true,nayutaKanzashi:true})){
   if(n==='パッツェ'){const px=octx.getImageData(0,0,320,340).data;let visible=false;for(let i=3;i<px.length;i+=4)if(px[i]>32){visible=true;break;}if(!visible)return null;}
   const im=document.createElement('canvas');im.width=320;im.height=340;im.getContext('2d').drawImage(off,0,0);actorArt.set(n,im);return im;
  }
  if(!window.GedouDedicatedDialogueCast?.hasCanonical(n)&&!fallback.has(n)){const im=new Image();im.src=gameDirector.assets.standing(n,'neutral');fallback.set(n,im);}return null;
 }
 assetNames.forEach(getActor);
 function grad(x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(([i,c])=>g.addColorStop(i,c));return g;}
 function fill(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
 function poly(points,color){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=color;ctx.fill();}
 function oval(x,y,rx,ry,color){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
 function stroke(points,color,width=1){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
 function shade(x,y,rx,ry,a=.48){oval(x,y,rx,ry,'rgba(0,0,0,'+a+')');}
 function figure(n,x,y,h,{flip=1,alpha=1,down=false,shadow=true,sit=false,kneel=false}={}){
  if(n==='メイジ'&&kneel){if(!mageBadArtReady(mageAtlas))return;const k=h/285;if(shadow)shade(x,y+3,h*.31,h*.04,.52*alpha);ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(flip,1);ctx.imageSmoothingEnabled=true;ctx.drawImage(mageAtlas,320,0,320,340,-160*k,-319*k,320*k,340*k);ctx.translate(-160*k,-319*k);ctx.scale(k,k);mageCostumeStains(ctx,true);ctx.restore();return;}
  const im=getActor(n),fb=fallback.get(n);if(!im&&!(fb?.complete&&fb.naturalWidth))return;
  if(shadow)shade(x,y+3,h*(down?.40:.25),h*.046,.52*alpha);
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(flip,1);ctx.imageSmoothingEnabled=true;
  if(down){ctx.translate(0,-h*.13);ctx.rotate(-Math.PI/2);ctx.translate(0,h*.5);}
  if(im){
   const k=h/285;
   if(sit){
    // Keep the original head, scarf, torso and armor; the seated legs meet the chair.
    const top=28,cut=235;ctx.drawImage(im,0,top,320,cut-top,-160*k,-h*.81,320*k,(cut-top)*k);
    ctx.drawImage(im,0,cut,320,105,-160*k,-h*.17,320*k,105*k*.56);
   }else ctx.drawImage(im,-160*k,-319*k,320*k,340*k);
  }else{let w=h*fb.naturalWidth/fb.naturalHeight;ctx.drawImage(fb,-w/2,-h,w,h);}
  ctx.restore();
 }
 // These two discarded replicas have dedicated lying poses, not rotated living bodies.
 function floorReplica(n,x,feet,width,alpha){
  if(!floorBodiesReady(floorBodiesArt))return;
  if(!floorBodyBounds){
   const iw=floorBodiesArt.naturalWidth,ih=floorBodiesArt.naturalHeight,scan=document.createElement('canvas');
   scan.width=iw;scan.height=ih;const sc=scan.getContext('2d',{willReadFrequently:true});sc.drawImage(floorBodiesArt,0,0);
   const rgba=sc.getImageData(0,0,iw,ih).data;
   floorBodyBounds=Array.from({length:2},(_,i)=>{
    const x0=Math.round(i*iw/2),x1=Math.round((i+1)*iw/2);let l=x1,r=x0,top=ih,bottom=0;
    for(let y=0;y<ih;y++)for(let x=x0;x<x1;x++)if(rgba[(y*iw+x)*4+3]>64){l=Math.min(l,x);r=Math.max(r,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
    return l<=r&&top<=bottom?{x:l,y:top,w:r-l+1,h:bottom-top+1}:{x:x0,y:0,w:x1-x0,h:ih};
   });
  }
  const r=floorBodyBounds[n==='レイン'?0:1];if(!r)return;
  const k=width/r.w,height=r.h*k;
  shade(x,feet-5,width*.46,height*.18,.48*alpha);
  ctx.save();ctx.globalAlpha=alpha;ctx.imageSmoothingEnabled=true;ctx.filter='saturate(.72) brightness(.90)';ctx.drawImage(floorBodiesArt,r.x,r.y,r.w,r.h,x-width/2,feet-height,width,height);ctx.restore();
 }
 function floor(horizon,theme){
  const warm=theme==='mansion',cold=theme==='court';
  fill(0,horizon,W,H-horizon,grad(0,horizon,0,H,[[0,warm?'#41342d':cold?'#252031':'#20202a'],[1,warm?'#141018':'#080a10']]));
  for(let i=-8;i<=8;i++)stroke([[480+i*36,horizon],[480+i*150,H]],warm?'#83705c44':'#80768730',2);
  for(let i=1;i<=7;i++){const q=(i/7)**1.75,y=horizon+q*(H-horizon);stroke([[0,y],[W,y]],warm?'#8b745348':'#7a778933',2);}
 }
 function palace(theme){
  const warm=theme==='mansion',court=theme==='court',wall=warm?'#4b3936':court?'#262337':'#25242c',edge=warm?'#6a5144':'#444253';
  fill(0,0,W,H,grad(0,0,0,H,[[0,'#080914'],[.55,wall],[1,'#121016']]));
  const horizon=warm?331:323;floor(horizon,theme);
  for(let j=0;j<5;j++){
   const x=74+j*205;const ww=140;
   ctx.beginPath();ctx.moveTo(x,319);ctx.lineTo(x,111);ctx.quadraticCurveTo(x+ww/2,-4,x+ww,111);ctx.lineTo(x+ww,319);ctx.closePath();
   ctx.fillStyle=warm?grad(x,55,x+ww,319,[[0,'#1b1c2b'],[.75,'#30343c'],[1,'#181c26']]):grad(x,30,x+ww,319,[[0,'#12111f'],[.65,'#201d2a'],[1,'#090a10']]);ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=8;ctx.stroke();
   if(warm){stroke([[x+ww/2,63],[x+ww/2,308]],'#b0925e50',4);stroke([[x,181],[x+ww,181]],'#b0925e50',4);}
  }
  for(const x of [18,233,437,642,847]){
   fill(x,0,34,329,grad(x,0,x+34,0,[[0,'#110e17'],[.45,edge],[1,'#16131e']]));
   fill(x-6,310,46,19,warm?'#594234':'#323041');
  }
  if(warm){
   for(const x of [250,705]){fill(x-12,115,24,60,'#473829');oval(x,111,7,12,'#f6d6a4');const g=ctx.createRadialGradient(x,110,2,x,110,125);g.addColorStop(0,'#f8cb8c36');g.addColorStop(1,'#e4a65800');fill(x-125,-15,250,250,g);}
   poly([[395,331],[560,331],[760,540],[191,540]],'#542e3a');stroke([[395,331],[191,540]],'#97734d',4);stroke([[560,331],[760,540]],'#97734d',4);
  }else if(court){
   poly([[425,322],[535,322],[727,540],[229,540]],'#372341');stroke([[425,322],[229,540]],'#82658b',3);stroke([[535,322],[727,540]],'#82658b',3);
  }
  const vignette=ctx.createRadialGradient(480,260,120,480,260,560);vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#03030baa');fill(0,0,W,H,vignette);
 }
 function chair(x,feet,h,occupant='メイジ'){
  const left=x-100,y=feet-h-27;
  fill(left+18,y+12,164,h-20,grad(left,y,left+200,y,[[0,'#23191c'],[.45,'#704d45'],[1,'#271c26']]));
  ctx.beginPath();ctx.moveTo(left+12,feet-72);ctx.lineTo(left+12,y+65);ctx.quadraticCurveTo(x,y-20,left+188,y+65);ctx.lineTo(left+188,feet-72);ctx.closePath();ctx.fillStyle='#32252d';ctx.fill();ctx.strokeStyle='#94775c';ctx.lineWidth=7;ctx.stroke();
  fill(left+6,feet-78,188,24,'#76534a');fill(left+17,feet-54,22,50,'#33212a');fill(left+161,feet-54,22,50,'#33212a');
  if(occupant==='rain-kept'){if(rainChairReady(rainChairArt)){const k=h/285;ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(rainChairArt,x-160*k,feet-12-319*k,320*k,340*k);ctx.restore();}}
  else figure('メイジ',x,feet-12,h,{sit:true,shadow:false});
  fill(left+3,feet-89,40,13,'#88644c');fill(left+157,feet-89,40,13,'#88644c');fill(left+22,feet-76,13,40,'#4b3230');fill(left+165,feet-76,13,40,'#4b3230');
 }
 // Six hand-painted realistic remains; draw at floor depth instead of stick-figure symbols.
 function bonesArt(tile,x,y,width,angle,flip,alpha=1,fragment=null,clothed=false){
  const atlas=clothed?clothedBonesAtlas:bonesAtlas;if(!badEndingBonesReady(atlas))return;
  const sx=(tile%3)*384+(fragment?.[0]??0),sy=Math.floor(tile/3)*192+(fragment?.[1]??0),sw=fragment?.[2]??384,sh=fragment?.[3]??192;
  const height=width*sh/sw;
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(flip,1);
  ctx.globalAlpha=.94*alpha;ctx.imageSmoothingEnabled=true;
  ctx.drawImage(atlas,sx,sy,sw,sh,-width/2,-height/2,width,height);
  ctx.restore();
 }
 const floorRemains=(()=>{
  const items=[];
  // All 24 complete remains are roughly character-sized, with smaller distant bodies.
  const wornClothes=new Map([[1,0],[4,2],[6,1],[9,3],[12,0],[15,2],[17,4],[19,1],[22,5]]);
  for(let i=0;i<24;i++){
   const row=Math.floor(i/8),col=i%8,depth=row/2,jitter=(i*73%39)-19;
   items.push({tile:wornClothes.has(i)?wornClothes.get(i):(i*7+row)%4,clothed:wornClothes.has(i),x:24+col*133+(row%2?34:0)+jitter,y:376+row*67+(i*19%23)-11,
     width:(166+depth*58)*(0.95+(i%3)*.045),angle:((i*11)%17-8)*.041,flip:i%3===0?-1:1});
  }
  // A mixture of heaps and loose long bones fills the gaps without cloning a single skull shape.
  for(let i=0;i<54;i++){
   const x=8+((i*139+51)%944),y=360+((i*67+17)%178),depth=(y-360)/178,pile=i%3===0;
   items.push({tile:pile?4+(i%2):3,x,y,width:pile?72+depth*35:42+depth*23,angle:((i*23)%31-15)*.06,flip:i%2?-1:1,
     fragment:pile?null:i%2?[49,25,181,48]:[45,139,182,47]});
  }
  return items.sort((a,b)=>a.y-b.y);
 })();
 function paintBonesFloor(alpha){
  for(const r of floorRemains)bonesArt(r.tile,r.x,r.y,r.width,r.angle,r.flip,alpha,r.fragment,r.clothed);
 }
 function paint(now){
  if(closed||!ending.isConnected)return;
  const beat=beats[index],t=now-t0;ctx.clearRect(0,0,W,H);
  const missing=requiredBadArt(beat).filter(a=>!a.ready(a.im));if(missing.length){fill(0,0,W,H,'#08090e');ctx.fillStyle='#d4d0c9';ctx.font='20px sans-serif';ctx.textAlign='center';ctx.fillText(missing.every(a=>a.im.complete)?'画像を読み込めませんでした。':'画像を読み込み中…',W/2,H/2);raf=requestAnimationFrame(paint);return;}
  if(beat.scene==='extinction'){
   fill(0,0,W,H,grad(0,0,0,H,[[0,'#151d29'],[1,'#05060a']]));
   const list=['ジェシカ','タチバナ','パッツェ','レイン','ロザ','那由多','アンジェ'];
   list.forEach((n,i)=>{const a=beat.narration?0:reduced?.52:1-clamp((t-350-i*125)/850);figure(n,115+i*121,410,172,{alpha:a,shadow:false});});
  }else if(beat.scene==='chair'){
   palace('chair');chair(480,469,290);
  }else if(beat.scene==='confrontation'){
   const iw=confrontationArt.naturalWidth,ih=confrontationArt.naturalHeight,k=Math.max(W/iw,H/ih),sw=W/k,sh=H/k;
   ctx.imageSmoothingEnabled=true;ctx.drawImage(confrontationArt,(iw-sw)/2,(ih-sh)/2,sw,sh,0,0,W,H);
  }else if(beat.scene==='court'){
   palace('court');figure('メイジ',341,434,263,{kneel:true});figure('アルゲノン',586,412,300); 
  }else if(beat.scene==='nameless'){
   palace('court');[180,300,420,540,660,780].forEach((x,i)=>figure('ネームレス',x,366+(i%2)*14,203,{alpha:.82}));figure('メイジ',480,483,285);
  }else if(beat.scene==='mansion'){
   palace('mansion');chair(180,466,239);
   figure('レイン',385,444,252);figure('ロザ',550,445,253);figure('那由多',694,444,204);figure('パッツェ',828,446,202);
  }else if(beat.scene==='duplicates'){
   palace('mansion');fill(0,0,W,H,'#07081338');
   // Exactly three standing Rain replicas and two standing Roza replicas.
   [65,144,223].forEach(x=>figure('レイン',x,355,152,{alpha:.93}));
   [776,865].forEach(x=>figure('ロザ',x,355,156,{alpha:.93}));
   // The treasured dead replica sits in a matching chair beside Mage, not among the discarded remains.
   chair(380,397,240);chair(600,397,240,'rain-kept');
   // Floor reveal: duplicates remain in the background while broken ones lie in front.
   const a=reduced?1:clamp((t-120)/850),floorAlpha=beat.who?1:a;
   ctx.save();ctx.globalAlpha=floorAlpha;
   paintBonesFloor(floorAlpha);
   floorReplica('レイン',275,507,235,floorAlpha);floorReplica('ロザ',690,491,239,floorAlpha);
   ctx.restore();
  }else if(beat.scene==='iris'){
   // Old-film iris: focus on the lonely actor and close to dark, without replacing his artwork.
   fill(0,0,W,H,'#030306');
   const cx=480,cy=247,opening=reduced?1:clamp(t/750),closing=irisClosingAt===null?0:clamp((now-irisClosingAt)/650);
   const radius=(720*(1-opening)+158*opening)*(1-closing);
   if(radius>0){
    ctx.save();ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.clip();
    palace('chair');fill(0,0,W,H,'#0000009a');
    const light=ctx.createRadialGradient(cx,cy,15,cx,cy,240);light.addColorStop(0,'#7e68752a');light.addColorStop(1,'#11101900');fill(0,0,W,H,light);
    figure('メイジ',480,427,318,{shadow:true});
    ctx.restore();
   }
  }else fill(0,0,W,H,'#050507');
  if(!reduced&&!beat.continuation&&beat.scene!=='extinction'&&beat.scene!=='end'&&beat.scene!=='iris'){const a=1-clamp(t/380);if(a>0)fill(0,0,W,H,'rgba(3,3,7,'+a+')');}
  raf=requestAnimationFrame(paint);
 }
 function update(){
  if(closed)return;clearTimeout(timer);const beat=beats[index];t0=performance.now();
  ending.dataset.scene=beat.scene;ending.dataset.beat=String(index);picture.setAttribute('aria-label',beat.alt);
  message.hidden=!(beat.who||beat.narration);speakerNode.hidden=!beat.who;endLabel.hidden=beat.scene!=='end';screen.hidden=beat.scene==='end';
  next.textContent=beat.scene==='end'?(trialMode?'試遊一覧':'表題へ'):'次へ　›';next.disabled=!!beat.slow;next.onclick=advance;
  const token=++faceToken;face.replaceChildren();face.hidden=true;
  const missing=requiredBadArt(beat).filter(a=>!a.ready(a.im));
  if(missing.length){
   message.hidden=true;next.disabled=true;
   const pending=missing.filter(a=>!a.im.complete);
   if(!pending.length){next.disabled=false;next.textContent='画像を再読み込み';next.onclick=()=>{bonesAtlas=warmBadEndingBones(true);clothedBonesAtlas=warmBadEndingClothedBones();mageAtlas=warmBadEndingMage();rainChairArt=warmBadEndingRainChair();floorBodiesArt=warmBadEndingFloorBodies();confrontationArt=warmBadEndingConfrontation();floorBodyBounds=null;actorArt.delete('メイジ');update();};}
   else{const resume=()=>{if(!closed&&token===faceToken)update();};for(const a of pending){a.im.addEventListener('load',resume,{once:true});a.im.addEventListener('error',resume,{once:true});}}
   return;
  }
  if(beat.narration){say.textContent=beat.line;}
  if(beat.who){
   speakerNode.textContent=beat.who;say.textContent=beat.slow?'':beat.line;
   if(beat.slow){
    const glyphs=Array.from(beat.line);let j=0;
    const type=()=>{if(closed||token!==faceToken)return;if(j<glyphs.length){const ch=glyphs[j++];say.textContent+=ch;timer=setTimeout(type,/[…。？]/.test(ch)?260:125);}else{next.disabled=false;timer=setTimeout(()=>{if(closed||token!==faceToken)return;irisClosingAt=performance.now();next.disabled=true;timer=setTimeout(advance,650);},1500);}};
    timer=setTimeout(type,420);
   }
   const spec=beat.scene==='iris'||beat.scene==='confrontation'||beat.who==='一同'?null:gameDirector.dialogue.character(beat.who,'neutral','face',{chapter:13,rainCool:true});
   if(spec){const pic=makeFaceImage(spec,beat.who);pic.onload=()=>{if(token!==faceToken||closed)return;face.replaceChildren(pic);face.hidden=false;};if(pic.complete&&pic.naturalWidth)pic.onload();}
  }
  if(beat.ms)timer=setTimeout(advance,beat.ms);
 }
 function advance(){
  if(closed)return;clearTimeout(timer);
  if(index<beats.length-1){index++;update();return;}
  closed=true;cancelAnimationFrame(raf);ending.remove();main.inert=false;
  if(trialMode)trialMenu();else rainTitle();
 }
 next.onclick=advance;update();raf=requestAnimationFrame(paint);next.focus({preventScroll:true});
}

// D41: voluntary surrender is an alternate ending, never a normal clear.
// No save mutation; the last valid checkpoint (including final-burn retry state) remains intact.
// This movie belongs exclusively to the Mage route's post-defeat abandon action.
// The normal battle defeat, Algenon's opening offer and Rain's defeat are untouched.
function showMageExtinctionMovie(){
 badEndingWindEnabled=false;clear('bad-ending');finishRainMusic();
 defeatMovieCleanup?.();
 const main=document.querySelector('main');main.inert=true;
 const overlay=document.createElement('section');overlay.id='mage-extinction-movie';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','滅び巡り');
 overlay.style.cssText='position:fixed;inset:0;z-index:3000;display:grid;grid-template-rows:minmax(0,1fr) auto;place-items:stretch;gap:8px;padding:8px max(8px,env(safe-area-inset-left)) max(8px,env(safe-area-inset-bottom));box-sizing:border-box;background:#050506;color:#eee';
 const view=document.createElement('div');view.style.cssText='position:relative;min-height:0;display:grid;place-items:center;overflow:hidden';
 const video=document.createElement('video');video.id='mage-extinction-video';video.playsInline=true;video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');video.setAttribute('disableRemotePlayback','');video.disablePictureInPicture=true;
 video.preload='auto';video.muted=!audible;video.defaultMuted=!audible;video.style.cssText='display:block;width:100%;height:100%;object-fit:contain;background:#050506';
 const status=document.createElement('span');status.setAttribute('role','status');status.textContent='映像を読み込み中…';status.style.cssText='position:absolute;inset:auto 0 12px;text-align:center;color:#e6e6e6;text-shadow:0 2px 5px #000;pointer-events:none';
 const nav=document.createElement('div');nav.style.cssText='display:flex;justify-content:flex-end;gap:12px;align-items:center';
 const replay=document.createElement('button');replay.type='button';replay.textContent='映像を再生';replay.style.minHeight='44px';replay.hidden=true;
 const skip=compactSceneSkip(document.createElement('button'));skip.type='button';
 const path=new URL('./story-assets/algenon-surrender-extinction-hilda-canon-0102.mp4',location.href).href;
 let done=false,watchdog=0,lastTime=0;
 const cleanup=()=>{if(done)return;done=true;clearTimeout(watchdog);video.pause();video.removeAttribute('src');video.load();overlay.remove();window.removeEventListener('pagehide',cleanup);if(defeatMovieCleanup===cleanup)defeatMovieCleanup=null;};
 const finish=()=>{if(done)return;cleanup();showFinalDefeatEnding('mage',true);};
 defeatMovieCleanup=cleanup;window.addEventListener('pagehide',cleanup,{once:true});
 const waiting=text=>{if(done)return;status.textContent=text;replay.hidden=false;};
 function arm(){clearTimeout(watchdog);watchdog=setTimeout(()=>{if(!done&&!video.ended)waiting('映像の読み込みが止まりました。再生・再読み込みをお試しください。');},12000);}
 const play=()=>{if(done)return;replay.hidden=true;status.textContent='映像を読み込み中…';if(video.error||!video.getAttribute('src')){video.src=path;video.load();}arm();try{Promise.resolve(video.play()).catch(()=>waiting('タップして映像を再生できます。'));}catch{waiting('タップして映像を再生できます。');}};
 video.addEventListener('playing',()=>{if(!done){status.textContent='';replay.hidden=true;arm();}});
 video.addEventListener('timeupdate',()=>{if(!done&&video.currentTime>lastTime+.15){lastTime=video.currentTime;status.textContent='';replay.hidden=true;arm();}});
 video.addEventListener('ended',finish);video.addEventListener('error',()=>waiting('映像を読み込めませんでした。もう一度お試しください。'));
 replay.addEventListener('click',play);skip.addEventListener('click',finish);
 view.append(video,status);nav.append(replay,skip);overlay.append(view,nav);document.body.append(overlay);skip.focus({preventScroll:true});
 video.src=path;play();
}
function showFinalDefeatEnding(route,afterMovie=false){
 if(route==='mage'&&!afterMovie){showMageExtinctionMovie();return;}
 badEndingWindEnabled=route==='mage';clear('bad-ending');finishRainMusic();
 const main=document.querySelector('main');main.inert=true;
 const ending=document.createElement('section');
 ending.id='final-defeat-ending';ending.setAttribute('role','dialog');ending.setAttribute('aria-modal','true');ending.setAttribute('aria-label','敗北の結末');
 ending.style.cssText='position:fixed;inset:0;z-index:3000;background:radial-gradient(ellipse at 50% 35%,#252230,#07070c 73%);color:#eee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,3vh,32px);padding:clamp(16px,5vw,48px);box-sizing:border-box;text-align:center;';
 if(route==='rain'){
  const vignette=document.createElement('div');
  vignette.setAttribute('aria-hidden','true');
  vignette.style.cssText='position:relative;width:min(52vw,180px);height:min(32vh,150px);opacity:.54;filter:grayscale(1) brightness(.55);';
  for(const [x,y,size,z] of [[0,0,100,2],[48,50,60,1]]){
   const sprite=document.createElement('div');
   sprite.style.cssText='position:absolute;left:'+x+'%;top:'+y+'%;width:'+size+'%;aspect-ratio:192/220;z-index:'+z+';background-image:url("'+new URL('../v2.1/evacuation-family.webp',document.baseURI).href+'");background-size:200% 200%;background-position:0 '+(z===2?'0':'100%')+';background-repeat:no-repeat;';
   vignette.append(sprite);
  }
  ending.append(vignette);
 }else{
  // D55: not the loss of a soldier, but the extinction of this history.
  // Existing character-art frames establish which world disappears without revealing the other world's mechanism.
  ending.style.background='radial-gradient(ellipse at 50% 42%,#111b29,#05070c 68%)';
  const history=document.createElement('div');history.id='defeat-history-lights';history.setAttribute('aria-hidden','true');
  history.style.cssText='position:relative;display:flex;align-items:flex-end;justify-content:center;gap:clamp(4px,1.25vw,14px);width:min(86vw,520px);height:clamp(64px,22vh,170px);padding-bottom:12px;box-sizing:border-box;border-bottom:1px solid #344152;';
  const frames=[
   ['rain-bun/dialogue-body.webp',2,1,0],
   ['story-assets/dialogue-cast-1655.webp',3,2,2],
   ['story-assets/dialogue-cast-1655.webp',3,2,3],
   ['story-assets/dialogue-cast-support-1655.webp',2,2,0]
  ];
  const reduced=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const style=document.createElement('style');
  style.textContent='@keyframes gedouHistoryExtinction{0%,12%{opacity:.82;filter:grayscale(.25) brightness(.7)}42%{opacity:.93;filter:grayscale(.85) brightness(1.5)}74%,100%{opacity:0;filter:grayscale(1) brightness(.1)}}@keyframes gedouOriginalWorld{from{opacity:.16}to{opacity:.9}}@keyframes gedouHistoryCaption{from{opacity:0}to{opacity:1}}';
  ending.append(style);
  frames.forEach(([file,cols,rows,i],index)=>{
   const light=document.createElement('div');light.className='defeat-history-light';
   const position=(cols>1?(i%cols)*100/(cols-1):0)+'% '+(rows>1?Math.floor(i/cols)*100/(rows-1):0)+'%';
   light.style.cssText='height:100%;flex:1;max-width:112px;box-sizing:border-box;border-bottom:1px solid #a9c5e8;background-image:url("'+new URL('../v2.1/'+file,document.baseURI).href+'");background-repeat:no-repeat;background-size:'+cols*100+'% '+rows*100+'%;background-position:'+position+';opacity:'+(reduced?0:.82)+';';
   if(!reduced)light.style.animation='gedouHistoryExtinction 1.9s '+(index*.42)+'s ease forwards';
   history.append(light);
  });
  const remaining=document.createElement('span');remaining.id='defeat-original-world-light';
  remaining.style.cssText='position:absolute;bottom:-3px;right:0;width:6px;height:6px;border-radius:50%;background:#b9d1ec;box-shadow:0 0 10px #a9c5e8;opacity:.9;';
  if(!reduced)remaining.style.animation='gedouOriginalWorld 1s 2.7s both';
  history.append(remaining);ending.append(history);
 }
 const copy=document.createElement('p');copy.style.cssText='font-size:clamp(15px,3vw,21px);line-height:1.85;white-space:pre-line;max-width:34em;margin:0;';
 copy.textContent=route==='rain'?'守ることのできなかった世界。\nそれでも、人々は生きようとしている。':'彼らが生きた歴史は、消えた。\nもう一つの世界だけが、その先へ続いた。';
 if(route==='mage'&&!(typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))copy.style.animation='gedouHistoryCaption .85s 3s both';
 const title=document.createElement('strong');title.textContent='敗北';title.style.cssText='font-size:clamp(18px,4vw,30px);letter-spacing:.2em;color:#d5c3c0;';
 const back=document.createElement('button');back.className='gold';back.textContent='表題へ';back.style.minHeight='44px';back.onclick=()=>rainTitle();
 ending.append(copy,title,back);document.body.append(ending);back.focus();
}
function play(kind,event,linkedMap=null,authorDone=null,authorLocalRules=null){
 if(kind==='!'&&authorRuntime&&!authorDone){const patch=authorRuntime.edit(state.c,state.i);if(patch){event=[...event];if(patch.hp!==undefined)event[1]=String(patch.hp);if(patch.count!==undefined)event[3]=String(patch.count);}}

 clear('play');art.hidden=true;document.querySelector('main').hidden=true;$('game').hidden=false
 const f=document.createElement('iframe'),action=$('act'),h=$('hint'),field=kind==='@'
 manualFieldAllowed=field&&!linkedMap&&!authorDone;
 f.title=field?'灼道 フィールド':'灼道 ベルト戦闘';f.allowFullscreen=true;f.allow='autoplay; fullscreen';$('travel-field').hidden=!field||!(trialMode||worldDestinations().length)
 if(field&&event[0]==='中庭'&&state.c===8&&!authorDone)$('travel-field').after(archiveEntry('archive-field-entry'));
 h.textContent=event[0]+'　読込中…';action.hidden=true;action.classList.remove('victory-next')
 let ready=false,failed=false,watch
 function run(){bridge.act?.();f.focus()}
 function fail(reason){
  if(failed||window.shakudo!==bridge)return
  failed=true;delete $('game').dataset.fieldNav;clearTimeout(watch);document.getElementById('final-defeat-abandon')?.remove();
  h.textContent=(ready?'画面でエラーが発生しました　':'画面を開始できません　')+String(reason).slice(0,100)
  f.remove()
  action.classList.remove('victory-next');action.textContent='再読込';action.hidden=false
  action.onclick=()=>play(kind,event,linkedMap,authorDone,authorLocalRules)
 }
 const normalRules=authorDone?(authorLocalRules?{version:1,...authorLocalRules}:null):(data[state.c].battleRules?.[state.i]??null);
 const aLocal=authorDone?authorLocalRules:authorRuntime?.edit(state.c,state.i)?.rules;
 const combined=authorRuntime?{version:1,...authorRuntime.data.rules,...(normalRules||{}),...(aLocal||{})}:null;
 const growthEnabled=!authorDone&&!linkedMap&&!draftMode;
 const growthPersist=growthEnabled&&!trialMode&&(fullRun||rainRoute);
 const growth=window.GedouRpgGrowth;
 const inventory=window.GedouInventory;
 const inventoryEnabled=growthEnabled&&!!inventory;
 if(growthEnabled&&growth)state.growth=growth.read(growthPersist?localStorage:null,state.slot,state.growth);
 if(inventoryEnabled)state.inventory=inventory.withScarf(state.inventory,state.c>=1&&!mageBeforeScarf(data[state.c],state.i),inventory.scarfMemoryLost(state));
 const bridge={fail,event,saveSessionCurrent:()=>!growthPersist||liveSaveAllowed(),openToriiSave:request=>openToriiSave(bridge,request),toriiIntroSeen(){const rec=gate.record(localStorage);return state.toriiIntroduced===true||(rainRoute&&rec.progress?.toriiIntroduced===true);},markToriiIntro(){if(!field||failed||trialMode||draftMode||authorMode||revisitMode||!manualFieldAllowed||window.shakudo!==bridge||!(fullRun||rainRoute))return false;state.toriiIntroduced=true;save();return true;},inventoryEnabled,inventory:state.inventory,commitInventory(request){
  if(!inventoryEnabled||failed||window.shakudo!==bridge||!request||typeof request!=="object"||growthPersist&&!liveSaveAllowed())return null;
  const validShop=field&&inventory.shop(state.c,event[0]);
  // WR-38 is exclusive to the actual six-executive encounter; previews have isolated inventory.
  const peaksScene=!field&&!authorDone&&!linkedMap&&!rainRoute&&state.c===13;
  let result=request.kind==="buy"&&validShop?inventory.buy(state.inventory,request.id):
   request.kind==="consume"?inventory.consume(state.inventory,request.id,request.count??1):
   request.kind==="buyGear"&&validShop?inventory.buyGear(state.inventory,request.id):
   request.kind==="claimPeaksGear"&&peaksScene&&event[4]==='six'&&event[0]==='六幹部'?inventory.grantPeaksGear(state.inventory):
   request.kind==="equipPeaksGear"&&peaksScene&&['six','last'].includes(event[4])&&request.hero==='メイジ'?inventory.equipPeaksGear(state.inventory,request.hero,request.slot,request.id):
   request.kind==="consumeGear"&&((field&&event[1]===request.hero)||(!field&&event[2]?.split(",").includes(request.hero)))?inventory.consumeGear(state.inventory,request.hero,request.id):
   request.kind==="equipGear"&&field&&!preview&&!revisitMode&&!linkedMap&&!(state.lost||[]).includes(request.hero)?inventory.equipGear(state.inventory,request.hero,request.slot,request.id??null):null;
  // Preset transactions are campaign-field-only; no trial, revisit or versus writes.
  if(["registerSet","applySet","editSet","deleteSet"].includes(request.kind)&&field&&growthPersist&&!preview&&!revisitMode&&!linkedMap){
   const members=Array.isArray(request.members)?request.members.filter(n=>inventory.GEAR_HEROES.includes(n)&&!(state.lost||[]).includes(n)):[];
   if(request.kind==="registerSet")result=inventory.registerSet(state.inventory,request.index,members,{label:request.label,playerName:request.playerName},request.overwrite===true);
   if(request.kind==="applySet")result=inventory.applySet(state.inventory,request.index,members);
   if(request.kind==="editSet")result=inventory.editSet(state.inventory,request.index,{label:request.label,playerName:request.playerName});
   if(request.kind==="deleteSet")result=inventory.deleteSet(state.inventory,request.index,request.confirmed===true);
  }
  // Field EXP accounting owns the actual award decision. Use its exact stamp;
  // never make a separate replayable monetary reward from ordinary damage.
  if(request.kind==="fieldIncome"&&field&&growth&&typeof request.id==="string"&&request.id.length>0&&request.id.length<=100&&Number.isInteger(request.exp)&&request.exp>0&&request.exp<=20){
   const stamp=state.c+":"+state.i+":"+event[0]+":"+request.id;
   if(growthPersist){state.growth=growth.read(localStorage,state.slot,state.growth);bridge.growth=state.growth;}
   if(!growthPersist||state.growth?.awarded?.[stamp]===true)result=inventory.reward(state.inventory,"field:"+stamp,request.exp);
  }
  if(result?.ok){state.inventory=result.data;bridge.inventory=result.data;if(growthPersist)save();}
  return result;
 },rpgProgressEnabled:growthEnabled,growth:state.growth||growth?.empty(),commitGrowth(uses,participants){
  if(!growthEnabled||!growth||field||failed||window.shakudo!==bridge||growthPersist&&!liveSaveAllowed())return null;
  const party=event[2]?.split(',')||[],names=(participants||party).filter(n=>party.includes(n));
  const stamp='battle:'+(rainRoute?'rain':'mage')+':'+state.c+':'+state.i+':'+event[0];
  const result=growth.award(growthPersist?localStorage:null,state.slot,state.growth,stamp,names,growth.reward(Number(event[1]),Number(event[3])),uses,growthPersist);
  state.growth=result.data;bridge.growth=result.data;
  if(inventoryEnabled&&result.awarded>0){const money=inventory.reward(state.inventory,stamp,result.awarded);if(money.ok){state.inventory=money.data;bridge.inventory=money.data;result.credits=money.earned;}}
  if(growthPersist)save();return result;
 },finalBurnRainLosses:Math.max(0,Number(state.finalBurnRainLosses)||0),burnedChoices:[...new Set([...(state.burnedChoices??(state.lost||[]).flatMap(n=>({"レイン":["rain"],"ロザ":["roza"],"那由多":["nayuta"],"パッツェ":["patze"]}[n]||[]))),...((state.lost||[]).includes("パッツェ")?["patze"]:[])])],memoryFallback:name=>gameDirector.assets.fieldFrame(name,1),rainFinale:!authorDone&&rainRoute&&state.c===11,authorBattle:authorRuntime?.data.battle,authorTechniques:authorRuntime?.data.techniques,authorFields:authorRuntime?.data.fields,patzeMusicOwner:field&&!authorDone&&!linkedMap&&patzeApproachField(),patzeMusicLive:()=>{if(patzeApproachField()){syncStoryAudio();if(audible)storyMusic?.retry(true);}},horizonWindLive:()=>{if(horizonWindActive()){syncStoryAudio();if(audible)storyMusic?.retry(true);}},rozaMusicOwner:!field&&!authorDone&&!linkedMap&&rozaJoinBattleActive(),rozaMusicLive:()=>{if(rozaJoinBattleActive()){syncStoryAudio();if(audible&&!rozaJoinThemePaused)storyMusic?.retry(true);}},rozaMusicPause:value=>{if(!rozaJoinBattleActive())return;rozaJoinThemePaused=!!value;if(value)storyMusic?.pause();else syncStoryAudio();},hundredMusicOwner:!authorDone&&!linkedMap&&hundredThemeActive(),hundredMusicLive:()=>{if(hundredThemeActive()){syncStoryAudio();if(audible&&!hundredThemePaused)storyMusic?.retry(true);}},hundredMusicPause:value=>{if(!hundredThemeActive())return;hundredThemePaused=!!value;if(value)storyMusic?.pause();else syncStoryAudio();},groundMusicPrepared:async(retry=false)=>{prepareRainTrack();if(retry){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);rainBytes=fetch(new URL("./rain-finale-theme-v4-leadin.mp3",location.href),{cache:"force-cache",signal:controller.signal}).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null).finally(()=>clearTimeout(timer));}let timer;try{const bytes=await Promise.race([rainBytes,new Promise(resolve=>{timer=setTimeout(()=>resolve(null),45000)})]);return !!bytes?.byteLength;}finally{clearTimeout(timer);}},groundMusicLive:()=>{audible=readAudioPreference();if(groundBattleMusicScene()){if(!rainMusicStarted)startRainMusic();if(audible)unlockStoryAudio();updateRainMusic();}},groundPause:value=>{groundPaused=!!value;updateRainMusic();},userMap:linkedMap?.map,linkedCampaign:!!linkedMap,battleRules:field?null:combined??(stageCfg?stageApi.rulesFor(stageCfg,normalRules):normalRules),c:state.c,awakeningOriginal:awakeningMode==='original',playerNameHidden:field&&beforeMageNaming(data[state.c],state.i),playerDisplayName:field&&storyMemoryText('メイジ')==='[Null]'?'[Null]':null,lostParty:[...(state.lost||[])],nayutaTrained:nayutaTrainingComplete(data,state),mageStanceLearned:mageStanceLearned(data,state),patzeCoreTransplanted:patzeCoreTransplanted(data,state),nayutaKanzashi:nayutaHasKanzashi(data,state),scenarioTitle:routeDisplay(routePart(),state.c)?.title,i:state.i,origin:authorDone?null:data[state.c].origin[state.i],priorIndex:authorDone?-1:Number(Object.keys(data[state.c].priorIndex).find(k=>data[state.c].priorIndex[k]===state.i)),point:linkedMap?0:state.point,slot:state.slot,storyPreview:preview,fieldSaveAllowed:!trialMode&&!draftMode&&(fullRun||rainRoute),fieldQA:finaleParams.get('qa')==='1',objectDialogue(name){
  if(linkedMap&&name==='出口')return linkedMap.link.message;
  if(bridge.playerNameHidden&&name==='医療ベッド')return '先ほどまで横たわっていた医療用ベッド。生体モニターと機械制御系から伸びるケーブルが残っている。';
  if(field&&event[0]==='ラボ・歩行試験'&&name==='記録端末')return '生体反応と記憶応答の記録が表示されている。機械制御系試験記録：WR-01。';
  return objectDialogue(name);
 },
 giftAvailable:!state.giftConsumed&&event[2]?.split(',').includes('メイジ')&&(state.c>11||(state.c===11&&state.i>data[11].events.indexOf('ロザ｜使え'))),
 hint(msg,ok,label,defeatKind){if(failed||window.shakudo!==bridge)return;if(!ready&&!field&&stageCfg)stageReceipt('battle');ready=true;clearTimeout(watch);action.onclick=run;h.textContent=msg;action.textContent=label||'A 決定';action.hidden=!ok;action.classList.toggle('victory-next',!field&&ok&&label==='To Be Continued');
  const allowAbandon=!field&&!authorDone&&!linkedMap&&ok&&label==='再戦'&&((defeatKind==='mage'&&!rainRoute&&state.c===13&&event[0]==='アルゲノン'&&event[4]==='last')||(defeatKind==='rain'&&rainRoute&&state.c===11&&event[0]==='巨大魔法機械'));
  let abandon=document.getElementById('final-defeat-abandon');
  if(allowAbandon){
   if(!abandon){abandon=document.createElement('button');abandon.id='final-defeat-abandon';abandon.textContent='諦める';abandon.style.flexShrink='0';abandon.style.minHeight='44px';action.after(abandon)}
   abandon.onclick=()=>{if(window.shakudo===bridge&&document.getElementById('final-defeat-abandon')===abandon){showFinalDefeatEnding(defeatKind)}};
  }else abandon?.remove();
 },
 reached(j){if(failed||window.shakudo!==bridge)return;if(!linkedMap){state.point=j;save();}note(660)},
 saveFinalBurnRetryCount(losses){
  if(failed||window.shakudo!==bridge||field||authorDone||rainRoute||state.c!==13||event[4]!=="last")return;
  state.finalBurnRainLosses=Math.min(2,Math.max(0,Number(losses)||0));save();
 },
 saveFinalBurnRetry(checkpoint){
  if(failed||window.shakudo!==bridge||field||authorDone||rainRoute||state.c!==13||event[4]!=="last"||!Array.isArray(checkpoint?.used)||checkpoint.used.length!==24||checkpoint.used.includes("rain"))return;
  state.finalBurnRainLosses=2;state.burnedChoices=[...checkpoint.used];state.lostEpisodes=checkpoint.used.filter(id=>/^ep(?:0[1-9]|1[01])$/.test(id)).map(id=>Number(id.slice(2)));
  state.lost=[...new Set([...(state.lost||[]).filter(n=>n!=="レイン"),...checkpoint.lost])];if(bridge.scarfRemoved&&inventory&&inventory.scarfMemoryLost(state)){let worn=inventory.withScarf(state.inventory,true,true);const slot=inventory.gearFor(worn,'メイジ').indexOf('guardianScarf');if(slot>=0){const result=inventory.equipGear(worn,'メイジ',slot,null);if(result.ok)worn=result.data;}state.inventory=worn;bridge.inventory=worn;}save();
 },
 done(giftUsed=false){if(failed||window.shakudo!==bridge)return;if(giftUsed&&!field)state.giftConsumed=true;
 if(!field&&!authorDone&&state.c===13&&["last","six"].includes(event[4])&&Array.isArray(bridge.finalBurnUsed)){
  state.burnedChoices=[...new Set([...(state.burnedChoices||[]),...bridge.finalBurnUsed])];
  state.lostEpisodes=[...new Set([...(state.lostEpisodes||[]),...state.burnedChoices.filter(id=>/^ep(?:0[1-9]|1[01])$/.test(id)).map(id=>Number(id.slice(2)))])];
  state.lost=[...new Set([...(state.lost||[]),...(bridge.finalBurnLost||[]).filter(n=>['レイン','ロザ','那由多','タチバナ','ジェシカ','アンジェ','メイ','コロ','ヘルオル','ナナシ','アルゲノン','パッツェ','四谷吏理'].includes(n))])];
 if(bridge.scarfRemoved&&inventory&&inventory.scarfMemoryLost(state)){let worn=inventory.withScarf(state.inventory,true,true);const slot=inventory.gearFor(worn,'メイジ').indexOf('guardianScarf');if(slot>=0){const result=inventory.equipGear(worn,'メイジ',slot,null);if(result.ok)worn=result.data;}state.inventory=worn;bridge.inventory=worn;}
 }
 // D37: remember the completed cinematic before advancing. Navigation skips each duplicate
 // separately (not across the surviving memory-loss line). Persist it through save/reload.
 if(!field&&!authorDone&&!linkedMap&&state.c===13&&event[4]==="last"&&bridge.finalBitePresented)state.finalBitePresented=true;
 window.shakudo=null;if(linkedMap)stageReceipt(stageApi.keyFor(linkedMap.link));setTimeout(()=>authorDone?authorDone():forward(!!linkedMap),0)}}
 if(!field&&state.c===5&&event[0]==='那由多')window.GedouDedicatedDialogueCast?.warmAftermath();
 action.onclick=run
 {watch=setTimeout(()=>fail('読込時間超過'),15000)
  f.addEventListener('error',()=>fail('通信エラー'))
 }
 Object.assign(bridge,bountyBridge(bridge,event,state.c,field&&growthPersist&&!trialMode&&!draftMode&&!authorMode&&!linkedMap&&!rainRoute));
 if(field)Object.assign(bridge,jessicaTrainingBridge(bridge,growthPersist&&!trialMode&&!draftMode&&!authorMode&&!linkedMap&&!rainRoute));
 gameDirector.open({kind:field?'field':'battle',chapter:state.c,event},f,bridge)
 f.addEventListener('load',()=>{if(window.shakudo!==bridge)return;syncManualSaveButtons();f.focus()})
}
$('travel').onclick=$('travel-field').onclick=travelMenu;
$('exit').onclick=()=>{if(trialMode){trialMenu();return;}if(formalExitMenu()){openStoryMenu();return;}if(revisitMode){leaveTravel();return;}finishRainMusic();rainTitle()};$('home').onclick=()=>{if(trialMode){trialMenu();return;}if(formalExitMenu()){openStoryMenu();return;}if(travelReturn!==null){leaveTravel();return;}finishRainMusic();rainTitle()};
document.addEventListener('keydown',e=>{if($('viewer').open||e.repeat||mode!=='dialogue'||e.target.tagName==='BUTTON')return
 if(['Enter','Space','KeyX'].includes(e.code)&&!$('nav')?.inert&&$('nav')?.querySelector('button.gold')){e.preventDefault();$('nav').querySelector('button.gold').click()}})
const draftParams=new URLSearchParams(location.search);
const dc=Number(draftParams.get('c')),di=Number(draftParams.get('i'));
if(trialMode){
  if(authorMode&&finaleParams.has('c')&&finaleParams.has('i'))trialStart(finaleParams.get('part')==='rain'?'rain':'mage',dc,di);
  else if(location.hash==='#world'){preview=true;worldMap(true);}
  else if(location.hash==='#rain-finale')trialFinalBattle();
  else if(location.hash==='#awakening')trialStart('mage',1,0);
  else trialMenu();
 }else if(finaleParams.get('side')==='rain'){
  if(!rainClear()){rainTitle();return;}
  rainRoute=true;preview=true;prepareRainTrack();const rainRecordAtOpen=gate.record(localStorage),oldRain=rainRecordAtOpen.rainProgress;
 state=valid(oldRain)&&!oldRain.complete?oldRain:{c:11,i:0,point:0,lost:[],slot:'rain-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)),choice:{},complete:false};
 if(!gate.bindSession(localStorage,'rain',state.slot,{replace:!(valid(oldRain)&&!oldRain.complete),expectedEpoch:rainRecordAtOpen.writeEpoch})){rainTitle();return;}
 if(!(valid(oldRain)&&!oldRain.complete)&&window.GedouRpgGrowth){const previous=gate.record(localStorage).progress;if(previous?.slot){state.growth=window.GedouRpgGrowth.read(localStorage,previous.slot,previous.growth);window.GedouRpgGrowth.write(localStorage,state.slot,state.growth);}}
 clear('rain-intro');cover.innerHTML='<strong>第二部</strong><h1>私たちの世界</h1>';
 panel('<label>同じ夜　レインの戦い</label><h2>生きて帰って来い。</h2><div class="row" id="nav"></div>');
 $('nav').append(btn(valid(oldRain)&&!oldRain.complete?'続きから':'第二部を始める',()=>show(),true));
 }else if(finaleParams.get('continue')==='1'){
  const mageRecordAtOpen=gate.record(localStorage),restored=mageRecordAtOpen.progress;if(!valid(restored)){rainTitle();return;}
  const view=finaleParams.get('view');state=restored;preview=false;fullRun=!restored.complete;
  if(fullRun&&!gate.bindSession(localStorage,'mage',state.slot,{expectedEpoch:mageRecordAtOpen.writeEpoch})){rainTitle();return;}
  if(view==='gallery'){gallery();}
  else if(view==='travel'){if(revisitPlaces().length){mode='title';travelMenu();}else{rainTitle();return;}}
  else if(fullRun){if(!resumeSavedRevisit())show();}else{rainTitle();return;}
 }else if(gate.claim(sessionStorage,finaleParams.get('run'),1,0)){const token=finaleParams.get('run');fullRun=true;begin(1,false,0);if(gate.sessionCurrent(localStorage))claimYardPlayTime(token);}
 else{rainTitle();return;}
window.__gedouStarted=true;clearTimeout(window.__gedouBootTimer);




}catch(e){window.__gedouBootFail?.(e);console.error(e);}})();
