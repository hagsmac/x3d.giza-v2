# Inspection: "Giza VI: The Five Witnesses, PlayCanvas Edition"

File: `giza_vi_the_five_witnesses_playcanvas_edition (1).html`, 176,189 bytes, sha256 `7cf9bee87b6df311…`. The original in Downloads was read and copied, not changed (`orig/`). Every line was read as data before anything ran.
Instrument: Chromium 1217 (Playwright), `--headless=new --use-angle=metal`, Apple M3, 1440×900 unless stated; numbers in `inspect/*.json`.

## 1. It does not run as delivered

| # | Fault | Evidence |
|---|---|---|
| 1 | **The file is cut off.** It ends in mid-statement at `reader.` with the last `<script>` open (4 `<script`, 3 `</script>`). A browser drops an unclosed script without an error, so there is no console message: the HUD draws, the canvas stays black, every counter reads 0 and the sliders do nothing. The boot code (first build, update loop, `app.start()`) is in the missing part. | `inspect/orig-run.json`, `orig-desktop.png`; `node --check` on the script: "Unexpected end of input" |
| 2 | **It would have stopped anyway.** `app.scene.fog = pc.FOG_EXP2` throws in the PlayCanvas it pins (2.22.4): "Cannot set property fog … which has only a getter". | page error once the tail is closed |

To see what it was meant to show, a separate copy (`inspect/repaired_for_inspection.html`) got the shortest possible tail and the three fog lines rewritten. All of the following is about that copy, so it is a reading of the intent, not of the delivered page. My tail may differ from the lost one.

## 2. What the five witnesses compute

Nothing is tested. There is no witness arithmetic anywhere in the file: each "witness" is a set of viewpoints, meshes and captions.

| Witness | Computed | Asserted | Checked here |
|---|---|---|---|
| I Sphinx | nothing | 73.5 × 19.3 × 20.2 m; gaze at equinox sunrise | box model; equinox sunrise was not computed (it is 0.48° north of east at first gleam) |
| II Pyramids | nothing; the π circle and φ triangle are drawn from constants | "2πH = 921.1 m", "1.6180" graded Authored | **Khafre is 159.7 m from its surveyed place** and Menkaure about 200 m (offsets (−206, 259) and (−405, 631) m against Petrie's (−334.4, 353.9) and (−574.4, 739.2)), both graded **[C] Confirmed** |
| III Chambers | nothing | Petrie / Gantenbrink, graded [C] | King's south shaft drawn at 34.9° (cited 45°), King's north 34.1° (32.5°), Queen's south 44.6° (39.6°), Queen's north 43.3° (39.1°); gallery 33.5° (26.3°); ascending passage 44.3° (26.0°). "−41.48 m" comes from no opened source (Loom GZ-2) |
| IV Sky | a rigid rotation, `0.4136·(1−cos)` and `−0.32·sin`, of hand-placed vectors | "axial precession engine" | not precession. Polaris stands 12.6° high in 2026 (real: about 30°); **Thuban is 0.8° below the horizon in 2560 BC, when it was the pole star**. Alnitak's altitude is fitted at two ends (11.1° and 58.4°; computed 9.2° and 58.1°) and wrong between (43.3° against 44.7°). The obliquity stays 23.44° (it was 23.98°). The background stars are a hash, not a catalogue |
| V Hawara | camera distance to a constant point | 40.27 km due south | **81.6 km**, bearing 196°. The field GPR claim and "1,500 chambers" are captions |

Numbers that are real: Khufu's base and height, the Sphinx's envelope, the Osiris-shaft level −30.37 m (9.62 + 13.25 + 7.50), and the grade key as an idea.

## 3. Other faults in the repaired copy

- **The sky dome never shows**: the page is the clear colour plus lines, so the stars and the sun disc of the shader are not seen (front faces are culled on a dome wound the other way; cause likely, not isolated).
- **Every dropped X3D shape becomes [C] Confirmed**: `giza-vi.x3d` (v6.3) imports as 37 of 37 Confirmed, inventions included. The metadata names it looks for are not the ones that file uses.
- The far casing z-fights through Khufu; sun direction, light and sky colour are fixed, so the year slider never changes the light; the sun's shadow does not match the drawn sun.
- The zodiac readout says "Age of Aquarius" for 2026 from a fixed 2,147.67-year division.
- **Artifact host**: PlayCanvas from jsDelivr loads; the Google Fonts stylesheet is blocked by the CSP (1 console error); `cdn.tailwindcss.com` loads where it is allowed but warns that it is not for production. No embedded `giza-vi.x3d`: the file must be dropped by hand.
- **Phone (390×844)**: no sideways scroll, but both 366 px panels sit on top of each other and cover the scene completely.
- **Frame rate** (requestAnimationFrame count over 4 s, unthrottled): as delivered 120 fps of a black canvas; repaired copy 68 fps at 1440×900 while the machine was busy with other sessions (load average up to 68), 87 fps on the phone size. Not a clean measurement.
- `maximum-scale=1, user-scalable=no` stops people from zooming.

## 4. What was kept

The five acts, the four grades, "click a stone for its source", the cutaway, the year slider, the drop zone and the PlayCanvas engine.
