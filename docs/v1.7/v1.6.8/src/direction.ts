/* Scenario direction: validated data contract, independent of rendering. */
(function(g: Window){
  type Expression = 'auto'|'neutral'|'smile'|'sad'|'anger'|'surprise'|'pain';
  type Camera = 'normal'|'close'|'wide'|'left'|'right';
  type Bgm = "auto"|"reset"|"mute"|"title"|"opening"|"tension"|"warmth"|"reflection"|"finale"|"authorLab"|"authorFast"|"humming";
  type Picture = "auto"|"reset"|"hide"|"awakening"|"birth"|"duel"|"farewell"|"hellor"|"light"|"orbit"|"party"|"patze"|"portrait"|"table";
  type PicturePosition='full'|'left'|'right'|'center';
  type Effect="none"|"fade"|"dark"|"flash"|"shake";
  type Sound="none"|"bell"|"impact"|"alert"|"step";
  interface Direction { before:number; after:number; speed:number; expression:Expression; camera:Camera; visualOnly:boolean; bgm:Bgm; bgmHold:boolean; volume:number; picture:Picture; pictureHold:boolean; picturePosition:PicturePosition; pictureOpacity:number; pictureSize:number; effect:Effect; effectMs:number; se:Sound }
  const defaults: Readonly<Direction> = Object.freeze({before:0,after:0,speed:0,expression:'auto',camera:'normal',visualOnly:false,bgm:'auto', bgmHold: false, volume: 42, picture: 'auto', pictureHold: false, picturePosition: 'full', pictureOpacity: 100, pictureSize: 100, effect: 'none', effectMs: 600, se: 'none'});
  function normalize(value:unknown): Direction {
    if(value==null)return {...defaults};
    if(typeof value!=='object'||Array.isArray(value))throw Error('演出形式が不正');
    const row=value as Record<string,unknown>;
    const number=(key:string,max:number,fallback=0):number=>{const v=row[key]??fallback;if(typeof v!=='number'||!Number.isInteger(v)||v<0||v>max)throw Error('演出数値が範囲外：'+key);return v;};
    const choice=<T extends string>(key:string,allowed:readonly T[],fallback:T):T=>{const v=row[key]??fallback;if(typeof v!=='string'||!allowed.includes(v as T))throw Error('演出選択が不正：'+key);return v as T;};
    if(row.visualOnly!=null&&typeof row.visualOnly!=='boolean')throw Error('映像のみ設定が不正');
    return {before:number('before',10000),after:number('after',10000),speed:number('speed',100),expression:choice<Expression>('expression',['auto','neutral','smile','sad','anger','surprise','pain'],'auto'),camera:choice<Camera>('camera',['normal','close','wide','left','right'],'normal'),visualOnly:row.visualOnly===true,bgm:choice<Bgm>('bgm',["auto","reset","mute","title","opening","tension","warmth","reflection","finale","authorLab","authorFast","humming"],'auto'),bgmHold:row.bgmHold===true,volume:number('volume',100,42),picture:choice<Picture>('picture',["auto","reset","hide","awakening","birth","duel","farewell","hellor","light","orbit","party","patze","portrait","table"],'auto'),pictureHold:row.pictureHold===true,picturePosition:choice<PicturePosition>('picturePosition',['full','left','right','center'],'full'),pictureOpacity:number('pictureOpacity',100,100),pictureSize:number('pictureSize',100,100),effect:choice<Effect>('effect',["none","fade","dark","flash","shake"],'none'),effectMs:number('effectMs',10000,600),se:choice<Sound>('se',["none","bell","impact","alert","step"],'none')};
  }
  function resolve(rows:readonly unknown[],index:number,key:'bgm'|'picture'):Direction {
    const hold=key==='bgm'?'bgmHold':'pictureHold';
    for(let i=index;i>=0;i--){const d=normalize(rows[i]);if(d[key]==='reset')return {...defaults};if(d[key]!=='auto')return i===index||d[hold]?d:{...defaults};}
    return {...defaults,volume:normalize(rows[index]).volume};
  }
  const catalog=Object.freeze({bgms:{"auto":"自動（従来の場面曲）","reset":"自動選曲へ戻す","mute":"無音","title":"タイトル","opening":"オープニング","tension":"緊迫","warmth":"温かな日常","reflection":"回想","finale":"終幕","authorLab":"作者曲・ラボ120 BPM","authorFast":"作者曲・200 BPM","humming":"鼻歌のメロディ"},pictures:{"auto":"自動（従来の一枚絵）","reset":"自動表示へ戻す","hide":"消去","awakening":"蘇生槽・レイン","birth":"パッツェ誕生","duel":"メイジとアルゲノン","farewell":"別れ","hellor":"ヘルオル","light":"戦場の光","orbit":"十二の球体","party":"四人","patze":"パッツェ","portrait":"レインの肖像画","table":"食卓"},effects:{"none":"なし","fade":"暗転からフェードイン","dark":"暗転","flash":"白い閃光","shake":"画面揺れ"},sounds:{"none":"なし","bell":"鐘","impact":"衝撃","alert":"警告","step":"足音"}});
  const pictureURL=(id:string):string|null=>Object.prototype.hasOwnProperty.call(catalog.pictures,id)&&!['auto','reset','hide'].includes(id)?id==='hellor'?'../v1.6.2/hellor-character.svg':'../v1.3/art/'+id+'.webp':null;
  Object.assign(g,{GedouDirection:Object.freeze({defaults,normalize,resolve,catalog,pictureURL})});
})(window);
