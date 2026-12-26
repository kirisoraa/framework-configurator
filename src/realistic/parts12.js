// What Realistic mode needs to know about the Laptop 12.
import * as THREE from 'three';
import { SHELL12, CAP12, PAD12, KEYBOARD12, CARD } from '../options.js';
import { GLASS } from '../laptop12.js';

/** Adds the slots and what is printed on glass and keys. Returns slotOf(mesh) and paint(state). */
export function parts12(kit, { mat, slot, grain, canvasTex, put, rect, paint }) {
  const { keys, f } = kit;
  for (const n of ['cover', 'bottom', 'deck']) mat(n, grain(.45, false)); for (const n of ['rim', 'rimD', 'foot', 'cap', 'pad', 'key', 'frame']) mat(n, grain(.25, false)); for (let i = 1; i < 5; i++) mat(`card${i}`, grain(.4, false));
  mat('logo', { roughness: .42 }); mat('screw', { metalness: 1, roughness: .32, color: '#b9ac98' }); mat('ring', { color: '#5b5e61', roughness: .4 }); mat('screen', { color: '#030304', roughness: .02, ior: GLASS }); mat('glass', { color: '#030304', roughness: .02, ior: GLASS }); mat('under', { color: '#0a0a0b', roughness: .7 });
  const NAMED = { lid_cover: 'cover', lid_lower: 'cover', lid_edge: 'rim', lid_edge_rear: 'rim', lid_logo: 'logo', lid_glass: 'glass', base_deck: 'deck', base_notch_l: 'deck', base_notch_r: 'deck', base_touchpad: 'pad', cap_l: 'cap', cap_r: 'cap' };
  for (const n of ['base_bottom', 'base_wall_l', 'base_wall_r', 'base_release_l', 'base_release_r']) NAMED[n] = 'bottom'; for (const n of ['base_edge', 'base_edge_rear', 'base_power', 'base_foot_rear']) NAMED[n] = 'rimD'; for (const n of ['base_foot_l', 'base_foot_r']) NAMED[n] = 'foot'; for (let i = 1; i < 5; i++) NAMED[`card_${i}`] = NAMED[`card_${i}_port`] = `card${i}`;
  const BY = new Map([[kit.screwM, 'screw'], [kit.slitM, 'ring'], [kit.frameM, 'frame'], [kit.keyM, 'key']]), slotOf = o => NAMED[o.name] || BY.get(o.material) || null;
  // --- legends, one small sheet per key, split over two maps
  const c = kit.legends, xm = (f.x0 + f.x1) / 2, w = (f.x1 - f.x0) / 2, h = f.z1 - f.z0;
  for (const i of [0, 1]) { const d = document.createElement('canvas'); d.width = c.width / 2; d.height = c.height; d.getContext('2d').drawImage(c, -i * c.width / 2, 0); mat(`legend${i}`, { map: canvasTex(d), transparent: true, roughness: .6, color: '#f4f4f3' }); }
  for (const k of keys) for (const i of [0, 1]) { if (k.x1 - k.x0 > 60) continue; const a = Math.max(k.x0 + .6, i ? xm : -1e9), b = Math.min(k.x1 - .6, i ? 1e9 : xm); if (b - a < .2) continue; const o = f.x0 + i * w, U = x => (x - o) / w, V = z => 1 - (z - f.z0) / h, z0 = k.z0 + .6, z1 = k.z1 - .6; put('base', slot[`legend${i}`], rect(a, b, z0, z1, -.1, [[U(a), V(z0)], [U(b), V(z0)], [U(b), V(z1)], [U(a), V(z1)]], 1)); }
  put('base', slot.under, rect(f.x0 + 4, f.x1 - 4, f.z0 + 4, f.z1 - 4, -2.6, [[0, 1], [1, 1], [1, 0], [0, 0]], 1)); const gaps = canvasTex(kit.gaps());
  kit.prints.forEach((q, i) => { const g = q.geometry.parameters, z = q.position.z; mat(`print${i}`, { map: canvasTex(q.material.map.image), transparent: true, roughness: .5, color: '#a9aaac' }); put('lid', slot[`print${i}`], rect(-g.width / 2, g.width / 2, z - g.height / 2, z + g.height / 2, .2, [[0, 0], [1, 0], [1, 1], [0, 1]], -1)); });
  return { slotOf, paint(s) {
    const A = SHELL12[s.top], D = SHELL12[s.bottom], on = s.backlight && KEYBOARD12[s.keyboard].lit, q = (n, color, solid) => paint(slot[n], { color }, { solid });
    q('cover', A.color, .6); q('rim', A.edge, .74); q('logo', A.logo, .42); q('bottom', D.color, .6); q('rimD', D.edge, .74); q('foot', D.foot || D.edge, .74); q('cap', CAP12[s.hinge].color, .66); q('pad', PAD12[s.trackpad].color, .5); q('deck', '#d5d5d5', .6); q('key', '#a4a4a4', .6); q('frame', '#111213', .5);
    s.cards.forEach((c, i) => paint(slot[`card${i + 1}`], CARD[c], { trans: .88, dist: 2.8 }));
    for (const i of [0, 1]) { const l = slot[`legend${i}`]; l.emissive.set('#eaf0ff'); l.emissiveMap = on ? l.map : null; l.emissiveIntensity = on ? .16 : 0; } slot.under.emissive.set('#dfe8ff'); slot.under.emissiveMap = on ? gaps : null; slot.under.emissiveIntensity = on ? .14 : 0;
  } };
}
