import {restoreMiddle} from '../v1.5/middle-chapters.js?v=2';
import {expandEarlyChapters} from '../v1.5/early-chapters.js?v=1';
// Timeline continuity revision, Ver.1.5. Existing authored/approved wording is retained.
// Source: Ver1.3 scenario full text; 2026-11-05 scenario integration (author vs old draft);
// 2026-11-14 government/Rain author transcript. New connective prose is provisional.
// Each insertion is anchored to the previous expanded event, not the mutable raw index.
const rows={
0:[
 [0,'before','時系列｜高次世界　／　第六案件　プロジェクト・ノア',[]]
],
1:[
 [0,'before','時系列｜高次世界の議場から、荒野のシェルターへ',[]],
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
 [67,'after','ジオ｜レイン。本当は雑草という草はないんだ。全ての種は、個性と存在意義を持っている。研究者なら、時には解像度を上げて見ないといけないよ。',['レイン','ジオ']],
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
 [9,'after','レイン｜こんな大地にも根を張るたくましい植物。……雑草という名の草はないわ……人も同じでしょう。',['レイン','敵']],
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
 '11.9':['レイン','敵'],'11.16':['レイン'],'11.19':['レイン','ロザ','ヘルオル','ニナ'],'11.20':['レイン','ロザ','那由多']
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
   add('ジェシカ｜……伏セナ、メイジ！',c.origin[i],cast);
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
 ['ラボ｜乾いた絵の具の上に、一本だけ、青い髪が貼りついている。','before',['音楽講師｜なんですかこの不協和音は……もはや兵器ッ！','俳諧講師｜わびさびの心は人種を問わないと思いますが……二進数はちょっと……','身体表現の講師｜すごくヘタだ！才能がねえ！','回想｜帰り路で売れない画家の絵を見て、メイジが立ち止まった。','ロザ｜……やってみるか？','画家｜偉そうな事は言えないが……あなたが今一番に思い描いた人を書くべきだと思います','メイジ｜……','ロザ｜……','ロザ｜…‥姐さんだろ？','メイジ｜……！','回想｜メイジは描き始めた。'],['ロザ','メイジ'],'author-005-439'],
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
  lines(['遠景｜タチバナは丘の方へ目を向けた。花火の逆光の中に、狐耳の人影が立っていた。'],['タチバナ'],'author-setting-011-fireworks');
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
 ['レイン｜守るとか守られるとか勝手に決めないでくれる？　自分のことくらい自分で守れるわよ。','before',['メイジ｜主人を守るのが私の役目だろう','レイン｜やめなさい。私はそんな事を望んでいません。'],['メイジ','レイン'],'011-0480/provisional-placement']
],
4:[
 ['ロザ｜なんだこの豪邸は！？','after',['時系列｜居住区で暮らし始めた頃','ロザ｜難しいことはわからねえけどさ……','ロザ｜先を見過ぎて今が楽しめないのはもったいなくねえか？','ロザ｜…………いやすまん、雇用主に対して失礼だったな……すみません','レイン｜いいえ、ありがとうロザ'],['ロザ','レイン'],'010-0264']
],
5:[
 ['ロザ｜ぐええッ！　ちょっと、首！','replace',['居住区｜メイジを見た那由多は、ロザの頭に飛び乗った。','ロザ｜那由多お前……首が……'],['ロザ','那由多','メイジ','レイン'],'007-0026'],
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
 ['時系列｜那由多が戻り、しばらくして　／　AREA-OASIS','before',['時系列｜別の日　／　道中','那由多｜ロザはサムライなの？','ロザ｜そんなものは100年前に滅びたよ','ロザ｜お狐様を見た者は死ぬって逸話があるらしいぞ。お前じゃないよな？','那由多｜何それ！そんなのはじめて聞いた！'],['ロザ','那由多'],'009-0022/011-0144/provisional-placement'],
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

export const TIMELINE_REV=14;
export function applyTimeline(data){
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
 }
 return data;
}
export function migrateTimelineSave(s,data){
 if(!s||s.timelineRev===TIMELINE_REV)return s;
 const c=data[s.c];
 const mapping=ch=>s.timelineRev===13?(data[ch]?.rev13Index||null):s.timelineRev===12?(data[ch]?.rev12Index||null):s.timelineRev===11?(data[ch]?.rev11Index||null):s.timelineRev===10?(data[ch]?.rev10Index||null):s.timelineRev===9?(data[ch]?.rev9Index||null):s.timelineRev===8?(data[ch]?.rev8Index||null):s.timelineRev===7?(data[ch]?.rev7Index||null):s.timelineRev===6?(data[ch]?.rev6Index||null):s.timelineRev===5?(data[ch]?.rev5Index||null):s.timelineRev===4?(data[ch]?.rev4Index||null):s.timelineRev===3?(data[ch]?.rev3Index||null):s.timelineRev===2?(data[ch]?.rev2Index||null):s.timelineRev===1?(data[ch]?.rev1Index||null):data[ch]?.priorIndex;
 const prior=mapping(s.c);
 if((s.timelineRev===1||s.timelineRev===2||s.timelineRev===3||s.timelineRev===4||s.timelineRev===5||s.timelineRev===6||s.timelineRev===7||s.timelineRev===8||s.timelineRev===9||s.timelineRev===10||s.timelineRev===11||s.timelineRev===12||s.timelineRev===13)&&!prior&&c&&Number.isInteger(s.i)){
  const choice={};for(const [key,value] of Object.entries(s.choice||{})){const [ch,i]=key.split('-').map(Number),mapped=mapping(ch)?.[i];choice[mapped===undefined?key:ch+'-'+mapped]=value;}
  return {...s,choice,timelineRev:TIMELINE_REV};
 }
 if(!prior||!Number.isInteger(s.i)||prior[s.i]===undefined)return null;
 const choice={};
 for(const [key,value] of Object.entries(s.choice||{})){
  const [ch,i]=key.split('-').map(Number),mapped=mapping(ch)?.[i];
  choice[mapped===undefined?key:ch+'-'+mapped]=value;
 }
 return {...s,i:prior[s.i],choice,timelineRev:TIMELINE_REV};
}
export function timelineCast(base,c,i,speaker,line){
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
    "ロザ｜結婚してくれ",
    "レイン｜……ありがとう……でも、ごめんなさい。",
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
