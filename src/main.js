import './style.css';
import { createScene } from './scene.js';
import { MODELS, SHELL12, CAP12, PAD12, KEYBOARD12, FOLD, KEYBOARD, KEYBOARD16, BEZEL, BEZEL16, METAL, CARD, MODULE, POSITION, BESIDE, TOUCHPAD, BAY, FITS, LIGHT, VIEW, clean, toHash, fromHash } from './options.js';
const $ = s => document.querySelector(s), el = (t, p = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(p)) k in e && k !== 'role' ? e[k] = v : e.setAttribute(k, v); e.append(...c); return e; };
const mq = matchMedia('(prefers-reduced-motion: reduce)');
let state = location.hash.length > 1 ? fromHash(location.hash) : clean({}), scene = null, slot = -1, side = -1, openLid = state.lid > 5 ? state.lid : 110, panel = null;
const last = { [state.model]: state }; // each laptop keeps its own choices while the page is open
const syncs = []; let rows = []; const sync = () => { if (panel !== state.model) build(); syncs.forEach(f => f()); rows.forEach(f => f()); document.querySelectorAll('[role=radiogroup]').forEach(rove); };
// --- pick-one groups: one tab stop, arrow keys move and choose, as with native radio buttons
const rove = g => { const l = [...g.children].filter(b => !b.disabled), on = l.find(b => b.ariaChecked === 'true' || b.getAttribute('aria-checked') === 'true') || l[0]; for (const b of g.children) b.tabIndex = b === on ? 0 : -1; };
const pickOne = (box, label) => { box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', label); box.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...box.children].filter(b => !b.disabled), n = l[(l.indexOf(document.activeElement) + d + l.length) % l.length]; n.click(); n.focus(); }); return box; };
const radio = (text, props = {}) => { const b = el('button', { type: 'button', role: 'radio', ...props }, text); return b; }, check = (b, on) => b.setAttribute('aria-checked', on);
// Safari allows about 100 address changes in 30 seconds and throws after that
let hashAt = 0, hashTimer; const writeHash = () => { clearTimeout(hashTimer); const put = () => { hashAt = Date.now(); try { history.replaceState(null, '', '#' + toHash(state)); } catch { /* the page works without it */ } }, wait = 350 - (Date.now() - hashAt); if (wait <= 0) put(); else hashTimer = setTimeout(put, wait); };
const full = o => o.name + (o.pro ? ' (13 Pro)' : '');
let mt; const say = (t, undo) => { $('#msg').replaceChildren(t, ...(undo ? [el('button', { type: 'button', onclick: () => { undo(); say('Restored.'); } }, 'Undo')] : [])); clearTimeout(mt); mt = setTimeout(() => $('#msg').replaceChildren(), undo ? 8000 : 4000); };
/** Turns the laptop when the part that was just changed faces away. Nothing moves when the part is already in sight. */
function look(part, left) { if (!scene || scene.sees(part, left)) return; const v = { top: 'lid', bottom: 'underside' }[part] || 'front'; set({ view: v, ...(state.fold ? { fold: 'laptop' } : {}), ...(state.lid < 20 && ['bezel', 'keyboard', 'deck', 'modules', 'trackpad', 'hinge'].includes(part) ? { lid: openLid } : {}) }); scene.view(v, false, left); }
/** Resolves when the change is on screen. Only switching to a laptop for the first time has to load something. */
async function set(patch, { hash = true } = {}) {
  if (state.model === '12' && state.fold !== 'laptop' && !('fold' in patch) && ('lid' in patch || patch.view && patch.view !== 'front')) patch = { ...patch, fold: 'laptop' }; // these only make sense with the keyboard up
  const before = state, viewChanged = patch.view && patch.view !== state.view, other = patch.model !== state.model && MODELS[patch.model];
  state = clean(patch, other ? { ...(last[patch.model] || other.defaults), light: state.light, real: state.real, view: state.view, lid: Math.min(state.lid, other.maxLid), screen: state.screen, backlight: state.backlight, power: state.power } : state); last[state.model] = state; if (state.lid > 5) openLid = state.lid; if (other) slot = side = -1;
  if (hash) writeHash(); sync(); if (!scene) return;
  const now = state, busy = other && setTimeout(() => { $('#load').textContent = 'Loading model'; $('#load').hidden = false; }, 150);
  try { const done = scene.apply(now); if (viewChanged && !other) scene.view(now.view); await done; }
  catch (e) { console.error(e); if (state === now) { state = before; sync(); writeHash(); } say(`${MODELS[now.model].name} could not be loaded.`); }
  finally { if (busy) { clearTimeout(busy); $('#load').hidden = true; } }
}
// --- option rows
function swatches(table, key, label, out, get, put) {
  const box = pickOne(el('div', { className: 'sw' }), label);
  for (const [id, o] of Object.entries(table)) {
    const i = el('i'); i.style.setProperty('--c', o.color); i.style.setProperty('--a', o.accent || ''); i.style.setProperty('--b', o.accent2 || ''); if (o.legends) i.textContent = 'A';
    const b = radio('', { className: [o.clear && 'clear', o.accent && 'two', o.legends && 'legend', o.rgb && 'rgb', o.led && 'led'].filter(Boolean).join(' ') }); b.append(i); b.setAttribute('aria-label', full(o)); b.onpointerenter = e => { if (e.pointerType === 'mouse') out.textContent = full(o); }; b.onpointerleave = () => rows.forEach(f => f()); b.dataset.opt = key; b.dataset.val = id; b.onclick = () => put(id); box.append(b);
    rows.push(() => check(b, get() === id));
  }
  return box;
}
const group = (label, out, ...c) => el('fieldset', {}, el('legend', {}, el('span', {}, label), out), ...c);
function row(label, key, table) { const out = el('output'); rows.push(() => out.textContent = full(table[state[key]])); return group(label, out, swatches(table, key, label, out, () => state[key], id => { set({ [key]: id }); look(key); })); }
/** Plain text buttons. can(id) says whether a choice fits the other parts; put changes what a click does. */
function choice(label, key, table, { can = () => true, put = id => set({ [key]: id }), show = () => true } = {}) {
  const out = el('output'), box = pickOne(el('div', { className: Object.keys(table).length === 4 ? 'slots pairs' : 'slots' }), label), g = group(label, out, box);
  for (const [id, name] of Object.entries(table)) { const b = radio(name); b.dataset.opt = key; b.dataset.val = id; b.onclick = () => put(id); rows.push(() => { check(b, state[key] === id); b.disabled = !can(id); }); box.append(b); }
  rows.push(() => { out.textContent = table[state[key]]; g.hidden = !show(); }); return g;
}
/** Swatches for several places of the same kind, set all at once or one by one. */
function places(label, key, table, all, names, at, choose, show = () => true) {
  const out = el('output'), slots = pickOne(el('div', { className: 'slots' }), `${label}: which one`), attr = key === 'cards' ? 'slot' : 'side';
  [all, ...names].forEach((n, k) => { const b = radio(n); b.dataset[attr] = k - 1; b.onclick = () => { choose(k - 1); sync(); }; rows.push(() => { check(b, at() === k - 1); if (k) b.title = `${n}: ${table[state[key][k - 1]].name}`; }); slots.append(b); });
  const cur = () => at() >= 0 ? state[key][at()] : new Set(state[key]).size === 1 ? state[key][0] : null, g = group(label, out, slots, swatches(table, key, label, out, cur, id => { set({ [key]: state[key].map((c, i) => at() < 0 || at() === i ? id : c) }); look(key, key === 'cards' && at() >= 0 ? at() < state.cards.length / 2 : undefined); }));
  rows.push(() => { out.textContent = cur() ? table[cur()].name : 'Mixed'; g.hidden = !show(); }); return g;
}
const cards = () => places('Expansion cards', 'cards', CARD, 'All slots', MODELS[state.model].slots, () => slot, k => { slot = k; });
/** One click for the whole case. Cards and touchpad follow as long as they matched the case before. */
function whole() {
  const out = el('output'), cur = () => state.top === state.bottom && state.top === state.hinge ? state.top : null; rows.push(() => out.textContent = cur() ? SHELL12[cur()].name : 'Mixed');
  return group('Color', out, swatches(SHELL12, 'color', 'Color', out, cur, id => { const was = cur(), pad = c => c === 'lavender' ? 'lavender' : 'gray'; set({ top: id, bottom: id, hinge: id, ...(was && state.cards.every(c => c === was) ? { cards: state.cards.map(() => id) } : {}), ...(was && state.trackpad === pad(was) ? { trackpad: pad(id) } : {}) }); }));
}
const PANEL = {
  12: () => [whole(), choice('Position', 'fold', Object.fromEntries(Object.entries(FOLD).map(([k, f]) => [k, f.name]))), row('Top cover', 'top', SHELL12), row('Bottom cover', 'bottom', SHELL12), row('Hinge caps', 'hinge', CAP12), row('Touchpad', 'trackpad', PAD12), row('Keyboard', 'keyboard', KEYBOARD12), el('p', { className: 'help' }, 'The keyboard deck comes in one color. Colored cards are USB-C; other ports come in fewer colors.'), cards()],
  13: () => [row('Bezel', 'bezel', BEZEL), row('Keyboard', 'keyboard', KEYBOARD), row('Top cover', 'top', METAL), row('Input cover', 'deck', METAL), row('Bottom cover', 'bottom', METAL), el('p', { className: 'help' }, 'Graphite is a Laptop 13 Pro finish. Check part compatibility before buying.'), cards()],
  16: () => [row('Bezel', 'bezel', BEZEL16), row('Keyboard', 'keyboard', KEYBOARD16), choice('Keyboard position', 'position', POSITION),
    choice('Beside the keyboard', 'beside', BESIDE, { put: id => set({ beside: id, ...(id !== 'small' && state.position === 'center' ? { position: 'left' } : {}) }) }), // these two need the space of both small modules
    places('Small modules', 'modules', MODULE, 'Both', ['Left', 'Right'], () => side, k => { side = k; }, () => state.beside === 'small'),
    choice('Touchpad', 'touchpad', TOUCHPAD), choice('Touchpad position', 'pad', POSITION, { can: id => FITS[state.position].includes(id), show: () => state.touchpad === 'three' }), choice('Expansion bay', 'bay', BAY), cards()],
};
function build() { panel = state.model; rows = []; $('#opts').replaceChildren(...PANEL[panel]()); document.title = `${MODELS[panel].name} color preview`; $('h1').textContent = document.title; }
for (const [id, m] of Object.entries(MODELS)) { const b = radio(m.name); b.dataset.opt = 'model'; b.dataset.val = id; b.onclick = () => set({ model: id }); syncs.push(() => check(b, state.model === id)); $('#models').append(b); }
pickOne($('#models'), 'Laptop');
// --- toolbar
function seg(label, items, one = true) { const s = el('div', { className: one ? 'seg' : 'seg flip' }); if (one) pickOne(s, label); else { s.setAttribute('role', 'group'); s.setAttribute('aria-label', label); } for (const [text, on, fn, key, val] of items) { const b = one ? radio(text) : el('button', { type: 'button' }, text); b.dataset.opt = key; b.dataset.val = val; b.onclick = fn; syncs.push(() => one ? check(b, on()) : b.setAttribute('aria-pressed', on())); s.append(b); } return s; }
const more = el('button', { type: 'button', id: 'more', 'aria-expanded': 'false', 'aria-label': 'View and lid' }, 'View', el('span', {}, ' and lid')); more.onclick = () => more.setAttribute('aria-expanded', $('#tools').classList.toggle('open')); // only shown where the toolbar would push the colors off the screen
$('#tools').append(
  seg('Lighting', Object.entries(LIGHT).map(([k, n]) => [n, () => state.light === k, () => set({ light: k }), 'light', k])),
  seg('Rendering', [['Realistic', () => state.real, () => set({ real: !state.real }), 'real', 'toggle']], false), more,
  seg('View', Object.entries(VIEW).map(([k, n]) => [n, () => state.view === k, () => { set({ view: k }); scene?.view(k); }, 'view', k])),
  seg('Laptop', [['Lid open', () => state.lid > 5, () => set({ lid: state.lid > 5 ? 0 : openLid }), 'lid', 'toggle'], ['Screen', () => state.screen, () => set({ screen: !state.screen }), 'screen', 'toggle'], ['Backlight', () => state.backlight, () => { const need = state.model === '12' && !KEYBOARD12[state.keyboard].lit; set({ backlight: !state.backlight, ...(need ? { keyboard: 'backlit' } : {}) }); if (need) say('Switched to the backlit keyboard.'); }, 'backlight', 'toggle'], ['Power light', () => state.power, () => set({ power: !state.power }), 'power', 'toggle']], false));
const HEAVY = 'Realistic works your graphics card hard. Older devices can slow down, and batteries drain faster.';
{ const b = $('button[data-opt=real]'); b.title = HEAVY; b.setAttribute('aria-describedby', 'heavy'); }
// The warning shows once per visit, however Realistic was turned on
let warned = false; const note = $('#note'); $('#note-text').textContent = $('#heavy').textContent = HEAVY; $('#note-ok').onclick = () => { note.hidden = true; }; $('#note-off').onclick = () => { note.hidden = true; set({ real: false }); };
syncs.push(() => { if (!state.real) note.hidden = true; else if (!warned) { warned = true; note.hidden = false; setTimeout(() => { if (!note.contains(document.activeElement)) note.hidden = true; }, 12000); } });
$('#copy').onclick = async () => {
  hashAt = 0; writeHash(); const link = location.href.split('#')[0] + '#' + toHash(state); let ok = false;
  try { await navigator.clipboard.writeText(link); ok = true; } catch { const t = el('textarea', { value: link }); document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } t.remove(); $('#copy').focus(); }
  say(ok ? 'Link copied.' : 'Could not copy. Use the address bar instead.');
};
$('#save').onclick = () => { if (!scene) return; scene.draw(); try { $('#c').toBlob(b => { if (!b) return say('Could not save the image.'); const a = el('a', { href: URL.createObjectURL(b), download: `laptop-${state.model}-colors.png` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); say('Image saved.'); }, 'image/png'); } catch { say('Could not save the image.'); } };
$('#reset').onclick = () => { slot = side = -1; const was = structuredClone(state), d = structuredClone(MODELS[state.model].defaults); set(d); scene?.view(d.view); say('Reset to defaults.', () => { set(was); scene?.view(was.view); $('#reset').focus(); }); };
// --- only the picture: hides everything except the button that brings the rest back
{ const c = document.body.classList, b = $('#ui'); let scroll = 0, idle;
  const wake = () => { c.remove('idle'); clearTimeout(idle); if (c.contains('bare')) idle = setTimeout(() => c.add('idle'), 2500); };
  const bare = on => { if (on) scroll = scrollY; c.toggle('bare', on); b.textContent = on ? 'Show UI' : 'Hide UI'; if (!on) scrollTo(0, scroll); wake(); };
  b.onclick = e => { bare(!c.contains('bare')); if (e.detail) b.blur(); }; // keyboard focus keeps the button in sight, a click must not
  addEventListener('keydown', e => { if (e.key === 'Escape' && c.contains('bare')) bare(false); });
  for (const t of ['pointermove', 'pointerdown', 'keydown']) addEventListener(t, wake, { passive: true }); }
addEventListener('hashchange', () => { const n = fromHash(location.hash), v = n.view !== state.view; set(n, { hash: false }); if (v) scene?.view(n.view); });
sync();
const app = window.__app = { ready: false, set, get: () => structuredClone(state), view: (n, now) => { set({ view: n }); scene.view(state.view, now); }, lid: d => set({ lid: d }), info: () => scene.info(), settled: () => scene.settled(), get real() { return scene?.real; }, get scene() { return scene; } };
(async () => { try {
  const made = await createScene($('#c'), () => mq.matches || !!app.still, t => { $('#status').textContent = t; }, () => { set({ real: false }); say('Realistic could not start on this device.'); }); await made.apply(state); scene = made; scene.apply(state); scene.view(state.view, true); scene.start(); $('#load').hidden = true;
  $('#c').addEventListener('keydown', e => { const d = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key]; if (d) { e.preventDefault(); scene.orbit(...d); } if (e.key === '+' || e.key === '=') scene.orbit(0, 0, .9); if (e.key === '-') scene.orbit(0, 0, 1.1); });
  requestAnimationFrame(() => requestAnimationFrame(() => { app.ready = true; document.body.classList.add('ready'); }));
} catch (e) { console.error(e); $('#load').textContent = 'The 3D preview could not start. Check that WebGL is enabled, then reload.'; } })();
