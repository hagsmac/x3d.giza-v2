// node test/fall.mjs out-prefix [w h]: plays the fall act through the page's own buttons
import { createRequire } from 'node:module'; import http from 'node:http'; import { readFileSync as rd } from 'node:fs'; const { chromium } = createRequire(process.env.PLAYWRIGHT_DIR || new URL('../node_modules/', import.meta.url).pathname)('playwright'); const exe = process.env.CHROME || undefined;
const [, , pre, w = 1280, h = 800, dpr = 1, eng = 'helio', secs = 5] = process.argv, list = ''; const CSP = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob: https://cdn.jsdelivr.net/npm/; style-src 'unsafe-inline' https://cdn.jsdelivr.net/npm/; img-src data: blob: https://hagopjay.github.io https://cdn.jsdelivr.net/npm/; connect-src 'self' data: blob: https://hagopjay.github.io https://cdn.jsdelivr.net/npm/; font-src data: https://cdn.jsdelivr.net/npm/; worker-src blob:"; const srv = http.createServer((q, r) => { if (q.url.startsWith('/fav')) { r.writeHead(204); return r.end(); } r.writeHead(200, { 'content-type': 'text/html;charset=utf-8', 'content-security-policy': CSP }); r.end(rd(new URL('../dist/giza-v2.html', import.meta.url))); }).listen(0, '127.0.0.1'); await new Promise((k) => srv.once('listening', k)); const port = srv.address().port;
const b = await chromium.launch({ executablePath: exe, headless: false, args: ['--headless=new', '--use-angle=metal', '--hide-scrollbars'] }); const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr }); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 500))); p.on('pageerror', (e) => console.log('pageerror', e.message.slice(0, 500))); const t0 = Date.now(); await p.goto(`http://127.0.0.1:${port}/`); try { await p.waitForFunction(() => window.GW && GW.ready, null, { timeout: 40000 }); } catch (e) { console.log('not ready', await p.evaluate(() => document.getElementById('busy').textContent)); } console.log('ready', Date.now()-t0, 'ms', await p.evaluate(() => JSON.stringify(window.GWT))); if (eng !== 'helio') await p.evaluate((e) => GW.setEngine(e), eng);
const out = []; const ok = (n, v, d) => { out.push({ n, ok: !!v, d }); console.log(v ? 'PASS' : 'FAIL', n, d || ''); };
await p.evaluate(() => GW.go(12, 1, true)); await p.waitForTimeout(1500);
const click = async (t) => { const b = p.locator('#fallbox button', { hasText: t }).first(); await b.click(); };
await click('Release'); await p.waitForTimeout(3500); await p.screenshot({ path: `${pre}-fall-a.jpg`, quality: 88, type: 'jpeg' });
const s1 = await p.evaluate(() => ({ mode: GW.fall.mode, step: GW.fall.F.S.step, y: GW.fall.F.S.y, hud: document.getElementById('fhud').textContent }));
ok('the body falls', s1.mode === 'live' && s1.step > 100 && s1.y < 139, JSON.stringify(s1));
await click('Khamsin'); await p.waitForTimeout(500); await click('Ankh'); await p.waitForTimeout(600);
ok('the Ankh rewinds', await p.evaluate(() => /Ankh/.test(GW.fall.msg)), await p.evaluate(() => GW.fall.msg));
await p.evaluate(() => { GW.fall.curve = 'Fast-forward'; }); await p.waitForFunction(() => GW.fall.mode === 'done', null, { timeout: 90000 });
await p.screenshot({ path: `${pre}-fall-b.jpg`, quality: 88, type: 'jpeg' });
ok('it comes to rest', await p.evaluate(() => GW.fall.mode === 'done'), await p.evaluate(() => GW.fall.msg));
await click('Verify replay'); await p.waitForTimeout(800);
const v = await p.evaluate(() => GW.fall.msg); ok('the replay matches', /✓/.test(v), v);
await p.evaluate(() => GW.go(12, 4, true)); await p.waitForTimeout(2500); await p.screenshot({ path: `${pre}-fall-c.jpg`, quality: 88, type: 'jpeg' });
await b.close(); srv.close(); process.exit(out.every((o) => o.ok) ? 0 : 1);
