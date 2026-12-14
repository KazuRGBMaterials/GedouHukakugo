/* Scenario direction: validated data contract, independent of rendering. */
(function(g: Window){
  type Expression = 'auto'|'neutral'|'smile'|'sad'|'anger'|'surprise'|'pain';
  type Camera = 'normal'|'close'|'wide'|'left'|'right';
  type Bgm = 'auto'|'mute';
  interface Direction { before:number; after:number; speed:number; expression:Expression; camera:Camera; visualOnly:boolean; bgm:Bgm }
  const defaults: Readonly<Direction> = Object.freeze({before:0,after:0,speed:0,expression:'auto',camera:'normal',visualOnly:false,bgm:'auto'});
  function normalize(value:unknown): Direction {
    if(value==null)return {...defaults};
    if(typeof value!=='object'||Array.isArray(value))throw Error('演出形式が不正');
    const row=value as Record<string,unknown>;
    const number=(key:string,max:number):number=>{const v=row[key]??0;if(typeof v!=='number'||!Number.isInteger(v)||v<0||v>max)throw Error('演出数値が範囲外：'+key);return v;};
    const choice=<T extends string>(key:string,allowed:readonly T[],fallback:T):T=>{const v=row[key]??fallback;if(typeof v!=='string'||!allowed.includes(v as T))throw Error('演出選択が不正：'+key);return v as T;};
    if(row.visualOnly!=null&&typeof row.visualOnly!=='boolean')throw Error('映像のみ設定が不正');
    return {before:number('before',10000),after:number('after',10000),speed:number('speed',100),expression:choice<Expression>('expression',['auto','neutral','smile','sad','anger','surprise','pain'],'auto'),camera:choice<Camera>('camera',['normal','close','wide','left','right'],'normal'),visualOnly:row.visualOnly===true,bgm:choice<Bgm>('bgm',['auto','mute'],'auto')};
  }
  Object.assign(g,{GedouDirection:Object.freeze({defaults,normalize})});
})(window);
