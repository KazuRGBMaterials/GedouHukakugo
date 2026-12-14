"use strict";
/* Revisit policy: independent of UI, battle engine and storage. */
(function (g) {
    const names = Object.freeze(['ラボ・歩行試験', 'シェルター外縁', '遺跡・外周', '居住区', 'ロザの家・裏口', '荒野・追跡を振り切れ', 'シェルター深部', 'バベル出口', '遺跡・父の足跡', '帰路', '中庭', '岩場・出力試験']);
    const renamed = { '荒野・追跡を振り切れ': '荒野', '遺跡・父の足跡': '父の足跡の遺跡', 'ロザの家・裏口': 'ロザの家・跡地', '岩場・出力試験': '岩場' };
    function allowed(state, chapters) {
        if (!state || state.complete || state.c > 11)
            return [];
        const departure = chapters[11]?.events.findIndex(e => e.startsWith('@滑走路・加速｜')) ?? -1;
        if (state.c === 11 && (departure < 0 || state.i >= departure))
            return [];
        const found = new Map();
        for (const c of chapters) {
            if (c.id > state.c)
                break;
            for (let j = 0; j < c.events.length && (c.id < state.c || j < state.i); j++) {
                const e = c.events[j];
                if (!e.startsWith('@'))
                    continue;
                const event = e.slice(1).split('｜'), name = event[0];
                if (!names.includes(name))
                    continue;
                if (!found.has(name))
                    found.set(name, { name, label: renamed[name] || name, c: c.id, i: j, event });
            }
        }
        return [...found.values()];
    }
    function availableActors(state, chapters) {
        const past = (c, match) => { const i = chapters[c]?.events.findIndex(match) ?? -1; return state.c > c || (state.c === c && i >= 0 && state.i > i); };
        const actors = ['アンジェ', 'メイ'];
        if (!past(9, e => e.startsWith('+ポッド起動｜')))
            actors.push('ジェシカ');
        if (!past(10, e => e.startsWith('@増援の発生源へ｜')))
            actors.push('パッツェ');
        if (!past(11, e => e.startsWith('通信｜発令者')))
            actors.push('レイン');
        return actors.filter(n => !state.lost?.includes(n));
    }
    Object.assign(g, { GedouTravel: Object.freeze({ allowed, availableActors, names }) });
})(window);
