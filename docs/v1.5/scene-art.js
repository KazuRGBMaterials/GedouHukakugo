import {portraitUrl} from './cast-art.js?v=15';
import {fieldSpriteUrl,walkPixels,WALK_SPEC} from './walk-art.js?v=1';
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
export function expressionFor(name,text){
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
export function standingUrl(name,expression='neutral'){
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
export function battleGraphics(name,pose=0){
 const n=alias(name),key=n+'|'+pose;if(cache.has(key))return cache.get(key);
 const base=fieldSpriteUrl(n,pose),raw=decodeURIComponent(base.slice(base.indexOf(',')+1)),end=raw.lastIndexOf('</svg>');let gear='';
 for(let d=0;d<8;d++){const x=d%4*40,y=Math.floor(d/4)*56,back=d>=3&&d<=5,flip=d>=5;
 if(n==='レイン')gear+='<g transform="translate('+x+' '+y+')'+(flip?' translate(40 0) scale(-1 1)':'')+'">'+P(back?'M12 27L30 17 33 19 16 31Z':'M20 31L37 25 39 27 36 31 28 33 26 37 22 36Z','#29374a',ink,.7)+L(back?'M14 27L30 18':'M23 31L37 27','#9bc8ef',1.2)+'</g>';
 if(n==='ロザ'&&pose)gear+='<g transform="translate('+x+' '+y+')'+(flip?' translate(40 0) scale(-1 1)':'')+'">'+P('M25 35L36 15 38 16 36 21 28 38Z','#d6dfe3',ink,.7)+R(23,34,7,2,'#ab927c')+'</g>';
 if(n==='那由多'&&pose)gear+='<g transform="translate('+x+' '+y+') translate(7.6 19.76) scale(.62)">'+P('M32 33Q26 26 34 22Q33 28 38 29Q40 35 34 37Z','#f47838','#763b37',.7)+P('M33 34Q31 30 35 28Q38 33 33 34Z','#ffe5a3','none')+'</g>';
 }
 const out={mode:'layered',width:40,height:56,columns:4,rows:2,directionFrames:WALK_SPEC.directionFrames,order:['cast'],layers:{cast:url(raw.slice(0,end)+gear+raw.slice(end))}};cache.set(key,out);return out;
}
