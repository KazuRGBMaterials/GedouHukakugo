/* Reconstructed from author log 007-0111–0123 and 005-0558; artwork is shared with the approved conversation sprites. */
(function(){
"use strict";
const base=new URL('./',document.currentScript.src);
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
 "パッツェ":["story-assets/dialogue-cast-support-1655.webp",2,2,0],
 "アンジェ":["story-assets/dialogue-cast-reference-study.webp",4,2,5],
 "ヘルオル":["story-assets/dialogue-cast-others-1655.webp",4,2,5],
 "ナナシ":["story-assets/dialogue-cast-others-1655.webp",4,2,3],
 "アルゲノン":["story-assets/dialogue-cast-others-1655.webp",4,2,4],
 "タチバナ":["story-assets/dialogue-cast-others-1655.webp",4,2,6],
 "コロ":["../v1.6.54/rescue-koro.webp",4,1,0],
});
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
 .mem-figure{position:relative;display:block;background-repeat:no-repeat;aspect-ratio:192/220;height:100%;min-width:0;max-width:60%;flex:0 1 auto;image-rendering:pixelated;transform-origin:bottom center}
 .mem-scene .mem-figure+.mem-figure{margin-left:-12%}
 .mem-figure[data-person=コロ]{aspect-ratio:96/80;height:42%;margin-bottom:3%}
 .mem-figure[data-person=メイ]{height:58%}
 .mem-figure[data-lost]::after{content:"";position:absolute;left:30%;top:17%;width:40%;height:32%;background:#0a090e;box-shadow:0 0 4px #09080b}
 .mem-figure[data-person=コロ][data-lost]::after{left:21%;top:13%;width:48%;height:50%}
 .mem-card{display:grid;gap:4px;padding:6px;border:1px solid #75615c;background:#201d2a;color:#ffe8c6;border-radius:7px;min-width:0;box-sizing:border-box}
 .mem-card h3{font-size:14px;margin:0}.mem-card p{font-size:12px;margin:0;line-height:1.55;color:#eee0d1}.mem-card .mem-quote{color:#d5b28d}
 .mem-card[data-ash]{background:radial-gradient(ellipse,#30211d,#15131a);border-color:#58392b}.mem-card[data-ash] .mem-scene{filter:grayscale(1) brightness(.25);opacity:.4}.mem-card[data-ash] .mem-caption{color:transparent;text-shadow:0 0 8px #ac7757}
 .mem-sense{font:700 clamp(22px,7vw,46px) serif;color:#ffe3ac;text-shadow:0 0 15px #f38c44;}
 .mem-preview .mem-scene{height:clamp(92px,27dvh,192px)}
 .mem-gesture .mem-figure{animation:mem-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=rain] .mem-figure{animation:mem-rain-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=roza] .mem-figure{animation:mem-roza-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=nayuta] .mem-figure{animation:mem-nayuta-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=patze] .mem-figure[data-person=パッツェ]{animation:mem-patze-fade 1.35s ease-in both}
 .mem-gesture[data-gesture=hellor] .mem-figure{animation:mem-roza-fade 1.35s ease-in both}
 .mem-gesture .mem-hand{display:block;position:absolute;width:11%;height:20%;background:#bf977f;border:1px solid #472d2b;border-radius:30%;top:25%;left:66%;transform-origin:bottom center;animation:mem-hand 1.35s ease both}
 .mem-gesture[data-gesture=roza] .mem-hand{animation:mem-scratch 1.35s ease both}
 .mem-gesture[data-gesture=nayuta] .mem-hand{top:47%;left:58%;animation:mem-point 1.35s ease both}
 .mem-gesture[data-gesture=hellor] .mem-hand::before{content:"";width:25%;height:70%;background:#be947a;position:absolute;bottom:90%;left:37%;border-radius:2px}
 .mem-scene.mem-gesture::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 100%,#ff9f50ab,transparent 70%);animation:mem-flame 1.35s both}
 @keyframes mem-fade{0%,35%{opacity:1}100%{opacity:0;filter:brightness(.15) sepia(1)}}
 @keyframes mem-rain-fade{0%,58%{opacity:1;transform:none}100%{opacity:0;filter:brightness(.2)}}
 @keyframes mem-roza-fade{0%{translate:0 0}13%{translate:0 -7%}30%{translate:0 0}50%{transform:scaleX(-1);opacity:1}100%{transform:scaleX(-1);opacity:0;filter:brightness(.15)}}
 @keyframes mem-nayuta-fade{0%{transform:none}18%{transform:scale(1.08)}45%{transform:rotate(-4deg)}60%{transform:rotate(-4deg);opacity:1}100%{opacity:0;filter:brightness(.2)}}
 @keyframes mem-patze-fade{0%{transform:scaleX(-1)}40%,65%{transform:scaleX(1);opacity:1}100%{opacity:0}}
 @keyframes mem-hand{0%,20%{opacity:0;rotate:-30deg}35%,70%{opacity:1;rotate:15deg}100%{opacity:0}}
 @keyframes mem-scratch{0%{opacity:0;rotate:-70deg}25%,40%{opacity:1;rotate:-40deg}55%{rotate:12deg}65%{rotate:-18deg}100%{opacity:0}}
 @keyframes mem-point{0%{opacity:0;rotate:30deg}18%,45%{opacity:1;rotate:-60deg}60%{rotate:-100deg}100%{opacity:0}}
 @keyframes mem-flame{0%,30%{opacity:0}70%{opacity:.9}100%{opacity:.1}}
 @media(prefers-reduced-motion:reduce){.mem-gesture .mem-figure,.mem-scene.mem-gesture::after,.mem-gesture .mem-hand{animation-duration:.18s!important}}
 `;document.head.append(css);
}
function figure(name,lost=[],fallback){
 const f=make("span","mem-figure");f.dataset.person=name;f.setAttribute("aria-hidden","true");
 const p=people[name];
 if(p){const [file,cols,rows,i]=p;f.style.backgroundImage=`url("${new URL(file,base).href}")`;f.style.backgroundSize=`${cols*100}% ${rows*100}%`;f.style.backgroundPosition=`${cols>1?(i%cols)*100/(cols-1):0}% ${rows>1?Math.floor(i/cols)*100/(rows-1):0}%`;}
 else {const src=fallback?.(name);if(src){f.style.backgroundImage=`url("${src}")`;f.style.backgroundSize="contain";f.style.backgroundPosition="center bottom";}else f.textContent=name;}
 if(lost.includes(name))f.dataset.lost="";
 return f;
}
function scene({cast=[],location="room",sense=null,lost=[],fallback}={}){
 install();const div=make("div","mem-scene");div.dataset.place=location;
 if(sense)div.append(make("span","mem-sense",({ear:"◖",vision:"◉",balance:"◇"})[sense]||""));
 else for(const n of cast)div.append(figure(n,lost,fallback));
 return div;
}
function card(id,{lost=[],fallback,ash=false,caption=true}={}){
 const e=ep(id);if(!e)return null;
 const el=make("div","mem-card");if(ash)el.dataset.ash="";
 el.append(scene({...e,lost,fallback}));const row=make("div","mem-caption");
 row.append(make("h3",null,`EP${String(e.number).padStart(2,"0")}　${e.title}`));
 if(caption){const redact=t=>lost.reduce((out,n)=>out.replaceAll(n==="メイ"?/メイ(?!ジ)/g:n,"■■■"),t);row.append(make("p","mem-quote",redact(e.quote)),make("p",null,redact(e.comment)));}
 el.append(row);return el;
}
function preview(spec,{lost=[],fallback}={}){
 const e=ep(spec.id);
 if(e){const div=card(e.id,{lost,fallback});div.classList.add("mem-preview");return div;}
 const d=make("div","mem-preview");d.append(scene({cast:spec.lost||[],sense:spec.sense,location:spec.sense?"sense":"room",lost,fallback}));return d;
}
function animate(view,spec){
 const field=view?.querySelector(".mem-scene");if(!field)return;
 const kind=spec.id==="ep10"?"patze":spec.id;
 field.dataset.gesture=kind;field.classList.add("mem-gesture");
 if(["roza","nayuta","hellor","rain"].includes(kind)){const target=field.querySelector(".mem-figure");if(target)target.append(make("span","mem-hand"))}
}
window.GedouMemoryCollection=Object.freeze({episodes,ep,install,figure,scene,card,preview,animate});
})();
