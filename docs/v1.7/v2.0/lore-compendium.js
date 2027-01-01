/* Read-only player-facing lore. Reveal by validated story progress, never by URL or trial.
   Author notes are limited to confirmed facts; future-work revelations remain unshown.
   'after' means the chapter has been completed, not merely entered. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GedouLore=api;})(globalThis,()=>{
'use strict';
const UNKNOWN='未判明',LATE='物語の進行で解放';
const known=v=>({value:v,kind:'confirmed'}),unrevealed=()=>({value:LATE,kind:'locked'}),unknown=()=>({value:UNKNOWN,kind:'unknown'});
const at=(after,values)=>({after,values}),end=values=>({full:true,values});
const character=(id,name,group,after,short,period,origin,world,source,art=null,extra=[])=>({id,name,group,after,short,period,origin,world,source,art,extra});
const exec=(id,name,epithet,short,period,origin,world,source)=>character(id,name,'逸史六傑',13,short,period,origin,world,source,{executive:true},[{after:13,values:{epithet}}]);
const characters=[
 character('mage','メイジ','仲間',1,'ラボで目覚めた、過去の記憶を持たない戦闘能力の高い人物。',known('灼道本編の時代に覚醒'),known('遺跡で発掘されたワーム細胞の移植を受けた素体'),unknown(),'本編「覚醒」',{studio:'mage-base-1'},[
  at(8,{origin:known('素体は四谷吏理。発掘されたM-AGE細胞を移植。'),description:'仲間との暮らしを通じ、言葉や人間の心の意味を知っていく。'}),
  end({description:'世界を守るため、感覚や仲間との記憶を力に変えた。帰還後も、失われた記憶を持つまま自らの任務を果たす。'})
 ]),
 character('rain','レイン・バラード','仲間',1,'青い髪の研究者。メイジの覚醒に立ち会い、彼を支える。',known('灼道本編の時代に登場（出生年は未判明）'),unknown(),unknown(),'本編「覚醒」',{studio:'rain-bun-neutral',who:'レイン'},[
  at(2,{origin:known('バラード家。父はジオ、妹はニナ。'),description:'行方の分からない父と妹を捜す探究者。'}),
  end({description:'決戦後もメイジの帰還を待った。ロザと結ばれ、ヒルダを育て、テイマーを製作した。'})
 ]),
 character('ange','アンジェ','仲間',3,'メイやジェシカと暮らしている。レインたちを迎える穏やかな人物。',known('灼道本編の時代に登場（出生年は未判明）'),unknown(),unknown(),'本編「寒色の姉妹たち」',{file:'story-assets/dialogue-cast-reference-study.webp',cols:4,rows:2,index:5}),
 character('jessica','ジェシカ','仲間',3,'豪快な口調を持つ機械の仲間。レインたちを気にかけている。',known('灼道本編の時代に登場（出生年は未判明）'),unknown(),unknown(),'本編「寒色の姉妹たち」',{file:'story-assets/dialogue-cast-1655.webp',cols:3,rows:2,index:4},[
  at(9,{description:'戦いの中で、仲間を守り、レインとパッツェの幸せを願った。'})
 ]),
 character('mei','メイ','仲間',3,'アンジェたちと暮らす小型の機械犬。',known('灼道本編の時代に登場（出生年は未判明）'),unknown(),unknown(),'本編「寒色の姉妹たち」'),
 character('roza','ロザ・ウィルハット','仲間',4,'元警官。悪態をつきながらも、危険に晒される者を見過ごせない剣士。',known('灼道本編の時代に登場（出生年は未判明）'),unknown(),unknown(),'本編「臆病な番犬」・劇中資料',{studio:'roza-base-1',who:'ロザ'},[
  at(8,{description:'身近な人と仲間を守るため、恐れを抱えながら立ち向かう。'}),
  end({description:'地上決戦後、白髪となる。レインと結ばれヒルダの父となった。後の戦争へ旅立ち、帰らなかった。',art:{studio:'roza-white-neutral-1231',who:'ロザ'}})
 ]),
 character('koro','コロ','仲間',4,'ロザに飼われ、大切にされている犬。',known('灼道本編の時代に登場（出生年は未判明）'),unknown(),unknown(),'本編「臆病な番犬」',null,[
  end({description:'ロザの最後の出立の頃にも生きており、伴侶と子犬三匹がいる。ヒルダの旅にもコロの系譜の犬が同行する（作者確定設定）。'})
 ]),
 character('nayuta','茜色のナユタ（那由多）','仲間',5,'炎を操る妖狐。因果なき災厄の四天王として姿を現した。',unknown(),unknown(),unrevealed(),'本編「茜色の妖狐」',{studio:'nayuta-base-1',who:'那由多'},[
  at(6,{description:'ロザとレインたちとの出会いを経て、仲間として迎えられる。'}),
  at(13,{world:known('アルゲノンの世界から来た（本人はその記憶を持たないとアルゲノンは語る）。')}),
  end({description:'修行を経て九尾となる。後に地上決戦へ駆け付け、生き残った仲間との別れを迎えた。'})
 ]),
 character('hellor','ヘルオル','因果なき災厄',5,'四天王の一人。強力な闘気と、相手を試すような残酷な戦い方をする。',unknown(),unknown(),unknown(),'本編「茜色の妖狐」・「因果無き災厄 I」',{file:'story-assets/dialogue-cast-others-1655.webp',cols:4,rows:2,index:5},[
  at(9,{description:'守りをも貫く技「蹂躙する人知（タイラント）」を持つ。'}),
  end({description:'地上決戦ではレイン、ロザ、九尾の那由多と対峙する。正史との関係・来歴の詳細は未判明。'})
 ]),
 character('algenon','アルゲノン','因果なき災厄',5,'因果なき災厄の頭領。那由多に手を差し伸べ、四天王にした人物。',unknown(),unknown(),unrevealed(),'本編「茜色の妖狐」',{file:'story-assets/dialogue-cast-others-1655.webp',cols:4,rows:2,index:4},[
  at(13,{period:known('別世界の歴史を背負う。具体的な年代は未判明。'),world:known('メイジたちの世界とは異なる世界線。'),description:'自らの世界の存続をかけ、メイジの世界と代理戦争を行う。仲間を自分の世界に複製する誘いも持ちかけた。'})
 ]),
 character('nanashi','ナナシ','因果なき災厄',6,'鎌を振るう戦闘員。磁力を利用し、追い詰めた敵に連撃を浴びせる。',unknown(),unknown(),unknown(),'本編「因果無き災厄 I」',{file:'story-assets/dialogue-cast-others-1655.webp',cols:4,rows:2,index:3}),
 character('tachibana','タチバナ','仲間',7,'剣を扱う頼もしい協力者。メイジとも手合わせをする。',unrevealed(),unknown(),unknown(),'本編「鳥籠の厳父」',{file:'story-assets/dialogue-cast-others-1655.webp',cols:4,rows:2,index:6},[
  at(10,{description:'カクリの盾を狙い続け、メイジに決着の道を残した。'}),
  end({period:known('灼道以前の議場にも登場する人物'),origin:known('プロローグで社会的責任担当として描かれた。'),description:'義眼は世界の調整機能の一つ（作者確定設定）。'})
 ]),
 character('cage','ＣＡＧＥ（C-AGE）','設備・存在',7,'居住者の安全を確認できないとして退去を認めない管理存在。',unknown(),known('居住区の管理存在。'),unknown(),'本編「鳥籠の厳父」・作者確定設定',null,[
  end({description:'外界の安全を保証するという使命が、居住者を閉じ込める結果となった。須藤煌星が用意した世界の調整機能群に属する。'})
 ]),
 character('patze','パッツェ','仲間',8,'メイジとレインの要素を受け継ぐ。那由多と親しく、仲間たちと過ごす。',known('灼道本編の時代に作られた'),known('メイジの戦闘データ・ワーム細胞、レインの幼少期の思考データを持つ。'),unknown(),'本編「無機の心」',{file:'story-assets/patze-memory-farewell.png',cols:4,rows:1,index:2},[
  at(10,{description:'仲間を守るために自らを犠牲にした。残されたコアはメイジの左腕に移植された。'})
 ]),
 character('riri','四谷吏理（リリ）','バラード家と過去',8,'幼いレインたちと過ごした少年。メイジの素体となった人物。',known('灼道以前の学生時代から、バラード家に保護された時期へ'),known('バラード家に保護された。レインを庇った後、記憶を失い眠り続けた。'),unknown(),'本編「覚醒」・「無機の心」・作者確定設定'),
 character('geo','ジオ・バラード','バラード家と過去',8,'レインとニナの父。遺跡の研究・探索をしていた科学者。',known('レインの幼少期・灼道本編以前'),unknown(),unknown(),'本編「蒼髪の探究者」・「無機の心」'),
 character('nina','ニナ','バラード家と過去',2,'レインの妹。レインが行方を捜している人物。',known('レインの幼少期から続く時代'),known('バラード家。ジオの娘。'),unknown(),'本編「蒼髪の探究者」',null,[
  end({description:'メイジの細胞を採取したことが描かれる。その後、小さな子の手を引いて歩く姿がある。リタとの関係の真相は本編で断定されていない。'})
 ]),
 character('pierrot','ピエロ','因果なき災厄',10,'四天王の一人。タチバナたちの戦線に姿を現す。',unknown(),unknown(),unknown(),'本編「因果無き災厄 II」・作者確定設定',null),
 character('kakuri','空絶のカクリ','因果なき災厄',10,'四天王の一人。堅固な盾を持ち、メイジたちの前に立ちはだかる。',unknown(),unknown(),unknown(),'本編「因果無き災厄 II」',{file:'story-assets/dialogue-cast-others-1655.webp',cols:4,rows:2,index:7}),
 exec('gustav','グスタフ','不動のグスタフ','武人。空絶のカクリに勝った相手と、自ら戦って力量を見極めようとする。',unknown(),unknown(),unknown(),'本編「炎のさだめ」・作者確定の名前'),
 exec('gilbert','ギルバート','鉄陣のギルバート','六人の人数差を優位と考える幹部。',unknown(),unknown(),unknown(),'本編「炎のさだめ」・作者確定の名前'),
 exec('rokushiki','六式','殲滅の六式','殲滅を目的とする機械の幹部。戦闘記録を転送する。',unknown(),unknown(),unknown(),'本編「炎のさだめ」・作者確定の名前'),
 exec('venom','ヴェノム','暴砕のヴェノム','粗暴で、敵をスクラップにすると言い放つ。',unknown(),unknown(),unknown(),'本編「炎のさだめ」・作者確定の名前'),
 exec('peaks','ピークス','凌駕のピークス','メイジを自身の旧型と見なし、反応速度・演算能力・出力の優越を主張する後継機。',known('主人公たちに近い世界線の数十年先（相対年代）'),known('ワーム／サイボーグ技術が進んだ時代の後継機。技術規格の源流はレインのM-AGEへの施術にあるが、本人は知らない。'),known('主人公たちと近い世界線の未来。厳密な西暦・分岐点は未判明。'),'本編「炎のさだめ」・作者確定設定'),
 exec('kowloon','九龍（クーロン）','終刃の九龍','言葉を発さない攻撃者。倒された後にも最後の攻撃を放つ。',unknown(),unknown(),unknown(),'本編「炎のさだめ」・作者確定の名前'),
 { ...character('rita','リタ・ウェイン','バラード家と過去',0,'レインとニナの母。家族の過去に深く関わる。',known('灼道以前の学生時代・バラード家の時代'),unknown(),unknown(),'プロローグ映像・作者確定設定'),full:true},
 { ...character('hilda','ヒルダ・ウィルハット','その後の人物',0,'レインとロザの娘。荒野から人里へ向かう。',known('地上決戦後に生まれ、後代へ続く時代'),known('レインとロザの家庭。'),known('メイジたちが守った世界の後代。'),'本編エピローグ・作者確定設定',{file:'story-assets/dialogue-cast-epilogue-1227.png',cols:3,rows:1,index:2},[
  end({description:'未開の地を農地へ変え、飢餓を人類から遠ざけた。後代ではパンを食べられることさえ彼女の功績と言われる。'})
 ]),full:true},
 { ...character('tamer','テイマー','その後の人物',0,'レインが後に製作した存在。レインに似た容姿を持つ。',known('灼道本編の決戦後、長い年月が流れた頃'),known('レインが製作した。'),known('メイジたちが守った世界の後代。'),'エピローグ映像・作者確定設定',{file:'story-assets/dialogue-cast-epilogue-1227.png',cols:3,rows:1,index:0},[
  end({description:'長い時間を経て地上へ帰還したメイジの傍らに現れる。'})
 ]),full:true},
 { ...character('kosei','須藤 煌星','バラード家と過去',0,'プロジェクト・ノアを起案した人物。',known('灼道以前の議場の時代'),unknown(),unknown(),'プロローグ・作者確定設定',null,[
  end({description:'M-AGE、C-AGE、タチバナの義眼、バベル、方舟、次元城といった世界の調整機能を用意した。'})
 ]),full:true},
 { ...character('youth','終幕の青年','その後の人物',0,'最後の場面で行方不明者の情報を見つめ、助けに行くと誓う。',unknown(),unknown(),unknown(),'エピローグ終幕（本編で名前は出さない）'),full:true}
];
const archives=[
 {id:'timeline',title:'年表・時系列',intro:'作中で判明する相対年代。作品内の西暦や年数を勝手に補わない。',items:[
  ['灼道以前','プロジェクト・ノアの議場。人類の存続をめぐる計画が進められる。タチバナ、須藤煌星らが描かれる。','本編「プロローグ」'],
  ['レイン10歳／ニナ6歳','バラード家が、制服のまま倒れていた四谷吏理を保護する。','作者確定設定／プロローグ映像'],
  ['レイン11歳／ニナ7歳','母リタを喪う。その後、レインを庇った吏理が記憶を失う。','作者確定設定／プロローグ映像'],
  ['幾年か後','レインと父ジオが遺跡でワームを発掘する。眠る吏理にM-AGE細胞が移植される。','本編「覚醒」'],
  ['本編の時代','メイジが仲間たちと出会い、地上を守る戦いへ至る。因果なき災厄との戦いが激化する。','本編各章'],
  ['二つの決戦','メイジは敵主力を時空の狭間へ誘導し、次元城を隔離する。地上ではレインたちも戦う。','本編「私たちの世界」「あのあかりを横切って」「炎のさだめ」'],
  ['決戦の後','メイジが帰らない中、ロザとレインは結ばれヒルダが生まれる。後の戦争でロザは帰らず、その足跡をレインとヒルダがたどる。','本編エピローグ'],
  ['長い年月の後','メイジが地上へ帰還する。一方、ニナの子やヒルダの歩む未来が描かれる。','本編エピローグ']
 ]},
 {id:'worlds',title:'世界・時間の流れ',intro:'出身時代と世界線は別の軸。分からない年代、時間比、分岐点は未判明のままとする。',items:[
  ['メイジたちの世界','レイン、ロザらが暮らす本編の世界。終盤、アルゲノンの世界と存続をかけた戦いになる。','本編'],
  ['アルゲノンの世界','アルゲノンによれば、那由多もこの世界から来た。彼らの出身時代の数値は明示されない。','本編「炎のさだめ」'],
  ['時空の狭間と次元城','次元城は正史からはぐれた者たちの拠点。アルゲノンの私有物ではなく、須藤煌星が用意した調整機能。','作者確定設定'],
  ['タイムアンカー','メイジはアンカーを断ち、次元城を隔離する。切断後は次元城側の時間がゆっくり、地上側が速く進む。具体的な時間比は未判明。','本編「時空の狭間」・作者確定設定'],
  ['ピークスの未来','主人公たちに近い世界線の数十年先。技術規格はレインの施術に遡るが、ピークス本人は知らない。','作者確定設定'],
  ['調整機能の群れ','次元城、M-AGE、C-AGE、タチバナの義眼、バベル、方舟はいずれも世界の調整機能として須藤煌星が用意した。機能の全詳細は未公開。','作者確定設定']
 ]},
 {id:'organization',title:'組織と立場',items:[
  ['因果なき災厄','頭領アルゲノン。四天王はヘルオル、空絶のカクリ、ピエロ、茜色のナユタ（那由多）。那由多は後にメイジたちの仲間となる。','本編・作者確定設定'],
  ['逸史六傑','グスタフ、ギルバート、六式、ヴェノム、ピークス、九龍（クーロン）。次元城に集い、六人でメイジと対峙する。ピークスを除く五人の具体的な来歴・年代は未判明。','本編「炎のさだめ」・作者確定設定'],
  ['地上の仲間たち','メイジが狭間へ向かった後も、レインたちは自分たちの意思で世界を守る戦いを続ける。','本編「私たちの世界」']
 ]},
 {id:'relations',title:'人物関係・受け継がれるもの',items:[
  ['バラード家','父ジオと母リタ、姉レインと妹ニナ。家族に保護された吏理は、後のメイジの素体となる。','本編・作者確定設定'],
  ['メイジとレイン','レインの施術によってメイジは目覚める。その後の交流によって多くの人間性を知り、彼女の肖像を描く。','本編'],
  ['パッツェからメイジへ','パッツェの持つメイジの戦闘データとワーム細胞、レインの幼少期の思考データ。パッツェの最期の後、そのコアはメイジの左腕へ受け継がれる。','本編「無機の心」「因果無き災厄 II」'],
  ['ロザとレイン、ヒルダ','地上決戦の後、二人は結ばれヒルダが生まれる。ロザの後の出立とレインの老年までが描かれる。ヒルダは後代に農地の開拓で人々を救う。','本編エピローグ・作者確定設定'],
  ['那由多とコロ','那由多はレイン、ロザたちとの日々を重ねる。コロはロザの最後の出立時も生き、伴侶と子犬三匹がいる。ヒルダの旅に同行する犬もコロの系譜にある。','本編エピローグ・作者確定設定'],
  ['テイマー','レインが後の時代に製作した存在。短髪のレインを思わせる姿で、長い時を経て戻ったメイジの傍らに現れる。','本編エピローグ映像・作者確定設定']
 ]},
 {id:'terms',title:'用語・技法',items:[
  ['M-AGE','発掘されたワームに表示されていた名。細胞が吏理の身体に定着したのち、レインがメイジと名付ける。','本編「覚醒」'],
  ['C-AGE','居住者の安全を優先する管理存在。「鳥籠の厳父」。世界の調整機能の一つ。','本編「鳥籠の厳父」・作者確定設定'],
  ['バベル・方舟','人類の存続に関わる計画／世界の調整機能。バベルは宇宙への救援を求める巨塔として描かれる。','本編プロローグ・「鳥籠の厳父」・作者確定設定'],
  ['アナライザー','レインによる敵の解析。地上決戦では、血涙を伴ってまで解析を続ける。','本編'],
  ['九煉宝燈（くれんほうとう）','那由多が操る大技。九つの尾を得た後、地上決戦で放つ。','本編'],
  ['火に焚べる','感覚や記憶を力へ変える決戦の選択。失うものと強さの代償が結び付く。','本編「炎のさだめ」']
 ]},
 {id:'unknown',title:'未判明・未開示の記録',intro:'確定した内容と混同しないため、次の疑問は答えを補わない。',items:[
  ['暦と世界線','六傑のうちピークス以外の出身年代・具体的な世界線、アルゲノンやヘルオルらの出身年代は未判明。','未判明'],
  ['年代の数値','異なる世界の基準年、具体的な年齢、次元城と地上の時間比は数値化しない。','未判明'],
  ['人格・記憶','M-AGEの内面の正体、リタとニナをめぐる断片的な記録、調整機能の全貌は、本編で明かされる範囲を超えて断定しない。','未開示'],
  ['続く物語','エピローグ後の物語や他作品で明かされる設定は、灼道の資料集には先取りして収録しない。','編集方針']
 ]}
];
const whole=r=>r?.cleared===true&&r?.rainCleared===true;
const chapterDone=(r,n)=>r?.cleared===true||(Number.isInteger(r?.progress?.c)&&r.progress.c>n);
function canShow(r,c){return c.full?whole(r):chapterDone(r,c.after);}
function visibleCharacters(r){
 return characters.filter(c=>canShow(r,c)).map(c=>{
  const v={id:c.id,name:c.name,group:c.group,description:c.short,period:c.period,origin:c.origin,world:c.world,source:c.source,art:c.art};
  for(const reveal of c.extra)if(reveal.full?whole(r):chapterDone(r,reveal.after))Object.assign(v,reveal.values);
  return v;
 });
}
function visibleArchive(r){return whole(r)?archives:[];}
function matching(r,query='',group=''){
 const key=String(query).trim().normalize('NFKC').toLowerCase();
 return visibleCharacters(r).filter(c=>(!group||c.group===group)&&(!key||[c.name,c.epithet,c.group,c.description,c.period?.value,c.origin?.value,c.world?.value].filter(Boolean).some(x=>x.normalize('NFKC').toLowerCase().includes(key))));
}
return Object.freeze({whole,chapterDone,visibleCharacters,visibleArchive,matching});
});
/* UI consumer. The HTML loads the same data-save-model-only gate as the title. */
(function(){
'use strict';
if(typeof document==='undefined'||!globalThis.GedouLore)return;
const $=id=>document.getElementById(id),api=globalThis.GedouLore;
const panel=$('lore-content');if(!panel)return;
const node=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const gate=()=>globalThis.GedouRainGate;
let record={},ready=false,selected=new URLSearchParams(location.search).get('view')==='archive'?'archive':'characters',query='',filter='';
function loadRecord(){
 ready=!!gate()?.ready();record={};
 if(ready)try{record=gate().record(localStorage)||{};}catch{ready=false;}
}
function portrait(c){
 const a=c.art;if(!a)return null;
 const box=node('div','portrait');box.setAttribute('aria-hidden','true');
 if(a.studio){const ok=globalThis.GedouPortraitStudio?.render(box,a.studio,a.who||c.name,{lazy:true});return ok?box:null;}
 if(a.executive){const spec=globalThis.GedouExecutiveCast?.portrait(c.name.split('（')[0]);if(!spec)return null;const im=node('img');im.alt='';im.loading='lazy';im.decoding='async';im.src=spec.src;im.style.cssText='position:absolute;max-width:none;height:auto;width:'+100*spec.width/spec.w+'%;left:'+(-100*spec.x/spec.w)+'%;top:'+(-100*spec.y/spec.h)+'%';box.append(im);return box;}
 if(a.file){const im=node('img');im.alt='';im.loading='lazy';im.decoding='async';im.src=new URL(a.file,location.href).href;im.style.cssText='position:absolute;max-width:none;width:'+100*a.cols+'%;height:'+100*a.rows+'%;object-fit:fill;left:'+(-100*(a.index%a.cols))+'%;top:'+(-100*Math.floor(a.index/a.cols))+'%';box.classList.add('sprite');box.append(im);return box;}
 return null;
}
function fact(dl,label,value){
 dl.append(node('dt',null,label));
 const dd=node('dd',value?.kind==='confirmed'?'confirmed':value?.kind==='locked'?'unknown locked':'unknown',value?.value||'未判明');dl.append(dd);
}
function characterCard(c){
 const card=node('article','card');const head=node('div','card-header');const art=portrait(c);if(art)head.append(art);
 const names=node('div','card-name');names.append(node('div','group-label',c.group),node('h3',null,c.name));if(c.epithet)names.append(node('div','epithet',c.epithet));head.append(names);card.append(head,node('p','description',c.description));
 const dl=node('dl','facts');fact(dl,'出身・成立',c.origin);fact(dl,'年代',c.period);fact(dl,'世界線',c.world);card.append(dl,node('p','source','記録：'+c.source));
 return card;
}
function updateTabs(){
 $('lore-tab-characters').setAttribute('aria-selected',String(selected==='characters'));
 $('lore-tab-archive').setAttribute('aria-selected',String(selected==='archive'));
 $('lore-tab-archive').textContent=api.whole(record)?'設定資料集':'設定資料集（クリア後）';
 $('lore-filters').hidden=selected!=='characters';
 $('lore-status').textContent=!ready?'セーブ情報を確認できません。安全のため未解放の記録は表示しません。':'解放済みの記録のみ表示しています。章別試遊では解放されません。';
}
function render(){
 updateTabs();panel.replaceChildren();
 if(selected==='archive'){
  if(!api.whole(record)){
   const locked=node('section','lock-panel');locked.append(node('div','lock-symbol','🔒'),node('h2',null,'設定資料集は未解放です'),node('p',null,'本編を最後までクリアすると、登場人物、世界、年表、用語を整理した設定資料集を読めるようになります。'));panel.append(locked);return;
  }
  const warning=node('p','archive-warning','全編クリア済みの設定資料です。物語の結末に関わる内容を含みます。未判明・未開示の情報はそのまま記しています。');panel.append(warning);
  const nav=node('nav','archive-nav');nav.setAttribute('aria-label','資料集の目次');
  for(const section of api.visibleArchive(record)){const a=node('a',null,section.title);a.href='#lore-'+section.id;nav.append(a);}panel.append(nav);
  for(const section of api.visibleArchive(record)){
   const block=node('section','archive-section');block.id='lore-'+section.id;block.append(node('h2',null,section.title));if(section.intro)block.append(node('p','muted',section.intro));
   const list=node(section.id==='timeline'?'ol':'div',section.id==='timeline'?'timeline':'archive-grid');
   for(const [title,body,source] of section.items){const item=node(section.id==='timeline'?'li':'article','archive-card');item.append(node('h3',null,title),node('p',null,body),node('p','source','記録：'+source));list.append(item);}block.append(list);panel.append(block);
  }
  return;
 }
 const available=api.visibleCharacters(record),categories=[...new Set(available.map(c=>c.group))];
 $('lore-group').replaceChildren(node('option',null,'すべて'));$('lore-group').firstChild.value='';
 for(const group of categories){const opt=node('option',null,group);opt.value=group;$('lore-group').append(opt);}
 if(!categories.includes(filter))filter='';$('lore-group').value=filter;
 const list=api.matching(record,query,filter);
 const count=node('p','muted',list.length+'件の人物録');panel.append(count);
 if(!available.length){const box=node('section','lock-panel');box.append(node('h2',null,'まだ解放された人物録がありません'),node('p',null,'本編を進めると、出会った人物から記録が追加されます。'));panel.append(box);return;}
 if(!list.length){panel.append(node('p','empty','該当する人物はありません。'));return;}
 const grid=node('div','character-grid');for(const c of list)grid.append(characterCard(c));panel.append(grid);
}
function choose(tab){
 selected=tab;const u=new URL(location.href);u.searchParams.set('view',tab);u.hash='';try{history.replaceState(history.state,'',u.href);}catch{}render();
}
$('lore-tab-characters').addEventListener('click',()=>choose('characters'));
$('lore-tab-archive').addEventListener('click',()=>choose('archive'));
$('lore-search').addEventListener('input',e=>{query=e.target.value;render();});
$('lore-group').addEventListener('change',e=>{filter=e.target.value;render();});
const back=$('lore-back');if(gate()?.qa){const u=new URL(back.href,location.href);u.searchParams.set('qa','1');back.href=u.href;}
function refresh(){loadRecord();render();}
addEventListener('pageshow',refresh);addEventListener('storage',refresh);
refresh();
// The story boot is async in source. Fail closed if configuration never completes.
if(!ready){let tries=0;const timer=setInterval(()=>{if(gate()?.ready()||++tries>=25){clearInterval(timer);refresh();}},100);}
})();
