"""EX01 Stage inspection: properties, value types, prim stack, resolve source.
Covers draft tasks P5.4, P5.2, P1.8/P6.2. Runs with usd-core only."""
from pxr import Usd, Sdf

# A weaker "model" layer and a stronger "shot" layer stacked as sublayers.
model = Sdf.Layer.CreateAnonymous("model.usda")
model.ImportFromString('''#usda 1.0
def Xform "Robot" {
    double3 xformOp:translate = (0, 0, 0)
    uniform token[] xformOpOrder = ["xformOp:translate"]
    float payloadKg = 5.0
    rel tool = </Robot/Gripper>
    def Xform "Gripper" {}
}
''')
shot = Sdf.Layer.CreateAnonymous("shot.usda")
shot.ImportFromString('''#usda 1.0
over "Robot" {
    float payloadKg = 7.5
}
''')
root = Sdf.Layer.CreateAnonymous("root.usda")
root.subLayerPaths = [shot.identifier, model.identifier]  # first = strongest
stage = Usd.Stage.Open(root)
robot = stage.GetPrimAtPath("/Robot")

# P5.4 Retrieve properties of a prim
names = robot.GetPropertyNames()
assert "payloadKg" in names and "tool" in names, names
assert [a.GetName() for a in robot.GetAuthoredAttributes()].count("payloadKg") == 1
assert robot.GetRelationship("tool").GetTargets() == [Sdf.Path("/Robot/Gripper")]

# P5.2 Value types
attr = robot.GetAttribute("payloadKg")
assert attr.GetTypeName() == Sdf.ValueTypeNames.Float
assert robot.GetAttribute("xformOp:translate").GetTypeName() == Sdf.ValueTypeNames.Double3

# P1.8 / P6.2 Why does an opinion win or lose? Inspect the property stack.
assert attr.Get() == 7.5                      # shot layer is stronger
stack = attr.GetPropertyStack(Usd.TimeCode.Default())
assert [s.layer for s in stack] == [shot, model]
info = attr.GetResolveInfo()
assert info.GetSource() == Usd.ResolveInfoSourceDefault
assert info.GetNode().layerStack.identifier.rootLayer == root

# Reorder sublayers: the model opinion now wins (opinion strength = layer order).
root.subLayerPaths = [model.identifier, shot.identifier]
assert attr.Get() == 5.0
print("EX01 OK")
