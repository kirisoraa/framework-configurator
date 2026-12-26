// cad/out/parts.{json,bin} -> public/model/laptop.glb, or with MODEL=12 or 16: cad/out/16 -> public/model/laptop16.glb. MODEL=cards: the expansion cards of all laptops -> public/model/cards.glb
import fs from 'node:fs';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { ShapeUtils, Vector2 } from 'three';
const MODEL = process.env.MODEL || '13', dir = MODEL === '13' ? 'cad/out' : `cad/out/${MODEL === 'cards' ? 16 : MODEL}`, out = MODEL === 'cards' ? 'public/model/cards.glb' : `public/model/laptop${MODEL === '13' ? '' : MODEL}.glb`;
const meta = JSON.parse(fs.readFileSync(`${dir}/parts.json`)), bin = fs.readFileSync(`${dir}/parts.bin`);
const ab = bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.length);
const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene('laptop');
function add(name, p, n, idx) {
  const map = new Map(), P = [], N = [], I = [];
  for (const i of idx) { let j = map.get(i); if (j === undefined) { j = map.size; map.set(i, j); P.push(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]); N.push(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]); } I.push(j); }
  const prim = doc.createPrimitive().setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(P)).setBuffer(buf)).setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(N)).setBuffer(buf)).setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(I)).setBuffer(buf));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim)));
}
/** Vertices are stored face by face; the face id block follows the same order. */
const read = m => ({ m, p: new Float32Array(ab, m.p, m.nv * 3), n: new Float32Array(ab, m.n, m.nv * 3), idx: new Uint32Array(ab, m.i, m.ni), f: new Uint16Array(ab, m.f, m.nv), x: (m.box[0] + m.box[1]) / 2, z: (m.box[4] + m.box[5]) / 2 });
/** Sorts the triangles of a part into groups. pick(face) returns the suffix of the group, '' for the part itself or null to drop the face. */
function split(name, { m, p, n, idx, f }, pick) {
  const groups = new Map(), of = m.faces.map(pick);
  for (let i = 0; i < idx.length; i += 3) { const k = of[f[idx[i]]]; if (k === null) continue; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(idx[i], idx[i + 1], idx[i + 2]); }
  for (const [k, l] of groups) add(name + k, p, n, l);
}
/** Keys are named by position, never by CAD order: <prefix>_<row>_<column> */
function keyboard(prefix, keys, row, count) {
  const rows = Array.from({ length: count }, () => []); for (const k of keys) rows[row(k)].push(k);
  rows.forEach((r, i) => { r.sort((a, b) => a.x - b.x || a.z - b.z); r.forEach((k, j) => add(`${prefix}_${i}_${j}`, k.p, k.n, k.idx)); }); console.log(prefix, 'keys per row', rows.map(r => r.length).join(' '));
}
// recessed icon, plus the side walls of the two grip ridges
const switchMark = f => (f.b[3] > .49 && f.b[3] < .51) || (f.b[2] < .01 && f.b[3] > .29) ? '_mark' : '';
({ 12: laptop12, 13: laptop13, 16: laptop16, cards })[MODEL]();

/** The cards are the same product in every laptop. The CAD of the Laptop 16 has them with ports that agree with the product photos; the ones in the other files are rougher.
 *  Each card is stored as it sits in a right-hand slot: outer face at x = 0, lower face at y = 0, middle at z = 0. */
function cards() {
  const KIND = { COV003: 'c', COV004: 'hdmi', COV005: 'msd', COV001: 'a', COV002: 'dp' };
  for (const m of meta) {
    const name = KIND[m.name.replace('EXPANSION_CARD_', '')]; if (!name) continue; const g = read(m), s = Math.sign(g.x), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    for (let i = 0; i < g.p.length; i++) { lo[i % 3] = Math.min(lo[i % 3], g.p[i]); hi[i % 3] = Math.max(hi[i % 3], g.p[i]); }
    // the CAD closes every port with a plane .7 mm behind the front. Without it the opening is a real one.
    const B = m.box, x = s > 0 ? B[1] : B[0], back = f => f.t === 'Plane' && Math.abs(f.b[0] - f.b[1]) < .01 && Math.abs(Math.abs(f.b[0] - x) - .7) < .05 && f.b[2] < -12, wall = f => f.b[4] > B[4] + 3 && f.b[5] < B[5] - 3 && Math.abs(f.b[0] - f.b[1]) < 2.1;
    const p = g.p.map((v, i) => i % 3 === 0 ? s * (v - (s > 0 ? hi[0] : lo[0])) : i % 3 === 1 ? v - lo[1] : s * (v - (lo[2] + hi[2]) / 2)), n = g.n.map((v, i) => i % 3 === 1 ? v : s * v);
    split(name, { ...g, p, n }, f => back(f) ? null : wall(f) ? '_port' : '');
  }
}


function laptop12() {
  const N = {
    A_PART: 'lid_cover', A_TPU: 'lid_edge', A_TPU001: 'lid_edge_rear', B_DOWN: 'lid_lower', B_PART: 'lid_frame', B_PART001: 'lid_tab_1', B_PART002: 'lid_tab_2', B_PART003: 'lid_tab_3', CAM_SH_BTN: 'lid_switch_cam', SPK_SH_BTN: 'lid_switch_mic', LOGO: 'lid_logo', PANEL: 'lid_glass',
    HC_L: 'cap_l', HC_R: 'cap_r', C_PART: 'base_deck', TP: 'base_touchpad', C_RB_L: 'base_notch_l', C_RB_R: 'base_notch_r', D_PART: 'base_bottom', D_TPU: 'base_edge', D_TPU001: 'base_edge_rear', REAR_WALL_L: 'base_wall_l', REAR_WALL_R: 'base_wall_r', MESH_L: 'base_mesh_l', MESH_R: 'base_mesh_r',
    F_RB_L: 'base_foot_l', F_RB_R: 'base_foot_r', R_RB_R: 'base_foot_rear', PWR_BTN: 'base_power', L_LED_LENS: 'base_led_l', R_LED_LENS: 'base_led_r', EX_BTN_L: 'base_release_l', EX_BTN_R: 'base_release_r',
  };
  const fins = { p: [], n: [], idx: [] };
  for (const m of meta) {
    const g = read(m), k = m.name.replace('SF_360_ID_D_', '');
    if (k.startsWith('FAKE_FIN')) { const o = fins.p.length / 3; fins.p.push(...g.p); fins.n.push(...g.n); for (const i of g.idx) fins.idx.push(i + o); continue; }
    if (!N[k]) { console.log('drop', m.name); continue; } add(N[k], g.p, g.n, g.idx);
  }
  add('base_fins', fins.p, fins.n, fins.idx); keycaps12();
}
/** The CAD of the Laptop 12 has the openings for the keys, but no keys. These caps fill them with an even gap. Openings: 16.56 mm wide, 19 mm apart, read from the CAD. */
function keycaps12() {
  const GAP = .3, TOP = -.12, LOW = -2.7, R = 1.6, F = .5, E = 134.28, W = 16.56, unit = (x, n) => Array.from({ length: n }, (_, i) => [x + 19 * i, x + 19 * i + W]), rows = [
    [14.74, 25.54, [[-E, -115.22], ...unit(-112.78, 12), [115.22, E]]], [27.98, 44.54, [[-E, -119.72], ...unit(-117.28, 12), [110.72, E]]], [46.98, 63.54, [[-E, -113.72], ...unit(-111.28, 12), [116.72, E]]],
    [65.98, 82.54, [[-E, -108.72], ...unit(-106.28, 11), [102.72, E]]], [84.98, 101.54, [[-E, -98.72], ...unit(-96.28, 10), [93.72, E]]], [103.98, 120.54, [[-E, -117.72], ...unit(-115.28, 3), [-58.28, 34.28], ...unit(36.72, 3), [93.72, 115.28], [93.72, 115.28], [117.72, E]]],
  ];
  let count = 0; rows.forEach(([z0, z1, xs], r) => xs.forEach(([a, b], c) => {
    let u = z0 + GAP, v = z1 - GAP; const x0 = a + GAP, x1 = b - GAP, mid = (z0 + z1) / 2; if (r === 5 && c === 8) v = mid - .2; if (r === 5 && c === 9) u = mid + .2;
    const poly = r === 3 && c === 12 ? [[x0, u], [116.72 + GAP, u], [116.72 + GAP, 63.7], [x1, 63.7], [x1, v], [x0, v]] : [[x0, u], [x1, u], [x1, v], [x0, v]]; // enter reaches up behind the backslash key, as on the real keyboard
    add(`key_${r}_${c}`, ...cap(poly, TOP, LOW, R, F)); count++;
  })); console.log('keycaps', count);
}
/** Solid with rounded corners and a rounded top edge. poly: corners in the xz plane, clockwise seen from above with z toward the viewer. Returns positions, normals, indices. */
function cap(poly, top, low, r, f) {
  const n = poly.length, line = []; // points on the outline of the top edge, each with its outward direction
  for (let i = 0; i < n; i++) {
    const [px, pz] = poly[(i + n - 1) % n], [x, z] = poly[i], [qx, qz] = poly[(i + 1) % n], l1 = Math.hypot(x - px, z - pz), l2 = Math.hypot(qx - x, qz - z), d1 = [(x - px) / l1, (z - pz) / l1], d2 = [(qx - x) / l2, (qz - z) / l2], turn = d1[0] * d2[1] - d1[1] * d2[0], R = turn > 0 ? Math.min(r, l1 / 2.2, l2 / 2.2) : f + .1;
    const n1 = [d1[1], -d1[0]], s = Math.sign(turn), cx = x - d1[0] * R - n1[0] * R * s, cz = z - d1[1] * R - n1[1] * R * s, a0 = Math.atan2(n1[1], n1[0]);
    for (let k = 0; k <= 8; k++) { const a = a0 + s * k / 8 * Math.PI / 2, o = [Math.cos(a), Math.sin(a)]; line.push([cx + o[0] * R * s, cz + o[1] * R * s, o[0], o[1]]); }
  }
  const P = [], N = [], I = [], m = line.length, ring = (inset, y, up) => { const at = P.length / 3; for (const [x, z, a, b] of line) { P.push(x - a * inset, y, z - b * inset); N.push(a * Math.sqrt(1 - up * up), up, b * Math.sqrt(1 - up * up)); } return at; };
  const rings = [ring(0, low, 0)]; for (let k = 0; k <= 5; k++) { const a = k / 5 * Math.PI / 2; rings.push(ring(f * (1 - Math.cos(a)), top - f + f * Math.sin(a), Math.sin(a))); }
  const face = (a, b, c) => { const v = i => P.slice(i * 3, i * 3 + 3), [A, B, C] = [a, b, c].map(v), e = B.map((x, i) => x - A[i]), g = C.map((x, i) => x - A[i]), q = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]], w = N.slice(a * 3, a * 3 + 3); if (Math.hypot(...q) < 1e-9) return; q[0] * w[0] + q[1] * w[1] + q[2] * w[2] > 0 ? I.push(a, b, c) : I.push(a, c, b); };
  for (let j = 0; j + 1 < rings.length; j++) for (let i = 0; i < m; i++) { const k = (i + 1) % m, a = rings[j], b = rings[j + 1]; face(a + i, a + k, b + k); face(a + i, b + k, b + i); }
  const last = rings.at(-1); for (const t of ShapeUtils.triangulateShape(line.map((_, i) => new Vector2(P[(last + i) * 3], P[(last + i) * 3 + 2])), [])) face(...t.map(i => i + last));
  return [P, N, I];
}

function laptop13() {
  const NAMES = {
    GFW_NB_ID_COVER_A: 'lid_cover', COVER_LOGO_1: 'lid_logo', BEZEL_1_1: 'lid_display', BEZEL_1_2: 'lid_panel', BEZEL_1_3: 'lid_bezel', BEZEL_HINGE_CAP_: 'lid_hinge_cap',
    BEZEL_ALS_LENS_1: 'lid_als', BEZEL_CAM_LENS_1: 'lid_cam', BEZEL_LED_1: 'lid_led', BEZEL_MIC_SWITCH: 'lid_switch_mic', BEZEL_CAM_SWITCH: 'lid_switch_cam', BEZEL_MIC_BRK_1: 'lid_brk_mic', BEZEL_CAM_BRK_1: 'lid_brk_cam',
    HINGE_PLATE_L_1: 'lid_hinge_l', HINGE_PLATE_R_1: 'lid_hinge_r', C_COVER_REFER_2: 'base_deck', C_COVER_REFER_3: 'base_touchpad', C_COVER_REFER_4: 'base_power', D_COVER_REFER_2: 'base_bottom',
    D_COVER_REFER_3: 'base_release_r', D_COVER_REFER_4: 'base_release_l', FRAME_REFER_1: 'base_frame', CARD_LED_LENS_2: 'base_led_r', CARD_LED_LENS_3: 'base_led_l',
  }; // FRAME_1 is a duplicate of FRAME_REFER_1 and is dropped
  const keys = [];
  for (const m of meta) {
    const g = read(m); if (m.name.includes('KEYBOARD_ANSI')) { keys.push(g); continue; }
    const k = Object.keys(NAMES).find(k => m.name.endsWith(k)), name = NAMES[k]; if (!k) { console.log('drop', m.name); continue; }
    if (name === 'base_bottom') { split(name, g, f => f.b[3] < -10.9 ? null : ''); split('base_feet', g, f => f.b[3] < -10.9 ? '' : null); } // rubber feet sit proud of the outer plane (y = -10.55) of the same solid
    else if (name.startsWith('lid_switch')) split(name, g, switchMark);
    else add(name, g.p, g.n, g.idx);
  }
  keyboard('key', keys, ({ z }) => z < 40 ? 0 : z < 60 ? 1 : z < 79 ? 2 : z < 98 ? 3 : z < 117 ? 4 : 5, 6);
}

function laptop16() {
  const N = {
    KBCAP: 'base_vent', LOGUP_CAP: 'base_shelf', POWERBTN: 'base_power_rim', POWERBTN001: 'base_power', LOGUP_FRONT: 'base_trim_l', LOGUP_FRONT001: 'base_trim_r', DDOOR: 'base_bottom', LOGUP_INNERCAP: 'base_hinge_1', LOGUP_INNERCAP001: 'base_hinge_2', SHELF_CAP_INNER: 'base_hinge_3', SHELF_CAP_INNER001: 'base_hinge_4', SHELF_CAP_OUTER: 'base_hinge_5', SHELF_CAP_OUTER001: 'base_hinge_6',
    EXC_BTN: 'base_release_r', EXC_BTN001: 'base_release_l', SIDELED_R: 'base_led_r', SIDELED_L: 'base_led_l', PULLTAPE: 'base_latch_l', PULLTAPE001: 'base_latch_r', UMA_FRONT_FOOT: 'base_feet',
    TP_PLATE: 'tp_plate', TPMYLAR: 'tp_pad', TP_SPACE_2: 'tp_space_a', TP_SPACE_001: 'tp_space_b', KB_FRAME: 'kb_frame', NUMKB_FRAME: 'num_frame', NUMKB_FRAME_RGB: 'macro_frame', UPPLATE: 'mod_a', UPPLATE001: 'mod_b',
    UMA_BOT_COVER: 'shell_grille', UMA_BOT_COVER001: 'shell_trim', UMA_CAP_DFM1118: 'shell_cap', UMA_REAR_FOOT_1123: 'shell_foot', UMA_IO_COVER: 'shell_io', MXM_TOP: 'gpu_top', MXM: 'gpu_body', MXM_BOT_COVER_1123: 'gpu_grille', MXM_REAR_FOOT_1123: 'gpu_foot',
    ACOVER: 'lid_cover', ANT_MYLAR: 'lid_antenna', BEZEL: 'lid_bezel', CAMERALENS: 'lid_cam', CAMERALENS001: 'lid_als', CAMERALENS002: 'lid_led', SWITH_PLATE: 'lid_brk_mic', SWITH_PLATE001: 'lid_brk_cam', SWITCH: 'lid_switch_cam', SWITCH001: 'lid_switch_mic', SCREEN_GLASS: 'lid_display', HINGECAP: 'lid_hinge_l', HINGECAP001: 'lid_hinge_r',
  };
  const FIXED = { GFW30_LOGO: 'lid_logo', ONE_PIECE_PLATE: 'one_plate', ONE_PIECE_PAD: 'one_pad' };
  const keys = [], num = [], macro = [];
  for (const m of meta) {
    const g = read(m); if (m.name.startsWith('FW_LOTUS_ID_KEYBOARD')) { keys.push(g); continue; } if (m.name.startsWith('FW_LOTUS_ID_NUMPAD_1')) { macro.push(g); continue; } if (m.name.startsWith('FW_LOTUS_ID_NUMPAD')) { num.push(g); continue; }
    const name = FIXED[m.name] || N[m.name.replace(/^IFW(70)?_ID_D_/, '')]; if (!name) { console.log('drop', m.name); continue; } // the _PC frames repeat the numpad and macropad frames
    if (name === 'base_vent') split(name, g, f => f.t === 'Plane' && f.b[3] < -.79 ? null : ''); // the underside is never visible
    else if (name.startsWith('lid_switch')) split(name, g, switchMark);
    else if (name === 'gpu_grille') split(name, g, f => Math.max(-f.b[0], f.b[1]) > 139.85 || f.b[5] > 74.9 ? '_trim' : ''); // one solid in the CAD, two finishes on the real part
    else add(name, g.p, g.n, g.idx);
  }
  const row = ({ m }) => { const z = m.box[4]; return z < 58 ? 0 : z < 78 ? 1 : z < 95 ? 2 : z < 116 ? 3 : z < 134 ? 4 : 5; }; // by the rear edge, because enter and plus are taller than their row
  keyboard('key', keys, k => k.z > 134 ? 5 : row(k), 6); keyboard('num', num, row, 6); keyboard('macro', macro, row, 6);
}
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
await doc.transform(weld(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 16, quantizeNormal: 12 }));
fs.mkdirSync('public/model', { recursive: true });
await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }).write(out, doc);
console.log(out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB');
