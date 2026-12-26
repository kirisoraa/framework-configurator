// Small product details that are not colored by the CAD: the mark sunk into the hinge strip and the bottom screws. Units are millimetres.
import * as THREE from 'three';
import { blurred } from './keyboard.js';
import outline from './wordmark.svg';
// The outline is 227 x 30 units with the gear's left edge at 0 and the end of the k at 227. It is 33.8 mm wide. The map has a margin so edges and mipmaps do not clip.
const PAD = .8, K = 33.8 / 227;
export const MARK = { x0: -126.4 - PAD, w: 33.8 + 2 * PAD, h: 6, mid: 5.2 };
export function drawMark(W = 1770) {
  const c = document.createElement('canvas'), s = W / MARK.w, g = c.getContext('2d'); c.width = W; c.height = Math.round(MARK.h * s); g.fillStyle = '#fff';
  g.scale(s, s); g.translate(PAD, MARK.h / 2); g.scale(K, K); g.translate(0, -15);
  for (const [tag, d] of outline.matchAll(/<path d="([^"]+)"[^>]*>/g)) g.fill(new Path2D(d), /fill-rule="evenodd"/.test(tag) ? 'evenodd' : 'nonzero');
  return c;
}
// Exact 1D squared distance transform (Felzenszwalb), run over columns, then rows.
function edt(f, W, H) {
  const N = Math.max(W, H), a = new Float64Array(N), v = new Int32Array(N), z = new Float64Array(N + 1);
  const pass = (n, at, step) => {
    let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let i = 0; i < n; i++) a[i] = f[at + i * step];
    for (let q = 1; q < n; q++) { let s; do s = (a[q] + q * q - a[v[k]] - v[k] * v[k]) / (2 * (q - v[k])); while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; }
    for (let q = 0, j = 0; q < n; q++) { while (z[j + 1] < q) j++; f[at + q * step] = (q - v[j]) ** 2 + a[v[j]]; }
  };
  for (let x = 0; x < W; x++) pass(H, x, W); for (let y = 0; y < H; y++) pass(W, y * W, 1); return f;
}
/** Signed distance to the outline of the mark in mm, positive inside. Row 0 is the lower edge. */
export function markDistance() {
  const c = drawMark(), W = c.width, H = c.height, px = c.getContext('2d').getImageData(0, 0, W, H).data, inn = new Float64Array(W * H), out = new Float64Array(W * H), data = new Uint16Array(W * H);
  for (let i = 0; i < W * H; i++) { const a = px[i * 4 + 3] / 255; out[i] = a >= 1 ? 0 : a <= 0 ? 1e9 : Math.max(0, .5 - a) ** 2; inn[i] = a <= 0 ? 0 : a >= 1 ? 1e9 : Math.max(0, a - .5) ** 2; }
  edt(inn, W, H); edt(out, W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; data[(H - 1 - y) * W + x] = THREE.DataUtils.toHalfFloat(Math.max(-1, Math.min(1, (Math.sqrt(inn[i]) - Math.sqrt(out[i])) / W * MARK.w))); }
  const t = new THREE.DataTexture(data, W, H, THREE.RedFormat, THREE.HalfFloatType); t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
/** Surface with a molded pebble everywhere and the mark sunk into one flat face. Object space is mm.
 * y, z: a point of the face; up: direction of the letters in the yz plane; mid: distance from that point to the middle of the mark; left, width: the mark along x. */
export function markSurface({ y, z, up: [uy, uz], mid, left, width, cells = 3.7, depth = .56, floor = .78 }) {
  const k = width / 33.8, UP = `${uy},${uz}`, f = v => v.toFixed(4);
  return {
    vertexPars: 'varying mat3 vM;', vertex: 'vM=normalMatrix;',
    pars: `varying mat3 vM;uniform sampler2D markMap;uniform float markOn;
float markD(vec2 p){return texture2D(markMap,vec2(p.x/${MARK.w.toFixed(1)},p.y/${MARK.h.toFixed(1)}+.5)).r;}
vec3 cell(vec3 p){vec3 i=floor(p),b=vec3(0.);float m=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),c=i+g;vec3 r=g+.15+.7*vec3(h3(c),h3(c+31.7),h3(c+77.1))-(p-i);float d=dot(r,r);if(d<m){m=d;b=r;}}return -b;}`,
    normal: `{vec2 yz=vO.yz-vec2(${f(y)},${f(z)});vec2 mp=vec2(vO.x-(${f(left - PAD * k)}),dot(yz,vec2(${UP}))-${f(mid)})/${f(k)};
float on=markOn*step(abs(dot(yz,vec2(${-uz},${uy}))),.04)*step(abs(mp.y),${(MARK.h / 2 - .1).toFixed(2)})*step(.05,mp.x)*step(mp.x,${(MARK.w - .1).toFixed(2)});
float mw=max(length(dFdx(vO)),length(dFdy(vO))),mm=mw/${f(k)},wd=max(.11,1.6*mm),e=max(.03,.5*mm),sd=markD(mp),t=clamp(sd/wd+.5,0.,1.),inside=on*t*t*(3.-2.*t),wall=on*6.*t*(1.-t)/wd;
vec2 g2=vec2(markD(mp+vec2(e,0.))-markD(mp-vec2(e,0.)),markD(mp+vec2(0.,e))-markD(mp-vec2(0.,e)))/(2.*e);
float pk=(1.-smoothstep(.3,1.1,mw*${cells.toFixed(1)}))*(1.-inside);
if(pk>0.)normal=normalize(normal+vM*cell(vO*${cells.toFixed(1)})*${depth.toFixed(2)}*pk);
normal=normalize(normal+vM*vec3(g2.x,g2.y*vec2(${UP}))*.1*wall);
roughnessFactor=mix(roughnessFactor,roughnessFactor*${floor.toFixed(2)},inside);
diffuseColor.rgb*=1.-.1*on*exp(-pow((sd-.06)/max(.12,mm),2.));}`,
  };
}
/** The slanted face of the 13's hinge strip. */
export const strip = markSurface({ y: -7.86, z: 6.46, up: [.8137, .5813], mid: MARK.mid, left: -126.4, width: 33.8 });
/** Translucent border of the power button, flat on y = 0, and a mask for the faint light it spills on the deck. */
export const POWER = { half: 5.4, width: .95, spill: 2.8 };
const square = (path, h, r) => { path.moveTo(-h + r, -h); for (const [x, y, a] of [[h - r, -h + r, -.5], [h - r, h - r, 0], [-h + r, h - r, .5], [-h + r, -h + r, 1]]) path.absarc(x, y, r, a * Math.PI, (a + .5) * Math.PI); path.closePath(); return path; };
export function powerRing() {
  const s = square(new THREE.Shape(), POWER.half, .7); s.holes.push(square(new THREE.Path(), POWER.half - POWER.width, .12)); return new THREE.ShapeGeometry(s, 12).rotateX(-Math.PI / 2);
}
export function drawSpill() {
  const c = document.createElement('canvas'), R = POWER.half + POWER.spill, k = 256 / R / 2, g = c.getContext('2d'), h = POWER.half; c.width = c.height = 256; g.scale(k, k); g.translate(R, R); g.strokeStyle = '#fff'; g.lineWidth = 1; g.save(); blurred(g, .85 * k, k);
  g.beginPath(); g.roundRect(-h, -h, 2 * h, 2 * h, .7); g.stroke(); g.restore(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.roundRect(-h, -h, 2 * h, 2 * h, .7); g.fill(); return c;
}
// Hole axes and wall spans from the r 2.5 mm cylinders in the bottom cover. t is the distance along dir from the origin point; the wall runs from inner to outer.
export const HOLES = [[-139, -9.237, 4.143, -.9684, -.2496, -2.16, -1.454], [139, -9.237, 4.143, -.9684, -.2496, -2.16, -1.454], [0, -11.561, 18.771, -.9968, -.0797, -2.186, -1.526], [-131.6, 0, 211.6, -1, 0, 9.75, 10.35], [131.6, 0, 211.6, -1, 0, 9.75, 10.35]]
  .map(([x, y, z, dy, dz, inner, outer]) => ({ p: new THREE.Vector3(x, y, z), dir: new THREE.Vector3(0, dy, dz).normalize(), inner, outer }));
export function screws(metal, dark, holes = HOLES) {
  const lobes = new THREE.Path(); for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2, r = .74 + .13 * Math.cos(6 * a); lobes[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const face = new THREE.Shape(); face.absarc(0, 0, 2.05, 0, Math.PI * 2); face.holes.push(lobes);
  const head = new THREE.ExtrudeGeometry(face, { depth: .3, bevelEnabled: true, bevelSize: .12, bevelThickness: .12, bevelSegments: 3, curveSegments: 48 }).translate(0, 0, -.42); // top at z = 0
  const floor = new THREE.CylinderGeometry(2.6, 2.6, .1, 48).rotateX(Math.PI / 2), socket = new THREE.CircleGeometry(1.1, 32);
  return holes.map((h, i) => {
    const g = new THREE.Group(), top = h.outer - .06; g.name = `screw_${i + 1}`; g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), h.dir); g.rotateZ(i * 1.1); g.position.copy(h.p).addScaledVector(h.dir, top);
    const a = new THREE.Mesh(head, metal), b = new THREE.Mesh(floor, dark), c = new THREE.Mesh(socket, dark); a.name = 'head'; b.position.z = h.inner - top - .06; c.position.z = -.36; g.add(a, b, c); g.userData = { hole: h, top }; return g;
  });
}
