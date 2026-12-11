#!/usr/bin/env python3
"""Check the full Associate v2 drop-in pack (content/improvement/v2/).

Usage:  python3 content/improvement/tools/check_v2.py [repo_root]

1. Drop-in check: copies content/ to a temp dir, replaces lessons.json/questions.json with the v2 pack,
   checks that IDs, counts, domain/objective/lesson links and schema fields did not drift, then runs
   content/tools/validate_content.py and content/tools/run_code_examples.py on the merged pack.
2. Teaching coverage: coverage_check.py on the v2 pack must report 200/200 충분.
3. Writing rules (AUDIT_REPORT.md section 6) on every question tagged "v2" or "pilot-v2":
   option prefixes and length, overall explanation parts, no internal IDs, length bias (110 %), skill tag,
   and answer-letter balance over the rewritten set (each letter within 20-30 %).
Standard library only. Exit code 0 = all checks pass.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_pilot import INTERNAL, OPT_PREFIX, X_PARTS  # noqa: E402


def question_rules(q, errors):
    i = q["id"]
    texts = [q["stemKo"], q["explanationKo"]] + [o["textKo"] + " " + o["explanationKo"] for o in q["options"]]
    for t in texts:
        m = INTERNAL.search(t)
        if m:
            errors.append(f"{i}: internal reference in learner text: '{m.group(0)}'")
    for o in q["options"]:
        if not OPT_PREFIX.match(o["explanationKo"]):
            errors.append(f"{i}{o['id']}: option explanation must start with [정답] or [오답 · 함정: ...]")
        elif o["explanationKo"].startswith("[정답]") != o["correct"]:
            errors.append(f"{i}{o['id']}: [정답]/[오답] label does not match 'correct'")
        if len(o["explanationKo"]) < 45:
            errors.append(f"{i}{o['id']}: option explanation shorter than 45 chars")
    for part in X_PARTS:
        if part not in q["explanationKo"]:
            errors.append(f"{i}: overall explanation missing '{part.strip()}'")
    if not q["explanationKo"].startswith(f"정답: {q['answer']}."):
        errors.append(f"{i}: overall explanation does not start with the answer letter")
    for lang, key in (("en", "text"), ("ko", "textKo")):
        right = max(len(o[key]) for o in q["options"] if o["correct"])
        wrong = max(len(o[key]) for o in q["options"] if not o["correct"])
        if right > 1.10 * wrong:
            errors.append(f"{i}: correct option clearly longest [{lang}] ({right} vs {wrong})")
    if not any(t.startswith("skill:") for t in q.get("tags", [])):
        errors.append(f"{i}: missing skill tag")


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else
                           os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
    cdir = os.path.join(root, "content")
    vdir = os.path.join(cdir, "improvement", "v2")
    errors = []
    with tempfile.TemporaryDirectory() as tmp:
        merged = os.path.join(tmp, "content")
        shutil.copytree(cdir, merged, ignore=shutil.ignore_patterns("improvement"))
        for name, key in (("lessons.json", "lessons"), ("questions.json", "questions")):
            base = json.load(open(os.path.join(cdir, name), encoding="utf-8"))
            new = json.load(open(os.path.join(vdir, name), encoding="utf-8"))
            b = {x["id"]: x for x in base[key]}
            n = {x["id"]: x for x in new[key]}
            if list(b) != list(n):
                errors.append(f"{name}: ID list or order changed")
            for k, old in b.items():
                rec = n.get(k)
                if rec is None:
                    continue
                if set(old) - set(rec):
                    errors.append(f"{k}: drops fields {sorted(set(old) - set(rec))}")
                if set(rec) - set(old) - {"tags"}:
                    errors.append(f"{k}: adds fields {sorted(set(rec) - set(old))} (schema change)")
                for f in ("domainId", "objectiveId", "objectiveIds", "difficulty", "order", "sourceIds"):
                    if f in old and old[f] != rec[f]:
                        errors.append(f"{k}: changed {f}")
                if key == "questions" and old["lessonIds"][0] != rec["lessonIds"][0]:
                    errors.append(f"{k}: primary lesson changed")
            shutil.copy(os.path.join(vdir, name), os.path.join(merged, name))
        for tool in ("validate_content.py", "run_code_examples.py"):
            r = subprocess.run([sys.executable, os.path.join(cdir, "tools", tool), merged], capture_output=True, text=True)
            last = r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr.strip()[-200:]
            print(f"{tool} on v2 pack: {last}")
            if r.returncode != 0:
                errors.append(f"{tool} failed on v2 pack:\n" + r.stdout[-3000:] + r.stderr[-2000:])
    r = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "coverage_check.py"),
                        vdir], capture_output=True, text=True)
    print((r.stdout.strip().splitlines() or [""])[0])
    if "충분 200" not in r.stdout:
        errors.append("coverage is not 200/200 충분:\n" + r.stdout[-2000:] + r.stderr[-2000:])

    # beginner lesson structure (3차 업무): every lesson, not only the 3 pilot lessons
    les = json.load(open(os.path.join(vdir, "lessons.json"), encoding="utf-8"))["lessons"]
    # the 3 pilot lessons keep their reviewed text (SVG diagrams in pilot-manifest.json); strict step rules apply to the rest
    pilot_ids = {l["id"] for l in json.load(open(os.path.join(cdir, "improvement", "pilot", "lessons.pilot.json"), encoding="utf-8"))["lessons"]}
    for l in les:
        strict = l["id"] not in pilot_ids
        e = l["explanationKo"]
        paras = e.split("\n\n")
        heads = [p.split("\n", 1)[0] for p in paras]
        if not heads[0].startswith("【이 레슨의 목표】") or not heads[1].startswith("【핵심 먼저") or not heads[2].startswith("【쉬운 비유"):
            errors.append(f"{l['id']}: explanationKo must open with 목표, 핵심, 비유")
        steps = [p for p in paras if re.match(r"^\d단계\. ", p)]
        if len(steps) < 4:
            errors.append(f"{l['id']}: fewer than 4 numbered 단계")
        for st in steps:
            body = st.split("\n", 1)[1] if "\n" in st else ""
            n = len(re.findall(r"[.?!](?=\s|$)", re.sub(r"\d\.\d|e\.g\.|\.usd[acz]?|\.png|\.\.\.", "", body)))
            if n > 4 and strict:
                errors.append(f"{l['id']}: step has {n} sentences (max 4): {st[:25]}...")
        for h in ("【그림으로 보기】", "【스스로 확인】", "【시험 영어】"):
            if h not in heads and (strict or h != "【그림으로 보기】"):
                errors.append(f"{l['id']}: missing {h}")
        for p in paras:
            if len(p) > 420 and not p.startswith("【그림으로 보기】"):
                errors.append(f"{l['id']}: paragraph over 420 chars: {p[:30]}...")
        m = INTERNAL.search(e)
        if m:
            errors.append(f"{l['id']}: internal reference in learner text: '{m.group(0)}'")
    print(f"lessons: {len(les)} checked for beginner structure ({len(les) - len(pilot_ids)} strict, {len(pilot_ids)} pilot)")

    qs = json.load(open(os.path.join(vdir, "questions.json"), encoding="utf-8"))["questions"]
    rewritten = [q for q in qs if {"v2", "pilot-v2"} & set(q.get("tags", []))]
    letters = Counter(q["answer"] for q in rewritten)
    for q in rewritten:
        question_rules(q, errors)
    if len(rewritten) >= 40:
        for L in "ABCD":
            share = letters[L] / len(rewritten)
            if not 0.20 <= share <= 0.30:
                errors.append(f"answer letter {L}: {letters[L]}/{len(rewritten)} ({share:.0%}) outside 20-30 %")
    print(f"v2: rewritten {len(rewritten)}/{len(qs)} questions, answer letters {dict(sorted(letters.items()))}")
    if errors:
        print("\n".join("ERROR " + e for e in errors))
        sys.exit(1)
    print("OK")


if __name__ == "__main__":
    main()
