"""EX03 Primvars, extent update, custom metadata.
Covers P5.1/P8.1, P5.6, P5.3/P7.6. Runs with usd-core only."""
from pxr import Usd, UsdGeom, Sdf, Vt, Gf

stage = Usd.Stage.CreateInMemory()
mesh = UsdGeom.Mesh.Define(stage, "/Part")
mesh.CreatePointsAttr([(0, 0, 0), (1, 0, 0), (1, 1, 0), (0, 1, 0)])
mesh.CreateFaceVertexCountsAttr([4])
mesh.CreateFaceVertexIndicesAttr([0, 1, 2, 3])

# P5.1 Add a primvar (vertex interpolation = one value per point).
pv_api = UsdGeom.PrimvarsAPI(mesh)
pv = pv_api.CreatePrimvar("displayColor", Sdf.ValueTypeNames.Color3fArray, UsdGeom.Tokens.vertex)
pv.Set([(1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1)])
assert pv.GetInterpolation() == "vertex" and len(pv.Get()) == 4
# Custom primvar with indexed (shared) values.
ids = pv_api.CreatePrimvar("partId", Sdf.ValueTypeNames.IntArray, UsdGeom.Tokens.uniform)
ids.Set([7])
assert ids.IsDefined()

# P5.6 Update extent after changing points.
def update_extent(m):
    pts = m.GetPointsAttr().Get()
    m.GetExtentAttr().Set(UsdGeom.PointBased.ComputeExtent(pts))
update_extent(mesh)
assert mesh.GetExtentAttr().Get() == Vt.Vec3fArray([Gf.Vec3f(0, 0, 0), Gf.Vec3f(1, 1, 0)])
mesh.GetPointsAttr().Set([(0, 0, 0), (2, 0, 0), (2, 2, 3), (0, 2, 0)])
stale = mesh.GetExtentAttr().Get()
assert stale[1] == Gf.Vec3f(1, 1, 0)            # stale extent -> wrong culling/framing
update_extent(mesh)
assert mesh.GetExtentAttr().Get()[1] == Gf.Vec3f(2, 2, 3)

# P5.3 Custom metadata: customData / assetInfo (no plugin needed).
prim = mesh.GetPrim()
prim.SetCustomDataByKey("sss:pipeline:approvedBy", "lead")
prim.SetAssetInfoByKey("version", "1.2.0")
assert prim.GetCustomDataByKey("sss:pipeline:approvedBy") == "lead"
assert prim.GetAssetInfo()["version"] == "1.2.0"
# Unregistered metadata keys are rejected; new fields need a plugInfo.json.
try:
    prim.SetMetadata("sssReviewer", "x")
    raised = False
except Exception:
    raised = True
assert raised
print("EX03 OK")
