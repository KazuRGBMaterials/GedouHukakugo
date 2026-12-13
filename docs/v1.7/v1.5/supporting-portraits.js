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
export const supportingNames=[...Object.keys(people),...Object.keys(machines)];
export function supportingPortrait(n,p,expression='neutral'){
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
