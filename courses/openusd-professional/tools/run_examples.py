#!/usr/bin/env python3
"""Run every examples/ex*.py in a fresh, isolated interpreter and write
examples/verification-log.json. Usage: python3 tools/run_examples.py"""
import datetime, json, pathlib, platform, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent.parent
EX = HERE / "examples"

def main():
    from pxr import Usd
    usd_version = ".".join(map(str, Usd.GetVersion()))
    results, failed = [], 0
    for f in sorted(EX.glob("ex*.py")):
        ex_id = "EX" + f.stem[2:4]
        p = subprocess.run([sys.executable, "-I", str(f)], capture_output=True, text=True, timeout=300)
        ok = p.returncode == 0 and f"{ex_id} OK" in p.stdout
        failed += not ok
        results.append({"id": ex_id, "file": f"examples/{f.name}", "status": "verified" if ok else "failed",
                        "stdout": p.stdout.strip().splitlines()[-2:], **({} if ok else {"stderr": p.stderr[-800:]})})
        print(("PASS " if ok else "FAIL ") + f.name)
    log = {"runAt": datetime.date.today().isoformat(), "python": platform.python_version(),
           "usdCoreVersion": usd_version, "results": results}
    (EX / "verification-log.json").write_text(json.dumps(log, ensure_ascii=False, indent=2) + "\n")
    print(f"{len(results) - failed}/{len(results)} passed (USD {usd_version})")
    return 1 if failed else 0

if __name__ == "__main__":
    sys.exit(main())
