#!/usr/bin/env python3
"""Check the mock-exam pilot (content/improvement/mock/).

Usage:  python3 content/improvement/tools/check_mock.py [repo_root]

1. Schema: merges the mock questions into a temp copy of the v2 pack (lesson links and target counts
   adjusted) and runs content/tools/validate_content.py and run_code_examples.py on it.
2. Writing rules: the same rules as check_v2.py (option prefixes, 45+ chars per option explanation,
   overall explanation parts, no internal IDs, correct option not clearly longest in EN or KO, skill tag).
3. Set composition: per set 55 questions, domains 15/14/13/13, difficulty per domain equal to the
   app's mock quota (D1 5/7/3, D2 4/7/3, D3 4/7/2, D4 4/6/3), every objective at least once, each answer
   letter 20-30 %, no question in two sets.
4. Separation: no mock question is a near-duplicate of a practice question or of another mock question
   (stem similarity >= 0.72, or stem+correct-option similarity >= 0.72, difflib ratio on normalized text).
Standard library only. Exit code 0 = all checks pass.
"""
import difflib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_v2 import question_rules  # noqa: E402

QUOTA = {"D1": (5, 7, 3), "D2": (4, 7, 3), "D3": (4, 7, 2), "D4": (4, 6, 3)}
LEVELS = ("Beginner", "Intermediate", "Advanced")
SIM = 0.72


def norm(s):
    return re.sub(r"[^a-z0-9 ]+", " ", s.lower()).split()


def ratio(a, b):
    return difflib.SequenceMatcher(None, norm(a), norm(b), autojunk=False).ratio()


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else
                           os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
    cdir = os.path.join(root, "content")
    vdir = os.path.join(cdir, "improvement", "v2")
    mdir = os.path.join(cdir, "improvement", "mock")
    mock = json.load(open(os.path.join(mdir, "questions.mock.json"), encoding="utf-8"))["questions"]
    sets = json.load(open(os.path.join(mdir, "mock-sets.json"), encoding="utf-8"))["sets"]
    prac = json.load(open(os.path.join(vdir, "questions.json"), encoding="utf-8"))
    les = json.load(open(os.path.join(vdir, "lessons.json"), encoding="utf-8"))
    cur = json.load(open(os.path.join(cdir, "curriculum.json"), encoding="utf-8"))
    errors = []

    # 1. schema on a merged temp pack
    with tempfile.TemporaryDirectory() as tmp:
        merged = os.path.join(tmp, "content")
        shutil.copytree(cdir, merged, ignore=shutil.ignore_patterns("improvement"))
        lmap = {l["id"]: l for l in les["lessons"]}
        for q in mock:
            lmap[q["lessonIds"][0]]["questionIds"].append(q["id"])
        allq = prac["questions"] + mock
        dc, oc = Counter(q["domainId"] for q in allq), Counter(q["objectiveId"] for q in allq)
        for dm in cur["domains"]:
            dm["targetQuestionCount"] = dc[dm["id"]]
            for o in dm["objectives"]:
                o["targetQuestionCount"] = oc[o["id"]]
        for name, data in (("lessons.json", les), ("questions.json", dict(prac, questions=allq)), ("curriculum.json", cur)):
            with open(os.path.join(merged, name), "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False)
        for tool in ("validate_content.py", "run_code_examples.py"):
            r = subprocess.run([sys.executable, os.path.join(cdir, "tools", tool), merged], capture_output=True, text=True)
            last = r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr.strip()[-200:]
            print(f"{tool} on practice+mock: {last}")
            if r.returncode != 0:
                errors.append(f"{tool} failed:\n" + r.stdout[-3000:] + r.stderr[-2000:])

    # 2. writing rules
    for q in mock:
        question_rules(q, errors)
        if "mock" not in q["tags"]:
            errors.append(f"{q['id']}: missing 'mock' tag")

    # 3. set composition
    byid = {q["id"]: q for q in mock}
    objectives = {o["id"]: dm["id"] for dm in cur["domains"] for o in dm["objectives"]}
    seen = Counter()
    for s in sets:
        qs = [byid[i] for i in s["questionIds"]]
        seen.update(s["questionIds"])
        if len(qs) != cur["mockExam"]["questionCount"]:
            errors.append(f"{s['id']}: {len(qs)} questions")
        for d, want in cur["mockExam"]["domainQuestionCounts"].items():
            got = tuple(sum(q["domainId"] == d and q["difficulty"] == lv for q in qs) for lv in LEVELS)
            if sum(got) != want or got != QUOTA[d]:
                errors.append(f"{s['id']} {d}: difficulty {got}, want {QUOTA[d]} (total {want})")
        missing = sorted(set(objectives) - {q["objectiveId"] for q in qs})
        if missing:
            errors.append(f"{s['id']}: objectives not covered {missing}")
        letters = Counter(q["answer"] for q in qs)
        for L in "ABCD":
            if not 0.20 <= letters[L] / len(qs) <= 0.30:
                errors.append(f"{s['id']}: answer letter {L} {letters[L]}/{len(qs)} outside 20-30 %")
        print(f"{s['id']}: {len(qs)} questions, domains {dict(sorted(Counter(q['domainId'] for q in qs).items()))}, "
              f"difficulty {[sum(q['difficulty'] == lv for q in qs) for lv in LEVELS]}, letters {dict(sorted(letters.items()))}")
    for i, n in seen.items():
        if n > 1:
            errors.append(f"{i}: in {n} sets")
    if set(seen) != set(byid):
        errors.append(f"questions outside any set: {sorted(set(byid) - set(seen))}")

    # 4. near-duplicates
    def key(q):
        stem = q["stem"] + (" " + q["code"]["source"] if q.get("code") else "")
        return stem, stem + " " + next(o["text"] for o in q["options"] if o["correct"])
    pool = [(q["id"],) + key(q) for q in prac["questions"]] + [(q["id"],) + key(q) for q in mock]
    worst = []
    for q in mock:
        st, sc = key(q)
        for pid, pst, psc in pool:
            if pid == q["id"] or (pid.startswith("QM-") and pid < q["id"]):
                continue
            r1, r2 = ratio(st, pst), ratio(sc, psc)
            worst.append((max(r1, r2), q["id"], pid))
            if r1 >= SIM or r2 >= SIM:
                errors.append(f"{q['id']}: near-duplicate of {pid} (stem {r1:.2f}, stem+answer {r2:.2f})")
    worst.sort(reverse=True)
    print("closest pairs: " + ", ".join(f"{a}~{b} {r:.2f}" for r, a, b in worst[:5]))

    # teaching evidence: every mock question's concept must be taught in the v2 lesson it links to (3차 업무 6)
    spec = os.path.join(mdir, "coverage", "mock-coverage-spec.json")
    if set(json.load(open(spec, encoding="utf-8"))) != {q["id"] for q in mock}:
        errors.append("mock-coverage-spec.json does not list exactly the mock questions")
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copy(os.path.join(vdir, "lessons.json"), os.path.join(tmp, "lessons.json"))
        with open(os.path.join(tmp, "questions.json"), "w", encoding="utf-8") as f:
            json.dump({"questions": mock}, f, ensure_ascii=False)
        r = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "coverage_check.py"),
                            tmp, f"--spec={spec}"], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[0] if r.stdout.strip() else r.stderr[-300:])
    if r.returncode != 0:
        errors.append("mock teaching coverage is not 100 % 충분:\n" + r.stdout[-2000:] + r.stderr[-1000:])

    if errors:
        print("\n".join("ERROR " + e for e in errors))
        sys.exit(1)
    print(f"mock: {len(mock)} questions in {len(sets)} sets OK")


if __name__ == "__main__":
    main()
