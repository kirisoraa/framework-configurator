import { build } from 'esbuild'; import fs from 'node:fs';
export const TARGET = ['es2020', 'safari15.4', 'chrome100', 'firefox102'];
export async function run() {
  fs.rmSync('dist', { recursive: true, force: true }); fs.mkdirSync('dist', { recursive: true });
  await build({ entryPoints: { main: 'src/main.js', 'chunks/generateMeshBVH.worker': 'node_modules/three-mesh-bvh/src/workers/generateMeshBVH.worker.js' }, bundle: true, splitting: true, chunkNames: 'chunks/[name]-[hash]', minify: true, format: 'esm', target: TARGET, outdir: 'dist', loader: { '.woff2': 'file', '.svg': 'text' }, assetNames: 'fonts/[name]', logLevel: 'warning' });
  fs.cpSync('public', 'dist', { recursive: true }); fs.copyFileSync('src/index.html', 'dist/index.html'); fs.copyFileSync('CREDITS.md', 'dist/CREDITS.md'); console.log('built dist/');
}
if (process.argv[1].endsWith('build.mjs')) await run();
