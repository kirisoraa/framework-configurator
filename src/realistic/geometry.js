// Geometry for the path traced mode. Millimetres. Every geometry gets position, normal, uv and tangent.
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import outline from '../wordmark.svg';
import { MARK } from '../details.js';
export const TILE = 16; // mm covered by the tiling surface maps
const AX = [[2, 1], [0, 2], [0, 1]]; // u, v axes for a face that looks along x, y or z

/** Box projected uv in real millimetres, with matching tangents. Vertices are split where the projection axis changes. */
export function boxUV(g, matrix) {
  const p = g.attributes.position, n = g.attributes.normal, ix = g.index, count = ix ? ix.count : p.count, map = new Map(), P = [], N = [], U = [], T = [], I = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(matrix), flip = matrix.determinant() < 0, v = [0, 0, 0], q = [0, 0, 0];
  const A = new Float32Array(p.count * 3), B = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i).applyMatrix4(matrix).toArray(A, i * 3); b.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(B, i * 3); }
  for (let i = 0; i < count; i += 3) {
    for (let k = 0; k < 3; k++) v[k] = ix ? ix.getX(i + k) : i + k;
    a.fromArray(A, v[0] * 3); b.fromArray(A, v[1] * 3).sub(a); c.fromArray(A, v[2] * 3).sub(a); b.cross(c); if (b.lengthSq() < 1e-14) continue;
    const e = [Math.abs(b.x), Math.abs(b.y), Math.abs(b.z)], ax = e[1] >= e[0] && e[1] >= e[2] ? 1 : e[0] >= e[2] ? 0 : 2, [ua, va] = AX[ax];
    for (let k = 0; k < 3; k++) {
      const key = v[k] * 3 + ax; let j = map.get(key);
      if (j === undefined) {
        j = P.length / 3; map.set(key, j); const o = v[k] * 3, nx = B[o], ny = B[o + 1], nz = B[o + 2]; P.push(A[o], A[o + 1], A[o + 2]); N.push(nx, ny, nz); U.push(A[o + ua] / TILE, A[o + va] / TILE);
        const t = [0, 0, 0]; t[ua] = 1; const d = t[0] * nx + t[1] * ny + t[2] * nz; t[0] -= d * nx; t[1] -= d * ny; t[2] -= d * nz; const l = Math.hypot(...t); if (l > 1e-4) { t[0] /= l; t[1] /= l; t[2] /= l; }
        // handedness: does cross(n, t) point along +v?
        const cr = [ny * t[2] - nz * t[1], nz * t[0] - nx * t[2], nx * t[1] - ny * t[0]]; T.push(l > 1e-4 ? t[0] : 0, l > 1e-4 ? t[1] : 0, l > 1e-4 ? t[2] : 0, cr[va] < 0 ? -1 : 1);
      }
      q[k] = j;
    }
    flip ? I.push(q[0], q[2], q[1]) : I.push(q[0], q[1], q[2]);
  }
  return make(P, N, U, T, I);
}
export function make(P, N, U, T, I) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); g.setAttribute('tangent', new THREE.BufferAttribute(new Float32Array(T), 4)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1)); return g;
}
export function merge(list) {
  if (list.length === 1) return list[0]; const S = { position: 3, normal: 3, uv: 2, tangent: 4 }, n = list.reduce((a, g) => a + g.attributes.position.count, 0), m = list.reduce((a, g) => a + g.index.count, 0), out = {}, I = new Uint32Array(m); let vo = 0, io = 0;
  for (const k in S) out[k] = new Float32Array(n * S[k]);
  for (const g of list) { for (const k in S) out[k].set(g.attributes[k].array, vo * S[k]); const a = g.index.array; for (let i = 0; i < a.length; i++) I[io + i] = a[i] + vo; vo += g.attributes.position.count; io += a.length; }
  return make(out.position, out.normal, out.uv, out.tangent, I);
}

// --- the mark: a flat face is replaced by one with the mark cut into it. lo: point on the face where letters start counting, up: direction of the letters
const outOf = up => new THREE.Vector3(1, 0, 0).cross(up);
/** Triangles of the face, as positions in the index. */
function facing(src, { lo, up, only = () => true }) {
  const p = src.attributes.position, n = src.attributes.normal, ix = src.index, a = new THREE.Vector3(), out = outOf(up), hit = [];
  for (let i = 0; i < ix.count; i += 3) { let on = true; for (let k = 0; k < 3 && on; k++) { const j = ix.getX(i + k); a.fromBufferAttribute(p, j).sub(lo); on = Math.abs(a.dot(out)) < .02 && n.getX(j) * out.x + n.getY(j) * out.y + n.getZ(j) * out.z > .99 && only(p.getX(j)); } if (on) hit.push(i); }
  return hit;
}
/** Outline of the face, counter-clockwise, as [x, distance along up]. */
export function boundary(src, face) {
  const p = src.attributes.position, a = new THREE.Vector3(), pts = new Map(), edges = new Map(), id = j => { a.fromBufferAttribute(p, j); const x = a.x, y = a.sub(face.lo).dot(face.up), k = `${x.toFixed(3)},${y.toFixed(3)}`; pts.set(k, [x, y]); return k; };
  for (const i of facing(src, face)) { const t = [0, 1, 2].map(k => id(src.index.getX(i + k))); for (let k = 0; k < 3; k++) { const e = [t[k], t[(k + 1) % 3]], back = `${e[1]}|${e[0]}`; edges.has(back) ? edges.delete(back) : edges.set(e.join('|'), e); } }
  const next = new Map([...edges.values()]), first = next.keys().next().value, loop = []; for (let k = first; loop.length <= next.size; ) { loop.push(pts.get(k)); k = next.get(k); if (k === first || !k) break; }
  if (loop.length !== next.size) throw new Error('outline of the marked face is not one loop'); return area(loop.map(([x, y]) => ({ x, y }))) < 0 ? loop.reverse() : loop;
}
const LO = new THREE.Vector3(0, -7.86, 6.46), HI = new THREE.Vector3(0, .37, 12.34), LEN = HI.distanceTo(LO);
/** The slanted face of the 13's hinge strip. */
export const hingeStrip = src => cutMark(src, { lo: LO, up: HI.clone().sub(LO).normalize(), left: -126.4, width: 33.8, mid: MARK.mid, contour: [[-129, 0], [129, 0], [129, LEN], [-129, LEN]] });
const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a.x * b.y - b.x * a.y; }, 0) / 2;
/** Moves a closed contour sideways, positive to the left of its direction (inward when counter-clockwise). */
function offset(p, d) {
  const n = p.length; return p.map((q, i) => {
    const a = p[(i + n - 1) % n], b = p[(i + 1) % n], u = new THREE.Vector2(q.x - a.x, q.y - a.y).normalize(), v = new THREE.Vector2(b.x - q.x, b.y - q.y).normalize(), m = new THREE.Vector2(-u.y - v.y, u.x + v.x); const l = m.length(); if (l < 1e-6) return q.clone(); m.divideScalar(l);
    const k = Math.min(2.5, 1 / Math.max(.3, m.x * -u.y + m.y * u.x)); return new THREE.Vector2(q.x + m.x * d * k, q.y + m.y * d * k);
  });
}
const tidy = p => { const o = []; for (const q of p) if (!o.length || o[o.length - 1].distanceTo(q) > .004) o.push(q); while (o.length > 3 && o[0].distanceTo(o[o.length - 1]) <= .004) o.pop(); return o; };
export function cutMark(src, face_, depth = .1, bevel = .04) {
  const { lo, up, left, width, mid, contour } = face_, ix = src.index, UP = up, OUT = outOf(up), gone = new Set(facing(src, face_)), keep = [];
  for (let i = 0; i < ix.count; i += 3) if (!gone.has(i)) keep.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2));
  const rest = src.clone(); rest.setIndex(keep);
  const K = width / 227, conv = q => new THREE.Vector2(left + q.x * K, mid + (15 - q.y) * K), shapes = new SVGLoader().parse(outline).paths.flatMap(q => q.toShapes());
  const face = { P: [], N: [], U: [], T: [], I: [] }, floor = { P: [], N: [], U: [], T: [], I: [] };
  const vert = (o, q, h, nrm) => { const w = new THREE.Vector3(q.x, 0, 0).add(lo).addScaledVector(UP, q.y).addScaledVector(OUT, h); o.P.push(w.x, w.y, w.z); o.N.push(nrm.x, nrm.y, nrm.z); o.U.push(q.x / 12, q.y / 12); o.T.push(1, 0, 0, 1); return o.P.length / 3 - 1; };
  const flat = (o, contour, holes, h) => { const all = [contour, ...holes].flat(), tri = THREE.ShapeUtils.triangulateShape(contour, holes), b = all.map(q => vert(o, q, h, OUT)); for (const [x, y, z] of tri) { const A = all[x], B = all[y], C = all[z]; (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) > 0 ? o.I.push(b[x], b[y], b[z]) : o.I.push(b[x], b[z], b[y]); } };
  // a wall that falls from the top contour to the floor contour; the recess is to the left of the direction of travel
  const wall = (top, low) => { const m = top.length; for (let i = 0; i < m; i++) { const j = (i + 1) % m, d = new THREE.Vector2(top[j].x - top[i].x, top[j].y - top[i].y).normalize(), g = depth, w = 2 * bevel, l = Math.hypot(g, w), nx = -d.y * g / l, ny = d.x * g / l, nrm = new THREE.Vector3(nx, 0, 0).addScaledVector(UP, ny).addScaledVector(OUT, w / l), q = [vert(floor, top[i], 0, nrm), vert(floor, top[j], 0, nrm), vert(floor, low[j], -depth, nrm), vert(floor, low[i], -depth, nrm)]; floor.I.push(q[0], q[1], q[2], q[0], q[2], q[3]); } };
  const cuts = [];
  for (const s of shapes) {
    const { shape, holes } = s.extractPoints(24); let c = tidy(shape.map(conv)); if (area(c) < 0) c.reverse(); const hs = holes.map(h => { const r = tidy(h.map(conv)); if (area(r) > 0) r.reverse(); return r; });
    const top = offset(c, -bevel), low = offset(c, bevel); cuts.push(top); wall(top, low); const lows = [];
    for (const h of hs) { const t = offset(h, -bevel), l = offset(h, bevel); wall(t, l); lows.push(l); flat(face, [...t].reverse(), [], 0); }
    flat(floor, low, lows, -depth);
  }
  const R = contour.map(q => new THREE.Vector2(...q)); flat(face, R, cuts.map(c => [...c].reverse()), 0);
  const g = o => make(o.P, o.N, o.U, o.T, o.I); return { rest, face: g(face), floor: g(floor) };
}

// --- desk: one oak top with the grain running left to right, and a few things that belong on it
/** Returns [geometry, material] pairs. The top is at height 0. */
export function desk(oak, m) {
  const list = [], add = (g, o, x = 0, y = 0, z = 0, turn = 0) => list.push([boxUV(g, new THREE.Matrix4().makeRotationY(turn).setPosition(x, y, z)), o]);
  { const L = 1200, D = 700, H = 26, S = 1220, g = new RoundedBoxGeometry(L, H, D, 3, 2.5), p = g.attributes.position, n = g.attributes.normal, U = [], T = [];
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k), front = Math.abs(n.getZ(k)) > .7, s = Math.sign(front ? n.getZ(k) : n.getY(k)) || 1; U.push(.5 + (front ? s * D / 2 - s * (y - H / 2) : z) / S, .5 + x / S); front ? T.push(0, -s, 0, 1) : T.push(0, 0, 1, s); }
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); g.setAttribute('tangent', new THREE.BufferAttribute(new Float32Array(T), 4)); if (!g.index) g.setIndex([...Array(p.count).keys()]); g.translate(0, -H / 2, 60); list.push([g, oak]); }
  // mug with coffee
  { const glaze = m('#dcd8cf', .28), x = -292, z = -96, wall = [[0, 0], [33, 0], [36, 1.2], [38.6, 5], [40.5, 14], [41, 40], [41, 90], [40.6, 92.4], [39.4, 93.4], [38.2, 92.6], [37.8, 90], [37.6, 60], [37.2, 14], [34, 7], [0, 6]].map(q => new THREE.Vector2(...q)); add(new THREE.LatheGeometry(wall, 72), glaze, x, 0, z);
    const path = new THREE.CatmullRomCurve3([[38, 78], [52, 79], [64, 70], [67, 52], [61, 33], [49, 22], [38, 19]].map(([a, b]) => new THREE.Vector3(a, b, 0))); add(new THREE.TubeGeometry(path, 40, 5, 14).scale(1, 1, 1.25), glaze, x, 0, z, 3.6); add(new THREE.CylinderGeometry(37.4, 37.4, .4, 64), m('#1b0d06', .06), x, 80, z); }
  // notebook, its elastic band and a pencil
  { const x = 300, z = 10, t = -.2, put = (g, o, a, y, b) => { const c = Math.cos(t), s = Math.sin(t); add(g, o, x + a * c + b * s, y, z - a * s + b * c, t); }, cover = m('#34424a', .62), paper = m('#e9e3d4', .85);
    put(new RoundedBoxGeometry(148, 2.2, 210, 2, .9), cover, 0, 1.1, 0); put(new THREE.BoxGeometry(143, 9.6, 204), paper, 1, 7, 0); put(new RoundedBoxGeometry(148, 2.2, 210, 2, .9), cover, 0, 12.9, 0); put(new RoundedBoxGeometry(4, 11.8, 210, 2, 1.6), cover, -72, 7, 0); put(new RoundedBoxGeometry(6, 14.6, 211, 1, .5), m('#1c2327', .8), 58, 7, 0);
    const pencil = (a, b, r0, r1, from, o, seg) => add(new THREE.CylinderGeometry(r0, r1, b - a, seg).rotateX(Math.PI / 2).translate(0, 0, (a + b) / 2), o, x + from[0], 14 + 3.6, z + from[1], .55); const at = [-28, -8]; pencil(-70, 78, 3.7, 3.7, at, m('#c99a2e', .4), 6); pencil(78, 94, .9, 3.7, at, m('#d9b88a', .7), 18); pencil(94, 98, .2, .9, at, m('#2a2b2d', .4), 12); pencil(-80, -70, 3.8, 3.8, at, m('#b9bbbd', .3, 1), 24); pencil(-90, -80, 3.6, 3.6, at, m('#c97f79', .8), 24); }
  return list;
}

// --- parts behind translucent bezels, closed-lid coordinates, seen from -y. The bezel ends at y 1.6, the back plate starts at 3.4.
export function innards(rnd, M) {
  const out = new Map(), I = new THREE.Matrix4(), add = (m, g, x, y, z) => { g.translate(x, y, z); const b = boxUV(g, I); out.has(m) ? out.get(m).push(b) : out.set(m, [b]); };
  const box = (m, x, y, z, w, h, d, r = .12) => add(m, r ? new RoundedBoxGeometry(w, h, d, 1, Math.min(r, h * .45)) : new THREE.BoxGeometry(w, h, d), x, y + h / 2, z); // y is the face toward the viewer
  const disc = (m, x, y, z, r, h, seg = 28) => add(m, new THREE.CylinderGeometry(r, r, h, seg), x, y + h / 2, z);
  const ring = (m, x, y, z, r, q, h) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, 7); const k = new THREE.Path(); k.absarc(0, 0, q, 0, 7); s.holes.push(k); add(m, new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 1, curveSegments: 20 }).rotateX(Math.PI / 2), x, y + h, z); };
  const screw = (x, y, z, r = 1.5) => { ring(M.steel, x, y, z, r, r * .42, .3); disc(M.foam, x, y + .22, z, r * .5, .1); };
  const magnets = (x, z, len, n, along) => { const a = len / n; box(M.foam, x, 2.05, z, along ? 2.9 : len + 1.6, .9, along ? len + 1.6 : 3.8, .1); for (let i = 0; i < n; i++) { const o = (i + .5) * a - len / 2; box(i % 3 === 1 ? M.dull : M.magnet, along ? x : x + o, 1.85, along ? z + o : z, along ? 1.9 : a - .35, .6, along ? a - .35 : 2.8, .14); } };
  // carrier frame and its ribs
  box(M.tray, 0, 2.7, 223.4, 284, .5, 9.6, 0); for (const s of [-1, 1]) box(M.tray, s * 145.2, 2.7, 122, 4.8, .5, 196, 0); for (const s of [-1, 1]) { box(M.tray, 0, 2.1, 223.4 + s * 4.5, 278, .6, .5, .1); box(M.tray, s * 147, 2.1, 122, .5, .6, 190, .1); }
  box(M.tape, 0, 2.5, 19.6, 292, .4, 13.6, .1); box(M.tape2, -6, 2.42, 22.9, 224, .1, 5.2, 0); box(M.tape2, 31, 2.38, 16.6, 150, .1, 4.4, 0);
  for (const s of [-1, 1]) {
    box(M.steel, s * 127, 1.95, 223.6, 20, .4, 5.8, .16); box(M.steel, s * 118.6, 2.2, 223.6, 4, .4, 3.4, .1); screw(s * 130.5, 1.72, 223.6, 1.6); ring(M.dull, s * 123, 1.85, 223.6, 1.25, .7, .2); box(M.dull, s * 140.6, 2, 223.4, 5.4, .5, 5.2, .15); screw(s * 140.6, 1.8, 223.4, 1.1);
    magnets(s * 78, 223.4, 38, 5); magnets(s * 106, 223.6, 7, 1); box(M.foam, s * 99, 2.1, 223.4, 3.4, .5, 6.6, .1); box(M.dull, s * 54.6, 2.1, 221.7, 4.2, .5, 2.4, .1);
    disc(M.dull, s * 47, 2, 223.4, 3.2, .6); ring(M.magnet, s * 47, 1.85, 223.4, 3.1, 1.9, .25); disc(M.foam, s * 47, 1.95, 223.4, 1.1, .1);
    for (const [z, l, n] of [[205, 11, 2], [174, 15, 3], [141, 10, 2], [103, 15, 3], [70, 10, 2], [38, 9, 2]]) magnets(s * 145.4, z, l, n, true);
    for (const z of [190, 157, 122, 86, 54]) { box(M.foam, s * 145.4, 2.05, z, 3, .6, 13 + rnd() * 5, .1); box(M.dull, s * 145.5, 1.95, z + 9.6, 2.6, .4, 2, .1); }
    box(M.steel, s * 131, 1.95, 19.4, 24, .45, 7.4, .18); box(M.steel, s * 120.5, 2.15, 22, 9, .4, 3, .12); screw(s * 134, 1.7, 19.4, 1.9); ring(M.dull, s * 126, 1.85, 18.6, 1.3, .7, .2); box(M.dull, s * 143, 2, 19.4, 4.6, .5, 6, .15);
    box(M.pcb, s * 108, 2.1, 19.6, 9, .4, 8.6, .08); for (let i = 0; i < 9; i++) box([M.chip, M.gold, M.steel][rnd() * 3 | 0], s * 108 + (rnd() - .5) * 7, 1.9, 19.6 + (rnd() - .5) * 6.6, .6 + rnd() * 1.6, .25, .5 + rnd() * 1.1, .05);
  }
  // camera board: shield, sensors, connector and a spread of small parts
  box(M.pcb, 0, 2.15, 223.2, 84, .35, 7, .08); box(M.steel, 30.5, 1.8, 223.3, 9, .4, 5, .16); box(M.chip, -31.5, 1.85, 223.4, 4.6, .35, 4.2, .08); box(M.chip, 20, 1.9, 224.4, 2.6, .3, 2.6, .08); box(M.magnet, -12, 1.95, 226.3, 14, .25, .7, .05);
  box(M.ribbon, 48, 2.3, 221, 22, .12, 2.2, 0); box(M.ribbon, 58, 2.35, 219.4, 2.6, .12, 4, 0); for (const s of [-1, 1]) { screw(s * 40, 1.85, 221.2, .9); ring(M.gold, s * 37.7, 1.95, 223.28, 1.3, .75, .15); }
  for (let i = 0; i < 110; i++) { const x = (rnd() - .5) * 80, z = 220.4 + rnd() * 5.6; if (Math.abs(x) < 4.6 || Math.abs(x - 30.5) < 5.2 || Math.abs(x + 31.5) < 3 || (Math.abs(x) > 5 && Math.abs(x) < 17.4 && z > 220.6)) continue; const big = rnd() < .16, w = big ? 1.4 + rnd() * 1.6 : .35 + rnd() * .5; box([M.chip, M.tan, M.tan, M.steel, M.chip, M.gold][rnd() * 6 | 0], x, big ? 1.8 : 1.98, z, w, big ? .4 : .22, big ? 1.1 + rnd() : w * (rnd() < .5 ? .55 : 1.7), .04); }
  // contact pads on the panel driver tape
  for (let r = 0; r < 4; r++) for (let c = 0; c < 84; c++) if ((c % 21) > 1) box(M.pad, (c - 41.5) * 2.35, 2.33, 16.4 + r * 1.95, .8, .06, .5, 0);
  box(M.back, 0, 3.4, 118, 293, .6, 206, 0); box(M.back, 0, 3.45, 122, 281, .5, 212, 0); return out;
}
