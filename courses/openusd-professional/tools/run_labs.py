#!/usr/bin/env python3
"""Run every labs/labNN-*/test_labNN.py in an isolated interpreter, store each output in
expected_output.txt and write labs/verification-log.json. Usage: python3 tools/run_labs.py"""
import datetime, glob, json, os, platform, subprocess, sys

COURSE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LABS = os.path.join(COURSE, "labs")


def main():
    from pxr import Usd
    usd = ".".join(map(str, Usd.GetVersion()))
    results, failed = [], 0
    for test in sorted(glob.glob(os.path.join(LABS, "lab*", "test_lab*.py"))):
        lab_id = "LAB" + os.path.basename(test)[8:10]
        p = subprocess.run([sys.executable, "-I", test], capture_output=True, text=True, timeout=300)
        ok = p.returncode == 0 and f"{lab_id} OK" in p.stdout
        failed += not ok
        with open(os.path.join(os.path.dirname(test), "expected_output.txt"), "w", encoding="utf-8") as f:
            f.write(p.stdout)
        results.append({"id": lab_id, "test": os.path.relpath(test, COURSE), "status": "verified" if ok else "failed",
                        "stdoutLines": len(p.stdout.splitlines()), **({} if ok else {"stderr": p.stderr[-800:]})})
        print(("PASS " if ok else "FAIL ") + os.path.relpath(test, COURSE))
    log = {"runAt": "2026-12-10", "python": platform.python_version(), "usdCoreVersion": usd, "results": results}
    with open(os.path.join(LABS, "verification-log.json"), "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2); f.write("\n")
    print(f"{len(results) - failed}/{len(results)} labs passed (USD {usd})")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
