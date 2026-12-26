"""Which CAD files and parts make up each laptop. MODEL=13 (default), MODEL=12 or MODEL=16."""
import os, re, zipfile
MODEL = os.environ.get('MODEL', '13')
OUT = 'cad/out' if MODEL == '13' else f'cad/out/{MODEL}'
# (file, zip it comes from, labels to skip, labels to keep)
SOURCES = {
    '12': [('cad/Framework_Laptop_12_CAD.stp', None, None, None)],
    '13': [('cad/Framework_Laptop_13_CAD.stp', None, None, None)],
    # The graphics module file repeats the whole laptop, so only its own parts are taken from it.
    '16': [('cad/out/16/Framework_16_all_UMA_asm_0408.stp', 'cad/Framework_Laptop_16_Shell_CAD.zip', None, None),
           ('cad/out/16/Framework_16_all_DIS_asm_0408.stp', 'cad/Framework_Laptop_16_Graphics_CAD.zip', 'FRONT_FOOT', 'IFW70_ID_D_MXM')],
}[MODEL]
COARSE = {'12': 'MESH_', '13': 'D_COVER_REFER_2', '16': 'IFW70_ID_D_DDOOR'}[MODEL]
def tolerance(label):
    """Linear (mm) and angular (rad) deflection. Fields of tiny holes and slots get fewer segments."""
    if COARSE in label: return .12, .45
    if MODEL == '16' and re.search('KBCAP', label): return .1, 1.
    if MODEL == '16' and re.search('BOT_COVER|KB_FRAME', label): return .1, .8
    return .08, .35
def prepare():
    os.makedirs(OUT, exist_ok=True)
    for path, archive, _, _ in SOURCES:
        if archive and not os.path.exists(path):
            with zipfile.ZipFile(archive) as z: z.extract(os.path.basename(path), os.path.dirname(path))
def parts():
    """Yields (label, shape in place) for every solid that is used."""
    import FreeCAD, Import
    found = {}
    for i, (path, _, skip, keep) in enumerate(SOURCES):
        d = FreeCAD.newDocument(f'm{i}'); Import.insert(os.path.join(os.getcwd(), path), d.Name)
        for o in d.Objects:
            if o.TypeId != 'Part::Feature' or o.Shape.isNull() or (keep and keep not in o.Label) or (skip and re.search(skip, o.Label)): continue
            s = o.Shape.copy(); s.Placement = o.getGlobalPlacement(); found[o.Label] = s; yield o.Label, s
    if MODEL == '16': yield from one_piece(found)
def one_piece(found):
    """The one-piece haptic touchpad is not in the CAD. Same edge profile as the three-piece palm rest, full width, with a 124 x 77 mm pad (product page)."""
    import FreeCAD, Part
    V = FreeCAD.Vector; plate, left, right = (found[k] for k in ('IFW70_ID_D_TP_PLATE', 'IFW70_ID_D_TP_SPACE_2', 'IFW70_ID_D_TP_SPACE_001'))
    x = 150.; mid = Part.Face(plate.slice(V(1, 0, 0), 100.)[0]); mid.translate(V(-x - 100., 0, 0)); body = mid.extrude(V(2 * x, 0, 0))
    ends = [s.common(Part.makeBox(60, 30, 200, V(a, -20, 120))) for s, a in ((left, -x - 60), (right, x))]
    body = body.fuse(ends).removeSplitter(); zc = 210.76
    def pad(w, h, r, y0, y1):
        s = Part.makeBox(w, y1 - y0, h, V(-w / 2, y0, zc - h / 2)); return s.makeFillet(r, [e for e in s.Edges if abs(e.tangentAt(e.FirstParameter).y) > .99])
    cut = body.cut(pad(124.5, 77.5, 3.25, -5, 5)); rim = [e for e in cut.Edges if e.BoundBox.YLength < 1e-6 and abs(e.BoundBox.YMax) < 1e-6 and abs(e.BoundBox.XMax) < 63 and abs(e.BoundBox.XMin) < 63 and abs(e.BoundBox.ZMax - zc) < 40]
    yield 'ONE_PIECE_PLATE', cut.makeFillet(.15, rim); yield 'ONE_PIECE_PAD', pad(124, 77, 3, -1, -.12)
