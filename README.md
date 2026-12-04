# x3d.giza: Giza, the witnesses

**Live: https://hagsmac.github.io/x3d.giza/** · or open [`dist/giza-witnesses.html`](dist/giza-witnesses.html) in a browser (one file, 7.3 MiB, no server needed). The source document is [`dist/giza-witnesses.x3d`](dist/giza-witnesses.x3d): X3D 4.0, 58 shapes, about 611,000 triangles, every shape graded **C** confirmed, **L** likely, **S** suspected or **A** authored.

![The Sphinx in the morning](docs/shots/a-0-0.jpg)

Six acts: Sphinx, Pyramids, Chambers (Khufu cut along its passages), Sky, Hawara (at its true offset, 81.6 km away), and Scale (330,881 Gaia stars). Each act's panel recomputes its claims in the page: tests that must agree, and controls that must fail.

One X3D document, one clock and camera, three renderers:
- **Progressive** (written here): sun with its half-degree disc, sky light from 48 depth maps, shadowed haze, lens blur and real stars. The picture converges while the view is still.
- **PlayCanvas 2.22.4**: three shadow cascades, SSAO, TAA, bloom and depth of field, with the same sky table and the same stone shader.
- **X_ITE 16.6.0**: opens the saved document and follows the clock.

PlayCanvas and X_ITE load from jsDelivr when chosen; the page asks for nothing else.

The clock is set by year, solar longitude and local sun time, not by a calendar, so no ancient calendar or ΔT enters. Precession uses ERFA's long-term model (Vondrák 2011), checked in the page against the IAU 2006 polynomial.

| | |
|---|---|
| ![](docs/shots/a-2-0.jpg) | ![](docs/shots/a-3-0.jpg) |
| ![](docs/shots/a-1-0.jpg) | ![](docs/shots/a-4-2.jpg) |
| ![](docs/shots/a-5-5.jpg) | ![](docs/shots/p-0-0.jpg) |

## Build and test

```
node mkworld.mjs && node build.mjs          # dist/giza-witnesses.x3d, then the page
node build.mjs --serve 8912                 # serve under an artifact-like CSP
node test/core.mjs                          # the witnesses in node
PLAYWRIGHT_DIR=… CHROME=… node test/run.mjs # browser checks; GIZA_VI_X3D=… adds the dropped-file test
python3 -I mkdata.py                        # rebuild src/data.js (needs the x3d.demo and scivis sources)
```

Controls: drag to turn, wheel to zoom, right-drag to move, W A S D Q E to walk, [ and ] for the next shot, H to hide the interface, and click any stone for its source.

## Verified (instrument: Chromium 1217, `--headless=new --use-angle=metal`, Apple M3)

| What | Result |
|---|---|
| Witnesses | 21 of 21 tests agree, 17 of 17 controls fail, each act has both (test/run.mjs) |
| Browser checks | 29 of 29 |
| Console errors | 0 over all shots, with PlayCanvas, on the phone size and with a dropped file; 0 with X_ITE when no CSP is set |
| Sky direction | in both WebGL engines the sky is brightest toward the computed sun at three hours; this sweep found and fixed a real east-west mirror on the PlayCanvas side |
| Stars | rotation against spherical trigonometry, worst 8e-13°; mirrored control 149° off |
| Frame rate (measured before the final visual pass; a paired run in one browser, old against new page, showed the pass is not slower), requestAnimationFrame count over 4 s, 1440×900, view turning, load average about 3 to 5; blank control page 120 | progressive 58 / 59 / 77 / 67 (Sphinx, pyramids, night, 336k stars); PlayCanvas 47 / 56 / 73 (Sphinx, pyramids, night); phone size 390×844 at 2× 51 (desktop GPU) |
| Phone width | no sideways scroll at 390 px |
| X3D | XSD 4.0 valid (file and "Save X3D"); x3d_mcp `fa0b389` semantic check of the file: 0 errors, 0 warnings |
| Dropped X3D | an earlier Giza VI scene opens with its own grades read (14 C, 12 L, 4 S, 10 A); a broken file is refused with a reason |

## Not verified, or weak

- No real phone, Firefox or Safari. Content-security rules of an artifact host were imitated locally, not tested on a host.
- Under that CSP X_ITE draws but logs errors for its own fonts, CSS and one wasm file. They come from X_ITE.
- The witnesses trust published figures not re-read here: shaft angles, Osiris drops, Petrie's Labyrinth bed, Hawara's coordinates, the 2026 equinox time, chamber sizes. The survey table was re-read in an earlier demo.
- ERFA is not recomputed in the page: it is a 50-year table, checked against the IAU 2006 polynomial. The obliquity table has no second check. No refraction in star altitudes, no nutation, no Moon.
- Drawn by hand and graded so: the land, all single blocks and courses, the Sphinx's form, temples, mastabas, Labyrinth, river, capstones. The Sphinx's bearing is assumed due east.
- The sky model is single scattering with an approximate second term; its brightness is not calibrated. Night ground light is airglow only, shown at long exposure. Star brightness in the Scale act is compressed.
- Two precession controls are easy ones: the polynomial control is taken at 13,000 BC, far outside its range.
- PlayCanvas was not compared pixel by pixel with the progressive renderer; they differ in tone. The PCSS soft-edge option is slow (about 4 times on the Sphinx). PlayCanvas and X_ITE do not draw the Scale act's stars.
- X_ITE has no shadows here; its fill lights are authored.
- First load takes about 1.5 to 8 s depending on machine load.


## Data and credits

- Stars: HYG Database v4.1, David Nash, CC BY-SA 4.0 (directions, magnitudes and colours in `src/data.js`).
- Nearby stars: Gaia Catalogue of Nearby Stars (Gaia Collaboration, Smart et al. 2021), ESA/Gaia/DPAC.
- Precession and obliquity: ERFA (Vondrák 2011), sampled every 50 years.
- Survey: Petrie, *The Pyramids and Temples of Gizeh*, 1883. Shaft angles as commonly cited (Gantenbrink).
- Earlier Giza work in x3d.demo and x3d.loom; renderer ideas from the scivis pages.
- The relief, single blocks, the Sphinx's form, the temples and the Labyrinth are drawn by hand and graded so.

## Licence

Code: MIT (see `LICENSE`). Star data in `src/data.js` and in the built page: CC BY-SA 4.0 (HYG) and ESA/Gaia terms; see `NOTICE.md`.
