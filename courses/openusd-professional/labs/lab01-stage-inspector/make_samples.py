#!/usr/bin/env python3
"""Create the LAB01 sample stage set in a directory: robot.usda (asset), tuning.usda
(stronger sublayer), cell.usda (root). Usage: python3 make_samples.py OUTDIR"""
import os
import sys
from pxr import Sdf

ROBOT = '''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot" (
    kind = "component"
)
{
    double sss:massKg = 12.5
    uniform token sss:driveMode = "position"
    def Mesh "Base"
    {
        point3f[] points = [(0, 0, 0), (1, 0, 0), (1, 1, 0)]
        int[] faceVertexCounts = [3]
        int[] faceVertexIndices = [0, 1, 2]
    }
    def Xform "SpareGripper" (
        active = false
    )
    {
    }
}
class "_class_Robot"
{
}
'''
TUNING = '''#usda 1.0
over "Robot"
{
    double sss:massKg = 13.1
}
over "Experimental"
{
}
'''


def make(outdir):
    os.makedirs(outdir, exist_ok=True)
    paths = {name: os.path.join(outdir, name) for name in ("robot.usda", "tuning.usda", "cell.usda")}
    for name, text in (("robot.usda", ROBOT), ("tuning.usda", TUNING)):
        layer = Sdf.Layer.CreateNew(paths[name])
        layer.ImportFromString(text)
        layer.Save()
    cell = Sdf.Layer.CreateNew(paths["cell.usda"])
    cell.subLayerPaths = ["./tuning.usda", "./robot.usda"]   # tuning is stronger
    cell.Save()
    return paths


if __name__ == "__main__":
    print(make(sys.argv[1] if len(sys.argv) > 1 else "samples"))
