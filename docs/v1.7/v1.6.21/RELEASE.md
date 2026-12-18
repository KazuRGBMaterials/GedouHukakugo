# Ver1.6.20 — 2026-12-16

Roza author-supplied original standing / iai / lunar / life art; standing 350ms + sliding skill illustration 650ms, optional load after battle ready. Fire renamed 居合い; jumpSlash remains 落月斬. In non-versus, non-revisit chapter 11 with exact title 私たちの世界 or わたしたちの世界 only, heavy is provisionally renamed 瞬命閃 with its distinct cut-in. Existing damage, costs and timing retained; life consumption mechanics unspecified and not implemented. Old version and save migration retained. Browser/CI verification pending.

# Ver1.6.19 — 2026-12-16

Mage author-supplied standing/charge/fire/rush cut-ins, 350+650ms. Mage fire becomes Shakukouhou, directional 90-degree fan within 3 grid cells; jump becomes stationary charge, retaining interruption and prerequisite timing. Jump slash becomes selectable 3-cell rush, straight raster path damages opponents along it and movement resolves to chosen unoccupied destination, even without a hit. Existing damage, cost, color and timing retained. Prior version preserved. Browser and network tests pending.

# Ver1.6.18 — 2026-12-16

Author-supplied Rain cut-ins: portrait 350ms then skill illustration 650ms; no dialogue; turn pause retained at 1000ms total. Analyzer when analysis actually resolves, Core Shot on heavy positive-damage hit, existing red/jump eligibility retained with standing-only fallback if no specific illustration. Blood-tear Analyzer restricted to non-versus chapter 11 with explicit title 私たちの世界. Optional assets load after battle ready. Original files preserved in Drive; chunks are lossless. Prior version preserved. Device and online verification pending.

# Ver1.6.17 — 2026-12-16

Phase 1 vertical slice: pursuit encounter only. New optional HD stage adapter uses approved event-mage/roza idle8 sprite sheets (640×368), with transparency validation and fallback, 8-frame idle and mirrored horizontal facing; existing motion/attack effects continue; no new directional or attack drawings. Continuous procedural 960×960 ruined street with curb, asphalt grain, cracks, puddles, road markings, scattered rubble and architectural shadow; existing logical tiles, danger and target markers stay interactive. Renderer mounts after initial ready. Parent URL graphics=legacy disables the new adapter. Old v1.6.16 remains unchanged. No image generation or asset adoption changes. Browser and performance testing pending.

# Ver1.6.16 — 2026-12-16

Reported pursuit encounter loading stall and silent standard battle music. Optional HD assets load only after initial ready render, sequential characters and three requests at a time; no eager portraits. Explicit standard WAV path, media play failure detection, Web Audio same-track fallback, user-gesture unlock and iframe autoplay permission. Cinematic initialization isolated. v1.6.15 retained. Original WAV exists and header verified; mocked pursuit startup worked before patch, so exact device-specific root cause not established. Browser/online verification pending.

# Ver1.6.15 — 2026-12-16

Cinematic presentation: independent lighting/particles on the field; terrain material textures, rim-light sprites, colored impact shockwaves, slash/beam trails and sparks, refined UI and title grading. Gameplay, hit detection, maps and touch controls unchanged. Mage red/jump cut-ins use original Drive PNG bytes, split for transport and reconstructed asynchronously; existing solo graphics remain the fallback. Rain/Nayuta candidates rejected for dialogue/wrong form. One second per cut-in and clock pause retained. Reduced motion respected. Old version v1.6.14 preserved. Device/browser and CI verification pending.

# Ver1.6.14 — 2026-12-16

Single-image, dialogue-free cut-in: one second per qualifying landed red/jump action; simultaneous actions display sequentially. No separate cut-in move-name overlay. Local next turn waits until completion; online host timer adds the same duration. Roza and Hellor use available original reference art; other actors use existing solo character graphics pending transfer/verification of original single-character art. v1.6.13 retained. Runtime and TS sources updated; device/online verification pending.

# Ver1.6.13 — 2026-12-15

Two-stage cut-in: existing full-body standing cut-in 400ms, then character/attack-matched reference illustration sweeps right-to-left for 360ms, then move name and impact render. Existing gallery Ver4 thumbnails (10 references, see cutin-reference-art.js), attack-adjacent alternatives for missing exact art, no new image generation or canon/approval change. Missing/unloaded art skips only second stage. Simultaneous attacks share screen. v1.6.12 preserved; old save read compatibility. Browser and build verification pending.

# Ver1.6.12 — 2026-12-15

Battle: positive-damage red or jumpSlash hits trigger 400ms full-body actor cut-in before the move name, normal render, hit animation and audio. One per action, concurrent hits share one tableau, enemy and player supported. Existing idle sheets for Mage/Rain/Roza/Nayuta, existing standing art (including Hellor) fallback. No changes to battle math or network state. Browser/build tests pending. v1.6.11 retained; save compatibility reads previous key.

# Ver1.6.11 — 2026-12-15

Author-directed title tableau: chapter 2 and chapters 13–14 always display MAGE and Rain. Burning Rain's memory is determined by the existing saved lost array; Rain remains visible and only her face is covered by an opaque black square, including the standing fallback. No scene dialogue or actual battle party changes. Previous version retained; saves read v1.6.10 as fallback.

# Ver1.6.10 — 2026-12-15

Title portraits follow the saved chapter and scene cast; field and battle use the active party. No save retains the original Mage/Rain title. Lost characters are excluded. New save key reads v1.6.9 as fallback. v1.6.9 directory remains unchanged.

# Ver1.6.7 HD — 2026-12-15
Independent visual preview from v1.6.6-net1. Title: 1200×612 cached atmospheric skyline. Terrain: up to 2× rendering, texture/lighting. Walking: 3× 480×336 atlases for 45 named walk sprites, eight directions and three gait poses retained. Existing 8-direction battle SVGs use material gradients; visual effects and UI updated. Existing approved illustrations, pixel sprites, story and combat data preserved. Save key isolated, reads v1.6.6. Network and Firebase deployment require live testing. No fully redrawn character asset set; existing art retained.

Audio update: default sound ON; six original story cue loops for title, opening, chapter scenes and ending. Same cue continues across dialogue lines, pauses during field/battle; shared sound preference. Browser gesture restrictions apply.

Author MIDI kasu001-be(1).mid (200 BPM; original source SHA256 35fa1b904c18e457fafa52965dca46e74339ace3f648789f40fd7fffdbc30cd3). Exact compressed bytes embedded, browser synthesizer; chapter 1 later lab dialogue uses 120 BPM softer arrangement; original prologue/opening and walk BGM retained. Final Algenon story battle switches once at HP <= 50% to 200 BPM arrangement, existing boss BGM before. No battle rules changed. Live playback unverified.

Initial lab field also requests slow author arrangement, original field score remains fallback if decode/playback unavailable.

Humming melody update: source MIDI 64 notes, 114 BPM, original tick/pitch/duration/velocity retained, flute-like synthesized tone. Chapter 8 dialogue indices 116–134 only: garden return, future plans, first love, nine-person fireworks. All previous BGM tracks remain, including author lab and final boss motifs. No scene order or combat changes. Real Safari playback not tested.

## v1.6.8 direction step 1
Independent copy of v1.6.7. Optional direction data per dialogue row; before/after wait, typewriter, existing expression assets, camera crop, visual-only, per-row mute, skip, selected-row draft preview. No original story text deleted. Old save read, separate new save; legacy editor JSON accepted. All existing events default unchanged. Browser verification pending.

## v1.6.8 travel step 2
12 safe revisitable map candidates, unlocked by completed story field event. Menu from title/dialogue/field, no active objectives or scripted battle, no progression or save mutation, separate revisit field key, dead/lost actors excluded. Current-story travel closes after departure to the void. Geographic routes and dynamic terrain not yet authored; map selection teleport only. Syntax and access policy tested; DOM/Safari not tested.

## v1.6.8 step 3 — typed modules and visual pilots
Strict TypeScript source for direction and revisit policy, compiled JavaScript remains the browser runtime; compile with tsc -p tsconfig.json. Local TypeScript 5.8.3 strict compilation passed for both modules. Existing engine stays JS. Three existing motion cuts default to image-only (gun draw, Koro rescue, Nayuta barrier); source text view available. Gio discovery uses 3s before/2s after, slow speech. Published editor data matches these defaults; text and order unchanged. Travel disabled in battles. Only the pilot scenes are directed, not the whole narrative. Browser/Safari testing pending.

## v1.6.8 media1 — event media palette
Nine existing story/music choices including both author arrangements and humming, BGM audition/volume/hold/stop, eleven existing illustrations with preview, show/hide/hold, position/size/opacity, four SE and four screen effects (fade-in, dark, flash, shake), insert a visual-only direction event. Row and chapter scoped deterministic media resolution, JSON compatibility retained. Existing automatic cues and pictures retained; no original story text changed. Existing assets only, no new upload/asset import or multi-picture layering. TS direction source updated with JS runtime; compiler not executed in this connector session. Real Safari and Pages deployment unverified.

Media2 follow-up: subsequent explicit commands cancel earlier held commands; row-only commands return to automatic on following rows. BGM preview reflects previous held cue; launching draft stops preview. Image size control applies at all positions. Mock media/audio tests passed.

## v1.6.9 — TS migration stage
Independent version. 11 standalone JS files and all inline page scripts now represented by TS source and build manifest. Direction and travel remain strict; legacy TS uses explicit @ts-nocheck. Existing JS runtime retained for compatibility; compiler build pending. Shared and embedded bundled JS still require migration. No story/battle behavior change intended.

Stage 3: scenario JSON boundary migrated from dynamic input to strict unknown validation and typed rows/chapters. Local tsc 5.8.3 strict build passed; compiled validator returns identical 811-event data including all media metadata. Five invalid inputs rejected. Full build and live testing pending.

## v1.6.9 DI1
Strict TS game director, assets and system controllers integrated with actual main-story field/battle mounts, dialogue art, story music and save/load. Core compiled locally with TS 5.8.3 and injected fake host/audio/storage tests passed. Legacy TS migration build preserved; internal field and battle engines, character profiles and shared online adapters remain transitional. Live Safari/Pages verification pending.

## DI build correction
Compile namespace fragments together rather than concatenating individually transpiled fragments. Fixes ReferenceError: AssetCatalog is not defined after build; preserves the system boundaries and tests. Reproduced failing and corrected compilation locally with TypeScript 5.8.3. No gameplay changes.

## v1.6.21 — Nayuta author cut-ins
Author-supplied originals: standing, ビンタ (quick), 狐火 (fire), 九煉宝燈 (fire presentation/name upgrade after the explicit training-return story marker; no free versus or revisit). Positive-damage hits trigger standing 350 ms then action art sliding in for 650 ms. Existing foxfire combat stats and range unchanged; no new command or damage tuning. Pre-training boss blast is not 九煉宝燈. Optional image decode failure falls back to standing; corrected Roza loader path against actual encounter URL. v1.6.20 is retained; save migration includes it. Runtime and TS source patched together; browser/Safari verification pending.
