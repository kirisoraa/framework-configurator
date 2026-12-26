// The Framework Laptop 12: model, materials, the two-axis hinge and everything that is not in the CAD. Millimetres, closed-lid coordinates, y up, z toward the user.
import * as THREE from 'three';
import { SHELL12, CAP12, PAD12, KEYBOARD12, CARD, FOLD } from './options.js';
import { field, drawLegends, drawGaps, drawHalo, drawWallpaper } from './keyboard.js';
import { drawMark, MARK, screws } from './details.js';
import { materials, std } from './materials.js';
import { loadModel, box, cyl } from './parts.js';
import { addCards, jack, lockSlot } from './cards.js';
import { mirror } from './mirror.js';

// Shafts in the hinge caps (r 2.5 mm): one turns in the base, one in the lid. Both turn by half the lid angle, as the tent and stand photos show.
const BASE = new THREE.Vector3(0, -7.2, 3.641), LID = new THREE.Vector3(0, 3.15, 3.45), X = new THREE.Vector3(1, 0, 0), rad = Math.PI / 180;
const LIT = .8; // the Studio light is brighter than the one in the product photos. With this, a flat part shows the color that was measured there
export const GLASS = 1.7; // the touch screen has no matte layer: about 7 % of the light comes straight back, as from glass with a sensor behind it
export const PICTURE = { x: 131.4, z0: 36.1, z1: 200.3 }; // 12.2 inch, 16:10, placed by a front photo
const hole = (x, z, inner, outer) => ({ p: new THREE.Vector3(x, 0, z), dir: new THREE.Vector3(0, -1, 0), inner, outer });
const HOLES = [hole(-134.4, 8, 9.9, 11.25), hole(0, 8, 9.9, 11.25), hole(134.4, 8, 9.9, 11.25), hole(-128, 121.07, 10.35, 11.64), hole(0, 121.07, 10.35, 11.64), hole(128, 121.07, 10.35, 11.64), hole(-128, 188.02, 10.35, 11.64), hole(128, 188.02, 10.35, 11.64)];

export async function laptop12({ tex, small, maxT }) {
  const { grain, amb } = materials({ id: '12', rim: '0.' });
  const steel = std('#c9c8c4', .32, 1), dkSteel = std('#8d8e8f', .4, 1), black = std('#0c0d0e', .6), pcb = std('#1b2420', .55), gold = std('#c79a4a', .35, 1), ledM = std('#1c1d1e', .4);
  const made = new Map(), plastic = (color, kind) => { const k = kind + color; if (!made.has(k)) { const [rough, freq, amount] = { shell: [.6, 9, .13], tpu: [.74, 11, .08], cap: [.66, 6, .2], logo: [.42, 14, .02], key: [.6, 14, .06], pad: [.5, 16, .03] }[kind]; const m = std(color, rough); m.color.multiplyScalar(LIT); made.set(k, grain(m, freq, amount)); } return made.get(k); };
  const card = c => { const o = CARD[c], k = 'card' + c; if (!made.has(k)) { made.set(k, o.clear ? grain(new THREE.MeshPhysicalMaterial({ color: o.color, transmission: .83, clearcoat: 1, clearcoatRoughness: .06, roughness: .19, ior: 1.32, thickness: .8, specularIntensity: .9 }), 12, .04) : grain(std(o.color, o.metal ? .42 : .52, o.metal ? 1 : 0), 14, .09)); if (!o.clear && !o.metal) made.get(k).color.multiplyScalar(LIT); } return made.get(k); };
  const deckM = plastic('#d5d5d5', 'shell'), keyM = plastic('#a4a4a4', 'key'), frameM = grain(std('#111213', .5), 14, .06), glassM = new THREE.MeshPhysicalMaterial({ color: '#030304', roughness: .02, ior: GLASS });
  // --- model
  const { P, boards: { key: keys } } = await loadModel('model/laptop12.glb', black);
  const root = new THREE.Group(), base = new THREE.Group(), lid = new THREE.Group(), lidIn = new THREE.Group(), caps = new THREE.Group(), capsIn = new THREE.Group(); root.add(base, lid, caps); lid.add(lidIn); caps.add(capsIn);
  lidIn.position.copy(LID).negate(); caps.position.copy(BASE); capsIn.position.copy(BASE).negate();
  for (const [n, m] of Object.entries(P)) (n.startsWith('lid_') ? lidIn : n.startsWith('cap_') ? capsIn : base).add(m);
  const mat = (o, ...n) => n.forEach(x => P[x].material = o);
  mat(deckM, 'base_deck', 'base_notch_l', 'base_notch_r'); mat(frameM, 'lid_frame', 'lid_tab_1', 'lid_tab_2', 'lid_tab_3', 'lid_switch_cam', 'lid_switch_mic'); mat(glassM, 'lid_glass'); mat(ledM, 'base_led_l', 'base_led_r'); mat(dkSteel, 'base_fins'); mat(black, 'base_mesh_l', 'base_mesh_r'); for (const k of keys) k.mesh.material = keyM;
  // The CAD has both privacy switches at the inner end, which is off. On, they sit next to the outer tabs, as in the photos.
  for (const [n, s] of [['mic', -1], ['cam', 1]]) P[`lid_switch_${n}`].position.x = s * 3.35; box(lidIn, 0, 1.25, 210.9, 40, .3, 1.3, black);
  // --- insides: dark behind the vents, the jack and the seams
  box(base, 0, -6.6, 108, 222, 6.6, 196, black); for (const s of [-1, 1]) box(base, s * 124, -6.2, 149, 27, 5, 98, black); box(base, 0, -6.6, 6.6, 150, 5.4, 1, black); box(lidIn, 0, 3.4, 112, 276, 2.4, 190, black);
  const screwM = std('#a99d8c', .36, 1), torx = screws(screwM, black, HOLES); base.add(...torx);
  // --- power button on the side, with its light behind a slit
  const slitM = std('#4a4d50', .5, 0, { emissive: '#f6f8ff', emissiveIntensity: 0 }), slit = box(base, 143.4, -6.85, 114.19, .06, .36, 9, slitM);
  // --- expansion cards: USB-C, the only one made in the case colors. Then the headphone jack, and a lock slot on both sides.
  const slot = (s, z) => s < 0 ? [-143.5, -11.85, z, -112.2, -5.15, z + 30] : [112.2, -11.85, z, 143.5, -5.15, z + 30];
  const names = [1, 2, 3, 4].map(i => `card_${i}`), cardIn = await addCards(base, P, [['c', slot(-1, 26.54)], ['c', slot(-1, 67.14)], ['c', slot(1, 26.54)], ['c', slot(1, 67.14)]]);
  jack(base, -142.1, -6.85, 111.7, 2.55); for (const s of [-1, 1]) lockSlot(base, s * 141.1, -6.3, 14.14, 6, 2.5);
  // --- keyboard
  // The sheets lie just above the sunken deck. With variance shadow maps everything that receives shadows also casts them, see-through or not, so they get a depth material that leaves no trace.
  const noShadow = new THREE.MeshDepthMaterial({ colorWrite: false, depthWrite: false }), f = field(keys), sheet = (y, m) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(f.x1 - f.x0, f.z1 - f.z0).rotateX(-Math.PI / 2), m); q.position.set((f.x0 + f.x1) / 2, y, (f.z0 + f.z1) / 2); q.receiveShadow = true; q.customDepthMaterial = noShadow; base.add(q); return q; };
  const px = Math.min(maxT, small ? 4096 : 6144), size = { word: 3, space: false }, LG = drawLegends(keys, px, undefined, size), LT = tex(LG);
  const legendM = std('#f4f4f3', .6, 0, { map: LT, transparent: true, depthWrite: false, emissive: '#eaf0ff', emissiveMap: LT, emissiveIntensity: 0 }), legends = sheet(-.105, legendM);
  const gapM = std('#0a0a0b', .8, 0, { emissive: '#dbe6ff', emissiveMap: tex(drawGaps(keys, 1024)), emissiveIntensity: 0 }), under = sheet(-2.6, gapM);
  const haloM = new THREE.MeshBasicMaterial({ map: tex(drawHalo(keys, 2048)), color: '#c9d8ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }), halo = sheet(-1.46, haloM);
  for (const id of ['3_4', '3_7']) { const k = keys.find(k => k.id === id); box(base, (k.x0 + k.x1) / 2, -.09, k.z1 - 3.1, 3.4, .22, .42, keyM, .1); } // bars on F and J
  { const k = keys.find(k => k.id === '3_0'); cyl(base, k.x1 - 2.2, -.12, k.z0 + 2.2, .35, .04, std('#55585a', .5)); } // light in caps lock
  // --- display: one sheet of glass over the picture and its border
  const wall = tex(drawWallpaper(1639)), scrM = new THREE.MeshPhysicalMaterial({ color: '#030304', roughness: .02, ior: GLASS, emissive: '#fff', emissiveMap: wall, emissiveIntensity: .9 }), front = P.lid_glass.geometry.boundingBox.min.y, mid = (PICTURE.z0 + PICTURE.z1) / 2;
  const pane = (x0, x1, z0, z1, y, m) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(Math.PI / 2), m); q.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); lidIn.add(q); return q; };
  const scr = pane(-PICTURE.x, PICTURE.x, PICTURE.z0, PICTURE.z1, front - .02, scrM); scr.name = 'picture';
  const print = (canvas, w, h, z) => { const m = std('#a9aaac', .5, 0, { map: tex(canvas), transparent: true, depthWrite: false }), q = pane(-w / 2, w / 2, z - h / 2, z + h / 2, front - .03, m); q.name = 'print'; return q; }, prints = [print(drawMark(), MARK.w * .97, MARK.h * .97, 26), print(icons(), 40, 8, 207)];
  const glowL = new THREE.RectAreaLight('#dfe6ea', 0, 256, 158); glowL.position.set(0, front - 1, mid); glowL.rotation.x = -Math.PI / 2; lidIn.add(glowL);
  const gloss = mirror(lidIn, new THREE.Vector3(0, front, mid), new THREE.Vector3(0, -1, 0), [P.lid_glass, scr, ...prints]); gloss.glaze(glassM); gloss.glaze(scrM);
  // --- standing on the desk. Points that can touch it, from the outer corners of both halves and the feet.
  const outline = (names, cell) => { const best = new Map(); for (const n of names) { const p = P[n].geometry.attributes.position; for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = `${Math.sign(v[0])},${Math.round(v[1] / cell)},${Math.round(v[2] / cell)}`, o = best.get(k); if (!o || Math.abs(v[0]) > Math.abs(o.x)) best.set(k, new THREE.Vector3(...v)); } } return [...best.values()]; };
  const touch = { base: outline(['base_edge', 'base_edge_rear', 'base_deck', 'base_notch_l', 'base_notch_r', 'base_bottom', 'base_foot_l', 'base_foot_r', 'base_foot_rear'], 1.5), lid: outline(['lid_edge', 'lid_edge_rear', 'lid_cover', 'lid_lower', 'lid_frame'], 1.5), caps: outline(['cap_l', 'cap_r'], 1) }, v = new THREE.Vector3();
  const lowest = (list, m) => { let y = 1e9; for (const p of list) y = Math.min(y, v.copy(p).applyMatrix4(m).y); return y; }, M = new THREE.Matrix4(), T = new THREE.Matrix4();
  function hinge(deg) { // the caps turn half as far as the lid
     const h = -deg / 2 * rad; caps.rotation.x = h; lid.position.copy(LID).sub(BASE).applyAxisAngle(X, h).add(BASE); lid.rotation.x = -deg * rad; for (const g of [lid, lidIn, caps, capsIn]) g.updateMatrix(); }
  const lows = q => { M.makeRotationFromQuaternion(q); return [lowest(touch.base, M), lowest(touch.lid, T.multiplyMatrices(M, lid.matrix).multiply(lidIn.matrix)), lowest(touch.caps, T.multiplyMatrices(M, caps.matrix).multiply(capsIn.matrix))]; };
  /** Direction of the base and its place along z for each way to put the laptop down. */
  const lowOf = n => { const p = P[n].geometry.attributes.position; let k = 0; for (let i = 1; i < p.count; i++) if (p.getY(i) < p.getY(k)) k = i; return [p.getY(k), p.getZ(k)]; }, rear = lowOf('base_foot_rear'), fore = lowOf('base_foot_l');
  const STANCE = {}; for (const fold of Object.keys(FOLD)) {
    const q = new THREE.Quaternion(); let z = 0; hinge(FOLD[fold].angle ?? 110);
    if (fold === 'laptop') q.setFromAxisAngle(X, Math.atan2(fore[0] - rear[0], fore[1] - rear[1]));
    if (fold === 'stand') { q.setFromAxisAngle(X, Math.PI); z = 150; } if (fold === 'tablet') { q.setFromAxisAngle(X, Math.PI); z = 214; }
    if (fold === 'tent') { const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), at = a => q.setFromAxisAngle(X, a).premultiply(turn); let a = .6, b = 1.5; for (let i = 0; i < 30; i++) { const m = (a + b) / 2, [x, y] = lows(at(m)); x > y ? a = m : b = m; } at((a + b) / 2); z = 60; } // both front edges on the desk
    STANCE[fold] = { q, z };
  }
  // --- state
  let st = null, lidDeg = 110, from = null, to = 'laptop'; const now = { q: STANCE.laptop.q.clone(), z: 0 }, angle = s => FOLD[s.fold].angle ?? s.lid;
  function apply(s, mood) {
    if (st && st.fold !== s.fold) { from = { deg: lidDeg, q: now.q.clone(), z: now.z }; to = s.fold; } else if (!st) to = s.fold; st = s;
    const A = SHELL12[s.top], D = SHELL12[s.bottom], C = CAP12[s.hinge], dark = s.light === 'night', lit = s.backlight && !!KEYBOARD12[s.keyboard].lit;
    mat(plastic(A.color, 'shell'), 'lid_cover', 'lid_lower'); mat(plastic(A.edge, 'tpu'), 'lid_edge', 'lid_edge_rear'); mat(plastic(A.logo, 'logo'), 'lid_logo');
    mat(plastic(D.color, 'shell'), 'base_bottom', 'base_wall_l', 'base_wall_r', 'base_release_l', 'base_release_r'); mat(plastic(D.edge, 'tpu'), 'base_edge', 'base_edge_rear', 'base_power', 'base_foot_rear'); mat(plastic(D.foot || D.edge, 'tpu'), 'base_foot_l', 'base_foot_r');
    mat(plastic(C.color, 'cap'), 'cap_l', 'cap_r'); mat(plastic(PAD12[s.trackpad].color, 'pad'), 'base_touchpad'); s.cards.forEach((c, i) => { mat(card(c), names[i], `${names[i]}_port`); cardIn[i].visible = !!CARD[c].clear; });
    legendM.emissiveIntensity = lit ? (dark ? 1.5 : .5) : 0; gapM.emissiveIntensity = lit ? (dark ? .7 : .5) : 0; haloM.opacity = lit ? (dark ? .3 : .12) : 0; halo.visible = lit;
    scr.rotation.y = s.fold === 'tent' ? Math.PI : 0; scr.visible = s.screen; scrM.emissiveIntensity = mood.screen; glow(); power();
  }
  function glow() { const on = st.screen && lidDeg > 2; glowL.intensity = on ? (st.light === 'night' ? 1.1 : .12) * Math.min(1, lidDeg / 60) : 0; scr.visible = on; }
  function power() { slitM.emissiveIntensity = st.power && lidDeg > 2 ? (st.light === 'night' ? .85 : 1.1) : 0; }
  function pose(deg) {
    lidDeg = deg; hinge(deg); const S = STANCE[to]; let k = 1; if (from) { const end = angle(st); k = Math.abs(end - from.deg) < .1 ? 1 : Math.min(1, Math.max(0, (deg - from.deg) / (end - from.deg))); }
    if (k < 1) { now.q.slerpQuaternions(from.q, S.q, k); now.z = from.z + (S.z - from.z) * k; } else { from = null; now.q.copy(S.q); now.z = S.z; }
    root.quaternion.copy(now.q); root.position.set(0, -Math.min(...lows(now.q)), now.z); legends.position.y = deg > 2 ? -.105 : -.2; if (st) { glow(); power(); }
  }
  const views = { front: [[.46, .4, 1], [0, 76, 64], 850], tent: [[.5, .28, 1], [0, 78, 20], 860], stand: [[.5, .36, 1], [0, 74, 60], 860], tablet: [[.36, .85, 1], [0, 8, 104], 780], keyboard: [[0, 1.15, .62], [0, 10, 100], 620], lid: [[.55, .42, -1], [0, 82, 8], 850], underside: [[0, -1, -.11], [0, 10, 106], 730], closed: [[.46, .5, 1], [0, 8, 106], 690] };
  const deskViews = { front: [[.4, .2, 1], [-16, 76, 40], 700], tent: [[.42, .17, 1], [-10, 84, 20], 700], stand: [[.42, .22, 1], [-10, 78, 60], 710], tablet: [[.3, .62, 1], [0, 10, 104], 620], keyboard: [[-.1, .92, .86], [0, 12, 90], 540], lid: [[.62, .3, -1], [0, 82, 8], 800], underside: [[0, 1, .62], [0, 10, 106], 630], closed: [[.46, .34, 1], [0, 10, 106], 610] };
  const look = n => { const m = P[n].material; return { color: '#' + m.color.getHexString(), transmission: m.transmission || 0, metalness: m.metalness }; };
  return {
    id: '12', root, base, lid, lidIn, P, maxLid: 180, shadow: 300, fill: { studio: 3.2, night: .7 }, views, deskViews, apply, pose, amb, angle, before: gloss.update, room: gloss.room, front: s => s.fold === 'laptop' ? null : s.fold,
    /** What Realistic needs. follow: groups whose place it copies, so it stands exactly as in Studio. */
    kit: { keys, f, caps, capsIn, cardIn, wall, screwM, prints, legends: LG, gaps: () => drawGaps(keys, 1024), slitM, glassM, frameM, deckM, keyM, follow: true, lidRest: LID, picture: { min: { x: -PICTURE.x, y: front, z: PICTURE.z0 }, max: { x: PICTURE.x, z: PICTURE.z1 } }, skip: new Set([legends, under, halo, scr, ...prints]), rest: () => ({ flipped: 6.87 }), layout: s => s.fold },
    markMask: () => null, mark() {},
    info: () => ({ top: look('lid_cover'), topEdge: look('lid_edge'), logo: look('lid_logo'), bottom: look('base_bottom'), bottomEdge: look('base_edge'), foot: look('base_foot_l'), rearFoot: look('base_foot_rear'), hinge: look('cap_l'), pad: look('base_touchpad'), deck: look('base_deck'), key: look('key_2_3'), cards: names.map(look), legends: legends.visible, screen: scr.visible, backlight: gapM.emissiveIntensity, power: { ring: slitM.emissiveIntensity, spill: false }, lidDeg, fold: to, upsideDown: scr.rotation.y !== 0,
      /** For tests: height of the lowest point of each half and the caps above the desk. */
      lows: lows(root.quaternion).map(y => y + root.position.y) }),
  };
}
/** Printed on the glass: microphone, lens and camera, 40 x 8 mm. */
function icons() {
  const c = document.createElement('canvas'), k = 24; c.width = 40 * k; c.height = 8 * k; const g = c.getContext('2d'); g.scale(k, k); g.translate(20, 4); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round';
  g.beginPath(); g.roundRect(-12.45, -1.25, .9, 1.6, .45); g.fill(); g.lineWidth = .18; g.beginPath(); g.arc(-12, -.15, .78, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(-12, .65); g.lineTo(-12, 1.1); g.moveTo(-12.45, 1.12); g.lineTo(-11.55, 1.12); g.stroke();
  g.beginPath(); g.roundRect(10.8, -.75, 2.4, 1.7, .25); g.roundRect(11.5, -1.1, 1, .5, .15); g.fill(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = .22; g.beginPath(); g.arc(12, .1, .52, 0, 7); g.stroke(); g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#34373b'; g.beginPath(); g.arc(0, 0, 1.55, 0, 7); g.fill(); g.fillStyle = '#0b0d12'; g.beginPath(); g.arc(0, 0, .95, 0, 7); g.fill(); g.fillStyle = '#27407a'; g.beginPath(); g.arc(-.2, -.2, .3, 0, 7); g.fill(); return c;
}
