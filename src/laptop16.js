// The Framework Laptop 16: model, materials and everything that is not in the CAD. Millimetres, closed-lid coordinates, y up, z toward the user.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BEZEL16, KEYBOARD16, MODULE, METAL, CARD } from './options.js';
import { LAYOUT, NUMPAD, field, drawLegends, drawSwitches, drawGaps, drawHalo, drawWallpaper, rainbow } from './keyboard.js';
import { POWER, drawSpill, drawMark, markDistance, MARK, markSurface } from './details.js';
import { materials, std, relief } from './materials.js';
import { loadModel, box, cyl, sequence, cardParts } from './parts.js';

export const HINGE = [0, 1, 4.1]; // shaft holes (r 1.5 mm) in the hinge end caps
export const MARK16 = { y: 5.1, z: 12, up: [0, -1], mid: 5.9, left: -174.6, width: 28.2 }; // flat top of the left end cap, measured in two official photos
const STEP = 34.025, FAR = 283.36; // width of one slot, and from the outer slot on one side to the inner slot on the other
/** Sideways shift of every module for an arrangement, relative to where the CAD has it. */
export function arrange(s) {
  return { kb: { left: 0, center: STEP, right: 2 * STEP }[s.position], wide: s.position === 'right' ? -FAR : 0, mod: [s.position === 'left' ? FAR : 0, s.position === 'right' ? -FAR : 0],
    tp: { left: -STEP, center: 0, right: STEP }[s.pad], ta: s.pad === 'left' ? FAR : 0, tb: s.pad === 'right' ? -FAR : 0 };
}
export const LED = { cols: 9, rows: 34, pitch: 3.36, z: 101.24 };
/** Which LEDs are lit: a zigzag from edge to edge, as in the Guardian's photo of the real module. */
export const ledOn = (r, c) => { const t = r % 16; return c === (t < 8 ? t : 16 - t); };

export async function laptop16({ tex, small, maxT }) {
  const surface = markSurface({ ...MARK16, cells: 4.6, depth: .4, floor: .55 });
  const { grain, finish, amb, markMap, markOn } = materials({ id: '16', rim: 'max(smoothstep(176.4,177.9,abs(vO.x)),smoothstep(268.2,269.6,vO.z))', strip: surface });
  const steel = std('#c9c8c4', .32, 1), dkSteel = std('#8d8e8f', .4, 1), black = std('#0c0d0e', .6), soft = std('#17181a', .85), pcb = std('#1b2420', .55), gold = std('#c79a4a', .35, 1);
  const plastic = grain(std('#2b2c2e', .56), 9, .16), frameM = grain(std('#1c1d1f', .5), 14, .07), foot = std('#a0a2a3', .8), footF = std('#9a9c9d', .8), lens = new THREE.MeshPhysicalMaterial({ color: '#050507', roughness: .08, clearcoat: 1 }), ledM = std('#d8d8d4', .4);
  const alu = finish(METAL.silver, 'metal'), mag = grain(std('#d2d1cf', .47, 1), 13, .13), trimM = grain(std('#7c7f82', .55, .35), 13, .09), padM = grain(std('#cbcac8', .34, 1), 16, .05);
  // --- model
  const { P, boards } = await loadModel('model/laptop16.glb', black, ['key', 'num', 'macro']);
  await document.fonts.load('400 20px Inter');
  const root = new THREE.Group(), lid = new THREE.Group(), base = new THREE.Group(), lidIn = new THREE.Group(); root.add(base, lid); lid.position.set(...HINGE); lidIn.position.set(0, -HINGE[1], -HINGE[2]); lid.add(lidIn);
  const G = {}; for (const n of ['kb', 'num', 'macro', 'mod0', 'mod1', 'led0', 'led1', 'tp', 'ta', 'tb', 'one', 'shell', 'gpu']) { G[n] = new THREE.Group(); G[n].name = n; base.add(G[n]); }
  const HOME = { key: G.kb, kb: G.kb, num: G.num, macro: G.macro, one: G.one, shell: G.shell, gpu: G.gpu, lid: lidIn };
  const NAMED = { mod_a: G.mod0, mod_b: G.mod1, tp_plate: G.tp, tp_pad: G.tp, tp_space_a: G.ta, tp_space_b: G.tb };
  for (const [n, m] of Object.entries(P)) (NAMED[n] || HOME[n.split('_')[0]] || base).add(m);
  const mat = (o, ...n) => n.forEach(x => P[x] && (P[x].material = o));
  mat(plastic, 'base_vent', 'base_shelf', 'base_trim_l', 'base_trim_r', 'base_power', 'shell_io', 'gpu_body', 'lid_hinge_l', 'lid_hinge_r', ...[1, 2, 3, 4, 5, 6].map(i => `base_hinge_${i}`)); mat(frameM, 'kb_frame', 'num_frame', 'macro_frame');
  mat(finish({ color: '#2a2b2d' }, 'strip'), 'shell_cap', 'gpu_top'); mat(alu, 'lid_cover', 'tp_plate', 'tp_space_a', 'tp_space_b', 'one_plate'); mat(padM, 'tp_pad', 'one_pad'); mat(mag, 'base_bottom', 'base_release_l', 'base_release_r', 'base_latch_l', 'base_latch_r', 'shell_grille', 'gpu_grille'); mat(trimM, 'shell_trim', 'gpu_grille_trim');
  mat(foot, 'shell_foot', 'gpu_foot'); mat(footF, 'base_feet'); mat(lens, 'lid_cam', 'lid_als'); mat(std('#4a4c4e', .5), 'lid_led'); mat(ledM, 'base_led_l', 'base_led_r'); mat(std('#8c8d8d', .6), 'lid_antenna'); mat(new THREE.MeshPhysicalMaterial({ color: '#08090a', roughness: .1, specularIntensity: .55 }), 'lid_logo');
  // --- power button: the CAD has the light ring as its own part
  const ringM = std('#a9abad', .45, 0, { emissive: '#f6f8ff', emissiveIntensity: 0 }); mat(ringM, 'base_power_rim'); const pb = P.base_power_rim.geometry.boundingBox, px = (pb.min.x + pb.max.x) / 2, pz = (pb.min.z + pb.max.z) / 2, ps = (pb.max.x - pb.min.x) / 2 / POWER.half, half = ps * (POWER.half + POWER.spill);
  const spillM = new THREE.MeshBasicMaterial({ map: tex(drawSpill()), color: '#eef2ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .1 }), spill = new THREE.Mesh(new THREE.PlaneGeometry(2 * half, 2 * half).rotateX(-Math.PI / 2), spillM); spill.position.set(px, .02, pz); base.add(spill);
  // --- webcam bar. As on the 13, the CAD has both switches at the wrong end of their openings: the photos show the black slot next to the camera.
  for (const [n, s] of [['mic', -1], ['cam', 1]]) P[`lid_switch_${n}`].position.x = P[`lid_switch_${n}_mark`].position.x = s * 1.3;
  { const b = P.lid_cam.geometry.boundingBox, z = (b.min.z + b.max.z) / 2, y = b.min.y; cyl(lidIn, 0, y, z, 2.1, .04, std('#26282b', .3, .8)); cyl(lidIn, 0, y - .02, z, 1.6, .04, lens); cyl(lidIn, 0, y - .04, z, .7, .03, std('#1b2a4a', .1, .5)); }
  // --- dark insides: behind the display, under the input deck and behind the vents
  const back = [box(lidIn, 0, 2.3, 143, 345, 1.6, 248, black), box(lidIn, 0, 1.75, 263.7, 90, .2, 5, black)];
  box(base, 0, -7.2, 129, 278, 9.2, 222, black); box(base, 0, -6.5, 16.9, 354.4, 10.6, 4, black); // the second one closes the seam to the bay
  // air ducts behind the side vents: closed all around, with the fins of the heatsink inside
  const fins = mergeGeometries(Array.from({ length: 45 }, (_, i) => new THREE.BoxGeometry(11, 9, .22).translate(0, -7.3, 19.6 + i * 1.32))), finM = std('#3b3c3d', .5, .6);
  for (const s of [-1, 1]) {
    box(base, s * 158, -4.2, 131, 34, 3.6, 100, black); box(base, s * 151, -7.2, 49, 24, 9.4, 64, black); box(base, s * 157.3, -2.35, 49, 36.8, .7, 64.6, black); box(base, s * 157.3, -7.2, 80.9, 36.8, 9.4, .9, black);
    box(base, s * 160.1, -6.4, 14.1, 34, 10.8, 1.8, black); // gasket between the side wall and the bay
    const q = new THREE.Mesh(fins, finM); q.position.x = s * 168.6; q.receiveShadow = true; base.add(q);
    box(base, s * 158.7, -2.27, 44.1, 34, .6, 3, black); box(base, s * 128.5, -4.5, 7, 26.4, 1.6, 14, black); box(base, s * 159, -3, 14.6, 34, 1, 3, black);
  }
  box(G.gpu, 0, -8, -4, 344, 13, 27, black); for (const s of [-1, 1]) for (let i = 0; i < 30; i++) box(G.gpu, s * (62 + i * 2.6), -8, -18.4, .4, 10, 1.4, dkSteel);
  // --- parts seen through the translucent bezel, estimated from photos of the display without it
  const inner = new THREE.Group(), rnd = sequence(7); lidIn.add(inner);
  const tray = std('#2a2c2e', .6), tape = std('#1c1d1f', .55), foam = std('#0b0c0d', .9), magnet = std('#6d6e6f', .4, .4), plate = std('#4b4d4f', .5, .5); // nearly black in the photos
  for (const s of [-1, 1]) { const q = cyl(lidIn, s * 128.5, 1, 4.1, 2.6, 23.4, plate); q.rotation.z = Math.PI / 2; box(lidIn, s * 128.5, 1.9, 9, 22.6, 1.4, 9, plate, .3); } // hinge shaft and bracket
  box(inner, 0, 1.6, 263.6, 344, .2, 9.6, tray); box(inner, 0, 1.6, 28, 344, .2, 24, tape); for (const s of [-1, 1]) box(inner, s * 175, 1.6, 146, 4.4, .2, 240, tray);
  for (const s of [-1, 1]) {
    for (const [x, w, m] of [[160, 22, magnet], [139, 9, foam], [122, 16, magnet], [101, 12, plate], [84, 14, magnet], [62, 18, foam]]) box(inner, s * x, 1.25, 263.8, w, .5, 5, m, .2); cyl(inner, s * 168, .95, 263.8, 1.7, .3, gold); cyl(inner, s * 50, 1.1, 263.6, 2.4, .5, dkSteel);
    for (const [z, l, m] of [[244, 14, magnet], [222, 18, foam], [198, 12, magnet], [172, 22, foam], [147, 12, magnet], [120, 24, plate], [94, 12, magnet], [68, 18, foam], [46, 10, magnet]]) box(inner, s * 175.2, 1.25, z, 2.8, .5, l, m, .2);
    box(inner, s * 128, 1.15, 25, 30, .5, 15, plate, .2); box(inner, s * 128, .85, 30, 22, .3, 6, magnet, .2); for (const o of [-10, 10]) cyl(inner, s * 128 + o, .8, 21, 1.9, .3, steel); box(inner, s * 88, 1.2, 27, 26, .4, 9, foam, .2); box(inner, s * 162, 1.2, 25, 14, .4, 12, magnet, .2); box(inner, s * 52, 1.2, 25, 18, .4, 5, magnet, .2);
  }
  box(inner, 0, 1.35, 263.6, 88, .4, 6.4, pcb, .15); for (let i = 0; i < 70; i++) { const x = (rnd() - .5) * 84; if (Math.abs(x) < 5.5) continue; box(inner, x, 1.05, 261.2 + rnd() * 5, .6 + rnd() * 2.2, .3, .5 + rnd() * 1.4, [steel, black, gold, black, dkSteel][rnd() * 5 | 0]); }
  box(inner, 0, 1.3, 34, 210, .3, 6, pcb, .1); for (let i = 0; i < 90; i++) box(inner, (rnd() - .5) * 200, 1.05, 32 + rnd() * 4.5, .8 + rnd() * 3, .3, .6 + rnd() * 1.6, [black, plate, gold, black][rnd() * 4 | 0]);
  // --- expansion cards: board inside, and a real opening behind every port. Place and size of the openings come from the CAD.
  const names = [1, 2, 3, 4, 5, 6].map(i => `card_${i}`), cardIn = names.map(n => cardParts(base, P[n].geometry.boundingBox, -9.6, rnd, { pcb, steel, dkSteel, black, gold })), portM = std('#1a1b1c', .5), innerM = std('#0a0a0b', .7);
  /** Openings as polygons in [z, y], as shares of the half size: metal shell set back a little, dark inside, and the tongue. */
  const shellM = std('#8f9194', .42, 1), SHELL = { a: [[-1, -1], [1, -1], [1, 1], [-1, 1]], hdmi: [[-1, 1], [1, 1], [1, -.2], [.72, -.45], [.66, -1], [-.66, -1], [-.72, -.45], [-1, -.2]], dp: [[-1, 1], [1, 1], [1, -.35], [.8, -1], [-1, -1]] };
  function port(card, b, kind) {
    const s = Math.sign(card.max.x + card.min.x), x = s > 0 ? card.max.x : card.min.x, z = (b.min.z + b.max.z) / 2, y = (b.min.y + b.max.y) / 2, w = b.max.z - b.min.z, h = b.max.y - b.min.y, open = s > 0 ? 0 : 1;
    const g = new THREE.BoxGeometry(9, h + .3, w + .3), keep = []; for (let f = 0; f < 6; f++) if (f !== open) for (let i = 0; i < 6; i += 3) { const [p, q, r] = g.index.array.slice(f * 6 + i, f * 6 + i + 3); keep.push(p, r, q); } // starts behind the .7 mm front wall
    g.setIndex(keep); const n = g.attributes.normal.array; for (let i = 0; i < n.length; i++) n[i] *= -1; const hole = new THREE.Mesh(g, innerM); hole.position.set(x - s * 5.2, y, z); hole.receiveShadow = true; base.add(hole);
    const tongue = (w, h, d, dy = 0) => box(base, x - s * (d + 3.5), y + dy, z, 7, h, w, portM, .12);
    if (kind === 'c') tongue(6.6, .75, 1.6); if (kind === 'hdmi') tongue(10.6, .9, 1.8, .7); if (kind === 'dp') tongue(12.4, 1, 1.8, .85); if (kind === 'a') tongue(11.2, 1.7, 1.3, .85);
    if (!SHELL[kind]) return; const poly = (Type, k) => { const q = new Type(), u = w / 2 - k, v = h / 2 - k; SHELL[kind].forEach(([a, c], i) => q[i ? 'lineTo' : 'moveTo'](-s * a * u, c * v)); q.closePath(); return q; }, shape = poly(THREE.Shape, .12); shape.holes.push(poly(THREE.Path, .42));
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 7, bevelEnabled: false }).rotateY(Math.PI / 2), shellM); m.position.set(s > 0 ? x - 7.35 : x + .35, y, z); m.receiveShadow = true; base.add(m);
  }
  for (const [n, kind] of [['card_1', 'c'], ['card_2', 'hdmi'], ['card_3', 'sd'], ['card_4', 'c'], ['card_5', 'a'], ['card_6', 'dp']]) port(P[n].geometry.boundingBox, P[`${n}_port`].geometry.boundingBox, kind);
  // --- LED matrix: 9 x 34 LEDs on a dark board under a clear cover
  const boardM = std('#17181d', .5, 0, { map: tex(ledBoard()) }), coverM = new THREE.MeshPhysicalMaterial({ color: '#aeb4c4', roughness: .06, transparent: true, opacity: .1, clearcoat: 1, depthWrite: false }), edgeM = new THREE.MeshPhysicalMaterial({ color: '#9aa0ae', roughness: .15, transparent: true, opacity: .55, depthWrite: false }), chipM = std('#d9b13a', .42), padsM = std('#dedbd2', .4, .3), litM = std('#f4e7c0', .4, 0, { emissive: '#f3f5ff', emissiveIntensity: 0 });
  const chips = { chip: [], pad: [], lit: [] };
  for (let r = 0; r < LED.rows; r++) for (let c = 0; c < LED.cols; c++) { const put = (k, w, o) => chips[k].push(new THREE.BoxGeometry(w, .3, .78).translate(o, 0, 0).rotateY(.66).translate((c - 4) * LED.pitch, -1.47, LED.z + (r - 16.5) * LED.pitch)); put(ledOn(r, c) ? 'lit' : 'chip', 1, 0); put('pad', .24, -.63); put('pad', .24, .63); }
  const ledGeo = Object.fromEntries(Object.entries(chips).map(([k, l]) => [k, mergeGeometries(l)]));
  for (const [g, x] of [[G.led0, -158.6925], [G.led1, 158.6925]]) {
    const add = (geo, m) => { const q = new THREE.Mesh(geo, m); q.position.x = x; q.receiveShadow = true; g.add(q); return q; }, clear = (w, h, d, dx, y, z, m) => { add(new THREE.BoxGeometry(w, h, d).translate(dx, y, z), m).name = 'led_cover'; };
    add(new THREE.PlaneGeometry(33.4, 114).rotateX(-Math.PI / 2).translate(0, -1.62, LED.z), boardM); add(ledGeo.chip, chipM); add(ledGeo.pad, padsM); add(ledGeo.lit, litM);
    clear(33.7, .3, 114.1, 0, -1, LED.z, coverM); for (const s of [-1, 1]) { clear(.55, .95, 114.1, s * 16.6, -1.36, LED.z, edgeM); clear(32.6, .95, .55, 0, -1.36, LED.z + s * 56.8, edgeM); }
  }
  // --- keyboard layers. Legends lie on the keys themselves, which are slightly hollow.
  boards.num.forEach(k => { k.pad = true; });
  const px16 = Math.min(maxT, small ? 4096 : 6144), sheets = [];
  /** Top faces of the keys, lifted a little, with uv over the whole key field. */
  function tops(keys, f, lift = .014) {
    return mergeGeometries(keys.map(({ mesh: { geometry: g } }) => {
      const p = g.attributes.position, n = g.attributes.normal, map = new Map(), V = [], N = [], U = [], I = [];
      for (let i = 0; i < g.index.count; i += 3) { const t = [0, 1, 2].map(k => g.index.getX(i + k)); if (!t.every(j => n.getY(j) > .8)) continue; for (const j of t) { if (!map.has(j)) { map.set(j, map.size); V.push(p.getX(j), p.getY(j) + lift, p.getZ(j)); N.push(n.getX(j), n.getY(j), n.getZ(j)); U.push((p.getX(j) - f.x0) / (f.x1 - f.x0), 1 - (p.getZ(j) - f.z0) / (f.z1 - f.z0)); } I.push(map.get(j)); } }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); return q;
    }));
  }
  const wave = c => tex(rainbow(c)), dim = { emissive: '#fff', emissiveIntensity: 0 };
  function board(group, keys, layout) {
    const f = field(keys), w = f.x1 - f.x0, k = w / 289, size = (px, min) => Math.round(px * Math.max(k, min)), sheet = (y, m) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, f.z1 - f.z0).rotateX(-Math.PI / 2), m); q.position.set((f.x0 + f.x1) / 2, y, (f.z0 + f.z1) / 2); group.add(q); return q; };
    const lc = layout && drawLegends(keys, size(px16, .4), layout), lt = lc && tex(lc), gaps = drawGaps(keys, 1024), lit = drawSwitches(keys, size(2048, .5), true), hal = drawHalo(keys, size(2048, .5)), white = { gap: tex(gaps), lit: tex(lit), halo: tex(hal), legend: lt }; let color = null;
    const legendM = lc && std('#eceded', .6, 0, { map: lt, transparent: true, depthWrite: false, emissive: '#e4ecff', emissiveMap: lt, emissiveIntensity: 0 });
    const swM = std('#c9c9c9', .5, 0, { map: tex(drawSwitches(keys, size(4096, .5))), ...dim, emissiveMap: white.lit }), gapM = std('#0a0a0b', .8, 0, { ...dim, emissiveMap: white.gap }), haloM = new THREE.MeshBasicMaterial({ map: white.halo, color: '#c9d8ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 });
    const legends = lc && new THREE.Mesh(tops(keys, f), legendM); if (legends) { legends.receiveShadow = true; group.add(legends); } const under = sheet(-1.25, gapM), halo = sheet(-.835, haloM);
    function set(K, s) {
      const dark = s.light === 'night', bl = s.backlight, rgb = !!K.rgb; if (rgb) color ??= { gap: wave(gaps), lit: wave(lit), halo: wave(hal), legend: lc && wave(lc) }; const M = rgb ? color : white, tint = rgb ? '#ffffff' : '#e4ecff';
      for (const q of keys) { q.mesh.material = finish(K, 'key'); q.mesh.castShadow = !K.clear; } under.material = K.clear ? swM : gapM;
      if (legends) { legends.visible = !!K.legends; legendM.emissiveMap = M.legend; legendM.emissive.set(tint); legendM.emissiveIntensity = bl ? (dark ? 1.6 : rgb ? 1 : .6) : 0; }
      gapM.emissiveMap = M.gap; swM.emissiveMap = M.lit; haloM.map = M.halo; gapM.emissive.set(tint); swM.emissive.set(tint); haloM.color.set(rgb ? '#ffffff' : '#c9d8ff');
      gapM.emissiveIntensity = bl ? (dark ? .7 : .5) : 0; swM.emissiveIntensity = bl ? (dark ? 2.1 : 1.1) : 0; haloM.opacity = bl ? (dark ? (K.clear ? .5 : .16) : (K.clear ? .25 : .08)) : 0; halo.visible = bl;
    }
    const b = { group, keys, f, legends, under, halo, set, draw: { legends: lc, switches: () => drawSwitches(keys, size(2048, .5)) } }; sheets.push(b); return b;
  }
  const main = board(G.kb, boards.key, LAYOUT), num = board(G.num, boards.num, NUMPAD), macro = board(G.macro, boards.macro);
  // --- display
  const db = P.lid_display.geometry.boundingBox; P.lid_display.material = grain(std('#2b2c2d', .3), 16, 0);
  const wall = tex(drawWallpaper(1638)), scrM = new THREE.MeshStandardMaterial({ color: '#08090a', roughness: .32, emissive: '#fff', emissiveMap: wall, emissiveIntensity: .9 });
  box(lidIn, 0, 1.42, 149.99, 346.6, .2, 217.4, black); // dark edge of the panel, seen through the .55 mm gap between picture and bezel
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(db.max.x - db.min.x, db.max.z - db.min.z), scrM); scr.name = 'picture'; scr.rotation.x = Math.PI / 2; scr.position.set(0, db.min.y - .02, (db.min.z + db.max.z) / 2); lidIn.add(scr);
  const glowL = new THREE.RectAreaLight('#dfe6ea', 0, 338, 210); glowL.position.set(0, db.min.y - 1, scr.position.z); glowL.rotation.x = -Math.PI / 2; lidIn.add(glowL);
  markMap.value = markDistance();
  // --- state
  let st = null, lidDeg = 110;
  /** Height and tilt when standing on both feet, which depend on the bay. */
  const FRONT = { y: 15.85, z: 245.8 }, rest = s => { const y = s.bay === 'gpu' ? 21.05 : 17.1, z = 16.7, a = Math.atan2(y - FRONT.y, FRONT.z - z); return { y: y * Math.cos(a) + z * Math.sin(a), tilt: a, flipped: 5.9 }; };
  function apply(s, mood) {
    st = s; const B = BEZEL16[s.bezel], K = KEYBOARD16[s.keyboard], A = arrange(s), two = s.beside === 'small', three = s.touchpad === 'three';
    mat(finish(B, 'bezel'), 'lid_bezel', 'lid_switch_mic', 'lid_switch_cam'); mat(finish({ ...B, color: relief(B.color) }, 'bezel'), 'lid_switch_mic_mark', 'lid_switch_cam_mark'); mat(B.clear ? tray : soft, 'lid_brk_mic', 'lid_brk_cam'); inner.visible = !!B.clear; back[1].visible = !B.clear;
    s.cards.forEach((c, i) => { mat(finish(CARD[c], 'card'), names[i], `${names[i]}_port`); cardIn[i].visible = !!CARD[c].clear; });
    main.set(K, s); num.set(KEYBOARD16.black, s); macro.set(KEYBOARD16.clear, s);
    G.kb.position.x = A.kb; G.num.position.x = G.macro.position.x = A.wide; G.num.visible = s.beside === 'numpad'; G.macro.visible = s.beside === 'macropad'; G.shell.visible = s.bay === 'shell'; G.gpu.visible = s.bay === 'gpu';
    s.modules.forEach((m, i) => { const led = !!MODULE[m].led; G[`mod${i}`].position.x = G[`led${i}`].position.x = A.mod[i]; G[`mod${i}`].visible = two && !led; G[`led${i}`].visible = two && led; if (!led) mat(finish(MODULE[m], 'module'), i ? 'mod_b' : 'mod_a'); });
    G.one.visible = !three; for (const n of ['tp', 'ta', 'tb']) { G[n].position.x = A[n]; G[n].visible = three; }
    const r = rest(s); root.position.y = r.y; root.rotation.x = r.tilt; const dark = s.light === 'night'; litM.emissiveIntensity = s.backlight ? (dark ? 2.6 : 1.5) : 0;
    scr.visible = s.screen; scrM.emissiveIntensity = mood.screen; glowL.intensity = s.screen ? (dark ? 1.1 : .12) : 0; lightPower();
  }
  function lightPower() { const on = st.power && lidDeg > 2; ringM.emissiveIntensity = on ? (st.light === 'night' ? .85 : 1.1) : 0; spill.visible = on; }
  function pose(deg) { lidDeg = deg; lightPower(); lid.rotation.x = -deg * Math.PI / 180; const on = deg > 2; scr.visible = st.screen && on; glowL.intensity = on && st.screen ? (st.light === 'night' ? 1.1 : .12) * Math.min(1, deg / 60) : 0; for (const b of sheets) b.halo.visible = st.backlight && on; }
  const views = { front: [[.46, .4, 1], [0, 86, 92], 1070], keyboard: [[0, 1.15, .5], [0, 8, 136], 760], lid: [[.55, .42, -1], [0, 100, 20], 1060], underside: [[0, -1, -.11], [0, 10, 128], 900], closed: [[.46, .5, 1], [0, 8, 130], 850] };
  const deskViews = { front: [[.4, .2, 1], [-16, 88, 60], 860], keyboard: [[-.1, .92, .8], [0, 12, 122], 670], lid: [[.62, .3, -1], [0, 100, 10], 1000], underside: [[0, 1, .62], [0, 10, 132], 780], closed: [[.46, .34, 1], [0, 10, 132], 750] };
  const look = n => { const m = P[n].material; return { color: '#' + m.color.getHexString(), transmission: m.transmission || 0, metalness: m.metalness }; };
  return {
    id: '16', root, base, lid, lidIn, P, maxLid: 155, shadow: 340, views, deskViews, apply, pose, amb,
    /** What Realistic needs. skip: meshes it draws itself. layout: which parts stand where; a change means a new traced scene. */
    kit: { groups: G, inner, sheets, cardIn, wall, foot, footF, boardM, litM, mats: { plastic, frameM, mag, trimM, alu, padM, ringM }, skip: new Set([spill, scr, inner, back[1], ...sheets.flatMap(b => [b.legends, b.under, b.halo]).filter(Boolean)]), rest, layout: s => [s.position, s.beside, s.beside === 'small' ? s.modules.map(m => +!!MODULE[m].led).join('') : '', s.touchpad, s.touchpad === 'three' ? s.pad : '', s.bay].join() },
    markMask: () => ({ canvas: drawMark(), ...MARK }), mark(on) { markOn.value = +on; },
    info: () => ({ bezel: look('lid_bezel'), switches: [look('lid_switch_mic'), look('lid_switch_cam')], logo: look('lid_logo'), cards: names.map(look), key: look('key_2_3'), legends: main.legends.visible, screen: scr.visible, backlight: main.under.material.emissiveIntensity, power: { ring: ringM.emissiveIntensity, spill: spill.visible }, lidDeg, shown: Object.fromEntries(Object.entries(G).filter(([, g]) => g.visible).map(([k, g]) => [k, +g.position.x.toFixed(3)])), modules: ['mod_a', 'mod_b'].map(look) }),
  };
}
/** Copper traces of the LED board, barely visible. */
function ledBoard() {
  const c = document.createElement('canvas'), k = 12; c.width = 33.4 * k; c.height = 114 * k; const g = c.getContext('2d'); g.fillStyle = '#d6d8e4'; g.fillRect(0, 0, c.width, c.height); g.scale(k, k); g.translate(16.7, 57); g.strokeStyle = '#fff'; g.lineWidth = .16;
  for (let i = 0; i < LED.cols; i++) for (const o of [1.5, 1.9]) { g.beginPath(); g.moveTo((i - 4) * LED.pitch + o, -56); g.lineTo((i - 4) * LED.pitch + o, 56); g.stroke(); } return c;
}
