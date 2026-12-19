"""EX12 Custom model kind registered via a plugInfo.json plugin.
Covers P3.3 and the plug-in registration step behind P3.4/P5.3. Runs with usd-core only.
Must run in a fresh process: plugins must be registered before Kind is first used."""
import json, os, tempfile
from pxr import Plug

d = tempfile.mkdtemp()
info = {"Plugins": [{
    "Type": "resource", "Name": "sssKinds", "Root": ".",
    "Info": {
        "Kinds": {"robot_part": {"baseKind": "component", "description": "A robot part"}},
        "SdfMetadata": {"sssReviewer": {"type": "string", "appliesTo": "prims"}},
    }}]}
with open(os.path.join(d, "plugInfo.json"), "w") as f:
    json.dump(info, f)
Plug.Registry().RegisterPlugins(d)

from pxr import Kind, Usd
assert Kind.Registry.HasKind("robot_part")
assert Kind.Registry.IsA("robot_part", Kind.Tokens.component)
assert Kind.Registry.IsA("robot_part", Kind.Tokens.model)

stage = Usd.Stage.CreateInMemory()
p = stage.DefinePrim("/Gripper")
Usd.ModelAPI(p).SetKind("robot_part")
assert p.IsModel() and p.IsComponent()

# The registered metadata field is now accepted (contrast with EX03).
p.SetMetadata("sssReviewer", "lead")
assert p.GetMetadata("sssReviewer") == "lead"
print("EX12 OK")
