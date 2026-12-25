# Compares the stored mesh normals (cad/out, or cad/out/16 with MODEL=16) with the CAD surfaces. Exits 1 on a mismatch.
import FreeCAD, json, os, sys, array, traceback
sys.path.insert(0, os.path.join(os.getcwd(), 'cad'))
import shards, models
from surf import FaceNormals, angle
V = FreeCAD.Vector
W = []  # (label, face index, face, positions, normals, triangles), split over the shards
def work(k):
    label, fi, face, P, N, ts = W[k]; fn = FaceNormals(face)
    if fn.plane: return None
    p = lambda i: V(*P[i * 3:i * 3 + 3]); n = lambda i: V(*N[i * 3:i * 3 + 3])
    nv = badv = seams = 0; fa = fe = bad = 0.; mid = {}
    for i in {i for t in ts for i in t}:
        c = fn.at(p(i))[0]
        if c is None: continue
        nv += 1; badv += angle(c, n(i)) > 1
    for t in ts:
        A = (p(t[1]) - p(t[0])).cross(p(t[2]) - p(t[0])).Length / 2
        if A < 1e-7: continue
        for w in (tuple(t), (t[0], t[1]), (t[1], t[2]), (t[2], t[0])):
            key = tuple(sorted(w)); e = mid.get(key)
            if e is None:
                q = V(); m = V()
                for i in w: q += p(i); m += n(i)
                g = fn.at(q * (1 / len(w)))[0]
                e = mid[key] = -1 if g is None else -2 if m.Length / len(w) < .2 else angle(g, m.normalize())
            if e < 0: seams += e == -2; continue
            fa += A / 4; fe += A / 4 * e; bad += A / 4 * (e > 3)
    return label, fi, nv, badv, seams, fn.degenerate, fa, fe, bad
def shard():
    meta = {m['name']: m for m in json.load(open(models.OUT + '/parts.json'))}; blob = open(models.OUT + '/parts.bin', 'rb').read()
    def arr(t, off, n): a = array.array(t); a.frombytes(blob[off:off + n * a.itemsize]); return a
    for label, s in models.parts():
        if label not in meta: continue
        m = meta[label]; faces = s.Faces
        P = arr('f', m['p'], m['nv'] * 3); N = arr('f', m['n'], m['nv'] * 3); I = arr('I', m['i'], m['ni']); F = arr('H', m['f'], m['nv']); tris = {}
        for i in range(0, len(I), 3): tris.setdefault(F[I[i]], []).append(I[i:i + 3])
        W.extend((label, fi, faces[fi], P, N, ts) for fi, ts in tris.items())
    order = sorted(range(len(W)), key=lambda k: -len(W[k][5]))[shards.ID::shards.N]
    shards.save([r for r in map(work, order) if r])
def main():
    R = shards.run('cad/check_normals.py')
    nv, badv, seams, degen, area, err, badarea = (sum(r[i] for r in R) for i in range(2, 9))
    worst = sorted(((r[7] / r[6], r[0], r[1], round(r[6], 1)) for r in R if r[6] > 1), reverse=True)
    print('NORMALS vertices %d, wrong by over 1 deg: %d (%.2f%%)' % (nv, badv, 100 * badv / nv))
    print('NORMALS inside triangles: mean error %.3f deg, area off by over 3 deg: %.3f%%' % (err / area, 100 * badarea / area))
    print('NORMALS excluded: %d degenerate points, %d seam samples' % (degen, seams))
    for w in worst[:5]: print('NORMALS worst face: %.2f deg %s #%d area %s' % w)
    return badv / nv < .001 and err / area < .5 and badarea / area < .005 and worst[0][0] < 3
try:
    if shards.ID is not None: shard(); os._exit(0)
    ok = main()
except Exception: traceback.print_exc(); ok = False
print('NORMALS', 'ok' if ok else 'FAILED'); sys.stdout.flush(); os._exit(0 if ok else 1)
