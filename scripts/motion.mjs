// Captures real frames of Realistic mode while things move and compares them with the finished image at the same camera.
// node scripts/motion.mjs [out dir] [cases] [moves] [passes for the reference] [dist folder]
import { launch } from './browser.mjs'; import { serve } from './serve.mjs'; import fs from 'node:fs'; import path from 'node:path';
export const CASES = { lavender: { bezel: 'lavender' }, black: { bezel: 'black' }, translucent: { bezel: 't-orange', keyboard: 'clear', cards: ['t-green', 't-pink', 't-orange', 't-purple'] }, graphite: { bezel: 'orange', top: 'graphite', deck: 'graphite', bottom: 'graphite', keyboard: 'grayorange' } };
export const MOVES = ['slow', 'fast', 'zoom', 'lid', 'start'];
/** Runs inside the page. Returns errors (RMSE on 0 to 255) and, if asked, the frames as PNG data. */
export async function record({ move, passes, keep }) {
  const S = __app.scene, F = __app.real, c = document.querySelector('#c'), raf = () => new Promise(requestAnimationFrame), shots = [], wait = ms => new Promise(r => setTimeout(r, ms));
  const grab = name => { S.draw(); const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; const g = d.getContext('2d'); g.drawImage(c, 0, 0); return { name, d, get px() { return g.getImageData(0, 0, d.width, d.height).data; } }; };
  const next = async n => { const last = F.stats.moves.at(-1)?.[0]; let t = performance.now(); while (performance.now() - t < 1500) { const m = F.stats.moves; let k = 0; for (let i = m.length - 1; i >= 0 && m[i][0] > (last ?? 0); i--) k++; if (k >= n) return; await wait(2); } };
  let t0 = performance.now(); const frames = move === 'start' ? 0 : 1, step = { slow: .003, fast: .02, start: .006 }[move] || 0; let k = 0, taken = 0, prev = F.stats.moves.at(-1)?.[0];
  if (move === 'start') { while (F.samples < 60) await wait(50); shots.push(grab('rest')); t0 = performance.now(); }
  if (move === 'lid') { __app.lid(__app.get().lid > 50 ? 25 : 110); while (!__app.settled()) { await raf(); const m = F.stats.moves.at(-1)?.[0]; if (performance.now() - t0 > 250 && m !== prev && taken < 6) { prev = m; taken++; shots.push(grab(`move${taken}`)); } } }
  else { const time = move === 'start' ? 500 : 2600; while (performance.now() - t0 < time) { step ? S.orbit(step, 0) : S.orbit(.001, 0, k++ % 200 < 100 ? .996 : 1.004); await raf(); const m = F.stats.moves.at(-1)?.[0]; if (m !== prev && taken < 5 && performance.now() - t0 > time - 600 * (frames || 1)) { prev = m; taken++; shots.push(grab(`move${taken}`)); } } }
  const T = performance.now(), m0 = F.stats.moves.filter(x => x[0] >= t0 && x[0] <= T).map(x => x[0]); await next(1); const errs = [grab('end')]; for (const ms of [100, 200, 350, 500, 800, 1200, 2000, 3500]) { while (performance.now() - T < ms) await wait(4); errs.push(grab(`+${ms}ms`)); }
  const scale = F.scale; while (F.samples < passes) await wait(100); const ref = grab('reference');
  const want = ref.px, rmse = (a, b) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += (a[i] - b[i]) ** 2 + (a[i + 1] - b[i + 1]) ** 2 + (a[i + 2] - b[i + 2]) ** 2; return Math.sqrt(s / a.length * 4 / 3); };
  return { fps: m0.length > 1 ? (m0.length - 1) / (m0.at(-1) - m0[0]) * 1000 : 0, scale, errors: errs.map(e => +rmse(e.px, want).toFixed(2)), shots: keep ? [...shots, errs[0], errs[4], ref].map(s => [s.name, s.d.toDataURL('image/png')]) : [] };
}
/** Runs inside the page. Orbits from the front past the edge-on lid to its back, one .045 rad step per traced frame, and looks for grain drawn out along x on the lid. */
export async function streaks({ offset, passes }) {
  const S = __app.scene, F = __app.real, c = document.querySelector('#c'), raf = () => new Promise(requestAnimationFrame), wait = ms => new Promise(r => setTimeout(r, ms)), at = () => F.stats.moves.at(-1)?.[0];
  const grab = () => { S.draw(); const d = document.createElement('canvas'); d.width = c.width; d.height = c.height; const g = d.getContext('2d', { willReadFrequently: true }); g.drawImage(c, 0, 0); return g.getImageData(0, 0, d.width, d.height).data; };
  __app.view('front', true); await wait(400); S.orbit(.95 + offset, 0); await wait(1500); let last = at(); S.orbit(.045, 0);
  for (let k = 1; k < 16;) { if (at() !== last) { last = at(); S.orbit(.045, 0); k++; } await raf(); } while (at() === last) await raf();
  const a = grab(), W = c.width, H = c.height; while (F.samples < passes) await wait(50); const r = grab(), x0 = W * .56 | 0, x1 = W * .65 | 0, y0 = H * .2 | 0, y1 = H * .45 | 0, rest = (x, y) => { const i = (y * W + x) * 4; return a[i] + a[i + 1] + a[i + 2] - r[i] - r[i + 1] - r[i + 2]; };
  // residual averaged over runs of 14 pixels, compared between neighbouring lines: streaks survive the average along x only
  const runs = (n, m, get) => { let s = 0, count = 0, old = null; for (let j = 0; j < n; j++) { const row = []; for (let k = 0; k < m - 14; k += 14) { let t = 0; for (let i = 0; i < 14; i++) t += get(j, k + i); row.push(t / 14); } if (old) row.forEach((v, i) => { s += (v - old[i]) ** 2; count++; }); old = row; } return Math.sqrt(s / count); };
  let e = 0; for (let i = 0; i < a.length; i++) if (i % 4 < 3) e += (a[i] - r[i]) ** 2;
  return { ratio: runs(y1 - y0, x1 - x0, (j, i) => rest(x0 + i, y0 + j)) / runs(x1 - x0, y1 - y0, (j, i) => rest(x0 + j, y0 + i)), rmse: Math.sqrt(e / a.length * 4 / 3) };
}
if (process.argv[1].endsWith('motion.mjs')) {
  const [out = 'shots/motion', cs = Object.keys(CASES).join(), ms = MOVES.join(), passes = '120', dist] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const sv = await serve(0, dist), b = await launch();
  for (const n of cs.split(',')) for (const move of ms.split(',')) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); p.setDefaultTimeout(150000); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 1500))); await p.goto(sv.url + '#real=1'); await p.waitForFunction(() => __app.real?.ready); await p.evaluate(s => __app.set(s), CASES[n]); await p.waitForTimeout(1200);
    const r = await p.evaluate(record, { move, passes: +passes, keep: true }); for (const [name, u] of r.shots) fs.writeFileSync(path.join(out, `${n}_${move}_${name.replace('+', '')}.png`), Buffer.from(u.split(',')[1], 'base64')); console.log(n, move, `${r.fps.toFixed(1)} fps, scale ${r.scale.toFixed(2)}, error end/+100/200/350/500/800/1200/2000/3500 ms:`, r.errors.join(' ')); await p.close();
  }
  await b.close(); sv.close();
}
