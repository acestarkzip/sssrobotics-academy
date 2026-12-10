"""EX07 Diagnostics: composition errors, TfDebug, Trace.
Covers P6.5, P6.3. Runs with usd-core only."""
import os, tempfile
from pxr import Usd, Tf, Trace

stage = Usd.Stage.CreateInMemory()
stage.DefinePrim("/Robot").GetReferences().AddReference("./missing_robot.usda")
errs = stage.GetCompositionErrors()
assert errs and "missing_robot" in str(errs[0]), errs

# TfDebug symbols can be listed and enabled by name.
names = Tf.Debug.GetDebugSymbolNames()
assert "USD_CHANGES" in names
Tf.Debug.SetDebugSymbolsByName("USD_CHANGES", True)
assert Tf.Debug.IsDebugSymbolNameEnabled("USD_CHANGES")
Tf.Debug.SetDebugSymbolsByName("USD_CHANGES", False)

# Trace collector: record a region and write a report.
col = Trace.Collector()
col.Clear(); col.enabled = True
s2 = Usd.Stage.CreateInMemory()
for i in range(200):
    s2.DefinePrim(f"/W/P{i}")
col.enabled = False
rep = Trace.Reporter.globalReporter
rep.UpdateTraceTrees()
out = os.path.join(tempfile.mkdtemp(), "trace.txt")
rep.Report(out)
assert os.path.getsize(out) > 0
print("EX07 OK")
