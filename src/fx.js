// V2: the coil and the geometry, drawn as light. Science fiction is generated here as line segments in world metres
// (y up, north is -z, east is +x) and handed to whichever engine is drawing; the X3D document carries a still version.
(function (root) {
'use strict';
const G = root.Giza, D = Math.PI/180;
function rng(seed) { let s = seed >>> 0; return () => { s = (s+0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t+Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0)/4294967296; }; }
const add = (a, b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]], sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]], mul = (a, s) => [a[0]*s, a[1]*s, a[2]*s], len = (a) => Math.hypot(a[0], a[1], a[2]), unit = (a) => mul(a, 1/(len(a) || 1));
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const apex = (n, up = 0) => { const p = G.PYR[n]; return [p.c[0], p.c[1]+p.h+up, p.c[2]]; };
const POLE = [0, Math.sin(G.LAT*D), -Math.cos(G.LAT*D)];

// a lightning bolt from a to b: midpoint displacement with branches; out = { core: [], glow: [] } of flat xyz pairs
function bolt(out, a, b, r, rough = .22, depth = 7, branch = .35) {
  const L = len(sub(b, a)), dir = unit(sub(b, a)), side = unit(cross(dir, Math.abs(dir[1]) > .9 ? [1,0,0] : [0,1,0])), up = cross(side, dir);
  let pts = [a, b], amp = L*rough;
  for (let k = 0; k < depth; k++) { const nx = [pts[0]]; for (let i = 0; i+1 < pts.length; i++) { const m = mul(add(pts[i], pts[i+1]), .5), o = add(mul(side, (r()-.5)*amp), mul(up, (r()-.5)*amp)); nx.push(add(m, o), pts[i+1]); } pts = nx; amp *= .52; }
  for (let i = 0; i+1 < pts.length; i++) out.core.push(...pts[i], ...pts[i+1]); const st = Math.max(1, pts.length >> 4); for (let i = 0; i < pts.length-1; i += st) { const j = Math.min(pts.length-1, i+st); out.glow.push(...pts[i], ...pts[j]); }
  if (branch > 0) for (let i = 2; i < pts.length-2; i += 1) if (r() < branch*4/pts.length) { const s = pts[i], d = add(mul(dir, L*.12*(.4+r())), add(mul(side, (r()-.5)*L*.25), mul(up, (r()-.5)*L*.25))); const o2 = { core: out.twig, glow: out.glow }; bolt(o2, s, add(s, d), r, .3, 4, 0); }
  return pts;
}
const ring = (c, rad, n, ax = [0,1,0]) => { const a = unit(cross(ax, Math.abs(ax[1]) > .9 ? [1,0,0] : [0,1,0])), b = cross(ax, a), o = []; for (let i = 0; i < n; i++) { const t0 = i/n*2*Math.PI, t1 = (i+1)/n*2*Math.PI; o.push(...add(c, add(mul(a, Math.cos(t0)*rad), mul(b, Math.sin(t0)*rad))), ...add(c, add(mul(a, Math.cos(t1)*rad), mul(b, Math.sin(t1)*rad)))); } return o; };

// the sky plate: an ionosphere sheet drawn 1.2 km up (really about 80 km), patterned as overlapping circles
function plate(h = 1500, R = 2400, r = 340) { const o = [], c = [-280, h, 360]; for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) { const x = (i+j*.5)*r, z = j*r*Math.sqrt(3)/2; if (Math.hypot(x, z) > R-r) continue; o.push(...ring(add(c, [x, 0, z]), r, 28)); } return new Float32Array(o); }

// one frame of the coil. power is 0..1 from the ledger; t in seconds; stars: optional [{dir, n}] belt directions
function coil(t, power, opt = {}) {
  const L = [], slot = Math.floor(t*14), r = rng(slot*7919+13), K = apex('Khufu', 2), K2 = apex('Khafre', 2), K3 = apex('Menkaure', 2), P = Math.max(0, Math.min(1, power));
  if (P <= 0.002) return L;
  const B = { core: [], glow: [], twig: [] }, k = (x) => x*P;
  // standing arcs between the summits and up to the plate; how many are lit depends on power
  const pairs = [[K, K2], [K2, K3], [K, K3], [K, add(K, [40, 1050, -120])], [K2, add(K2, [-60, 1040, 80])], [K3, add(K3, [30, 1040, 40])]];
  pairs.forEach(([a, b], i) => { if (r() < .25+.75*P) bolt(B, a, b, r, i < 3 ? .16 : .1, opt.depth || 8, opt.still ? 0 : .5); });
  // ground strikes from each summit to the base corners
  for (const n of ['Khufu', 'Khafre', 'Menkaure']) { const p = G.PYR[n]; if (r() < .45*P) { const s = r() < .5 ? 1 : -1, s2 = r() < .5 ? 1 : -1; bolt(B, apex(n, 1), [p.c[0]+s*p.a*1.15, p.c[1], p.c[2]+s2*p.a*1.15], r, .14, (opt.depth || 8)-1, opt.still ? 0 : .6); } }
  const fl = .55+.45*Math.sin(t*61)*Math.sin(t*17.3);
  L.push({ seg: new Float32Array(B.glow), color: [k(.9), k(1.1), k(4.2)].map((v) => v*fl), w: 16 }, { seg: new Float32Array(B.core), color: [k(9), k(10), k(16)].map((v) => v*fl), w: 1.8 }, { seg: new Float32Array(B.twig), color: [k(3), k(3.5), k(7)], w: 1.1 });
  // the pole beam: real direction (the celestial pole stands due north at the latitude), invented light
  { const s = []; for (let i = 0; i < 40; i++) { const a = i/40*2*Math.PI, j = [Math.cos(a)*.9, 0, Math.sin(a)*.9]; s.push(...add(K, j), ...add(add(K, j), mul(POLE, 80000))); } L.push({ seg: new Float32Array([...K, ...add(K, mul(POLE, 80000))]), color: [k(30), k(22), k(9)], w: 5 }, { seg: new Float32Array([...K, ...add(K, mul(POLE, 80000))]), color: [k(2.4), k(1.6), k(.5)], w: 46 }); }
  // the belt: a thread from each summit toward its star, when the star is up
  if (opt.belt) for (const [n, d] of opt.belt) if (d[1] > 0) { const a = apex(n, 1); L.push({ seg: new Float32Array([...a, ...add(a, mul(d, 7000))]), color: [k(.35), k(1.6), k(2.2)], w: 2.2 }); }
  // resonance shells: rings that rise and widen around Khufu, after the 2018 radio-wave simulation (illustration)
  { const o = []; for (let i = 0; i < 6; i++) { const ph = (t*.22+i/6)%1, rad = 40+ph*420, h = 10+ph*260; o.push(...ring([0, h, 0], rad, 96)); } L.push({ seg: new Float32Array(o), color: [k(1.1), k(.5), k(2.6)], w: 3.2 }); }
  // corona at the capstone
  { const o = []; for (let i = 0; i < 24; i++) { const a = i/24*2*Math.PI+t*.7, e = (r()-.3)*.9, d = [Math.cos(a)*Math.cos(e), Math.sin(e)+.3, Math.sin(a)*Math.cos(e)], l = 6+r()*18; o.push(...K, ...add(K, mul(unit(d), l))); } L.push({ seg: new Float32Array(o), color: [k(14), k(16), k(30)], w: 2 }); }
  if (opt.plate) L.push({ seg: opt.plate, color: [k(.16), k(.12), k(.5)].map((v) => v*(.8+.2*fl)), w: 1.6 });
  return L;
}

// the King's Chamber's standing wave: planes where mode (i,j,k) is silent, drawn inside the room
function nodal(m, room, t) { const { L, W, H } = room, o = [], c = [7.4-.4, 43.03, 11.6], g = (u, v, w) => [c[0]-W/2+v*W, c[1]+w*H, c[2]-L/2+u*L], s = 10; const push = (a, b) => o.push(...a, ...b);
  for (const [ax, n] of [[0, m.i], [1, m.j], [2, m.k]]) for (let q = 0; q < n; q++) { const x = (q+.5)/n; for (let e = 0; e <= s; e++) { const y = e/s; if (ax === 0) { push(g(x, y, 0), g(x, y, 1)); push(g(x, 0, y), g(x, 1, y)); } else if (ax === 1) { push(g(y, x, 0), g(y, x, 1)); push(g(0, x, y), g(1, x, y)); } else { push(g(y, 0, x), g(y, 1, x)); push(g(0, y, x), g(1, y, x)); } } }
  const b = .6+.4*Math.sin(t*2*Math.PI*Math.min(m.f, 3)); return { seg: new Float32Array(o), color: [.3*b, 1.6*b, 1.4*b], w: 1.6 }; }

// sacred-geometry constructions in world metres (static; mkworld writes them into the X3D, engines read them back)
function constructions(V2) { const P = G.PYR, K = P.Khufu, out = {};
  const circ = (c, r, n = 256, y = .4) => { const p = []; for (let i = 0; i <= n; i++) { const a = i/n*2*Math.PI; p.push([c[0]+Math.cos(a)*r, y, c[2]+Math.sin(a)*r]); } return p; };
  const arc = (x, cz, cy, R, t0, t1, n = 96) => { const p = []; for (let i = 0; i <= n; i++) { const t = t0+(t1-t0)*i/n; p.push([x, cy+Math.sin(t)*R, cz+Math.cos(t)*R]); } return p; };
  const tick = (a, d, l) => [a.map((v, i) => v-d[i]*l), a.map((v, i) => v+d[i]*l)];
  // π: a circle whose radius is Khufu's height against the base square: their perimeters differ by 0.05%
  out.PI = [circ(K.c, K.h), [[-K.a, .5, -K.a], [K.a, .5, -K.a], [K.a, .5, K.a], [-K.a, .5, K.a], [-K.a, .5, -K.a]], [[0, .5, 0], [K.h, .5, 0]], [[0, .4, 0], [0, K.h, 0]]];
  // φ: the meridian section beside the east face. Half-base 1, face height φ, height √φ: swing the face height down from the
  // outer base point and it lands 0.618 of a half-base beyond the centre
  { const x = K.a+3, a = K.a, h = K.h, ap = Math.hypot(a, h), t0 = Math.atan2(h, -a); out.PHI = [[[x, 0, 0], [x, h, 0], [x, 0, a], [x, 0, 0]], [[x, 0, -a*(PHI_-1)], [x, 0, a]], arc(x, a, 0, ap, t0, Math.PI), arc(x, 0, 0, a, 0, Math.PI/2)]; }
  // 3-4-5 on Khafre: half the meridian section, beside the east face, ticked in thirds, quarters and fifths
  { const p = P.Khafre, x = p.c[0]+p.a+3, z0 = p.c[2], y0 = p.c[1]+.3, a = p.a, h = p.h, T = []; T.push([[x, y0, z0], [x, y0+h, z0], [x, y0, z0+a], [x, y0, z0]]); for (let i = 1; i < 3; i++) T.push(tick([x, y0, z0+a*i/3], [0, 1, 0], 4)); for (let i = 1; i < 4; i++) T.push(tick([x, y0+h*i/4, z0], [0, 0, 1], 4)); const n = [0, a, h].map((v) => v/Math.hypot(a, h)); for (let i = 1; i < 5; i++) T.push(tick([x, y0+h*(1-i/5), z0+a*i/5], n, 4)); out.T345 = T; }
  // the golden spiral the charts draw, fitted through the three summits, and a growth-1.4 spiral that fits as well
  { const pts = ['Khufu', 'Khafre', 'Menkaure'].map((n) => [P[n].c[0], P[n].c[2]]); out.SPIRAL = [V2.spiralPoints(V2.spiralFit(V2.PHI, pts)).map(([x, z]) => [x, 2, z])]; out.SPIRAL2 = [V2.spiralPoints(V2.spiralFit(1.4, pts)).map(([x, z]) => [x, 2.2, z])]; }
  // the latitude that reads as c: 29.9792458° N runs 8 m north of Khufu's surveyed centre
  { const dz = -(29.9792458-G.LAT)*111320; out.LATC = [[[-3000, 7, dz], [3000, 7, dz]], [[-600, 7, 0], [600, 7, 0]], [[160, 0, dz], [160, 9, dz]], [[160, 0, 0], [160, 9, 0]]]; }
  return out; }
const PHI_ = (1+Math.sqrt(5))/2;

root.GizaFX = { bolt, coil, plate, nodal, constructions, rng, POLE, apex };
})(typeof window !== 'undefined' ? window : globalThis);
