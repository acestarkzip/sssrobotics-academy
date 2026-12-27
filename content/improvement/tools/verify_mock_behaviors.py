#!/usr/bin/env python3
"""Reproduce the USD behaviours that the mock-exam answers without a code block depend on.

Requires usd-core (pip install usd-core). Usage: python3 content/improvement/tools/verify_mock_behaviors.py
Questions that show code are executed by build_mock.py / run_code_examples.py instead.
"""
import sys

from pxr import Sdf, Usd, UsdGeom

results = []


def check(qid, label, cond):
    results.append((qid, label, bool(cond)))


def stack(*n):
    layers = [Sdf.Layer.CreateAnonymous(".usda") for _ in range(n[0] + 1)]
    layers[0].subLayerPaths = [l.identifier for l in layers[1:]]
    return Usd.Stage.Open(layers[0]), layers[1:]


# QM-01-010: unauthored schema attribute returns its fallback, HasAuthoredValue() is False
s = Usd.Stage.CreateInMemory()
r = UsdGeom.Sphere.Define(s, "/Ball").GetRadiusAttr()
check("QM-01-010", "Sphere radius fallback 1.0, not authored", r.Get() == 1.0 and not r.HasAuthoredValue())

# QM-01-018: a local variant selection beats the referenced asset's default selection
al = Sdf.Layer.CreateAnonymous(".usda")
a = Usd.Stage.Open(al)
R = a.DefinePrim("/Robot")
al.defaultPrim = "Robot"
vs = R.GetVariantSets().AddVariantSet("color")
for v in ("red", "blue"):
    vs.AddVariant(v)
    vs.SetVariantSelection(v)
    with vs.GetVariantEditContext():
        R.CreateAttribute("c", Sdf.ValueTypeNames.String).Set(v)
vs.SetVariantSelection("red")
s = Usd.Stage.CreateInMemory()
p = s.DefinePrim("/Robot_03")
p.GetReferences().AddReference(al.identifier)
p.GetVariantSets().GetVariantSet("color").SetVariantSelection("blue")
check("QM-01-018", "shot selection blue wins", p.GetAttribute("c").Get() == "blue")

# QM-01-019: local opinion in the weaker sublayer beats an inherited one from the stronger sublayer
s, (strong, weak) = stack(2)
s.SetEditTarget(Usd.EditTarget(strong))
s.CreateClassPrim("/_Base").CreateAttribute("x", Sdf.ValueTypeNames.Int).Set(7)
s.SetEditTarget(Usd.EditTarget(weak))
p = s.DefinePrim("/Robot")
p.GetInherits().AddInherit("/_Base")
p.CreateAttribute("x", Sdf.ValueTypeNames.Int).Set(3)
check("QM-01-019", "local 3 beats inherited 7", s.GetPrimAtPath("/Robot").GetAttribute("x").Get() == 3)

# QM-01-021: Unload keeps the prim (and metadata outside the payload) but drops payload content
pl = Sdf.Layer.CreateAnonymous(".usda")
ps = Usd.Stage.Open(pl)
ps.DefinePrim("/Line")
ps.DefinePrim("/Line/Conveyor")
s = Usd.Stage.CreateInMemory()
L = s.DefinePrim("/Cell/Line2")
L.GetPayloads().AddPayload(pl.identifier, "/Line")
L.SetMetadata("kind", "assembly")
before = s.GetPrimAtPath("/Cell/Line2/Conveyor").IsValid()
s.Unload("/Cell/Line2")
check("QM-01-021", "prim stays, payload child gone",
      before and s.GetPrimAtPath("/Cell/Line2").IsValid() and not s.GetPrimAtPath("/Cell/Line2/Conveyor").IsValid()
      and s.GetPrimAtPath("/Cell/Line2").GetMetadata("kind") == "assembly")

# QM-01-022: a reference with a prim path brings only that subtree, which becomes the referencing prim
lib = Sdf.Layer.CreateAnonymous(".usda")
ls = Usd.Stage.Open(lib)
for path in ("/Robot", "/Robot/Arm", "/Robot/Arm/Wrist", "/Robot/Base"):
    ls.DefinePrim(path)
s = Usd.Stage.CreateInMemory()
s.DefinePrim("/Cell/Arm_01").GetReferences().AddReference(lib.identifier, "/Robot/Arm")
kids = [str(c.GetPath()) for c in s.GetPrimAtPath("/Cell/Arm_01").GetChildren()]
check("QM-01-022", "only Wrist under Arm_01", kids == ["/Cell/Arm_01/Wrist"])

# QM-01-029: an over on a mistyped path creates an undefined prim and moves nothing
s = Usd.Stage.CreateInMemory()
s.DefinePrim("/Cell/Robot_01")
o = s.OverridePrim("/Cell/Robot01")
check("QM-01-029", "typo over is undefined and not traversed",
      not o.IsDefined() and "/Cell/Robot01" not in [str(x.GetPath()) for x in s.Traverse()])

# QM-02-013: timed query uses the strong samples, Default query uses the weak default
s, (strong, weak) = stack(2)
s.SetEditTarget(Usd.EditTarget(weak))
w = s.DefinePrim("/G").CreateAttribute("w", Sdf.ValueTypeNames.Double)
w.Set(9.0)
s.SetEditTarget(Usd.EditTarget(strong))
w.Set(1.0, 0)
w.Set(3.0, 10)
check("QM-02-013", "Get(5)=2.0, Get(Default)=9.0", w.Get(5) == 2.0 and w.Get(Usd.TimeCode.Default()) == 9.0)

# QM-02-019: inherits beat references
lib = Sdf.Layer.CreateAnonymous(".usda")
ls = Usd.Stage.Open(lib)
ls.DefinePrim("/R").CreateAttribute("x", Sdf.ValueTypeNames.Int).Set(1)
lib.defaultPrim = "R"
s = Usd.Stage.CreateInMemory()
s.CreateClassPrim("/_C").CreateAttribute("x", Sdf.ValueTypeNames.Int).Set(4)
q = s.DefinePrim("/Q")
q.GetReferences().AddReference(lib.identifier)
q.GetInherits().AddInherit("/_C")
check("QM-02-019", "inherited 4 beats referenced 1", q.GetAttribute("x").Get() == 4)

# QM-02-023: defaultPrim naming a missing prim -> unresolved reference, composition error, nothing composed
lib = Sdf.Layer.CreateAnonymous(".usda")
Usd.Stage.Open(lib).DefinePrim("/Robot_v2")
lib.defaultPrim = "Robot"
s = Usd.Stage.CreateInMemory()
z = s.DefinePrim("/Z")
z.GetReferences().AddReference(lib.identifier)
check("QM-02-023", "unresolved, error recorded, no children",
      not z.GetChildren() and len(s.GetCompositionErrors()) >= 1)

# QM-02-027: a payload inside the selected variant stays unloaded under LoadNone until Load()
import os, tempfile  # noqa: E401,E402
tmp = tempfile.mkdtemp()
pl = Sdf.Layer.CreateNew(os.path.join(tmp, "heavy.usda"))
hs = Usd.Stage.Open(pl)
hs.DefinePrim("/Hi")
hs.DefinePrim("/Hi/Mesh")
pl.defaultPrim = "Hi"
pl.Save()
al = Sdf.Layer.CreateNew(os.path.join(tmp, "arm.usda"))
a = Usd.Stage.Open(al)
R = a.DefinePrim("/Arm")
vs = R.GetVariantSets().AddVariantSet("lod")
vs.AddVariant("high")
vs.SetVariantSelection("high")
with vs.GetVariantEditContext():
    a.DefinePrim("/Arm/Detail").GetPayloads().AddPayload("./heavy.usda")
al.Save()
s = Usd.Stage.Open(al.realPath, Usd.Stage.LoadNone)
unloaded = s.GetPrimAtPath("/Arm/Detail").IsValid() and not s.GetPrimAtPath("/Arm/Detail/Mesh").IsValid()
s.Load()
check("QM-02-027", "variant applies, payload unloaded until Load()", unloaded and s.GetPrimAtPath("/Arm/Detail/Mesh").IsValid())

# QM-02-029: children of an instanceable prim are read-only instance proxies
rl = Sdf.Layer.CreateAnonymous(".usda")
rs = Usd.Stage.Open(rl)
rs.DefinePrim("/Rack")
rs.DefinePrim("/Rack/Shelf_3")
rl.defaultPrim = "Rack"
s = Usd.Stage.CreateInMemory()
for name in ("Rack_07", "Rack_08"):
    p = s.DefinePrim("/" + name)
    p.GetReferences().AddReference(rl.identifier)
    p.SetInstanceable(True)
shelf = s.GetPrimAtPath("/Rack_07/Shelf_3")
try:
    shelf.CreateAttribute("sss:damaged", Sdf.ValueTypeNames.Bool).Set(True)
    refused = False
except Exception:
    refused = True
check("QM-02-029", "instance proxy edit refused", shelf.IsInstanceProxy() and refused)

for qid, label, ok in results:
    print(f"{'PASS' if ok else 'FAIL'} {qid}: {label}")
bad = [r for r in results if not r[2]]
print(f"{len(results) - len(bad)}/{len(results)} behaviours confirmed")
sys.exit(1 if bad else 0)
