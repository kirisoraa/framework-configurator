import fs from 'node:fs'; import { run } from './build.mjs'; import { serve } from './serve.mjs';
await run(); console.log((await serve(4173)).url);
let t; for (const d of ['src', 'public']) fs.watch(d, { recursive: true }, () => { clearTimeout(t); t = setTimeout(() => run().catch(e => console.error(e.message)), 150); });
