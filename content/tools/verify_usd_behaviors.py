#!/usr/bin/env python3
"""Reproduce the OpenUSD behaviours that question answers depend on.

Requires the OpenUSD Python bindings:  pip install usd-core
Usage:  python3 content/tools/verify_usd_behaviors.py

Each check lists the question IDs whose correct answer it confirms.
Exit code 0 = every check passed.
"""
import sys

import os
import tempfile

from pxr import Kind, Sdf, Usd, UsdGeom, UsdPhysics, UsdUtils

RESULTS = []


def layer(text):
    l = Sdf.Layer.CreateAnonymous(".usda")
    l.ImportFromString("#usda 1.0\n" + text)
    return l


def check(name, qids, cond):
    RESULTS.append((name, qids, bool(cond)))


# ---------- Domain 1 ----------
s = Usd.Stage.CreateInMemory()
for p in ["/World", "/World/Robot"]:
    UsdGeom.Xform.Define(s, p)
UsdGeom.Cube.Define(s, "/World/Robot/Base")
check("Traverse visits all defined prims", ["Q-D1-006"],
      [str(p.GetPath()) for p in s.Traverse()] == ["/World", "/World/Robot", "/World/Robot/Base"])
check("Session layer is stronger than root layer", ["Q-D1-005"], s.GetLayerStack()[0] == s.GetSessionLayer())

asset = layer('(\n defaultPrim = "Robot"\n)\ndef Xform "Robot"\n{\n def Mesh "Body"\n {\n  rel material:binding = </Robot/Looks/Steel>\n  string materialPath = "/Robot/Looks/Steel"\n }\n def Scope "Looks"\n {\n  def Material "Steel"\n  {\n  }\n }\n}\n')
s = Usd.Stage.CreateInMemory()
s.DefinePrim("/Cell/Robot_01").GetReferences().AddReference(asset.identifier)
body = s.GetPrimAtPath("/Cell/Robot_01/Body")
check("Relationship targets are remapped through a reference", ["Q-D1-016"],
      body.GetRelationship("material:binding").GetTargets() == [Sdf.Path("/Cell/Robot_01/Looks/Steel")])
check("String 'paths' are not remapped", ["Q-D1-012"], body.GetAttribute("materialPath").Get() == "/Robot/Looks/Steel")

s = Usd.Stage.CreateInMemory()
cube = UsdGeom.Cube.Define(s, "/Box")
check("Cube size fallback is 2.0", ["Q-D1-034"], cube.GetSizeAttr().Get() == 2.0)
UsdPhysics.RigidBodyAPI.Apply(cube.GetPrim())
UsdPhysics.CollisionAPI.Apply(cube.GetPrim())
check("API schemas do not change the type", ["Q-D1-033", "Q-D1-037", "Q-D1-038"],
      cube.GetPrim().GetTypeName() == "Cube" and cube.GetPrim().GetAppliedSchemas() == ["PhysicsRigidBodyAPI", "PhysicsCollisionAPI"])

p = s.DefinePrim("/G", "Xform")
a = p.CreateAttribute("o", Sdf.ValueTypeNames.Double)
a.Set(0.0, 0)
a.Set(0.08, 24)
check("Default-time query ignores samples", ["Q-D1-041", "Q-D2-050"], a.Get() is None)
check("Doubles interpolate linearly", ["Q-D1-042"], abs(a.Get(12) - 0.04) < 1e-9)
i = p.CreateAttribute("i", Sdf.ValueTypeNames.Int)
i.Set(0, 0)
i.Set(10, 10)
check("Ints are held", ["Q-D1-043"], i.Get(5) == 0)
d = p.CreateAttribute("d", Sdf.ValueTypeNames.Double)
d.Set(2.0)
check("No samples -> default at numeric time", ["Q-D1-044"], d.Get(100) == 2.0)
check("timeCodesPerSecond fallback 24", ["Q-D1-040"], s.GetTimeCodesPerSecond() == 24.0)
check("metersPerUnit fallback 0.01", ["Q-D1-050"], UsdGeom.GetStageMetersPerUnit(s) == 0.01)

weak = layer('over "G"\n{\n double o.timeSamples = {\n  0: 0,\n  24: 0.08,\n }\n}\n')
strong = layer('over "G"\n{\n double o = 0.05\n}\n')
root = layer('def "G"\n{\n}\n')
root.subLayerPaths = [strong.identifier, weak.identifier]
s = Usd.Stage.Open(root)
check("Stronger default masks weaker samples", ["Q-D1-045"], s.GetPrimAtPath("/G").GetAttribute("o").Get(12) == 0.05)

# ---------- Domain 2 ----------
a_l = layer('over "A"\n{\n double x = 100\n}\n')
b_l = layer('over "A"\n{\n double x = 200\n}\n')
root = layer('def "A"\n{\n}\n')
root.subLayerPaths = [a_l.identifier, b_l.identifier]
s = Usd.Stage.Open(root)
check("Earlier sublayer wins", ["Q-D2-010"], s.GetPrimAtPath("/A").GetAttribute("x").Get() == 100)

ra = layer('(\n defaultPrim = "A"\n)\ndef "A"\n{\n double x = 1\n double m = 1\n}\n')
pb = layer('(\n defaultPrim = "B"\n)\ndef "B"\n{\n double x = 2\n}\n')
s = Usd.Stage.Open(layer('def "P" (\n references = @%s@\n payload = @%s@\n)\n{\n}\n' % (ra.identifier, pb.identifier)))
check("Reference beats payload", ["Q-D2-013"], s.GetPrimAtPath("/P").GetAttribute("x").Get() == 1)

s = Usd.Stage.Open(layer('def "R" (\n prepend references = @%s@\n variants = {\n  string v = "safe"\n }\n prepend variantSets = "v"\n)\n{\n variantSet "v" = {\n  "safe" {\n   double m = 0.25\n  }\n }\n}\n' % ra.identifier))
check("Variant beats reference", ["Q-D2-012"], s.GetPrimAtPath("/R").GetAttribute("m").Get() == 0.25)

s = Usd.Stage.Open(layer('class "C"\n{\n double x = 5\n}\ndef "P" (\n inherits = </C>\n variants = {\n  string v = "a"\n }\n prepend variantSets = "v"\n)\n{\n variantSet "v" = {\n  "a" {\n   double x = 7\n  }\n }\n}\n'))
check("Inherits beat variants; class prims not traversed", ["Q-D2-015"],
      s.GetPrimAtPath("/P").GetAttribute("x").Get() == 5 and [str(p.GetPath()) for p in s.Traverse()] == ["/P"])

s = Usd.Stage.Open(layer('def "P" (\n references = @%s@\n specializes = </S>\n)\n{\n}\ndef "S"\n{\n double x = 9\n}\n' % ra.identifier))
check("Reference beats specializes", ["Q-D2-011", "Q-D2-021"], s.GetPrimAtPath("/P").GetAttribute("x").Get() == 1)

detail = layer('over "A"\n{\n token color = "red"\n}\n')
nested = layer('(\n defaultPrim = "A"\n)\ndef "A"\n{\n token color = "blue"\n}\n')
nested.subLayerPaths = [detail.identifier]
s = Usd.Stage.Open(layer('def "P" (\n references = @%s@\n)\n{\n}\n' % nested.identifier))
check("Inside a referenced layer stack, the including layer beats its sublayer", ["Q-D2-016"],
      s.GetPrimAtPath("/P").GetAttribute("color").Get() == "blue")

nodef = layer('def "A"\n{\n double x = 1\n}\n')
s = Usd.Stage.Open(layer('def "P" (\n references = @%s@\n)\n{\n}\n' % nodef.identifier))
check("Reference without defaultPrim/prim path is unresolved", ["Q-D2-024"],
      not s.GetPrimAtPath("/P").GetAttribute("x").IsValid() and len(s.GetCompositionErrors()) > 0)

geo = layer('(\n defaultPrim = "Geo"\n)\ndef Xform "Geo"\n{\n def Cube "Belt"\n {\n }\n}\n')
shot = layer('def Xform "Conveyor" (\n kind = "component"\n payload = @%s@\n)\n{\n}\n' % geo.identifier)
full = Usd.Stage.Open(shot)
check("Open loads payloads by default", ["Q-D2-025"], full.GetPrimAtPath("/Conveyor/Belt").IsValid())
s = Usd.Stage.Open(shot, Usd.Stage.LoadNone)
check("LoadNone skips payload content; kind outside payload stays visible", ["Q-D2-026", "Q-D2-027", "Q-D2-031"],
      not s.GetPrimAtPath("/Conveyor/Belt").IsValid() and Usd.ModelAPI(s.GetPrimAtPath("/Conveyor")).GetKind() == "component")
s.Load("/Conveyor")
check("stage.Load(path) loads that payload", ["Q-D2-028"], s.GetPrimAtPath("/Conveyor/Belt").IsValid())

s = Usd.Stage.Open(layer('def "P" (\n prepend variantSets = "c"\n)\n{\n variantSet "c" = {\n  "red" {\n   double x = 1\n  }\n }\n}\n'))
check("No variant selection -> no variant opinions", ["Q-D2-043"], s.GetPrimAtPath("/P").GetAttribute("x").Get() is None)
check("Default edit target is the root layer", ["Q-D2-034", "Q-D2-049"], s.GetEditTarget().GetLayer() == s.GetRootLayer())

amr = layer('def Xform "AMR" (\n variants = {\n  string module = "lift"\n }\n prepend variantSets = "module"\n)\n{\n variantSet "module" = {\n  "conveyor" {\n   double h = 0.6\n  }\n  "lift" {\n   double h = 0.9\n  }\n }\n}\n')
s = Usd.Stage.Open(amr)
flat = s.Flatten().ExportToString()
check("Flatten bakes the selected variant only", ["Q-D2-044", "Q-D4-020", "Q-D4-024"],
      "variantSet" not in flat and "0.9" in flat and "0.6" not in flat)
fls = UsdUtils.FlattenLayerStack(s).ExportToString()
check("FlattenLayerStack keeps variant sets", ["Q-D4-021"], "variantSet" in fls and "0.6" in fls)

inactive = Usd.Stage.Open(layer('def "P" (\n active = false\n)\n{\n def "C"\n {\n }\n}\n'))
check("Inactive prims are not traversed", ["Q-D2-052", "Q-D1-053"], list(inactive.Traverse()) == [])

# ---------- Domain 3 ----------
check("Prim name validity", ["Q-D3-013"],
      [Sdf.Path.IsValidIdentifier(n) for n in ["Gripper_L", "gripper-left", "2ndArm", "Arm 2"]] == [True, False, False, False])
v2 = layer('(\n defaultPrim = "Robot"\n)\ndef Xform "Robot"\n{\n def Xform "EndEffector"\n {\n }\n}\n')
s = Usd.Stage.Open(layer('def "Robot" (\n references = @%s@\n)\n{\n over "Gripper"\n {\n  double f = 40\n }\n}\n' % v2.identifier))
orphan = s.GetPrimAtPath("/Robot/Gripper")
check("Renamed prim orphans a path-based override", ["Q-D3-015"], orphan.IsValid() and not orphan.IsDefined())
s = Usd.Stage.CreateInMemory()
attr = s.DefinePrim("/R", "Xform").CreateAttribute("sss:maxPayloadKg", Sdf.ValueTypeNames.Float)
attr.Set(5.0)
check("CreateAttribute defaults to custom", ["Q-D3-028"], "custom float sss:maxPayloadKg = 5" in s.GetRootLayer().ExportToString())

# ---------- Domain 4 ----------
rack = layer('(\n defaultPrim = "Rack"\n)\ndef Xform "Rack"\n{\n def Cube "Shelf"\n {\n }\n}\n')
s = Usd.Stage.CreateInMemory()
for n in range(100):
    pr = s.DefinePrim(f"/W/Rack_{n:03d}", "Xform")
    pr.GetReferences().AddReference(rack.identifier)
    pr.SetInstanceable(True)
check("Identical instanceable prims share one prototype", ["Q-D4-033"], len(s.GetPrototypes()) == 1)
shelf = s.GetPrimAtPath("/W/Rack_005/Shelf")
try:
    shelf.CreateAttribute("damaged", Sdf.ValueTypeNames.Bool).Set(True)
    edited = True
except Exception:
    edited = False
check("Instance proxies cannot be edited", ["Q-D4-034", "Q-D4-036"], shelf.IsInstanceProxy() and not edited)
UsdGeom.Xformable(s.GetPrimAtPath("/W/Rack_005")).AddTranslateOp().Set((1.0, 0.0, 0.0))
check("Instance root transform is editable", ["Q-D4-034"], s.GetPrimAtPath("/W/Rack_005").IsInstance())
s2 = Usd.Stage.CreateInMemory()
for n in range(3):
    s2.DefinePrim(f"/W/Rack_{n}").GetReferences().AddReference(rack.identifier)
check("References alone do not instance", ["Q-D4-035"], len(s2.GetPrototypes()) == 0)

# Relocates (Q-D2-008): remap a referenced child to a new namespace location;
# the composition query lists arcs strongest-first, so Relocate appears before Reference.
rl_src = layer('(\n    defaultPrim = "Robot"\n)\ndef Xform "Robot"\n{\n    def Xform "Arm"\n    {\n        double len = 1\n    }\n}\n')
rl_root = layer('(\n    relocates = {\n        </Cell/Arm>: </Cell/Manipulator>\n    }\n)\n'
                'def "Cell" (\n    prepend references = @' + rl_src.identifier + '@\n)\n{\n'
                '    over "Manipulator"\n    {\n        double len = 2\n    }\n}\n')
rl_stage = Usd.Stage.Open(rl_root)
rl_prim = rl_stage.GetPrimAtPath("/Cell/Manipulator")
rl_arcs = [str(a.GetArcType()) for a in Usd.PrimCompositionQuery(rl_prim).GetCompositionArcs()]
check("Relocates remap a referenced prim and rank above references", ["Q-D2-008"],
      rl_prim.IsValid() and rl_prim.GetAttribute("len").Get() == 2.0
      and not rl_stage.GetPrimAtPath("/Cell/Arm").IsValid()
      and rl_arcs.index("Pcp.ArcTypeRelocate") < rl_arcs.index("Pcp.ArcTypeReference"))

# Kind: "component" is the leaf model kind; "assembly" is a group kind (Q-D3-040)
check("component is a model kind, assembly is a group kind", ["Q-D3-040"],
      Kind.Registry.IsA(Kind.Tokens.component, Kind.Tokens.model)
      and Kind.Registry.IsA(Kind.Tokens.assembly, Kind.Tokens.group)
      and not Kind.Registry.IsA(Kind.Tokens.assembly, Kind.Tokens.component))

# UsdUtils.ComputeAllDependencies collects layers and assets (Q-D3-023)
with tempfile.TemporaryDirectory() as tmp:
    child_path = os.path.join(tmp, "gripper.usda")
    Sdf.Layer.CreateNew(child_path).Save()
    top_path = os.path.join(tmp, "robot.usda")
    top = Sdf.Layer.CreateNew(top_path)
    top.ImportFromString('#usda 1.0\ndef "Robot" (\n    prepend references = @./gripper.usda@\n)\n{\n}\n')
    top.Save()
    dep_layers, dep_assets, unresolved = UsdUtils.ComputeAllDependencies(top_path)
    dep_names = sorted(os.path.basename(l.realPath) for l in dep_layers)
check("ComputeAllDependencies finds referenced layers", ["Q-D3-023"], dep_names == ["gripper.usda", "robot.usda"])

# Units are metadata only: referencing a mm asset into a m stage does not rescale (Q-D4-029)
mm = layer('(\n    metersPerUnit = 0.001\n    defaultPrim = "Gripper"\n)\ndef Cube "Gripper"\n{\n    double size = 100\n}\n')
m_root = layer('(\n    metersPerUnit = 1\n)\ndef "Cell" (\n    prepend references = @' + mm.identifier + '@\n)\n{\n}\n')
m_stage = Usd.Stage.Open(m_root)
check("No automatic unit conversion through references (100 mm reads as 100 m)", ["Q-D4-029"],
      m_stage.GetPrimAtPath("/Cell").GetAttribute("size").Get() == 100
      and UsdGeom.GetStageMetersPerUnit(m_stage) == 1.0)

failed = [r for r in RESULTS if not r[2]]
for name, qids, ok in RESULTS:
    print("PASS" if ok else "FAIL", f"{name}  [{', '.join(qids)}]")
covered = sorted({q for _, qids, _ in RESULTS for q in qids})
print(f"{len(RESULTS) - len(failed)}/{len(RESULTS)} checks passed; questions covered: {len(covered)}")
sys.exit(1 if failed else 0)
