"""EX10 Asset validator: custom rules + built-in UsdValidation validators.
Covers P4.6, P7.2. Runs with usd-core only."""
from pxr import Usd, UsdGeom, UsdValidation, Kind

def validate(stage):
    """Return a list of (rule, path, message). Rules mirror a written asset guideline."""
    issues = []
    dp = stage.GetDefaultPrim()
    if not dp:
        issues.append(("defaultPrim", "/", "defaultPrim is not set"))
    elif Usd.ModelAPI(dp).GetKind() not in (Kind.Tokens.component, Kind.Tokens.assembly):
        issues.append(("kind", str(dp.GetPath()), "root prim must be component or assembly"))
    if not stage.HasAuthoredMetadata("metersPerUnit"):
        issues.append(("units", "/", "metersPerUnit not authored"))
    if UsdGeom.GetStageUpAxis(stage) != UsdGeom.Tokens.z:
        issues.append(("upAxis", "/", "studio rule: upAxis must be Z"))
    for prim in stage.Traverse():
        if prim.IsA(UsdGeom.Mesh):
            mesh = UsdGeom.Mesh(prim)
            pts = mesh.GetPointsAttr().Get()
            ext = mesh.GetExtentAttr().Get()
            if pts and ext != UsdGeom.PointBased.ComputeExtent(pts):
                issues.append(("extent", str(prim.GetPath()), "extent missing or stale"))
    return issues

bad = Usd.Stage.CreateInMemory()
UsdGeom.Mesh.Define(bad, "/Robot/Body").CreatePointsAttr([(0, 0, 0), (1, 2, 3)])
rules = {r for r, _, _ in validate(bad)}
assert rules == {"defaultPrim", "units", "upAxis", "extent"}, rules

good = Usd.Stage.CreateInMemory()
UsdGeom.SetStageUpAxis(good, UsdGeom.Tokens.z)
UsdGeom.SetStageMetersPerUnit(good, 1.0)
root = UsdGeom.Xform.Define(good, "/Robot").GetPrim()
Usd.ModelAPI(root).SetKind(Kind.Tokens.component)
good.SetDefaultPrim(root)
m = UsdGeom.Mesh.Define(good, "/Robot/Body")
m.CreatePointsAttr([(0, 0, 0), (1, 2, 3)])
m.CreateExtentAttr(UsdGeom.PointBased.ComputeExtent(m.GetPointsAttr().Get()))
assert validate(good) == []

# Built-in validators shipped with this USD build (names vary by version).
reg = UsdValidation.ValidationRegistry()
validators = reg.GetOrLoadAllValidators()
print(f"built-in validators: {len(validators)}")
assert len(validators) > 0
print("EX10 OK")
