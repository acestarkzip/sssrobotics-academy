#!/usr/bin/env python3
"""LAB03 Mesh and primvar tools (solution).

  make_box(stage, path, size)          -> UsdGeom.Mesh (8 points, 6 quads, extent, subdivisionScheme none)
  expected_count(mesh, interpolation)  -> element count required by an interpolation
  check_primvars(mesh)                 -> list of (primvar, problem) for count/interpolation errors
  set_points(mesh, points, time)       -> author points and a matching extent
"""
from pxr import Sdf, Usd, UsdGeom, Vt

BOX_POINTS = [(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1),
              (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)]
BOX_FACES = [0, 3, 2, 1,  4, 5, 6, 7,  0, 1, 5, 4,  1, 2, 6, 5,  2, 3, 7, 6,  3, 0, 4, 7]


def set_points(mesh, points, time=Usd.TimeCode.Default()):
    mesh.GetPointsAttr().Set(points, time)
    mesh.GetExtentAttr().Set(UsdGeom.PointBased.ComputeExtent(Vt.Vec3fArray(points)), time)


def make_box(stage, path, size=1.0):
    mesh = UsdGeom.Mesh.Define(stage, path)
    h = size / 2.0
    set_points(mesh, [(x * h, y * h, z * h) for x, y, z in BOX_POINTS])
    mesh.CreateFaceVertexCountsAttr([4] * 6)
    mesh.CreateFaceVertexIndicesAttr(BOX_FACES)
    mesh.CreateSubdivisionSchemeAttr(UsdGeom.Tokens.none)    # hard-surface: no subdivision
    return mesh


def expected_count(mesh, interpolation):
    counts = mesh.GetFaceVertexCountsAttr().Get() or []
    npts = len(mesh.GetPointsAttr().Get() or [])
    return {UsdGeom.Tokens.constant: 1, UsdGeom.Tokens.uniform: len(counts),
            UsdGeom.Tokens.vertex: npts, UsdGeom.Tokens.varying: npts,
            UsdGeom.Tokens.faceVarying: sum(counts)}[interpolation]


def check_primvars(mesh):
    problems = []
    for pv in UsdGeom.PrimvarsAPI(mesh).GetPrimvarsWithValues():
        interp = pv.GetInterpolation()
        if not UsdGeom.Primvar.IsValidInterpolation(interp):
            problems.append((pv.GetPrimvarName(), f"invalid interpolation {interp!r}"))
            continue
        values = pv.ComputeFlattened()
        n = len(values) if hasattr(values, "__len__") else 1
        need = expected_count(mesh, interp) * pv.GetElementSize()
        if n != need:
            problems.append((pv.GetPrimvarName(), f"{n} values, {interp} needs {need}"))
        if pv.IsIndexed():
            idx = pv.GetIndices()
            raw = pv.Get()
            if any(i < 0 or i >= len(raw) for i in idx):
                problems.append((pv.GetPrimvarName(), "index out of range"))
    return problems
