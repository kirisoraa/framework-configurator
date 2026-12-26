// US ANSI legends drawn on one canvas that covers the whole key field. Units are millimetres.
const W = (t, al = 'l') => ({ w: t, al }), L = t => ({ c: t }), D = (a, b) => ({ d: [a, b] }), F = (i, n) => ({ i, n });
export const LAYOUT = [
  [{ esc: 1 }, F('mute', 'F1'), F('voldn', 'F2'), F('volup', 'F3'), F('prev', 'F4'), F('play', 'F5'), F('next', 'F6'), F('dim', 'F7'), F('bright', 'F8'), F('display', 'F9'), F('plane', 'F10'), F('prt', 'F11'), F('gear', 'F12'), { del: 1 }],
  [D('~', '`'), D('!', '1'), D('@', '2'), D('#', '3'), D('$', '4'), D('%', '5'), D('^', '6'), D('&', '7'), D('*', '8'), D('(', '9'), D(')', '0'), D('_', '-'), D('+', '='), W('backspace', 'r')],
  [W('tab'), ...[...'QWERTYUIOP'].map(L), D('{', '['), D('}', ']'), D('|', '\\')],
  [W('caps lock'), ...[...'ASDFGHJKL'].map(L), D(':', ';'), D('"', "'"), W('enter', 'r')],
  [W('shift'), ...[...'ZXCVBNM'].map(L), D('<', ','), D('>', '.'), D('?', '/'), W('shift', 'r')],
  [W('ctrl'), W('fn'), { fw: 1 }, W('alt'), { space: 1 }, W('alt'), W('ctrl'), { a: 'left', t: 'home' }, { a: 'up', t: 'pg' }, { a: 'down', t: 'pg' }, { a: 'right', t: 'end' }],
];
export const ACCENT = new Set(['0_0', '1_0', '2_0', '3_0', '4_0', '5_0', '5_1', '0_13', '1_13', '2_13', '3_12', '4_11', '5_6', '5_7', '5_8', '5_9', '5_10']);
export const ACCENT2 = new Set(['5_2', '0_12']);
export function field(keys) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const k of keys) { x0 = Math.min(x0, k.x0); x1 = Math.max(x1, k.x1); z0 = Math.min(z0, k.z0); z1 = Math.max(z1, k.z1); } return { x0: x0 - 6, x1: x1 + 6, z0: z0 - 6, z1: z1 + 6 }; }
function sheet(f, px) { const c = document.createElement('canvas'), s = px / (f.x1 - f.x0); c.width = px; c.height = Math.round((f.z1 - f.z0) * s); const g = c.getContext('2d'); g.scale(s, s); g.translate(-f.x0, -f.z0); return [c, g, s]; }
const tri = (g, x, y, w, h) => { g.beginPath(); g.moveTo(x, y - h / 2); g.lineTo(x + w, y); g.lineTo(x, y + h / 2); g.fill(); };
function gear(g, x, y, r, teeth, depth, hole) { g.beginPath(); const n = 120; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, k = Math.tanh(3 * Math.cos(a * teeth)) * depth; g.lineTo(x + Math.sin(a) * (r + k), y - Math.cos(a) * (r + k)); } g.closePath(); g.moveTo(x + hole, y); g.arc(x, y, hole, 0, 7, true); g.fill('evenodd'); }
function icon(g, k, x, y) {
  g.lineWidth = .28; g.lineCap = 'round';
  const spk = () => { g.beginPath(); g.moveTo(x - 1.5, y - .45); g.lineTo(x - .8, y - .45); g.lineTo(x + .2, y - 1.2); g.lineTo(x + .2, y + 1.2); g.lineTo(x - .8, y + .45); g.lineTo(x - 1.5, y + .45); g.fill(); };
  const arc = r => { g.beginPath(); g.arc(x, y, r, -.7, .7); g.stroke(); };
  const sun = (r, l) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(x + Math.cos(a) * (r + .45), y + Math.sin(a) * (r + .45)); g.lineTo(x + Math.cos(a) * (r + l), y + Math.sin(a) * (r + l)); g.stroke(); } };
  if (k === 'mute') spk(); if (k === 'voldn') { spk(); arc(1); } if (k === 'volup') { spk(); arc(1); arc(1.6); arc(2.2); }
  if (k === 'next') { tri(g, x - 1.9, y, 1.8, 1.8); tri(g, x + .1, y, 1.8, 1.8); } if (k === 'prev') { tri(g, x + 1.9, y, -1.8, 1.8); tri(g, x - .1, y, -1.8, 1.8); }
  if (k === 'play') { tri(g, x - 1.8, y, 1.7, 1.8); g.fillRect(x + .4, y - .9, .45, 1.8); g.fillRect(x + 1.3, y - .9, .45, 1.8); }
  if (k === 'dim') sun(.6, .8); if (k === 'bright') sun(.8, 1.35);
  if (k === 'display') { g.strokeRect(x - .7, y - 1.4, 2.6, 1.9); g.strokeRect(x - 1.8, y - .4, 2.2, 1.5); g.beginPath(); g.moveTo(x - 1.8, y + 1.6); g.lineTo(x + .4, y + 1.6); g.stroke(); }
  if (k === 'plane') { g.beginPath(); for (const [a, b] of [[1.8, 0], [1.3, -.25], [.5, -.25], [-.4, -1.6], [-.9, -1.6], [-.4, -.25], [-1.2, -.25], [-1.6, -.75], [-1.9, -.75], [-1.6, 0], [-1.9, .75], [-1.6, .75], [-1.2, .25], [-.4, .25], [-.9, 1.6], [-.4, 1.6], [.5, .25], [1.3, .25]]) g.lineTo(x + a, y + b); g.fill(); }
  if (k === 'prt') { g.font = '400 1.75px "Open Sans"'; g.textAlign = 'center'; g.fillText('PRT', x, y - .1); g.fillText('SCR', x, y + 1.7); }
  if (k === 'gear') gear(g, x, y, 1.35, 8, .22, .65);
}
/** Numpad of the Laptop 16. n: digit, s: small label under it, a: arrow next to it. */
export const NUMPAD = [
  [{ m: ['esc'] }, { calc: 1 }, { o: '=' }, { arrow: 'back' }], [{ m: ['num', 'lock'] }, { o: '/' }, { o: '*' }, { o: '-' }],
  [{ n: '7', tab: -1 }, { n: '8', a: 'up' }, { n: '9', s: 'pg up' }, { o: '+' }], [{ n: '4', a: 'left' }, { n: '5' }, { n: '6', a: 'right' }],
  [{ n: '1', tab: 1 }, { n: '2', a: 'down' }, { n: '3', s: 'pg dn' }, { arrow: 'enter' }], [{ n: '0', s: 'ins' }, { n: '.', s: 'del' }],
];
/** Lays the colors of a per-key RGB wave over everything that is drawn. */
export function rainbow(c) { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const g = o.getContext('2d'), w = g.createLinearGradient(0, 0, c.width, c.height * .5); g.drawImage(c, 0, 0); for (let i = 0; i <= 12; i++) w.addColorStop(i / 12, `hsl(${(330 + i * 27) % 360} 95% 60%)`); g.globalCompositeOperation = 'multiply'; g.fillStyle = w; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(c, 0, 0); return o; }
/** word: size of words such as shift. space: whether the space bar has the backlight symbol. */
export function drawLegends(keys, px, layout = LAYOUT, { word = 3.4, space = true } = {}) {
  const f = field(keys), [c, g] = sheet(f, px); g.fillStyle = g.strokeStyle = '#fff'; g.textBaseline = 'alphabetic';
  const txt = (t, x, y, s, al = 'left') => { g.font = `400 ${s}px "Open Sans"`; g.textAlign = al; g.fillText(t, x, y); };
  for (const k of keys) {
    const l = layout[k.r]?.[k.c]; if (!l) continue; const { x0, x1, z0, z1 } = k, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, ix = x0 + 2.6;
    if (k.pad) { numpadKey(g, l, k); continue; }
    if (l.esc) { txt('esc', ix, z0 + 5.6, word); txt('fn lock', x1 - 1.6, z1 - 2, 2.05, 'right'); }
    if (l.del) { txt('del', x1 - 2.2, z0 + 5.6, word, 'right'); txt('insert', x0 + 1.8, z1 - 2, 2.05); }
    if (l.i) { icon(g, l.i, cx, z0 + 4.8); txt(l.n, x1 - 1.5, z1 - 2, 1.95, 'right'); }
    if (l.c) txt(l.c, ix, z0 + 6, 4.9);
    if (l.d) { const [a, b] = l.d; txt(a, ix, z0 + 5.6, 4.3); txt(b, ix, z1 - 3, 4.3); }
    if (l.w) l.al === 'r' ? txt(l.w, x1 - 2.4, cz + 1.1, word, 'right') : txt(l.w, ix, cz + 1.1, word);
    if (l.fw) gear(g, cx, cz, 1.85, 6, .3, 1.2);
    if (l.space && space) { const x = x0 + 6, y = cz + .9; g.lineWidth = .28; g.beginPath(); g.moveTo(x - 2.6, y + .8); g.lineTo(x + 2.6, y + .8); g.stroke(); for (const a of [-1.2, -.6, 0, .6, 1.2]) { g.beginPath(); g.moveTo(x + Math.sin(a) * 1.2, y - Math.cos(a) * 1.2 + .3); g.lineTo(x + Math.sin(a) * 2.2, y - Math.cos(a) * 2.2 + .3); g.stroke(); } }
    if (l.a) {
      const half = l.a === 'up' || l.a === 'down', x = half ? cx - 1.7 : cx, y = half ? cz : cz - .3; g.save(); g.translate(x, y); g.rotate({ right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[l.a]); tri(g, -.6, 0, 1.25, 1.9); g.restore();
      half ? txt(l.t, cx + .6, cz + .6, 2.2) : txt(l.t, cx, cz + 3.3, 2.2, 'center');
    }
  }
  return c;
}
/** Positions measured on Framework's front photo of the numpad. Wide and tall keys carry their label at the first column and the last row. */
function numpadKey(g, l, { x0, x1, z0, z1 }) {
  const x = x1 - x0 > 20 ? x0 + 6.5 : (x0 + x1) / 2, y = z1 - z0 > 20 ? z1 - 7.95 : (z0 + z1) / 2; g.lineCap = 'round'; g.lineJoin = 'round';
  const txt = (t, u, v, s, al = 'center') => { g.font = `400 ${s}px Inter`; g.textAlign = al; g.fillText(t, u, v); }, line = (w, ...pts) => { g.lineWidth = w; for (const l of pts) { g.beginPath(); l.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](x + a, y + b)); g.stroke(); } };
  if (l.m) l.m.forEach((t, i) => txt(t, x0 + 2.7, y + 1.1 + (i - (l.m.length - 1) / 2) * 3.3, 3.5, 'left'));
  if (l.o) txt(l.o, x, y + (l.o === '*' ? 2.9 : 1.75), 4.9);
  if (l.n) txt(l.n, x, y + 1.9, 5.2); if (l.s) txt(l.s, x, y + 5.2, 2.15);
  if (l.tab) line(.26, [[l.tab * 1.15, 3.6], [l.tab * 1.15, 5.2]], [[l.tab * -1.2, 4.4], [l.tab * .7, 4.4]], [[0, 3.7], [l.tab * .7, 4.4], [0, 5.1]]);
  if (l.a) { const [dx, dy, a] = { up: [0, -4.6, -Math.PI / 2], down: [0, 4.6, Math.PI / 2], left: [-3.3, 0, Math.PI], right: [3.3, 0, 0] }[l.a]; g.save(); g.translate(x + dx, y + dy); g.rotate(a); tri(g, -.6, 0, 1.2, 2); g.restore(); }
  if (l.calc) { g.lineWidth = .24; g.strokeRect(x - 2.5, y - 2.5, 5, 5); line(.26, [[-1.7, -1.05], [-.5, -1.05]], [[-1.1, -1.65], [-1.1, -.45]], [[.5, -1.05], [1.7, -1.05]], [[-1.55, .65], [-.65, 1.55]], [[-.65, .65], [-1.55, 1.55]], [[.5, 1.1], [1.7, 1.1]]); for (const d of [.55, 1.65]) { g.beginPath(); g.arc(x + 1.1, y + d, .17, 0, 7); g.fill(); } }
  if (l.arrow) { const h = l.arrow === 'enter' ? .3 : 0; line(.28, h ? [[2.5, -1], [2.5, h], [-2.5, h]] : [[2.5, 0], [-2.5, 0]], [[-1.4, h - 1.1], [-2.5, h], [-1.4, h + 1.1]]); }
}
// Seen through the clear keycaps: white scissor frame, rubber dome, dark key outline
export function drawSwitches(keys, px, glow) {
  const f = field(keys), [c, g] = sheet(f, px); g.fillStyle = glow ? '#000' : '#151617'; g.fillRect(f.x0, f.z0, 400, 200);
  for (const k of keys) {
    const { x0, x1, z0, z1 } = k, w = x1 - x0, h = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, r = (x, y, a, b, q = 1) => { g.beginPath(); g.roundRect(x, y, a, b, q); g.fill(); };
    g.fillStyle = glow ? '#7484ad' : '#9c9d9b'; r(x0 + .55, z0 + .55, w - 1.1, h - 1.1, 1);
    const n = w > 60 ? [-w * .37, 0, w * .37] : [0];
    for (const o of n) {
      const s = Math.min(11.5, h - 2.4), sw = h < 11 ? 12 : 11.5, X = cx + o;
      if (w > 18.5 && w < 60) { g.fillStyle = glow ? '#a3b1d6' : '#bdbcb6'; r(x0 + 1.8, cz - s * .36, w - 3.6, s * .72, .6); }
      g.fillStyle = glow ? '#dfe7ff' : '#f1f1ee'; r(X - sw / 2, cz - s / 2, sw, s, .8);
      g.fillStyle = glow ? '#8f9ec4' : '#6f7070'; for (const sx of [-1, 1]) { r(X + sx * (sw / 2 - .9) - .35, cz - s * .32, .7, s * .22, .2); r(X + sx * (sw / 2 - .9) - .35, cz + s * .12, .7, s * .22, .2); }
      const d = Math.min(2.7, s * .33); g.beginPath(); g.arc(X, cz, d, 0, 7); g.fillStyle = glow ? '#fff' : '#dfded6'; g.fill(); g.lineWidth = .22; g.strokeStyle = glow ? '#e6edff' : '#8f8e88'; g.stroke();
    }
  }
  return c;
}
export function drawGaps(keys, px) { const f = field(keys), [c, g] = sheet(f, px); g.fillStyle = '#000'; g.fillRect(f.x0, f.z0, 400, 200); g.fillStyle = '#fff'; for (const k of keys) { g.beginPath(); g.roundRect(k.x0 - .8, k.z0 - .8, k.x1 - k.x0 + 1.6, k.z1 - k.z0 + 1.6, 2); g.fill(); } return c; }
/** Draws everything that follows as a soft shape. Safari has no canvas filter, so there the shape is drawn outside the canvas and only its blurred shadow lands inside. */
export function blurred(g, sigma, scale) { if ('filter' in g) { g.filter = `blur(${sigma}px)`; return; } const off = g.canvas.width * 2; g.shadowColor = '#fff'; g.shadowBlur = sigma * 2; g.shadowOffsetX = off; g.translate(-off / scale, 0); }
export function drawHalo(keys, px) {
  const f = field(keys), [c, g, s] = sheet(f, px); g.strokeStyle = '#fff'; g.lineWidth = 1.2; blurred(g, 1.1 * s, s);
  for (const k of keys) { g.beginPath(); g.roundRect(k.x0 - .4, k.z0 - .4, k.x1 - k.x0 + .8, k.z1 - k.z0 + .8, 1.8); g.stroke(); }
  return c;
}
export function drawWallpaper(W = 1536) {
  const c = document.createElement('canvas'); c.width = W; c.height = 1024; const g = c.getContext('2d'); g.fillStyle = '#e9e4da'; g.fillRect(0, 0, W, 1024);
  g.fillStyle = '#e8743b'; g.beginPath(); g.arc(1010, 430, 215, 0, 7); g.fill();
  const bands = ['#c9d3cf', '#9db4b1', '#648a8c', '#35606a', '#1d3c49', '#122632'];
  bands.forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, 1024); for (let x = 0; x <= W; x += 6) g.lineTo(x, 470 + i * 92 + Math.sin(x * .0031 + i * 1.25) * (92 - i * 7) + Math.sin(x * .0074 + i * 2.3) * 24); g.lineTo(W, 1024); g.fill(); });
  return c;
}
