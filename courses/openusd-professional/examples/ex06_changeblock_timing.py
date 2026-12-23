"""EX06 Sdf.ChangeBlock batching. Covers P6.1. Runs with usd-core only.
Timings are printed for discussion; the assert checks only correctness."""
import time
from pxr import Usd, Sdf

def author(n, batched):
    stage = Usd.Stage.CreateInMemory()
    layer = stage.GetRootLayer()
    t0 = time.perf_counter()
    def body():
        for i in range(n):
            spec = Sdf.CreatePrimInLayer(layer, f"/World/P{i}")
            spec.specifier = Sdf.SpecifierDef
            a = Sdf.AttributeSpec(spec, "value", Sdf.ValueTypeNames.Float)
            a.default = float(i)
    if batched:
        with Sdf.ChangeBlock():   # one recomposition notice instead of n
            body()
    else:
        body()
    dt = time.perf_counter() - t0
    assert stage.GetPrimAtPath(f"/World/P{n-1}").GetAttribute("value").Get() == n - 1
    return dt

n = 2000
slow, fast = author(n, False), author(n, True)
print(f"unbatched {slow:.3f}s, ChangeBlock {fast:.3f}s, ratio {slow/fast:.1f}x")
print("EX06 OK")
