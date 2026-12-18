import ange from '../v1.5/ange-art.js';
// V1.5 conversation-art adapter. Source artwork stays separate from walking/battle.
// Existing illustrations are sampled in their native coordinate system; no invented
// replacement face is substituted for a principal character when expression changes.
const scene=(file,width,height,x,y,w,h)=>({src:new URL('../v1.3/art/'+file+'.webp',import.meta.url).href,width,height,x,y,w,h});
const local=(file,width,height,x,y,w,h)=>({src:new URL('../v1.5/art/'+file,import.meta.url).href,width,height,x,y,w,h});
const birth=(x,y,w,h=w)=>scene('birth',768,960,x,y,w,h);
const party=(x,y,w,h=w)=>scene('party',960,720,x,y,w,h);
const table=(x,y,w,h=w)=>scene('table',960,640,x,y,w,h);
const awakening=(x,y,w,h=w)=>scene('awakening',768,960,x,y,w,h);
const farewell=(x,y,w,h=w)=>scene('farewell',768,960,x,y,w,h);
const patze=(x,y,w,h=w)=>scene('patze',960,600,x,y,w,h);
const hellor=(x,y,w,h=w)=>({src:new URL('./hellor-character.svg',import.meta.url).href,width:574,height:568,x,y,w,h});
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
export const identityFor=n=>n==='社会的責任担当'?'タチバナ':n==='四谷'?'四谷真理':n;
export function expressionForDialogue(name,line){
 if(['ジェシカ','ＣＡＧＥ','メイ'].includes(identityFor(name)))return 'neutral';
 const s=String(line||'');
 if(/痛[いむっ]|苦し|ぐっ|うぐ|傷が/.test(s))return 'pain';
 if(/許さ|ふざけ|黙れ|やめろ|畜生|テメ|てめ/.test(s))return 'anger';
 if(/まさか|なっ[！？!?]|え[っ！？!?]|なんだと/.test(s))return 'surprise';
 if(/ありがと|ふふ|よかった|嬉し|おかえり|おめでとう/.test(s))return 'smile';
 if(/ごめん|すま[なん]|さよなら|悲し|寂し|もう会え|失っ/.test(s))return 'sad';
 return 'neutral';
}
export function artworkFor(name,expression='neutral',kind='face',context=null){
 if(identityFor(name)==='レイン'&&expression==='surprise'&&kind==='face'&&context?.chapter===1)return party(760,49,74);
 const n=identityFor(name),s=main[n]||npc.get(n);if(!s)return null;
 return kind==='bust'?(s.expressions[expression]||s.bust):(s.expressions[expression]||s.face);
}
const cache=new Map();
function load(spec){
 if(!cache.has(spec.src)){const im=new Image();im.src=spec.src;cache.set(spec.src,im)}
 return cache.get(spec.src);
}
export function warmArtwork(names){
 for(const n of names){for(const kind of ['face','bust']){const spec=artworkFor(n,'neutral',kind);if(spec)load(spec)}}
}
export function paintArtwork(ctx,spec,x,y,w,h){
 if(!spec)return false;const im=load(spec);
 if(!im.complete||!im.naturalWidth)return false;
 const sx=im.naturalWidth/spec.width,sy=im.naturalHeight/spec.height;
 // Crop safely. For a narrow panel fit the image inside instead of clipping the face.
 const cropW=spec.w*sx,cropH=spec.h*sy,scale=Math.min(w/cropW,h/cropH),dw=cropW*scale,dh=cropH*scale;
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();if(!spec.transparent){ctx.fillStyle='#171b25';ctx.fillRect(x,y,w,h);}
 ctx.imageSmoothingEnabled=true;ctx.drawImage(im,spec.x*sx,spec.y*sy,cropW,cropH,x+(w-dw)/2,y+(h-dh)/2,dw,dh);ctx.restore();
 return true;
}
export function makeFaceImage(spec,who){
 const pic=document.createElement('img');pic.alt=who;pic.src=spec.src;pic.draggable=false;
 pic.style.cssText='position:absolute;max-width:none;height:auto;width:'+spec.width/spec.w*100+'%;left:'+(-spec.x/spec.w*100)+'%;top:'+(-spec.y/spec.h*100)+'%;';
 return pic;
}
export const artworkNames=[...Object.keys(main),...npc.keys(),'社会的責任担当','四谷'];
export const artSourceNotes={
 ange:'山上ラボの九人、記念写真.png（前列左端）。ジオとリタが家事全般用に製作。背景透過の上半身切り出しは暫定素材。',
 principal:'既存ゲームで使用していた造形資料の実画像から切り出した顔・上半身。表情の異なる別カットがない場合は通常の顔を維持。',
 npc:'Ver.1.5 新規生成9種。造形未確定の人物は暫定。作者による正式採用判断は未実施。',
 tachibana:'造形資料のタチバナの顔を切り出し、社会的責任担当と共通化。',
 fallback:'会話の発言者でない一部人物は従来の暫定素材。'
};
