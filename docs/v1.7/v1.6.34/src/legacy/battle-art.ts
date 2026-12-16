// @ts-nocheck
// Transitional TypeScript source; legacy dynamic behavior retained. Full type checking pending.
// Campaign-only, 8 directional poses; native display frame is MAGE's 40x56.
const cache=new Map(),ink='#18202c',skin='#f3c4a3';
const P=(d,f,s=ink,w=1.8)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const L=(d,s,w=2)=>P(d,'none',s,w);
const E=(x,y,rx,ry,f,s='none')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'"/>';
const R=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.5" fill="'+f+'"/>';
const palettes={
'レイン':['#2372bd','#80d0ff','#14447e','#edf3ff','#9daec5','#263951','#5edbff'],
'ロザ':['#20212b','#6b6774','#15141c','#252630','#5c5965','#10131a','#c49d72'],
'那由多':['#a82f32','#f07b45','#6e2631','#b53b3a','#f18763','#492638','#ffe09d'],
'パッツェ':['#65b9d4','#c5f4f9','#367b98','#e8f3f4','#9ca9cb','#4b456c','#8d77ff'],
'ジェシカ':['#9aa0a8','#d3dae1','#4f5864','#a9b1bd','#5d6876','#303841','#ff5438'],
'タチバナ':['#626269','#b8b0a5','#343740','#6b7178','#9d9892','#323841','#e6bc78'],
'アンジェ':['#97c94a','#d7ed91','#4b8542','#e9e6d8','#c6cbbd','#566963','#bdeba8'],
'空絶のカクリ':['#626e7e','#d7dfde','#323b49','#657887','#9baebb','#283743','#edc77c'],
'アルゲノン':['#d3ccda','#f5e8ff','#746b88','#d4cbd9','#8a789f','#372944','#ab72ff']};
export const hasBattleArt=n=>Object.hasOwn(palettes,n)||['ＣＡＧＥ','巨大魔法機械'].includes(n);
export function footprintFor(e){if(Number(e[3])!==1)return 1;const s=Number(e[5]);return [1,2,3].includes(s)?s:e[0]==='ＣＡＧＥ'?2:e[0]==='巨大魔法機械'?3:1;}
function machine(n,d,pose){const cage=n==='ＣＡＧＥ',steel=cage?'#73879b':'#685779',edge=cage?'#adc6d9':'#9c87b7',glow=cage?'#69dcef':'#ff9a69';
let a=E(60,155,53,8,'#0a142b88')+P('M16 76L26 50H94L105 76 98 114 86 123H34L22 114Z',steel)+P('M25 78L36 57H84L96 78 84 101H36Z',edge)+P('M39 77L49 61H71L81 77 71 95H49Z','#263349')+E(60,78,14,13,glow)+E(56,74,4,4,'#f4faff');
for(const x of [24,96]){a+=P('M'+(x-12)+' 104H'+(x+12)+'L'+(x+16)+' 147 '+(x+22)+' 155H'+(x-22)+'L'+(x-14)+' 143Z',steel)+L('M'+(x-8)+' 115L'+(x-5)+' 145',edge,4)+P('M'+(x-15)+' 51H'+(x+15)+'L'+(x+21)+' 78 '+(x+16)+' 110H'+(x-16)+'L'+(x-21)+' 78Z','#374658')+R(x-11,59,22,10,edge)+R(x-7,81,14,21,glow);}
a+=P('M37 50L41 29 50 17H70L79 29 83 50Z',steel)+P('M46 38H74L70 47H50Z',glow);
if(cage)a+=L('M24 53L24 22 40 7M96 53L96 22 80 7',edge,6)+L('M28 27H92M35 14H85',glow,2);else for(let k=0;k<4;k++)a+=L('M'+(19+k*27)+' 61L'+(12+k*32)+' 12',edge,6)+E(12+k*32,12,5,5,glow);
if(pose)a+=L('M22 83L2 68M98 83L118 68',glow,4);
return '<g transform="'+(d>4?'translate(120 0) scale(-1 1)':'')+'">'+a+'</g>';}
function person(n,d,pose){const [hair,hi,shade,coat,light,dark,accent]=palettes[n],fox=n==='那由多',rain=n==='レイン',roza=n==='ロザ',pat=n==='パッツェ',robot=n==='ジェシカ',kak=n==='空絶のカクリ',back=d>=3&&d<=5,side=d===2||d===6,flip=d>=5,off=side?8:[1,3,5,7].includes(d)?4:0;
let a=E(60,157,34,5,'#0a142b88');
if(fox)a+=P('M46 107Q12 110 8 70Q3 80 12 104Q17 127 47 126Z','#c34e39')+P('M8 70Q2 81 12 96L22 91Q12 85 8 70Z','#ffe0aa','none');
if(rain||pat||n==='アンジェ')a+=P('M35 35Q25 55 21 103L35 95 41 116 61 102 76 112 86 91 92 99 84 38Z',shade)+L('M34 48Q30 84 27 95M42 55L39 99M80 51L86 91',hair,3);
if(pat)for(const [x,y,ex,ey] of [[40,63,11,36],[35,79,3,79],[40,96,11,125],[80,63,109,36],[85,79,117,79],[80,96,109,125]]){a+=L('M'+x+' '+y+'L'+((x+ex)/2)+' '+ey+'L'+ex+' '+ey,dark,8)+L('M'+x+' '+y+'L'+((x+ex)/2)+' '+ey+'L'+ex+' '+ey,light,4)+E(ex,ey,5,4,accent,dark);if(pose)a+=L('M'+ex+' '+ey+'L'+(ex<60?0:120)+' '+ey,'#dffbff',2);}
if(robot){a+=P('M21 63L32 53H88L100 63 105 102 91 118H29L15 102Z',coat)+P('M30 69L43 58H77L90 69 85 96H35Z',light)+P('M42 98H78L73 113H47Z',dark);for(const x of [9,88])a+=P('M'+x+' 60L'+(x+23)+' 62 '+(x+25)+' 110 '+(x+17)+' 126H'+(x+2)+'L'+(x-3)+' 106Z',coat)+R(x+2,74,18,6,hi)+R(x+2,102,18,7,dark);for(const x of [33,70])a+=P('M'+x+' 113H'+(x+18)+'L'+(x+24)+' 151 '+(x+18)+' 157H'+(x-8)+'L'+(x-5)+' 147Z',dark)+R(x,132,15,13,light);return a+P('M36 31L44 21H76L84 31 86 53H34Z',coat)+P('M42 34H78V47H42Z',dark)+E(60,40,8,6,accent)+E(57,38,2,2,'#fff1c8');}
for(const x of [46,72])a+=P('M'+(x-9)+' 105H'+(x+9)+'L'+(x+7)+' 142 '+(x+14)+' 150V156H'+(x-11)+'L'+(x-10)+' 148 '+(x-6)+' 140Z',dark)+P('M'+(x-6)+' 109H'+x+'L'+(x-1)+' 139H'+(x-5)+'Z',light,'none')+L('M'+(x-7)+' 150H'+(x+10),shade,2);
if(rain||roza||n==='タチバナ'||n==='アルゲノン')a+=P('M37 55L83 55 91 92 103 146 79 140 60 123 42 141 17 146 29 94Z',dark)+P('M37 63L47 76 40 121 23 140 31 97Z',coat)+P('M83 63L73 76 80 121 97 140 89 97Z',coat)+L('M29 122L24 138M91 122L96 138',light,2);
for(const s of [-1,1]){const x=60+s*27;a+=P('M'+(x-9)+' 59L'+(x+9)+' 61 '+(x+13)+' 83 '+(x+8)+' 106 '+(x+4)+' 114H'+(x-5)+'L'+(x-10)+' 103 '+(x-12)+' 83Z',coat)+L('M'+(x-7)+' 66L'+(x-7)+' 85 '+(x-4)+' 100',light,2)+P('M'+(x-6)+' 103H'+(x+7)+'V114L'+(x+3)+' 119H'+(x-4)+'Z',rain||fox?skin:dark);}
a+=P('M34 58L46 50H74L86 58 81 86 76 102 83 113 60 122 37 113 44 102 39 86Z',coat)+P('M37 60L46 55 55 70 49 96 42 109 39 105 46 90Z',light,'none')+P('M68 69L74 55 83 60 77 88 74 102 79 110 65 115Z',dark,'none');
if(rain||n==='アンジェ')a+=P('M47 52L60 67 73 52 68 100H52Z',dark)+P('M41 55L53 73 47 86 39 66Z M79 55L67 73 73 86 81 66Z',light)+L('M60 70V108',shade,2)+R(68,79,11,6,accent);
else if(fox)a+=P('M40 56L79 92 69 96 36 65Z',dark)+P('M79 57L47 91 43 84 71 55Z',light)+P('M40 95H80V108H40Z',dark)+R(43,98,34,3,accent)+P('M43 108H77L87 151H33Z',coat)+L('M60 111L56 149M70 112L78 149',shade,3)+L('M37 145H83',accent,2);
else if(pat||kak)a+=P('M41 64H79L82 86 70 97H50L38 86Z',dark)+P('M45 68H75L77 83 67 91H53L43 83Z',light)+E(60,80,6,8,accent,dark);
else a+=L('M42 59L76 95',light,5)+P('M40 102H80L82 111H38Z',dark)+R(55,103,12,7,accent);
if(roza)a+=P(pose?'M82 105L108 19 115 12 113 28 88 111Z':'M26 151L88 53 95 53 33 156Z','#d9e2ec')+L(pose?'M88 101L111 21':'M31 149L91 56','#fff',2)+R(pose?77:25,pose?105:139,16,5,accent);
if(rain)a+=P(pose?'M76 87L113 72 118 75 115 81 95 88 91 98 80 98Z':'M75 98L111 84 116 88 110 94 92 102 87 111 79 111Z','#303b50')+L(pose?'M81 87L113 76':'M80 99L112 88','#acccdf',2)+R(84,99,7,8,dark);
if(kak)a+=P('M4 66L32 60 43 76 40 121 22 138 5 124Z',dark)+P('M9 72L31 67 36 80 33 116 22 129 11 119Z',coat)+L('M22 72V124',accent,3);
if(fox)a+=P('M31 26L31 3 48 18 72 18 89 3 86 29Z',hair)+P('M36 8L45 23 37 22Z M84 8L75 23 83 22Z','#f9b18f','none');
a+=P('M34 26Q34 11 50 9H70Q86 12 87 28L84 47 75 56H45L36 47Z',hair);
if(!back){a+=P('M'+(41+off)+' 28L'+(77+off)+' 27 '+(79+off)+' 43 '+(70+off)+' 52H'+(49+off)+'L'+(41+off)+' 43Z',skin,ink,1.2);for(const x of side?[67+off]:[48+off,69+off])a+=P('M'+(x-4)+' 35L'+(x+4)+' 34 '+(x+3)+' 40 '+(x-3)+' 40Z','#f7fafb',ink,1)+E(x+1,37,2.2,3,rain?'#2469ad':fox?'#e4862b':pat?'#6655bc':'#463943')+E(x+1,36,1,1,'#fff');a+=L('M'+(56+off)+' 46L'+(63+off)+' 46','#a36160',1.2);}
a+=P(back?'M34 29Q34 13 48 9H72Q88 15 88 31L82 53 70 46 58 56 48 48 37 52Z':'M33 34L34 22 45 11 64 9 80 15 89 29 78 25 69 19 61 32 56 23 49 34 43 29 38 46Z',hair,'none')+L(back?'M42 24Q55 12 76 19M50 22L47 43M68 20L75 44':'M39 25Q52 11 71 17M47 24L51 17M64 17L75 23',hi,2.5);
if(roza)a+=P('M34 25L29 16 39 17 35 8 47 12 54 3 61 11 72 6 70 14 86 13 83 24Z',hair,'none')+L('M42 15L54 10 69 14',hi,2);
if(rain)a+=P('M34 31Q24 52 25 91L40 81 43 50Z',hair)+L('M31 46L29 78',hi,2);
if(pat)a+=E(60,14,5,3,accent,dark);
if(n==='アルゲノン')for(const [x,y] of [[14,47],[104,43],[12,116],[106,111]])a+=E(x,y,7,7,accent,shade)+E(x-2,y-2,2,2,'#fff');
if(fox&&pose)a+=P('M84 83Q72 68 87 53L87 65 98 54Q112 77 96 88Z','#ff8240','#f9c578')+P('M90 83Q83 76 92 66Q102 78 90 83Z','#fff1ac','none');
const scale=fox?.74:pat?.85:1,tr=(flip?'translate(120 0) scale(-1 1) ':'')+'translate('+(60*(1-scale))+' '+(157*(1-scale))+') scale('+scale+')';return '<g transform="'+tr+'">'+a+'</g>';}
function shadedAtlas(body){const colors=[...new Set([...body.matchAll(/fill="(#[0-9a-fA-F]{6})"/g)].map(m=>m[1]))];const mix=(s,to,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(s.slice(i,i+2),16)*(1-k)+to*k).toString(16).padStart(2,'0')).join('');let defs='<defs>';for(const [i,c] of colors.entries()){const light=mix(c,255,.26),rim=mix(c,255,.1),shade=mix(c,0,.29);defs+='<linearGradient id="m'+i+'" x1="0" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="'+light+'"/><stop offset=".23" stop-color="'+rim+'"/><stop offset=".49" stop-color="'+c+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient>';body=body.split('fill="'+c+'"').join('fill="url(#m'+i+')"');}return defs+'</defs>'+body;}
export function battleArt(n,pose=0,span=1){if(!hasBattleArt(n))return null;const k=n+'|'+pose+'|'+span;if(cache.has(k))return cache.get(k);const width=40*span,height=56*span,body=Array.from({length:8},(_,d)=>'<svg x="'+(d%4*120)+'" y="'+(Math.floor(d/4)*168)+'" width="120" height="168" viewBox="0 0 120 168" overflow="hidden">'+(n==='ＣＡＧＥ'||n==='巨大魔法機械'?machine(n,d,pose):person(n,d,pose))+'</svg>').join('');const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+(width*12)+'" height="'+(height*6)+'" viewBox="0 0 480 336">'+shadedAtlas(body)+'</svg>';const out={mode:'layered',width,height,columns:4,rows:2,directionFrames:[0,1,2,3,4,5,6,7],order:['cast'],layers:{cast:'data:image/svg+xml,'+encodeURIComponent(svg)}};cache.set(k,out);return out;}
