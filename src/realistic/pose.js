// Moves the lid, the hinge caps or the whole laptop inside the merged path tracing buffers. Only touched vertices, BVH nodes and texture rows are updated.
import * as THREE from 'three';
const STRIDE = 8; // 32-bit words per BVH node
export function poser(renderer, pt, shader, groups) {
  const gl = renderer.getContext(), geo = pt._generator.geometry, bvh = pt._generator.bvh, { position, normal, tangent } = geo.attributes, index = geo.index.array, tris = bvh._indirectBuffer, root = bvh._roots[0], f32 = new Float32Array(root), u32 = new Uint32Array(root), u16 = new Uint16Array(root), nodes = root.byteLength / 32;
  const order = [...pt._generator.staticGeometryGenerator._getMeshes()], start = new Map(); let at = 0; for (const m of order) { start.set(m, at); at += m.geometry.attributes.position.count; }
  const sets = groups.map(meshes => {
    const parts = meshes.map(m => ({ m, o: start.get(m), n: m.geometry.attributes.position.count })), lo = Math.min(...parts.map(p => p.o)), hi = Math.max(...parts.map(p => p.o + p.n)); if (hi - lo !== parts.reduce((a, p) => a + p.n, 0)) throw new Error('mesh ranges are not contiguous');
    const hit = new Uint8Array(nodes), list = []; // children follow their parent in the buffer, so walk backwards
    for (let i = nodes - 1; i >= 0; i--) { const w = i * STRIDE; if (u16[w * 2 + 15] === 0xFFFF) { for (let t = u32[w + 6], e = t + u16[w * 2 + 14]; t < e; t++) { const v = index[tris[t] * 3]; if (v >= lo && v < hi) hit[i] = 1; } } else if (hit[i + 1] || hit[i + u32[w + 6]]) hit[i] = 1; if (hit[i]) list.push(i); }
    return { parts, lo, hi, list: Uint32Array.from(list) };
  });
  const N3 = new THREE.Matrix3(), P = position.array, N = normal.array, T = tangent.array;
  function vertices({ parts }) {
    for (const { m, o, n } of parts) {
      const a = m.geometry.attributes, p = a.position.array, q = a.normal.array, r = a.tangent.array, e = m.matrixWorld.elements, k = N3.getNormalMatrix(m.matrixWorld).elements;
      for (let i = 0; i < n; i++) {
        const s = i * 3, d = (o + i) * 3; let x = p[s], y = p[s + 1], z = p[s + 2]; const w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
        P[d] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w; P[d + 1] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w; P[d + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
        x = q[s]; y = q[s + 1]; z = q[s + 2]; let X = k[0] * x + k[3] * y + k[6] * z, Y = k[1] * x + k[4] * y + k[7] * z, Z = k[2] * x + k[5] * y + k[8] * z, l = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); N[d] = X * l; N[d + 1] = Y * l; N[d + 2] = Z * l;
        const t = i * 4, u = (o + i) * 4; x = r[t]; y = r[t + 1]; z = r[t + 2]; X = e[0] * x + e[4] * y + e[8] * z; Y = e[1] * x + e[5] * y + e[9] * z; Z = e[2] * x + e[6] * y + e[10] * z; l = 1 / (Math.sqrt(X * X + Y * Y + Z * Z) || 1); T[u] = X * l; T[u + 1] = Y * l; T[u + 2] = Z * l;
      }
    }
  }
  const bounds = shader.bvh.bvhBounds.image, pos = shader.bvh.position.image, attr = shader.attributesArray.image;
  function refitNodes(list, rows) {
    const out = bounds.data, W = bounds.width;
    for (let j = 0; j < list.length; j++) {
      const i = list[j], w = i * STRIDE; let a = Infinity, b = Infinity, c = Infinity, d = -Infinity, e = -Infinity, f = -Infinity;
      if (u16[w * 2 + 15] === 0xFFFF) for (let t = u32[w + 6], z = t + u16[w * 2 + 14]; t < z; t++) for (let k = 0; k < 3; k++) { const v = index[tris[t] * 3 + k] * 3, X = P[v], Y = P[v + 1], Z = P[v + 2]; if (X < a) a = X; if (X > d) d = X; if (Y < b) b = Y; if (Y > e) e = Y; if (Z < c) c = Z; if (Z > f) f = Z; }
      else { const l = w + STRIDE, r = w + u32[w + 6] * STRIDE; a = Math.min(f32[l], f32[r]); b = Math.min(f32[l + 1], f32[r + 1]); c = Math.min(f32[l + 2], f32[r + 2]); d = Math.max(f32[l + 3], f32[r + 3]); e = Math.max(f32[l + 4], f32[r + 4]); f = Math.max(f32[l + 5], f32[r + 5]); }
      f32[w] = a; f32[w + 1] = b; f32[w + 2] = c; f32[w + 3] = d; f32[w + 4] = e; f32[w + 5] = f; const o = i * 8; out[o] = a; out[o + 1] = b; out[o + 2] = c; out[o + 4] = d; out[o + 5] = e; out[o + 6] = f; rows[(i * 2 / W) | 0] = 1;
    }
  }
  /** Uploads whole rows of an RGBA32F texture straight from its cpu copy. */
  function upload(tex, y0, y1, layer = -1) {
    const h = renderer.properties.get(tex).__webglTexture, { width: W, height: H, data } = tex.image, target = layer < 0 ? gl.TEXTURE_2D : gl.TEXTURE_2D_ARRAY; if (!h) { tex.needsUpdate = true; return; }
    renderer.state.bindTexture(target, h, gl.TEXTURE0); const o = ((layer < 0 ? 0 : layer * H) + y0) * W * 4;
    if (layer < 0) gl.texSubImage2D(target, 0, 0, y0, W, y1 - y0, gl.RGBA, gl.FLOAT, data, o); else gl.texSubImage3D(target, 0, 0, y0, layer, W, y1 - y0, 1, gl.RGBA, gl.FLOAT, data, o);
  }
  function apply(which) {
    const rows = new Uint8Array(bounds.height), S = renderer.state.pixelStorei ? renderer.state : gl; for (const [k, v] of [[gl.UNPACK_FLIP_Y_WEBGL, false], [gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false], [gl.UNPACK_ALIGNMENT, 4], [gl.UNPACK_ROW_LENGTH, 0], [gl.UNPACK_SKIP_ROWS, 0], [gl.UNPACK_SKIP_PIXELS, 0]]) S.pixelStorei(k, v);
    for (const s of which.map(i => sets[i])) {
      vertices(s); const { lo, hi } = s, A = attr.data, L = attr.width * attr.height * 4, Q = pos.data;
      for (let i = lo; i < hi; i++) { const a = i * 3, b = i * 4; Q[b] = P[a]; Q[b + 1] = P[a + 1]; Q[b + 2] = P[a + 2]; A[b] = N[a]; A[b + 1] = N[a + 1]; A[b + 2] = N[a + 2]; A[L + b] = T[b]; A[L + b + 1] = T[b + 1]; A[L + b + 2] = T[b + 2]; }
      upload(shader.bvh.position, Math.floor(lo / pos.width), Math.ceil(hi / pos.width)); for (const l of [0, 1]) upload(shader.attributesArray, Math.floor(lo / attr.width), Math.ceil(hi / attr.width), l);
    }
    for (const i of which) refitNodes(sets[i].list, rows); if (which.length > 1) for (const i of which) refitNodes(sets[i].list, rows); // shared ancestors need both sides done
    for (let y = 0; y < rows.length; y++) if (rows[y]) { let e = y + 1; while (e < rows.length && (rows[e] || rows[e + 1] || rows[e + 2])) e++; upload(shader.bvh.bvhBounds, y, Math.min(e, rows.length)); y = e; }
  }
  /** For tests: largest difference from a full rebuild of the merged buffers, and how far the node bounds are from a full refit (the first build pads them slightly). */
  function check() {
    const v = new THREE.Vector3(), n = new THREE.Matrix3(); let worst = 0; const cmp = (a, i, b) => { worst = Math.max(worst, Math.abs(a[i] - Math.fround(b.x)), Math.abs(a[i + 1] - Math.fround(b.y)), Math.abs(a[i + 2] - Math.fround(b.z))); };
    for (const m of order) { const o = start.get(m), a = m.geometry.attributes; n.getNormalMatrix(m.matrixWorld); for (let i = 0; i < a.position.count; i++) { cmp(P, (o + i) * 3, v.fromBufferAttribute(a.position, i).applyMatrix4(m.matrixWorld)); cmp(N, (o + i) * 3, v.fromBufferAttribute(a.normal, i).applyNormalMatrix(n)); cmp(T, (o + i) * 4, v.fromBufferAttribute(a.tangent, i).transformDirection(m.matrixWorld)); } }
    const before = f32.slice(); bvh.refit(); let slack = 0, outside = 0, tex = 0; for (let i = 0; i < nodes; i++) for (let k = 0; k < 6; k++) { const a = before[i * 8 + k], b = f32[i * 8 + k]; slack = Math.max(slack, Math.abs(a - b)); if (k < 3 ? a > b : a < b) outside++; if (bounds.data[i * 8 + k + (k > 2 ? 1 : 0)] !== a) tex++; }
    f32.set(before); return { worst, slack, outside, tex };
  }
  return { apply, check };
}
