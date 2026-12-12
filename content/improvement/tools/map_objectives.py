#!/usr/bin/env python3
"""공식 스터디 가이드 v0.4의 30개 과제 ↔ 레슨·연습·모의고사 문항 수 매핑표(자동 집계 부분).

사용: python3 content/improvement/tools/map_objectives.py [repo]
출력: content/improvement/final-audit/objective-counts.json (FINAL_AUDIT_REPORT.md의 매핑표가 이 값을 씁니다)
"""
import json, sys
from collections import Counter, defaultdict
from pathlib import Path
R = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
L = json.loads((R / "content/improvement/v2/lessons.json").read_text())["lessons"]
P = json.loads((R / "content/improvement/v2/questions.json").read_text())["questions"]
X = json.loads((R / "content/improvement/practice-extra/questions.extra.json").read_text())["questions"]
M = json.loads((R / "content/improvement/mock/questions.mock.json").read_text())["questions"]
cur = json.loads((R / "content/curriculum.json").read_text())
names = {}
for d in cur.get("domains", []):
    for o in d.get("objectives", []):
        names[o["id"]] = o.get("title") or o.get("titleEn") or o.get("name", "")
rows = {}
for o in sorted({q["objectiveId"] for q in P}, key=lambda s: tuple(map(int, s.split(".")))):
    les = [l["id"] for l in L if o in l["objectiveIds"]]
    ms = Counter(next(t[9:] for t in q["tags"] if t.startswith("mock-set:")) for q in M if q["objectiveId"] == o)
    rows[o] = dict(title=names.get(o, ""), lessons=les,
                   practice=sum(q["objectiveId"] == o for q in P), extra=sum(q["objectiveId"] == o for q in X),
                   mock=sum(ms.values()), mockSetsCovered=len(ms),
                   difficulty=dict(Counter(q["difficulty"] for q in P + X + M if q["objectiveId"] == o)))
out = R / "content/improvement/final-audit/objective-counts.json"
out.write_text(json.dumps(rows, ensure_ascii=False, indent=1) + "\n")
print(len(rows), "objectives;", sum(r["practice"] + r["extra"] + r["mock"] for r in rows.values()), "questions")
for o, r in rows.items():
    print(o, r["title"][:40], r["lessons"], r["practice"], r["extra"], r["mock"], r["mockSetsCovered"])
