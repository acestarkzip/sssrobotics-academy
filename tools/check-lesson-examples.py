#!/usr/bin/env python3
"""Validate Academy lesson examples. Runtime success is not semantic proof.
USDA is parsed only; external dependencies and custom schema generation are not
implicitly supplied. Shell examples are syntax-checked, not executed.
"""
import ast
import json
import pathlib
import subprocess
import sys
import tempfile
from collections import Counter
from pxr import Sdf, Usd, UsdGeom, UsdPhysics

root = pathlib.Path(__file__).resolve().parents[1]
lessons = json.loads((root / "content/associate-v2/lessons.json").read_text(encoding="utf-8"))["lessons"]
examples = [x for lesson in lessons for x in lesson["codeExamples"]]
assert len(examples) == 53
counts, failures = Counter(), []
print("USD runtime", Usd.GetVersion(), flush=True)
for x in examples:
    name, language, code = x["id"], x["language"], x["code"]
    try:
        if language == "python":
            ast.parse(code)
            with tempfile.TemporaryDirectory() as directory:
                file = pathlib.Path(directory) / "example.py"
                file.write_text(code, encoding="utf-8")
                p = subprocess.run([sys.executable, "-I", str(file)], cwd=directory,
                                   capture_output=True, text=True, timeout=60)
                if p.returncode:
                    raise RuntimeError(p.stderr[-2000:])
                print(name, "PYTHON EXECUTED", p.stdout[:200].replace("\n", " | "), flush=True)
            counts["python executed"] += 1
        elif language == "usda":
            layer = Sdf.Layer.CreateAnonymous(".usda")
            assert layer.ImportFromString(code)
            counts["usda parsed"] += 1
            print(name, "USDA PARSED (not composed)", flush=True)
        elif language == "shell":
            p = subprocess.run(["bash", "-n"], input=code, capture_output=True, text=True)
            if p.returncode:
                raise RuntimeError(p.stderr)
            counts["shell syntax only"] += 1
            print(name, "SHELL SYNTAX ONLY (CLI not installed)", flush=True)
        elif language == "text":
            assert code.strip()
            counts["text present"] += 1
            print(name, "ILLUSTRATIVE TEXT", flush=True)
        else:
            raise ValueError("unknown language")
    except Exception as e:
        failures.append((name, str(e)))
        print(name, "FAIL", str(e), flush=True)

# Semantic regressions for selected corrected educational concepts.
stage = Usd.Stage.CreateInMemory()
parent = stage.DefinePrim("/Robot", "Xform")
stage.DefinePrim("/Robot/Arm", "Xform")
parent.SetActive(False)
assert stage.GetPrimAtPath("/Robot").IsValid()
assert not stage.GetPrimAtPath("/Robot").IsActive()
assert not stage.GetPrimAtPath("/Robot/Arm").IsValid()
assert not list(stage.Traverse())
parent.SetActive(True)
assert stage.GetPrimAtPath("/Robot/Arm").IsValid()
attr = parent.CreateAttribute("sss:width", Sdf.ValueTypeNames.Double, custom=True)
attr.Set(1., 10); attr.Set(3., 20)
assert attr.Get() is None and attr.Get(0) == 1. and attr.Get(15) == 2. and attr.Get(30) == 3.
stage.SetInterpolationType(Usd.InterpolationTypeHeld)
assert attr.Get(15) == 1.
v = parent.GetVariantSets().AddVariantSet("qaLoad")
v.AddVariant("empty"); v.AddVariant("full")
assert v.GetVariantSelection() == ""
v.SetVariantSelection("full"); assert v.GetVariantSelection() == "full"
v.BlockVariantSelection(); assert v.GetVariantSelection() == ""
cube = UsdGeom.Cube.Define(stage, "/Cube")
assert cube.GetSizeAttr().Get() == 2.
assert UsdPhysics.RigidBodyAPI.Apply(cube.GetPrim())
assert cube.GetPrim().GetTypeName() == "Cube"
assert not cube.GetPrim().HasAPI(UsdPhysics.CollisionAPI)
assert UsdGeom.GetStageMetersPerUnit(stage) == 0.01
# Relationship target encapsulation: internal path maps at new destination.
asset = Sdf.Layer.CreateAnonymous("qaAsset.usda")
assert asset.ImportFromString('#usda 1.0\ndef Xform "Asset"\n{\n rel tool = </Asset/Tool>\n def Xform "Tool"\n {\n }\n}\n')
ref = stage.DefinePrim("/Instance")
assert ref.GetReferences().AddReference(asset.identifier, "/Asset")
assert ref.GetRelationship("tool").GetTargets() == [Sdf.Path("/Instance/Tool")]
print("PASS semantic checks: inactive prim, time samples, empty variant selection, typed/applied schemas, units, relationship mapping.", flush=True)
print("Example totals:", dict(counts), flush=True)
if failures:
    for name, message in failures:
        print(name, message, file=sys.stderr)
    sys.exit(1)
assert sum(counts.values()) == 53
