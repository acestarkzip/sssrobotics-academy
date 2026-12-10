#!/usr/bin/env python3
"""LAB04 Material and UsdPreviewSurface tools (solution).

  make_preview_material(stage, path, diffuse=None, metallic=0.0, roughness=0.5, primvar=None)
  bind(prim, material, purpose=allPurpose)
  check_network(material)  -> problems in the surface network (ids, connections, reader varnames)
  diagnose_look(mesh, purpose) -> why a mesh may not look as expected
"""
from pxr import Sdf, Sdr, UsdGeom, UsdShade

READER_IDS = {"UsdPrimvarReader_float", "UsdPrimvarReader_float2", "UsdPrimvarReader_float3",
              "UsdPrimvarReader_float4", "UsdPrimvarReader_int", "UsdPrimvarReader_string",
              "UsdPrimvarReader_normal", "UsdPrimvarReader_point", "UsdPrimvarReader_vector"}


def make_preview_material(stage, path, diffuse=None, metallic=0.0, roughness=0.5,
                          primvar=None, fallback=(1.0, 0.0, 1.0)):
    """diffuse: constant color3f; or primvar: name of a float3/color3f primvar to read."""
    mat = UsdShade.Material.Define(stage, path)
    surf = UsdShade.Shader.Define(stage, mat.GetPath().AppendChild("PreviewSurface"))
    surf.CreateIdAttr("UsdPreviewSurface")
    surf.CreateInput("metallic", Sdf.ValueTypeNames.Float).Set(metallic)
    surf.CreateInput("roughness", Sdf.ValueTypeNames.Float).Set(roughness)
    diffuse_in = surf.CreateInput("diffuseColor", Sdf.ValueTypeNames.Color3f)
    if primvar:
        reader = UsdShade.Shader.Define(stage, mat.GetPath().AppendChild("PrimvarReader"))
        reader.CreateIdAttr("UsdPrimvarReader_float3")
        reader.CreateInput("varname", Sdf.ValueTypeNames.String).Set(primvar)
        reader.CreateInput("fallback", Sdf.ValueTypeNames.Float3).Set(fallback)
        diffuse_in.ConnectToSource(reader.CreateOutput("result", Sdf.ValueTypeNames.Float3))
    elif diffuse is not None:
        diffuse_in.Set(diffuse)
    mat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), "surface")
    return mat


def bind(prim, material, purpose=UsdShade.Tokens.allPurpose):
    UsdShade.MaterialBindingAPI.Apply(prim).Bind(material, materialPurpose=purpose)


def _shader_id(shader):
    return shader.GetIdAttr().Get() if shader.GetIdAttr() else None


def check_network(material):
    problems = []
    source = material.ComputeSurfaceSource()
    surf = source[0] if source and source[0] else None
    if not surf:
        return ["outputs:surface is not connected to a shader"]
    if _shader_id(surf) != "UsdPreviewSurface":
        problems.append(f"surface shader id is {_shader_id(surf)!r}")
    node = Sdr.Registry().GetShaderNodeByIdentifier("UsdPreviewSurface")
    for inp in surf.GetInputs():
        if inp.GetBaseName() not in node.GetShaderInputNames():
            problems.append(f"unknown UsdPreviewSurface input {inp.GetBaseName()!r}")
        for src in inp.GetConnectedSources()[0]:
            up = UsdShade.Shader(src.source.GetPrim())
            if _shader_id(up) in READER_IDS:
                varname = up.GetInput("varname").Get() if up.GetInput("varname") else None
                if not varname:
                    problems.append(f"{up.GetPath()} has no varname")
                elif varname.startswith("primvars:"):
                    problems.append(f"{up.GetPath()} varname must not include 'primvars:'")
    return problems


def diagnose_look(mesh, purpose=UsdShade.Tokens.full):
    prim = mesh.GetPrim()
    notes = []
    img = UsdGeom.Imageable(prim)
    if img.ComputeVisibility() == UsdGeom.Tokens.invisible:
        notes.append("invisible (check ancestors)")
    if img.ComputePurpose() not in (UsdGeom.Tokens.default_, UsdGeom.Tokens.render):
        notes.append(f"purpose is {img.ComputePurpose()}")
    mat, _ = UsdShade.MaterialBindingAPI(prim).ComputeBoundMaterial(purpose)
    if not mat:
        notes.append(f"no material for purpose {purpose!r}: displayColor or renderer default is used")
        return notes
    notes += [f"{mat.GetPath()}: {p}" for p in check_network(mat)]
    surf = mat.ComputeSurfaceSource()[0]
    for inp in surf.GetInputs():
        for src in inp.GetConnectedSources()[0]:
            up = UsdShade.Shader(src.source.GetPrim())
            if _shader_id(up) in READER_IDS and up.GetInput("varname"):
                name = up.GetInput("varname").Get()
                if name and not UsdGeom.PrimvarsAPI(prim).FindPrimvarWithInheritance(name):
                    fb = up.GetInput("fallback").Get() if up.GetInput("fallback") else None
                    notes.append(f"primvar {name!r} missing: reader fallback {fb} will be used")
    return notes
