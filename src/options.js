// Colors are estimates sampled from official photos.
const solid = (name, color, extra = {}) => ({ name, color, ...extra });
const clear = (name, color, extra = {}) => ({ name, color, clear: true, ...extra });
export const BEZEL = {
  black: solid('Black', '#1f2021'), gray: solid('Gray', '#dfe4e3'), orange: solid('Orange', '#ee4f1a'), red: solid('Red', '#b3222b'), green: solid('Green', '#1f7048'), lavender: solid('Lavender', '#b5abca'),
  't-clear': clear('Translucent', '#cdd1cf'), 't-black': clear('Translucent Black', '#5d6365'), 't-orange': clear('Translucent Orange', '#ff6119'), 't-purple': clear('Translucent Purple', '#8d73c4'), 't-green': clear('Translucent Green', '#739a7c'),
};
export const KEYBOARD = {
  black: solid('Black', '#131415', { legends: true }), blank: solid('Blank', '#131415'), clear: clear('Clear', '#eeeeea'),
  lavender: solid('Black + Lavender', '#131415', { legends: true, accent: '#a99fc9', accent2: '#a99fc9', pro: true }), grayorange: solid('Black + Gray/Orange', '#131415', { legends: true, accent: '#7b7d7f', accent2: '#ee4a18', pro: true }),
};
export const METAL = { silver: solid('Silver', '#dad9d7', { metal: true }), graphite: solid('Graphite', '#37383a', { metal: true, pro: true }) };
export const CARD = {
  silver: solid('Silver', '#dad9d7', { metal: true }), graphite: solid('Graphite', '#37383a', { metal: true }), black: solid('Black', '#242526'), gray: solid('Gray', '#e2e3e2'), orange: solid('Orange', '#f2501c'), red: solid('Red', '#dd1438'), green: solid('Green', '#0a9a55'), lavender: solid('Lavender', '#cfc5e2'), sage: solid('Sage', '#a2bd9f'), bubblegum: solid('Bubblegum', '#f3bfc2'),
  't-clear': clear('Translucent', '#e2e6e4'), 't-black': clear('Translucent Black', '#70797b'), 't-orange': clear('Translucent Orange', '#ff6119'), 't-purple': clear('Translucent Purple', '#7d62c4'), 't-green': clear('Translucent Green', '#1fa85c'), 't-pink': clear('Translucent Pink', '#e58fb4'),
};
// --- Laptop 12. Sampled from Framework's photos of each part. color: textured plastic, edge: rubbery rim, foot: front feet where they differ from the rim.
export const SHELL12 = Object.fromEntries(Object.entries({
  sage: ['Sage', '#a9c3a5', '#7d8f87', '#6e7d76'], lavender: ['Lavender', '#d0c8f0', '#d9d9d6', '#bcbcbc', '#d6cdf3'], bubblegum: ['Bubblegum', '#f9c8c5', '#a9d0d2', '#e6b3b0'], gray: ['Gray', '#e8e8e8', '#5a5a5b', '#5c5c5c'], black: ['Black', '#363636', '#8f9091', '#616161'],
}).map(([k, [name, color, edge, logo, foot]]) => [k, { name, color, edge, logo, foot, accent: edge, accent2: edge }]));
export const CAP12 = { sage: solid('Sage', '#88978f'), lavender: solid('Lavender', '#e6e6e6'), bubblegum: solid('Bubblegum', '#a9c9cb'), gray: solid('Gray', '#afafaf'), black: solid('Black', '#3c3c3d') };
export const PAD12 = { gray: solid('Gray', '#949494'), lavender: solid('Lavender', '#c6bfe2') };
export const KEYBOARD12 = { gray: solid('Gray', '#a4a4a4', { legends: true }), backlit: solid('Gray, backlit', '#a4a4a4', { legends: true, lit: true }) };
/** Ways to put the Laptop 12 down. angle: how far the lid is turned; without one the lid setting counts. */
export const FOLD = { laptop: { name: 'Laptop' }, tent: { name: 'Tent', angle: 300 }, stand: { name: 'Stand', angle: 295 }, tablet: { name: 'Tablet', angle: 360 } };
// --- Laptop 16. Colors sampled from its own official photos, taken on the laptop where one exists.
export const BEZEL16 = { black: solid('Black', '#1f2021'), orange: solid('Orange', '#f55f1e'), lavender: solid('Lavender', '#bcb2d5'), 't-black': clear('Smoke Gray', '#6b6d6e') };
export const KEYBOARD16 = {
  black: solid('Black', '#131415', { legends: true }), rgb: solid('Black RGB', '#131415', { legends: true, rgb: true }), blank: solid('Blank', '#131415'), clear: clear('Clear RGB', '#eeeeea', { rgb: true }),
};
export const MODULE = { black: solid('Black', '#292a2c'), gray: solid('Gray', '#dfe1e0'), orange: solid('Orange', '#f55f1e'), lavender: solid('Lavender', '#bcb2d5'), led: { name: 'LED Matrix', color: '#26272c', led: true } };
export const POSITION = { left: 'Left', center: 'Center', right: 'Right' };
export const BESIDE = { small: 'Two small modules', numpad: 'Numpad', macropad: 'RGB Macropad' };
export const TOUCHPAD = { three: 'Three piece', one: 'One piece haptic' };
export const BAY = { shell: 'Expansion Bay Shell', gpu: 'Graphics Module' };
/** Where the three-piece touchpad fits for each keyboard position, best first (Framework knowledge base). */
export const FITS = { left: ['left', 'center'], center: ['center', 'right'], right: ['right'] };
export const LIGHT = { studio: 'Studio', night: 'Night' };
export const VIEW = { front: 'Front', keyboard: 'Keyboard', lid: 'Lid', underside: 'Underside' };
const SHARED = { light: 'studio', real: false, view: 'front', lid: 110, screen: true, backlight: false, power: true }, FLAGS = ['real', 'screen', 'backlight', 'power'], silver = n => Array(n).fill('silver');
/** One entry per laptop. pick: option key to its table. slots: names of the card slots. */
export const MODELS = {
  12: { name: 'Laptop 12', slots: ['Left rear', 'Left front', 'Right rear', 'Right front'], maxLid: 180, pick: { top: SHELL12, bottom: SHELL12, hinge: CAP12, trackpad: PAD12, keyboard: KEYBOARD12, fold: FOLD }, defaults: { model: '12', top: 'sage', bottom: 'sage', hinge: 'sage', trackpad: 'gray', keyboard: 'gray', fold: 'laptop', cards: Array(4).fill('sage'), ...SHARED } },
  13: { name: 'Laptop 13', slots: ['Left rear', 'Left front', 'Right rear', 'Right front'], maxLid: 180, pick: { bezel: BEZEL, keyboard: KEYBOARD, top: METAL, deck: METAL, bottom: METAL }, defaults: { model: '13', bezel: 't-orange', keyboard: 'black', top: 'silver', deck: 'silver', bottom: 'silver', cards: silver(4), ...SHARED } },
  16: { name: 'Laptop 16', slots: ['Left rear', 'Left middle', 'Left front', 'Right rear', 'Right middle', 'Right front'], maxLid: 155, pick: { bezel: BEZEL16, keyboard: KEYBOARD16, position: POSITION, beside: BESIDE, touchpad: TOUCHPAD, pad: POSITION, bay: BAY }, defaults: { model: '16', bezel: 'orange', keyboard: 'black', position: 'center', beside: 'small', modules: ['black', 'black'], touchpad: 'three', pad: 'center', bay: 'shell', cards: silver(6), ...SHARED } },
};
export const DEFAULTS = MODELS[13].defaults, SLOTS = MODELS[13].slots;
const pick = (table, v, d) => (typeof v === 'string' && Object.hasOwn(table, v) ? v : d);
const list = (table, v, base) => { const c = Array.isArray(v) ? v : base; return base.map((d, i) => pick(table, c[i], d)); };
/** A complete, valid state. Values that are missing or do not exist for this laptop come from base. */
export function clean(s, base) {
  if (s.light === 'field') s = { ...s, light: 'studio', real: true }; // links from before Realistic was a switch
  const model = pick(MODELS, s.model, base?.model || '13'), M = MODELS[model]; if (base?.model !== model) base = M.defaults;
  const o = { ...base, ...s }, r = { model }; for (const [k, table] of Object.entries(M.pick)) r[k] = pick(table, o[k], base[k]);
  if (model === '16') { r.modules = list(MODULE, o.modules, base.modules); if (r.position === 'center') r.beside = 'small'; if (!FITS[r.position].includes(r.pad)) r.pad = FITS[r.position][0]; }
  r.cards = list(CARD, o.cards, base.cards); r.light = pick(LIGHT, o.light, s.light ? 'studio' : base.light); r.view = pick(VIEW, o.view, base.view); r.lid = Number.isFinite(+o.lid) ? Math.min(M.maxLid, Math.max(0, Math.round(+o.lid))) : base.lid; for (const k of FLAGS) r[k] = !!o[k];
  if (model === '12') { if (!KEYBOARD12[r.keyboard].lit) r.backlight = false; if (r.fold !== 'laptop') r.view = 'front'; } // only the front view makes sense while it is folded over
  return r;
}
export const toHash = s => new URLSearchParams(Object.fromEntries(Object.entries(s).map(([k, v]) => [k, Array.isArray(v) ? v.join('.') : typeof v === 'boolean' ? +v : v]))).toString();
export function fromHash(h) {
  const p = Object.fromEntries(new URLSearchParams(h.replace(/^#/, '')));
  for (const k of ['cards', 'modules']) if (p[k]) p[k] = p[k].split('.'); for (const k of FLAGS) if (k in p) p[k] = p[k] === '1';
  return clean(p);
}
