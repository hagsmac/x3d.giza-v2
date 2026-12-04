// V3-in-V2: the fall. A deterministic toy of a body dropped from Khufu's summit down the east face, with omens, a seeded fate,
// checkpoints (the Ankh) and a replay hash. Ideas from x3d.demo "Giza Fall v4 · Summit Duel", rebuilt small: one point mass, no ragdoll.
// Simulation rule (as in that demo): only + − × ÷ and √ are used, so every browser and Node produce the same bits.
(function (root) {
'use strict';
const G = root.Giza, P = G.PYR.Khufu, row = (kind, name, ok, value, note) => ({ kind, name, ok, value, note: note || '', pass: kind === 'control' ? !ok : ok });
const f = (x, n = 2) => x.toLocaleString('en-GB', { minimumFractionDigits: n, maximumFractionDigits: n });
const DT = 1/240, R = .45, MASS = 80, G0 = 9.81, HT = 138.5, CH = .948, NC = 146, AH = P.h, AA = P.a, HIT = 18;   // courses as drawn on the page: 146 of 0.948 m
const xTop = (j) => AA*(1-Math.min((j+1)*CH, AH)/AH);          // east-west reach of course j's tread, metres from the axis
const SURF = [{ n: 'stone', mu: .45, e: .15 }, { n: 'ice', mu: .035, e: .15 }, { n: 'glue', mu: 2.2, e: .02 }, { n: 'bouncy', mu: .45, e: .85 }];

function rng(seed) { let s = seed >>> 0; const o = () => { s = (s+0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t+Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0)/4294967296; }; o.get = () => s; o.set = (v) => { s = v >>> 0; }; return o; }
// the omens, after the Summit Duel deck. The strengths are game constants, not measurements.
const OMENS = [
  { id: 'anubis', n: 'Scales of Anubis', sym: '⚖', len: 4, d: 'Weight shifts: gravity × 0.35 or × 1.75 for four seconds.' },
  { id: 'eddy', n: 'Time Eddy', sym: '⌛', len: 3.5, d: 'Inside a slab of air, speed × ¼ and gravity × 1/16; both come back on the way out.' },
  { id: 'ba', n: 'Ascension of the Ba', sym: '🕊', len: 1.8, d: 'Gravity points up for 1.8 seconds.' },
  { id: 'khamsin', n: 'Khamsin', sym: '🌪', len: 5, d: 'A hot wind off the desert pushes outward for five seconds.' },
  { id: 'set', n: 'Lightning of Set', sym: '⚡', len: 0, d: 'A single sideways kick of 22 m/s.' },
  { id: 'paint', n: 'Paint Monsoon', sym: '🎨', len: 0, d: 'Bands of ice, glue and bounce are painted on the face.' }];
const FAM = { anubis: 'physical', eddy: 'metaphysical', ba: 'supernatural', khamsin: 'physical', set: 'electrodynamic', paint: 'paint' };

// a fate: the deck dealt for a seed, as {step, id} (the user's own omens are added to the same log, with a step)
function deal(seed, allow) { const r = rng(seed ^ 0x9e3779b9), ids = OMENS.map((o) => o.id).filter((i) => !allow || allow.includes(FAM[i])), out = []; if (!ids.length) return out; let t = 1+r()*1.5; for (let i = 0; i < 4 && t < 14; i++) { out.push({ step: Math.round(t/DT), id: ids[Math.floor(r()*ids.length)] }); t += 1.2+r()*3; } return out; }

function Fall(seed, opts = {}) {
  const S = { seed, step: 0, x: 4.5, y: HT+R, vx: 0, vy: 0, g: 1, eddy: 0, ba: 0, wind: 0, anub: 0, hits: 0, bounces: 0, hard: 0, last: -1e9, rest: 0, done: false, hist: [], ev: [], surf: new Uint8Array(NC), rngS: 0, ke: 0, fired: [] };
  const r = rng(seed); S.vx = 5+r()*3; S.vy = 0; S.rngS = r.get();
  const log = opts.log || [], deck = (opts.deck || deal(seed, opts.allow)).concat(log).sort((a, b) => a.step-b.step);
  S.rngS = r.get(); let di = 0; const rr = rng(0); rr.set(S.rngS);
  S.vacuum = !!opts.vacuum; S.omensOff = !!opts.noOmens;
  function omen(id, e) {
    S.ev.push({ step: S.step, id }); S.fired.push({ step: e.step, id, val: e.val, user: !!e.user });
    if (id === 'fate') { rr.set(e.val); return; }
    if (id === 'anubis') { S.g = rr() < .5 ? .35 : 1.75; S.anub = 4; } else if (id === 'ba') { S.g = -1; S.ba = 1.8; } else if (id === 'khamsin') S.wind = 5;
    else if (id === 'set') { const a = rr() < .5 ? -1 : 1; S.vx += a*22; } else if (id === 'eddy') { S.eddy = 3.5; S.ey = S.y-6; S.vx *= .25; S.vy *= .25; }
    else if (id === 'paint') for (let j = 0; j < NC; j++) { const u = rr(); S.surf[j] = u < .5 ? 0 : u < .68 ? 1 : u < .84 ? 2 : 3; } }
  function contact(x, y) {   // circle against the stack of course boxes and the ground; returns the deepest overlap as {nx, ny, d, j}
    let best = null; const j0 = Math.max(0, Math.min(NC-1, Math.floor(y/CH))); for (let j = Math.max(0, j0-3); j <= Math.min(NC-1, j0+3); j++) { const x1 = xTop(j), y0 = j*CH, y1 = Math.min((j+1)*CH, HT); const cx = x < 0 ? 0 : x > x1 ? x1 : x, cy = y < y0 ? y0 : y > y1 ? y1 : y, dx = x-cx, dy = y-cy, d2 = dx*dx+dy*dy; if (d2 < R*R) { const d = Math.sqrt(d2); const nx = d > 1e-9 ? dx/d : 0, ny = d > 1e-9 ? dy/d : 1; if (!best || R-d > best.d) best = { nx, ny, d: R-d, j }; } }
    if (y < R) { const d = R-y; if (!best || d > best.d) best = { nx: 0, ny: 1, d, j: -1 }; }
    return best; }
  function energy() { return .5*(S.vx*S.vx+S.vy*S.vy)+G0*S.y; }
  function one() {
    if (S.done) return;
    while (di < deck.length && deck[di].step <= S.step) { if (!S.omensOff) omen(deck[di].id, deck[di]); di++; }
    S.rngS = rr.get();
    let gs = S.g; if (S.eddy > 0) { const inb = Math.abs(S.y-S.ey) < 12; if (inb) gs = S.g/16; S.eddy -= DT; if (S.eddy < 0) { S.eddy = 0; } }
    if (S.anub > 0) { S.anub -= DT; if (S.anub <= 0) { S.g = 1; gs = 1; } } if (S.ba > 0) { S.ba -= DT; if (S.ba <= 0) { S.g = 1; gs = 1; } }
    S.vy -= G0*gs*DT; if (S.wind > 0) { S.vx += 6*DT; S.wind -= DT; }
    S.x += S.vx*DT; S.y += S.vy*DT;
    if (!S.vacuum) for (let k = 0; k < 3; k++) { const c = contact(S.x, S.y); if (!c) break; S.x += c.nx*c.d; S.y += c.ny*c.d; const vn = S.vx*c.nx+S.vy*c.ny, s = SURF[c.j >= 0 ? S.surf[c.j] : 0]; if (vn < 0) { const jn = -(1+s.e)*vn; S.vx += jn*c.nx; S.vy += jn*c.ny; const tx = -c.ny, ty = c.nx, vt = S.vx*tx+S.vy*ty, mx = s.mu*jn, dv = Math.abs(vt) < mx ? -vt : (vt > 0 ? -mx : mx); S.vx += dv*tx; S.vy += dv*ty; if (MASS*jn > HIT && S.step-S.last > 10) { S.hits++; S.last = S.step; if (MASS*jn > S.hard) S.hard = MASS*jn; S.ev.push({ step: S.step, id: 'hit', n: MASS*jn, x: S.x, y: S.y }); } if (jn > 1.5) S.bounces++; } }
    S.step++; if (S.step % 4 === 0) S.hist.push(S.x, S.y);
    const v2 = S.vx*S.vx+S.vy*S.vy; if (v2 < .0025 && S.step > 120) { S.rest++; if (S.rest > 360) S.done = true; } else S.rest = 0; if (S.step > 240*140) S.done = true; }
  return {
    S, run(n) { for (let i = 0; i < n && !S.done; i++) one(); return this; }, runTo(t) { while (!S.done && S.step < t/DT) one(); return this; },
    snap() { return { ...S, surf: S.surf.slice(), hist: S.hist.slice(), ev: S.ev.map((e) => ({ ...e })), fired: S.fired.map((e) => ({ ...e })), di, rngS: rr.get(), deckC: deck.map((e) => ({ ...e })) }; },
    restore(s, o = {}) { Object.assign(S, s, { surf: s.surf.slice(), hist: s.hist.slice(), ev: s.ev.map((e) => ({ ...e })), fired: s.fired.map((e) => ({ ...e })) }); deck.length = 0; deck.push(...s.deckC.map((e) => ({ ...e }))); di = s.di; if (!o.noRng) rr.set(s.rngS); return this; },
    inject(id) { const e = { step: S.step, id, user: true }; deck.splice(di, 0, e); return e; },
    // fate again: drop the omens not yet fired (the user's own stay), deal a new hand from `seed2` and reseed the generator
    reseed(seed2, allow) { for (let i = deck.length-1; i >= di; i--) if (!deck[i].user) deck.splice(i, 1); const r2 = rng(seed2 ^ 0x51ed270b), val = Math.floor(r2()*4294967296); const add = [{ step: S.step, id: 'fate', val }, ...deal(seed2, allow).map((e) => ({ ...e, step: e.step+S.step }))]; deck.splice(di, 0, ...add); deck.sort((a, b) => a.step-b.step); return this; },
    deckNow: () => deck.slice(di), firedNow: () => S.fired,
    energy, DT };
}
// hash of the whole state, from its bits
const U8 = new Uint8Array(8), F64 = new Float64Array(U8.buffer), U32 = new Uint32Array(U8.buffer);
function hash(S) { let h = 0x811c9dc5; const mix = (v) => { F64[0] = v; h = Math.imul(h ^ U32[0], 16777619); h = Math.imul(h ^ U32[1], 16777619); }; for (const v of [S.step, S.x, S.y, S.vx, S.vy, S.g, S.eddy, S.ba, S.wind, S.anub, S.hits, S.bounces, S.hard, S.rngS]) mix(v); for (let j = 0; j < NC; j++) { h = Math.imul(h ^ S.surf[j], 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
// the whole fall, run to rest, with a hash every simulated second
function play(seed, opts = {}) { const F = Fall(seed, opts), hs = []; while (!F.S.done) { F.run(240); hs.push(hash(F.S)); } return { F, hs, S: F.S, final: hash(F.S) }; }

// the plot: the face in profile, as strips in the x-y plane (x east of the axis, z = 0)
const faceProfile = () => { const o = [[0, 0]]; for (let j = 0; j < NC; j++) { const y1 = Math.min((j+1)*CH, HT), x = xTop(j); o.push([x, j*CH], [x, y1]); } return o; };

function W13() { const r = [], a = play(7), b = play(7), c = play(8);
  const v0 = Fall(1, { vacuum: true, noOmens: true }); v0.S.vx = 0; v0.S.y = HT; while (v0.S.y > 0.5 && !v0.S.done) v0.run(1); const v = Math.sqrt(v0.S.vx*v0.S.vx+v0.S.vy*v0.S.vy), vt = Math.sqrt(2*G0*HT);
  r.push(row('test', 'Free fall from the summit follows √(2gh)', Math.abs(v-vt)/vt < .01, `${f(v, 1)} m/s against ${f(vt, 1)} m/s over ${f(HT, 1)} m`, 'The face removed, no omens, fixed step 1/240 s, semi-implicit Euler.'));
  { const w = Fall(1, { vacuum: true, deck: [{ step: 0, id: 'anubis' }] }); w.S.vx = 0; w.S.y = HT; w.run(1); const g = w.S.g; let n = 0; while (w.S.y > .5 && !w.S.done && n < 2400) { w.run(1); n++; } const vv = Math.sqrt(w.S.vx*w.S.vx+w.S.vy*w.S.vy); r.push(row('control', 'Gravity scales do nothing to the speed', Math.abs(vv-vt)/vt < .01, `with the scales at ×${g}: ${f(vv, 1)} m/s against ${f(vt, 1)} m/s (while the scales last)`, 'Four seconds of the scales fall short of the full drop; the speed must differ.')); }
  r.push(row('test', 'The same seed gives the same fall, bit for bit', a.final === b.final && a.hs.length === b.hs.length && a.hs.every((h, i) => h === b.hs[i]), `${a.hs.length} hashes, final ${a.final}`, 'FNV-1a over the state’s bits, once a simulated second.'));
  r.push(row('control', 'A different seed gives the same fall', a.final === c.final, `seed 7: ${a.final}; seed 8: ${c.final}`, ''));
  { const F = Fall(7), snap = (F.run(240*6), F.snap()); F.run(240*6); const whole = hash(F.S), G2 = Fall(7); G2.restore(snap); G2.run(240*6); const ok = hash(G2.S) === whole; const G3 = Fall(7); G3.restore(snap, { noRng: true }); G3.rngS = 0; G3.run(240*6); r.push(row('test', 'A checkpoint restored and run on gives the same state', ok, ok ? 'identical after 6 more seconds, from a checkpoint at 6 s' : 'diverged', 'The Ankh: a snapshot of the body, the omens and the random-number generator.')); r.push(row('control', 'A checkpoint restored without its random numbers still agrees', hash(G3.S) === whole, hash(G3.S) === whole ? 'agrees (no omen drew a random number after the checkpoint)' : 'diverges at once', 'Restoring half the state must be caught.')); }
  { const q = Fall(7, { noOmens: true }); let up = 0, e0 = q.energy(); while (!q.S.done) { q.run(1); const e = q.energy(); if (e > e0+1e-9) up = Math.max(up, e-e0); e0 = e; } r.push(row('test', 'Without omens the body never gains energy', up < 1e-6*G0*HT, `largest gain in a step: ${up.toExponential(1)} J/kg`, 'A point mass bouncing on stone loses energy at every contact.'));
    const p = Fall(7, { deck: [{ step: 30, id: 'ba' }, { step: 400, id: 'set' }] }); let up2 = 0, e1 = p.energy(); while (!p.S.done && p.S.step < 2400) { p.run(1); const e = p.energy(); if (e > e1+1e-9) up2 = Math.max(up2, e-e1); e1 = e; } r.push(row('control', 'Omens leave the energy alone', up2 < 1e-6*G0*HT, `with the Ba and Set: gained up to ${f(up2, 1)} J/kg in a step`, 'They are forces the sim does not hide; the page says so.')); }
  { const F = Fall(7); F.run(240*7); const cp = F.snap(); F.inject('set'); F.run(240*3); F.restore(cp); F.reseed(99); F.inject('khamsin'); F.run(240*10); const h1 = hash(F.S), fired = F.firedNow().map((e) => ({ ...e })), R = Fall(7, { deck: fired.map((e) => ({ ...e })) }); R.run(F.S.step); const ok = hash(R.S) === h1; const bad = fired.map((e) => ({ ...e })); const k = bad.findIndex((e) => e.id === 'khamsin'); bad[k].step += 1; const T = Fall(7, { deck: bad }); T.run(F.S.step);
    r.push(row('test', 'After an Ankh, the whole timeline replays from the seed and its log', ok, ok ? `${fired.length} events, same hash ${h1}` : 'differs', 'Rewound to 7 s, the fate reseeded, one omen sent by hand; the page’s Verify replay does the same.'));
    r.push(row('control', 'A log with one omen a step late replays the same', hash(T.S) === h1, hash(T.S) === h1 ? 'same' : `different hash ${hash(T.S)}`, 'One step is 4 ms.')); }
  r.push(row('note', 'What is and is not simulated', true, 'a point mass on 146 steps', 'Courses are drawn at 0.948 m where about 203 remain, so a real fall would meet more steps. One body, no spin, no ragdoll: that is the Summit Duel’s job. Omen strengths are game constants. Hits count impulses above 18 N·s for an 80 kg body, the Duel’s rule.'));
  return r; }
G.ACTS.push(['XIII', 'The fall', W13]);
G.V3.fall = { Fall, play, hash, deal, rng, OMENS, FAM, SURF, DT, R, HT, CH, NC, xTop, faceProfile, HIT, MASS };
})(typeof window !== 'undefined' ? window : globalThis);
