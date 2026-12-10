"""EX11 Minimal converter OBJ -> USD -> OBJ with a fidelity check.
Covers P4.7, P4.4/P7.4 (concept), P4.1/P7.1 (fidelity check idea; glTF itself not covered).
Runs with usd-core only."""
from pxr import Usd, UsdGeom

OBJ = """o tile
v 0 0 0
v 1 0 0
v 1 1 0
v 0 1 0
f 1 2 3 4
"""

def obj_to_usd(text, stage, path):
    pts, counts, idx = [], [], []
    for line in text.splitlines():
        t = line.split()
        if not t: continue
        if t[0] == "v": pts.append(tuple(map(float, t[1:4])))
        elif t[0] == "f":
            face = [int(v.split("/")[0]) - 1 for v in t[1:]]
            counts.append(len(face)); idx.extend(face)
    m = UsdGeom.Mesh.Define(stage, path)
    m.CreatePointsAttr(pts); m.CreateFaceVertexCountsAttr(counts); m.CreateFaceVertexIndicesAttr(idx)
    m.CreateExtentAttr(UsdGeom.PointBased.ComputeExtent(pts))
    m.CreateSubdivisionSchemeAttr(UsdGeom.Tokens.none)   # OBJ polygons are not subdiv surfaces
    return m

def usd_to_obj(mesh):
    out = ["o " + mesh.GetPrim().GetName()]
    out += ["v %g %g %g" % tuple(p) for p in mesh.GetPointsAttr().Get()]
    idx = list(mesh.GetFaceVertexIndicesAttr().Get()); k = 0
    for c in mesh.GetFaceVertexCountsAttr().Get():
        out.append("f " + " ".join(str(i + 1) for i in idx[k:k + c])); k += c
    return "\n".join(out) + "\n"

stage = Usd.Stage.CreateInMemory()
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.y)       # OBJ convention is Y-up
mesh = obj_to_usd(OBJ, stage, "/tile")
assert usd_to_obj(mesh) == OBJ, usd_to_obj(mesh)
print("EX11 OK")
