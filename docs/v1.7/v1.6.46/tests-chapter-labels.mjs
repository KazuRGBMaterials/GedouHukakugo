import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
for (const path of ['boot.js','src/legacy/boot.ts']) {
 const source=fs.readFileSync(path,'utf8');
 const code=source.slice(source.indexOf('function pick(c){'),source.indexOf('function gallery(){'));
 const events=['時系列｜導入','療養室｜モニターの数値が変化する。','レイン｜気がついた？','メイジ｜私は……','!追手｜戦闘','レイン｜歩ける？','@ラボ｜探索','私｜一枚絵が変わる'];
 const image=['awakening','医療ベッドで目覚めるメイジと傍らのレイン'];
 const scenes={'1.1':image,'1.2':image,'1.3':image,'1.4':image,'1.5':image,'1.7':['other','別の一枚絵']};
 const nodes={from:{append(){}},scenes:{children:[],append(b){this.children.push(b)}}};
 let selected=-1;
 const ctx={preview:false,clear(){},art:{},panel(){},$:id=>nodes[id],btn:(text,fn)=>({fn,children:[],append(...children){this.children.push(...children)}}),begin:(ch,test,i)=>{assert.equal(ch,1);assert.equal(test,true);selected=i},num:n=>String(n).padStart(2,'0'),scenes,document:{createElement:()=>({textContent:''}),createTextNode:x=>x}};
 vm.createContext(ctx);vm.runInContext(code,ctx);ctx.pick({id:1,english:'AWAKENING',title:'覚醒',events});
 const rows=nodes.scenes.children.map(b=>[b.children[0].textContent,b.children[1]]);
 assert.deepEqual(rows.map(r=>r[0]),['01　会話','02　一枚絵','03　会話','04　会話','05　戦闘','06　会話','07　探索','08　一枚絵']);
 assert.equal(rows[1][1],image[1]);assert.equal(rows[2][1],'レイン「気がついた？」');assert.equal(rows[4][1],'追手');
 nodes.scenes.children[2].fn();assert.equal(selected,2);
}
for(const file of ['encounter.html','src/legacy/inline/encounter-4.ts']){
 const s=fs.readFileSync(file,'utf8');
 assert.match(s,/else if\(id==="jumpSlash"\)button\.title=actorName\(controlled\)==="メイジ"\?"直前に力溜めを予約してください":"直前にジャンプを予約してください"/);
}
console.log('Chapter artwork labels, dialogue previews, special event priority, original indices and Mage tooltip passed.');
