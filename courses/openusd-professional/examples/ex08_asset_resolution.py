"""EX08 Asset resolution and asset-path checks with the default resolver.
Covers P7.7, P6.3, and the concepts behind P3.5/P7.5 (a custom resolver itself needs C++).
Runs with usd-core only."""
import os, tempfile
from pxr import Ar, Sdf, Usd, UsdUtils

root = tempfile.mkdtemp()
lib = os.path.join(root, "library"); os.makedirs(lib)
Sdf.Layer.CreateNew(os.path.join(lib, "arm.usda")).Save()

# Search-path resolution: a "bare" path is looked up in the context's search paths.
ctx = Ar.DefaultResolverContext([lib])
with Ar.ResolverContextBinder(ctx):
    resolved = Ar.GetResolver().Resolve("arm.usda")
assert resolved and resolved.GetPathString().endswith("arm.usda")

shot_path = os.path.join(root, "shot.usda")
shot = Sdf.Layer.CreateNew(shot_path)
shot.ImportFromString('''#usda 1.0
def "A" ( references = @./library/arm.usda@ ) {}
def "B" ( references = @./library/leg.usda@ ) {}
def "C" ( references = @C:\\\\robots\\\\hand.usda@ ) {}
''')
shot.Save()

# P7.7 Validate asset paths: unresolved + non-portable (absolute/backslash) paths.
layers, assets, unresolved = UsdUtils.ComputeAllDependencies(shot_path)
assert any(p.endswith("leg.usda") for p in unresolved)

def lint_paths(layer):
    problems = []
    for p in layer.GetCompositionAssetDependencies():
        if "\\" in p or os.path.isabs(p) or (len(p) > 1 and p[1] == ":"):
            problems.append(("non-portable", p))
        anchored = layer.ComputeAbsolutePath(p)
        if not Ar.GetResolver().Resolve(anchored):
            problems.append(("unresolved", p))
    return problems

probs = lint_paths(Sdf.Layer.FindOrOpen(shot_path))
kinds = {k for k, _ in probs}
assert kinds == {"non-portable", "unresolved"}, probs
print("EX08 OK")
