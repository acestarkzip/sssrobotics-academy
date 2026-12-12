"""EX02 Opinion strength, arc comparison, and time-offset references.
Covers P1.1, P1.3, P1.4, P1.6. Runs with usd-core only."""
from pxr import Usd, Sdf, UsdGeom

anim = Sdf.Layer.CreateAnonymous("wave.usda")
anim.ImportFromString('''#usda 1.0
(
    defaultPrim = "Arm"
)
def Xform "Arm" {
    float jointAngle.timeSamples = { 0: 0, 10: 90 }
    float speed = 1.0
}
''')

stage = Usd.Stage.CreateInMemory()
# P1.4 Several elements reference the same animation at different time offsets.
for i, offset in enumerate([0, 5, 10]):
    p = stage.DefinePrim(f"/Cell/Arm_{i}")
    p.GetReferences().AddReference(anim.identifier, layerOffset=Sdf.LayerOffset(offset))

vals = [stage.GetPrimAtPath(f"/Cell/Arm_{i}").GetAttribute("jointAngle").Get(10) for i in range(3)]
assert vals == [90.0, 45.0, 0.0], vals

# P1.1 Change opinion strength: a local opinion beats the referenced one (L > R).
arm0 = stage.GetPrimAtPath("/Cell/Arm_0")
assert arm0.GetAttribute("speed").Get() == 1.0
arm0.GetAttribute("speed").Set(2.0)
assert arm0.GetAttribute("speed").Get() == 2.0

# Moving the same opinion into a weaker sublayer does NOT beat a stronger layer's opinion.
weak = Sdf.Layer.CreateAnonymous("weak.usda")
stage.GetRootLayer().subLayerPaths.append(weak.identifier)
with Usd.EditContext(stage, Usd.EditTarget(weak)):
    arm0.GetAttribute("speed").Set(3.0)
assert arm0.GetAttribute("speed").Get() == 2.0  # root layer still strongest

# Clearing the strongest opinion lets the next-strongest win.
arm0.GetAttribute("speed").Clear()
assert arm0.GetAttribute("speed").Get() == 3.0

# P1.6 LIVERPS: Local beats Inherits beats VariantSets beats References ...
cls = stage.CreateClassPrim("/_class_Arm")
cls.CreateAttribute("speed", Sdf.ValueTypeNames.Float).Set(4.0)
arm1 = stage.GetPrimAtPath("/Cell/Arm_1")
arm1.GetInherits().AddInherit("/_class_Arm")
assert arm1.GetAttribute("speed").Get() == 4.0   # I beats R

# P1.3 Payloads can be unloaded; references cannot.
stage2 = Usd.Stage.CreateInMemory()
heavy = stage2.DefinePrim("/Heavy")
heavy.GetPayloads().AddPayload(anim.identifier)
stage2.Unload("/Heavy")
assert not heavy.IsLoaded() and not heavy.GetAttribute("jointAngle")
stage2.Load("/Heavy")
assert heavy.GetAttribute("jointAngle").Get(10) == 90.0
print("EX02 OK")
