# Run with FreeCADCmd, MODEL=13 or 16. Writes parts.json + parts.bin to cad/out or cad/out/16 (positions, CAD normals, indices, face ids).
import FreeCAD, MeshPart, json, os, sys, array, traceback
root = os.getcwd(); sys.path.insert(0, os.path.join(root, 'cad'))
import shards, models
from surf import FaceNormals, angle
def mesh_face(face, tess):
    """Vertices with CAD normals. Triangles whose interpolated normal drifts from the surface are split."""
    state = {}; vs, ts = tess; vs = list(vs); ts = [tuple(t) for t in ts]; fn = FaceNormals(face); ns = []
    near = {}
    for t in ts:
        c = (vs[t[0]] + vs[t[1]] + vs[t[2]]) * (1 / 3)
        for i in t: near[i] = c
    for i, v in enumerate(vs): ns.append(fn.at(v, near.get(i))[0] or FreeCAD.Vector())
    geo = lambda t: (vs[t[1]] - vs[t[0]]).cross(vs[t[2]] - vs[t[0]])
    if not fn.plane:
        for _ in range(7):
            count = {}; ek = lambda a, b: (a, b) if a < b else (b, a); split = {}
            for t in ts:
                for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): count[ek(a, b)] = count.get(ek(a, b), 0) + 1
            def bad(key, idx, small):
                if key not in state:
                    q = FreeCAD.Vector(); m = FreeCAD.Vector()
                    for i in idx: q += vs[i]; m += ns[i]
                    g, on = fn.at(q * (1 / len(idx))); state[key] = (not small and g is not None and m.Length > .2 and angle(g, m.normalize()) > 1.5, g, on, q * (1 / len(idx)))
                return state[key][0]
            for t in ts:
                es = [ek(t[0], t[1]), ek(t[1], t[2]), ek(t[2], t[0])]; ls = [vs[a].distanceToPoint(vs[b]) for a, b in es]; hit = False
                for e, l in zip(es, ls):
                    if bad(e, e, l < .5): split[e] = None; hit = True
                if not hit and geo(t).Length > .1 and bad(t, t, max(ls) < .8):
                    e = es[ls.index(max(ls))]; bad(e, e, False); split[e] = None
            if not split or len(ts) > 30000: break
            for e in split:
                _, g, on, mid = state[e]
                if g is None: continue
                split[e] = len(vs); vs.append(on if count[e] == 2 else mid); ns.append(g)  # border points stay on the shared edge, so no cracks
            out = []
            for t in ts:
                a, b, c = t; m = [split.get(ek(a, b)), split.get(ek(b, c)), split.get(ek(c, a))]; k = sum(x is not None for x in m)
                if k == 0: out.append(t); continue
                if k == 3: ab, bc, ca = m; out += [(a, ab, ca), (ab, b, bc), (ca, bc, c), (ab, bc, ca)]; continue
                while m[0] is None or (k == 2 and m[1] is None): a, b, c = b, c, a; m = m[1:] + m[:1]
                ab, bc, _ = m
                if k == 1: out += [(a, ab, c), (ab, b, c)]
                elif vs[a].distanceToPoint(vs[bc]) < vs[ab].distanceToPoint(vs[c]): out += [(ab, b, bc), (a, ab, bc), (a, bc, c)]
                else: out += [(ab, b, bc), (a, ab, c), (ab, bc, c)]
            ts = out
    # one sign for the whole face, taken from the triangle winding
    s = sum((ns[t[0]] + ns[t[1]] + ns[t[2]]).dot(geo(t)) for t in ts); s = -1 if s < 0 else 1
    for i, n in enumerate(ns):
        if n.Length < .5:
            for t in ts:
                if i in t: n = n + geo(t) * s
            ns[i] = n.normalize() if n.Length else FreeCAD.Vector(0, 1, 0)
    return [x for v in vs for x in v], [x * s for n in ns for x in n], [i for t in ts for i in t], fn.degenerate
def shard():
    rows = []; k = 0
    for label, s in models.parts():
        linear, angular = models.tolerance(label); MeshPart.meshFromShape(Shape=s, LinearDeflection=linear, AngularDeflection=angular, Relative=False)
        for fi, f in enumerate(s.Faces):
            k += 1
            if k % shards.N != shards.ID: continue
            p, n, t, bad = mesh_face(f, f.tessellate(5.0))  # a large tolerance keeps the mesh made above
            b = f.BoundBox; sf = f.Surface; info = {'t': type(sf).__name__, 'b': [round(x, 2) for x in (b.XMin, b.XMax, b.YMin, b.YMax, b.ZMin, b.ZMax)], 'a': round(f.Area, 2)}
            if hasattr(sf, 'Radius') and hasattr(sf, 'Axis'): info.update(r=round(sf.Radius, 3), c=[round(x, 3) for x in sf.Center], ax=[round(x, 2) for x in sf.Axis])
            b = s.BoundBox
            rows.append((label, fi, p, n, t, bad, info, [b.XMin, b.XMax, b.YMin, b.YMax, b.ZMin, b.ZMax]))
    shards.save(rows)
def merge():
    parts = {}; models.prepare()
    for r in shards.run('cad/convert.py'): parts.setdefault(r[0], []).append(r)
    meta = []; off = 0; degenerate = 0
    with open(models.OUT + '/parts.bin', 'wb') as out:
        for label, rows in sorted(parts.items()):
            P = array.array('f'); N = array.array('f'); I = array.array('I'); F = array.array('H'); faces = []
            for _, fi, p, n, t, bad, info, box in sorted(rows, key=lambda r: r[1]):
                base = len(P) // 3; degenerate += bad; P.extend(p); N.extend(n); I.extend(base + i for i in t); F.extend([fi] * (len(p) // 3)); faces.append(info)
            m = {'name': label, 'nv': len(P) // 3, 'ni': len(I), 'box': box, 'faces': faces}
            if len(F) % 2: F.append(0)
            for key, a in (('p', P), ('n', N), ('i', I), ('f', F)): m[key] = off; b = a.tobytes(); out.write(b); off += len(b)
            meta.append(m)
    json.dump(meta, open(models.OUT + '/parts.json', 'w'))
    print('CONVERTED', len(meta), 'parts,', sum(m['ni'] for m in meta) // 3, 'triangles,', degenerate, 'degenerate points')
try: shard() if shards.ID is not None else merge(); code = 0
except Exception: traceback.print_exc(); code = 1
sys.stdout.flush(); os._exit(code)
