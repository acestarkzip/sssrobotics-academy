"""Audit the actual published lesson code, not a separately copied demo.
Run with CPython 3.11 and usd-core==25.11 or another explicitly recorded version.
Python: execute isolated examples; USDA: parse layer syntax only; shell: bash -n;
text: non-executable. No GUI renderer or physical simulation coverage is claimed.
"""
import ast
import collections
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET

from pxr import Sdf, Usd, UsdGeom, UsdPhysics

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "content" / "associate-v2"
lessons = json.loads((DATA / "lessons.json").read_text(encoding="utf-8"))["lessons"]
html = (ROOT / "index.html").read_text(encoding="utf-8")
registry = json.loads(re.search(r"const lessonDiagrams=(\{[^}]+\})", html).group(1))
figures = json.loads(re.search(r"const conceptFigures=(\{[^\n]+\});", html).group(1))
assert len(lessons) == len(registry) == len(figures) == 30
assert set(registry) == set(figures) == {lesson["id"] for lesson in lessons}
print("OpenUSD runtime version:", Usd.GetVersion(), flush=True)
examples = [(lesson["id"], ex) for lesson in lessons for ex in lesson["codeExamples"]]
assert len(examples) == len({ex["id"] for _, ex in examples}) == 53
counts = collections.Counter(ex["language"] for _, ex in examples)
assert counts == {"python": 31, "usda": 16, "shell": 4, "text": 2}, counts

# Assert observable outcomes on representative examples, in addition to exit codes.
expected = {
    "CX-D1-01-b": ["/World/Robot/Base", "Cube"],
    "CX-D1-02-b": ["2.5", "/Robot/Link2"],
    "CX-D1-06-a": ["None", "0.04", "0.05"],
    "CX-D2-02-a": ["3.0"],
    "CX-D2-04-a": ["default open: True", "LoadNone: False", "after Load: True"],
    "CX-D2-07-a": ["value: 5.0"],
    "CX-D4-05-a": ["0.45"],
    "CX-D4-06-a": ["prototypes: 1", "instance proxy: True", "cannot edit inside an instance"],
    "CX-D4-08-a": ["OpenUSD runtime version:"],
}

failures = []
for lesson in lessons:
    lid = lesson["id"]
    try:
        assert lesson["title"] and lesson["titleKo"] and lesson["summaryEn"] and lesson["explanationKo"]
        diagram = ET.parse(DATA / "diagrams" / registry[lid]).getroot()
        ns = "{http://www.w3.org/2000/svg}"
        assert diagram.tag == ns + "svg" and diagram.get("viewBox")
        assert diagram.find(ns + "title") is not None and diagram.find(ns + "desc") is not None
        assert all(n[1].strip() and n[2].strip() for n in figures[lid][1])
        assert figures[lid][2].strip() and figures[lid][3].strip()
        print("PASS", lid, "SVG XML + bilingual concept fields", flush=True)
    except Exception as error:
        failures.append((lid, str(error)))
for _, ex in examples:
    eid, lang, code = ex["id"], ex["language"], ex["code"]
    try:
        assert code.strip() and ex["explanationKo"].strip()
        if lang == "python":
            ast.parse(code, filename=eid)
            with tempfile.TemporaryDirectory(prefix="academy-lesson-") as temp:
                p = Path(temp) / "example.py"
                p.write_text(code, encoding="utf-8")
                env = dict(os.environ, TMPDIR=temp, PYTHONUNBUFFERED="1", PXR_WORK_THREAD_LIMIT="2")
                run = subprocess.run([sys.executable, str(p)], cwd=temp, env=env,
                                     text=True, capture_output=True, timeout=120)
                assert run.returncode == 0, run.stderr + "\n" + run.stdout
                for value in expected.get(eid, []):
                    assert value in run.stdout, f"missing output {value!r}: {run.stdout}"
                if eid == "CX-D3-04-a":
                    manifest = json.loads(run.stdout)
                    assert manifest["deliverable"]["sha256"] and not manifest["unresolved"]
                    assert any(item["path"].endswith("robot_v1.4.0.usda") and item["sha256"]
                               for item in manifest["layers"])
                print("PASS", eid, "Python execution", flush=True)
        elif lang == "usda":
            layer = Sdf.Layer.CreateAnonymous(eid + ".usda")
            assert layer.ImportFromString(code), "USDA parse failed"
            print("PASS", eid, "USDA syntax (external assets not composed)", flush=True)
        elif lang == "shell":
            run = subprocess.run(["bash", "-n"], input=code, text=True, capture_output=True)
            assert run.returncode == 0, run.stderr
            print("PASS", eid, "shell syntax only", flush=True)
        else:
            print("REVIEW", eid, "non-executable teaching text", flush=True)
    except Exception as error:
        failures.append((eid, str(error)))
        print("FAIL", eid, str(error), flush=True)
print("Coverage:", dict(counts), "lessons:", len(lessons), "failures:", len(failures))
if failures:
    for identifier, error in failures:
        print(identifier, error, file=sys.stderr)
    sys.exit(1)

# Stage 29: port PR #135's independent API behavior assertions to the existing runtime CI.
# Keep the candidate's pinned OpenUSD version and existing 53 example checks.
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
