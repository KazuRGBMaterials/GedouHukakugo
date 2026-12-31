/* Reconstructed from author log 007-0111–0123 and 005-0558; artwork is shared with the approved conversation sprites. */
(function(){
"use strict";
const base=new URL('./',document.currentScript.src);
const gestureFiles=["nayuta-memory-pout.webp","rain-memory-wind.webp","rain-memory-concern.webp","jessica-memory-farewell.webp","hellor-memory-gesture.webp","algenon-memory-farewell.png","patze-memory-farewell.png","roza-memory-farewell-turn.webp","nanashi-memory-farewell.png","ange-memory-run.webp","mei-memory-run.webp","koro-memory-run.webp","tachibana-memory-farewell.png","riri-memory-farewell.webp"];
const episodes=Object.freeze([
 [1,"覚醒","lab",["メイジ","レイン"],"そう。あなたの名前よ。","メイジ。……私を指す言葉らしい。"],
 [2,"蒼髪の探究者","ruins",["メイジ","レイン"],"赤いマフラー","私の損傷は修復可能だ。それでもレインは、私の身体を気にかける。"],
 [3,"寒色の姉妹たち","lab",["メイジ","ジェシカ","アンジェ","メイ"],"アンタ、次ニ　アタシガ倒レテタラ　ドウスル？","ジェシカが倒れたら、私は起こす。……それを仲間と呼ぶのか。"],
 [4,"臆病な番犬","street",["メイジ","ロザ","コロ","レイン"],"何故避けなかった？","あの男は、危険を認識していた。逃走する機会もあった。しかし、他者の救助を優先した。"],
 [5,"茜色の妖狐","wild",["メイジ","ロザ","那由多","レイン"],"え？私のもあるの！？","那由多はかつて私たちを襲った。今は、同じ食卓にいる。"],
 [6,"因果無き災厄 I","ruins",["メイジ","レイン","ロザ","那由多","ヘルオル","ナナシ"],"……おかえり、那由多。","……おかえり。……ただいま。あの二つの言葉を、記憶した。"],
 [7,"鳥籠の厳父","cage",["メイジ","レイン","ロザ","那由多","タチバナ"],"外は危ないよ。……それでも行くなら、一緒に行こう。","安全な場所を出ることを、彼らは望んでいた。……安全だけでは、不十分なのか。"],
 [8,"無機の心","festival",["レイン","メイジ","パッツェ","ロザ","那由多"],"九つの花火が夜空を彩る。","もう少し、見ていたい。"],
 [9,"蹂躙する人知","war",["メイジ","レイン","ジェシカ","ヘルオル"],"アンタ、次ニ　アタシガ倒レテタラ　ドウスル？","……起こすことが、できなかった。"],
 [10,"因果無き災厄 II","light",["メイジ","レイン","パッツェ","タチバナ"],"メイジ、そこにいて……","……ここにいるのか。"],
 [11,"あのあかりを横切って","table",["メイジ","レイン","ロザ","那由多"],"……やっぱりお前は帰ってくるべきだよ。","……私も、あの食卓に帰りたかった。"]
].map(([number,title,location,cast,quote,comment])=>Object.freeze({number,id:"ep"+String(number).padStart(2,"0"),title,location,cast,quote,comment})));
const people=Object.freeze({
 "レイン":["rain-bun/dialogue-body.webp",2,1,0],
 "メイジ":["story-assets/dialogue-cast-1655.webp",3,2,0],
 "ロザ":["story-assets/dialogue-cast-1655.webp",3,2,2],
 "那由多":["story-assets/dialogue-cast-1655.webp",3,2,3],
 "ジェシカ":["story-assets/dialogue-cast-1655.webp",3,2,4],
 "四谷吏理":["story-assets/riri-memory-farewell.webp",4,1,0],
 "パッツェ":["story-assets/patze-memory-farewell.png",4,1,2],
 "アンジェ":["story-assets/dialogue-cast-reference-study.webp",4,2,5],
 "メイ":["story-assets/mei-memory-run.webp",4,1,0],
 "ヘルオル":["story-assets/dialogue-cast-others-1655.webp",4,2,5],
 "ナナシ":["story-assets/dialogue-cast-others-1655.webp",4,2,3],
 "アルゲノン":["story-assets/dialogue-cast-others-1655.webp",4,2,4],
 "タチバナ":["story-assets/dialogue-cast-others-1655.webp",4,2,6],
 "コロ":["../v1.6.54/rescue-koro.webp",4,1,0],
});

const loadedMemoryImages=new Map();let preloadPromise=null;
const urlFor=file=>new URL(file,base).href;
// The same patient outfit atlas used in the actual awakening field, viewed from the left.
const awakeningMage=Object.freeze(['../v1.6.54/sprite-art/mage-awakening-idle-walk.webp',8,3,6]);
const requiredMemoryUrls=()=>[...new Set([...Object.values(people).map(p=>urlFor(p[0])),...gestureFiles.map(p=>urlFor("story-assets/"+p+"?v=1226")),urlFor(awakeningMage[0])])];
function preloadStatus(){
 const values=[...loadedMemoryImages.values()];
 return {total:values.length,pending:values.filter(x=>x.state==="pending").length,failed:values.filter(x=>x.state==="failed").length};
}
function preload(onProgress,{retry=false}={}){
 if(preloadPromise&&(!retry||preloadStatus().pending))return preloadPromise;
 if(typeof Image!=="function")return Promise.resolve(preloadStatus());
 const jobs=requiredMemoryUrls().filter(url=>loadedMemoryImages.get(url)?.state!=="ready").map(url=>new Promise(resolve=>{
  const image=new Image(),entry={image,state:"pending"};loadedMemoryImages.set(url,entry);
  let timer=0;const finish=state=>{if(entry.state!=="pending")return;entry.state=state;clearTimeout(timer);try{onProgress?.(preloadStatus());}catch(e){}resolve(state);};
  const loaded=()=>{if(!(image.naturalWidth>0)){finish("failed");return;}if(typeof image.decode==="function"){Promise.resolve().then(()=>image.decode()).catch(()=>{}).then(()=>finish("ready"));}else finish("ready");};
  image.onload=loaded;image.onerror=()=>finish("failed");timer=setTimeout(()=>finish(image.naturalWidth>0?"ready":"failed"),30000);image.src=url;
  if(image.complete&&image.naturalWidth>0)loaded();
 }));
 preloadPromise=Promise.all(jobs).then(()=>preloadStatus());
 return preloadPromise;
}
const memoryAssetFailed=file=>loadedMemoryImages.get(urlFor(file))?.state==="failed";
const gestureRequirements={
 roza:["roza-memory-farewell-turn.webp"],nayuta:["nayuta-memory-pout.webp"],rain:["rain-memory-concern.webp","rain-memory-wind.webp"],jessica:["jessica-memory-farewell.webp"],riri:["riri-memory-farewell.webp"],tachibana:["tachibana-memory-farewell.png"],"ange-mei-koro":["ange-memory-run.webp","mei-memory-run.webp","koro-memory-run.webp"],nanashi:["nanashi-memory-farewell.png"],patze:["patze-memory-farewell.png"],hellor:["hellor-memory-gesture.webp"],algenon:["algenon-memory-farewell.png"]
};

const ep=id=>episodes.find(x=>x.id===id);
function make(tag,cl,text){const x=document.createElement(tag);if(cl)x.className=cl;if(text!=null)x.textContent=text;return x;}
function install(){
 if(document.getElementById("gedou-memory-style"))return;
 const css=make("style");css.id="gedou-memory-style";css.textContent=`
 .mem-scene{position:relative;isolation:isolate;display:flex;align-items:end;justify-content:center;overflow:hidden;width:100%;height:clamp(64px,18vw,130px);background:linear-gradient(#23374d,#151b25 73%,#4a444a 74%,#221a23);border:1px solid #715a61;border-radius:5px;box-sizing:border-box}
 .mem-scene::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.86;background:linear-gradient(0deg,#34242a 0 12%,transparent 13%),repeating-linear-gradient(90deg,transparent 0 16%,#09152155 16.5% 19%,transparent 19.5% 28%);}
 .mem-scene[data-place=lab]{background:linear-gradient(155deg,#a6c8da,#39596b 63%,#243747 64%,#15242d)}.mem-scene[data-place=lab]::before{background:repeating-linear-gradient(90deg,#ccd8da55 0 1.5%,transparent 1.5% 24%),linear-gradient(0deg,#334e63 0 20%,transparent 21%)}
 .mem-scene[data-place=ruins]{background:linear-gradient(#503c4e,#6f5d63 65%,#362c35 66%)}.mem-scene[data-place=ruins]::before{background:repeating-linear-gradient(101deg,#1a1724a0 0 10%,transparent 10% 22%)}
 .mem-scene[data-place=street]{background:linear-gradient(#4e5b76,#b37c6c 65%,#343c47 66%)}.mem-scene[data-place=street]::before{background:repeating-linear-gradient(90deg,#242936 0 11%,transparent 12% 18%,#493c48 18% 27%,transparent 28% 36%)}
 .mem-scene[data-place=wild]{background:radial-gradient(circle at 75% 29%,#fde1ad 0 10%,transparent 11%),linear-gradient(#354c6a,#bd8973 65%,#56423c 66%)}
 .mem-scene[data-place=cage]{background:linear-gradient(#3a4654,#7a98a6 62%,#29343d 63%)}.mem-scene[data-place=cage]::before{background:repeating-linear-gradient(90deg,#111d2bcc 0 2%,transparent 2% 14%)}
 .mem-scene[data-place=festival]{background:radial-gradient(circle at 20% 20%,#ffba8a 0 2%,transparent 2.5%),radial-gradient(circle at 70% 24%,#fbd68f 0 2.5%,transparent 3%),radial-gradient(circle at 48% 11%,#a9ccff 0 2%,transparent 3%),linear-gradient(#0c1a37,#322b56 67%,#503a3f 68%)}
 .mem-scene[data-place=war]{background:linear-gradient(#402428,#a44e42 60%,#302224 61%)}.mem-scene[data-place=war]::before{background:repeating-linear-gradient(120deg,transparent 0 18%,#2919239e 18% 22%,transparent 22% 35%)}
 .mem-scene[data-place=light]{background:radial-gradient(circle at 50% 25%,#ffffd8,#b4746c 32%,#482a43 70%,#271a28)}
 .mem-scene[data-place=table]{background:radial-gradient(ellipse at 50% 40%,#efbf76,#76513e 55%,#322a2d 85%)}.mem-scene[data-place=table]::before{background:linear-gradient(0deg,#462d21 0 19%,#9b6542 19% 23%,transparent 24%)}
 .mem-scene[data-place=room]{background:radial-gradient(ellipse at 50% 40%,#61758e,#252332 70%)}
 .mem-scene[data-place=sense]{background:radial-gradient(ellipse,#91815a,#241821 70%);align-items:center}

 /* Episode-specific small stage set: authored sprites, not a new illustration. */
 .mem-scene[data-episode]{align-items:flex-end;padding:0 4% 5%;gap:0}
 .mem-scene[data-episode] .mem-figure{height:78%;max-width:32%;flex:0 1 auto;z-index:2}
 .mem-scene[data-episode] .mem-figure+.mem-figure{margin-left:-5%}
 .mem-scene[data-episode] .mem-figure[data-person=コロ]{height:36%;max-width:22%;margin-bottom:0}
 .mem-scene[data-episode] .mem-figure[data-person=メイ]{height:45%;max-width:20%}
 .mem-prop{position:absolute;pointer-events:none;box-sizing:border-box;z-index:1}
 .mem-prop.bed{left:7%;bottom:5%;width:45%;height:26%;border:2px solid #a9c4d4;border-radius:10px;background:linear-gradient(#d4e6e9 0 35%,#516a82 36% 61%,#233640 62%);box-shadow:0 5px 0 #243748}
 .mem-prop.monitor{left:7%;top:8%;width:29%;height:23%;border:3px solid #263748;border-radius:4px;background:repeating-linear-gradient(0deg,#1b3e55 0 7%,#2f6071 8% 10%);box-shadow:0 0 12px #a2d8ea75}
 .mem-prop.monitor:after{content:"";position:absolute;inset:30% 5%;background:linear-gradient(135deg,transparent 40%,#7bf6df 41% 47%,transparent 48% 55%,#7bf6df 56% 61%,transparent 62%)}
 .mem-scene[data-episode=ep01] .mem-prop.bed{left:7%;width:49%;height:27%;bottom:6%}
 .mem-scene[data-episode=ep01] .mem-prop.bed::before{content:"";position:absolute;right:5%;top:5%;width:23%;height:40%;border-radius:4px;background:#d5e1e7}
 .mem-scene[data-episode=ep01] [data-person=メイジ]{position:absolute;left:31%;top:65%;height:70%;aspect-ratio:1;max-width:44%;margin:0;translate:-50% -50%;rotate:90deg;transform-origin:center;z-index:3}
 .mem-scene[data-episode=ep01] [data-person=レイン]{position:absolute;left:56%;bottom:0;height:85%;margin:0}
 .mem-prop.scarf{z-index:3;left:43%;top:44%;width:16%;height:6%;border-radius:35% 10% 40% 10%;background:#c33c33;transform:rotate(18deg);box-shadow:0 2px 1px #672226}
 .mem-prop.scarf:after{content:"";position:absolute;right:-12%;top:80%;width:68%;height:300%;background:#ae292d;clip-path:polygon(0 0,100% 13%,46% 100%,0 78%)}
 .mem-prop.console{left:5%;bottom:4%;width:90%;height:18%;background:linear-gradient(170deg,#415c72 0 15%,#a6c6d3 16% 24%,#1e3142 25%);border:2px solid #829aa9;border-radius:7px;z-index:3;opacity:.7}
 .mem-prop.shield{background:linear-gradient(120deg,#79cbda33,#f0deab42);border:2px solid #efcc8e;border-radius:49% 49% 16% 16%;width:30%;height:60%;right:14%;bottom:3%;z-index:1;box-shadow:0 0 12px #edbf7990}
 .mem-scene[data-episode=ep04] [data-person=ロザ]{z-index:4;height:85%;translate:3% 0}
 .mem-scene[data-episode=ep04] [data-person=コロ]{z-index:3;translate:-25% 0}
 .mem-prop.bowls{bottom:3%;left:6%;width:88%;height:24%;border-radius:50% 50% 10% 10%;background:radial-gradient(ellipse at 17% 37%,#e4c18a 0 7%,#77706a 8% 10%,transparent 11%),radial-gradient(ellipse at 38% 39%,#e4c18a 0 7%,#77706a 8% 10%,transparent 11%),radial-gradient(ellipse at 63% 37%,#e4c18a 0 7%,#77706a 8% 10%,transparent 11%),radial-gradient(ellipse at 83% 39%,#e4c18a 0 7%,#77706a 8% 10%,transparent 11%),linear-gradient(#9a6547,#583327);box-shadow:0 5px 0 #34221e;z-index:3}
 .mem-prop.threshold{left:57%;top:4%;width:27%;height:83%;border:4px solid #5d443b;border-bottom:0;background:radial-gradient(ellipse at 51% 62%,#ecedca,#d8b88655 45%,transparent 70%);box-shadow:0 0 15px #edc98a55}
 .mem-scene[data-episode=ep06] [data-person=那由多]{height:83%;translate:8% 0;z-index:4}
 .mem-scene[data-episode=ep06] [data-person=ヘルオル],.mem-scene[data-episode=ep06] [data-person=ナナシ]{opacity:.55;filter:brightness(.62);height:63%;z-index:1}
 .mem-prop.gate{width:48%;height:87%;left:26%;top:2%;border:4px solid #7895ae;background:repeating-linear-gradient(90deg,#2f4b5c 0 5%,#16263188 6% 16%);border-radius:50% 50% 0 0;box-shadow:0 0 10px #7bf1ff80}
 .mem-prop.gate:after{content:"";position:absolute;left:47%;top:46%;width:9%;aspect-ratio:1;border:3px solid #81d9ec;border-radius:50%;box-shadow:0 0 8px #7bf1ff}
 .mem-prop.firework{width:20%;aspect-ratio:1;top:1%;background:repeating-conic-gradient(from 10deg,#ffd99e 0deg 6deg,transparent 7deg 27deg);mask-image:radial-gradient(transparent 10%,#000 30% 50%,transparent 70%);opacity:.86;border-radius:50%}
 .mem-prop.firework.f1{left:6%;top:1%;scale:.75}.mem-prop.firework.f2{left:42%;top:0%;scale:1.1}.mem-prop.firework.f3{right:5%;top:4%;scale:.8;background:repeating-conic-gradient(from 12deg,#9aceff 0deg 5deg,transparent 7deg 28deg)}
 .mem-scene[data-episode=ep08] [data-person=パッツェ]{height:85%;z-index:4}
 .mem-prop.rubble{left:0;bottom:0;width:100%;height:13%;background:repeating-linear-gradient(110deg,#372c36 0 9%,#65515a 10% 14%,#45343a 15% 23%);clip-path:polygon(0 45%,10% 6%,20% 28%,30% 0,42% 61%,54% 15%,68% 45%,80% 19%,100% 45%,100% 100%,0 100%);z-index:3}
 .mem-scene[data-episode=ep09] [data-person=ジェシカ]{height:40%;rotate:90deg;scale:2.35;transform-origin:center center;translate:-5% -10%;z-index:4}
 .mem-scene[data-episode=ep09] [data-person=ヘルオル]{filter:brightness(.6);height:75%;z-index:1}
 .mem-prop.light-ring{left:29%;top:9%;width:42%;height:78%;border:2px solid #fad9a1;border-radius:50%;background:radial-gradient(ellipse,#fff8dc77,transparent 75%);box-shadow:0 0 18px #ffe8ac99,inset 0 0 15px #ffe8ac88}
 .mem-scene[data-episode=ep10] [data-person=パッツェ]{height:86%;z-index:4}
 .mem-prop.lantern{left:46%;bottom:18%;width:7%;height:21%;border:2px solid #735137;border-radius:12% 12% 20% 20%;background:radial-gradient(#fff2bf,#dca050);box-shadow:0 0 22px #ffc76e;z-index:4}
 .mem-figure{position:relative;display:block;background-repeat:no-repeat;aspect-ratio:192/220;height:100%;min-width:0;max-width:60%;flex:0 1 auto;image-rendering:pixelated;transform-origin:bottom center}
 .mem-scene .mem-figure+.mem-figure{margin-left:-12%}
 .mem-figure-fallback{display:grid;place-items:center;text-align:center;color:#ffd6ab;font-weight:700;border-radius:8px;background:#2e202a99!important;font-size:clamp(12px,3.8vw,18px)}
 .mem-figure[data-person=コロ]{aspect-ratio:96/80;height:42%;margin-bottom:3%}
 .mem-figure[data-person=メイ]{height:58%}
 .mem-figure[data-lost]::after{content:"";position:absolute;left:30%;top:17%;width:40%;height:32%;background:#0a090e;box-shadow:0 0 4px #09080b}
 .mem-figure[data-person=コロ][data-lost]::after{left:21%;top:13%;width:48%;height:50%}
 .mem-card{display:grid;gap:4px;padding:6px;border:1px solid #75615c;background:#201d2a;color:#ffe8c6;border-radius:7px;min-width:0;box-sizing:border-box}
 .mem-card h3{font-size:14px;margin:0}.mem-card p{font-size:12px;margin:0;line-height:1.55;color:#eee0d1}.mem-card .mem-quote{color:#d5b28d}
 /* Episode text must never be clipped by the compact burn dialog. Keep the artwork
    as large as space permits, reserving the quote and commentary's intrinsic height first.
    Only this card type changes: person/sense posters and farewell animation stay intact. */
 #burn-preview:has(>.mem-episode-preview){flex:1 1 0%;min-height:min-content;gap:5px}
 #burn-preview>.mem-episode-preview{display:flex;flex:1 1 0%;flex-direction:column;min-height:min-content;min-width:0;gap:5px;overflow:visible}
 #burn-preview>.mem-episode-preview>.mem-scene{flex:1 1 0%;height:auto!important;min-height:clamp(76px,19dvh,150px)!important;max-height:clamp(130px,37dvh,310px)}
 #burn-preview>.mem-episode-preview>.mem-caption{display:grid;flex:0 0 auto;grid-template-columns:minmax(0,1fr);gap:3px;min-width:0;max-width:100%;min-height:min-content;max-height:none;overflow:visible}
 #burn-preview>.mem-episode-preview>.mem-caption p{display:block;font-size:clamp(11px,3.05vw,15px);line-height:1.35;margin:0;padding:0;min-width:0;max-width:100%;max-height:none;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;line-break:strict;text-overflow:clip;overflow:visible;-webkit-line-clamp:unset;line-clamp:unset}
 #burn-preview>.mem-episode-preview>.mem-caption .mem-quote{color:#d5b28d}
 #burn-dialog:has(.mem-episode-preview) #burn-card-position{line-height:1.25;min-width:0;white-space:normal;overflow-wrap:anywhere;font-size:clamp(10px,2.9vw,12px)}
 #burn-dialog:has(.mem-episode-preview) #burn-choice{font-size:clamp(11px,3.05vw,13px);line-height:1.3;min-height:0;white-space:pre-wrap;overflow-wrap:anywhere}
 @media(max-width:390px){
  #burn-preview:has(>.mem-episode-preview){gap:4px;padding:5px}
  #burn-preview>.mem-episode-preview>.mem-caption p{font-size:clamp(11px,3.1vw,13px)}
 }
 @media(orientation:landscape) and (max-height:460px){
  #burn-preview>.mem-episode-preview{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:minmax(min-content,1fr);align-items:stretch;gap:9px}
  #burn-preview>.mem-episode-preview>.mem-scene{height:auto!important;min-height:clamp(78px,30dvh,130px)!important;max-height:none}
  #burn-preview>.mem-episode-preview>.mem-caption{align-self:center;min-height:min-content}
  #burn-preview>.mem-episode-preview>.mem-caption p{font-size:clamp(11px,3.2dvh,14px);line-height:1.35}
  #burn-dialog:has(.mem-episode-preview) #burn-choice{font-size:11px;line-height:1.25}
 }

 @media(orientation:landscape) and (max-height:350px){
  #burn-dialog[open]:has(.mem-episode-preview){padding:6px;gap:2px}
  #burn-dialog:has(.mem-episode-preview) h2{font-size:13px;line-height:1.15;margin:0}
  #burn-dialog:has(.mem-episode-preview)>p:not(#burn-choice):not(#burn-intro){font-size:11px;line-height:1.24;margin:0}
  #burn-dialog:has(.mem-episode-preview) #burn-categories button{min-height:24px;padding:2px}
  #burn-dialog:has(.mem-episode-preview) #burn-card-position{font-size:10.5px;margin:1px 0 2px}
  #burn-dialog:has(.mem-episode-preview) .burn-card-title{font-size:15px!important;line-height:1.2}
  #burn-dialog:has(.mem-episode-preview) #burn-actions{padding:2px 0}
  #burn-dialog:has(.mem-episode-preview) #burn-actions button{min-height:30px;padding-block:2px}
  #burn-preview>.mem-episode-preview>.mem-scene{min-height:clamp(70px,27dvh,120px)!important}
 }
 .mem-card[data-ash]{background:radial-gradient(ellipse,#30211d,#15131a);border-color:#58392b}.mem-card[data-ash] .mem-scene{filter:grayscale(1) brightness(.25);opacity:.4}.mem-card[data-ash] .mem-caption{color:transparent;text-shadow:0 0 8px #ac7757}
 .mem-sense{font:700 clamp(22px,7vw,46px) serif;color:#ffe3ac;text-shadow:0 0 15px #f38c44;}
 .mem-preview .mem-scene{height:clamp(92px,27dvh,192px)}
 .mem-selection[data-selection=roza] .mem-figure{animation:mem-roza-surprise .62s ease-out both}
 .mem-selection[data-selection=roza]::after{content:"！";position:absolute;left:64%;top:6%;font:700 clamp(18px,5vw,28px) sans-serif;color:#ffe6a0;text-shadow:0 2px 2px #252030;animation:mem-roza-mark .6s ease-out both;pointer-events:none}
 @keyframes mem-roza-surprise{0%{transform:none}25%{transform:translateY(-7%) scale(1.05)}50%{transform:translateY(-2%) rotate(-3deg)}100%{transform:none}}
 @keyframes mem-roza-mark{0%,10%{opacity:0;transform:translateY(7px) scale(.7)}25%,80%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0}}
 .mem-gesture .mem-figure{animation:mem-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=rain] .mem-figure{animation:mem-rain-fade 7s linear both}
 .mem-gesture[data-gesture=jessica] .mem-figure{animation:mem-jessica-sink 2.35s ease-in both}
 .mem-scene.mem-gesture[data-gesture=rain]::after{animation-duration:7s;opacity:.3}
 .mem-scene.mem-gesture[data-gesture=jessica]::after{animation-duration:2.35s}
 .mem-scene.mem-gesture[data-gesture=roza]::after{animation-duration:2.85s}
 .mem-gesture[data-gesture=roza] .mem-figure{animation:mem-roza-fade 2.85s ease-in both}
 .mem-gesture[data-gesture=nayuta] .mem-figure{animation:mem-nayuta-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=patze] .mem-figure[data-person=パッツェ]{animation:mem-patze-fade 2.05s ease-in both}
 .mem-scene.mem-gesture[data-gesture=patze]::after{animation-duration:2.05s}
 .mem-gesture[data-gesture=hellor] .mem-figure{animation:mem-hellor-farewell 2.05s ease-in both}
 .mem-gesture[data-gesture=riri] .mem-figure{animation:mem-riri-fade 3.4s linear both}
 .mem-scene.mem-gesture[data-gesture=riri]::after{animation-duration:3.4s}
 @keyframes mem-riri-fade{0%,52%{opacity:1;filter:none}75%{opacity:.65;filter:brightness(.92)}100%{opacity:0;filter:brightness(.4)}}
 .mem-gesture[data-gesture=tachibana] .mem-figure{animation:mem-tachibana-fade 2.35s ease-in both}
 .mem-scene.mem-gesture[data-gesture=tachibana]::after{animation-duration:2.35s}
 .mem-gesture[data-gesture=nanashi] .mem-figure{animation:mem-nanashi-ash 2.8s ease-out both}
 .mem-gesture[data-gesture=ange-mei-koro] .mem-figure{position:absolute;margin:0!important;height:var(--chase-size,42%)!important;aspect-ratio:192/220!important;left:24%;top:87%;transform-origin:center bottom;animation:mem-chase-fade 2.8s linear both,mem-chase-run 1.65s linear infinite;animation-delay:0s,var(--chase-phase,0s);will-change:transform,left,top,opacity}
 .mem-scene.mem-gesture[data-gesture=ange-mei-koro]::after{animation-duration:2.8s}
 .mem-scene.mem-gesture[data-gesture=nanashi]::after{animation-duration:2.8s}
 .mem-gesture[data-gesture=algenon] .mem-figure{animation:mem-algenon-mirage 2.1s ease-in both;transform-origin:center center}
 .mem-scene.mem-gesture[data-gesture=hellor]::after,.mem-scene.mem-gesture[data-gesture=algenon]::after{animation-duration:2.1s}
 .mem-gesture .mem-hand{display:block;position:absolute;width:11%;height:20%;background:#bf977f;border:1px solid #472d2b;border-radius:30%;top:25%;left:66%;transform-origin:bottom center;animation:mem-hand 1.35s ease both}
 .mem-gesture[data-gesture=roza] .mem-hand{animation:mem-scratch 1.35s ease both}
 .mem-gesture[data-gesture=nayuta] .mem-hand{top:47%;left:58%;animation:mem-point 1.35s ease both}
 .mem-gesture[data-gesture=hellor] .mem-hand::before{content:"";width:25%;height:70%;background:#be947a;position:absolute;bottom:90%;left:37%;border-radius:2px}
 .mem-scene.mem-gesture::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 100%,#ff9f50ab,transparent 70%);animation:mem-flame 1.35s both}
 @keyframes mem-fade{0%,35%{opacity:1}100%{opacity:0;filter:brightness(.15) sepia(1)}}
 @keyframes mem-tachibana-fade{0%,55%{opacity:1;filter:none}75%{opacity:.72;filter:brightness(.88)}100%{opacity:0;filter:brightness(.42)}}
 @keyframes mem-chase-fade{0%,34%{opacity:1}55%{opacity:.8}72%{opacity:.48}90%{opacity:.12}100%{opacity:0}}
 @keyframes mem-chase-run{0%,100%{left:25%;top:88%;transform:translate(-50%,-100%) scaleX(1);z-index:4}12.5%{left:50%;top:93%;transform:translate(-50%,-100%) scaleX(1) rotate(-3deg);z-index:4}25%{left:75%;top:88%;transform:translate(-50%,-100%) scaleX(1);z-index:4}37.5%{left:82%;top:72%;transform:translate(-50%,-100%) scaleX(-1);z-index:3}50%{left:74%;top:59%;transform:translate(-50%,-100%) scaleX(-1);z-index:2}62.5%{left:50%;top:54%;transform:translate(-50%,-100%) scaleX(-1) rotate(3deg);z-index:2}75%{left:26%;top:59%;transform:translate(-50%,-100%) scaleX(-1);z-index:2}87.5%{left:18%;top:74%;transform:translate(-50%,-100%) scaleX(1);z-index:3}}
 @keyframes mem-nanashi-ash{0%,54%{opacity:1;filter:none;transform:none}70%{opacity:.82;filter:brightness(.85);transform:none}88%{opacity:.35;filter:brightness(.7);transform:translateX(1%)}100%{opacity:0;filter:brightness(.5);transform:translateX(2%)}}
 @keyframes mem-hellor-farewell{0%,65%{opacity:1;filter:none}80%{opacity:.7;filter:brightness(.7) sepia(.3)}100%{opacity:0;filter:brightness(.15)}}
 @keyframes mem-algenon-mirage{0%,14%{opacity:1;transform:none;filter:none}28%{transform:translateX(2%) skewX(2deg);filter:blur(.35px)}42%{transform:translateX(-2%) skewX(-2deg);filter:blur(.6px)}55%{transform:translateX(2%) skewX(3deg);opacity:.9}70%{transform:translateX(-3%) skewX(-4deg);filter:blur(1px);opacity:.72}85%{transform:translateX(2%) skewX(5deg);filter:blur(1.6px);opacity:.45}100%{transform:skewX(-5deg) scaleX(1.04);filter:blur(2.5px);opacity:0}}
 @keyframes mem-rain-fade{0%,24%{opacity:1;filter:brightness(1)}38%{opacity:.84;filter:brightness(.96)}53%{opacity:.58;filter:brightness(.9)}70%{opacity:.28;filter:brightness(.8)}90%{opacity:.06;filter:brightness(.65)}100%{opacity:0;filter:brightness(.5)}}
 @keyframes mem-jessica-sink{0%,30%{opacity:1;transform:translateY(0)}82%{opacity:1;transform:translateY(73%)}100%{opacity:0;transform:translateY(112%);filter:brightness(.35)}}
 @keyframes mem-roza-fade{0%,74%{opacity:1;transform:none;filter:none}88%{opacity:.62;filter:brightness(.7) sepia(.4)}100%{opacity:0;filter:brightness(.2) sepia(.8)}}
 @keyframes mem-nayuta-fade{0%,68%{opacity:1;filter:none}100%{opacity:0;filter:brightness(.2)}}
 @keyframes mem-patze-fade{0%,70%{opacity:1;filter:none}100%{opacity:0;filter:brightness(.3)}}
 @keyframes mem-hand{0%,20%{opacity:0;rotate:-30deg}35%,70%{opacity:1;rotate:15deg}100%{opacity:0}}
 @keyframes mem-scratch{0%{opacity:0;rotate:-70deg}25%,40%{opacity:1;rotate:-40deg}55%{rotate:12deg}65%{rotate:-18deg}100%{opacity:0}}
 @keyframes mem-point{0%{opacity:0;rotate:30deg}18%,45%{opacity:1;rotate:-60deg}60%{rotate:-100deg}100%{opacity:0}}
 @keyframes mem-flame{0%,30%{opacity:0}70%{opacity:.9}100%{opacity:.1}}
 @media(prefers-reduced-motion:reduce){.mem-gesture[data-gesture=ange-mei-koro] .mem-figure{animation:mem-chase-fade .18s linear both!important;position:relative;margin:0!important;left:auto;top:auto;transform:none;will-change:auto}.mem-gesture .mem-figure,.mem-scene.mem-gesture::after,.mem-gesture .mem-hand,.mem-selection .mem-figure,.mem-selection::after{animation-duration:.18s!important}}
 `;document.head.append(css);
}
function figure(name,lost=[],fallback,variant=null){
 const f=make("span","mem-figure");f.dataset.person=name;f.setAttribute("aria-hidden","true");
 const p=variant||people[name];
 if(p&&!memoryAssetFailed(p[0])){const [file,cols,rows,i]=p;f.style.backgroundImage=`url("${new URL(file,base).href}")`;f.style.backgroundSize=`${cols*100}% ${rows*100}%`;f.style.backgroundPosition=`${cols>1?(i%cols)*100/(cols-1):0}% ${rows>1?Math.floor(i/cols)*100/(rows-1):0}%`;}
 else {const src=fallback?.(name);if(src){f.style.backgroundImage=`url("${src}")`;f.style.backgroundSize="contain";f.style.backgroundPosition="center bottom";}else {f.textContent=name;f.classList.add("mem-figure-fallback");}}
 if(lost.includes(name))f.dataset.lost="";
 return f;
}
const tableaux=Object.freeze({
 ep01:{props:["bed","monitor"],cast:["メイジ","レイン"]},
 ep02:{props:["scarf"],cast:["メイジ","レイン"]},
 ep03:{props:["console","monitor"],cast:["メイジ","ジェシカ","アンジェ","メイ"]},
 ep04:{props:["shield"],cast:["メイジ","レイン","ロザ","コロ"]},
 ep05:{props:["bowls"],cast:["メイジ","レイン","ロザ","那由多"]},
 ep06:{props:["threshold"],cast:["メイジ","ロザ","レイン","那由多","ヘルオル","ナナシ"]},
 ep07:{props:["gate"],cast:["メイジ","レイン","ロザ","那由多","タチバナ"]},
 ep08:{props:["firework f1","firework f2","firework f3"],cast:["メイジ","レイン","パッツェ","ロザ","那由多"]},
 ep09:{props:["rubble"],cast:["メイジ","レイン","ジェシカ","ヘルオル"]},
 ep10:{props:["light-ring"],cast:["メイジ","パッツェ","レイン","タチバナ"]},
 ep11:{props:["lantern","bowls"],cast:["メイジ","レイン","ロザ","那由多"]}
});
function scene({id,cast=[],location="room",sense=null,lost=[],fallback}={}){
 install();const div=make("div","mem-scene");div.dataset.place=location;
 const tableau=tableaux[id];if(tableau){div.dataset.episode=id;cast=tableau.cast;for(const prop of tableau.props){const p=make("span","mem-prop "+prop);p.setAttribute("aria-hidden","true");div.append(p);}}
 if(sense)div.append(make("span","mem-sense",({ear:"◖",vision:"◉",balance:"◇"})[sense]||""));
 else for(const n of cast)div.append(figure(n,lost,fallback,id==='ep01'&&n==='メイジ'?awakeningMage:null));
 return div;
}
function card(id,{lost=[],fallback,ash=false,caption=true,displayText=text=>text}={}){
 const e=ep(id);if(!e)return null;
 const el=make("div","mem-card");if(ash)el.dataset.ash="";
 el.append(scene({...e,lost,fallback}));const row=make("div","mem-caption");
 row.append(make("h3",null,`EP${String(e.number).padStart(2,"0")}　${e.title}`));
 if(caption){const redact=t=>lost.reduce((out,n)=>out.replaceAll(n==="メイ"?/メイ(?!ジ)/g:n,"■■■"),t);row.append(make("p","mem-quote",displayText(redact(e.quote))),make("p",null,displayText(redact(e.comment))));}
 el.append(row);return el;
}
function preview(spec,{lost=[],fallback,displayText=text=>text}={}){
 const e=ep(spec.id);
 if(e){const div=card(e.id,{lost,fallback,displayText});div.classList.add("mem-preview","mem-episode-preview");return div;}
 const d=make("div","mem-preview");d.append(scene({cast:spec.lost||[],sense:spec.sense,location:spec.sense?"sense":"room",lost,fallback}));return d;
}
// Selection (1.5) only: a pre-existing surprised pose, never consumes the memory.
const rozaSelectionTokens=new WeakMap();
function select(view,spec){
 const field=view?.querySelector(".mem-scene"),target=field?.querySelector(".mem-figure");
 if(!field||!target||spec.id!=="roza")return;
 // A deliberate beat of silence before Roza realizes he was selected.
 const token={};rozaSelectionTokens.set(field,token);
 setTimeout(()=>{
  if(!field.isConnected||field.dataset.gesture||rozaSelectionTokens.get(field)!==token)return;
  field.dataset.selection="roza";field.classList.add("mem-selection");
  target.style.backgroundPosition="100% 100%"; // Surprise, self-pointing pose.
 },440);
}
function animate(view,spec){
 const field=view?.querySelector(".mem-scene");if(!field)return;
 const kind=spec.id;
 field.classList.remove("mem-selection");delete field.dataset.selection;
 field.dataset.gesture=kind;field.classList.add("mem-gesture");
 if((gestureRequirements[kind]||[]).some(file=>memoryAssetFailed("story-assets/"+file+"?v=1226")))return kind==="rain"?7020:2820;
 const target=field.querySelector(".mem-figure");
 if(kind==="roza"&&target){
  target.style.backgroundImage=`url("${new URL("story-assets/roza-memory-farewell-turn.webp?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=i=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["front","eyes-closed-sigh","turning-away","farewell"][i];};
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)pose(3);else{pose(0);setTimeout(()=>pose(1),240);setTimeout(()=>pose(2),1000);setTimeout(()=>pose(3),1660);}
  return 2870;
 }else if(kind==="nayuta"&&target){
  target.style.backgroundImage=`url("${new URL("story-assets/nayuta-memory-pout.webp?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=(i)=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["neutral","self-point","puffed-cheeks","pouting-away"][i];};
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)pose(3);else{pose(0);setTimeout(()=>pose(1),120);setTimeout(()=>pose(2),460);setTimeout(()=>pose(3),820);}
 }else if((kind==="rain"||kind==="jessica")&&target){
  const isRain=kind==="rain",file=isRain?"rain-memory-concern.webp":"jessica-memory-farewell.webp",reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  target.style.backgroundImage=`url("${new URL("story-assets/"+file+"?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=(i)=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=(isRain?"wind-":"thumb-")+i;};
  if(reduced)pose(3);
  else if(isRain){
   const expression=(i)=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["steady","concerned","concealing-concern","resolute"][i];};
   expression(0);setTimeout(()=>expression(1),180);setTimeout(()=>expression(2),610);setTimeout(()=>expression(3),1060);
   const startWind=()=>{if(!field.isConnected)return;target.style.backgroundImage=`url("${new URL("story-assets/rain-memory-wind.webp?v=1226",base).href}")`;pose(0);};
   setTimeout(startWind,1580);const wave=[0,1,2,3,2,1];for(let step=1;1580+step*180<7000;step++)setTimeout(()=>pose(wave[step%wave.length]),1580+step*180);
  }else{pose(0);setTimeout(()=>pose(1),140);setTimeout(()=>pose(2),360);setTimeout(()=>pose(3),620);}
  return isRain?7020:2370;
 }else if(kind==="riri"&&target){
  target.style.backgroundImage=`url("${new URL("story-assets/riri-memory-farewell.webp?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=i=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["quiet","hand-to-heart","offer-self","entrust-rain"][i];};
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)pose(3);else{pose(0);setTimeout(()=>pose(1),350);setTimeout(()=>pose(2),830);setTimeout(()=>pose(3),1450);}
  return 3420;
 }else if(kind==="tachibana"&&target){
  target.style.backgroundImage=`url("${new URL("story-assets/tachibana-memory-farewell.png?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=i=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["neutral","eyes-closing","closed-mouth-smile","satisfied"][i];};
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)pose(3);else{pose(0);setTimeout(()=>pose(1),230);setTimeout(()=>pose(2),540);setTimeout(()=>pose(3),900);}
  return 2370;
 }else if(kind==="ange-mei-koro"){
  const chase=[["コロ","koro-memory-run.webp","50%",-.76],["メイ","mei-memory-run.webp","50%",-.38],["アンジェ","ange-memory-run.webp","50%",0]],reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  for(const [person,file,size,phase] of chase){
   const actor=field.querySelector(`[data-person="${person}"]`);if(!actor)continue;
   actor.style.setProperty("--chase-size",size);actor.style.setProperty("--chase-phase",phase+"s");actor.style.backgroundImage=`url("${new URL("story-assets/"+file+"?v=1226",base).href}")`;actor.style.backgroundSize="400% 100%";
   const pose=i=>{if(!field.isConnected)return;actor.style.backgroundPosition=`${i*100/3}% 0%`;actor.dataset.pose="run-"+i;};pose(0);
   if(!reduced)for(let step=1;step*120<2800;step++)setTimeout(()=>pose(step%4),step*120);
  }
  return 2820;
 }else if(kind==="nanashi"&&target){
  target.style.backgroundImage=`url("${new URL("story-assets/nanashi-memory-farewell.png?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=i=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["standing","collapsing","prone","ash"][i];};
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)pose(3);else{pose(0);setTimeout(()=>pose(1),320);setTimeout(()=>pose(2),900);setTimeout(()=>pose(3),1500);}
  return 2820;
 }else if(kind==="patze"&&target){
  target.style.backgroundImage=`url("${new URL("story-assets/patze-memory-farewell.png?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=(i)=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=["back","turning","smile","bright-smile"][i];};
  if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)pose(3);else{pose(0);setTimeout(()=>pose(1),220);setTimeout(()=>pose(2),460);setTimeout(()=>pose(3),780);}
  return 2070;
 }else if((kind==="hellor"||kind==="algenon")&&target){
  const isHellor=kind==="hellor",file=isHellor?"hellor-memory-gesture.webp":"algenon-memory-farewell.png",reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  target.style.backgroundImage=`url("${new URL("story-assets/"+file+"?v=1226",base).href}")`;target.style.backgroundSize="400% 100%";
  const pose=(i)=>{if(!field.isConnected)return;target.style.backgroundPosition=`${i*100/3}% 0%`;target.dataset.pose=(isHellor?["neutral","finger-raised","three-white-eyes","sneer"]:["neutral","haze","breaking-outline","vanishing-outline"])[i];};
  if(reduced)pose(3);else{pose(0);for(const [ms,i] of (isHellor?[[180,1],[520,2],[870,3]]:[[330,1],[760,2],[1250,3]]))setTimeout(()=>pose(i),ms);}
  return isHellor?2070:2120;
 }
 return 1370;
}
window.GedouMemoryCollection=Object.freeze({episodes,ep,install,figure,scene,card,preview,select,animate,preload,preloadStatus,requiredMemoryUrls});
})();
