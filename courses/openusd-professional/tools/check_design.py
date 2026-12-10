#!/usr/bin/env python3
"""Consistency checks for curriculum.draft.json.
- every study-guide task (55) is covered by at least one lesson
- domain weights sum to 100; question/mock targets match the totals
- every associateLessonId exists in the Associate course (content/lessons.json on
  origin/feature/openusd-content, read via git; or pass --associate PATH)
- every exampleId has a file and a 'verified' entry in examples/verification-log.json
Usage: python3 tools/check_design.py [--associate path/to/lessons.json]"""
import json, pathlib, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent.parent

def associate_ids(argv):
    if "--associate" in argv:
        data = json.loads(pathlib.Path(argv[argv.index("--associate") + 1]).read_text())
    else:
        raw = subprocess.run(["git", "show", "origin/feature/openusd-content:content/lessons.json"],
                             cwd=HERE, capture_output=True, text=True, check=True).stdout
        data = json.loads(raw)
    return {l["id"] for l in data["lessons"]}

def main(argv):
    d = json.loads((HERE / "curriculum.draft.json").read_text())
    errs = []
    tasks = {t["id"]: t for t in d["tasks"]}
    if len(tasks) != 55: errs.append(f"expected 55 tasks, got {len(tasks)}")
    if sum(x["weightPercent"] for x in d["domains"]) != 100: errs.append("weights != 100")
    if sum(x["targetQuestionCount"] for x in d["domains"]) != d["questionBankPlan"]["total"]:
        errs.append("question targets do not sum to total")
    if sum(x["mockExamQuestionsPerForm"] for x in d["domains"]) != d["mockExamPlan"]["questionsPerForm"]:
        errs.append("mock targets do not sum to form size")
    covered = {t for l in d["lessons"] for t in l["taskIds"]}
    for t in tasks:
        if t not in covered: errs.append(f"task {t} not covered by any lesson")
    for t in covered - set(tasks): errs.append(f"unknown task id {t}")
    lesson_ids = {l["id"] for l in d["lessons"]}
    for m in d["modules"]:
        for lid in m["lessonIds"]:
            if lid not in lesson_ids: errs.append(f"module {m['id']} lists unknown lesson {lid}")
    assoc = associate_ids(argv)
    used = {a for l in d["lessons"] for a in l["associateLessonIds"]}
    for a in used - assoc: errs.append(f"unknown Associate lesson id {a}")
    log = json.loads((HERE / "examples" / "verification-log.json").read_text())
    status = {r["id"]: r["status"] for r in log["results"]}
    ex_used = {e for l in d["lessons"] for e in l["exampleIds"]} | {e for p in d["projects"] for e in p["exampleIds"]}
    for e in sorted(ex_used):
        if not list((HERE / "examples").glob(f"ex{e[2:]}_*.py")): errs.append(f"{e}: file missing")
        if status.get(e) != "verified": errs.append(f"{e}: not verified ({status.get(e)})")
    print(f"tasks {len(tasks)} (covered {len(covered & set(tasks))}), lessons {len(lesson_ids)}, "
          f"Associate lessons referenced {len(used)}/{len(assoc)}, examples {len(ex_used)}")
    print(f"Associate lessons not referenced: {sorted(assoc - used) or 'none'}")
    for e in errs: print("ERROR:", e)
    print("OK" if not errs else f"{len(errs)} error(s)")
    return 1 if errs else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv))
