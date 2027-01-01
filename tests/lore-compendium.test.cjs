const assert=require('node:assert/strict');
const lore=require('../docs/v1.7/v2.0/lore-compendium.js');
const record=c=>({progress:{c,i:0},cleared:false,rainCleared:false});
const first={cleared:true,rainCleared:false,progress:{c:14,i:73,complete:true}};
const all={cleared:true,rainCleared:true,progress:{c:14,i:73,complete:true},rainProgress:{c:14,i:73,complete:true}};
const by=(r,id)=>lore.visibleCharacters(r).find(c=>c.id===id);
assert.deepEqual(lore.visibleCharacters({}),[]);
assert.deepEqual(lore.visibleCharacters(record(1)),[]);
assert.deepEqual(lore.visibleCharacters(record(2)).map(x=>x.id),['mage','rain']);
assert(!by(record(2),'riri'));
assert(!by(record(4),'roza'));
assert(by(record(5),'roza'));
assert(!by(record(5),'nayuta'));
assert(by(record(6),'nayuta'));
assert.equal(by(record(6),'nayuta').world.kind,'locked');
assert.equal(by(record(13),'nayuta').world.kind,'locked');
assert.equal(by(record(14),'nayuta').world.kind,'confirmed');
assert(!by(record(13),'peaks'));
assert([...lore.visibleCharacters(record(14))].some(x=>x.id==='peaks'));
assert.equal(lore.matching(record(14),'','逸史六傑').length,6);
assert.equal(lore.matching(record(5),'ピークス').length,0);
assert.equal(lore.matching(first,'数十年').map(c=>c.id).join(','),'peaks');
assert.equal(lore.matching(first,'','逸史六傑').filter(x=>x.period.kind==='unknown').length,5);
assert.equal(by(first,'peaks').period.kind,'confirmed');
assert(by(first,'peaks').period.value.includes('数十年先'));
assert.equal(by(first,'gustav').origin.value,'未判明');
assert.equal(by(first,'kowloon').name,'九龍（クーロン）');
assert.equal(by(first,'kowloon').description.includes('言葉を発さない'),true);
assert(!by(first,'tamer'));
assert(!by(first,'hilda'));
assert(!by(first,'youth'));
assert.deepEqual(lore.visibleArchive(first),[]);
assert.deepEqual(lore.visibleArchive({rainCleared:true}),[]);
assert.deepEqual(lore.visibleArchive({cleared:'true',rainCleared:true}),[]);
assert.deepEqual(lore.visibleArchive({cleared:true,rainCleared:'true'}),[]);
assert.equal(lore.whole(all),true);
assert.equal(lore.visibleCharacters(all).length,30);
assert.equal(new Set(lore.visibleCharacters(all).map(x=>x.id)).size,30);
assert.equal(lore.visibleArchive(all).length,6);
assert(by(all,'hilda').description.includes('農地'));
assert(by(all,'tamer').description.includes('メイジ'));
assert(by(all,'youth').name.includes('青年'));
assert(!JSON.stringify(lore.visibleCharacters(all)).includes('須藤宇海'));
assert(!JSON.stringify(lore.visibleArchive(all)).includes('須藤宇海'));
assert(!JSON.stringify(lore.visibleArchive(all)).includes('四谷真理'));
const n=lore.visibleCharacters(all);
for(const c of n){for(const key of ['period','origin','world'])assert(['confirmed','unknown','locked'].includes(c[key].kind));}
assert.equal(n.filter(x=>x.group==='逸史六傑').length,6);
assert.equal(lore.visibleArchive(all).find(x=>x.id==='timeline').items.length,8);
const before=JSON.stringify(all);lore.visibleCharacters(all);lore.visibleArchive(all);assert.equal(JSON.stringify(all),before);
console.log('all spoiler gates, search, six executives, archive and record immutability passed ('+n.length+' profiles, '+lore.visibleArchive(all).length+' sections)');

// Verify the rendering path, not just the model. Simulate the minimum DOM
// interfaces used by the page and exercise direct archive entry + tab/filter.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../docs/v1.7/v2.0/lore-compendium.js'),'utf8');
class E {
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.listeners={};this.style={};this.classList={add(){}};this.value='';this.hidden=false;this._text='';}
 set textContent(value){this._text=String(value);this.children=[];}
 get textContent(){return this._text+this.children.map(x=>x.textContent||'').join('');}
 get firstChild(){return this.children[0];}
 append(...items){this.children.push(...items);}
 replaceChildren(...items){this._text='';this.children=items;}
 setAttribute(k,v){this.attrs[k]=String(v);}
 addEventListener(k,fn){this.listeners[k]=fn;}
 click(){this.listeners.click?.({target:this});}
}
const ids=['lore-content','lore-tab-characters','lore-tab-archive','lore-filters','lore-status','lore-group','lore-search','lore-back'];
const root=Object.fromEntries(ids.map(id=>[id,new E('div')]));
root['lore-back'].href='https://test.invalid/two-part-index.html';
let current=record(2),listeners={},replaced=[];
const c={URL,URLSearchParams,document:{createElement:tag=>new E(tag),getElementById:id=>root[id]},GedouRainGate:{ready:()=>true,qa:true,record:()=>current},location:{href:'https://test.invalid/lore-compendium.html?view=archive&clear=1',search:'?view=archive&clear=1'},history:{replaceState:(...args)=>replaced.push(args)},localStorage:{setItem(){throw Error('write not permitted')}},addEventListener:(k,fn)=>{listeners[k]=fn;},setInterval,clearInterval,console};
vm.runInNewContext(source,c);
assert(root['lore-content'].textContent.includes('未解放'));
assert(!root['lore-content'].textContent.includes('ピークス'));
assert(root['lore-back'].href.includes('qa=1'));
root['lore-tab-characters'].click();
assert(root['lore-content'].textContent.includes('メイジ'));
assert(!root['lore-content'].textContent.includes('那由多'));
current=all;listeners.storage();
root['lore-tab-archive'].click();
assert(root['lore-content'].textContent.includes('年表・時系列'));
assert(root['lore-content'].textContent.includes('タイムアンカー'));
assert(!root['lore-content'].textContent.includes('未解放です'));
root['lore-tab-characters'].click();
root['lore-group'].listeners.change({target:{value:'逸史六傑'}});
assert(root['lore-content'].textContent.includes('6件の人物録'));
root['lore-search'].listeners.input({target:{value:'ピークス'}});
assert(root['lore-content'].textContent.includes('1件の人物録'));
assert(root['lore-content'].textContent.includes('数十年先'));
assert(!root['lore-content'].textContent.includes('グスタフ'));
current={};listeners.storage();
assert(root['lore-content'].textContent.includes('まだ解放された人物録がありません'));
assert(!root['lore-content'].textContent.includes('ピークス'));
console.log('rendering: direct-link lock, QA return, tab/filter/search, storage refresh passed');
