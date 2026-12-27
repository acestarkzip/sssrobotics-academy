"""EX04 UsdPreviewSurface network reading displayColor; material binding.
Covers P8.2, P8.3, P8.4, P5.5/P6.4. Runs with usd-core only (no rendering)."""
from pxr import Usd, UsdGeom, UsdShade, Sdf

stage = Usd.Stage.CreateInMemory()
mesh = UsdGeom.Mesh.Define(stage, "/Asset/Geom/Body")
mesh.CreateDisplayColorPrimvar(UsdGeom.Tokens.constant).Set([(0.8, 0.1, 0.1)])

mat = UsdShade.Material.Define(stage, "/Asset/Looks/Paint")
surf = UsdShade.Shader.Define(stage, "/Asset/Looks/Paint/Surface")
surf.CreateIdAttr("UsdPreviewSurface")
surf.CreateInput("roughness", Sdf.ValueTypeNames.Float).Set(0.4)

# P8.4 Primvar reader -> diffuseColor
reader = UsdShade.Shader.Define(stage, "/Asset/Looks/Paint/ColorReader")
reader.CreateIdAttr("UsdPrimvarReader_float3")
reader.CreateInput("varname", Sdf.ValueTypeNames.String).Set("displayColor")
reader.CreateInput("fallback", Sdf.ValueTypeNames.Float3).Set((1, 0, 1))
rgb = reader.CreateOutput("result", Sdf.ValueTypeNames.Float3)
surf.CreateInput("diffuseColor", Sdf.ValueTypeNames.Color3f).ConnectToSource(rgb)
mat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), "surface")

# P8.2/P8.3 Bind the material (MaterialBindingAPI must be applied).
binding = UsdShade.MaterialBindingAPI.Apply(mesh.GetPrim())
binding.Bind(mat)
bound, rel = UsdShade.MaterialBindingAPI(mesh.GetPrim()).ComputeBoundMaterial()
assert bound.GetPath() == mat.GetPath()
assert mesh.GetPrim().HasAPI(UsdShade.MaterialBindingAPI)

src = surf.GetInput("diffuseColor").GetConnectedSources()[0][0]
assert src.source.GetPath() == reader.GetPath() and src.sourceName == "result"

# P5.5/P6.4 Common cause of "magenta/wrong color": varname typo -> fallback used.
reader.GetInput("varname").Set("displayColour")
pv = UsdGeom.PrimvarsAPI(mesh).GetPrimvar(reader.GetInput("varname").Get())
assert not pv.IsDefined()   # renderer would fall back to (1,0,1)
print("EX04 OK")
