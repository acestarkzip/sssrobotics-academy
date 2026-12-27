#!/usr/bin/env python3
"""Lesson-question teaching coverage check (Associate improvement, 추가 업무 TASK 01).

Usage:
  python3 content/improvement/tools/coverage_check.py [content_dir] [--spec PATH] [--json OUT]

For every question in <content_dir>/questions.json, reads the coverage spec
(content/improvement/coverage/coverage-spec.json: concept, evidence needles, prerequisite lessons)
and searches the linked lesson(s) section by section:

  본문 Pn   explanationKo paragraph n          (teaching text)
  영문 요약 summaryEn, keyPointsEn              (shown, but English only)
  용어      keyTerms                            (teaching text)
  보조      commonMistakesKo, roboticsUseCaseKo (teaching text)
  미표시    summaryKo, confusingTermsKo, examPhrasesKo
            (stored in the JSON but NOT rendered by the current lesson screen, so not teaching)
  코드      codeExamples code/explanation       (shown, but not explained in prose)

Verdict per question
  충분    every needle is found in teaching text (본문/용어/보조) of a linked lesson
          or of a declared prerequisite lesson
  부족    every needle is found somewhere in the linked/prerequisite lessons, but at least one only
          in code, only in the English summary or only in fields the app does not show, or some needles are taught only in another
          (non-prerequisite) lesson
  미포함  at least one needle is not found in the linked or prerequisite lessons at all

Exit code 0 when every question is 충분 (use --report-only to always exit 0).
"""
import json
import os
import re
import sys


def sections(lesson):
    out = []
    for i, p in enumerate(lesson["explanationKo"].split("\n\n"), 1):
        out.append((f"본문 P{i}", "teach", p))
    out.append(("영문 요약", "en", "\n".join([lesson.get("summaryEn", "")] + lesson.get("keyPointsEn", []))))
    out.append(("용어", "teach", "\n".join(f"{t['term']} {t['ko']} {t['definitionKo']}" for t in lesson.get("keyTerms", []))))
    aux = list(lesson.get("commonMistakesKo", []))
    ru = lesson.get("roboticsUseCaseKo") or {}
    aux.append(f"{ru.get('title', '')} {ru.get('description', '')}")
    out.append(("보조", "teach", "\n".join(aux)))
    hidden = list(lesson.get("summaryKo", [])) + [f"{' '.join(c['terms'])} {c['differenceKo']}" for c in lesson.get("confusingTermsKo", [])]
    hidden += [f"{e['en']} {e['ko']}" for e in lesson.get("examPhrasesKo", [])]
    out.append(("미표시", "hidden", "\n".join(hidden)))
    for c in lesson.get("codeExamples", []):
        out.append((f"코드 {c['id']}", "code", c["code"] + "\n" + c["explanationKo"]))
    return out


def find(needle, lesson):
    rx = re.compile(needle, re.I | re.S)
    hits = []
    for name, kind, text in sections(lesson):
        m = rx.search(text)
        if m:
            s = max(0, m.start() - 25)
            hits.append({"section": name, "kind": kind, "snippet": text[s:m.end() + 25].replace("\n", " ")})
    return hits


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    opts = dict(a.split("=", 1) if "=" in a else (a, True) for a in sys.argv[1:] if a.startswith("--"))
    here = os.path.dirname(os.path.abspath(__file__))
    cdir = args[0] if args else os.path.join(here, "..", "..")
    spec_path = opts.get("--spec", os.path.join(here, "..", "coverage", "coverage-spec.json"))
    spec = json.load(open(spec_path, encoding="utf-8"))
    lessons = {l["id"]: l for l in json.load(open(os.path.join(cdir, "lessons.json"), encoding="utf-8"))["lessons"]}
    qs = json.load(open(os.path.join(cdir, "questions.json"), encoding="utf-8"))["questions"]

    rows = []
    for q in qs:
        sp = spec[q["id"]]
        own = list(q["lessonIds"])
        allowed = own + [p for p in sp["prereq"] if p not in own]
        needles = []
        for n in sp["needles"]:
            where = {lid: find(n, lessons[lid]) for lid in allowed}
            taught = [(lid, h) for lid, hs in where.items() for h in hs if h["kind"] == "teach"]
            code = [(lid, h) for lid, hs in where.items() for h in hs if h["kind"] == "code"]
            en = [(lid, h) for lid, hs in where.items() for h in hs if h["kind"] == "en"]
            hid = [(lid, h) for lid, hs in where.items() for h in hs if h["kind"] == "hidden"]
            elsewhere = [] if (taught or code or en or hid) else [lid for lid, l in lessons.items() if lid not in allowed and any(h["kind"] == "teach" for h in find(n, l))]
            status = "taught" if taught else "hidden-only" if hid else "en-only" if en else "code-only" if code else "elsewhere" if elsewhere else "missing"
            first = (taught or hid or en or code or [(None, None)])[0]
            needles.append({"needle": n, "status": status, "lesson": first[0],
                            "section": first[1]["section"] if first[1] else None,
                            "snippet": first[1]["snippet"] if first[1] else None, "elsewhere": elsewhere[:3]})
        st = {n["status"] for n in needles}
        verdict = "충분" if st == {"taught"} else "미포함" if "missing" in st or (st == {"elsewhere"}) else "부족"
        rows.append({"id": q["id"], "lessonIds": own, "prereq": sp["prereq"], "concept": sp["concept"],
                     "verdict": verdict, "needles": needles})

    from collections import Counter
    c = Counter(r["verdict"] for r in rows)
    print(f"coverage: {len(rows)} questions | 충분 {c['충분']} · 부족 {c['부족']} · 미포함 {c['미포함']}")
    for r in rows:
        if r["verdict"] != "충분":
            bad = [f"{n['needle']}={n['status']}" + (f"→{','.join(n['elsewhere'])}" if n["elsewhere"] else "") for n in r["needles"] if n["status"] != "taught"]
            print(f"  {r['id']} [{r['verdict']}] {r['concept']} :: {'; '.join(bad)}")
    if "--json" in opts:
        json.dump(rows, open(opts["--json"], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    if "--report-only" not in opts and c["충분"] != len(rows):
        sys.exit(1)


if __name__ == "__main__":
    main()
