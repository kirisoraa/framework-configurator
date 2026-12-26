// Expansion cards, the same ones in every laptop, plus the headphone jack and the lock slot. Millimetres.
// Bodies and openings come from the CAD of the Laptop 16. What is inside is modeled after product photos and a photo of the translucent card.
// A card is built as it sits in a right-hand slot: outer face at x = 0, lower face at y = 0, middle at z = 0. In a left-hand slot it is turned half around.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loadModel } from './parts.js';
import { std } from './materials.js';

const SIZE = [31.2, 6.6, 29.8], CELL = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
/** poly: corners of the opening as shares of its half size, [toward the user, up]. r: corner radius. deep: length of the socket. tongue: [width, height, up from the middle, distance behind the front]. pins: [side of the tongue, width, places]. */
const row = (n, pitch) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * pitch);
const PORT = {
  c: { poly: CELL, r: 9, deep: 7.7, tongue: [6.7, .72, 0, 1.5], pins: [[1, .26, row(12, .5)], [-1, .26, row(12, .5)]] },
  a: { poly: CELL, r: .45, deep: 14, tongue: [11.1, 1.8, .95, 1.4], pins: [[-1, 1.1, [-3.5, -1, 1, 3.5]]] },
  hdmi: { poly: [[-.66, -1], [.66, -1], [.72, -.45], [1, -.2], [1, 1], [-1, 1], [-1, -.2], [-.72, -.45]], r: .4, deep: 11.5, tongue: [10.8, 1, .55, 1.7], pins: [[-1, .3, row(9, 1)], [1, .3, row(10, 1)]] },
  dp: { poly: [[-1, -1], [.8, -1], [1, -.35], [1, 1], [-1, 1]], r: .5, deep: 14, tongue: [12.6, 1, .6, 1.8], pins: [[-1, .35, row(10, 1.1)], [1, .35, row(10, 1.1)]] },
  msd: { poly: CELL, r: .3, deep: 15 },
};

/** Outline moved inward by k, with rounded corners. The points run counter-clockwise in [z, y]; a shape has x = -z, because that is where it lands after the turn toward the outside. */
function outline(Type, { poly, r }, w, h, k) {
  const P = poly.map(([a, b]) => [a * w / 2, b * h / 2]), n = P.length, unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const Q = P.map((p, i) => { const d = unit(P[(i + n - 1) % n], p), e = unit(p, P[(i + 1) % n]), t = Math.tan(Math.atan2(d[0] * e[1] - d[1] * e[0], d[0] * e[0] + d[1] * e[1]) / 2); return [p[0] - k * (d[1] + d[0] * t), p[1] + k * (d[0] - d[1] * t)]; });
  const q = new Type(); Q.forEach((p, i) => {
    const a = Q[(i + n - 1) % n], b = Q[(i + 1) % n], d = unit(a, p), e = unit(p, b), turn = Math.atan2(d[0] * e[1] - d[1] * e[0], d[0] * e[0] + d[1] * e[1]), t = Math.abs(Math.tan(turn / 2)), most = Math.min(Math.hypot(p[0] - a[0], p[1] - a[1]), Math.hypot(b[0] - p[0], b[1] - p[1])) / 2 / t, R = Math.max(.02, Math.min(r > 5 ? 9 : turn > 0 ? r - k : r + k, most));
    const s = Math.sign(turn), at = Math.atan2(d[1], d[0]) - s * Math.PI / 2, c = [p[0] - d[0] * R * t - d[1] * R * s, p[1] - d[1] * R * t + d[0] * R * s], steps = Math.max(3, Math.ceil(Math.abs(turn) * (R > 1 ? 9 : 4)));
    for (let j = 0; j <= steps; j++) { const u = at + turn * j / steps, x = c[0] + Math.cos(u) * R, y = c[1] + Math.sin(u) * R; q[i || j ? 'lineTo' : 'moveTo'](-x, y); }
  }); q.closePath(); return q;
}
/** Solid between two outlines (hole may be null), from x0 out to x1. */
function solid(shape, hole, x0, x1) { if (hole) shape.holes.push(hole); return new THREE.ExtrudeGeometry(shape, { depth: x1 - x0, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x0, 0, 0); }
const block = (x, y, z, w, h, d) => new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed();
const disc = (x, y, z, r, h) => new THREE.CylinderGeometry(r, r, h, 20).translate(x, y, z).toNonIndexed();

/** Lists of shapes by material: the socket behind the opening, and what only shows through a translucent card. o: box of the opening. */
function build(kind, o) {
  const p = PORT[kind], w = o.max.z - o.min.z, h = o.max.y - o.min.y, y = (o.max.y + o.min.y) / 2, z = (o.max.z + o.min.z) / 2, S = k => outline(THREE.Shape, p, w, h, k), H = k => outline(THREE.Path, p, w, h, k), port = { dark: [], steel: [], tongue: [], gold: [] }, board = { steel: [], tin: [], pcb: [], black: [], gold: [], print: [], tray: [] };
  if (p.tongue) { // sunk gap, bright front edge of the metal shell, dark inside, tongue with its contacts
    port.dark.push(solid(S(-.12), H(.2), -.78, -.7), solid(S(.36), H(.4), -p.deep, -.95), solid(S(.36), null, -p.deep - .1, -p.deep)); port.steel.push(solid(S(.16), H(.4), -.95, -.25));
    const [tw, th, up, at] = p.tongue; port.tongue.push(block(-(at + p.deep) / 2, up, 0, p.deep - at, th, tw)); for (const [side, pw, places] of p.pins) for (const q of places) port.gold.push(block(-at - 2.6, up + side * (th / 2 + .02), q, 4, .05, pw));
  } else { port.dark.push(solid(S(-.12), H(.06), -.78, -.7), solid(S(.02), H(.06), -p.deep, -.78), solid(S(.02), null, -p.deep - .1, -p.deep)); port.steel.push(block(-3, h / 2 - .13, 0, 4, .1, w - 1.2)); }
  for (const l of Object.values(port)) for (const g of l) g.translate(0, y, z);
  // the socket from outside, then the board. The photo shows it from below: a board in two halves, soldered feet, two gold vias and small parts.
  board.steel.push(solid(S(-.3), H(-.05), -p.deep, -.75).translate(0, y, z), block(-29.6, 3.3, 0, 3.2, 2.9, 9.1));
  const under = o.min.y - .3, wide = Math.max(7.8, w / 2 + 2.4), free = x => x < -p.deep - .8;
  for (const [a, b] of [[-27.2, -20], [-19, -2]]) board.pcb.push(block((a + b) / 2, 3.7, 0, b - a, .8, wide * 2)); board.tray.push(block(-19.5, 3.4, 0, .8, 1.2, wide * 2 + 1), block(-15.6, 6.2, 0, 30, .2, 28.6));
  for (const s of [-1, 1]) {
    if (kind === 'c' || kind === 'a') board.black.push(block(-p.deep * .42, under - .02, s * w * .16, p.deep * .24, .06, w * .11));
    board.tin.push(block(-p.deep - 1.4, 3.1, s * (w / 2 - .1), 2.2, .5, 2.2), block(-3.8, 3.1, s * (w / 2 + 1.3), 2.6, .5, 1.4));
    for (const x of [-24.2, -13.6]) if (free(x + 1.6)) { board.print.push(block(x, 3.05, s * 1.5, 3.2, .5, 1.3)); board.gold.push(block(x, 2.78, s * 1.5, 1.2, .1, .7)); }
    for (const x of [-26.3, -21.2]) board.black.push(block(x, 3.05, s * 3.9, .9, .5, 1.6));
  }
  board.black.push(block(-p.deep - 1.9, 2.6, 0, 3.6, 1.6, Math.min(w, 9.2))); board.gold.push(disc(-24.2, 3.25, -5.1, .85, .12)); if (free(-13)) board.gold.push(disc(-12.4, 3.25, 5.4, .85, .12));
  if (free(-16)) for (const [x, q, a, b] of [[-16.8, -5.6, .25, 3.3], [-13.9, -5.6, .25, 3.3], [-15.35, -7.2, 3, .25], [-15.35, -4, 3, .25]]) board.print.push(block(x, 3.27, q, a, .06, b));
  return { port, board };
}
const join = l => { const g = mergeGeometries(l.map(q => { const c = q.index ? q.toNonIndexed() : q; for (const k of Object.keys(c.attributes)) if (!['position', 'normal'].includes(k)) c.deleteAttribute(k); return c; })); g.computeBoundingBox(); return g; };

/** Sides, top and inner end of the plastic body. The CAD part is only the thin shell below and in front of it. */
function body() {
  const g = new THREE.BoxGeometry(30.5, 5.8, SIZE[2]), keep = []; for (const f of [1, 2, 4, 5]) for (let i = 0; i < 6; i++) keep.push(g.index.array[f * 6 + i]); g.setIndex(keep); return g.translate(-15.95, 3.6, 0);
}
/** Puts a card into every slot. slots: [kind, box of the slot as [x0, y0, z0, x1, y1, z1]]. Adds card_1, card_1_port and so on to P and returns the boards, to be shown with translucent cards. */
export async function addCards(base, P, slots) {
  const { P: C } = await loadModel('model/cards.glb', null), M = { dark: std('#0b0c0d', .7), steel: std('#c4c5c6', .3, 1), tongue: std('#54575a', .55), gold: std('#c9a058', .35, 1), tin: std('#c9c9c4', .4, .8), pcb: std('#20272a', .55), black: std('#0d0e0f', .5), print: std('#a9b8bb', .6), tray: std('#9b9e9e', .7) };
  return slots.map(([kind, b], i) => {
    const left = b[0] + b[3] < 0, m = new THREE.Matrix4().makeRotationY(left ? Math.PI : 0).setPosition(left ? b[0] : b[3], b[1], (b[2] + b[5]) / 2).multiply(new THREE.Matrix4().makeScale((b[3] - b[0]) / SIZE[0], (b[4] - b[1]) / SIZE[1], (b[5] - b[2]) / SIZE[2]));
    const add = (parent, g, material, name) => { const q = new THREE.Mesh(g.applyMatrix4(m), material); q.name = name; q.receiveShadow = true; g.computeBoundingBox(); parent.add(q); return q; };
    const { port, board } = build(kind, C[`${kind}_port`].geometry.boundingBox), inside = new THREE.Group(), n = `card_${i + 1}`; base.add(inside);
    for (const s of ['', '_port']) (P[n + s] = add(base, s ? join([C[kind + s].geometry.clone(), body()]) : C[kind].geometry.clone(), M.dark, n + s)).castShadow = true; P[n].userData.kind = kind;
    for (const [k, l] of Object.entries(port)) if (l.length) add(base, join(l), M[k], `socket_${i + 1}_${k}`); for (const [k, l] of Object.entries(board)) if (l.length) add(inside, join(l), M[k], `board_${i + 1}_${k}`);
    return inside;
  });
}

const DARK = () => std('#0a0b0c', .7);
/** Headphone jack behind a round hole. x: where the socket starts, signed. r: radius of the hole. */
export function jack(base, x, y, z, r) {
  const s = Math.sign(x), g = new THREE.Group(); g.position.set(x, y, z); if (s < 0) g.rotation.y = Math.PI; g.name = 'jack'; base.add(g);
  const ring = (a, b, x0, x1) => { const q = new THREE.Shape().absarc(0, 0, a, 0, Math.PI * 2), c = new THREE.Path().absarc(0, 0, b, 0, Math.PI * 2); return new THREE.ExtrudeGeometry((q.holes.push(c), q), { depth: x1 - x0, bevelEnabled: false, curveSegments: 32 }).rotateY(Math.PI / 2).translate(x0, 0, 0); };
  const add = (q, m) => { const o = new THREE.Mesh(q, m); o.receiveShadow = true; g.add(o); }, plastic = std('#141516', .5);
  add(ring(r + .15, 1.95, -.6, 0), plastic); add(ring(1.95, 1.76, -.8, -.12), std('#b9b9b6', .3, 1)); add(ring(1.96, 1.74, -9, -.8), DARK()); add(new THREE.CylinderGeometry(1.96, 1.96, .2, 32).rotateZ(Math.PI / 2).translate(-9, 0, 0), DARK()); add(new THREE.BoxGeometry(1.4, .28, .8).translate(-2.2, -1.62, 0), std('#d0b070', .35, 1));
}
/** Dark, closed space behind the lock slot. w, h: size of the slot. */
export function lockSlot(base, x, y, z, w, h) {
  const s = Math.sign(x), m = DARK(), deep = 6, add = (X, Y, Z, a, b, c) => { const q = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), m); q.position.set(X, Y, Z); q.receiveShadow = true; base.add(q); };
  for (const k of [-1, 1]) { add(x - s * deep / 2, y + k * (h / 2 + .2), z, deep, .4, w + .8); add(x - s * deep / 2, y, z + k * (w / 2 + .2), deep, h, .4); } add(x - s * deep, y, z, .3, h + .8, w + .8);
}
