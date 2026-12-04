// V3-in-V2: what lies under and inside Giza, with every layer carrying its own grade.
// Stage frame: origin Khufu base centre, X east, Y up, Z south, metres. Pure functions; no DOM.
// Grades: C confirmed (excavated or surveyed), L likely (instruments agree, shape open), S suspected (a claim, not reviewed),
// A authored (a legend or a drawing of the imagination). Nothing here is a survey of anything below the ground except what its note says.
(function (root) {
'use strict';
const G = root.Giza, P = G.PYR, f = (x, n = 2) => x.toLocaleString('en-GB', { minimumFractionDigits: n, maximumFractionDigits: n });
const row = (kind, name, ok, value, note) => ({ kind, name, ok, value, note: note || '', pass: kind === 'control' ? !ok : ok });
const XC = 7.3, K = P.Khufu, A0 = K.a, H0 = K.h;

/* ---- small drawing kit: strips of [x,y,z] ---- */
const box = (x0, y0, z0, x1, y1, z1) => [[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y0,z0]], [[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1],[x0,y1,z0]], [[x0,y0,z0],[x0,y1,z0]], [[x1,y0,z0],[x1,y1,z0]], [[x1,y0,z1],[x1,y1,z1]], [[x0,y0,z1],[x0,y1,z1]]];
const cbox = (c, s) => box(c[0]-s[0]/2, c[1]-s[1]/2, c[2]-s[2]/2, c[0]+s[0]/2, c[1]+s[1]/2, c[2]+s[2]/2);
const ring = (c, r, y, n = 40) => { const p = []; for (let i = 0; i <= n; i++) { const a = i/n*2*Math.PI; p.push([c[0]+Math.cos(a)*r, y, c[2]+Math.sin(a)*r]); } return p; };
const tube = (a, b) => [[a, b]];
// an inverted pyramid: base square on y0, apex straight down h; rings every `step` metres of depth
function inverted(p, y0, step = 12) { const [cx, , cz] = p.c, a = p.a, h = p.h, o = [], sq = (d) => { const w = a*(1-d/h), y = y0-d; return [[cx-w,y,cz-w],[cx+w,y,cz-w],[cx+w,y,cz+w],[cx-w,y,cz+w],[cx-w,y,cz-w]]; };
  o.push(sq(0)); for (const [sx, sz] of [[-1,-1],[1,-1],[1,1],[-1,1]]) o.push([[cx+sx*a, y0, cz+sz*a], [cx, y0-h, cz]]); for (let d = step; d < h-1; d += step) o.push(sq(d)); return o; }
function helix(c, r, y0, y1, turns, n = 220) { const p = []; for (let i = 0; i <= n; i++) { const t = i/n, a = t*turns*2*Math.PI; p.push([c[0]+Math.cos(a)*r, y0+(y1-y0)*t, c[2]+Math.sin(a)*r]); } return p; }

/* ---- the numbers (each names its source; none re-read from the paper) ---- */
const OSIRIS = { A: 9.62, B: 13.25, C: 7.50, sum: 30.37, section: 35.45, src: 'Hawass 2007, as summarised in the x3d.demo Giza Atlas v3 (card three-levels-architecture); not re-read' };
const GG = { h: 8.6, w0: 2.06, w1: 1.04, get area() { return this.h*(this.w0+this.w1)/2; }, src: 'Petrie 1883: Grand Gallery 8.6 m high, 2.06 m wide at the floor, 1.04 m at the top, approximate' };
const VOID = { len: 30, src: 'Morishima et al., Nature 552, 386 (2017): at least 30 m long, cross-section comparable to the Grand Gallery; three detector families (as summarised in Atlas v3, big-void-muography)' };
const CORR = { len: 9, w: 2, h: 2, behind: .84, src: 'Procureur et al., Nat. Commun. 14, 1144 (2023): about 9 m long, about 2 × 2 m, north end about 0.84 m behind the chevron (as summarised in Atlas v3, north-face-corridor)' };
const BLOCK = 1.2, RHO = 2.2;   // assumptions: m³ per block, g/cm³ of the limestone
const volume = (p) => (2*p.a)**2*p.h/3;

/* ---- the layers. Each: { id, g, label, src, note, rgb (HDR emissive), lw, strips }. `g` is ground(x,z) → y, supplied by the builder. ---- */
function layers(ground, SPH, hand) {
  const L = [], add = (o) => L.push(o);
  // the Grand Gallery's own line, from the section (mkworld passes it in): start U and end GE as [z,y]
  const U = hand.U, GE = hand.GE, ang = Math.atan2(GE[1]-U[1], GE[0]-U[0]);
  // ---- instruments agree: the Big Void ----
  { const up = 13, c0 = .34, c1 = c0+VOID.len/46.7, zA = U[0]+(GE[0]-U[0])*c0, zB = U[0]+(GE[0]-U[0])*c1, yA = U[1]+(GE[1]-U[1])*c0+up, yB = U[1]+(GE[1]-U[1])*c1+up, w = GG.w0/2*1.6;
    const tilt = (z, y, d) => [[XC-w, y, z], [XC+w, y, z], [XC+w, y+d, z], [XC-w, y+d, z], [XC-w, y, z]];
    add({ id: 'BigVoid', g: 'L', label: 'The Big Void (muons, 2017)', src: VOID.src, note: 'A void at least 30 m long above the Grand Gallery; muons measure missing density, not shape. This box is a drawing in the Gallery’s section, placed by eye from the published figure. Its position in the pyramid is not surveyed, and it may be several voids or inclined.', rgb: '0.35 0.95 1', lw: 2.4, strips: [tilt(zA, yA, GG.h), tilt(zB, yA, GG.h), [[XC-w,yA,zA],[XC-w,yA,zB]], [[XC+w,yA,zA],[XC+w,yA,zB]], [[XC-w,yA+GG.h,zA],[XC-w,yA+GG.h,zB]], [[XC+w,yA+GG.h,zA],[XC+w,yA+GG.h,zB]]] });
    const at = (c, d) => [U[0]+(GE[0]-U[0])*c, U[1]+(GE[1]-U[1])*c+d], rect = ([z, y]) => [[XC-w, y, z], [XC+w, y, z], [XC+w, y+GG.h, z], [XC-w, y+GG.h, z], [XC-w, y, z]], e0 = at(c0, 11), e1 = at(c1, 11);
    add({ id: 'BigVoidTilt', g: 'S', label: 'The Big Void, if it runs up like the Gallery', src: VOID.src, note: 'The papers allow a horizontal or an inclined void. This is the inclined alternative, dimmed.', rgb: '0.12 0.34 0.38', lw: 1.2, strips: [rect(e0), rect(e1), ...[[-w, 0], [w, 0], [-w, GG.h], [w, GG.h]].map(([dx, dy]) => [[XC+dx, e0[1]+dy, e0[0]], [XC+dx, e1[1]+dy, e1[0]]])] }); }
  // ---- the corridor behind the chevrons ----
  { const zn = -(H0-17.8)*A0/H0 + CORR.behind, y0 = 21.8; add({ id: 'NorthCorridor', g: 'L', label: 'The north-face corridor (muons, 2023)', src: CORR.src, note: 'A horizontal void about 9 × 2 × 2 m behind the chevron stones above the entrance. Nagoya and CEA data agree it is there; neither says what it was for.', rgb: '0.35 0.95 1', lw: 2.4, strips: box(XC-CORR.w/2, y0, zn, XC+CORR.w/2, y0+CORR.h, zn+CORR.len) }); }
  // ---- the Osiris Shaft, positioned by hand on Khafre's causeway ----
  { const m = hand.osiris, g0 = ground(m[0], m[2]), d1 = OSIRIS.A, d2 = d1+OSIRIS.B, d3 = d2+OSIRIS.C, sh = (x, z, y0, y1, w) => box(x-w/2, y1, z-w/2, x+w/2, y0, z+w/2);
    const xa = m[0], za = m[2], xb = xa+4, zb = za+3, xc = xb+4, zc = zb+3, y0 = g0, yA = g0-d1, yB = g0-d2, yC = g0-d3;
    const sec = 'Hawass 2007 (three levels beneath Khafre’s causeway); shaft depths 9.62, 13.25 and 7.50 m. Plan offsets between the shafts and the place on the causeway are drawn by hand.';
    add({ id: 'OsirisShafts', g: 'C', label: 'The Osiris Shaft: three shafts, three levels', src: sec, note: `Shaft A to Level 1, shaft B to Level 2, shaft C to Level 3. Together ${f(OSIRIS.sum)} m; the 35.45 m on one section is a datum label, not a sum.`, rgb: '0.4 1 0.65', lw: 2.2, strips: [...sh(xa, za, y0, yA, 1.6), ...sh(xb, zb, yA-.1, yB, 1.8), ...sh(xc, zc, yB-.1, yC, 1.7)] });
    add({ id: 'OsirisChambers', g: 'C', label: 'The three chambers and the six side chambers', src: sec, note: 'Chamber A 8.6 × 3.85 m; chamber B 6.8 × 3.65 × 2.6 m with six side chambers; chamber I about 9 m a side. Heights of A and I are drawn, not reported.', rgb: '0.4 1 0.65', lw: 1.8, strips: [...box(xa-4.3, yA-2.2, za-1.9, xa+4.3, yA, za+1.9), ...box(xb-3.4, yB-2.6, zb-1.8, xb+3.4, yB, zb+1.8), ...[-2.4, 0, 2.4].flatMap((dx) => [-1, 1].flatMap((s) => box(xb+dx-.8, yB-2.0, zb+s*(1.8+1.3)-1.0, xb+dx+.8, yB-.4, zb+s*(1.8+1.3)+1.0))), ...box(xc-4.5, yC-3.4, zc-4.5, xc+4.5, yC, zc+4.5)] });
    add({ id: 'OsirisIsland', g: 'C', label: 'Level 3: the island in its water moat, and the sarcophagus', src: sec, note: 'Rock-cut island 5.2 to 6.0 m on a side, four corner pillars about 1.5 m, a trench 1.3 to 2 m wide, a central pit and a sarcophagus 2.28 × 1.08 m. The hall is flooded.', rgb: '0.4 1 0.65', lw: 1.8, strips: [...box(xc-2.8, yC-3.4, zc-2.8, xc+2.8, yC-2.4, zc+2.8), ...box(xc-3.7, yC-3.4, zc-3.7, xc+3.7, yC-3.0, zc+3.7), ...box(xc-1.14, yC-3.9, zc-.54, xc+1.14, yC-2.8, zc+.54), ...[[-2.5,-2.5],[2.5,-2.5],[2.5,2.5],[-2.5,2.5]].flatMap(([a, b]) => box(xc+a-.75, yC-2.4, zc+b-.75, xc+a+.75, yC-.8, zc+b+.75))] });
    hand.osirisBase = [xc, yC-3.4, zc]; hand.osirisTop = [xa, y0, za]; hand.waterY = yC-3.4+2.5; }
  // ---- Sphinx: the cavity under the paws (Dobecki 1991) and the passage the legend wants ----
  { const sx = SPH[0], sz = SPH[2], paw = [sx+31, 0, sz+8], gy = ground(paw[0], paw[2]), top = gy-4.5, bot = top-3.5;
    add({ id: 'PawCavity', g: 'S', label: 'The 9 × 12 m anomaly under the paws (seismic, 1991)', src: 'Dobecki, from Schoch’s survey, as described on NBC 1993 (Atlas v3 nine-by-twelve-anomaly)', note: 'About 9 × 12 m, under 5 m down, regular in shape by one account. Lehner answered that a large natural fissure runs through the body there. Position between the paws and the thickness (3.5 m) are drawn.', rgb: '1 0.7 0.25', lw: 2, strips: box(paw[0]-4.5, bot, paw[2]-6, paw[0]+4.5, top, paw[2]+6) });
    hand.paw = paw; hand.pawY = [bot, top]; hand.sphinx = SPH; }
  // ---- the Hall of Records, as the legend places it: between the Sphinx and the river, reached from the right forepaw ----
  { const paw = hand.paw, hall = [paw[0]+55, hand.pawY[0]-22, paw[2]+70], p0 = [paw[0], hand.pawY[0]+1.5, paw[2]+3], p1 = [paw[0]+22, hall[1]+6, paw[2]+30], p2 = [hall[0]-22, hall[1]+6, hall[2]-10];
    const cols = [], recs = []; for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) cols.push([[hall[0]+i*9, hall[1], hall[2]+j*9], [hall[0]+i*9, hall[1]+12, hall[2]+j*9]]);
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) recs.push(...cbox([hall[0]+i*11+.0, hall[1]+1.2, hall[2]+j*12+6], [3, 2.4, 1.6]));
    add({ id: 'HallOfRecords', g: 'A', label: 'The Hall of Records, as the legend draws it', src: 'Cayce readings 5748-6 and 378-16 as quoted by Hancock and Bauval (Atlas v3 cayce-readings-right-forepaw)', note: 'Authored. No instrument has found a hall here. A passage from the right (south) forepaw, a hall between the Sphinx and the Nile, records on shelves. Every size is invented.', rgb: '0.85 0.55 1', lw: 1.8, strips: [...box(hall[0]-40, hall[1], hall[2]-34, hall[0]+40, hall[1]+13, hall[2]+34), ...cols] });
    add({ id: 'HallRecords', g: 'A', label: 'Records on the shelves (authored)', src: 'Legend; Atlas v3', note: 'Fifteen drawn chests.', rgb: '1 0.82 0.45', lw: 1.4, strips: recs });
    add({ id: 'HallPassage', g: 'A', label: 'The passage from the right forepaw (authored)', src: 'Cayce 5748-6, as quoted', note: 'The reading speaks of “a chamber or passage from the right forepaw”.', rgb: '0.85 0.55 1', lw: 2, strips: [[p0, p1, p2, [hall[0]-40, hall[1]+6, hall[2]-10]]] });
    hand.hall = hall; hand.hallPassage = [p0, p1, p2]; }
  // ---- the one-system idea: tunnels that join everything (authored) ----
  { const kh = [XC, -29, -3], osi = hand.osirisBase, paw = [hand.paw[0], hand.pawY[0], hand.paw[2]], kf = [P.Khafre.c[0], -40, P.Khafre.c[2]], hall = hand.hall, sub = (p, q, n = 12) => { const o = [p]; for (let i = 1; i < n; i++) { const t = i/n; o.push([p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t-6*Math.sin(Math.PI*t), p[2]+(q[2]-p[2])*t]); } o.push(q); return o; };
    hand.net = [[kh, kf], [kf, osi], [osi, paw], [paw, [hall[0], hall[1]+6, hall[2]]], [kh, paw]];
    add({ id: 'OneSystem', g: 'A', label: 'The “one system” (authored)', src: 'Hancock and Bauval 1996 and later retellings (Atlas v3 one-system)', note: 'Tunnels joining the Great Pyramid, Khafre, the Osiris Shaft, the Sphinx and the Hall. No survey shows any of them; the page draws the idea.', rgb: '1 0.5 0.85', lw: 1.6, strips: hand.net.map(([a, b]) => sub(a, b)) }); }
  return L;
}

/* ---- the deep claim (Biondi and Malanga, 2025) and the mirror, deeper still ---- */
function deep() {
  const kf = P.Khafre.c, L = [], add = (o) => L.push(o), src = 'Biondi and Malanga, press conference March 2025, as reported (Atlas v3 khafre-648m-sar-claim); no paper opened here; widely disputed';
  const cyl = [], hel = [], ring8 = (i) => { const a = i/8*2*Math.PI; return [kf[0]+Math.cos(a)*42, 0, kf[2]+Math.sin(a)*42]; };
  for (let i = 0; i < 8; i++) { const c = ring8(i); cyl.push([[c[0], 0, c[2]], [c[0], -648, c[2]]]); for (let d = 0; d >= -648; d -= 108) cyl.push(ring(c, 6, d, 20)); hel.push(helix(c, 9, 0, -648, 22)); }
  add({ id: 'DeepCylinders', g: 'S', label: 'Eight cylinders to 648 m (a claim)', src, note: 'Said to be eight vertical cylinders wrapped in spiral pathways. The radius, the ring and the exact depth profile are drawn here; the claim gives no coordinates.', rgb: '1 0.7 0.25', lw: 1.8, strips: cyl });
  add({ id: 'DeepSpirals', g: 'S', label: 'The spiral pathways (a claim)', src, note: 'Drawn as one helix per cylinder.', rgb: '1 0.55 0.2', lw: 1.4, strips: hel });
  add({ id: 'DeepCubes', g: 'S', label: 'Two cubes of about 90 m (a claim)', src, note: 'Depth not stated; drawn at the cylinders’ feet.', rgb: '1 0.7 0.25', lw: 2, strips: [...box(kf[0]-150, -738, kf[2]-45, kf[0]-60, -648, kf[2]+45), ...box(kf[0]+60, -738, kf[2]-45, kf[0]+150, -648, kf[2]+45)] });
  add({ id: 'DeepFive', g: 'S', label: 'Five connected structures above the shafts (a claim)', src, note: 'Said to lie above the cylinders. Sizes and depth drawn.', rgb: '1 0.7 0.25', lw: 1.6, strips: [-2, -1, 0, 1, 2].flatMap((i) => box(kf[0]+i*38-15, -70, kf[2]-15, kf[0]+i*38+15, -45, kf[2]+15)) });
  add({ id: 'DeepPlate', g: 'S', label: 'A deeper complex near 2 km (a claim)', src, note: 'Coverage cites one near 2 km. Its extent is not given; a 600 m square is drawn as a marker.', rgb: '0.9 0.45 0.2', lw: 1.6, strips: [...box(kf[0]-300, -2010, kf[2]-300, kf[0]+300, -1990, kf[2]+300), [[kf[0], -648, kf[2]], [kf[0], -2000, kf[2]]]] });
  return L;
}
function mirror() { const L = [], add = (o) => L.push(o), src = 'Authored: the three bases reflected in their own planes (surveyed sizes, Petrie 1883)';
  for (const [n, rgb] of [['Khufu', '0.4 0.9 1'], ['Khafre', '1 0.82 0.45'], ['Menkaure', '1 0.5 0.7']]) { const p = P[n]; add({ id: 'Mirror_' + n, g: 'A', label: `${n} inverted (authored)`, src, note: `Apex ${f(p.h, 1)} m down, base on the pavement. No excavation anywhere has found a negative pyramid. Rings every 12 m of depth.`, rgb, lw: 1.5, strips: inverted(p, p.c[1], 12) }); }
  add({ id: 'Mirror_Axes', g: 'A', label: 'The axes, up and down (authored)', src, note: 'Each summit joined to its apex below.', rgb: '1 1 1', lw: 1, strips: ['Khufu', 'Khafre', 'Menkaure'].map((n) => [[P[n].c[0], P[n].c[1]+P[n].h, P[n].c[2]], [P[n].c[0], P[n].c[1]-P[n].h, P[n].c[2]]]) });
  const pts = []; for (const n of ['Khufu', 'Khafre', 'Menkaure']) pts.push([P[n].c[0], P[n].c[1]-P[n].h, P[n].c[2]]); add({ id: 'Mirror_Belt', g: 'A', label: 'The apexes, joined (authored)', src, note: 'The same three points the belt map joins at the top, here at their own different depths.', rgb: '0.8 0.9 1', lw: 1.2, strips: [pts] });
  return L; }
function datum(h) { const o = [], R = 1400, st = 100; for (let x = -R; x <= R; x += st) { o.push([[x, 0.05, -R], [x, 0.05, R]]); o.push([[-R, 0.05, x], [R, 0.05, x]]); } return [{ id: 'DatumGrid', g: 'A', label: 'The ground plane, as a grid (renderer aid)', src: 'Renderer aid', note: 'The ground is hidden in these acts so that what lies below can be seen; this lattice marks where it was.', rgb: '0.16 0.2 0.28', lw: 1, strips: o }]; }
function water(y) { const o = [], R = 360, st = 40; for (let x = -R; x <= R; x += st) { o.push([[x, y, -R], [x, y, R]]); o.push([[-R, y, x], [R, y, x]]); } return { id: 'WaterTable', g: 'A', label: 'The water, taken level with the Osiris Level 3 floor + 2.5 m (assumed)', src: 'Assumed: Hassan found Level 3 under clear water (Atlas v3 water-and-access); the level is not reported', note: 'Drawn to show how far below the water the mirror would sit.', rgb: '0.2 0.5 1', lw: 1.2, strips: o }; }

/* ---- witnesses ---- */
function W11() { const r = [], v = volume(K), area = GG.area, void3 = VOID.len*area, frac = void3/v, nc = CORR.len*CORR.w*CORR.h;
  r.push(row('test', 'The three Osiris shafts add up to 30.37 m', Math.abs(OSIRIS.A+OSIRIS.B+OSIRIS.C-OSIRIS.sum) < .005, `${OSIRIS.A} + ${OSIRIS.B} + ${OSIRIS.C} = ${f(OSIRIS.A+OSIRIS.B+OSIRIS.C)} m`, OSIRIS.src));
  r.push(row('control', 'The shaft is 41.48 m deep', Math.abs(OSIRIS.sum-41.48) < .5, `41.48 is ${f(41.48-OSIRIS.sum)} m more than the sum`, 'The figure appears in none of the sources opened for the Atlas; a section’s 35.45 m is a datum label.'));
  r.push(row('control', 'The 35.45 m on the section is the sum of the shafts', Math.abs(OSIRIS.sum-OSIRIS.section) < .5, `${f(OSIRIS.section-OSIRIS.sum)} m apart`, 'A datum is where the drawing measures from, not what the shafts add to.'));
  r.push(row('test', 'The Big Void is a tiny part of the pyramid', frac < .001, `at least ${f(void3, 0)} m³ (30 m × ${f(area, 1)} m²) of ${f(v/1e6, 2)} million m³: ${f(frac*100, 3)}%, about ${f(void3/BLOCK, 0)} blocks of ${BLOCK} m³`, `${GG.src}; ${BLOCK} m³ per block is an assumption. The void is large for a room and small for a pyramid.`));
  r.push(row('control', 'The Big Void is more than 1% of the pyramid', frac > .01, `${f(frac*100, 3)}%`, ''));
  r.push(row('note', 'The north-face corridor', true, `${CORR.len} × ${CORR.w} × ${CORR.h} m = ${nc} m³, about ${f(nc/BLOCK, 0)} blocks`, CORR.src));
  r.push(row('note', 'Why muons see it', true, `${f(VOID.len*100*RHO, 0)} g/cm² of limestone missing along a 30 m crossing`, `Density ${RHO} g/cm³ assumed. Muons lose energy in proportion to the matter crossed, so a void shows as a surplus. The papers’ significance levels are cited, not recomputed here.`));
  r.push(row('note', 'The Hall of Records and the one system', true, 'authored', 'Seismic and radar looks (SRI 1977–78, Waseda 1987, Dobecki 1991, the 2018–19 radar beside the Sphinx Temple) are reported in the Atlas; none has produced a surveyed hall, and Lehner points to a natural fissure in the Sphinx’s body.'));
  return r; }
function W12() { const r = [], d = (a, b) => Math.hypot(P[a].c[0]-P[b].c[0], P[a].c[2]-P[b].c[2]), vs = ['Khufu', 'Khafre', 'Menkaure'].map((n) => volume(P[n])), tot = vs.reduce((a, b) => a+b, 0), head = (K.h-OSIRIS.sum)*9.81e3;
  r.push(row('test', 'The three inverted pyramids never touch', d('Khufu', 'Khafre') > K.a+P.Khafre.a && d('Khafre', 'Menkaure') > P.Khafre.a+P.Menkaure.a, `closest pair ${f(Math.min(d('Khufu', 'Khafre')-K.a-P.Khafre.a, d('Khafre', 'Menkaure')-P.Khafre.a-P.Menkaure.a), 0)} m apart at the surface, wider below`, 'Half-bases are Petrie’s; the pyramids shrink with depth.'));
  r.push(row('note', 'The cost of the mirror', true, `${f(tot/1e6, 2)} million m³ of rock, ${f(tot/volume(K), 2)} × Khufu’s own volume`, 'Pure arithmetic on surveyed bases and heights. Nobody has proposed a way to lift that rock out of a pit narrowing to a point.'));
  r.push(row('test', 'Khufu’s apex would lie below the water seen at the Osiris Shaft', K.h > OSIRIS.sum, `${f(K.h, 1)} m down against ${f(OSIRIS.sum)} m`, 'Level 3 of the Osiris Shaft is flooded (Hassan, Hawass). The water table elsewhere is not known to this page.'));
  r.push(row('control', 'The Osiris Shaft shows the water is deeper than 146 m', OSIRIS.sum > K.h, `${f(OSIRIS.sum)} m is the deepest anyone has stood`, ''));
  r.push(row('note', 'The pressure at the tip', true, `about ${f(head/1e6, 1)} MPa (${f(head/1e5, 0)} bar) at the apex, with water at the Osiris Level 3 depth`, 'ρ g h with ρ = 1,000 kg/m³ and g = 9.81. Any dry mirror would need a seal that holds this, or pumps that never stop.'));
  r.push(row('note', 'Everything under the ground here is drawn', true, '4 grades: surveyed, likely, suspected, authored', 'The legend layers are Authored. The 648 m cylinders are a press-conference claim. The Big Void and the north-face corridor are real measurements of missing density, with their shapes still open.'));
  return r; }
G.ACTS.push(['XI', 'The hollow', W11], ['XII', 'The mirror', W12]);
// the Grand Gallery's ends (z, y) from the section's own numbers, and the Osiris Shaft's hand-placed spot on Khafre's causeway
function hand0() { const D = Math.PI/180, ez = -101.85, ey = 16.97, ah = (l) => [ez+Math.cos(26.52*D)*l, ey-Math.sin(26.52*D)*l], A = ah(28.2), U = [A[0]+Math.cos(26.04*D)*39.27, A[1]+.35+Math.sin(26.04*D)*39.27], GE = [U[0]+Math.cos(26.28*D)*46.7, U[1]+Math.sin(26.28*D)*46.7]; return { U, GE, osiris: [70, 0, 402] }; }
G.V3 = { hand0, OSIRIS, GG, VOID, CORR, BLOCK, RHO, volume, layers, deep, mirror, datum, water, row, f, box };
})(typeof window !== 'undefined' ? window : globalThis);
