#!/usr/bin/env python3
"""Reproduce the USD behaviours that the code-verified pilot answers depend on.

Requires usd-core (pip install usd-core). Usage: python3 content/improvement/tools/verify_pilot_behaviors.py
Every check builds small layers in a temp directory and asserts the composed result.
"""
import os
import sys
import tempfile

from pxr import Sdf, Usd

TMP = tempfile.mkdtemp()
results = []


def write(name, text):
    path = os.path.join(TMP, name)
    with open(path, "w") as f:
        f.write("#usda 1.0\n" + text)
    return path


def value(path, prim, attr, load=Usd.Stage.LoadAll):
    stage = Usd.Stage.Open(path, load)  # keep the stage alive while reading
    return stage.GetPrimAtPath(prim).GetAttribute(attr).Get()


def check(qid, label, cond):
    results.append((qid, label, bool(cond)))


# Q-D1-004 - all four layers can contribute opinions to /Cell/Robot
write("robot.usda", '(\n defaultPrim = "Robot"\n)\ndef Xform "Robot"\n{\n double sss:a = 1\n}\n')
write("layout.usda", 'over "Cell"\n{\n over "Robot"\n {\n double sss:a = 2\n }\n}\n')
write("lighting.usda", 'over "Cell"\n{\n over "Robot"\n {\n double sss:a = 3\n }\n}\n')
shot = write("shot.usda", '(\n subLayers = [@./layout.usda@, @./lighting.usda@]\n)\n'
             'def Xform "Cell"\n{\n def "Robot" (\n references = @./robot.usda@\n )\n {\n double sss:a = 0\n }\n}\n')
st = Usd.Stage.Open(shot)
layers = {os.path.basename(s.layer.realPath) for s in st.GetPrimAtPath("/Cell/Robot").GetAttribute("sss:a").GetPropertyStack()}
check("Q-D1-004", "shot, layout, lighting and robot all contribute", layers == {"shot.usda", "layout.usda", "lighting.usda", "robot.usda"})

# Q-D1-005 - session layer is stronger than root and is not saved with it
st = Usd.Stage.Open(shot)
st.SetEditTarget(st.GetSessionLayer())
st.GetPrimAtPath("/Cell/Robot").GetAttribute("sss:a").Set(99.0)
check("Q-D1-005", "session opinion beats root opinion", st.GetPrimAtPath("/Cell/Robot").GetAttribute("sss:a").Get() == 99.0)
st.GetRootLayer().Save()
check("Q-D1-005", "session edit is not written to the root file", "99" not in open(shot).read())

# Q-D1-008 - property stack is strongest first; flattening removes the source information
st = Usd.Stage.Open(shot)
stack = st.GetPrimAtPath("/Cell/Robot").GetAttribute("sss:a").GetPropertyStack()
check("Q-D1-008", "first spec of the property stack is the winning layer (shot.usda)",
      os.path.basename(stack[0].layer.realPath) == "shot.usda" and stack[0].default == 0.0)
flat = Usd.Stage.Open(st.Flatten())
check("Q-D1-008", "after Flatten only one spec remains (source lost)",
      len(flat.GetPrimAtPath("/Cell/Robot").GetAttribute("sss:a").GetPropertyStack()) == 1)

# Q-D2-010 - earlier sublayer is stronger; re-saving the weaker one changes nothing
write("safety.usda", 'over "Cell"\n{\n double sss:v = 0.25\n}\n')
lay = write("layout2.usda", 'over "Cell"\n{\n double sss:v = 1.5\n}\n')
root = write("root2.usda", '(\n subLayers = [@./safety.usda@, @./layout2.usda@]\n)\ndef "Cell"\n{\n}\n')
check("Q-D2-010", "safety.usda (earlier) wins", value(root, "/Cell", "sss:v") == 0.25)
Sdf.Layer.FindOrOpen(lay).Save(force=True)
os.utime(lay, None)
Sdf.Layer.FindOrOpen(lay).Reload(force=True)
check("Q-D2-010", "re-saving layout2.usda does not change the winner",
      value(root, "/Cell", "sss:v") == 0.25)

# Q-D2-011 / Q-D2-013 - references > payloads > specializes; local > references
write("ref.usda", '(\n defaultPrim = "A"\n)\ndef "A"\n{\n double x = 1\n}\n')
write("pay.usda", '(\n defaultPrim = "A"\n)\ndef "A"\n{\n double x = 2\n}\n')
r = write("arcs.usda", 'class "_Spec"\n{\n double x = 3\n}\n'
          'def "RP" (\n references = @./ref.usda@\n payload = @./pay.usda@\n)\n{\n}\n'
          'def "PS" (\n payload = @./pay.usda@\n specializes = </_Spec>\n)\n{\n}\n'
          'def "LR" (\n references = @./ref.usda@\n)\n{\n double x = 9\n}\n')
st = Usd.Stage.Open(r)
check("Q-D2-013", "reference (1) beats loaded payload (2)", st.GetPrimAtPath("/RP").GetAttribute("x").Get() == 1)
check("Q-D2-011", "payload (2) beats specializes (3)", st.GetPrimAtPath("/PS").GetAttribute("x").Get() == 2)
check("Q-D2-011", "local (9) beats reference (1)", st.GetPrimAtPath("/LR").GetAttribute("x").Get() == 9)

# Q-D2-012 - selected variant (0.25) beats reference (1.5)
write("robot_v.usda", '(\n defaultPrim = "R"\n)\ndef Xform "R"\n{\n double sss:maxSpeed = 1.5\n}\n')
r = write("var.usda", 'def Xform "Robot" (\n references = @./robot_v.usda@\n variants = {\n string mode = "safe"\n }\n'
          ' prepend variantSets = "mode"\n)\n{\n variantSet "mode" = {\n "safe" {\n double sss:maxSpeed = 0.25\n }\n'
          ' "fast" {\n double sss:maxSpeed = 2\n }\n }\n}\n')
check("Q-D2-012", "variant opinion wins over referenced opinion",
      value(r, "/Robot", "sss:maxSpeed") == 0.25)

# Q-D2-015 - inherits (5) beats a selected variant (7)
r = write("inh.usda", 'class "_RobotBase"\n{\n double x = 5\n}\n'
          'def "Robot" (\n inherits = </_RobotBase>\n variants = {\n string v = "a"\n }\n prepend variantSets = "v"\n)\n'
          '{\n variantSet "v" = {\n "a" {\n double x = 7\n }\n }\n}\n')
check("Q-D2-015", "inherited class value wins over variant", value(r, "/Robot", "x") == 5)

# Q-D2-016 - nested: inside the referenced asset, asset.usda beats its own sublayer
write("detail.usda", 'over "Asset"\n{\n token color = "red"\n}\n')
write("asset.usda", '(\n defaultPrim = "Asset"\n subLayers = [@./detail.usda@]\n)\ndef "Asset"\n{\n token color = "blue"\n}\n')
r = write("shot3.usda", 'def "Thing" (\n references = @./asset.usda@\n)\n{\n}\n')
check("Q-D2-016", "composed color is blue", value(r, "/Thing", "color") == "blue")

ok = 0
for qid, label, cond in results:
    print(("PASS" if cond else "FAIL"), f"{label}  [{qid}]")
    ok += cond
print(f"{ok}/{len(results)} checks passed (usd-core {'.'.join(map(str, Usd.GetVersion()))})")
sys.exit(0 if ok == len(results) else 1)
