# Giza: the witnesses · V2

`dist/giza-v2.html` (7.6 MiB, one file) and `dist/giza-v2.x3d` (21.7 MB, 101 shapes), its source document. V1 is unchanged at tag `v1.0` (`dist/giza-witnesses.*`). Build: `node mkworld.mjs && node build.mjs`. Serve: `node build.mjs --serve 8913`. Test: `node test/run.mjs`.

V2 adds four acts to V1's six. It draws on the v3 Reveal, the v4 Sacred Geometry Atlas, the v6 Sky Machine and Giza V "Earth's Tesla Coil" (x3d.demo `giza-osiris-hall/v5`), and the Giza crawl v3 is loaded into the fourth act. As in V1, every claim is recomputed in the page, and each test is paired with a control that must fail.

| Act | What it shows | Kind |
|---|---|---|
| **VII Geometry** | A π circle against the base square, the φ (Kepler) triangle in Khufu's section, the 5½-palm seked, Khafre's 3-4-5, a golden spiral through the three summits, and the 29.9792458° N parallel. All are drawn as light in the X3D document (`SW_GEO_*`). A gold-digit panel colours only the characters that match literally (the v3 rule). | Authored constructions on surveyed numbers |
| **VIII Numbers** | The coincidence engine measures Khufu in ten units and their inverses, across eleven measures, against nineteen constants. It sets the hits against a chance model and against 1,000 seeded random pyramids (shown as a histogram). Visitors can type in a pyramid of their own. | Computed |
| **IX The coil** | Science fiction: arcs between the summits, a capstone corona, rising resonance rings, a "sky plate" drawn as overlapping circles, threads to the belt stars, and a beam toward the celestial pole. An energy ledger pays for the arcs, so with "Physics: the air" selected they go dark. The King's Chamber's room modes are drawn as nodal planes, and the room can be heard. | The arcs, ring, plate and beam are **invented**; the ledger, budget and modes are computed |
| **X Descent** | The Blender-baked crawl (`blender-giza-crawl/v3/assets/crawl.x3d`) opens in X_ITE, fetched from hagopjay.github.io only when this act is opened. There are six chapters: the explorer, the cutaway, the Grand Gallery, the King's Chamber, the Osiris Shaft and the Hall of Records (authored). | That document's own grades |

## What the witnesses found

| Claim | Test (must agree) | Control (must fail) |
|---|---|---|
| Khufu: perimeter ÷ height = 2π | 3.1401 ± 0.0037 against π (−0.4 errors) | Khafre: 27 errors off |
| Khufu: face height ÷ half-base = φ | 1.6195 ± 0.0012 against 1.6180 | Menkaure: 1.5890 |
| Khafre is 3-4-5 | 53.167° ± 0.05° against 53.130° | Khufu: 38 errors off |
| π, φ or the seked? | The survey cannot tell them apart: π rule −0.4σ, φ rule −1.2σ, seked −0.7σ | A 6-palm seked: 75σ off |
| Golden spiral through the summits | Fits to the centimetre | "Only φ does it": growth 1.2, 1.4, 2 and 3 fit as well |
| Latitude ≈ c | 29.979175° against 29.9792458: 8 m apart, 5 digits | Measured in gradians: 0 digits |
| Constants hit by Khufu (3 digits) | 5 hits from 2,988 comparisons; chance expects 5.6 | "Khufu beats 95% of random pyramids": it beats 33% |
| King's Chamber modes | Lowest mode 16.38 Hz; a mode at 117.45 Hz, 0.38% from the "F♯" 117 Hz | "117 Hz is special": 76% of frequencies from 100 to 140 Hz lie closer to a mode |
| The coil's power | Fair-weather air delivers 27 mW to Khufu's 5.3 ha | The air, or the whole planet's circuit (about 250 MW), cannot pay for 1 GW of arcs |

Instruments: the casing angles are Petrie's (51°52′ ± 2′, 53°10′ ± 4′, 51.0° ± 0.25°). The chamber dimensions are Petrie §155, and sound is taken as 343.2 m/s at 20 °C. The global circuit is taken as 250 kV and 2 pA/m² (Rycroft, Israelsson and Price 2000). The resonance rings illustrate Balezin et al. 2018 (J. Appl. Phys. 124, 034903); that result is not recomputed here.

## How the light is drawn

- **Progressive renderer.** Animated light goes into its own HDR buffer each frame. It is depth-tested against the scene and is never written into the temporal history, so the stone keeps converging while the arcs flicker. It joins the image at the bloom and at the grade. The coil also turns on a cool, unshadowed lamp above the plateau.
- **PlayCanvas.** A pool of additive line meshes is refilled in place each frame, and only the segments in use are drawn. The coil uses the omni light.
- **X_ITE.** It reads plain X3D: six still frames of arcs in a `Switch`, flipped by `TimeSensor` → `IntegerSequencer` → `whichChoice`, with `LineProperties` widths.

## V2.1: the hollow, the mirror and the fall (acts XI to XIII)

Added after the V2 commit (9411e48). Same files: `dist/giza-v2.html` and `dist/giza-v2.x3d` (125 shapes). The survey that fed it is in `SURVEY-GIZA.md`.

| Act | What it shows | Kind |
|---|---|---|
| **XI The hollow** | The Big Void and the north-face corridor (muons); the Osiris Shaft, its three levels and island; the paw cavity (seismic, 1991); the Hall of Records and the "one system", drawn as the legend has them; two crawl viewpoints for the descent. Every layer is graded C, L, S or A. | Voids: measurements with open shapes. Shaft: excavated. Hall and tunnels: **authored** |
| **XII The mirror** | Three inverted pyramids (apex 147, 144 and 65 m down), a water plane, a 648 m cylinder claim, a depth slider | Mirror: **authored**. 648 m: a **claim** |
| **XIII The fall** | A point mass dropped from the summit: omen deck, seven time curves, rewind (Ankh), replay hash, bounce guess, a seed link | **Simulation**, game constants labelled |

Witnesses XI to XIII keep the rule: depth sums (30.37 m against the 41.48 m and 35.45 m that are not sums); the Big Void as 0.015% of the pyramid (against ">1%"); the three mirrors never touch; Khufu's apex lies below the water seen at the Osiris Shaft (against "the water is deeper than 146 m"); free fall against √(2gh); the same seed gives the same bits (against another seed); a checkpoint restored with and without its random numbers; energy never rises without omens (against with); a replay after an Ankh (against one step late).

V2.1 checks (`node test/run.mjs`, ALL PASS, 13 witnesses; 60 fps beside a quiet machine this run; `node test/fall.mjs`, 4 of 4: the body falls, the Ankh rewinds, it comes to rest, the replay matches). The X3D carries all eleven new switches and animates the seed-7 fall.

Everything below the ground is drawn except the Osiris Shaft's depths. Positions of the Osiris Shaft, the paw cavity and the Hall are hand-placed; only the sizes the sources give are used. The Big Void's position in the pyramid is placed by eye from the published figure. Atlas numbers are the Atlas's, not re-read from the papers.

## Defects found and fixed while building

1. Frames froze after the coil acts. The effects pass turned depth testing back on, and the full-screen passes then failed against the preserved canvas depth. Fix: restore the state the pass found.
2. The coil ran at about 4 frames a second. The line fragment shader inverted a 4×4 matrix for every pixel, and the coil's wide glow quads cover several hundred thousand pixels. Fix: pass the matrix in directly.
3. The wide glow strokes looked furred. Fix: draw the glow along a smoothed path and keep the jagged path for the core only.
4. The X_ITE CSP. The artifact-style CSP blocked X_ITE's own fonts, CSS and wasm from jsDelivr, so `https://cdn.jsdelivr.net/npm/` was added to style, font, connect and image sources, and hagopjay.github.io to image and connect sources for the Descent.

## Verified

`node test/run.mjs` (headless Chrome, Apple M3): 34 page checks and 75 witness rows, 0 bad. Highlights:

- Ledger: Fiction mode draws the arcs; Physics mode (the air pays) turns them off. The books balance. Gold digits show `628628` for the literal-match rule.
- Overlays leave with their act; X3D carries the `SW_GEO_*` and `SW_COIL` switches and both ROUTEs; XSD 4.0 valid; x3d_mcp `fa0b389` semantic check 0 errors, 0 warnings (158 unused-DEF notes).
- Crawl: loads (90 roots, viewpoints bound), leaving returns to the helio view, no console error, network only to jsDelivr and hagopjay.github.io.
- Phone (390 px): no sideways scroll, no console errors.
- Frame rates beside a blank page at 60.5 fps (machine load 8 to 12): helio Sphinx 17.7, pyramids 19, night 23.1, space 23.6, coil 22.5; PlayCanvas Sphinx 13.7, pyramids 16.8, night 24, coil 24.8.

## Not verified, or weak

- No real phone, Firefox or Safari. Frame rates were measured while other sessions shared the GPU (V1 and V2 both ran at about 17 frames a second on the Sphinx that hour; V1 measured 58 to 77 on a quiet machine). Read them only side by side.
- The coil's arcs, rings, plate and beams are invented. The beam's direction (due north at the latitude) and the belt threads' directions are real.
- The room-mode model is a rigid rectangular box: no absorption, no granite resonances, no relieving chambers.
- The Balezin result is cited, not recomputed.
- The crawl is not checked here beyond loading, binding its viewpoints and reporting no console errors. Its grades and defects are in its own README. It needs the network, and with jsDelivr blocked it will not open.
- The golden spiral fitted here is one solution among several. Its centre lies about 2.4 km south-east of Khufu, so it is not the spiral that popular charts draw. Both spirals are fits, not findings, and the page says so.
- The chance model in Act VIII depends on the family of random pyramids chosen (base 50–300 m, slope 40–60°). A different family would move the percentile.
