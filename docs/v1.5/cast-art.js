import {supportingPortrait} from './supporting-portraits.js?v=15';
import {pixelFrame} from '../v1.4/pixel-art.js?v=2';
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
export function frame(n,d=0,step=0){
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
export function spriteUrl(n,step=0){const k=n+'|'+step;if(!cache.has(k))cache.set(k,url(svg(160,112,Array.from({length:8},(_,d)=>'<g transform="translate('+(d%4*40)+' '+Math.floor(d/4)*56+')"><svg width="40" height="56" viewBox="0 0 40 56">'+frame(n,d,step)+'</svg></g>').join(''))));return cache.get(k)}
export function graphics(n){return {mode:'layered',width:40,height:56,columns:4,rows:2,order:['cast'],layers:{cast:spriteUrl(n)}}}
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
export function portraitUrl(n,expression='neutral'){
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
