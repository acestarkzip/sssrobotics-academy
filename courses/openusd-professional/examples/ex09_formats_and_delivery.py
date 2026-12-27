"""EX09 USDA vs USDC, flatten, dependency collection and USDZ packaging for delivery.
Covers P4.3/P7.3, P1.9. Runs with usd-core only."""
import os, tempfile
from pxr import Usd, Sdf, UsdGeom, UsdUtils

d = tempfile.mkdtemp()
part = os.path.join(d, "part.usda")
s = Usd.Stage.CreateNew(part)
m = UsdGeom.Mesh.Define(s, "/Part")
m.CreatePointsAttr([(i, i % 7, i % 3) for i in range(20000)])
s.SetDefaultPrim(m.GetPrim()); s.Save()

# P4.3 Same data, two encodings.
usdc = os.path.join(d, "part.usdc")
Sdf.Layer.FindOrOpen(part).Export(usdc)
sa, sc = os.path.getsize(part), os.path.getsize(usdc)
print(f"usda {sa} bytes, usdc {sc} bytes")
assert sc < sa
assert Sdf.Layer.FindOrOpen(usdc).GetFileFormat().formatId == "usdc"

# P1.9 Internal asset -> external delivery.
asm = os.path.join(d, "cell.usda")
s2 = Usd.Stage.CreateNew(asm)
s2.DefinePrim("/Cell/Part").GetReferences().AddReference("./part.usdc")
s2.SetDefaultPrim(s2.GetPrimAtPath("/Cell")); s2.Save()

flat = os.path.join(d, "cell_flat.usda")
s2.Export(flat)                       # Export of a stage = flattened single layer
fl = Sdf.Layer.FindOrOpen(flat)
assert not fl.GetCompositionAssetDependencies()

pkg = os.path.join(d, "cell.usdz")
assert UsdUtils.CreateNewUsdzPackage(asm, pkg)
z = Usd.Stage.Open(pkg)
assert len(z.GetPrimAtPath("/Cell/Part").GetAttribute("points").Get()) == 20000
print("EX09 OK")
