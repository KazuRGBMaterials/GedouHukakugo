"use strict";
var GedouCore;
(function (GedouCore) {
    class AssetCatalog {
        constructor(port) {
            this.port = port;
        }
        scene(request) { return this.port.scene(request); }
        picture(id) { return this.port.picture(id); }
        character(name, expression, kind, context) { return this.port.character(name, expression, kind, context); }
        portrait(name, expression) { return this.port.portrait(name, expression); }
        standing(name, expression) { return this.port.standing(name, expression); }
        fieldFrame(name, direction) { return this.port.fieldFrame(name, direction); }
    }
    GedouCore.AssetCatalog = AssetCatalog;
    class SceneSystem {
        constructor(kind, assets, host) {
            this.kind = kind;
            this.assets = assets;
            this.host = host;
        }
        open(request, frame, bridge) { if (request.kind !== this.kind)
            throw Error('Scene kind mismatch'); this.host.mount(frame, bridge, this.assets.scene(request)); }
    }
    GedouCore.SceneSystem = SceneSystem;
    class MusicSystem {
        constructor(audio) {
            this.audio = audio;
        }
        select(media, enabled) { this.audio.update(media.cue, enabled, media.volume); }
        retry() { this.audio.retry(); }
        pause() { this.audio.pause(); }
    }
    GedouCore.MusicSystem = MusicSystem;
    class DialogueSystem {
        constructor(assets) {
            this.assets = assets;
        }
        picture(id) { return this.assets.picture(id); }
        character(name, expression, kind, context) { return this.assets.character(name, expression, kind, context); }
    }
    GedouCore.DialogueSystem = DialogueSystem;
    class SaveSystem {
        constructor(storage, migrate, validate) {
            this.storage = storage;
            this.migrate = migrate;
            this.validate = validate;
        }
        read(keys) { for (const key of keys) {
            try {
                const value = this.migrate(JSON.parse(this.storage.getItem(key) ?? 'null'));
                if (this.validate(value))
                    return value;
            }
            catch { /* Try older version. */ }
        } return undefined; }
        write(key, state) { this.storage.setItem(key, JSON.stringify(state)); }
    }
    GedouCore.SaveSystem = SaveSystem;
})(GedouCore || (GedouCore = {}));
var GedouCore;
(function (GedouCore) {
    class GameDirector {
        constructor(host, field, battle, dialogue, music, saves, assets) {
            this.host = host;
            this.field = field;
            this.battle = battle;
            this.dialogue = dialogue;
            this.music = music;
            this.saves = saves;
            this.assets = assets;
            this.active = null;
        }
        open(request, frame, bridge) { if (this.active)
            this.close(); this.active = bridge; try {
            (request.kind === 'field' ? this.field : this.battle).open(request, frame, bridge);
        }
        catch (error) {
            this.close();
            throw error;
        } }
        isCurrent(bridge) { return this.active === bridge; }
        close() { this.active = null; this.host.unmount(); }
    }
    GedouCore.GameDirector = GameDirector;
    // Composition root: replace adapters without changing orchestration or systems.
    function createGame(deps) {
        const assets = new GedouCore.AssetCatalog(deps.assets);
        return new GameDirector(deps.host, new GedouCore.SceneSystem('field', assets, deps.host), new GedouCore.SceneSystem('battle', assets, deps.host), new GedouCore.DialogueSystem(assets), new GedouCore.MusicSystem(deps.audio), new GedouCore.SaveSystem(deps.storage, deps.migrate, deps.validate), assets);
    }
    GedouCore.createGame = createGame;
})(GedouCore || (GedouCore = {}));
