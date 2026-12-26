// Loads a laptop model and holds the small shape helpers both laptops use. Millimetres.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { bytes } from './assets.js';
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
