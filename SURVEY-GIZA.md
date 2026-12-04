# Survey of the Giza offerings, and what V2.1 took

Read 4 Dec 2026 from the local copy of x3d.demo (`docs/demos/`), the Loom learnings notes in `work/loom-learnings-scivis/`, and the crawl's X3D. Nothing here was run again except where a row says so. Version folders were read, not edited.

## What exists

| Family | What it offers | In this page |
|---|---|---|
| **giza-osiris-hall v1–v6.3** | The Evidence Atlas (75 cards in three lenses, 128 source links, each graded for tier, geometry and handling); Giza V "Earth's Tesla Coil" (v5) with its energy ledger; Giza VI, five editions merged (Babylon.js plus an X3D twin); the Osiris Shaft and Hall of Records as drawings | The coil, ledger and chamber modes are Act IX. The Osiris Shaft, the muon voids, the paw cavity, the Hall and the "one system" are now Act XI, with the Atlas's own numbers and rebuttals. **Not taken:** browsing the 75 cards |
| **blender-giza-numbers v1–v6** | v3 Reveal (gold digits); v4 Sacred Geometry Atlas (63 claims graded twice, 52,602 Gaussian-splat stars, 3,547 labels); v6 Sky Machine (exposure rings, Leo, ecliptic) | Gold digits, spiral, π, φ, 3-4-5 and the coincidence engine are Acts VII–VIII. **Not taken:** the 63-claim browser, splat stars |
| **blender-giza-crawl v1–v3** | A Blender-baked crawl through the passages: 45 baked surfaces, 18.8 MB of 4,096 px textures at v3, eight viewpoints, an authored Hall of Records | Loaded live into X_ITE (Act X and the last two shots of Act XI). **Not taken:** the meshes inside this page's own world |
| **blender-giza-fall v1–v4** | v1–v3: one fall computed in Blender, replayed. v4 "Summit Duel": live Rapier ragdolls, a seeded omen deck, paint, time curves, rewind, replay hash | Act XIII, small (see below) |
| **wgpu-giza-flight, wgpu-giza-tour** | A 30 s flight over the plateau rendered by x3d.wgpu (Rust, Metal); 232k triangles | Not used. A third renderer for this page would be the natural next step |
| **giza-blenderizer (pivots, faultlab, masonic)** | Bake pipelines and variants | Not read in depth |

## Ideas from "Giza the Fall", and where each stands

| Idea in the Fall | Here | Note |
|---|---|---|
| Seeded deck of omens, sent by hand or dealt | Done, 6 of 12 | Anubis, Time Eddy, Ba, Khamsin, Set, Paint Monsoon. Left out: Eye of Ra, Gates of the Duat, Benben Tilt, Khafre Battery, Orbital Slug, Magnetic Storm |
| Seven time curves for the fall | Done, 7 of 7 | Bullet dip, Stutter, Long exhale, Freeze frames, Dream, Fast-forward, Random walk |
| Rewind with the Ankh, fate reseeded | Done | Checkpoints every 2 s; restore, then reseed |
| Verify replay by hash | Done | Replays from the seed and the log of fired events, hash each second; the test also shows a one-step-late log differs |
| Portable maths (only + − × ÷ √) so every machine agrees | Done | The page and Node give the same hash; the test checks it |
| Share a duel by seed | Done | `#act=12&fall=<seed>` |
| Betting with a streak | Simplified | Guess the number of bounces; score kept in this browser only |
| Paint that changes friction and bounce | Done | Ice, glue, bounce on the courses |
| Attract mode (duels back to back) | Not done | |
| Active ragdolls, pistols, shoving, Ma'at's judgement | Not done | One point mass, no spin |
| The hit rule: an impulse above 18 N·s | Done, simplified | The contact impulse of an 80 kg body, not the Duel’s Δv − gΔt form |

## What V2.1 adds in one line each

- **Act XI The hollow**: the Big Void and the north-face corridor (muons), the Osiris Shaft and its three chambers, the paw cavity, the Hall of Records and the "one system" with three pulses, each layer graded C, L, S or A.
- **Act XII The mirror**: three inverted pyramids, the water that would flood them, a 648 m claim, and a depth slider.
- **Act XIII The fall**: the game.
- **Quality**: permalinks (`#act=`), the acts bar scrolls the active act into view and fades at its edges, new tests (X3D layers, the fall's bit-for-bit hash in the page and in Node, a scripted playthrough).

## Next, in order of value

1. **Carry the Blender bakes in.** `crawl.x3d` names its parts (`Osiris_Shaft_A`, `Osiris_Level_3_Chamber_I`, `Hall_columns`, `Hall_great_shrine_and_obelisks`, …) and bakes each to a texture. Pulling them into this world needs two things the page lacks: textured materials in the helio and PlayCanvas paths, and a frame that puts the Osiris Shaft where Act XI draws it.
2. **A muon toy.** The Big Void's signal is a flux deficit. A small simulation of cosmic muons through the drawn pyramid, with and without the void, would let the visitor watch the excess build up. Needs a sourced flux model and its limits.
3. **The 63-claim and 75-card browsers.** Link each Atlas card to the layer that draws it.
4. **x3d.wgpu as a third engine** (the flight's renderer), so the same X3D is drawn by three engines.
5. **The rest of the Fall:** the Summit Duel's ragdolls as an optional mode, and attract mode.

## Not checked

The Fall's physics here is a new, much smaller model: it does not reproduce the Duel's results. The Atlas numbers are the Atlas's, not re-read from the papers. Positions of the Osiris Shaft, the paw cavity and the Hall are hand-placed; only the depths and plan sizes the sources give are used.
