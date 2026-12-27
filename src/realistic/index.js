// "Realistic": the laptop on a desk indoors, by day or at night, path traced. Loaded only when it is first chosen.
import * as THREE from 'three';
import { WebGLPathTracer } from 'three-gpu-pathtracer/src/core/WebGLPathTracer.js';
import { RenderTarget2DArray } from 'three-gpu-pathtracer/src/uniforms/RenderTarget2DArray.js';
import { bytes } from '../assets.js';
import { bvhBuilder } from './bvh.js';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { BEZEL, KEYBOARD, METAL, CARD } from '../options.js';
import { ACCENT, ACCENT2, drawLegends, drawSwitches } from '../keyboard.js';
import { boxUV, make, merge, hingeStrip, desk, innards, TILE } from './geometry.js';
import { random, blasted, pebble, image } from './textures.js';
import { parts12 } from './parts12.js';
import { parts16 } from './parts16.js';
import { poser } from './pose.js';
import { tune, pack, sync } from './tracer.js';
import { sequence } from './noise.js';
import * as S from './shaders.js';

const ROT = 50 * Math.PI / 180, // turns the room: sofa and floor lamp behind the laptop, window to the right
  MAXLENS = 14, // widest opening in mm: f/3.5 on a 50 mm lens
  adapted = x => x && 1.25 * x ** .4, // small lights look brighter once the eye is used to the dark
  wait = ms => new Promise(r => setTimeout(r, ms));
export async function createRealistic(kit, onStatus) {
  const { renderer, camera, base, lidIn, P, keys, f } = kit, wide = kit.id !== '13', gl = renderer.getContext();
  if (!renderer.capabilities.isWebGL2 || !gl.getExtension('EXT_color_buffer_float') || !gl.getExtension('OES_texture_float_linear')) throw new Error('float targets missing');
  const phone = Math.min(innerWidth, innerHeight) < 600, size = phone ? 1024 : 2048, quad = new FullScreenQuad(null);
  const pass = (m, target) => { const old = renderer.getRenderTarget(), ac = renderer.autoClear; renderer.autoClear = false; renderer.setRenderTarget(target); quad.material = m; quad.render(renderer); renderer.setRenderTarget(old); renderer.autoClear = ac; };
  const rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, ...o });
  // A shader this browser cannot compile must end in the plain message, not in a black picture
  let broken = false; renderer.debug.onShaderError = (g, program, vs, fs) => { broken = true; console.warn('Realistic shader:', (g.getProgramInfoLog(program) || g.getShaderInfoLog(fs) || g.getShaderInfoLog(vs) || '').slice(0, 400)); };
  // --- images
  const rooms = {}, room = name => rooms[name] ??= (async () => { // light and out-of-focus background, by day and at night
    const [hdr, photo] = await Promise.all([bytes(`desk/${name}.hdr`).then(panorama), image(`desk/${name}.jpg`)]), bg = rt(photo.image.width, photo.image.height, { wrapS: THREE.RepeatWrapping }), a = S.backdrop();
    a.uniforms.map.value = photo; pass(a, bg); a.dispose(); photo.image.close?.(); photo.dispose(); bg.texture.mapping = hdr.mapping = THREE.EquirectangularReflectionMapping; return { env: hdr, bg };
  })().catch(e => { delete rooms[name]; throw e; });
  const roomOf = s => s.light === 'night' ? 'night' : 'day'; let lit = roomOf(kit.state()), shownRoom = lit;
  const [first, oak, oakN, oakR] = await Promise.all([room(lit), image('desk/oak.jpg', true), image('desk/oak_normal.jpg'), image('desk/oak_rough.jpg')]); await wait(0);
  const N = phone ? 512 : 1024, blast = blasted(N, TILE); await wait(0); const peb = pebble(N, 12); await wait(0);
  const canvasTex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  let legendMaps, switchMap; if (!wide) { const LG = drawLegends(keys, size * 2), half = i => { const c = document.createElement('canvas'); c.width = LG.width / 2; c.height = LG.height; c.getContext('2d').drawImage(LG, -i * LG.width / 2, 0); return canvasTex(c); }; legendMaps = [half(0), half(1)]; switchMap = canvasTex(drawSwitches(keys, size)); }
  // --- materials. One persistent material per slot: options only change its values, so geometry and BVH stay as they are.
  const slot = {}, mat = (name, o = {}) => slot[name] = Object.assign(new THREE.MeshPhysicalMaterial({ side: THREE.DoubleSide, ...o }), { name });
  const grain = (s, r = true) => ({ normalMap: blast.normal, normalScale: new THREE.Vector2(s, s), ...(r ? { roughnessMap: blast.rough } : {}) });
  if (!wide) { for (const n of ['cover', 'deck', 'pad', 'power', 'bottom']) mat(n, { metalness: 1, ...grain(n === 'pad' || n === 'power' ? .5 : 1) });
  for (const n of ['bezel', 'relief', 'strip', 'key', 'key1', 'key2']) mat(n, grain(.35, false)); mat('stripFace', { normalMap: peb }); mat('stripFloor'); for (let i = 1; i < 5; i++) mat(`card${i}`, grain(.4, false));
  for (const i of [0, 1]) mat(`legend${i}`, { map: legendMaps[i], transparent: true, roughness: .6 });
  mat('logo', { roughness: .1 }); mat('brk', { roughness: .8 }); mat('under', { roughness: .6 }); mat('ring', { color: '#c4c6c8', roughness: .4 }); mat('screw', { metalness: 1, roughness: .32 }); mat('screen', { color: '#1e1f20', roughness: .3 }); }
  mat('desk', { color: '#fff', map: oak, normalMap: oakN, normalScale: new THREE.Vector2(.7, .7), roughnessMap: oakR, roughness: 1 });
  const m = (c, r, k = 0) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, metalness: k, side: THREE.DoubleSide });
  const I = { steel: m('#eeece7', .3, 1), dull: m('#8b8c8c', .42, 1), magnet: m('#f4f3f0', .2, 1), tray: m('#8b8d8f', .6), tape: m('#4b4d50', .42), tape2: m('#606368', .3), foam: m('#0c0d0e', .95), pcb: m('#16241c', .45), chip: m('#101112', .4), gold: m('#d0a050', .28, 1), tan: m('#a08a6c', .5), ribbon: m('#a8692c', .35), pad: m('#8f8878', .35, .8), back: m('#141516', .7) };
  // --- geometry from the studio model
  const groups = { base: new Map(), lid: new Map(), caps: new Map() }, put = (g, s, geo) => { const q = groups[g]; q.has(s) ? q.get(s).push(geo) : q.set(s, [geo]); }, other = new Map();
  const named = { lid_cover: 'cover', lid_logo: 'logo', lid_bezel: 'bezel', lid_switch_mic: 'bezel', lid_switch_cam: 'bezel', lid_switch_mic_mark: 'relief', lid_switch_cam_mark: 'relief', lid_brk_mic: 'brk', lid_brk_cam: 'brk', base_deck: 'deck', base_touchpad: 'pad', base_power: 'power', base_bottom: 'bottom', base_release_l: 'bottom', base_release_r: 'bottom', base_power_ring: 'ring', ...Object.fromEntries([1, 2, 3, 4].flatMap(i => [[`card_${i}`, `card${i}`], [`card_${i}_port`, `card${i}`]])) };
  const convert = o => { if (!other.has(o)) other.set(o, Object.assign(m('#fff', .5), { color: o.color.clone().multiplyScalar(o === kit.rubber ? .45 : 1), roughness: Math.max(.12, o.roughness), metalness: o.metalness, clearcoat: o.clearcoat || 0 })); return other.get(o); };
  const rect = (x0, x1, z0, z1, y, u, dir) => { const s = dir; return make([x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1], Array(4).fill([0, s, 0]).flat(), u.flat(), Array(4).fill([1, 0, 0, 1]).flat(), s > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]); };
  base.parent.updateMatrixWorld(true); const own = wide && (kit.id === '12' ? parts12 : parts16)(kit, { slot, mat, grain, canvasTex, put, rect, size, peb, convert, paint, solid: new THREE.MeshStandardMaterial({ color: '#0c0d0e', roughness: .8 }) }), rel = new THREE.Matrix4();
  for (const [g, root] of [['base', base], ['lid', lidIn], ...(kit.capsIn ? [['caps', kit.capsIn]] : [])]) {
    const inv = root.matrixWorld.clone().invert(), away = o => kit.skip.has(o) || kit.groups && Object.values(kit.groups).includes(o) && !o.visible;
    root.traverse(o => {
      if (!o.isMesh || o.name === 'lid_panel' || o.name === 'lid_hinge_cap' || o.name === 'shell_cap' || o.name === 'gpu_top') return; for (let q = o; q; q = q.parent) if (away(q)) return;
      rel.multiplyMatrices(inv, o.matrixWorld);
      const s = wide ? own.slotOf(o) : o.name.startsWith('key_') ? (() => { const id = o.name.slice(4); return ACCENT2.has(id) ? 'key2' : ACCENT.has(id) ? 'key1' : 'key'; })() : named[o.name] || (o.material === kit.screwM ? 'screw' : null); put(g, s ? slot[s] : convert(o.material), boxUV(o.geometry, rel));
    });
  }
  await wait(0); if (!wide) { const one = new THREE.Matrix4(), hs = hingeStrip(P.lid_hinge_cap.geometry); put('lid', slot.strip, boxUV(hs.rest, one)); put('lid', slot.stripFace, hs.face); put('lid', slot.stripFloor, hs.floor);
  for (const [k, l] of innards(random(21), I)) for (const g of l) put('lid', k, g); }
  if (!wide) { const xm = (f.x0 + f.x1) / 2, w = (f.x1 - f.x0) / 2, h = f.z1 - f.z0; // key legends: one small sheet per key, split over two maps
    for (const k of keys) for (const i of [0, 1]) { const a = Math.max(k.x0 + .5, i ? xm : -1e9), b = Math.min(k.x1 - .5, i ? 1e9 : xm); if (b - a < .2) continue; const o = f.x0 + i * w, U = x => (x - o) / w, V = z => 1 - (z - f.z0) / h, z0 = k.z0 + .4, z1 = k.z1 - .4; put('base', slot[`legend${i}`], rect(a, b, z0, z1, .055, [[U(a), V(z0)], [U(b), V(z0)], [U(b), V(z1)], [U(a), V(z1)]], 1)); }
    put('base', slot.under, rect(f.x0, f.x1, f.z0, f.z1, -1.74, [[0, 1], [1, 1], [1, 0], [0, 0]], 1)); }
  { const d = kit.id === '12' ? kit.picture : P.lid_display.geometry.boundingBox, q = kit.id === '13' ? .8 : 0, up = kit.state().fold === 'tent' ? [[1, 1], [0, 1], [0, 0], [1, 0]] : [[0, 0], [1, 0], [1, 1], [0, 1]]; put('lid', slot.screen, rect(d.min.x + q, d.max.x - q, d.min.z + q, d.max.z - q, d.min.y - .05, up, -1)); }
  const scene = new THREE.Scene(), laptop = new THREE.Group(), lidRoot = new THREE.Group(), baseRoot = new THREE.Group(), lidGeo = new THREE.Group(), capRoot = new THREE.Group(), capGeo = new THREE.Group(), places = [scene, baseRoot, lidGeo, capGeo], home = q => Math.max(0, places.indexOf(q.parent)); lidRoot.add(lidGeo); capRoot.add(capGeo); laptop.add(baseRoot, lidRoot, capRoot); scene.add(laptop); lidRoot.position.copy(kit.lid.position); lidGeo.position.copy(lidIn.position); if (kit.caps) { capRoot.position.copy(kit.caps.position); capGeo.position.copy(kit.capsIn.position); }
  const meshes = [], mesh = (parent, g, o) => { const q = new THREE.Mesh(g, o); parent.add(q); meshes.push(q); q.uuid = home(q) + q.uuid; }; // the generator sorts by uuid: table, base, lid, hinge caps
  for (const [g, root] of [['base', baseRoot], ['lid', lidGeo], ['caps', capGeo]]) for (const [o, l] of groups[g]) mesh(root, merge(l), o);
  mesh(scene, desk(), slot.desk);
  scene.environment = first.env; scene.background = first.bg.texture; scene.environmentRotation.y = scene.backgroundRotation.y = ROT;
  // --- path tracer
  const warn = console.warn; console.warn = (...a) => /WebGLPathTracer/.test(a[0]) || warn(...a); const pt = new WebGLPathTracer(renderer); console.warn = warn;
  pt.textureSize.set(size, size); pt.synchronizeRenderSize = false; pt.renderToCanvas = false; pt.filterGlossyFactor = .6; const full = pt._pathTracer, low = pt._lowResPathTracer, shader = full.material, bank = new RenderTarget2DArray(); low.material = shader; shader.textures = bank.texture; // kept here because the library offers no way to free it
  tune(shader); const dice = sequence(), list = shader.stratifiedTexture, following = list.next.bind(list); shader.uniforms.sobol.value = dice.texture; list.next = () => { following(); dice.next(); }; // the library asks for new numbers once per pass
  const blend = !!gl.getExtension('EXT_float_blend'); full.alpha = low.alpha = !blend;
  const target3 = float => { const t = new THREE.WebGLRenderTarget(4, 4, { count: float ? 3 : 2, type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: float }); if (float) t.textures[1].type = THREE.FloatType; else for (const x of t.textures) x.minFilter = x.magFilter = THREE.LinearFilter; return t; };
  let G = [target3(true), target3(true)], L = [rt(4, 4), rt(4, 4)], H = [rt(4, 4), rt(4, 4)]; const lowG = target3(true), seeded = target3(false), res = S.resolve(), acc = S.accumulate(), com = S.compose(), pre = S.present(), less = S.shrink(), soft = S.blurPass(), whole = rt(4, 4), small = [rt(4, 4), rt(4, 4), rt(4, 4), rt(4, 4)], sow = S.seed(), skyM = S.guideSky(), skyQ = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyM); skyQ.frustumCulled = false; const skyS = new THREE.Scene(); skyS.add(skyQ); skyM.uniforms.map.value = first.bg.texture; for (const x of [acc, com, sow]) x.uniforms.still && (x.uniforms.still.value = full.target.texture);
  const white = new THREE.Color('#fff'), guides = meshes.map((q, i) => { const g = S.guide(), slotted = q.material; g.uniforms.id.value = home(q) * 128 + i % 127 + 1; return { q, o: slotted, g, key: null, changed: false }; });
  // how many frames of light to keep: long on matte surfaces, short where reflections move
  const span = o => o.transmission > .5 ? 14.5 : o.metalness > .5 ? 14 : o.roughness < .3 ? 9 : 32;
  function syncGuides() { let any = false; for (const x of guides) { const { o, g } = x, q = g.uniforms; o.transmission > .5 ? q.color.value.copy(o.attenuationColor).lerp(white, .25) : q.color.value.copy(o.color); q.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity); q.map.value = o.map; q.emissiveMap.value = o.emissiveMap; q.flags.value.set(o.map ? 1 : 0, o.emissiveMap ? 1 : 0, o.transparent ? o.opacity : 1); const key = [o.color.getHex(), o.transmission, o.attenuationColor.getHex(), o.roughness, o.metalness, o.opacity, !!o.map].join(); if (x.key !== null && x.key !== key) x.changed = any = true; x.key = key; } return any; }
  let max = phone ? 128 : 256, /* the sequence is most even at powers of two */ state = null, gone = false, active = false, mode = 'move', need = true, lastMove = 0, scale = phone ? .3 : .45, fence = null, sent = 0, onDone = null, shown = 0,  moved = [1], timer = 0, lidDeg = null, flipped = null, stood = null, ready = false, stats = { refit: 0, builds: 0, moves: [], passMs: 0, compile: 0 }, passStart = 0, stopped = false, status = null, slow = false;
  const say = t => { if (t !== status) { status = t; onStatus(t); } };
  function pose() { // hinge angle, and upside down with the lid closed for the underside view
    const flip = state.view === 'underside', deg = flip ? 0 : kit.lidDeg(); const at = kit.follow && !flip ? [...kit.root.position.toArray(), ...kit.root.quaternion.toArray()].join() : ''; if (deg === lidDeg && flip === flipped && at === stood) return false; moved = flip !== flipped || at !== stood ? kit.caps ? [0, 1, 2] : [0, 1] : kit.caps ? [1, 2] : [1]; lidDeg = deg; flipped = flip; stood = at; lidRoot.rotation.x = -deg * Math.PI / 180;
    if (kit.follow) { if (flip) { lidRoot.position.copy(kit.lidRest); capRoot.rotation.x = 0; } else { lidRoot.position.copy(kit.lid.position); capRoot.rotation.copy(kit.caps.rotation); laptop.position.copy(kit.root.position); laptop.quaternion.copy(kit.root.quaternion); scene.updateMatrixWorld(true); return true; } }
    const r = kit.rest(state); laptop.rotation.set(flip ? 0 : r.tilt, 0, flip ? Math.PI : 0); laptop.position.set(0, flip ? r.flipped : r.y, 0); scene.updateMatrixWorld(true); return true;
  }
  const size2 = new THREE.Vector2();
  function sizes() { const c = renderer.domElement, w = c.clientWidth || 1, h = c.clientHeight || 1, cap = phone ? 5e5 : 1.7e6, d = Math.min(devicePixelRatio || 1, 1.5), k = Math.min(d, Math.sqrt(cap / (w * h))); return { w, h, k }; }
  const eye = new THREE.PerspectiveCamera(), prev = { vp: new THREE.Matrix4(), m: [0, 1, 2, 3].map(() => new THREE.Matrix4()), valid: false }, now_ = { vp: new THREE.Matrix4(), m: [0, 1, 2, 3].map(() => new THREE.Matrix4()) }; eye.matrixAutoUpdate = eye.matrixWorldAutoUpdate = false; let tick = 0, resting = 0, glossy = 0;
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  /** The view with one shared subpixel offset for the whole image. */
  function aim(w, h, i) { eye.matrixWorld.copy(camera.matrixWorld); eye.matrixWorldInverse.copy(camera.matrixWorldInverse); eye.projectionMatrix.copy(camera.projectionMatrix); eye.projectionMatrix.elements[8] += (halton(i, 2) - .5) * 2 / w; eye.projectionMatrix.elements[9] += (halton(i, 3) - .5) * 2 / h; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert(); return eye; }
  function drawGuide(t) {
    const old = renderer.getRenderTarget(), ac = renderer.autoClear; skyM.uniforms.inv.value.copy(eye.projectionMatrixInverse); skyM.uniforms.cam.value.copy(eye.matrixWorld); skyM.uniforms.rot.value.setFromMatrix4(new THREE.Matrix4().makeRotationY(scene.backgroundRotation.y).invert());
    const b = scene.background, e = scene.environment, sm = renderer.shadowMap.enabled; scene.background = scene.environment = null; for (const { q, o, g, changed } of guides) { q.material = g; q.visible = !(o.transparent && !o.opacity); g.uniforms.cap.value = span(o) * (changed ? -1 : 1); }
    renderer.setRenderTarget(t); renderer.autoClear = false; renderer.clear(); renderer.render(skyS, eye); renderer.render(scene, eye); renderer.shadowMap.enabled = sm; for (const { q, o } of guides) { q.material = o; q.visible = true; } scene.background = b; scene.environment = e; renderer.setRenderTarget(old); renderer.autoClear = ac;
  }
  const passes = () => mode === 'still' ? Math.floor(full.samples + 1e-3) : 0;
  function show() {
    const q = com.uniforms, W = H[0].width, Hh = H[0].height, fit = (t, k) => { const w = Math.ceil(W / k), h = Math.ceil(Hh / k); if (t.width !== w || t.height !== h) t.setSize(w, h); }; fit(whole, 1); small.forEach((t, i) => fit(t, i < 2 ? 8 : 32));
    q.hl.value = L[0].texture; q.hc.value = H[0].texture; q.still.value = full.target.texture; q.count.value = passes(); pass(com, whole);
    // two sizes of glow, from an eighth and a thirty-second of the picture
    for (const [from, a, b] of [[whole, small[0], small[1]], [small[0], small[2], small[3]]]) { less.uniforms.map.value = from.texture; less.uniforms.dir.value.set(1 / (a.width * 4), 1 / (a.height * 4)); pass(less, a); for (const [s, t, x, y] of [[a, b, 1 / a.width, 0], [b, a, 0, 1 / a.height]]) { soft.uniforms.map.value = s.texture; soft.uniforms.dir.value.set(x, y); pass(soft, t); } }
    const p = pre.uniforms; p.map.value = whole.texture; p.near.value = small[0].texture; p.far.value = small[2].texture; pass(pre, null); shown = performance.now();
  }
  /** Autofocus: the part of the laptop nearest to the middle of the picture. The opening is as wide as it can be while the rest of the laptop stays readable. */
  const lens = shader.uniforms.lens.value;
  function focus() {
    const { width: w, height: h } = lowG, dist = new Float32Array(w * h * 4), ids = new Uint16Array(w * h * 4), on = [], all = []; lens.set(0, 1);
    try { renderer.readRenderTargetPixels(lowG, 0, 0, w, h, dist, undefined, 1); renderer.readRenderTargetPixels(lowG, 0, 0, w, h, ids, undefined, 2); } catch { return; }
    for (let y = 1; y < h; y += 3) for (let x = 1; x < w; x += 3) { const i = (y * w + x) * 4, id = THREE.DataUtils.fromHalfFloat(ids[i + 3]), d = dist[i + 3]; if (id < .5 || !(d > 0)) continue; const u = (x / w - .5) * camera.aspect, v = y / h - .5; (id >= 128 ? on : all).push([d, Math.exp(-(u * u + v * v) / .03)]); }
    const l = on.length > 40 ? on : all; if (l.length < 40) return; l.sort((a, b) => a[0] - b[0]); let sum = 0, at = 0, d = 0; for (const p of l) sum += p[1]; for (const p of l) { at += p[1]; if (at >= sum / 2) { d = p[0]; break; } }
    const px = camera.projectionMatrix.elements[5] * full.target.height / 2, reach = Math.max(...[.05, .95].map(k => Math.abs(1 / d - 1 / l[l.length * k | 0][0]))) * px; lens.set(Math.min(MAXLENS, .0035 * full.target.height / Math.max(reach, 1e-6)) / 2, d);
  }
  const mark = cb => { fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); sent = performance.now(); onDone = cb; };
  const poll = () => { if (!fence) return true; if (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED) return false; gl.deleteSync(fence); fence = null; const f = onDone; onDone = null; f?.(performance.now() - sent); return true; };
  let mover = null; const refit = () => { const t = performance.now(); mover.apply(moved); stats.refit = performance.now() - t; };
  function moveFrame() {
    const swing = pose(); if (swing) { refit(); scale = Math.min(scale, .38); } // opening exposes far more work than the closed laptop, so start low
    const { w, h, k } = sizes(), lw = Math.round(Math.max(64, w * k * scale)), lh = Math.round(Math.max(48, h * k * scale)); camera.updateMatrixWorld(); tick = tick % 4096 + 1; pt.bounces = 4; pt.transmissiveBounces = 7; shader.uniforms.paired.value = 1; low.setSize(lw, lh); low.setCamera(aim(lw, lh, tick)); low.reset(); low.update(); if (low.samples < 1) return; // still compiling
    renderer.getDrawingBufferSize(size2); const W = size2.x, Hh = size2.y; if (G[0].width !== W || G[0].height !== Hh) { for (const t of [...G, ...L, ...H, seeded]) t.setSize(W, Hh); prev.valid = false; }
    // carry the still image over into the history before anything changes
    let light = L[0].texture, color = H[0].texture; const n = passes(); if (n && prev.valid) { const q = sow.uniforms; q.still.value = full.target.texture; q.hl.value = light; q.hc.value = color; q.ga.value = G[0].textures[0]; q.gb.value = G[0].textures[1]; q.gc.value = G[0].textures[2]; q.count.value = n; q.lens.value.set(lens.x * 2, lens.y, camera.projectionMatrix.elements[5] * full.target.height / 2); pass(sow, seeded); [light, color] = seeded.textures; }
    if (syncGuides()) glossy = 3; if (lowG.width !== lw || lowG.height !== lh) lowG.setSize(lw, lh); drawGuide(lowG); const q = acc.uniforms; q.lvp.value.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse);
    G.reverse(); aim(W, Hh, tick); drawGuide(G[0]); for (const x of guides) x.changed = false;
    now_.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); now_.m[1].copy(baseRoot.matrixWorld); now_.m[2].copy(lidGeo.matrixWorld); now_.m[3].copy(capGeo.matrixWorld); for (const i of [1, 2, 3]) q.motion.value[i].copy(now_.m[i]).invert().premultiply(prev.m[i]);
    const same = prev.valid && !glossy && now_.vp.elements.every((x, i) => Math.abs(x - prev.vp.elements[i]) < 1e-9) && !swing; resting = same ? resting + 1 : 0;
    q.low.value = low.target.texture; [q.la.value, q.lb.value, q.lc.value] = lowG.textures; [q.ga.value, q.gb.value, q.gc.value] = G[0].textures; q.pb.value = G[1].textures[1]; q.pc.value = G[1].textures[2]; q.hl.value = light;
    q.invP.value.copy(eye.projectionMatrixInverse); q.cam.value.copy(camera.matrixWorld); q.vp.value.copy(now_.vp); q.pvp.value.copy(prev.vp); q.rest.value = same ? 1 : 0; q.fresh.value = prev.valid ? 0 : 1; q.gloss.value = glossy ? 1.5 : 99; if (glossy) glossy--;
    L.reverse(); pass(acc, L[0]); const c = res.uniforms; c.hl.value = L[0].texture; [c.ga.value, c.gb.value, c.gc.value] = G[0].textures; c.hc.value = color; c.motion.value = q.motion.value; for (const k of ['invP', 'cam', 'vp', 'pvp', 'rest', 'fresh']) c[k].value = q[k].value; c.keep.value = same ? 1 / Math.min(24, 8 + resting) : .14; H.reverse(); pass(res, H[0]);
    prev.vp.copy(now_.vp); for (const i of [1, 2, 3]) prev.m[i].copy(now_.m[i]); prev.valid = true;
    need = false; mode = 'move'; show(); if (!ready) { ready = true; stats.compile = performance.now() - stats.t0; say('Rendering 0 %'); }
    mark(ms => { stats.moves.push([performance.now(), ms]); if (stats.moves.length > 400) stats.moves.shift(); const want = Math.sqrt(45 / Math.max(ms, 8)); scale = Math.min(phone ? .5 : .75, Math.max(phone ? .22 : .28, scale * Math.min(1.25, Math.max(.6, want)))); });
  }
  function startStill() { const { w, h, k } = sizes(); mode = 'still'; pt.bounces = 4; pt.transmissiveBounces = 7; shader.uniforms.paired.value = 0; full.setSize(w * k, h * k); camera.updateMatrixWorld(); full.setCamera(camera); focus(); full.reset(); dice.restart(); stopped = false; passStart = performance.now(); const last = stats.moves.at(-1)?.[1] || 200, est = last / (scale * scale) * 1.4; tile(est); }
  function tile(ms) { const n = Math.min(64, Math.max(1, Math.ceil(ms / 70))), x = Math.ceil(Math.sqrt(n)), y = Math.ceil(n / x); full.tiles.set(x, y); }
  function step() {
    if (!active || document.hidden || !poll()) return; const now = performance.now(); if (broken) throw new Error('shader not supported');
    if (need) return moveFrame(); if (mode === 'move') { if (now - lastMove < 260) return moveFrame(); startStill(); }
    if (stopped) return; const before = Math.floor(full.samples + 1e-3); full.update(); const n = Math.floor(full.samples + 1e-3);
    if (n > before) { if (n < 12 || performance.now() - shown > 160 || n >= max) show(); say(n >= max ? '' : slow && n < 3 ? 'Realistic is slow on this device.' : `Rendering ${Math.round(n / max * 100)} %`); if (n >= max) { stopped = true; stats.doneAt = performance.now(); } }
    mark(() => { if (n > before) { stats.passMs = performance.now() - passStart; passStart = performance.now(); slow = stats.passMs > 4000; tile(stats.passMs); } });
  }
  function pump() { clearTimeout(timer); if (!active || document.hidden) return; try { step(); } catch (e) { active = false; kit.fail(e); return; } if (!stopped || need || fence) timer = setTimeout(pump, fence ? 3 : 0); else timer = 0; }
  const kick = () => { if (active && !timer) timer = setTimeout(pump, 0); };
  const awake = () => { timer = 0; passStart = performance.now(); kick(); }; document.addEventListener('visibilitychange', awake);
  const touch = (delay = 0) => { need = true; stopped = false; lastMove = performance.now() - delay; if (ready) say('Rendering 0 %'); kick(); };
  // --- state to materials
  function paint(o, q, c) { // plastics and metals; every value is reset because a slot can change kind
    o.metalness = 0; o.transmission = 0; o.ior = 1.5; o.thickness = 0; o.attenuationDistance = Infinity; o.clearcoat = 0; o.specularIntensity = 1; const dark = q.color === METAL.graphite.color; o.color.set(q.color);
    if (q.metal) { o.metalness = 1; o.color.set(dark ? '#2f3032' : '#eae9e6'); o.roughness = dark ? .5 : .42; }
    else if (q.clear) { const t = new THREE.Color(q.color); o.color.copy(t); if (c.glass) o.color.set('#fff'); o.transmission = c.trans ?? .83; o.ior = 1.54; o.thickness = 1; o.roughness = c.rough ?? .3; o.attenuationColor.copy(t); o.attenuationDistance = c.dist ?? 4; }
    else o.roughness = c.solid ?? .5;
  }
  function apply(s) {
    const old = state; state = s; const lidOn = kit.lidDeg() > 2; wide ? own.paint(s) : paint13(s);
    slot.ring.emissive.set('#f6f8ff'); slot.ring.emissiveIntensity = s.power && lidOn ? .75 : 0; if (s.light === 'night') for (const o of Object.values(slot)) if (o !== slot.screen && o.emissiveMap !== undefined && o.emissive.getHex()) o.emissiveIntensity = adapted(o.emissiveIntensity); slot.screen.emissive.set('#fff'); slot.screen.emissiveMap = kit.wall; slot.screen.emissiveIntensity = s.screen && lidOn ? (s.light === 'night' ? .8 : 1.3) : 0; relight(s);
    if (old) { const t = performance.now(); pt.updateMaterials(); sync(pt, shader); stats.materials = performance.now() - t; touch(120); }
  }
  /** Changes the light in the room. Nothing in the scene moves, so nothing has to be rebuilt. */
  function relight(s) {
    const name = roomOf(s); if (name === lit) return; lit = name;
    room(name).then(({ env, bg }) => { if (lit !== name || gone) return; shownRoom = name; scene.environment = env; scene.background = skyM.uniforms.map.value = bg.texture; pt.updateEnvironment(); prev.valid = false; touch(120); }).catch(e => { if (!gone) { console.warn('Room not loaded:', e?.message || e); say('This light could not be loaded.'); } });
  }
  function paint13(s) {
    const B = BEZEL[s.bezel], K = KEYBOARD[s.keyboard];
    paint(slot.bezel, B, {}); paint(slot.relief, B, {}); if (!B.clear) slot.relief.color.multiplyScalar(B.color === BEZEL.black.color ? 1.5 : .85); for (const n of ['strip', 'stripFace', 'stripFloor']) paint(slot[n], B, { solid: n === 'stripFloor' ? .38 : .46, rough: n === 'stripFloor' ? .24 : .32 }); slot.stripFace.normalScale.setScalar(B.clear ? .8 : 1);
    slot.brk.color.set(B.clear ? '#66696b' : '#121314');
    for (const [n, k] of [['cover', 'top'], ['deck', 'deck'], ['bottom', 'bottom']]) paint(slot[n], METAL[s[k]], {}); for (const n of ['pad', 'power']) { paint(slot[n], METAL[s.deck], {}); slot[n].roughness = s.deck === 'silver' ? .37 : .4; slot[n].color.multiplyScalar(.93); }
    slot.logo.color.set(s.top === 'silver' ? '#08090a' : '#0a0b0c'); slot.logo.specularIntensity = .6; slot.screw.color.set(s.bottom === 'silver' ? '#b9b8b5' : '#4c4d50');
    s.cards.forEach((c, i) => paint(slot[`card${i + 1}`], CARD[c], { trans: .88, dist: 2.8 }));
    for (const [n, c] of [['key', null], ['key1', K.accent], ['key2', K.accent2]]) { paint(slot[n], c ? { color: c } : K, { solid: .48, glass: true, dist: 14, rough: .16, trans: .97 }); if (!K.clear && !c) slot[n].color.set('#141516'); }
    for (const i of [0, 1]) { const l = slot[`legend${i}`]; l.opacity = K.legends ? 1 : 0; l.color.set('#eceded'); l.emissive.set('#e4ecff'); l.emissiveIntensity = s.backlight ? .12 : 0; }
    slot.under.map = K.clear ? switchMap : null; slot.under.color.set(K.clear ? '#d8d8d6' : '#0a0a0b'); slot.under.emissive.set('#dfe8ff'); slot.under.emissiveIntensity = s.backlight ? (K.clear ? .28 : .1) : 0;
  }
  apply(kit.state()); lidDeg = null; const keepView = state.view; state = { ...state, view: 'front' }; pose(); state = { ...state, view: keepView };
  const builder = await bvhBuilder(); pt.setBVHWorker(builder); stats.t0 = performance.now(); await pt.setSceneAsync(scene, camera); builder.dispose(); pack(pt, shader); stats.builds = 1; stats.bvh = performance.now() - stats.t0;
  const count = pt._generator.generate.bind(pt._generator); pt._generator.generate = (...a) => { const b = pt._generator.bvh, r = count(...a); if (r.bvh !== b) stats.builds++; return r; };
  mover = poser(renderer, pt, shader, [baseRoot, lidGeo, ...(kit.caps ? [capGeo] : [])].map(g => meshes.filter(q => q.parent === g))); full.update(); full.reset(); if (pose()) refit();
  return {
    check: () => mover.check(), restartNoise: dice.restart,
    /** Frees everything on the graphics chip. The studio model keeps its own geometry and textures. */
    dispose() {
      gone = true; document.removeEventListener('visibilitychange', awake); if (fence) { gl.deleteSync(fence); fence = null; } pt.dispose(); low.dispose(); quad.dispose(); bank.dispose();
      for (const p of Object.values(rooms)) p.then(({ env, bg }) => { env.dispose(); bg.dispose(); }, () => {}); dice.texture.dispose(); for (const t of [...G, ...L, ...H, lowG, seeded, whole, ...small]) t.dispose(); for (const x of [acc, res, com, pre, less, soft, sow, skyM, ...guides.map(g => g.g)]) x.dispose(); skyQ.geometry.dispose();
      const free = v => { if (v?.isTexture || v?.isWebGLRenderTarget) v.dispose(); }, U = shader.uniforms; for (const { value: v } of Object.values(U)) { if (v === kit.wall) continue; free(v); if (v && !v.isTexture && typeof v === 'object') for (const w of Object.values(v)) free(w); } for (const v of Object.values(pt)) free(v);
      const maps = new Set([oak, oakN, oakR, blast.normal, blast.rough, peb]); for (const q of meshes) { q.geometry.dispose(); for (const k of ['map', 'emissiveMap', 'normalMap', 'roughnessMap']) if (q.material[k] && q.material[k] !== kit.wall) maps.add(q.material[k]); q.material.dispose(); } for (const t of maps) t.dispose(); renderer.debug.onShaderError = null;
    },
    apply, touch, stats, slot, scene, pt, get samples() { return need || mode === 'move' ? 0 : Math.floor(full.samples + 1e-3); }, get ready() { return ready; }, get lit() { return shownRoom; }, get done() { return stopped; }, get mode() { return mode; }, get scale() { return scale; }, get max() { return max; }, set max(v) { max = v; },
    start() { active = true; touch(); }, stop() { active = false; clearTimeout(timer); timer = 0; say(''); }, present() { if (ready) show(); }, moved() { touch(); }, resize() { touch(); },
  };
}
function panorama(buffer) { const d = new HDRLoader().setDataType(THREE.FloatType).parse(buffer), t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, THREE.FloatType); t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = true; t.needsUpdate = true; return t; }
