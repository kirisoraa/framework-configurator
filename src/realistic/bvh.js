// Builds the BVH in a worker, or on the page itself if the worker cannot start.
import { MeshBVH } from 'three-mesh-bvh';
import { GenerateMeshBVHWorker } from 'three-mesh-bvh/worker';
import { workerSource } from '../assets.js';
export async function bvhBuilder() {
  let task = null;
  try {
    const source = await workerSource();
    if (source) { const url = URL.createObjectURL(source), worker = new Worker(url); task = Object.assign(Object.create(GenerateMeshBVHWorker.prototype), { name: 'BVH', running: false, worker }); setTimeout(() => URL.revokeObjectURL(url), 30000); }
    else task = new GenerateMeshBVHWorker();
  } catch { task = null; }
  return {
    async generate(geometry, options) {
      const p = geometry.attributes.position, i = geometry.index;
      if (task) { // the arrays are handed over to the worker, so keep copies in case it fails
        const P = p.array.slice(), I = i.array.slice(); let timer;
        try { const job = task.runTask(task.worker, geometry, options), late = new Promise((_, no) => { timer = setTimeout(() => no(new Error('worker timeout')), 20000); }); return await Promise.race([job, late]); } catch { task.worker.onmessage = null; p.array = P; i.array = I; } finally { clearTimeout(timer); }
      }
      return new MeshBVH(geometry, options);
    },
    dispose() { task?.worker?.terminate(); },
  };
}
