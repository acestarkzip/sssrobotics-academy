#!/usr/bin/env python3
"""LAB02 checks. Run: python3 test_lab02.py  (prints LAB02 OK)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import robot_parts as rp
from pxr import Sdf, Usd

asset = Sdf.Layer.CreateAnonymous("arm_asset")
asset.ImportFromString('''#usda 1.0
def Xform "Arm" {
    def Xform "Link1" {
        double sss:massKg = 2.0
        uniform token sss:material = "aluminum"
    }
    def Xform "Link2" {
        double sss:massKg = 1.5
        uniform token sss:material = "aluminum"
    }
    def Xform "Gripper" {
        float sss:massKg = 0.4
        string sss:material = "rubber"
    }
    def Xform "Camera" {}
}
''')
tuning = Sdf.Layer.CreateAnonymous("tuning")
root = Sdf.Layer.CreateAnonymous("cell")
root.subLayerPaths = [tuning.identifier, asset.identifier]
stage = Usd.Stage.Open(root)

parts = rp.collect_parts(stage)
assert [p["path"] for p in parts] == ["/Arm/Link1", "/Arm/Link2", "/Arm/Gripper"]   # Camera skipped
assert abs(sum(p["massKg"] for p in parts) - 3.9) < 1e-6

issues = rp.type_issues(stage)
assert ("/Arm/Gripper.sss:massKg", "float", "double") in issues
assert ("/Arm/Gripper.sss:material", "string", "token") in issues
assert len(issues) == 2, issues

new = rp.apply_mass_overrides(stage, tuning, {"/Arm/Link1": 2.2, "/Arm/Link2": 1.6}, "sim-team")
assert new == {"/Arm/Link1": 2.2, "/Arm/Link2": 1.6}
assert asset.GetAttributeAtPath("/Arm/Link1.sss:massKg").default == 2.0      # asset untouched
assert tuning.GetPrimAtPath("/Arm/Link1").specifier == Sdf.SpecifierOver
assert stage.GetPrimAtPath("/Arm/Link1").GetCustomDataByKey("sss:massOverride:by") == "sim-team"

try:
    rp.apply_mass_overrides(stage, Sdf.Layer.CreateAnonymous("stray"), {"/Arm/Link1": 9}, "x")
    raise AssertionError("expected ValueError")
except ValueError:
    pass

csv_text = rp.to_csv(rp.collect_parts(stage))
print(csv_text.replace(tuning.identifier, "tuning").replace(asset.identifier, "arm_asset"))
assert csv_text.count("\n") == 4
print("issues:", issues)
print("LAB02 OK")
