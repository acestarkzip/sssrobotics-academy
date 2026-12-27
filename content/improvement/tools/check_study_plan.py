#!/usr/bin/env python3
"""Check content/improvement/study-plan (3차 업무 4).

1. study-plans.json: every plan teaches all 30 lessons exactly once, in an order that respects
   prerequisiteLessonIds; practice counts match the v2 pack; mock sets exist and are not reused in a plan;
   mock exams come only after the last lesson.
2. STUDY_PLAN.md: no internal IDs or JSON field names in learner text, no pass-guarantee wording,
   every lesson title appears in every plan section.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_pilot import INTERNAL  # noqa: E402

root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
imp = os.path.join(root, "content", "improvement")
les = {l["id"]: l for l in json.load(open(os.path.join(imp, "v2", "lessons.json"), encoding="utf-8"))["lessons"]}
qs = json.load(open(os.path.join(imp, "v2", "questions.json"), encoding="utf-8"))["questions"]
nq = {lid: sum(1 for q in qs if q["lessonIds"][0] == lid) for lid in les}
mocks = {m["id"] for m in json.load(open(os.path.join(imp, "mock", "mock-sets.json"), encoding="utf-8"))["sets"]}
data = json.load(open(os.path.join(imp, "study-plan", "study-plans.json"), encoding="utf-8"))
md = open(os.path.join(imp, "study-plan", "STUDY_PLAN.md"), encoding="utf-8").read()
errors = []

for pid, p in data["plans"].items():
    seen, used_mocks, last_lesson_day = {}, [], 0
    for d in p["days"]:
        for it in d["items"]:
            if it["kind"] == "lesson":
                lid = it["lessonId"]
                if lid in seen:
                    errors.append(f"{pid}: {lid} taught twice")
                for pre in les[lid].get("prerequisiteLessonIds", []):
                    if pre not in seen and pre != lid and not any(x["kind"] == "lesson" and x["lessonId"] == pre for x in d["items"]):
                        errors.append(f"{pid} day {d['day']}: {lid} before its prerequisite {pre}")
                seen[lid] = d["day"]
                last_lesson_day = d["day"]
            elif it["kind"] == "practice" and it["questions"] != nq[it["lessonId"]]:
                errors.append(f"{pid}: practice count for {it['lessonId']} is {it['questions']}, pack has {nq[it['lessonId']]}")
            elif it["kind"] == "mock":
                if it["mockSetId"] not in mocks:
                    errors.append(f"{pid}: unknown mock set {it['mockSetId']}")
                if it["mockSetId"] in used_mocks:
                    errors.append(f"{pid}: mock set {it['mockSetId']} used twice")
                used_mocks.append(it["mockSetId"])
                if d["day"] <= last_lesson_day:
                    errors.append(f"{pid}: mock exam on day {d['day']} before the last lesson")
        if d["minutes"] != sum(it["minutes"] for it in d["items"]):
            errors.append(f"{pid} day {d['day']}: minutes do not add up")
    missing = set(les) - set(seen)
    if missing:
        errors.append(f"{pid}: lessons not in plan: {sorted(missing)}")
    sec = md.split(f'<a id="{pid}"></a>', 1)[1].split("\n---\n", 1)[0]
    for lid in les:
        if f"「{les[lid]['titleKo']}」" not in sec:
            errors.append(f"{pid}: lesson title missing in STUDY_PLAN.md: {les[lid]['titleKo']}")
    print(f"{pid}: {len(p['days'])} days, {len(seen)} lessons, mock {used_mocks}, max day {max(d['minutes'] for d in p['days'])} min")

m = INTERNAL.search(md) or re.search(r"\bQM-\d\d-\d{3}\b|\bstemKo\b|\bobjectiveId\b|\bestimatedMinutes\b|\bTASK \d", md)
if m:
    errors.append(f"STUDY_PLAN.md: internal reference '{m.group(0)}'")
m = re.search(r"합격\S{0,2} ?보장(?!하지)|반드시 합격|guarantee", md)
if m:
    errors.append(f"STUDY_PLAN.md: pass-guarantee wording '{m.group(0)}'")
if errors:
    print("\n".join("ERROR " + e for e in errors))
    sys.exit(1)
print("study plan OK")
