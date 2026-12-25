// Loads a laptop model and holds the small shape helpers both laptops use. Millimetres.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { bytes } from './assets.js';
import { std } from './materials.js';
/** Meshes by name, and the keys of every keyboard as { r, c, id, mesh, x0, x1, z0, z1 }. */
export async function loadModel(file, material, prefixes = ['key']) {
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(await bytes(file), '');
  gltf.scene.updateMatrixWorld(true);
  const P = {}, boards = Object.fromEntries(prefixes.map(p => [p, []])), v = new THREE.Vector3(), nm = new THREE.Matrix3();
  gltf.scene.traverse(o => {
    if (!o.isMesh) return; const src = o.geometry, n = src.attributes.position.count, p = new Float32Array(n * 3), q = new Float32Array(n * 3); nm.getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(src.attributes.position, i).applyMatrix4(o.matrixWorld).toArray(p, i * 3); v.fromBufferAttribute(src.attributes.normal, i).applyMatrix3(nm).normalize().toArray(q, i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q, 3)); g.setIndex(src.index); g.computeBoundingBox();
    const name = o.name || o.parent.name, m = new THREE.Mesh(g, material); m.name = name; m.castShadow = m.receiveShadow = true; P[name] = m;
    const [kind, r, c] = name.split('_'); if (boards[kind] && c !== undefined) { const b = g.boundingBox; boards[kind].push({ r: +r, c: +c, id: `${r}_${c}`, mesh: m, x0: b.min.x, x1: b.max.x, z0: b.min.z, z1: b.max.z }); }
  });
  return { P, boards };
}
export const box = (parent, x, y, z, w, h, d, m, r = 0) => { const q = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.receiveShadow = true; parent.add(q); return q; };
export const cyl = (parent, x, y, z, r, h, m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), m); q.position.set(x, y, z); parent.add(q); return q; };
/** Same small random sequence for every load, so loose parts always land in the same places. */
export const sequence = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
/** What shows through a translucent expansion card: board, plug, port and small parts. b: box of the card, y: height of the board. */
export function cardParts(parent, b, y, rnd, { pcb, steel, dkSteel, black, gold }) {
  const g = new THREE.Group(), x = (b.min.x + b.max.x) / 2, z = (b.min.z + b.max.z) / 2, o = Math.sign(x); parent.add(g);
  box(g, x - o * 1, y, z, 23, .7, 17, pcb, .2); box(g, x + o * 9.6, y - .15, z, 8, 1.6, 8.4, steel, .4); box(g, x - o * 11.5, y - .1, z, 5, 1.2, 8, steel, .4); box(g, x - o * 1, y + 2.6, z, 27, .5, 27, std('#8f9291', .7));
  for (const s of [-1, 1]) { box(g, x, y + .6, z + s * 11.5, 24, 1, 1, dkSteel, .2); cyl(g, x + o * 8, y - .1, z + s * 7, 1.1, .8, steel); cyl(g, x - o * 12, y - .1, z + s * 10, 1.4, .8, steel); }
  for (let k = 0; k < 16; k++) box(g, x + (rnd() - .55) * 17, y - .5, z + (rnd() - .5) * 13, .7 + rnd() * 3, .5, .7 + rnd() * 2.4, [black, black, gold, dkSteel][rnd() * 4 | 0]);
  return g;
}
