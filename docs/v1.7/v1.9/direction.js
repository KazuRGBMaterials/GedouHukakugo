"use strict";
/* Scenario direction: validated data contract, independent of rendering. */
(function (g) {
    const defaults = Object.freeze({ before: 0, after: 0, speed: 0, expression: 'auto', camera: 'normal', visualOnly: false, bgm: 'auto', bgmHold: false, volume: 42, picture: 'auto', pictureHold: false, picturePosition: 'full', pictureOpacity: 100, pictureSize: 100, effect: 'none', effectMs: 600, se: 'none' });
    function normalize(value) {
        if (value == null)
            return { ...defaults };
        if (typeof value !== 'object' || Array.isArray(value))
            throw Error('演出形式が不正');
        const row = value;
        const number = (key, max, fallback=0) => { const v = row[key] ?? fallback; if (typeof v !== 'number' || !Number.isInteger(v) || v < 0 || v > max)
            throw Error('演出数値が範囲外：' + key); return v; };
        const choice = (key, allowed, fallback) => { const v = row[key] ?? fallback; if (typeof v !== 'string' || !allowed.includes(v))
            throw Error('演出選択が不正：' + key); return v; };
        if (row.visualOnly != null && typeof row.visualOnly !== 'boolean')
            throw Error('映像のみ設定が不正');
        return { before: number('before', 10000), after: number('after', 10000), speed: number('speed', 100), expression: choice('expression', ['auto', 'neutral', 'smile', 'sad', 'anger', 'surprise', 'pain'], 'auto'), camera: choice('camera', ['normal', 'close', 'wide', 'left', 'right'], 'normal'), visualOnly: row.visualOnly === true, bgm: choice('bgm', ["auto","reset","mute","title","opening","tension","warmth","reflection","finale","authorLab","authorFast","humming","festival","rainRescue","rozaHero","rozaComedy","nayutaBattle","badEndingWind","horizonWind","hundredShadows"], 'auto'), bgmHold: row.bgmHold===true, volume:number('volume',100,42), picture:choice('picture',["auto","reset","hide","awakening","birth","duel","farewell","hellor","light","orbit","party","patze","portrait","table"],'auto'), pictureHold:row.pictureHold===true, picturePosition:choice('picturePosition',['full','left','right','center'],'full'), pictureOpacity:number('pictureOpacity',100,100), pictureSize:number('pictureSize',100,100), effect:choice('effect',["none","fade","dark","dim","flash","shake"],'none'), effectMs:number('effectMs',10000,600), se:choice('se',["none","bell","impact","alert","step"],'none') };
    }
    // Commands held over subsequent rows are resolved deterministically, including when starting mid-chapter.
    const resolve=(rows,index,key)=>{
      const hold=key==='bgm'?'bgmHold':'pictureHold';
      for(let i=index;i>=0;i--){
        const d=normalize(rows[i]);
        if(d[key]==='reset')return {...defaults};
        if(d[key]!=='auto')return i===index||d[hold]?d:{...defaults};
      }
      return {...defaults,volume:normalize(rows[index]).volume};
    };
    const catalog=Object.freeze({bgms:{"auto":"自動（従来の場面曲）","reset":"自動選曲へ戻す","mute":"無音","title":"タイトル","opening":"オープニング","tension":"緊迫","warmth":"温かな日常","reflection":"回想","finale":"終幕","authorLab":"作者曲・ラボ120 BPM","authorFast":"作者曲・200 BPM","humming":"鼻歌のメロディ","festival":"夏祭り","rainRescue":"空の深さを知る（レイン）","rozaHero":"焔の奥のぬくもり（ロザ）","rozaComedy":"震える勇者の足音（ギャグ用）","nayutaBattle":"狐火の花（那由多）","badEndingWind":"滅びの風（オルガン）","horizonWind":"荒野の風","hundredShadows":"影の戦列（百の影・六幹部）"},pictures:{"auto":"自動（従来の一枚絵）","reset":"自動表示へ戻す","hide":"消去","awakening":"蘇生槽・レイン","birth":"パッツェ誕生","duel":"メイジとアルゲノン","farewell":"別れ","hellor":"ヘルオル","light":"戦場の光","orbit":"十二の球体","party":"四人","patze":"パッツェ","portrait":"レインの肖像画","table":"食卓"},effects:{"none":"なし","fade":"暗転からフェードイン","dark":"暗転","dim":"少し暗くする","flash":"白い閃光","shake":"画面揺れ"},sounds:{"none":"なし","bell":"鐘","impact":"衝撃","alert":"警告","step":"足音"}});
    const pictureURL=id=>Object.prototype.hasOwnProperty.call(catalog.pictures,id)&&!['auto','reset','hide'].includes(id)?id==='hellor'?'../v1.6.2/hellor-character.svg':'../v1.3/art/'+id+'.webp':null;
    Object.assign(g, { GedouDirection: Object.freeze({ defaults, normalize, resolve, catalog, pictureURL }) });
})(window);
