#!/usr/bin/env python3
"""LAB03 checks. Run: python3 test_lab03.py  (prints LAB03 OK)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mesh_tools as mt
from pxr import Gf, Sdf, Usd, UsdGeom, Vt

stage = Usd.Stage.CreateInMemory()
box = mt.make_box(stage, "/Robot/Base", size=2.0)
assert list(box.GetExtentAttr().Get()) == [Gf.Vec3f(-1, -1, -1), Gf.Vec3f(1, 1, 1)]
assert {i: mt.expected_count(box, i) for i in ("constant", "uniform", "vertex", "faceVarying")} == \
    {"constant": 1, "uniform": 6, "vertex": 8, "faceVarying": 24}
assert UsdGeom.Mesh.ValidateTopology(box.GetFaceVertexIndicesAttr().Get(),
                                     box.GetFaceVertexCountsAttr().Get(), 8)[0]

api = UsdGeom.PrimvarsAPI(box)
# correct primvars
box.CreateDisplayColorPrimvar(UsdGeom.Tokens.uniform).Set([(1, 0, 0)] * 6)
side = api.CreatePrimvar("sss:side", Sdf.ValueTypeNames.IntArray, UsdGeom.Tokens.uniform)
side.Set([0, 1]); side.SetIndices(Vt.IntArray([0, 0, 1, 1, 1, 1]))          # indexed: top/bottom vs sides
st = api.CreatePrimvar("st", Sdf.ValueTypeNames.TexCoord2fArray, UsdGeom.Tokens.faceVarying)
st.Set([(0, 0), (1, 0), (1, 1), (0, 1)] * 6)
assert mt.check_primvars(box) == []

# broken primvars
api.CreatePrimvar("sss:heat", Sdf.ValueTypeNames.FloatArray, UsdGeom.Tokens.vertex).Set([0.1] * 6)
bad_idx = api.CreatePrimvar("sss:zone", Sdf.ValueTypeNames.IntArray, UsdGeom.Tokens.uniform)
bad_idx.Set([7, 8]); bad_idx.SetIndices(Vt.IntArray([0, 1, 2, 0, 1, 0]))
problems = dict(mt.check_primvars(box))
assert problems["sss:heat"] == "6 values, vertex needs 8", problems
assert problems["sss:zone"] == "index out of range", problems
print("problems:", problems)

# editing points keeps extent in sync, including time samples
mt.set_points(box, [(x * 3, y, z) for x, y, z in mt.BOX_POINTS], 10)
assert box.GetExtentAttr().Get(10)[1] == Gf.Vec3f(3, 1, 1)
assert box.GetExtentAttr().GetTimeSamples() == [10.0]
cache = UsdGeom.BBoxCache(10, [UsdGeom.Tokens.default_])
print("world bound @10:", cache.ComputeWorldBound(box.GetPrim()).ComputeAlignedRange())
print("LAB03 OK")
