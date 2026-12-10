#!/usr/bin/env python3
"""LAB04 checks. Run: python3 test_lab04.py  (prints LAB04 OK)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import looks
from pxr import Sdf, Usd, UsdGeom, UsdShade

stage = Usd.Stage.CreateInMemory()
robot = UsdGeom.Xform.Define(stage, "/Robot")
parts = {name: UsdGeom.Mesh.Define(stage, f"/Robot/Geom/{name}") for name in ("Base", "Link1", "Pad", "Cover")}
steel = looks.make_preview_material(stage, "/Robot/Looks/Steel", diffuse=(0.6, 0.6, 0.62), metallic=1.0, roughness=0.3)
rubber = looks.make_preview_material(stage, "/Robot/Looks/Rubber", diffuse=(0.05, 0.05, 0.05), roughness=0.9)
team = looks.make_preview_material(stage, "/Robot/Looks/TeamColor", primvar="displayColor")

looks.bind(robot.GetPrim(), steel)                 # default for every part
looks.bind(parts["Pad"].GetPrim(), rubber)          # descendant binding wins
looks.bind(parts["Cover"].GetPrim(), team)
parts["Cover"].CreateDisplayColorPrimvar(UsdGeom.Tokens.constant).Set([(0.1, 0.4, 0.9)])

bound = {n: UsdShade.MaterialBindingAPI(m.GetPrim()).ComputeBoundMaterial()[0].GetPath().name
         for n, m in parts.items()}
assert bound == {"Base": "Steel", "Link1": "Steel", "Pad": "Rubber", "Cover": "TeamColor"}, bound
for m in (steel, rubber, team):
    assert looks.check_network(m) == [], (m.GetPath(), looks.check_network(m))
assert looks.diagnose_look(parts["Cover"]) == []

# break things on purpose
team_reader = UsdShade.Shader(stage.GetPrimAtPath("/Robot/Looks/TeamColor/PrimvarReader"))
team_reader.GetInput("varname").Set("primvars:displayColor")
assert any("must not include" in p for p in looks.check_network(team))
team_reader.GetInput("varname").Set("displayColour")
notes = looks.diagnose_look(parts["Cover"])
assert any("missing" in n and "(1, 0, 1)" in n for n in notes), notes

lonely = UsdGeom.Mesh.Define(stage, "/Props/Crate")
assert "no material" in looks.diagnose_look(lonely)[0]
UsdGeom.Imageable(stage.GetPrimAtPath("/Robot")).MakeInvisible()
assert looks.diagnose_look(parts["Base"])[0].startswith("invisible")

empty = UsdShade.Material.Define(stage, "/Robot/Looks/Empty")
assert looks.check_network(empty) == ["outputs:surface is not connected to a shader"]

print("bindings:", bound)
print("diagnosis (broken Cover):", notes)
print(stage.GetRootLayer().ExportToString().split('def Material "TeamColor"')[1][:700])
print("LAB04 OK")
