#!/usr/bin/env python3
"""Validate SSS Robotics Academy content JSON files.

Usage:  python3 content/tools/validate_content.py [content_dir]

Checks (standard library only):
  * required fields and allowed values
  * unique ids; every cross-reference (lesson/objective/source/question) resolves
  * exactly one correct option per question and 'answer' matches it
  * question counts per domain/objective match curriculum targets
  * exact and near-duplicate question stems
  * disallowed claims (pass guarantees, "official NVIDIA training")
Exit code 0 = OK, 1 = errors found.
"""
import difflib
import json
import os
import re
import sys
from collections import Counter

DIFFICULTIES = {"Beginner", "Intermediate", "Advanced"}
BANNED = [r"guarantee[sd]? (a )?pass", r"합격(을)? 보장(합니다|됩니다)", r"official NVIDIA training", r"NVIDIA 공식 교육(입니다| 과정입니다)"]
NEAR_DUP_RATIO = 0.90


def load(d, name):
    with open(os.path.join(d, name), encoding="utf-8") as f:
        return json.load(f)


def main():
    d = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    cur, les, qs, src = (load(d, n) for n in ("curriculum.json", "lessons.json", "questions.json", "sources.json"))
    errors, warnings = [], []
    err = errors.append

    source_ids = [s["id"] for s in src["sources"]]
    for k, v in Counter(source_ids).items():
        if v > 1:
            err(f"duplicate source id {k}")
    for s in src["sources"]:
        if not s.get("url", "").startswith("https://"):
            err(f"source {s['id']} has no https url")
    source_ids = set(source_ids)

    objectives = {o["id"]: (dm["id"], o) for dm in cur["domains"] for o in dm["objectives"]}
    if sum(dm["weightPercent"] for dm in cur["domains"]) != 100:
        err("domain weights do not sum to 100")

    lessons = {l["id"]: l for l in les["lessons"]}
    if len(lessons) != len(les["lessons"]):
        err("duplicate lesson ids")
    for l in les["lessons"]:
        for f in ("title", "titleKo", "summaryEn", "explanationKo", "codeExamples", "sourceIds", "roboticsUseCaseKo"):
            if not l.get(f):
                err(f"{l['id']}: missing {f}")
        if l["difficulty"] not in DIFFICULTIES:
            err(f"{l['id']}: bad difficulty")
        for o in l["objectiveIds"]:
            if o not in objectives:
                err(f"{l['id']}: unknown objective {o}")
            elif objectives[o][0] != l["domainId"]:
                err(f"{l['id']}: objective {o} not in {l['domainId']}")
        for s in l["sourceIds"]:
            if s not in source_ids:
                err(f"{l['id']}: unknown source {s}")
    for m in cur["modules"]:
        for lid in m["lessonIds"]:
            if lid not in lessons:
                err(f"module {m['id']}: unknown lesson {lid}")

    qids = [q["id"] for q in qs["questions"]]
    for k, v in Counter(qids).items():
        if v > 1:
            err(f"duplicate question id {k}")
    qset = set(qids)
    per_obj, per_dom = Counter(), Counter()
    for q in qs["questions"]:
        i = q["id"]
        if q["difficulty"] not in DIFFICULTIES:
            err(f"{i}: bad difficulty")
        if q["objectiveId"] not in objectives:
            err(f"{i}: unknown objective")
        elif objectives[q["objectiveId"]][0] != q["domainId"]:
            err(f"{i}: objective/domain mismatch")
        for lid in q["lessonIds"]:
            if lid not in lessons:
                err(f"{i}: unknown lesson {lid}")
            elif i not in lessons[lid]["questionIds"]:
                err(f"{i}: not listed in {lid}.questionIds")
        for s in q["sourceIds"]:
            if s not in source_ids:
                err(f"{i}: unknown source {s}")
        opts = q["options"]
        if len(opts) != 4 or [o["id"] for o in opts] != ["A", "B", "C", "D"]:
            err(f"{i}: options must be A-D")
        correct = [o["id"] for o in opts if o["correct"]]
        if len(correct) != 1 or correct[0] != q["answer"]:
            err(f"{i}: answer mismatch {correct} vs {q['answer']}")
        texts = [o["text"].strip().lower() for o in opts]
        if len(set(texts)) != 4:
            err(f"{i}: duplicate option texts")
        for o in opts:
            if not o.get("explanationKo"):
                err(f"{i}: option {o['id']} missing explanationKo")
        if not q.get("explanationKo"):
            err(f"{i}: missing explanationKo")
        per_obj[q["objectiveId"]] += 1
        per_dom[q["domainId"]] += 1

    for l in les["lessons"]:
        for qid in l["questionIds"]:
            if qid not in qset:
                err(f"{l['id']}: unknown question {qid}")

    for dm in cur["domains"]:
        if per_dom[dm["id"]] != dm["targetQuestionCount"]:
            err(f"{dm['id']}: {per_dom[dm['id']]} questions, target {dm['targetQuestionCount']}")
        for o in dm["objectives"]:
            if per_obj[o["id"]] != o["targetQuestionCount"]:
                err(f"objective {o['id']}: {per_obj[o['id']]} questions, target {o['targetQuestionCount']}")

    # duplicates: exact stem+code, then near-duplicate stems (excluding code-reading prompts)
    seen = {}
    for q in qs["questions"]:
        key = (q["stem"].strip().lower(), (q.get("code") or {}).get("source", ""))
        if key in seen:
            err(f"{q['id']}: duplicate of {seen[key]}")
        seen[key] = q["id"]
    stems = [(q["id"], re.sub(r"\W+", " ", q["stem"].lower()).strip()) for q in qs["questions"] if not q.get("code")]
    for a in range(len(stems)):
        for b in range(a + 1, len(stems)):
            r = difflib.SequenceMatcher(None, stems[a][1], stems[b][1]).ratio()
            if r >= NEAR_DUP_RATIO:
                warnings.append(f"near-duplicate stems {stems[a][0]} / {stems[b][0]} ({r:.2f})")

    blob = json.dumps([les, qs, cur], ensure_ascii=False)
    for pat in BANNED:
        for m in re.finditer(pat, blob, flags=re.I):
            ctx = blob[max(0, m.start() - 40): m.end() + 10]
            if "않" not in ctx and "not" not in ctx.lower():
                err(f"disallowed claim matched '{pat}': ...{ctx}...")

    diff = Counter(q["difficulty"] for q in qs["questions"])
    ans = Counter(q["answer"] for q in qs["questions"])
    print(f"lessons={len(lessons)} questions={len(qids)} sources={len(source_ids)}")
    print("per domain:", dict(sorted(per_dom.items())))
    print("difficulty:", dict(diff), "| answer letters:", dict(sorted(ans.items())))
    for w in warnings:
        print("WARN", w)
    for e in errors:
        print("ERROR", e)
    print("OK" if not errors else f"{len(errors)} error(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
