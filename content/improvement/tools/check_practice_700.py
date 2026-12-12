#!/usr/bin/env python3
"""Check the practice-700 pack (content/improvement/practice-700/, 연습 문제 확장 700문항, 6차 개발)
and the 15 repeat-learning mock sets (review-sets.json).

Usage:  python3 content/improvement/tools/check_practice_700.py [repo_root]

1. Schema: merges v2 practice (200) + extra (100) + practice-700 + mock (550) into a temp content/ copy
   (lesson links and target counts adjusted) and runs content/tools/validate_content.py and
   run_code_examples.py on it (code questions: printed output = correct option).
2. Writing rules: check_v2.question_rules (Korean explanation for every option, [정답]/[오답] prefixes,
   banned words, length bias, ...), plus the 'practice-700' tag.
3. IDs and balance: 700 questions, domains D1 190 / D2 180 / D3 165 / D4 165, per-objective allocation,
   IDs continue after practice-extra per domain without gaps or reuse, difficulty within 3 points of
   40/40/20 (700 and the whole 1,000 bank), each answer letter 20-30 %.
4. Duplicates: no practice-700 question is a near-duplicate (stem or stem+answer ratio >= 0.72) of any other
   of the 1,550 unique questions (practice 1,000 + mock 550).
5. Teaching evidence: every question's concept is found in the v2 lesson it links to (100 % 충분).
6. Repeat-learning mock sets: 15 sets A-O x 55, only practice-bank IDs (never mock IDs); A-E identical to the
   app's fixedMockForms on origin/main; F-O disjoint, D1 5/7/3, D2 4/7/3, D3 4/7/2, D4 4/6/3, all 30 objectives,
   each answer letter 20-30 %.
7. Totals: practice 1,000 + mock 550 = 1,550 unique IDs.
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

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from check_v2 import question_rules  # noqa: E402
from check_mock import norm, SIM  # noqa: E402

WANT = {"D1": 190, "D2": 180, "D3": 165, "D4": 165}
WANT_OBJ = {**{f"1.{i}": 27 for i in range(1, 7)}, "1.7": 28,
            **{f"2.{i}": 26 for i in (1, 2, 3, 4, 6)}, "2.5": 25, "2.7": 25,
            **{f"3.{i}": 21 for i in range(1, 6)}, **{f"3.{i}": 20 for i in range(6, 9)},
            **{f"4.{i}": 21 for i in range(1, 6)}, **{f"4.{i}": 20 for i in range(6, 9)}}
QUOTA = {"D1": [5, 7, 3], "D2": [4, 7, 3], "D3": [4, 7, 2], "D4": [4, 6, 3]}
LV = ["Beginner", "Intermediate", "Advanced"]


def load(path, key="questions"):
    d = json.load(open(path, encoding="utf-8"))
    return d[key] if isinstance(d, dict) else d


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", ".."))
    cdir = os.path.join(root, "content")
    imp = os.path.join(cdir, "improvement")
    vdir, pdir = os.path.join(imp, "v2"), os.path.join(imp, "practice-700")
    p700 = load(os.path.join(pdir, "questions.p700.json"))
    extra = load(os.path.join(imp, "practice-extra", "questions.extra.json"))
    mock = load(os.path.join(imp, "mock", "questions.mock.json"))
    prac = json.load(open(os.path.join(vdir, "questions.json"), encoding="utf-8"))
    v2 = prac["questions"]
    les = json.load(open(os.path.join(vdir, "lessons.json"), encoding="utf-8"))
    cur = json.load(open(os.path.join(cdir, "curriculum.json"), encoding="utf-8"))
    practice = v2 + extra + p700
    errors = []

    # 1. schema on a merged temp pack
    with tempfile.TemporaryDirectory() as tmp:
        merged = os.path.join(tmp, "content")
        shutil.copytree(cdir, merged, ignore=shutil.ignore_patterns("improvement"))
        lmap = {l["id"]: l for l in les["lessons"]}
        for q in extra + p700 + mock:
            lmap[q["lessonIds"][0]]["questionIds"].append(q["id"])
        allq = practice + mock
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
            print(f"{tool} on practice 1,000 + mock 550: {last}")
            if r.returncode != 0:
                errors.append(f"{tool} failed:\n" + r.stdout[-3000:] + r.stderr[-2000:])

    # 2. writing rules
    for q in p700:
        question_rules(q, errors)
        if "practice-700" not in q["tags"]:
            errors.append(f"{q['id']}: missing 'practice-700' tag")

    # 3. IDs and balance
    old = {q["id"] for q in v2 + extra + mock}
    last = Counter()
    for q in v2 + extra:
        last[q["domainId"]] = max(last[q["domainId"]], int(q["id"][-3:]))
    for d, n in WANT.items():
        ids = [q["id"] for q in p700 if q["domainId"] == d]
        want = [f"Q-{d}-{last[d] + k:03d}" for k in range(1, n + 1)]
        if ids != want:
            errors.append(f"{d}: IDs {ids[:1]}..{ids[-1:]} ({len(ids)}), want {want[0]}..{want[-1]} ({n})")
    for q in p700:
        if q["id"] in old:
            errors.append(f"{q['id']}: reuses an existing ID")
    oc = Counter(q["objectiveId"] for q in p700)
    for o, n in WANT_OBJ.items():
        if oc[o] != n:
            errors.append(f"objective {o}: {oc[o]} questions, want {n}")
    for label, qs in (("practice-700", p700), ("practice 1,000", practice)):
        dif = Counter(q["difficulty"] for q in qs)
        for lv, target in zip(LV, (40, 40, 20)):
            pct = 100 * dif[lv] / len(qs)
            if abs(pct - target) > 3:
                errors.append(f"{label}: {lv} {pct:.1f} %, want {target} +/- 3")
        print(f"{label}: {len(qs)} questions, difficulty " + ", ".join(
            f"{lv} {dif[lv]} ({100 * dif[lv] / len(qs):.1f} %)" for lv in LV))
    letters = Counter(q["answer"] for q in p700)
    for L in "ABCD":
        if not 0.20 <= letters[L] / len(p700) <= 0.30:
            errors.append(f"answer letter {L} {letters[L]}/{len(p700)} outside 20-30 %")
    print(f"practice-700: domains {dict(sorted(Counter(q['domainId'] for q in p700).items()))}, "
          f"letters {dict(sorted(letters.items()))}, code {sum(bool(q.get('code')) for q in p700)}, "
          f"skills {dict(Counter(t for q in p700 for t in q['tags'] if t.startswith('skill:')))}")

    # 4. near-duplicates against all 1,550 unique questions
    def key(q):
        stem = q["stem"] + (" " + q["code"]["source"] if q.get("code") else "")
        return norm(stem), norm(stem + " " + next(o["text"] for o in q["options"] if o["correct"]))
    pool = [(q["id"],) + key(q) for q in practice + mock]
    order = {q["id"]: i for i, q in enumerate(p700)}
    worst, compared = [], 0
    for q in p700:
        st, sc = key(q)
        m1, m2 = difflib.SequenceMatcher(autojunk=False), difflib.SequenceMatcher(autojunk=False)
        m1.set_seq2(st)
        m2.set_seq2(sc)
        best = (0.0, "")
        for pid, pst, psc in pool:
            if pid == q["id"] or (pid in order and order[pid] < order[q["id"]]):
                continue
            compared += 1
            rs = []
            for m, a in ((m1, pst), (m2, psc)):
                m.set_seq1(a)
                rs.append(m.ratio() if m.real_quick_ratio() >= SIM and m.quick_ratio() >= SIM else 0.0)
            r = max(rs)
            if r > best[0]:
                best = (r, pid)
            if r >= SIM:
                errors.append(f"{q['id']}: near-duplicate of {pid} ({r:.2f})")
        worst.append((best[0], q["id"], best[1]))
    worst.sort(reverse=True)
    print(f"duplicates: {compared} pairs against {len(pool)} questions (threshold {SIM}), closest pairs: "
          + ", ".join(f"{a}~{b} {r:.2f}" for r, a, b in worst[:5] if r))

    # 5. teaching evidence
    spec = os.path.join(pdir, "coverage", "p700-coverage-spec.json")
    if set(json.load(open(spec, encoding="utf-8"))) != {q["id"] for q in p700}:
        errors.append("p700-coverage-spec.json does not list exactly the practice-700 questions")
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copy(os.path.join(vdir, "lessons.json"), os.path.join(tmp, "lessons.json"))
        with open(os.path.join(tmp, "questions.json"), "w", encoding="utf-8") as f:
            json.dump({"questions": p700}, f, ensure_ascii=False)
        r = subprocess.run([sys.executable, os.path.join(HERE, "coverage_check.py"), tmp, f"--spec={spec}"],
                           capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[0] if r.stdout.strip() else r.stderr[-300:])
    if r.returncode != 0:
        errors.append("practice-700 teaching coverage is not 100 % 충분:\n" + r.stdout[-2000:] + r.stderr[-1000:])

    # 6. repeat-learning mock sets
    bank = {q["id"]: q for q in practice}
    mock_ids = {q["id"] for q in mock}
    sets = load(os.path.join(pdir, "review-sets.json"), "sets")
    if [s["id"] for s in sets] != list("ABCDEFGHIJKLMNO"):
        errors.append("review-sets.json must define sets A-O in order")
    legacy = None
    try:
        html = subprocess.run(["git", "-C", root, "show", "origin/main:index.html"], capture_output=True,
                              text=True, check=True).stdout
        legacy = json.loads(re.search(r"const fixedMockForms=(\{.*?\});", html).group(1))
    except Exception as e:  # noqa: BLE001
        print(f"note: could not read fixedMockForms from origin/main ({type(e).__name__}); A-E identity not checked")
    seen_new = set()
    objectives = set(WANT_OBJ)
    for s in sets:
        ids = s["questionIds"]
        if len(ids) != 55 or len(set(ids)) != 55 or s.get("questionCount") != 55:
            errors.append(f"review set {s['id']}: needs 55 distinct questions")
        if any(i in mock_ids for i in ids):
            errors.append(f"review set {s['id']}: uses dedicated mock questions")
        if any(i not in bank for i in ids):
            errors.append(f"review set {s['id']}: unknown IDs {[i for i in ids if i not in bank][:3]}")
            continue
        if s["id"] in "ABCDE":
            if legacy is not None and legacy.get(s["id"]) != ids:
                errors.append(f"review set {s['id']}: differs from the app's existing set")
            continue
        if seen_new & set(ids):
            errors.append(f"review set {s['id']}: overlaps an earlier new set")
        seen_new |= set(ids)
        for d, qn in QUOTA.items():
            got = [sum(bank[i]["domainId"] == d and bank[i]["difficulty"] == lv for i in ids) for lv in LV]
            if got != qn:
                errors.append(f"review set {s['id']}: {d} difficulty {got}, want {qn}")
        if {bank[i]["objectiveId"] for i in ids} != objectives:
            errors.append(f"review set {s['id']}: does not cover all 30 objectives")
        lc = Counter(bank[i]["answer"] for i in ids)
        if not all(11 <= lc[L] <= 17 for L in "ABCD"):
            errors.append(f"review set {s['id']}: answer letters {dict(lc)} outside 20-30 %")
    print(f"review sets: {len(sets)} (A-E existing{' = origin/main' if legacy else ''}, F-O new), "
          f"F-O distinct questions {len(seen_new)}, from practice-700 "
          f"{sum('practice-700' in bank[i]['tags'] for i in seen_new if i in bank)}")

    # 7. totals
    uniq = {q["id"] for q in practice} | mock_ids
    if len(practice) != 1000 or len(mock) != 550 or len(uniq) != 1550:
        errors.append(f"totals: practice {len(practice)}, mock {len(mock)}, unique {len(uniq)}; want 1000/550/1550")
    print(f"totals: practice {len(practice)} + mock {len(mock)} = unique {len(uniq)}")

    if errors:
        print("\n".join("ERROR " + e for e in errors[:80]))
        print(f"{len(errors)} error(s)")
        sys.exit(1)
    print(f"practice-700: {len(p700)} questions + 15 review sets OK")


if __name__ == "__main__":
    main()
