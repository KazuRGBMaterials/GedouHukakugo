// Ver.1.6 chapters 1–3 only. Author quotes and prior AI script proposals remain distinguished.
// Sources: 001 b26469de/e4ab9499/f93d0f6b/61070261; 007 24dc9ee5;
// 006 96f6b480/741ae999; 010 9d6f4265 (existing provisional script).
// The childhood grass flashback remains in its existing later scene; no new canon implied.
const pair=['メイジ','レイン'],sisters=['メイジ','レイン','アンジェ','ジェシカ','メイ'];
const additions={
 1:[
  ['レイン｜聞こえる？　……ねえ。目を開けて。','before',pair,'draft010',[
   '蘇生槽｜モニターの数値が変化する。神経系の反応。機械制御系の起動。',
   'レイン｜……お願い。']],
  ['レイン｜……お兄さん！','after',pair,'draft010',[
   'レイン｜よかった……！','レイン｜……本当に……よかった……！']],
  ['メイジ｜……誰だ？','after',pair,'draft010',[
   'レイン｜…………え？','レイン｜……私が分かる？','メイジ｜分からない。']],
  ['レイン｜私よ。レイン。……四谷吏理。あなたの名前は？','after',pair,'draft010',[
   'レイン｜四谷吏理。覚えている？']],
  ['メイジ｜知らない。','after',pair,'draft010',[
   'レイン｜……そう。','レイン｜……そうなのね。','蘇生槽｜レインはゆっくり腕を離す。その目から、先ほどまでの温かさが消えていった。',
   'メイジ｜何か問題があるのか？','レイン｜いいえ。']],
  ['端末｜生体反応、安定。素体、四谷吏理。移植したワーム細胞は定着。記憶応答、該当なし。','after',pair,'provisional',[
   'メイジ｜この身体は、以前は別の人間のものだったのか？',
   'レイン｜……そうよ。あなたの身体にはワームの細胞を使っているわ。',
   'メイジ｜記憶を検索しても、それに該当するものはない。',
   'レイン｜…………。記憶の検査は、これくらいにしましょう。']],
  ['メイジ｜メイジ。……わかった。','after',pair,'draft010',[
   'レイン｜そう。あなたの名前よ。','メイジ｜……メイジ。']]
 ],
 2:[
  ['レイン｜覚えておきましょう。……それより、足もと。そこ、踏まないでね。','after',pair,'provisional',[
   'メイジ｜植物か。','レイン｜ええ。こんなところでも生きていけるのね。',
   'メイジ｜その植物を調べているのか？','レイン｜調べることが好きなのよ。父に似たのかしら。']],
  ['レイン｜父はジオ・バラード。遺跡を一つずつ当たってるの。帰ってこない理由くらい、自分で確かめたいのよ。','before',pair,'provisional',[
   'メイジ｜その髪の色も、遺伝子改良によるものなのか？','レイン｜ええ。昔は嫌いだったのよ、この色。','メイジ｜今は？','レイン｜……今は、好き。']],
  ['レイン｜観測器を見てから遺跡に入りましょう。父が残した記録がないかもしれないから。','after',pair,'provisional',[
   'メイジ｜この身体なら、多少の攻撃は耐えられる。',
   'レイン｜バリアフレームは万能じゃないわ。エネルギーが切れたら、その次は身体に直接ダメージが入るの。',
   'メイジ｜了解した。','レイン｜分かっているなら、無茶はしないことね。']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'draft010',[
   'レイン｜……いい加減にしなさい。']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'author006',[
   'レイン｜バカね……私ばかり守ってどうするの。']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'draft010',[
   'メイジ｜お前を守る必要がある。','レイン｜だからって、あなたが壊れてしまったらどうするの。','メイジ｜私は修復可能だ。','レイン｜そういう問題じゃないわよ！']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'author006',[
   'レイン｜あんたが死んじゃったら、どのみち私も生きていけないじゃない。','レイン｜………………こんな空間じゃ、ってこと！']],
  ['レイン｜怪我、見せて。……もう塞がってる。','after',pair,'draft010',[
   'メイジ｜……そうか。','レイン｜そうよ。','レイン｜分かったなら、もう少し自分の身体も大事にして。']]
 ],
 3:[
  ['レイン｜ジェシカっていうの。父とリタが作ったのよ。','after',sisters,'provisional',[
   'レイン｜こちらがアンジェ。それに、小さいのがメイ。',
   'レイン｜コールドカラーシスターズって呼んでるの。',
   'メイジ｜シスターズ？','レイン｜そう。ひとくくりに機械といっても、それぞれ違うのよ。',
   'アンジェ｜私は家の仕事をするために作られたの。ジェシカと一緒にね。',
   'ジェシカ｜オ嬢ノ父サンニハ　世話ニナッタゼ。','メイ｜ワン！']],
  ['アンジェ｜あら、メイを捕まえてくれたの？　じゃ、そのまま足、お願いね。','after',sisters,'provisional',[
   'アンジェ｜逃がさないでね。ほら、また床が砂だらけ。','メイ｜ワン！']],
  ['メイジ｜……四本ともか？','after',sisters,'provisional',[
   'アンジェ｜当たり前じゃない。ふふ。']],
  ['メイジ｜なぜ、私の前に出た。お前にも損傷がある。','after',['メイジ','ジェシカ'],'provisional',[
   'ジェシカ｜オマエモ　傷ダラケジャネエカ。',
   'メイジ｜私の身体は修復可能だ。','ジェシカ｜ソレハ　アタシモ同ジダゼ。',
   'メイジ｜それでも、私を庇う理由にはならない。','ジェシカ｜ヤレヤレ。']],
  ['ジェシカ｜ジャ、ソウイウコトサ。','after',sisters,'provisional',[
   'メイジ｜…………。','レイン｜ジェシカ、損傷を見せて。メイジもこっちへ。',
   'アンジェ｜二人とも、修理が済むまで大人しくしててよ。','ジェシカ｜ヘイヘイ。']]
 ]
};
export function expandEarlyChapters(c){
 const rules=additions[c.id];if(!rules)return;
 const old=c.events.slice(),orig=c.origin.slice(),casts=c.timelineCast;
 const events=[],origin=[],nextCast={},map={},source={};
 const push=(e,o,cast,label)=>{const i=events.length;events.push(e);origin.push(o);if(cast!==undefined)nextCast[i]=cast;if(label)source[i]=label;};
 const insert=(e,where)=>{for(const [anchor,when,cast,label,lines] of rules)if(anchor===e&&where===when)for(const line of lines)push(line,null,cast,label);};
 for(const [anchor] of rules)if(old.filter(e=>e===anchor).length!==1)throw Error('Early chapter anchor missing: '+anchor);
 old.forEach((e,i)=>{insert(e,'before');map[i]=events.length;push(e,orig[i],casts[i]);insert(e,'after');});
 map[old.length]=events.length;
 c.events=events;c.origin=origin;c.timelineCast=nextCast;c.earlySources=source;
 c.rev3Index=map;c.rev2Index=map;c.rev1Index=map;
 for(const k of Object.keys(c.priorIndex))c.priorIndex[k]=map[c.priorIndex[k]];
}
