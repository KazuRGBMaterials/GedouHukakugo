"use strict";
/* Scenario direction: validated data contract, independent of rendering. */
(function (g) {
    const defaults = Object.freeze({ before: 0, after: 0, speed: 0, expression: 'auto', camera: 'normal', visualOnly: false, bgm: 'auto' });
    function normalize(value) {
        if (value == null)
            return { ...defaults };
        if (typeof value !== 'object' || Array.isArray(value))
            throw Error('演出形式が不正');
        const row = value;
        const number = (key, max) => { const v = row[key] ?? 0; if (typeof v !== 'number' || !Number.isInteger(v) || v < 0 || v > max)
            throw Error('演出数値が範囲外：' + key); return v; };
        const choice = (key, allowed, fallback) => { const v = row[key] ?? fallback; if (typeof v !== 'string' || !allowed.includes(v))
            throw Error('演出選択が不正：' + key); return v; };
        if (row.visualOnly != null && typeof row.visualOnly !== 'boolean')
            throw Error('映像のみ設定が不正');
        return { before: number('before', 10000), after: number('after', 10000), speed: number('speed', 100), expression: choice('expression', ['auto', 'neutral', 'smile', 'sad', 'anger', 'surprise', 'pain'], 'auto'), camera: choice('camera', ['normal', 'close', 'wide', 'left', 'right'], 'normal'), visualOnly: row.visualOnly === true, bgm: choice('bgm', ['auto', 'mute'], 'auto') };
    }
    Object.assign(g, { GedouDirection: Object.freeze({ defaults, normalize }) });
})(window);
