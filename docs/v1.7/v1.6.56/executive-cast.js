/* Shared display identity for the six executives. Legacy battle-art keys and timeline anchors stay unchanged. */
(function(){
 const entries=Object.freeze([
  {side:"enemy",legacy:"武人",name:"グスタフ",short:"グス"},
  {side:"enemy2",legacy:"幹部1",name:"ギルバート",short:"ギル"},
  {side:"enemy3",legacy:"幹部2",name:"六式",short:"六式"},
  {side:"enemy4",legacy:"幹部3",name:"ヴェノム",short:"ヴェ"},
  {side:"enemy5",legacy:"幹部4",name:"ピークス",short:"ピー"},
  {side:"enemy6",legacy:"幹部5",name:"九龍",short:"九龍",reading:"クーロン"}
 ].map(Object.freeze));
 const src=new URL("story-assets/six-executive-faces.webp?v=1226",document.currentScript.src).href;
 const bySide=side=>entries.find(e=>e.side===side);
 function speakerName(name,text){
  if(name==="武人")return "グスタフ";
  if(name==="後継機")return "ピークス";
  if(name!=="幹部")return name;
  if(/こちらは6人|俺たちが……たった一人/.test(text))return "ギルバート";
  if(/殲滅スル|バトルレコードヲ/.test(text))return "六式";
  if(/スクラップにしてやる|クソァ/.test(text))return "ヴェノム";
  return name;
 }
 function portrait(name){const i=entries.findIndex(e=>e.name===name);return i<0?null:{src,width:1152,height:768,x:(i%3)*384,y:Math.floor(i/3)*384,w:384,h:384};}
 window.GedouExecutiveCast=Object.freeze({entries,bySide,speakerName,portrait});
})();
