// One self-contained HTML file in a zip: release/laptop-preview.zip. Opens from disk without a server or a network.
import { build } from 'esbuild'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { TARGET, licenses } from './build.mjs';
const NAME = 'Laptop color preview', ZIP = 'laptop-preview.zip', dir = `release/${NAME}`, common = { bundle: true, minify: true, write: false, target: TARGET, format: 'iife', logLevel: 'warning', logOverride: { 'empty-import-meta': 'silent' } };
for (const old of [dir, `release/${ZIP}`]) fs.rmSync(old, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const worker = await build({ ...common, entryPoints: ['node_modules/three-mesh-bvh/src/workers/generateMeshBVH.worker.js'] });
const app = await build({ ...common, entryPoints: ['src/main.js'], outdir: 'out', loader: { '.woff2': 'dataurl', '.svg': 'text' } });
const js = app.outputFiles.find(f => f.path.endsWith('.js')).text.replace(/<\/script/gi, () => '<\\/script').replace(/<!--/g, () => '<\\!--'), css = app.outputFiles.find(f => f.path.endsWith('.css')).text.replace(/<\/style/gi, () => '<\\/style');
const asset = (id, data) => `<script type="text/plain" id="asset:${id}">${Buffer.from(data).toString('base64')}</script>\n`, file = p => asset(p, fs.readFileSync(`public/${p}`));
// The Laptop 13 comes before the program. The other laptops and the Realistic files come after it, so the page can start while they are still being read.
const swap = (s, a, b) => { if (!s.includes(a)) throw new Error(`index.html changed: ${a}`); return s.replace(a, () => b); };
let html = fs.readFileSync('src/index.html', 'utf8'); html = swap(html, '<html lang="en">', '<html lang="en" data-standalone>'); html = swap(html, '<link rel="stylesheet" href="./main.css">', `<style>${css}</style>`);
html = swap(html, '<script type="module" src="./main.js"></script>', `${file('model/cards.glb')}${file('model/laptop.glb')}<script>${js}</script>\n${file('model/laptop12.glb')}${file('model/laptop16.glb')}${asset('bvh-worker', worker.outputFiles[0].contents)}${fs.readdirSync('public/desk').sort().map(f => file(`desk/${f}`)).join('')}`);
fs.writeFileSync(`${dir}/Open me.html`, html); fs.copyFileSync('CREDITS.md', `${dir}/CREDITS.md`); fs.writeFileSync(`${dir}/LICENSES.txt`, licenses());
fs.writeFileSync(`${dir}/READ ME.txt`, `LAPTOP COLOR PREVIEW

How to open the page
1. Unzip the file. Do not open the page inside the ZIP preview.
2. Open "Open me.html" in a browser.
3. If Safari does not open the page, use Chrome.

The page does not need an internet connection.

How to use the page
1. Select Laptop 12, Laptop 13 or Laptop 16.
2. Select the parts and colors.
3. Drag the laptop to turn it.
4. Select "Save image" to download a picture.

Turn on "Realistic" to show the laptop on a desk. This mode works your
graphics card hard and can slow down older devices. The image can look
grainy while the laptop moves. It becomes clearer when the laptop stops.

This page is unofficial. The colors are estimates from photos.
A copied link points to the file on your device. Use "Save image" to share
a picture instead.

Please tell us your device model and browser. Tell us if Realistic runs
smoothly. Send a screenshot if something looks wrong.
`);
const LINKS = /https:\/\/(ko-fi\.com\/kirisora|github\.com\/kirisoraa\/framework-configurator)(?=["/)\s])/g; // the public links on the page; any other trace of this computer stops the build
for (const f of fs.readdirSync(dir)) { const t = fs.readFileSync(`${dir}/${f}`, 'latin1').replace(LINKS, ''), hit = t.match(/\/home\/|\/Users\/|file:\/\/\/|sourceMappingURL|node_modules\/|kirisora/i); if (hit) throw new Error(`${f} contains ${t.slice(hit.index - 40, hit.index + 60)}`); }
if (/\bimport\s*\(|import\.meta|\sfetch\(\s*["'`]\.\//.test(js)) throw new Error('module syntax left in the inline script');
execFileSync('zip', ['-X', '-q', '-r', '-9', ZIP, NAME], { cwd: 'release' });
console.log(`release/${ZIP} ${(fs.statSync(`release/${ZIP}`).size / 1e6).toFixed(1)} MB, page ${(html.length / 1e6).toFixed(1)} MB`);
