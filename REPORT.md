# Giza: the witnesses

`dist/giza-witnesses.html` (7.3 MiB, one file) and `dist/giza-witnesses.x3d` (21 MB, 59 shapes, 608,554 triangles), the source document. Build: `node mkworld.mjs && node build.mjs`. Test: `node test/run.mjs`, `node test/core.mjs`. `python3 -I mkdata.py` rebuilds the star bundle.

One X3D document, one clock and camera, three renderers: **Progressive** (written here: sun disc, sky light from 48 depth maps, shadowed haze, lens blur, stars), **PlayCanvas 2.22.4** (rebuilt: three shadow cascades, SSAO, TAA, bloom, depth of field, sky, stars and stone taken from the same code) and **X_ITE 16.6.0** (opens the saved X3D and follows the clock). PlayCanvas and X_ITE load from jsDelivr when chosen; the page itself asks for nothing.

"Cosmography": both meanings are used. Loom's Giza sky (ERFA precession, HYG v4.1 stars, Petrie survey, from demo 65 v4 and v6) drives the sky; the scivis cosmos catalogue (Gaia Catalogue of Nearby Stars, 330,881 stars) makes the Scale act, with the belt stars at their distances. Method and colour ideas from scivis `lux.js` and `cosmos.js` were read there and written anew; that folder was not changed.

## Verified (instrument: Chromium 1217, `--headless=new --use-angle=metal`, Apple M3)

| What | Result |
|---|---|
| Witnesses | 21 of 21 tests agree, 17 of 17 controls fail, each act has both (`test/result.json`) |
| Browser checks | 29 of 29 |
| Console errors | 0 over all shots, with PlayCanvas, on the phone size and with a dropped file; 0 with X_ITE when no CSP is set |
| Sky direction | in both WebGL engines the sky is brightest toward the computed sun at three hours; this sweep found and fixed a real east-west mirror on the PlayCanvas side |
| Stars | rotation against spherical trigonometry, worst 8e-13°; mirrored control 149° off |
| Frame rate, requestAnimationFrame count over 4 s, 1440×900, view turning, load average about 3 to 5; blank control page 120 | progressive 58 / 59 / 77 / 67 (Sphinx, pyramids, night, 336k stars); PlayCanvas 47 / 56 / 73 (Sphinx, pyramids, night); phone size 390×844 at 2× 51 (desktop GPU) |
| Phone width | no sideways scroll at 390 px |
| X3D | XSD 4.0 valid (file and "Save X3D"); x3d_mcp `fa0b389` semantic check of the file: 0 errors, 0 warnings |
| Dropped `giza-vi.x3d` (v6.3) | opens; grades read as 14 C, 12 L, 4 S, 10 A (the first edition gave C to all 37) |

## Not verified, or weak

- No real phone, Firefox or Safari. No published artifact: the CSP was imitated locally.
- Under that CSP X_ITE draws but logs errors for its own fonts, CSS and one wasm file. They come from X_ITE.
- The witnesses trust published figures not re-read here: shaft angles, Osiris drops, Petrie's Labyrinth bed, Hawara's coordinates, the 2026 equinox time, chamber sizes. The survey table was re-read in an earlier demo.
- ERFA is not recomputed in the page: it is a 50-year table, checked against the IAU 2006 polynomial. The obliquity table has no second check. No refraction in star altitudes, no nutation, no Moon.
- Drawn by hand and graded so: the land, all single blocks and courses, the Sphinx's form, temples, mastabas, Labyrinth, river, capstones. The Sphinx's bearing is assumed due east.
- The sky model is single scattering with an approximate second term; its brightness is not calibrated. Night ground light is airglow only, shown at long exposure. Star brightness in the Scale act is compressed.
- Two precession controls are easy ones: the polynomial control is taken at 13,000 BC, far outside its range.
- PlayCanvas was not compared pixel by pixel with the progressive renderer; they differ in tone. The PCSS soft-edge option is slow (about 4 times on the Sphinx). PlayCanvas and X_ITE do not draw the Scale act's stars.
- X_ITE has no shadows here; its fill lights are authored.
- First load takes about 1.5 to 8 s depending on machine load.

## Assets

Nothing was downloaded, published or pushed. `orig/` holds the copy that was inspected.
