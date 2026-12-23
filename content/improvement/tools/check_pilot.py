#!/usr/bin/env python3
"""Check the Associate pilot v2 pack.

Usage:  python3 content/improvement/tools/check_pilot.py [repo_root]

1. Drop-in check: copies content/ to a temp dir, swaps in the pilot lessons/questions by ID,
   and runs the existing content/tools/validate_content.py on the merged pack
   (same schema, same IDs, same counts, Korean coverage, glossary spellings, length bias).
2. Pilot writing rules (AUDIT_REPORT.md section 6) on the 20 questions and 3 lessons:
   - no internal IDs / field names / review notes in learner-facing text
   - every option explanation starts with [정답] or [오답 · 함정: ...] and is at least 45 characters
   - overall explanation has 정답 / 왜 그런가요 / 기억 팁 / 다시 볼 곳
   - correct option is never clearly the longest (EN and KO, > 110 % of the longest distractor)
   - answer letters balanced (each letter 4-6 of 20)
   - lessons: explanationKo opens with 목표 and 핵심, has numbered 단계, 스스로 확인; each paragraph <= 420 chars
   - every diagram listed in pilot-manifest.json exists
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

INTERNAL = re.compile(r"\b(?:L-D\d-\d\d|Q-D\d-\d{3}|CX-D\d-\d\d-[a-z]|TASK \d\d)\b|explanationKo|summaryKo|confusingTermsKo|"
                      r"실행 검증됨|가이드 오해 포인트|가이드 예시 그대로|가이드:")
OPT_PREFIX = re.compile(r"^\[(정답|오답 · 함정: [^\]]+)\] ")
X_PARTS = ["정답: ", "왜 그런가요?", "기억 팁: ", "다시 볼 곳: 레슨 「"]


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..")
    root = os.path.abspath(root)
    cdir = os.path.join(root, "content")
    pdir = os.path.join(cdir, "improvement", "pilot")
    pl = json.load(open(os.path.join(pdir, "lessons.pilot.json"), encoding="utf-8"))
    pq = json.load(open(os.path.join(pdir, "questions.pilot.json"), encoding="utf-8"))
    man = json.load(open(os.path.join(pdir, "pilot-manifest.json"), encoding="utf-8"))
    errors = []

    # 1. drop-in check with the existing validator
    with tempfile.TemporaryDirectory() as tmp:
        merged = os.path.join(tmp, "content")
        shutil.copytree(cdir, merged, ignore=shutil.ignore_patterns("improvement"))
        for name, key, pilot in (("lessons.json", "lessons", pl), ("questions.json", "questions", pq)):
            path = os.path.join(merged, name)
            data = json.load(open(path, encoding="utf-8"))
            base = {x["id"]: x for x in data[key]}
            for rec in pilot[key]:
                if rec["id"] not in base:
                    errors.append(f"{rec['id']}: not an existing {key[:-1]} ID")
                    continue
                old = base[rec["id"]]
                if set(old) - set(rec):
                    errors.append(f"{rec['id']}: drops fields {sorted(set(old) - set(rec))}")
                if set(rec) - set(old) - {"tags"}:
                    errors.append(f"{rec['id']}: adds fields {sorted(set(rec) - set(old))} (schema change)")
                for k in ("domainId", "objectiveId", "objectiveIds", "lessonIds", "difficulty", "order", "questionIds", "sourceIds"):
                    if k in old and old[k] != rec[k]:
                        errors.append(f"{rec['id']}: changed {k}")
            data[key] = [next((r for r in pilot[key] if r["id"] == x["id"]), x) for x in data[key]]
            json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        r = subprocess.run([sys.executable, os.path.join(cdir, "tools", "validate_content.py"), merged],
                           capture_output=True, text=True)
        print("validate_content.py on merged pack:", r.stdout.strip().splitlines()[-1] if r.stdout.strip() else "")
        if r.returncode != 0:
            errors.append("validate_content.py failed on merged pack:\n" + r.stdout + r.stderr)
        pilot_ids = {q["id"] for q in pq["questions"]}
        for line in r.stdout.splitlines():
            if line.startswith("WARN") and "clearly longest" in line:
                hit = pilot_ids & set(re.findall(r"Q-D\d-\d{3}", line))
                if hit:
                    errors.append(f"pilot questions flagged for length bias: {sorted(hit)} ({line[:20]})")

    # 2. pilot writing rules: questions
    letters = Counter()
    for q in pq["questions"]:
        i = q["id"]
        letters[q["answer"]] += 1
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
    for letter in "ABCD":
        if not 4 <= letters[letter] <= 6:
            errors.append(f"answer letter {letter} used {letters[letter]} times (want 4-6 of 20)")

    # 3. pilot writing rules: lessons
    for l in pl["lessons"]:
        e = l["explanationKo"]
        paras = e.split("\n\n")
        if not paras[0].startswith("【이 레슨의 목표】") or not paras[1].startswith("【핵심 먼저"):
            errors.append(f"{l['id']}: explanationKo must open with 목표 then 핵심")
        if len(re.findall(r"^\d단계\. ", e, flags=re.M)) < 4:
            errors.append(f"{l['id']}: fewer than 4 numbered 단계")
        if "【스스로 확인】" not in e:
            errors.append(f"{l['id']}: missing 스스로 확인")
        for p in paras:
            if len(p) > 420:
                errors.append(f"{l['id']}: paragraph over 420 chars: {p[:30]}...")
        blob = json.dumps([e, l["summaryKo"], l["keyTerms"], l["commonMistakesKo"], l["roboticsUseCaseKo"],
                           l["confusingTermsKo"], [c["explanationKo"] for c in l["codeExamples"]]], ensure_ascii=False)
        m = INTERNAL.search(blob)
        if m:
            errors.append(f"{l['id']}: internal reference in learner text: '{m.group(0)}'")
        for d in man["diagrams"].get(l["id"], []):
            if not os.path.exists(os.path.join(root, d["path"])):
                errors.append(f"{l['id']}: diagram missing {d['path']}")

    print(f"pilot: lessons={len(pl['lessons'])} questions={len(pq['questions'])} answer letters={dict(sorted(letters.items()))}")
    if errors:
        print("\n".join("ERROR " + e for e in errors))
        sys.exit(1)
    print("OK")


if __name__ == "__main__":
    main()
