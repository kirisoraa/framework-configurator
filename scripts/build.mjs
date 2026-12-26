import { build } from 'esbuild'; import fs from 'node:fs';
export const TARGET = ['es2020', 'safari15.4', 'chrome100', 'firefox102'];
/** License texts of the libraries and fonts that ship with the page. */
export const licenses = () => ['three', 'three-gpu-pathtracer', 'three-mesh-bvh', '@fontsource-variable/inter', '@fontsource/open-sans'].map(p => `${p}\n${'='.repeat(p.length)}\n\n${fs.readFileSync(`node_modules/${p}/LICENSE`, 'utf8').trim()}\n`).join('\n\n');
export async function run() {
  fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist', { recursive: true });
  await build({ entryPoints: { main: 'src/main.js', 'chunks/generateMeshBVH.worker': 'node_modules/three-mesh-bvh/src/workers/generateMeshBVH.worker.js' }, bundle: true, splitting: true, chunkNames: 'chunks/[name]-[hash]', minify: true, format: 'esm', target: TARGET, outdir: 'dist', loader: { '.woff2': 'file', '.svg': 'text' }, assetNames: 'fonts/[name]', logLevel: 'warning' });
  fs.cpSync('public', 'dist', { recursive: true }); fs.copyFileSync('src/index.html', 'dist/index.html'); fs.copyFileSync('CREDITS.md', 'dist/CREDITS.md'); fs.writeFileSync('dist/LICENSES.txt', licenses()); console.log('built dist/');
}
if (process.argv[1].endsWith('build.mjs')) await run();
