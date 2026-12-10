#!/usr/bin/env python3
"""Run every code example in the content pack.

Requires the OpenUSD Python bindings:  pip install usd-core
Usage:  python3 content/tools/run_code_examples.py [content_dir] [-v]

* Python examples (lessons[].codeExamples, questions[].code) are executed in a fresh
  isolated interpreter in an empty temp directory.
* USDA examples are parsed with Sdf.Layer.ImportFromString.
Exit code 0 = every example ran / parsed.
"""
import json
import os
import subprocess
import sys
import tempfile


def main():
    args = [a for a in sys.argv[1:] if a != "-v"]
    verbose = "-v" in sys.argv
    d = args[0] if args else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    items = []
    for name in ("lessons.json", "questions.json"):
        with open(os.path.join(d, name), encoding="utf-8") as f:
            data = json.load(f)
        for l in data.get("lessons", []):
            for c in l["codeExamples"]:
                items.append((c["id"], c["language"], c["code"]))
        for q in data.get("questions", []):
            if q.get("code"):
                items.append((q["id"], q["code"]["language"], q["code"]["source"]))
    from pxr import Sdf
    fail = 0
    counts = {}
    for cid, lang, code in items:
        counts[lang] = counts.get(lang, 0) + 1
        if lang == "python":
            with tempfile.TemporaryDirectory() as tmp:
                r = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, cwd=tmp)
            ok = r.returncode == 0
            if not ok or verbose:
                print(cid, "OK" if ok else "FAIL", (r.stdout + r.stderr)[-800:])
        elif lang == "usda":
            layer = Sdf.Layer.CreateAnonymous(".usda")
            try:
                ok = layer.ImportFromString(code if code.startswith("#usda") else "#usda 1.0\n" + code)
            except Exception as e:  # parse errors raise Tf.ErrorException
                ok = False
                print(cid, e)
            if not ok:
                print(cid, "USDA PARSE FAIL")
            elif verbose:
                print(cid, "OK (parsed)")
        else:
            ok = True  # shell snippets are documentation only and are not executed
        fail += not ok
    print(f"{len(items)} examples {counts}, {fail} failures")
    return 1 if fail else 0


if __name__ == "__main__":
    sys.exit(main())
