// What Realistic mode needs to know about the Laptop 16. The Laptop 13 is handled in index.js itself.
import * as THREE from 'three';
import { BEZEL16, KEYBOARD16, MODULE, METAL, CARD } from '../options.js';
import { drawGaps, drawSwitches, rainbow } from '../keyboard.js';
import { MARK16 } from '../laptop16.js';
import { boxUV, cutMark, boundary } from './geometry.js';

/** Adds the slots and the geometry that differs from the studio model. Returns slotOf(mesh) and paint(state). */
export function parts16(kit, { slot, mat, grain, canvasTex, put, rect, size, peb, solid, convert, paint }) {
  const { P, sheets, groups } = kit, one = new THREE.Matrix4(), black = METAL.graphite.color;
  const shown = b => b.group.visible, [main, num, macro] = sheets;
  // --- slots: one lasting material per part that can change
  for (const n of ['cover', 'deck', 'bottom']) mat(n, { metalness: 1, ...grain(1) }); mat('pad', { metalness: 1, ...grain(.5) });
  for (const n of ['bezel', 'relief', 'key', 'numkey', 'macrokey', 'modA', 'modB', 'cap']) mat(n, grain(.35, false)); for (let i = 1; i < 7; i++) mat(`card${i}`, grain(.4, false));
  mat('capFace', { normalMap: peb }); mat('capFloor'); mat('logo', { roughness: .1 }); mat('brk', { roughness: .8 }); mat('ring', { color: '#c4c6c8', roughness: .4 }); mat('screen', { color: '#1e1f20', roughness: .42, specularIntensity: .5 }); mat('lit', { color: '#f4e7c0', roughness: .4 });
  mat('glass', { color: '#ffffff', roughness: .04, transmission: 1, ior: 1.45, thickness: .3 });
  for (const n of ['under', 'underN', 'underM']) mat(n, { roughness: .6 });
  const NAMED = { lid_cover: 'cover', lid_logo: 'logo', lid_bezel: 'bezel', lid_switch_mic: 'bezel', lid_switch_cam: 'bezel', lid_switch_mic_mark: 'relief', lid_switch_cam_mark: 'relief', lid_brk_mic: 'brk', lid_brk_cam: 'brk', tp_plate: 'deck', tp_space_a: 'deck', tp_space_b: 'deck', one_plate: 'deck', tp_pad: 'pad', one_pad: 'pad', base_power_rim: 'ring', mod_a: 'modA', mod_b: 'modB', shell_cap: 'cap', gpu_top: 'cap' };
  for (const n of ['base_bottom', 'base_release_l', 'base_release_r', 'base_latch_l', 'base_latch_r', 'shell_grille', 'gpu_grille']) NAMED[n] = 'bottom';
  const PREFIX = { key: 'key', num: 'numkey', macro: 'macrokey' };
  const slotOf = o => { const [a, b, c] = o.name.split('_'); return NAMED[o.name] || (c !== undefined && b !== 'frame' && PREFIX[a]) || (a === 'card' ? `card${b}` : o.name === 'led_cover' ? 'glass' : o.material === kit.litM ? 'lit' : null); };
  // --- the mark, cut into the flat top of the left end cap
  { const src = (groups.shell.visible ? P.shell_cap : P.gpu_top).geometry, face = { lo: new THREE.Vector3(0, MARK16.y, MARK16.z), up: new THREE.Vector3(0, ...MARK16.up), left: MARK16.left, width: MARK16.width, mid: MARK16.mid, only: x => x < -141 }, c = cutMark(src, { ...face, contour: boundary(src, face) });
    put('base', slot.cap, boxUV(c.rest, one)); put('base', slot.capFace, c.face); put('base', slot.capFloor, c.floor); }
  // --- behind the bezel: same parts as in Studio, set back so nothing touches the plastic
  { const shift = new THREE.Matrix4(), dz = .9; kit.inner.updateMatrixWorld(true); const inv = kit.lidIn.matrixWorld.clone().invert(); kit.inner.traverse(o => { if (o.isMesh) { shift.multiplyMatrices(inv, o.matrixWorld).premultiply(one.clone().makeTranslation(0, dz, 0)); put('lid', convert(o.material), boxUV(o.geometry, shift)); } });
    put('lid', convert(solid), boxUV(new THREE.BoxGeometry(345, .8, 248), new THREE.Matrix4().makeTranslation(0, 3.4, 143))); }
  // --- keys: legends follow the hollow tops, one texture for each half of the keyboard
  const legends = [];
  function legendSet(b, parts) {
    const c = b.draw.legends, { f } = b, W = f.x1 - f.x0, g = b.legends.geometry, x0 = b.group.position.x, uv = g.attributes.uv, p = g.attributes.position, n = g.attributes.normal, share = parts === 1 ? 1 : .56;
    for (let i = 0; i < parts; i++) {
      const from = i * (1 - share), cut = src => { const d = document.createElement('canvas'); d.width = Math.round(c.width * share); d.height = c.height; d.getContext('2d').drawImage(src, -from * c.width, 0); return canvasTex(d); };
      const name = `legend${legends.length}`; mat(name, { map: cut(c), transparent: true, roughness: .6 }); const white = slot[name].map; legends.push({ m: slot[name], b, white, get color() { return this.c ??= cut(rainbow(c)); } });
      const V = [], N = [], U = [], T = [], I = [], map = new Map(), hi = from + share;
      for (const k of b.keys) k.half = parts === 1 ? 0 : (k.x0 + k.x1) / 2 < (f.x0 + f.x1) / 2 ? 0 : 1;
      const wide = b.keys.find(k => k.x1 - k.x0 > 60), at = v => b.keys.find(k => k.x0 - .01 <= p.getX(v) && k.x1 + .01 >= p.getX(v) && k.z0 - .01 <= p.getZ(v) && k.z1 + .01 >= p.getZ(v));
      for (let t = 0; t < g.index.count; t += 3) { const v = [0, 1, 2].map(k => g.index.getX(t + k)), k = at(v[0]); if (!k || k === wide || k.half !== i) continue; for (const j of v) { if (!map.has(j)) { map.set(j, map.size); V.push(p.getX(j) + x0, p.getY(j) + .012, p.getZ(j)); N.push(n.getX(j), n.getY(j), n.getZ(j)); U.push((uv.getX(j) - from) / share, uv.getY(j)); T.push(1, 0, 0, 1); } I.push(map.get(j)); } }
      put('base', slot[name], boundaryMesh(V, N, U, T, I));
      if (wide && wide.half === i) { const a = wide.x0 + 2, e = wide.x0 + 16, z0 = wide.z0 + 1.5, z1 = wide.z1 - 1.5, u = x => ((x - f.x0) / W - from) / share, v = z => 1 - (z - f.z0) / (f.z1 - f.z0), top = wide.mesh.geometry.boundingBox.max.y; if (u(e) < hi) put('base', slot[name], rect(a + x0, e + x0, z0, z1, top + .02, [[u(a), v(z0)], [u(e), v(z0)], [u(e), v(z1)], [u(a), v(z1)]], 1)); }
    }
  }
  if (main.legends) legendSet(main, 2); if (shown(num)) legendSet(num, 1);
  // --- what lies under the keys
  const under = [];
  for (const [b, n] of [[main, 'under'], [num, 'underN'], [macro, 'underM']]) if (shown(b)) {
    const { f } = b, x = b.group.position.x, made = {}, get = (k, make) => made[k] ??= canvasTex(make()); put('base', slot[n], rect(f.x0 + x + 4, f.x1 + x - 4, f.z0 + 4, f.z1 - 4, -1.25, [[4, 4], [-4, 4], [-4, -4], [4, -4]].map(([a, c]) => [(a < 0 ? 1 : 0) + a / (f.x1 - f.x0), (c < 0 ? 0 : 1) - c / (f.z1 - f.z0)]), 1));
    under.push({ o: slot[n], b, switches: () => get('s', b.draw.switches), glow: rgb => get(rgb ? 'gr' : 'g', () => { const c = drawSwitches(b.keys, Math.min(size, 2048), true); return rgb ? rainbow(c) : c; }), gaps: rgb => get(rgb ? 'pr' : 'p', () => { const c = drawGaps(b.keys, 1024); return rgb ? rainbow(c) : c; }) });
  }
  return { slotOf, paint(s) {
    const B = BEZEL16[s.bezel], K = KEYBOARD16[s.keyboard], silver = METAL.silver, on = s.backlight;
    paint(slot.bezel, B, {}); paint(slot.relief, B, {}); if (!B.clear) slot.relief.color.multiplyScalar(s.bezel === 'black' ? 1.5 : .85); slot.brk.color.set(B.clear ? '#2a2c2e' : '#121314');
    paint(slot.cover, silver, {}); paint(slot.deck, silver, {}); paint(slot.pad, silver, {}); slot.pad.roughness = .37; slot.pad.color.multiplyScalar(.93); paint(slot.bottom, silver, {}); slot.bottom.roughness = .48; slot.bottom.color.multiplyScalar(.96);
    for (const n of ['cap', 'capFace', 'capFloor']) paint(slot[n], { color: '#242527' }, { solid: n === 'capFloor' ? .34 : .54 }); slot.capFace.normalScale.setScalar(.8); slot.logo.color.set('#08090a'); slot.logo.specularIntensity = .6;
    s.cards.forEach((c, i) => paint(slot[`card${i + 1}`], CARD[c], { trans: .88, dist: 2.8 })); s.modules.forEach((m, i) => paint(slot[i ? 'modB' : 'modA'], MODULE[m].led ? MODULE.black : MODULE[m], {}));
    for (const [n, k] of [['key', K], ['numkey', KEYBOARD16.black], ['macrokey', KEYBOARD16.clear]]) { paint(slot[n], k, { solid: .48, glass: true, dist: 14, rough: .16, trans: .97 }); if (!k.clear) slot[n].color.set('#141516'); }
    for (const l of legends) { const k = l.b === main ? K : KEYBOARD16.black, rgb = !!k.rgb; l.m.opacity = k.legends ? 1 : 0; l.m.color.set('#eceded'); l.m.emissive.set(rgb ? '#ffffff' : '#e4ecff'); l.m.emissiveMap = rgb && on ? l.color : null; l.m.emissiveIntensity = on ? (rgb ? .5 : .12) : 0; }
    for (const u of under) { const k = u.b === main ? K : u.b === num ? KEYBOARD16.black : KEYBOARD16.clear, rgb = !!k.rgb; u.o.map = k.clear ? u.switches() : null; u.o.color.set(k.clear ? '#d8d8d6' : '#0a0a0b'); u.o.emissive.set(rgb ? '#ffffff' : '#dfe8ff'); u.o.emissiveMap = on ? (k.clear ? u.glow(rgb) : u.gaps(rgb)) : null; u.o.emissiveIntensity = on ? (k.clear ? .5 : .16) : 0; }
    slot.lit.emissive.set('#f3f5ff'); slot.lit.emissiveIntensity = on ? 1.6 : 0;
  } };
}
const boundaryMesh = (V, N, U, T, I) => { const g = new THREE.BufferGeometry(); for (const [k, a, n] of [['position', V, 3], ['normal', N, 3], ['uv', U, 2], ['tangent', T, 4]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(I), 1)); return g; };
