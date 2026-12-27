"""EX05 Scenegraph instancing, instance proxies, PointInstancer edits.
Covers P1.2, P1.10/P2.5, P2.1, P2.2, P2.3, P2.4. Runs with usd-core only."""
from pxr import Usd, UsdGeom, Sdf, Vt, Tf

comp = Sdf.Layer.CreateAnonymous("bolt.usda")
comp.ImportFromString('''#usda 1.0
(
    defaultPrim = "Bolt"
)
def Xform "Bolt" (
    kind = "component"
) {
    def Mesh "Geom" {
        float3[] extent = [(0,0,0),(1,1,1)]
        float sssTemp = 20
    }
}
''')
stage = Usd.Stage.CreateInMemory()
for i in range(3):
    p = stage.DefinePrim(f"/Assembly/Bolt_{i}")
    p.GetReferences().AddReference(comp.identifier)
    p.SetInstanceable(True)

# P2.4 Instances share one prototype.
protos = stage.GetPrototypes()
assert len(protos) == 1
geom = stage.GetPrimAtPath("/Assembly/Bolt_0/Geom")
assert geom.IsInstanceProxy()

# Editing inside an instance proxy is not allowed.
try:
    geom.GetAttribute("sssTemp").Set(99.0)
    edited = True
except Tf.ErrorException:
    edited = False
assert not edited

# P2.2 Change color without de-instancing: author an inherited primvar on the instance root.
UsdGeom.PrimvarsAPI(stage.GetPrimAtPath("/Assembly/Bolt_0")).CreatePrimvar(
    "displayColor", Sdf.ValueTypeNames.Color3fArray, UsdGeom.Tokens.constant).Set([(0, 0, 1)])
inh = UsdGeom.PrimvarsAPI(geom).FindPrimvarWithInheritance("displayColor")
assert inh and inh.Get()[0][2] == 1.0
assert stage.GetPrimAtPath("/Assembly/Bolt_0").IsInstance()
assert len(stage.GetPrototypes()) == 1

# P1.10/P2.5 Removing/overriding a property on one instanced component: de-instance that one.
b2 = stage.GetPrimAtPath("/Assembly/Bolt_2")
b2.SetInstanceable(False)
stage.GetPrimAtPath("/Assembly/Bolt_2/Geom").GetAttribute("sssTemp").Block()
assert stage.GetPrimAtPath("/Assembly/Bolt_2/Geom").GetAttribute("sssTemp").Get() is None
assert stage.GetPrimAtPath("/Assembly/Bolt_1/Geom").GetAttribute("sssTemp").Get() == 20.0

# PointInstancer (P1.2: many small copies -> point instancing)
pi = UsdGeom.PointInstancer.Define(stage, "/Scatter")
UsdGeom.Cube.Define(stage, "/Scatter/Protos/Cube")
pi.CreatePrototypesRel().SetTargets(["/Scatter/Protos/Cube"])
pi.CreateProtoIndicesAttr([0] * 4)
pi.CreatePositionsAttr([(i, 0, 0) for i in range(4)])
pi.CreateIdsAttr([10, 11, 12, 13])

# P2.1 Add a new prototype
UsdGeom.Sphere.Define(stage, "/Scatter/Protos/Sphere")
pi.GetPrototypesRel().AddTarget("/Scatter/Protos/Sphere")
idx = list(pi.GetProtoIndicesAttr().Get()); idx[3] = 1
pi.GetProtoIndicesAttr().Set(idx)
assert len(pi.GetPrototypesRel().GetTargets()) == 2

# P2.3 Hide instances efficiently: invisibleIds (no topology change)
pi.InvisId(11, Usd.TimeCode.Default())
mask = pi.ComputeMaskAtTime(Usd.TimeCode.Default())
assert list(mask) == [True, False, True, True]
print("EX05 OK")
