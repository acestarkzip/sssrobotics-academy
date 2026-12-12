#!/usr/bin/env python3
"""Check the practice-extra pack (content/improvement/practice-extra/, 연습 문제 추가 100문항, 4차 개발).

Usage:  python3 content/improvement/tools/check_practice_extra.py [repo_root]

1. Schema: merges v2 practice (200) + extra + mock into a temp content/ copy (lesson links and target counts
   adjusted) and runs content/tools/validate_content.py and run_code_examples.py on it.
2. Writing rules: the same rules as check_v2.py / check_mock.py (check_v2.question_rules), plus the
   'practice-extra' tag.
3. IDs and balance: 100 questions, domains D1 27 / D2 26 / D3 24 / D4 23, IDs continue the v2 numbering
   per domain without gaps and without reusing an existing ID, every objective at least twice,
   each answer letter 20-30 %.
4. Duplicates: no extra question is a near-duplicate (stem or stem+answer ratio >= 0.72) of any of the
   200 practice questions, the 550 mock questions or another extra question.
5. Teaching evidence: every question's concept is found in the v2 lesson it links to (100 % 충분).
Standard library only. Exit code 0 = all checks pass.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check_v2 import question_rules  # noqa: E402
from check_mock import ratio, SIM  # noqa: E402

WANT = {"D1": 27, "D2": 26, "D3": 24, "D4": 23}


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", ".."))
    cdir = os.path.join(root, "content")
    vdir = os.path.join(cdir, "improvement", "v2")
    xdir = os.path.join(cdir, "improvement", "practice-extra")
    extra = json.load(open(os.path.join(xdir, "questions.extra.json"), encoding="utf-8"))["questions"]
    mock = json.load(open(os.path.join(cdir, "improvement", "mock", "questions.mock.json"), encoding="utf-8"))["questions"]
    prac = json.load(open(os.path.join(vdir, "questions.json"), encoding="utf-8"))
    les = json.load(open(os.path.join(vdir, "lessons.json"), encoding="utf-8"))
    cur = json.load(open(os.path.join(cdir, "curriculum.json"), encoding="utf-8"))
    errors = []

    # 1. schema on a merged temp pack
    with tempfile.TemporaryDirectory() as tmp:
        merged = os.path.join(tmp, "content")
        shutil.copytree(cdir, merged, ignore=shutil.ignore_patterns("improvement"))
        lmap = {l["id"]: l for l in les["lessons"]}
        for q in extra + mock:
            lmap[q["lessonIds"][0]]["questionIds"].append(q["id"])
        allq = prac["questions"] + extra + mock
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
            print(f"{tool} on practice+extra+mock: {last}")
            if r.returncode != 0:
                errors.append(f"{tool} failed:\n" + r.stdout[-3000:] + r.stderr[-2000:])

    # 2. writing rules
    for q in extra:
        question_rules(q, errors)
        if "practice-extra" not in q["tags"]:
            errors.append(f"{q['id']}: missing 'practice-extra' tag")

    # 3. IDs and balance
    old = {q["id"] for q in prac["questions"]} | {q["id"] for q in mock}
    last = Counter()
    for q in prac["questions"]:
        last[q["domainId"]] = max(last[q["domainId"]], int(q["id"][-3:]))
    for d, n in WANT.items():
        ids = [q["id"] for q in extra if q["domainId"] == d]
        want = [f"Q-{d}-{last[d] + k:03d}" for k in range(1, n + 1)]
        if ids != want:
            errors.append(f"{d}: IDs {ids[:1]}..{ids[-1:]} ({len(ids)}), want {want[0]}..{want[-1]} ({n})")
    for q in extra:
        if q["id"] in old:
            errors.append(f"{q['id']}: reuses an existing ID")
    objectives = [o["id"] for dm in cur["domains"] for o in dm["objectives"]]
    oc = Counter(q["objectiveId"] for q in extra)
    for o in objectives:
        if oc[o] < 2:
            errors.append(f"objective {o}: only {oc[o]} extra questions")
    letters = Counter(q["answer"] for q in extra)
    for L in "ABCD":
        if not 0.20 <= letters[L] / len(extra) <= 0.30:
            errors.append(f"answer letter {L} {letters[L]}/{len(extra)} outside 20-30 %")
    print(f"extra: {len(extra)} questions, domains {dict(sorted(Counter(q['domainId'] for q in extra).items()))}, "
          f"difficulty {dict(Counter(q['difficulty'] for q in extra))}, letters {dict(sorted(letters.items()))}, "
          f"code {sum(bool(q.get('code')) for q in extra)}")

    # 4. near-duplicates against all 750 existing questions and within the pack
    def key(q):
        stem = q["stem"] + (" " + q["code"]["source"] if q.get("code") else "")
        return stem, stem + " " + next(o["text"] for o in q["options"] if o["correct"])
    pool = [(q["id"],) + key(q) for q in prac["questions"] + mock + extra]
    worst = []
    for q in extra:
        st, sc = key(q)
        for pid, pst, psc in pool:
            if pid == q["id"] or (pid in {x["id"] for x in extra} and pid < q["id"]):
                continue
            r1, r2 = ratio(st, pst), ratio(sc, psc)
            worst.append((max(r1, r2), q["id"], pid))
            if r1 >= SIM or r2 >= SIM:
                errors.append(f"{q['id']}: near-duplicate of {pid} (stem {r1:.2f}, stem+answer {r2:.2f})")
    worst.sort(reverse=True)
    print(f"duplicates: compared against {len(pool) - 1} questions, closest pairs: "
          + ", ".join(f"{a}~{b} {r:.2f}" for r, a, b in worst[:5]))

    # 5. teaching evidence
    spec = os.path.join(xdir, "coverage", "extra-coverage-spec.json")
    if set(json.load(open(spec, encoding="utf-8"))) != {q["id"] for q in extra}:
        errors.append("extra-coverage-spec.json does not list exactly the extra questions")
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copy(os.path.join(vdir, "lessons.json"), os.path.join(tmp, "lessons.json"))
        with open(os.path.join(tmp, "questions.json"), "w", encoding="utf-8") as f:
            json.dump({"questions": extra}, f, ensure_ascii=False)
        r = subprocess.run([sys.executable, os.path.join(HERE, "coverage_check.py"), tmp, f"--spec={spec}"],
                           capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[0] if r.stdout.strip() else r.stderr[-300:])
    if r.returncode != 0:
        errors.append("extra teaching coverage is not 100 % 충분:\n" + r.stdout[-2000:] + r.stderr[-1000:])

    if errors:
        print("\n".join("ERROR " + e for e in errors[:80]))
        print(f"{len(errors)} error(s)")
        sys.exit(1)
    print(f"practice-extra: {len(extra)} questions OK")


if __name__ == "__main__":
    main()
