// V2: the esoteric numbers, recomputed. Sacred geometry, the coincidence engine, the King's Chamber's room modes and the
// coil's energy budget. Pure functions; every claim is a test that must agree and every test has a control that must fail.
(function (root) {
'use strict';
const G = root.Giza, D = Math.PI/180, PHI = (1+Math.sqrt(5))/2;
const row = (kind, name, ok, value, note) => ({ kind, name, ok, value, note: note || '', pass: kind === 'control' ? !ok : ok });
const f = (x, n = 2) => x.toLocaleString('en-GB', { minimumFractionDigits: n, maximumFractionDigits: n });

/* ---- literal digits: how many leading characters of a claimed number match the measured one, decimal point and all ---- */
function literal(claim, measured) { const a = String(claim), b = String(measured); let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k; }
// significant-digit match, ignoring the decimal point (the numerologist's rule): 2.99792 and 299792458 share 6
function sigDigits(x, d) { const m = Math.abs(x)/Math.pow(10, Math.floor(Math.log10(Math.abs(x)))); return Math.floor(m*Math.pow(10, d-1)+1e-9); }
function shared(a, b, max = 9) { let k = 0; for (let d = 1; d <= max; d++) { if (sigDigits(a, d) === sigDigits(b, d)) k = d; else break; } return k; }
// chance that a log-uniform number shares its first d significant digits with t (Benford): log10(1 + 1/prefix)
const pHit = (t, d) => Math.log10(1+1/sigDigits(t, d));

/* ---- the slope algebra: one angle, three famous numbers ---- */
const RULES = [
  { id: 'pi', name: 'π rule', tan: 4/Math.PI, says: 'perimeter ÷ height = 2π' },
  { id: 'phi', name: 'φ rule', tan: Math.sqrt(PHI), says: 'face height ÷ half-base = φ' },
  { id: 'seked', name: 'seked 5½ palms', tan: 14/11, says: 'rise 7 palms for every 5½ run: the builders’ own unit' },
  { id: '345', name: '3-4-5', tan: 4/3, says: 'rise 4 for every 3 run' },
  { id: 'seked6', name: 'seked 6 palms', tan: 7/6, says: 'rise 7 for every 6' },
];
const ruleAngle = (r) => Math.atan(r.tan)/D;
function slopeFit(p) { return RULES.map((r) => ({ ...r, deg: ruleAngle(r), sigma: (ruleAngle(r)-p.slope)/p.es })); }

/* ---- log spiral through the three summits (plan view): any growth rate fits, which is the point ---- */
function spiralFit(growth, pts) { const b = Math.log(growth)/(Math.PI/2); const err = (cx, cz, keep) => { let best = Infinity, out = null; const q = pts.map(([x, z]) => [Math.atan2(z-cz, x-cx), Math.hypot(x-cx, z-cz)]); for (let w1 = -2; w1 <= 2; w1++) for (let w2 = -2; w2 <= 2; w2++) { const ph = [q[0][0], q[1][0]+w1*2*Math.PI, q[2][0]+w2*2*Math.PI], lnA = q.reduce((s, [, r], i) => s+Math.log(r)-b*ph[i], 0)/3; let e = 0; for (let i = 0; i < 3; i++) e = Math.max(e, Math.abs(Math.exp(lnA+b*ph[i])-q[i][1])); e += 2e-4*Math.max(...q.map((x) => x[1])); if (e < best) { best = e; if (keep) out = { cx, cz, lnA, b, ph }; } } return keep ? [best, out] : best; };
  const seeds = []; for (let cx = -1600; cx <= 1600; cx += 40) for (let cz = -1600; cz <= 1600; cz += 40) seeds.push([cx, cz, err(cx, cz)]); seeds.sort((a, b) => a[2]-b[2]);
  let best = null; for (let s of seeds.slice(0, 12)) { let st = 40; for (let it = 0; it < 500 && st > .005; it++) { let moved = false; for (const [dx, dz] of [[st,0],[-st,0],[0,st],[0,-st],[st,st],[-st,-st],[st,-st],[-st,st]]) { const e = err(s[0]+dx, s[1]+dz); if (e < s[2]) { s = [s[0]+dx, s[1]+dz, e]; moved = true; } } if (!moved) st /= 2; } if (!best || s[2] < best[2]) best = s; }
  const [, o] = err(best[0], best[1], true); const miss = Math.max(...pts.map(([x, z], i) => Math.abs(Math.exp(o.lnA+o.b*o.ph[i])-Math.hypot(x-o.cx, z-o.cz)))); return { growth, miss, ...o }; }
function spiralPoints(fit, n = 1400) { const { cx, cz, lnA, b, ph } = fit, a0 = Math.min(...ph)-Math.PI*5, a1 = Math.max(...ph)+.35, out = []; for (let i = 0; i <= n; i++) { const a = a0+(a1-a0)*i/n, r = Math.exp(lnA+b*a); out.push([cx+r*Math.cos(a), cz+r*Math.sin(a)]); } return out; }

/* ---- the coincidence engine: measure a pyramid every way a chart does and count hits ---- */
const UNITS = { metre: 1, foot: .3048, inch: .0254, yard: .9144, 'royal cubit': .5236, palm: .5236/7, digit: .5236/28, 'British mile': 1609.344, 'nautical mile': 1852, 'Roman foot': .296 };
const CONSTANTS = { π: Math.PI, '2π': 2*Math.PI, 'π/2': Math.PI/2, φ: PHI, e: Math.E, '√2': Math.SQRT2, '√3': Math.sqrt(3), '√5': Math.sqrt(5), 'c (m/s)': 299792458, 'g (m/s²)': 9.80665, '1/α': 137.035999, 'year (days)': 365.2422, 'Earth radius (km)': 6371.0, 'Sun–Earth (km)': 149597870.7, 'precession (years)': 25772, '432': 432, '864': 864, '108': 108 };
function measures(p) { const b = 2*p.a, ap = p.a/Math.cos(Math.atan(p.h/p.a)), dg = b*Math.SQRT2, edge = Math.hypot(p.a*Math.SQRT2, p.h); return { base: b, height: p.h, perimeter: 4*b, 'half-base': p.a, 'face height': ap, diagonal: dg, edge, 'base ÷ height': b/p.h, 'perimeter ÷ height': 4*b/p.h, 'face ÷ half-base': ap/p.a, 'volume (m³)': b*b*p.h/3 }; }
function engine(p, d = 4) { const M = measures(p), hits = []; let tries = 0, expect = 0; for (const [mn, v] of Object.entries(M)) { const ratio = /÷/.test(mn), list = ratio ? [['', v], ['inverse ', 1/v]] : Object.entries(UNITS).flatMap(([u, k]) => [[u + ' ', v/(/³/.test(mn) ? k*k*k : k)], [u + ' inverse ', k/v]]); for (const [u, x] of list) for (const [cn, c] of Object.entries(CONSTANTS)) { tries++; expect += pHit(c, d); if (shared(x, c) >= d) hits.push({ what: `${mn} in ${u.trim() || 'pure ratio'}`, x, constant: cn, c }); } } return { hits, tries, expect }; }
// seeded random pyramids with the same family of proportions (slope 40–60°, base 50–300 m) for a percentile
function rng(seed) { let s = seed >>> 0; return () => { s = (s+0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t+Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0)/4294967296; }; }
function chance(n = 1000, d = 3, seed = 2560) { const r = rng(seed), counts = []; for (let i = 0; i < n; i++) { const a = 25+r()*125, s = (40+r()*20)*D; counts.push(engine({ a, h: a*Math.tan(s) }, d).hits.length); } counts.sort((x, y) => x-y); return counts; }

/* ---- the King's Chamber as a rigid rectangular room ---- */
const KC = { L: 412.40*.0254, W: 206.29*.0254, H: 230.09*.0254, src: 'Petrie 1883 §155: 412.40 × 206.29 in, height 230.09 in' };
function modes(c = 343.2, n = 14, fmax = 400) { const m = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { if (!i && !j && !k) continue; const fr = c/2*Math.hypot(i/KC.L, j/KC.W, k/KC.H); if (fr <= fmax) m.push({ f: fr, i, j, k }); } return m.sort((a, b) => a.f-b.f); }
const nearest = (M, fr) => M.reduce((b, m) => Math.abs(m.f-fr) < Math.abs(b.f-fr) ? m : b, M[0]);

/* ---- the coil: an authored machine with an honest energy ledger ---- */
// Global circuit: ionosphere about 250 kV above ground, fair-weather current density about 2 pA/m² (Rycroft, Israelsson
// and Price 2000, J. Atmos. Sol.-Terr. Phys. 62, 1563). Khufu's footprint from the base above.
const CIRCUIT = { kV: 250, jPA: 2, totalA: 1000 };
function budget(p = G.PYR.Khufu) { const area = (2*p.a)**2, I = CIRCUIT.jPA*1e-12*area, W = I*CIRCUIT.kV*1e3; return { area, I, W, earthW: CIRCUIT.totalA*CIRCUIT.kV*1e3 }; }
// reservoir: stored energy E (J), source and arc demand (W); arcs only get what the store can pay for
function ledger(st, dt, set) { const want = set.arcW*set.duty, cap = .5*set.CF*set.V*set.V; let E = st.E+set.srcW*dt-set.lossW*dt; const pay = Math.min(Math.max(E, 0), want*dt); E -= pay; const spill = Math.max(0, E-cap); E = Math.min(cap, Math.max(0, E)); return { E, cap, arcW: dt > 0 ? pay/dt : 0, want, frac: want > 0 ? (dt > 0 ? pay/dt : 0)/want : 0, spilled: (st.spilled || 0)+spill, paid: (st.paid || 0)+pay, fed: (st.fed || 0)+set.srcW*dt }; }
const MYTH = { srcW: 600e6, arcW: 1e9, duty: .6, lossW: 5e6, CF: 10e-6, V: 50e6 }, REAL = () => ({ ...MYTH, srcW: budget().W, E0: 0 });

/* ---- witnesses ---- */
function W7() { const P = G.PYR, r = [], K = P.Khufu, K2 = P.Khafre, K3 = P.Menkaure, t = (p) => Math.tan(p.slope*D), rel = (p) => p.es*D/(Math.sin(p.slope*D)*Math.cos(p.slope*D));
  { const v = 4/t(K), e = v*rel(K); r.push(row('test', 'Khufu: perimeter ÷ height = 2π', Math.abs(v-Math.PI) < 2*e, `${f(v, 4)} ± ${f(e, 4)} against π ${f(Math.PI, 4)} (${f((v-Math.PI)/e, 1)} errors)`, 'Instrument: Petrie’s casing angle 51°52′ ± 2′. The error is the angle’s, carried through.')); }
  { const v = 4/t(K2), e = v*rel(K2); r.push(row('control', 'Khafre: perimeter ÷ height = 2π', Math.abs(v-Math.PI) < 2*e, `${f(v, 4)} ± ${f(e, 4)}: ${f(Math.abs(v-Math.PI)/e, 0)} errors from π`, 'Same rule on the neighbour. If this passed, the π rule would say nothing about Khufu.')); }
  { const v = 1/Math.cos(K.slope*D), e = v*Math.tan(K.slope*D)*K.es*D; r.push(row('test', 'Khufu: face height ÷ half-base = φ', Math.abs(v-PHI) < 2*e, `${f(v, 4)} ± ${f(e, 4)} against φ ${f(PHI, 4)}`, 'Herodotus is often quoted for this; his text says something else about areas. Graded on the number only.')); }
  { const v = 1/Math.cos(K3.slope*D), e = v*Math.tan(K3.slope*D)*K3.es*D; r.push(row('control', 'Menkaure: face height ÷ half-base = φ', Math.abs(v-PHI) < 2*e, `${f(v, 4)} ± ${f(e, 4)}`, 'Menkaure’s slope is the least certain of the three (± 0.25°) and still misses.')); }
  { const a = Math.atan(4/3)/D; r.push(row('test', 'Khafre is a 3-4-5 triangle', Math.abs(a-K2.slope) < 2*K2.es, `${f(K2.slope, 3)}° ± ${f(K2.es, 2)}° against ${f(a, 3)}°`, 'A rise of 4 for a run of 3: an easy rule to lay out with cords.')); r.push(row('control', 'Khufu is a 3-4-5 triangle', Math.abs(a-K.slope) < 2*K.es, `${f(K.slope, 3)}° against ${f(a, 3)}°: ${f(Math.abs(a-K.slope)/K.es, 0)} errors`)); }
  { const s = slopeFit(K).filter((x) => ['pi', 'phi', 'seked'].includes(x.id)); r.push(row('test', 'The survey cannot tell π, φ and the 5½-palm seked apart', s.every((x) => Math.abs(x.sigma) < 2), s.map((x) => `${x.name} ${f(x.deg, 3)}° (${f(x.sigma, 1)}σ)`).join(' · '), '4/π = 1.27324, √φ = 1.27202, 14/11 = 1.27273. They differ in the fourth digit; the casing angle is known to the third. The seked is the only one written in the builders’ own measure (Rhind papyrus, problems 56–60).')); const s6 = slopeFit(K).find((x) => x.id === 'seked6'); r.push(row('control', 'A 6-palm seked fits Khufu as well', Math.abs(s6.sigma) < 2, `${f(s6.deg, 3)}°: ${f(Math.abs(s6.sigma), 0)}σ away`, 'Shows the test can fail: a neighbouring seked does not fit.')); }
  { const pts = ['Khufu', 'Khafre', 'Menkaure'].map((n) => [P[n].c[0], P[n].c[2]]), g = spiralFit(PHI, pts), others = [1.2, 1.4, 2, 3].map((x) => spiralFit(x, pts)); r.push(row('test', 'A golden spiral runs through all three summits', g.miss < 3, `worst miss ${f(g.miss, 2)} m`, 'Plan view, summit centres from Petrie. The spiral’s centre and size are fitted.')); r.push(row('control', 'Only the golden ratio does it', !others.some((o) => o.miss < 3), others.map((o) => `${o.growth}: ${f(o.miss, 2)} m`).join(' · '), 'Any three points lie on a log spiral of almost any growth rate, so the spiral is a drawing, not a finding.')); }
  { const lat = G.LAT, c = 29.9792458, m = (lat-c)*111320; r.push(row('test', 'Khufu’s latitude reads like the speed of light', Math.abs(m) < 50, `${f(lat, 6)}° N against 29.9792458: ${f(Math.abs(m), 0)} m apart, ${shared(lat, c)} digits shared`, 'The metre (1793) and the second (1967) are 4,300 years younger than the pyramid, so the match is in our units, not theirs.')); const gr = lat/.9; r.push(row('control', 'The same match in gradians', shared(gr, 2.99792458) >= 4, `${f(gr, 4)} gon: ${shared(gr, 2.99792458)} digits`, 'Change the angle unit and the coincidence goes.')); }
  return r; }
function W8() { const r = [], K = G.PYR.Khufu, e = engine(K, 3), c = chance(), pct = c.filter((n) => n < e.hits.length).length/c.length, mean = c.reduce((a, b) => a+b, 0)/c.length;
  r.push(row('test', 'Khufu, measured every way a chart does, hits some constants', e.hits.length > 0, `${e.hits.length} hits at 3 digits from ${e.tries} comparisons`, 'Ten units and their inverses, eleven measures, nineteen constants. Hits: ' + e.hits.slice(0, 6).map((h) => `${h.what} ≈ ${h.constant}`).join('; ') + (e.hits.length > 6 ? '…' : '')));
  r.push(row('test', 'Chance predicts about as many', Math.abs(e.hits.length-e.expect) < 3*Math.sqrt(e.expect+1), `chance expects ${f(e.expect, 1)}; 1,000 random pyramids average ${f(mean, 1)}`, 'Chance model: a log-uniform number shares its first d digits with t with probability log₁₀(1 + 1/prefix).'));
  r.push(row('control', 'Khufu scores higher than 95% of random pyramids', pct > .95, `Khufu beats ${f(pct*100, 0)}% of them`, 'Random pyramids: base 50–300 m, slope 40–60°, seeded so the page always shows the same 1,000.'));
  { const l = 1079.57, s = literal(1080, l); r.push(row('note', 'Literal digits', true, `1,080 against 1,079.57: ${s} literal digits, 4 after rounding`, 'Gold on the page marks only digits that match character for character.')); }
  return r; }
function W9() { const r = [], M = modes(), m117 = nearest(M, 117), d = Math.abs(m117.f-117)/117; let within = 0, closer = 0, n = 0; for (let x = 100; x <= 140; x += .05) { n++; const q = Math.abs(nearest(M, x).f-x)/x; if (q < .01) within++; if (q < d) closer++; }
  r.push(row('test', 'The King’s Chamber’s lowest mode', Math.abs(M[0].f-16.38) < .2, `${f(M[0].f, 2)} Hz along its length, then ${M.slice(1, 4).map((m) => f(m.f, 1)).join(', ')} Hz`, KC.src + '. Sound at 343.2 m/s (20 °C); a warmer room raises every mode by about 0.17% per degree.'));
  r.push(row('test', 'A room mode lies within 1% of 117 Hz', d < .01, `(${m117.i},${m117.j},${m117.k}) at ${f(m117.f, 2)} Hz, ${f(d*100, 2)}% away`, 'The often-quoted “F♯” figure.'));
  r.push(row('control', '117 Hz is special: closer to a mode than 90% of frequencies', closer/n < .10, `${f(closer/n*100, 0)}% of 100–140 Hz lie closer; ${f(within/n*100, 0)}% lie within 1%`, `${M.filter((m) => m.f < 150).length} modes below 150 Hz: above about 60 Hz this room rings near every note.`));
  { const b = budget(); r.push(row('test', 'Fair-weather power into Khufu’s footprint is under 1 W', b.W < 1, `${f(b.I*1e9, 0)} nA × 250 kV = ${f(b.W*1000, 0)} mW over ${f(b.area/1e4, 2)} ha`, 'Global atmospheric circuit: about 250 kV and 2 pA/m² in fair weather (Rycroft et al. 2000).')); r.push(row('control', 'The air could pay for the coil’s 1 GW arcs', b.W > 1e9*.6, `short by a factor of ${f(6e8/b.W/1e9, 0)} billion`, 'The coil on this page is science fiction; its ledger shows what it would have to be fed.')); r.push(row('control', 'The whole planet’s circuit could pay for it', b.earthW > 1e9*.6, `about ${f(b.earthW/1e6, 0)} MW for the whole Earth (≈ 1 kA × 250 kV)`)); }
  r.push(row('note', 'The pyramid and radio waves', true, 'Balezin et al. 2018, J. Appl. Phys. 124, 034903', 'A simulation found the pyramid can gather radio waves of 200–600 m wavelength into its chambers. The shells drawn in the coil act illustrate that paper; they are not recomputed here, and it says nothing about ancient use.'));
  return r; }
function W10() { return [row('note', 'The crawl is a separate X3D document', true, 'hagopjay.github.io/x3d.demo · blender-giza-crawl v3', 'Baked in Blender (Cycles, OptiX on an NVIDIA L4) and loaded on demand into X_ITE. It is not recomputed here; its own README carries its grades.'), row('note', 'The Hall of Records is authored', true, 'Grade A in that document', 'Every surface in the hall is invented, as its captions say. The passages and chambers follow the survey.')]; }
G.ACTS.push(['VII', 'Geometry', W7], ['VIII', 'Numbers', W8], ['IX', 'The coil', W9], ['X', 'Descent', W10]);
G.V2 = { PHI, RULES, slopeFit, spiralFit, spiralPoints, engine, chance, measures, literal, shared, pHit, modes, nearest, KC, budget, ledger, MYTH, REAL, CIRCUIT };
})(typeof window !== 'undefined' ? window : globalThis);
