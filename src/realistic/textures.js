// Tiling surface maps and small image helpers. Everything is made in code.
import * as THREE from 'three';
import { bytes } from '../assets.js';
export function random(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function blur(f, N, r) { // wrapping, three box passes
  const t = new Float32Array(N * N), w = 2 * r + 1; for (let k = 0; k < 3; k++) for (const [s, u] of [[1, N], [N, 1]]) { for (let y = 0; y < N; y++) { let a = 0; for (let x = -r; x <= r; x++) a += f[y * u + ((x + N) % N) * s]; for (let x = 0; x < N; x++) { t[y * u + x * s] = a / w; a += f[y * u + ((x + r + 1) % N) * s] - f[y * u + ((x - r + N) % N) * s]; } } f.set(t); }
  let m = 0, v = 0; for (const q of f) m += q; m /= f.length; for (const q of f) v += (q - m) ** 2; v = Math.sqrt(v / f.length) || 1; for (let i = 0; i < f.length; i++) f[i] = (f[i] - m) / v; return f;
}
const noise = (N, r, rnd) => { const f = new Float32Array(N * N); for (let i = 0; i < f.length; i++) f[i] = rnd() - .5; return blur(f, N, r); };
function data(px, N) { const t = new THREE.DataTexture(px, N, N, THREE.RGBAFormat, THREE.UnsignedByteType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }
/** Normal map from a height field in mm; mm is the size of one tile. */
function normals(h, N, mm) {
  const px = new Uint8Array(N * N * 4), k = N / mm / 2; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]) * k, dy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * k, l = 1 / Math.hypot(dx, dy, 1), i = (y * N + x) * 4; px[i] = (-dx * l * .5 + .5) * 255; px[i + 1] = (-dy * l * .5 + .5) * 255; px[i + 2] = (l * .5 + .5) * 255; px[i + 3] = 255; } return data(px, N);
}
/** Bead-blasted, anodized surface: shallow pits about 0.03 to 0.08 mm wide. */
export function blasted(N, mm) {
  const a = noise(N, 1, random(3)), b = noise(N, 2, random(5)), c = noise(N, 24, random(9)), h = new Float32Array(N * N), px = new Uint8Array(N * N * 4);
  for (let i = 0; i < h.length; i++) { h[i] = (a[i] * .7 + b[i] * .9) * .00045; const r = Math.max(0, Math.min(255, 205 + a[i] * 12 + b[i] * 10 + c[i] * 1.5)); px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = r; px[i * 4 + 3] = 255; }
  return { normal: normals(h, N, mm), rough: data(px, N) };
}
/** Molded pebble of the hinge strip: irregular soft cells of about 0.12 to 0.3 mm. */
export function pebble(N, mm) {
  const rnd = random(11), G = 62, s = N / G, X = [], Y = [], Z = [], h = new Float32Array(N * N); for (let i = 0; i < G * G; i++) { X.push(rnd()); Y.push(rnd()); Z.push(.35 + rnd() * .65); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / s, v = y / s, i = u | 0, j = v | 0; let t = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) { const k = ((j + b + G) % G) * G + (i + a + G) % G, d = Math.hypot(i + a + X[k] - u, j + b + Y[k] - v); t = Math.max(t, Z[k] * Math.max(0, 1 - d * d / 1.1)); } h[y * N + x] = t; }
  const n = noise(N, 3, random(17)); let m = blur(h.slice(), N, 1); for (let i = 0; i < h.length; i++) h[i] = m[i] * .0085 + n[i] * .0022; return normals(h, N, mm);
}
/** createImageBitmap can flip while decoding, but not every browser honours the option. */
let flips = null;
const canFlip = () => flips ??= (async () => { try { const c = document.createElement('canvas'); c.width = 1; c.height = 2; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#f00'; g.fillRect(0, 0, 1, 1); const b = await createImageBitmap(await new Promise(r => c.toBlob(r)), { imageOrientation: 'flipY', colorSpaceConversion: 'none' }); g.clearRect(0, 0, 1, 2); g.drawImage(b, 0, 0); return g.getImageData(0, 1, 1, 1).data[0] > 200; } catch { return false; } })();
export async function image(path, srgb) {
  const blob = new Blob([await bytes(path)], { type: 'image/jpeg' }); let t;
  if (await canFlip()) { t = new THREE.Texture(await createImageBitmap(blob, { imageOrientation: 'flipY', colorSpaceConversion: 'none' })); t.flipY = false; }
  else { const e = new Image(), url = URL.createObjectURL(blob); e.src = url; await e.decode(); URL.revokeObjectURL(url); t = new THREE.Texture(e); t.flipY = true; }
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
