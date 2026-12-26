import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { HorizontalBlurShader } from 'three/examples/jsm/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/examples/jsm/shaders/VerticalBlurShader.js';
import { laptop12 } from './laptop12.js';
import { laptop13 } from './laptop13.js';
import { laptop16 } from './laptop16.js';

// glass: what only a glossy screen shows, how bright its sky is and a window of four panes behind the viewer, so the glass has something to reflect
// sky: top, horizon, bottom. boxes: [x, y, z, width, height, intensity, color], always facing the origin
const MOODS = {
  studio: { bg: '#f3f3f1', sky: ['#d2d1cf', '#6f6b68', '#c6c4c2'], sk: 1, boxes: [[0, 9, 1.5, 9, 7, 1.55, '#ffffff'], [-9, 4, 4, 4, 7, 2.8, '#fffaf3'], [9, 3, 1, 2.5, 7, 2.4, '#f6f8ff'], [-6, 6.2, -6, 7, 3, 1.05, '#fffdf9'], [7, 2, -8, 5, 4, .24, '#e8ddd0'], [0, 1.5, 10, 3, 2, .8, '#ffffff']], sun: ['#ffffff', 1.9, [-190, 420, 210]], shadow: .3, screen: .95, glass: [.3, [-5.2, 4.6, 6.4, 4.6, 5.4, .62, '#fbfdff']] },
  night: { bg: '#0d1014', sky: ['#4a4e55', '#43474d', '#4a4e55'], sk: 1, boxes: [[-8, 7, -6, 5, 2.5, .6, '#aebace'], [8, 6, -5, 2, 5, .4, '#aebace'], [3, 5, 9, 6, 3, .22, '#b9c2d0']], sun: ['#c3d2f2', .85, [-240, 330, 260]], shadow: .5, screen: .7, glass: [.5, [-5.2, 4.6, 6.4, 4.6, 5.4, .4, '#a9bcdc']] },
};
export async function createScene(canvas, reduced, onStatus = () => {}, onFail = () => {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const ratio = () => Math.min(Math.max(devicePixelRatio, 1.5), 2); renderer.setPixelRatio(ratio()); renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap; renderer.shadowMap.autoUpdate = false;
  RectAreaLightUniformsLib.init();
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 20, 6000), controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: .08, minDistance: 170, maxDistance: 1500, enablePan: false, maxPolarAngle: Math.PI * .97 });
  const pmrem = new THREE.PMREMGenerator(renderer), envs = {};
  function env(k, sharp = false) {
    const id = k + sharp; if (envs[id]) return envs[id];
    const m = MOODS[k], s = new THREE.Scene(), [a, b, c] = m.sky.map(x => new THREE.Color(x).multiplyScalar(sharp ? m.glass[0] : m.sk));
    s.add(new THREE.Mesh(new THREE.SphereGeometry(30, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: a }, b: { value: b }, c: { value: c } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b,c;varying vec3 d;void main(){float y=normalize(d).y;gl_FragColor=vec4(y>0.?mix(b,a,smoothstep(0.,.8,y)):mix(b,c,smoothstep(0.,.5,-y)),1.);}' })));
    for (const [x, y, z, w, h, i, col] of m.boxes) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q); }
    if (sharp) { const [x, y, z, w, h, i, col] = m.glass[1], q = new THREE.Group(), pane = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }); for (const a of [-1, 1]) for (const b of [-1, 1]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w / 2 - .12, h / 2 - .12), pane); o.position.set(a * w / 4, b * h / 4, 0); q.add(o); } q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q); }
    return envs[id] = pmrem.fromScene(s, sharp ? 0 : .03, .1, 100, sharp ? { size: 1024 } : {}).texture;
  }
  const aniso = renderer.capabilities.getMaxAnisotropy(), tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t; };
  await Promise.all([document.fonts.load('400 20px "Open Sans"'), document.fonts.ready]);
  // --- laptops, each built when it is first shown
  const make = { 12: laptop12, 13: laptop13, 16: laptop16 }, built = {}, build = id => built[id] ??= make[id]({ tex, small: Math.min(innerWidth, innerHeight) < 600, maxT: renderer.capabilities.maxTextureSize }).catch(e => { delete built[id]; throw e; });
  let L = null;
  // --- light and shadow
  const sun = new THREE.DirectionalLight('#fff', 1); sun.castShadow = true; sun.shadow.mapSize.setScalar(innerWidth < 860 ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 50, far: 1200 }); sun.shadow.radius = 5; sun.shadow.blurSamples = 16; sun.shadow.bias = -.0006; sun.shadow.normalBias = .6; scene.add(sun, sun.target); sun.target.position.set(0, 30, 90);
  const fill = new THREE.DirectionalLight('#fff', 0); scene.add(fill, fill.target); // for painted cases: lights the sides the main light does not reach, so every color can be judged
  const contact = contactShadow(renderer, scene);
  // --- state
  let st = null, want = null, dirty = true, lidDeg = 110, lidTo = 110, tween = null;
  const stale = () => { contact.stale = true; renderer.shadowMap.needsUpdate = true; dirty = true; };
  /** Resolves once the state is on screen. Only a change of laptop takes time. */
  async function apply(s) {
    want = s; if (L?.id === s.model) return show(s);
    const next = await build(s.model); if (want.model !== s.model) return; if (L) scene.remove(L.root); const first = !L; L = next; scene.add(L.root); st = null;
    Object.assign(sun.shadow.camera, { left: -L.shadow, right: L.shadow, top: L.shadow, bottom: -L.shadow }); sun.shadow.camera.updateProjectionMatrix(); show(want); if (!first) view(want.view, true);
  }
  function show(s) {
    const old = st, mood = MOODS[s.light]; st = s; L.apply(s, mood);
    if (!old || old.light !== s.light) { scene.background = new THREE.Color(mood.bg); scene.environment = env(s.light); L.room?.(env(s.light, true)); L.amb.value = { studio: 1, night: .3 }[s.light]; sun.color.set(mood.sun[0]); sun.intensity = mood.sun[1]; sun.position.set(...mood.sun[2]); contact.strength(mood.shadow); renderer.shadowMap.needsUpdate = true; }
    if (!old || old.keyboard !== s.keyboard) renderer.shadowMap.needsUpdate = true;
    if (!old || L.kit.layout(old) !== L.kit.layout(s)) stale();
    const deg = L.angle?.(s) ?? s.lid; if (!old) setLid(deg, true); else if (deg !== lidTo || old.fold !== s.fold) { const was = lidTo < 20; setLid(deg); if (s.view === 'front' && (was !== lidTo < 20 || old.fold !== s.fold)) view('front'); }
    mode(old); dirty = true;
  }
  function setLid(deg, now) { lidTo = deg; if (now || reduced()) { lidDeg = deg; poseLid(); } dirty = true; }
  function poseLid() { L.pose(lidDeg); stale(); }
  const tracing = () => !!st?.real && !!real_;
  /** Whether a part faces the camera. left: for cards, the side they are on. */
  function sees(part, left) {
    if (!L) return true; if (tracing() && st.view === 'underside') return part === 'bottom'; if (part === 'bottom') return camera.position.y < -40;
    const lid = L.lidIn; lid.updateWorldMatrix(true, false); const at = lid.localToWorld(new THREE.Vector3(0, 0, 110)), out = new THREE.Vector3(0, 1, 0).transformDirection(lid.matrixWorld), k = camera.position.clone().sub(at).normalize().dot(out);
    if (part === 'top') return k > .2; if (L.front?.(st)) return part === 'hinge'; if (camera.position.y < 10) return false; if (part === 'cards') return left === undefined || (camera.position.x < -60) === left && Math.abs(camera.position.x) > 60; return lidTo >= 20 && k < -.1;
  }
  const far = () => Math.max(1, 1.3 / camera.aspect); // a narrow picture needs more distance
  function view(name, now, mirror) {
    let [d, t, dist] = (tracing() ? L.deskViews : L.views)[name !== 'front' ? name : lidTo < 20 ? 'closed' : L.front?.(st) || 'front']; if (mirror !== undefined && d[0] < 0 !== mirror) { d = [-d[0], d[1], d[2]]; t = [-t[0], t[1], t[2]]; } const k = far(), to = new THREE.Vector3(...t), pos = new THREE.Vector3(...d).normalize().multiplyScalar(dist * k).add(to);
    controls.maxDistance = 1500 * k;
    if (now || reduced()) { tween = null; camera.position.copy(pos); controls.target.copy(to); controls.update(); }
    else { const s0 = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)), s1 = new THREE.Spherical().setFromVector3(pos.clone().sub(to)); let dt = s1.theta - s0.theta; dt = Math.atan2(Math.sin(dt), Math.cos(dt)); tween = { t: 0, s0, s1, dt, a: controls.target.clone(), b: to }; }
    dirty = true;
  }
  controls.addEventListener('change', () => dirty = true); controls.addEventListener('start', () => tween = null);
  // --- Realistic: separate path traced scene, loaded on first use
  let real_ = null, loading = null, keep = false;
  const kitOf = L => ({ ...L.kit, id: L.id, renderer, camera, root: L.root, base: L.base, lid: L.lid, lidIn: L.lidIn, P: L.P, state: () => st, lidDeg: () => lidDeg, fail: e => { console.warn('Realistic stopped:', e?.message || e); real_ = null; onFail(e); } }), sceneKey = () => L.id + L.kit.layout(st);
  function rig() { const on = tracing(); camera.fov = on ? 30 : 26; controls.maxPolarAngle = on ? Math.PI * .475 : Math.PI * .97; renderer.setPixelRatio(on ? Math.min(Math.max(devicePixelRatio, 1), 1.5) : ratio()); resize(); }
  function mode(old) {
    if (!st.real) { if (old?.real || real_?.on) { if (real_) { real_.stop(); real_.on = false; } rig(); view(st.view, true); onStatus(''); contact.stale = true; renderer.shadowMap.needsUpdate = true; } return; }
    if (real_ && real_.key !== sceneKey()) { keep = real_.on && real_.key.startsWith(L.id); real_.stop(); real_.dispose(); real_ = null; } // another laptop or arrangement of modules is a new traced scene
    if (real_) { real_.apply(st); if (!real_.on) enter(); return; }
    if (loading) return; const key = sceneKey(), kit = kitOf(L); onStatus('Loading Realistic');
    loading = import('./realistic/index.js').then(async m => { const e = await m.createRealistic(kit, onStatus); e.key = key; loading = null; if (!st.real || key !== sceneKey()) { e.stop(); if (key !== sceneKey()) { e.dispose(); if (st.real) mode(st); } else real_ = e; return; } real_ = e; e.apply(st); enter(); }).catch(e => { loading = null; kit.fail(e); });
  }
  function enter() { real_.on = true; rig(); if (!keep) view(st.view, true); keep = false; real_.start(); }
  const draw = () => {
    if (tracing()) { real_.present(); dirty = false; return; }
    const below = camera.position.y < 0; scene.environmentRotation.x = below ? Math.PI : 0; scene.environmentIntensity = below ? .88 : 1; // move the softboxes below the laptop for the underside
    if (L.fill) { fill.target.position.copy(controls.target); fill.position.copy(camera.position); const away = 1 - Math.max(0, camera.position.clone().sub(controls.target).normalize().dot(sun.position.clone().sub(sun.target.position).normalize())); fill.intensity = L.fill[st.light] * THREE.MathUtils.smoothstep(away, .15, .9) * (camera.position.y < 0 ? .6 : 1); } else fill.intensity = 0;
    if (contact.stale) { contact.update(); }
    L.before?.(renderer, scene, camera); renderer.render(scene, camera); dirty = false;
  };
  let last = 0;
  function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (Math.abs(lidDeg - lidTo) > .05) { lidDeg += (lidTo - lidDeg) * (1 - Math.exp(-dt * 7)); if (Math.abs(lidDeg - lidTo) <= .05) lidDeg = lidTo; poseLid(); dirty = true; }
    if (tween) { tween.t = Math.min(1, tween.t + dt / .8); const e = 1 - (1 - tween.t) ** 3, { s0, s1, dt: w } = tween; controls.target.lerpVectors(tween.a, tween.b, e); camera.position.setFromSpherical(new THREE.Spherical(s0.radius + (s1.radius - s0.radius) * e, s0.phi + (s1.phi - s0.phi) * e, s0.theta + w * e)).add(controls.target); camera.lookAt(controls.target); dirty = true; if (tween.t === 1) tween = null; }
    else controls.update();
    if (dirty) { if (tracing()) { dirty = false; real_.moved(); if (!real_.ready) renderer.render(scene, camera); } else draw(); }
  }
  /** Keeps the angle someone turned the laptop to, and only corrects the distance. */
  function resize() { const r = canvas.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; const first = camera.aspect === 1; renderer.setSize(r.width, r.height, false); const old = far(); camera.aspect = r.width / r.height; innerWidth > 860 && !document.body.classList.contains('bare') ? camera.setViewOffset(r.width, r.height, 0, 26, r.width, r.height) : camera.clearViewOffset(); camera.updateProjectionMatrix(); if (st && !first && far() !== old) { if (tween) view(st.view, true); else { controls.maxDistance = 1500 * far(); camera.position.sub(controls.target).multiplyScalar(far() / old).add(controls.target); controls.update(); } } real_?.resize(); dirty = true; }
  new ResizeObserver(resize).observe(canvas.parentElement); resize();
  return {
    apply, view, sees, setLid, draw, get real() { return real_; },
    basePoint(x, y, z) { L.base.updateWorldMatrix(true, false); camera.updateMatrixWorld(); const q = L.base.localToWorld(new THREE.Vector3(x, y, z)).project(camera); return [(q.x + 1) / 2 * canvas.width, (1 - q.y) / 2 * canvas.height]; },
    markMask: () => L.markMask(), mark(on) { L.mark(on); dirty = true; },
    lidPoint(x, y, z) { L.lidIn.updateWorldMatrix(true, false); camera.updateMatrixWorld(); const q = L.lidIn.localToWorld(new THREE.Vector3(x, y, z)).project(camera); return [(q.x + 1) / 2 * canvas.width, (1 - q.y) / 2 * canvas.height]; },
    orbit(a, b, zoom = 1) { tween = null; const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)); s.theta += a; s.phi = Math.min(controls.maxPolarAngle, Math.max(.05, s.phi + b)); s.radius = Math.min(controls.maxDistance, Math.max(controls.minDistance, s.radius * zoom)); camera.position.setFromSpherical(s).add(controls.target); controls.update(); dirty = true; }, start: () => requestAnimationFrame(loop), settled: () => st === want && !dirty && !tween && lidDeg === lidTo, camera, controls, get parts() { return L.P; }, get laptop() { return L; }, renderer, scene,
    info: () => ({ ...L.info(), bg: '#' + scene.background.getHexString(), cam: camera.position.toArray().map(Math.round) }),
  };
}
// Depth from below, blurred. Two layers: a tight one at the feet and a wide one.
function contactShadow(renderer, scene) {
  const S = 760, N = 512, g = new THREE.Group(); g.position.set(0, .05, 30); scene.add(g);
  const cam = new THREE.OrthographicCamera(-S / 2, S / 2, S / 2, -S / 2, 0, 260); cam.rotation.x = Math.PI / 2; g.add(cam);
  const dm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { r: { value: 40 } }, vertexShader: 'varying float h;void main(){vec4 w=modelMatrix*vec4(position,1.);h=w.y;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'uniform float r;varying float h;void main(){gl_FragColor=vec4(0.,0.,0.,exp(-max(h,0.)/r));}' });
  const full = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), fcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), hb = new THREE.ShaderMaterial(HorizontalBlurShader), vb = new THREE.ShaderMaterial(VerticalBlurShader); hb.depthTest = vb.depthTest = false; hb.uniforms = THREE.UniformsUtils.clone(hb.uniforms); vb.uniforms = THREE.UniformsUtils.clone(vb.uniforms);
  const layers = [[14, [1.2, .6], 1], [70, [7, 4, 2], .75]].map(([r, blur, k]) => { const a = new THREE.WebGLRenderTarget(N, N), b = new THREE.WebGLRenderTarget(N, N), m = new THREE.MeshBasicMaterial({ map: a.texture, color: 0, transparent: true, depthWrite: false, toneMapped: false }), q = new THREE.Mesh(new THREE.PlaneGeometry(S, S).rotateX(-Math.PI / 2), m); q.scale.z = -1; q.renderOrder = -1; g.add(q); return { r, blur, k, a, b, m, q }; });
  return {
    stale: true, strength(v) { for (const l of layers) l.m.opacity = Math.min(1, v * l.k * 1.5); },
    update() {
      this.stale = false; const bg = scene.background, ca = renderer.getClearAlpha(), au = renderer.shadowMap.needsUpdate; scene.background = null; renderer.setClearAlpha(0); renderer.shadowMap.needsUpdate = false; layers.forEach(l => l.q.visible = false); scene.overrideMaterial = dm;
      for (const l of layers) {
        dm.uniforms.r.value = l.r; renderer.setRenderTarget(l.a); renderer.clear(); scene.overrideMaterial = dm; renderer.render(scene, cam); scene.overrideMaterial = null;
        for (const b of l.blur) { hb.uniforms.tDiffuse.value = l.a.texture; hb.uniforms.h.value = b / N; full.material = hb; renderer.setRenderTarget(l.b); renderer.render(full, fcam); vb.uniforms.tDiffuse.value = l.b.texture; vb.uniforms.v.value = b / N; full.material = vb; renderer.setRenderTarget(l.a); renderer.render(full, fcam); }
      }
      renderer.setRenderTarget(null); renderer.setClearAlpha(ca); renderer.shadowMap.needsUpdate = au; scene.background = bg; layers.forEach(l => l.q.visible = true);
    },
  };
}
