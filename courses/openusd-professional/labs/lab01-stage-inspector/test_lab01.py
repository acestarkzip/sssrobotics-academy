#!/usr/bin/env python3
"""LAB01 checks. Run: python3 test_lab01.py  (prints LAB01 OK)"""
import contextlib, io, os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import inspect_stage as ins
import make_samples
from pxr import Usd

d = tempfile.mkdtemp()
paths = make_samples.make(d)
stage = Usd.Stage.Open(paths["cell.usda"])

default_paths = [str(p.GetPath()) for _, p in ins.prim_rows(stage)]
all_paths = [str(p.GetPath()) for _, p in ins.prim_rows(stage, include_all=True)]
assert default_paths == ["/Robot", "/Robot/Base"], default_paths
assert set(all_paths) - set(default_paths) == {"/Robot/SpareGripper", "/_class_Robot", "/Experimental"}, all_paths

rows = {r["name"]: r for r in ins.property_rows(stage.GetPrimAtPath("/Robot/Base"))}
assert rows["points"]["authored"] and rows["points"]["type"] == "point3f[]"
assert not rows["subdivisionScheme"]["authored"] and rows["subdivisionScheme"]["value"] == "catmullClark"

stack = ins.opinion_sources(stage.GetAttributeAtPath("/Robot.sss:massKg"))
assert stack[0][0].endswith("tuning.usda") and stack[1][0].endswith("robot.usda"), stack
assert stage.GetAttributeAtPath("/Robot.sss:massKg").Get() == 13.1

out = io.StringIO()
with contextlib.redirect_stdout(out):
    assert ins.main([paths["cell.usda"], "--attr", "/Robot.sss:massKg"]) == 0
    assert ins.main([paths["cell.usda"], "--prim", "/Robot/Base"]) == 0
    assert ins.main([paths["cell.usda"], "--all"]) == 0
text = out.getvalue()
assert "WINS" in text and "catmullClark" in text and "inactive" in text
print(text.replace(d, "<tmp>"))
print("LAB01 OK")
