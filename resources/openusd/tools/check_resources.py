#!/usr/bin/env python3
"""Check the OpenUSD learning resources in resources/openusd/.

What it checks
  1. Every lesson ID (L-D1-01), question ID (Q-D1-001) and source ID (R12, SRC-...)
     written in the Markdown files exists in the content pack.
  2. Every study plan block (<!-- plan:NAME --> ... <!-- /plan -->) covers all 30 lessons.
  3. Every objective table row in the cram summary (| 1.1 | ...) matches curriculum.json.
  4. Every ```python block runs (each in a fresh temporary directory) and every
     ```usda block parses with Sdf.  Blocks preceded by <!-- not-run: reason --> are
     skipped and listed.  ```shell / ```bash blocks are listed as "not executed".
  5. No sentence promises a pass or presents the practice questions as real exam items.

Usage
  python3 resources/openusd/tools/check_resources.py [--content DIR] [--no-run]

--content defaults to ./content.  If that folder does not exist (for example on a
branch without the content pack), the script reads content/*.json from the first
available git ref among origin/feature/openusd-content, origin/release/beta-integration.

Code checks need `pip install usd-core`.  Standard library otherwise.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
RES_DIR = os.path.dirname(HERE)
REPO = os.path.abspath(os.path.join(RES_DIR, "..", ".."))
GIT_REFS = ["origin/feature/openusd-content", "origin/release/beta-integration",
            "feature/openusd-content", "release/beta-integration"]


def load_pack(content_dir):
    names = ["curriculum", "lessons", "questions", "sources"]
    data = {}
    if content_dir and os.path.isdir(content_dir):
        for n in names:
            with open(os.path.join(content_dir, n + ".json"), encoding="utf-8") as f:
                data[n] = json.load(f)
        return data, content_dir
    for ref in GIT_REFS:
        try:
            for n in names:
                raw = subprocess.check_output(["git", "-C", REPO, "show", f"{ref}:content/{n}.json"],
                                              stderr=subprocess.DEVNULL)
                data[n] = json.loads(raw)
            return data, f"git:{ref}"
        except (subprocess.CalledProcessError, FileNotFoundError):
            data = {}
    sys.exit("content pack not found: pass --content DIR")


def unwrap(obj, key):
    return obj[key] if isinstance(obj, dict) and key in obj else obj


def md_files():
    return sorted(os.path.join(RES_DIR, f) for f in os.listdir(RES_DIR) if f.endswith(".md"))


FENCE = re.compile(r"(<!--\s*not-run:\s*(?P<why>.*?)\s*-->\s*\n)?```(?P<lang>[a-zA-Z]*)\n(?P<body>.*?)\n```", re.S)


def strip_code(text):
    return FENCE.sub("", text)


def run_python(code, timeout=120):
    with tempfile.TemporaryDirectory() as d:
        path = os.path.join(d, "snippet.py")
        with open(path, "w", encoding="utf-8") as f:
            f.write(code)
        p = subprocess.run([sys.executable, "-I", path], cwd=d, capture_output=True, text=True, timeout=timeout)
        return p.returncode, p.stdout, p.stderr


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--content", default=os.path.join(REPO, "content"))
    ap.add_argument("--no-run", action="store_true", help="skip code execution")
    args = ap.parse_args()

    pack, origin = load_pack(args.content)
    lessons = unwrap(pack["lessons"], "lessons")
    questions = unwrap(pack["questions"], "questions")
    sources = unwrap(pack["sources"], "sources")
    lesson_ids = {l["id"] for l in lessons}
    question_ids = {q["id"] for q in questions}
    q_obj = {q["id"]: q["objectiveId"] for q in questions}
    source_ids = {s["id"] for s in sources}
    objectives = {o["id"]: (o, d) for d in pack["curriculum"]["domains"] for o in d["objectives"]}
    print(f"content pack: {origin} ({len(lesson_ids)} lessons, {len(question_ids)} questions, {len(source_ids)} sources)")

    errors, warnings = [], []
    counts = {"lesson": 0, "question": 0, "source": 0}
    py_ok = py_fail = usda_ok = usda_fail = 0
    skipped, shell = [], []

    for path in md_files():
        name = os.path.basename(path)
        with open(path, encoding="utf-8") as f:
            text = f.read()
        prose = text  # IDs may also appear in code comments; check everywhere

        for m in re.finditer(r"\bL-D[1-4]-\d{2}\b", prose):
            counts["lesson"] += 1
            if m.group(0) not in lesson_ids:
                errors.append(f"{name}: unknown lesson {m.group(0)}")
        for m in re.finditer(r"\bQ-D[1-4]-\d{3}\b", prose):
            counts["question"] += 1
            if m.group(0) not in question_ids:
                errors.append(f"{name}: unknown question {m.group(0)}")
        for m in re.finditer(r"`((?:R\d{2})|(?:SRC-[A-Z0-9-]+))`", prose):
            counts["source"] += 1
            if m.group(1) not in source_ids:
                errors.append(f"{name}: unknown source {m.group(1)}")

        # 2. study plan coverage (lessons, and questions via "Q-Dx-aaa ~ Q-Dx-bbb" ranges or single IDs)
        for m in re.finditer(r"<!--\s*plan:(\S+)\s*-->(.*?)<!--\s*/plan\s*-->", text, re.S):
            block = m.group(2)
            found = set(re.findall(r"\bL-D[1-4]-\d{2}\b", block))
            missing = sorted(lesson_ids - found)
            qs = set(re.findall(r"\bQ-D[1-4]-\d{3}\b", block))
            for d, a, d2, b in re.findall(r"Q-D([1-4])-(\d{3})\s*~\s*Q-D([1-4])-(\d{3})", block):
                if d != d2 or int(a) > int(b):
                    errors.append(f"{name}: bad range Q-D{d}-{a} ~ Q-D{d2}-{b}")
                    continue
                qs |= {f"Q-D{d}-{n:03d}" for n in range(int(a), int(b) + 1)}
            q_missing = sorted(question_ids - qs)
            if missing:
                errors.append(f"{name}: plan {m.group(1)} misses lessons {missing}")
            if q_missing:
                errors.append(f"{name}: plan {m.group(1)} never assigns {len(q_missing)} questions: {q_missing[:10]}")
            if not missing and not q_missing:
                print(f"{name}: plan {m.group(1)} covers all {len(lesson_ids)} lessons and {len(question_ids)} questions")

        # mock exam sets: size and per-domain counts must match curriculum.mockExam; sets must not overlap
        mock_cfg = pack["curriculum"].get("mockExam", {})
        mocks = {}
        for m in re.finditer(r"<!--\s*mock:(\S+)\s*-->(.*?)<!--\s*/mock\s*-->", text, re.S):
            ids = re.findall(r"\bQ-D[1-4]-\d{3}\b", m.group(2))
            mocks[m.group(1)] = ids
            per = {d: sum(1 for i in ids if i[2:4] == d) for d in ("D1", "D2", "D3", "D4")}
            if len(set(ids)) != len(ids):
                errors.append(f"{name}: mock {m.group(1)} has duplicates")
            if mock_cfg and (len(ids) != mock_cfg["questionCount"] or per != mock_cfg["domainQuestionCounts"]):
                errors.append(f"{name}: mock {m.group(1)} has {len(ids)} questions {per}, expected {mock_cfg['domainQuestionCounts']}")
            else:
                print(f"{name}: mock {m.group(1)} = {len(ids)} questions {per}")
        names_ = list(mocks)
        for i in range(len(names_)):
            for j in range(i + 1, len(names_)):
                both = set(mocks[names_[i]]) & set(mocks[names_[j]])
                if both:
                    errors.append(f"{name}: mocks {names_[i]} and {names_[j]} overlap: {sorted(both)}")

        # 3. objective table rows: | 1.1 | Title | ... | L-D1-01 |
        for m in re.finditer(r"^\|\s*(\d\.\d)\s*\|(.*)$", text, re.M):
            oid, rest = m.group(1), m.group(2)
            if oid not in objectives:
                errors.append(f"{name}: unknown objective {oid}")
                continue
            o, _ = objectives[oid]
            for lid in re.findall(r"\bL-D[1-4]-\d{2}\b", rest):
                if lid not in o["lessonIds"]:
                    errors.append(f"{name}: objective {oid} row points to {lid}, curriculum says {o['lessonIds']}")
            for qid in re.findall(r"\bQ-D[1-4]-\d{3}\b", rest):
                if qid in q_obj and q_obj[qid] != oid:
                    errors.append(f"{name}: objective {oid} row lists {qid}, which belongs to objective {q_obj[qid]}")

        # 5. claims
        for i, line in enumerate(strip_code(text).splitlines(), 1):
            if re.search(r"합격(을|이)?\s*보장", line) and not re.search(r"(않|아닙|없|금지)", line):
                errors.append(f"{name}:{i}: possible pass guarantee: {line.strip()[:80]}")
            if re.search(r"실제 시험 (문제|문항)(입니다|이다|를 그대로)", line):
                errors.append(f"{name}:{i}: practice items presented as real exam items")

        # 4. code
        for m in FENCE.finditer(text):
            lang, body, why = m.group("lang").lower(), m.group("body"), m.group("why")
            line_no = text[:m.start()].count("\n") + 1
            label = f"{name}:{line_no} ({lang or 'text'})"
            if why is not None:
                skipped.append(f"{label}: {why}")
                continue
            if lang in ("shell", "bash", "sh", "console"):
                shell.append(label)
                continue
            if args.no_run:
                continue
            if lang == "python":
                rc, out, err = run_python(body)
                if rc == 0:
                    py_ok += 1
                else:
                    py_fail += 1
                    errors.append(f"{label}: python failed\n{err.strip()[-1500:]}")
            elif lang == "usda":
                try:
                    from pxr import Sdf
                except ImportError:
                    warnings.append("usd-core not installed: usda blocks not parsed")
                    continue
                layer = Sdf.Layer.CreateAnonymous(".usda")
                if layer.ImportFromString(body):
                    usda_ok += 1
                else:
                    usda_fail += 1
                    errors.append(f"{label}: usda did not parse")

    print(f"references checked: {counts}")
    if not args.no_run:
        try:
            from pxr import Usd
            ver = ".".join(map(str, Usd.GetVersion()))
        except ImportError:
            ver = "not installed"
        print(f"usd-core {ver}: python {py_ok} ok / {py_fail} failed, usda {usda_ok} ok / {usda_fail} failed")
    for s in skipped:
        print(f"not run (marked): {s}")
    for s in shell:
        print(f"not executed (shell): {s}")
    for w in warnings:
        print(f"WARNING: {w}")
    for e in errors:
        print(f"ERROR: {e}")
    print("RESULT:", "FAIL" if errors else "PASS")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
