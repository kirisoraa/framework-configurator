"""CAD normals looked up by position. Face.getUVNodes() must not be used: its order differs from Face.tessellate()."""
import math
class FaceNormals:
    def __init__(self, face):
        self.face, self.surf, self.degenerate = face, face.Surface, 0
        self.plane = type(face.Surface).__name__ == 'Plane'
        self.const = face.normalAt(0, 0) if self.plane else None
    def at(self, p, toward=None):
        """(unit normal, point on surface) nearest to p, or (None, p) where the surface has no normal, such as a pole."""
        if self.plane: return self.const, p
        try:
            u, v = self.surf.parameter(p); n = self.face.normalAt(u, v); q = self.surf.value(u, v)
            if n.Length > .5 and q.distanceToPoint(p) < .5 and not math.isnan(n.x): return n.normalize(), q
        except Exception: pass
        self.degenerate += 1
        if toward is not None:
            return self.at(p + (toward - p) * .02)[0], p
        return None, p
def angle(a, b): return math.degrees(math.acos(max(-1, min(1, abs(a.dot(b))))))
