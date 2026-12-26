// The Framework Laptop 13: model, materials and everything that is not in the CAD.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BEZEL, KEYBOARD, METAL, CARD } from './options.js';
import { ACCENT, ACCENT2, field, drawLegends, drawSwitches, drawGaps, drawHalo, drawWallpaper } from './keyboard.js';
import { POWER, powerRing, drawSpill, drawMark, markDistance, MARK, strip, screws } from './details.js';
import { materials, std, relief } from './materials.js';
import { loadModel, box, cyl, sequence, cardParts } from './parts.js';

const HINGE = [0, -4, 4.2]; // axis of the r 1.5 mm cylinders shared by the hinge frame and the hinge cap
export async function laptop13({ tex, small, maxT }) {
  const { grain, finish, amb, markMap, markOn } = materials({ id: '13', rim: 'max(smoothstep(146.6,147.9,abs(vO.x)),smoothstep(227.2,228.6,vO.z))', notch: 'abs(vO.x)<35.2&&vO.z>227.3&&vO.y<-.01&&vO.y>-1.6', strip });
  const steel = std('#c9c8c4', .32, 1), dkSteel = std('#8d8e8f', .4, 1), black = std('#0c0d0e', .6), soft = std('#17181a', .85), rubber = std('#7b7c7c', .85), pcb = std('#1b2420', .55), gold = std('#c79a4a', .35, 1);
  const lens = new THREE.MeshPhysicalMaterial({ color: '#050507', roughness: .08, clearcoat: 1 }), ledM = std('#d8d8d4', .4);
  // --- model
  const { P, boards: { key: keys } } = await loadModel('model/laptop.glb', black);
  const laptop = new THREE.Group(), lid = new THREE.Group(), base = new THREE.Group(); laptop.add(base, lid);
  laptop.position.y = 13.49; laptop.rotation.x = .0046; // feet: rear -13.35, front -12.55
  lid.position.set(...HINGE);
  const lidIn = new THREE.Group(); lidIn.position.set(0, 4, -4.2); lid.add(lidIn);
  for (const [n, m] of Object.entries(P)) (n.startsWith('lid_') ? lidIn : base).add(m);
  const mat = (o, ...n) => n.forEach(x => P[x] && (P[x].material = o));
  mat(black, 'card_1_port', 'card_2_port', 'card_4_port'); mat(soft, 'lid_panel', 'base_frame', 'lid_hinge_l', 'lid_hinge_r'); mat(rubber, 'base_feet'); mat(lens, 'lid_cam', 'lid_als'); mat(std('#4a4c4e', .5), 'lid_led'); mat(ledM, 'base_led_l', 'base_led_r');
  const ringM = std('#b3b5b7', .45, 0, { emissive: '#f6f8ff', emissiveIntensity: 0 }), ring = new THREE.Mesh(powerRing(), ringM), pb = P.base_power.geometry.boundingBox, px = (pb.min.x + pb.max.x) / 2, pz = (pb.min.z + pb.max.z) / 2;
  ring.position.set(px, .015, pz); ring.name = 'base_power_ring'; ring.receiveShadow = true; base.add(ring);
  // The CAD has both switches at the inner end of their openings. Move them outward so the slot shows next to the camera, as in the photos.
  for (const [n, s] of [['mic', -1], ['cam', 1]]) { P[`lid_switch_${n}`].position.x = P[`lid_switch_${n}_mark`].position.x = s * 1.5; box(lidIn, s * 5.8, .85, 223.28, 1.55, .1, 4.5, black); box(lidIn, s * 37.69, 1, 223.28, 1.6, .2, 1.6, black); }
  const screwM = std('#b4b3b0', .34, 1), torx = screws(screwM, black); base.add(...torx);
  box(base, 0, -6, 122, 270, 6, 186, black); // dark interior behind the vents
  // --- parts seen through translucent bezels (closed-lid coordinates, seen from -y)
  const inner = new THREE.Group(); lidIn.add(inner);
  const rnd = sequence(7);
  const tray = std('#66696b', .6, .2), tape = std('#45474a', .55), foam = std('#0b0c0d', .9), magnet = std('#f0eeea', .22, .55);
  box(inner, 0, 1.5, 223.4, 283, .2, 10, tray); box(inner, 0, 1.5, 19.6, 293, .2, 14, tape); for (const s of [-1, 1]) box(inner, s * 145.4, 1.5, 122, 4.6, .2, 200, tray);
  for (const s of [-1, 1]) {
    box(inner, s * 127, 1.2, 223.6, 21, .5, 5.6, magnet, .2); cyl(inner, s * 130, .95, 223.6, 1.7, .3, gold); cyl(inner, s * 123, .95, 223.6, 1, .3, foam); box(inner, s * 141, 1.2, 223.6, 5, .5, 5, dkSteel, .2);
    box(inner, s * 78, 1.25, 223.4, 46, .4, 5.4, foam, .15); for (let i = 0; i < 4; i++) box(inner, s * (64 + i * 9), 1, 223.4, 7.6, .4, 3, i % 2 ? magnet : dkSteel, .15);
    box(inner, s * 108, 1.2, 224, 7, .4, 6.4, foam, .15); box(inner, s * 101 - 1, 1.1, 222, 3, .4, 3, dkSteel);
    cyl(inner, s * 47, 1.1, 223.4, 3.3, .5, magnet); cyl(inner, s * 47, .85, 223.4, 1.4, .2, dkSteel);
    for (const [z, l, m] of [[203, 8, magnet], [189, 12, foam], [173, 8, magnet], [155, 16, foam], [140, 9, magnet], [120, 22, s < 0 ? dkSteel : foam], [101, 9, magnet], [84, 14, foam], [68, 9, magnet], [50, 13, foam], [36, 6, magnet]]) box(inner, s * 145.6, 1.2, z, 3, .5, l, m, .2);
    box(inner, s * 131, 1.15, 19.4, 24, .5, 7, magnet, .2); cyl(inner, s * 131, .85, 19.4, 1.9, .3, dkSteel); cyl(inner, s * 131, .7, 19.4, .8, .2, foam); box(inner, s * 142.5, 1.1, 19.4, 5, .5, 5, dkSteel, .2); box(inner, s * 112, 1.2, 20, 8, .4, 9, pcb);
  }
  box(inner, 0, 1.3, 223.2, 82, .4, 6.4, pcb, .15);
  for (let i = 0; i < 64; i++) { const x = (rnd() - .5) * 78; if (Math.abs(x) < 5) continue; box(inner, x, 1, 220.8 + rnd() * 5, .6 + rnd() * 2.2, .3, .5 + rnd() * 1.4, [steel, black, gold, black, dkSteel][rnd() * 5 | 0]); }
  const dot = new THREE.InstancedMesh(new THREE.BoxGeometry(.75, .1, .45), std('#75777a', .5, .6), 88 * 4), M4 = new THREE.Matrix4(); for (let r = 0, i = 0; r < 4; r++) for (let c = 0; c < 88; c++) dot.setMatrixAt(i++, M4.makeTranslation((c - 43.5) * 2.35, 1.36, 16.6 + r * 1.9)); inner.add(dot);
  { const t = cyl(inner, 0, -4, 4.2, 3.3, 252, std('#5a5c5e', .5, .3)); t.rotation.z = Math.PI / 2; }
  // --- parts seen through translucent expansion cards
  const cardIn = [1, 2, 3, 4].map(i => cardParts(base, P[`card_${i}`].geometry.boundingBox, -9.6, rnd, { pcb, steel, dkSteel, black, gold }));
  { // the USB-C card has no opening in the CAD, so add one
    const b = P.card_3.geometry.boundingBox, z = (b.min.z + b.max.z) / 2, slot = (w, h, d, m, x) => { const s = new THREE.Shape(), q = h / 2, k = w / 2 - q; s.absarc(k, 0, q, -Math.PI / 2, Math.PI / 2); s.absarc(-k, 0, q, Math.PI / 2, Math.PI * 1.5); const o = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).rotateY(Math.PI / 2), m); o.position.set(x, -7.1, z); base.add(o); };
    slot(9.4, 3.6, .04, steel, b.max.x); slot(8.8, 3, .04, black, b.max.x + .02); slot(6.6, .8, .04, soft, b.max.x + .04);
  }
  { const b = P.lid_cam.geometry.boundingBox, x = (b.min.x + b.max.x) / 2, z = (b.min.z + b.max.z) / 2; cyl(lidIn, x, b.min.y, z, 2.1, .04, std('#26282b', .3, .8)); cyl(lidIn, x, b.min.y - .02, z, 1.6, .04, lens); cyl(lidIn, x, b.min.y - .04, z, .7, .03, std('#1b2a4a', .1, .5)); }
  // --- keyboard layers
  const f = field(keys);
  const sheet = (y, m) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(f.x1 - f.x0, f.z1 - f.z0).rotateX(-Math.PI / 2), m); q.position.set((f.x0 + f.x1) / 2, y, (f.z0 + f.z1) / 2); base.add(q); return q; };
  const LT = tex(drawLegends(keys, Math.min(maxT, small ? 4096 : 6144)));
  const legendM = std('#f2f3f3', .6, 0, { map: LT, transparent: true, depthWrite: false, emissive: '#e4ecff', emissiveMap: LT, emissiveIntensity: 0 }), legends = sheet(.03, legendM);
  const swM = std('#c9c9c9', .5, 0, { map: tex(drawSwitches(keys, 4096)), emissive: '#e6ecff', emissiveMap: tex(drawSwitches(keys, 2048, true)), emissiveIntensity: 0 }), gapM = std('#0a0a0b', .8, 0, { emissive: '#dbe6ff', emissiveMap: tex(drawGaps(keys, 1024)), emissiveIntensity: 0 }), under = sheet(-1.25, gapM);
  const haloM = new THREE.MeshBasicMaterial({ map: tex(drawHalo(keys, 2048)), color: '#c9d8ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }), halo = sheet(.05, haloM);
  const spillM = new THREE.MeshBasicMaterial({ map: tex(drawSpill()), color: '#eef2ff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), spill = new THREE.Mesh(new THREE.PlaneGeometry(2 * (POWER.half + POWER.spill), 2 * (POWER.half + POWER.spill)).rotateX(-Math.PI / 2), spillM); spill.position.set(px, .02, pz); base.add(spill);
  // --- display
  const db = P.lid_display.geometry.boundingBox, offM = grain(std('#2b2c2d', .3), 16, 0); P.lid_display.material = offM;
  const wall = tex(drawWallpaper()), scrM = new THREE.MeshStandardMaterial({ color: '#08090a', roughness: .32, emissive: '#fff', emissiveMap: wall, emissiveIntensity: .9 });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(db.max.x - db.min.x - 1.6, db.max.z - db.min.z - 1.6), scrM); scr.rotation.x = Math.PI / 2; scr.position.set(0, db.min.y - .02, (db.min.z + db.max.z) / 2); lidIn.add(scr);
  const glowL = new THREE.RectAreaLight('#dfe6ea', 0, 280, 186); glowL.position.set(0, db.min.y - 1, scr.position.z); glowL.rotation.x = -Math.PI / 2; lidIn.add(glowL);
  markMap.value = markDistance();
  // --- state
  let st = null, lidDeg = 110;
  function apply(s, mood) {
    st = s; const B = BEZEL[s.bezel], K = KEYBOARD[s.keyboard];
    mat(finish(B, 'bezel'), 'lid_bezel', 'lid_switch_mic', 'lid_switch_cam'); mat(finish({ ...B, color: relief(B.color) }, 'bezel'), 'lid_switch_mic_mark', 'lid_switch_cam_mark'); mat(B.clear ? tray : soft, 'lid_brk_mic', 'lid_brk_cam');
    mat(finish(B, 'strip'), 'lid_hinge_cap'); inner.visible = !!B.clear;
    mat(finish(METAL[s.top], 'metal'), 'lid_cover'); mat(s.top === 'silver' ? logoS : logoG, 'lid_logo');
    mat(finish(METAL[s.deck], 'metal'), 'base_deck'); mat(s.deck === 'silver' ? padS : padG, 'base_touchpad'); mat(s.deck === 'silver' ? padS : padG, 'base_power');
    mat(finish(METAL[s.bottom], 'metal'), 'base_bottom', 'base_release_l', 'base_release_r'); screwM.color.set(s.bottom === 'silver' ? '#b4b3b0' : '#4c4d50');
    s.cards.forEach((c, i) => { mat(finish(CARD[c], 'card'), `card_${i + 1}`); cardIn[i].visible = !!CARD[c].clear; });
    for (const k of keys) k.mesh.material = finish(K.accent && ACCENT.has(k.id) ? { color: K.accent } : K.accent2 && ACCENT2.has(k.id) ? { color: K.accent2 } : K, 'key');
    for (const k of keys) k.mesh.castShadow = !K.clear;
    legends.visible = !!K.legends; under.material = K.clear ? swM : gapM;
    const dark = s.light === 'night', bl = s.backlight;
    legendM.emissiveIntensity = bl ? (dark ? 1.6 : .6) : 0; gapM.emissiveIntensity = bl ? (dark ? .7 : .6) : 0; swM.emissiveIntensity = bl ? (dark ? 2.1 : 1.1) : 0;
    haloM.opacity = bl ? (dark ? (K.clear ? .5 : .16) : (K.clear ? .25 : .08)) : 0; halo.visible = bl;
    scr.visible = s.screen; scrM.emissiveIntensity = mood.screen; glowL.intensity = s.screen ? (dark ? 1.1 : .12) : 0;
    lightPower();
  }
  const logoS = new THREE.MeshPhysicalMaterial({ color: '#08090a', roughness: .1, specularIntensity: .55 }), logoG = new THREE.MeshPhysicalMaterial({ color: '#3c4043', roughness: .1, specularIntensity: .6 }), padS = grain(std('#c6c5c2', .36, 1), 16, .05), padG = grain(std('#1b1c1e', .32, .4), 16, .04);
  function lightPower() { const on = st.power && lidDeg > 2, dark = st.light === 'night'; ringM.emissiveIntensity = on ? (dark ? .85 : 1.1) : 0; spillM.opacity = dark ? .13 : .16; spill.visible = on; }
  function pose(deg) { lidDeg = deg; lightPower(); lid.rotation.x = -lidDeg * Math.PI / 180; const on = lidDeg > 2; legends.position.y = on ? .03 : -.02; scr.visible = st.screen && on; glowL.intensity = on && st.screen ? (st.light === 'night' ? 1.1 : .12) * Math.min(1, lidDeg / 60) : 0; halo.visible = st.backlight && on; }
  const views = { front: [[.46, .4, 1], [0, 80, 66], 900], keyboard: [[0, 1.15, .62], [0, 10, 104], 640], lid: [[.55, .42, -1], [0, 88, 10], 900], underside: [[0, -1, -.11], [0, 10, 114], 770], closed: [[.46, .5, 1], [0, 8, 108], 720] };
  const deskViews = { front: [[.4, .2, 1], [-16, 80, 40], 730], keyboard: [[-.1, .92, .86], [0, 12, 92], 560], lid: [[.62, .3, -1], [0, 86, 10], 850], underside: [[0, 1, .62], [0, 10, 112], 660], closed: [[.46, .34, 1], [0, 10, 112], 640] };
  return {
    id: '13', root: laptop, base, lid, lidIn, P, maxLid: 180, shadow: 300, views, deskViews, apply, pose, amb,
    /** What Realistic needs. skip: meshes it draws itself. rest: height and tilt on the table, and the height when it lies upside down. */
    kit: { keys, f, cardIn, wall, screwM, rubber, skip: new Set([legends, under, halo, spill, scr, inner]), rest: () => ({ y: 13.49, tilt: .0046, flipped: 5.13 }), layout: () => '' },
    markMask: () => ({ canvas: drawMark(), ...MARK }), mark(on) { markOn.value = +on; },
    info: () => { const c = n => { const m = P[n].material; return { color: '#' + m.color.getHexString(), transmission: m.transmission || 0, metalness: m.metalness }; }; return { bezel: c('lid_bezel'), switches: [c('lid_switch_mic'), c('lid_switch_cam')], logo: c('lid_logo'), top: c('lid_cover'), deck: c('base_deck'), bottom: c('base_bottom'), cards: [1, 2, 3, 4].map(i => c(`card_${i}`)), key: c('key_2_3'), keyAccent: c('key_1_0'), keyAccent2: c('key_5_2'), legends: legends.visible,
      strip: { ...c('lid_hinge_cap'), materials: [P.lid_hinge_cap.material].flat().length, meshes: (() => { const l = []; lidIn.traverse(o => { if (o.isMesh && (/mark|print/.test(o.name) && !/switch/.test(o.name) || o.material.alphaMap)) l.push(o.name); }); return l; })() },
      screws: torx.map(g => { const { hole: h } = g.userData, q = new THREE.Vector3(), a = g.children[0].geometry.attributes.position; g.updateMatrix(); let lo = 1e9, hi = -1e9, r = 0; for (let i = 0; i < a.count; i++) { q.fromBufferAttribute(a, i).applyMatrix4(g.matrix).sub(h.p); const t = q.dot(h.dir); lo = Math.min(lo, t); hi = Math.max(hi, t); r = Math.max(r, q.addScaledVector(h.dir, -t).length()); } return { lo, hi, r, inner: h.inner, outer: h.outer, color: '#' + screwM.color.getHexString() }; }), screen: scr.visible, backlight: legendM.emissiveIntensity, power: { ring: ringM.emissiveIntensity, spill: spill.visible }, lidDeg }; },
  };
}
