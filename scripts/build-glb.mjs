// cad/out/parts.{json,bin} -> public/model/laptop.glb, or with MODEL=16: cad/out/16 -> public/model/laptop16.glb
import fs from 'node:fs';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
const MODEL = process.env.MODEL || '13', dir = MODEL === '13' ? 'cad/out' : `cad/out/${MODEL}`, out = `public/model/laptop${MODEL === '13' ? '' : MODEL}.glb`;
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
({ 13: laptop13, 16: laptop16 })[MODEL]();

function laptop13() {
  const NAMES = {
    GFW_NB_ID_COVER_A: 'lid_cover', COVER_LOGO_1: 'lid_logo', BEZEL_1_1: 'lid_display', BEZEL_1_2: 'lid_panel', BEZEL_1_3: 'lid_bezel', BEZEL_HINGE_CAP_: 'lid_hinge_cap',
    BEZEL_ALS_LENS_1: 'lid_als', BEZEL_CAM_LENS_1: 'lid_cam', BEZEL_LED_1: 'lid_led', BEZEL_MIC_SWITCH: 'lid_switch_mic', BEZEL_CAM_SWITCH: 'lid_switch_cam', BEZEL_MIC_BRK_1: 'lid_brk_mic', BEZEL_CAM_BRK_1: 'lid_brk_cam',
    HINGE_PLATE_L_1: 'lid_hinge_l', HINGE_PLATE_R_1: 'lid_hinge_r', C_COVER_REFER_2: 'base_deck', C_COVER_REFER_3: 'base_touchpad', C_COVER_REFER_4: 'base_power', D_COVER_REFER_2: 'base_bottom',
    D_COVER_REFER_3: 'base_release_r', D_COVER_REFER_4: 'base_release_l', FRAME_REFER_1: 'base_frame', HDMI_CARD_1: 'card_1', USBA_CARD_1: 'card_2', USBC_CARD_1: 'card_3', SD_CARD_1: 'card_4', CARD_LED_LENS_2: 'base_led_r', CARD_LED_LENS_3: 'base_led_l',
  }; // FRAME_1 is a duplicate of FRAME_REFER_1 and is dropped
  const keys = [];
  for (const m of meta) {
    const g = read(m); if (m.name.includes('KEYBOARD_ANSI')) { keys.push(g); continue; }
    const k = Object.keys(NAMES).find(k => m.name.endsWith(k)), name = NAMES[k]; if (!k) { console.log('drop', m.name); continue; }
    if (name === 'base_bottom') { split(name, g, f => f.b[3] < -10.9 ? null : ''); split('base_feet', g, f => f.b[3] < -10.9 ? '' : null); } // rubber feet sit proud of the outer plane (y = -10.55) of the same solid
    else if (name.startsWith('lid_switch')) split(name, g, switchMark);
    else if (/^card_[124]$/.test(name)) { const B = m.box; split(name, g, f => f.b[2] > B[2] + .2 && f.b[3] < B[3] - .2 && f.b[4] > B[4] + 3 && f.b[5] < B[5] - 3 ? '_port' : ''); } // faces that never reach the outer envelope belong to the port opening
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
  const FIXED = { GFW30_LOGO: 'lid_logo', ONE_PIECE_PLATE: 'one_plate', ONE_PIECE_PAD: 'one_pad', EXPANSION_CARD_COV003: 'card_1', EXPANSION_CARD_COV004: 'card_2', EXPANSION_CARD_COV005: 'card_3', EXPANSION_CARD_COV1: 'card_4', EXPANSION_CARD_COV001: 'card_5', EXPANSION_CARD_COV002: 'card_6' };
  const keys = [], num = [], macro = [];
  for (const m of meta) {
    const g = read(m); if (m.name.startsWith('FW_LOTUS_ID_KEYBOARD')) { keys.push(g); continue; } if (m.name.startsWith('FW_LOTUS_ID_NUMPAD_1')) { macro.push(g); continue; } if (m.name.startsWith('FW_LOTUS_ID_NUMPAD')) { num.push(g); continue; }
    const name = FIXED[m.name] || N[m.name.replace(/^IFW(70)?_ID_D_/, '')]; if (!name) { console.log('drop', m.name); continue; } // the _PC frames repeat the numpad and macropad frames
    if (name === 'base_vent') split(name, g, f => f.t === 'Plane' && f.b[3] < -.79 ? null : ''); // the underside is never visible
    else if (name.startsWith('lid_switch')) split(name, g, switchMark);
    else if (name.startsWith('card_')) { // the CAD closes every port with a plane .7 mm behind the front. Without it the opening is a real one.
      const B = m.box, side = Math.sign(g.x), x = side > 0 ? B[1] : B[0], back = f => f.t === 'Plane' && Math.abs(f.b[0] - f.b[1]) < .01 && Math.abs(Math.abs(f.b[0] - x) - .7) < .05 && f.b[2] < -12;
      split(name, g, f => back(f) ? null : f.b[4] > B[4] + 3 && f.b[5] < B[5] - 3 && Math.abs(f.b[0] - f.b[1]) < 2.1 ? '_port' : ''); }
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
