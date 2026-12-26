// Looks into every port, headphone jack and lock slot from many sides against a magenta background. Any magenta inside an opening means that one can see through the laptop.
/** Openings per laptop: name, middle in base coordinates, half width along the side, half height. */
const cards = (x, zs) => zs.flatMap(([side, z, y, w, h]) => [[`card ${side < 0 ? 'left' : 'right'} ${z}`, [side * x, y, z], w, h]]);
export const OPENINGS = {
  12: [...cards(143.5, [[-1, 41.5, -8.5, 4.4, 1.5], [-1, 82.1, -8.5, 4.4, 1.5], [1, 41.5, -8.5, 4.4, 1.5], [1, 82.1, -8.5, 4.4, 1.5]]), ['jack', [-143.5, -6.85, 111.7], 2.4, 2.4], ['lock left', [-143.5, -6.3, 14.14], 2.8, 1.1], ['lock right', [143.5, -6.3, 14.14], 2.8, 1.1]],
  13: [...cards(148.3, [[-1, 42.8, -6.9, 6, 2.3], [-1, 83.4, -7.1, 6.2, 2.4], [1, 42.8, -7.2, 4.4, 1.5], [1, 83.4, -5.8, 5.4, .4]]), ['jack', [-148.3, -6, 116], 2.1, 2.1]],
  16: cards(178.3, [[-1, 96.65, -9.6, 4.4, 1.5], [-1, 131.55, -9.2, 6, 2.3], [-1, 166.45, -8.2, 5.4, .4], [1, 96.65, -9.6, 4.4, 1.5], [1, 131.55, -9.5, 6.2, 2.4], [1, 166.45, -9.5, 7.2, 2.4]]),
};
/** Share of magenta pixels per opening, the worst of all directions. */
export const seeThrough = (page, model) => page.evaluate(list => {
  const s = __app.scene, L = s.laptop, cam = s.camera, bg = s.scene.background, keep = [cam.position.clone(), cam.quaternion.clone(), cam.near], c = s.renderer.domElement, d = document.createElement('canvas'), out = {}; s.scene.background = bg.clone().set('#ff00ff'); cam.near = 1;
  const V = (x, y, z) => cam.position.clone().set(x, y, z); L.root.updateMatrixWorld(true);
  for (const [name, at, w, h] of list) { out[name] = 0; const side = Math.sign(at[0]);
    for (const [y, z] of [[0, 0], [.15, 0], [-.35, 0], [-.8, 0], [.6, 0], [0, .6], [0, -.6], [-.5, .5], [-.5, -.5], [.4, .5]]) {
      const target = L.base.localToWorld(V(...at)), dir = V(side, y, z).normalize(); cam.position.copy(target).addScaledVector(dir, 45); cam.lookAt(target); cam.updateProjectionMatrix(); s.draw();
      const P = [-1, 1].flatMap(a => [-1, 1].map(b => s.basePoint(at[0], at[1] + a * h * .8, at[2] + b * w * .8))), x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0])), y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1])); d.width = Math.max(1, x1 - x0 | 0); d.height = Math.max(1, y1 - y0 | 0);
      const g = d.getContext('2d'); g.drawImage(c, x0, y0, d.width, d.height, 0, 0, d.width, d.height); const q = g.getImageData(0, 0, d.width, d.height).data; let n = 0; for (let i = 0; i < q.length; i += 4) if (q[i] > 170 && q[i + 1] < 90 && q[i + 2] > 170) n++; out[name] = Math.max(out[name], +(n / (d.width * d.height)).toFixed(4)); } }
  s.scene.background = bg; cam.position.copy(keep[0]); cam.quaternion.copy(keep[1]); cam.near = keep[2]; cam.updateProjectionMatrix(); s.draw(); return out;
}, OPENINGS[model]);
/** Brightness of the deck of the Laptop 12 along the gap between two rows of keys, seen from close above: mean, scatter, and the mean of the palm rest next to the keys. */
export const deck = page => page.evaluate(() => {
  const s = __app.scene, L = s.laptop, cam = s.camera, c = s.renderer.domElement, d = document.createElement('canvas'), V = (x, y, z) => cam.position.clone().set(x, y, z); d.width = c.width; d.height = c.height; L.root.updateMatrixWorld(true);
  const look = (z, xs) => { const t = L.base.localToWorld(V(0, 0, z)); cam.position.copy(t).add(V(8, 150, 50)); cam.lookAt(t); s.renderer.shadowMap.needsUpdate = true; s.draw(); const g = d.getContext('2d'); g.drawImage(c, 0, 0); return xs.map(x => { const [u, v] = s.basePoint(x, 0, z), q = g.getImageData(u | 0, v | 0, 1, 1).data; return (q[0] + q[1] + q[2]) / 3; }); }, mean = l => l.reduce((a, b) => a + b, 0) / l.length;
  const xs = Array.from({ length: 400 }, (_, i) => (i - 200) * .15), a = look(64.76, xs), m = mean(a), p = mean(look(126, xs)); s.view(__app.get().view, true); s.draw(); return { mean: m, scatter: Math.sqrt(mean(a.map(v => (v - m) ** 2))), palm: p };
});
/** Brightness (0 to 255) at places on the switched-off screen, as [x, z] on the lid. */
export const glass = (page, points) => page.evaluate(points => { const s = __app.scene, c = s.renderer.domElement, d = document.createElement('canvas'), g = d.getContext('2d'); d.width = d.height = 5; s.draw(); return points.map(([x, z]) => { const [u, v] = s.lidPoint(x, 0, z); s.draw(); g.drawImage(c, u - 2, v - 2, 5, 5, 0, 0, 5, 5); const q = g.getImageData(0, 0, 5, 5).data; let t = 0; for (let i = 0; i < 100; i += 4) t += (q[i] + q[i + 1] + q[i + 2]) / 3; return Math.round(t / 25); }); }, points);
