#!/usr/bin/env python3
"""5차 최종 품질 감사: 연습 300 + 모의고사 550 = 850문항 전수 자동 점검.

사용: python3 content/improvement/tools/audit_850.py [repo] [--compare-ref REF]
출력: content/improvement/final-audit/{audit-850.json, AUDIT_850.md}

점검 항목(문항별)
- link: lessonIds 존재, objectiveId가 레슨 목표에 포함
- revisit: 해설 '다시 볼 곳'의 레슨 제목·단계 이름이 레슨 본문에 있는지(우리 레슨 / 비교 기준 레슨)
- code: 문항·선택지에 코드(USDA/Python) 포함 → 공식 가이드상 프로그래밍은 범위 밖(선택 심화)
- api: API 메서드 이름 암기형 표현 → 공식 가이드상 'API method memorization' 범위 밖
- implausible: 오답에 비현실적 단서어(마케팅, 회원, 좋아함, 무작위 등) → 너무 쉬운 문항 후보
- longest: 정답이 영문 선택지 중 유일하게 10% 이상 김 → 길이 단서
- overlap: 정답만 문제 줄기의 내용어를 공유 → 단어 단서
- absolute: 오답 3개 모두 절대어(always/never/only/all/none) + 정답은 없음 → 절대어 단서
- easy: Beginner + skill:기억 + implausible
- dup: 다른 문항과 줄기 토큰 Jaccard ≥ 0.8
"""
import json, re, sys, subprocess
from pathlib import Path
from collections import Counter, defaultdict

args = [a for a in sys.argv[1:] if not a.startswith("--")]
REPO = Path(args[0] if args else ".").resolve()
REF = None
if "--compare-ref" in sys.argv:
    REF = sys.argv[sys.argv.index("--compare-ref") + 1]
IMP = REPO / "content/improvement"
OUT = IMP / "final-audit"

def load(p):
    return json.loads((REPO / p).read_text(encoding="utf-8"))

def git_json(ref, path):
    try:
        return json.loads(subprocess.check_output(["git", "-C", str(REPO), "show", f"{ref}:{path}"], stderr=subprocess.DEVNULL))
    except Exception:
        return None

lessons = {l["id"]: l for l in load("content/improvement/v2/lessons.json")["lessons"]}
by_title = {l["titleKo"]: l for l in lessons.values()}
ref_lessons = None
if REF:
    d = git_json(REF, "content/associate-v2/lessons.json")
    if d:
        ref_lessons = {l["titleKo"]: l for l in d["lessons"]}

packs = [
    ("practice", load("content/improvement/v2/questions.json")["questions"]),
    ("extra", load("content/improvement/practice-extra/questions.extra.json")["questions"]),
    ("mock", load("content/improvement/mock/questions.mock.json")["questions"]),
]

CODE_RE = re.compile(r"(#usda|```|^\s*(from|import) \w|print\(|Usd\.Stage|Sdf\.|\(\)\.|^\s*(over|def|class) \"|\bprim\.\w+\()", re.M)
API_RE = re.compile(r"\b(Usd|Sdf|UsdGeom|UsdShade|UsdPhysics|UsdLux|UsdSkel|Gf|Tf|Pcp|Kind)\.[A-Z]\w+|\b(Get|Set|Create|Define|Add|Has|Apply|Compute|Override|Flatten|Export)[A-Z]\w*\(|\b[A-Z]\w+\(\)")
IMPLAUSIBLE = ["marketing", "member", "membership", "prefers", "favorite", "favourite", "personally", "likes ",
               "random", "alphabetical", "office", "monitor", "board", "chat", "email", "thumbnail", "explorer",
               "aousd", "logo", "font", "color of", "colour of", "mood", "lunch", "weather", "coffee", "vote"]
ABS_RE = re.compile(r"\b(always|never|only|all|none|cannot)\b", re.I)
STOP = set("a an the of to in on for and or is are be by with what which that this it its as at from your you when how why does do should most best into their they them not can will has have was were".split())

def words(s):
    return {w for w in re.findall(r"[a-z][a-z\-]{3,}", s.lower()) if w not in STOP}

def opt(q, k):
    return next(o for o in q["options"] if o["id"] == k)

def revisit_check(q, lessonset):
    m = re.search(r"다시 볼 곳: ([^\n]*)$", q["explanationKo"].rstrip())
    if not m:
        return "missing"
    line = m.group(1)
    probs = []
    for part in line.split(" · "):
        t = re.search(r"「([^」]+)」", part)
        if not t:
            continue
        title = t.group(1)
        L = lessonset.get(title)
        if not L:
            probs.append(f"title?{title}")
            continue
        s = re.search(r"(\d+)단계 '([^']+)'", part)
        if s:
            hdr = f"{s.group(1)}단계. {s.group(2)}"
            if hdr not in L["explanationKo"]:
                probs.append(f"step?{s.group(1)}")
    return "ok" if not probs else ";".join(probs)

rows = []
stems = []
for pack, qs in packs:
    for q in qs:
        r = {"id": q["id"], "pack": pack, "domain": q["domainId"], "objective": q["objectiveId"],
             "difficulty": q["difficulty"], "answer": q["answer"], "flags": []}
        tags = q.get("tags", [])
        r["set"] = next((t.split(":")[1] for t in tags if t.startswith("mock-set:")), "")
        skill = next((t.split(":")[1] for t in tags if t.startswith("skill:")), "")
        r["skill"] = skill
        r["advancedTag"] = "scope:advanced" in tags
        # link
        for lid in q["lessonIds"]:
            if lid not in lessons:
                r["flags"].append("link:lesson-missing")
            elif q["objectiveId"] not in lessons[lid]["objectiveIds"]:
                r["flags"].append("link:objective-mismatch")
        rv = revisit_check(q, by_title)
        if rv != "ok":
            r["flags"].append("revisit:" + rv)
        if ref_lessons is not None:
            rr = revisit_check(q, ref_lessons)
            r["revisitRef"] = rr
        alltext = q["stem"] + "\n" + "\n".join(o["text"] for o in q["options"])
        if q.get("code") or CODE_RE.search(alltext):
            r["flags"].append("scope:code")
        elif API_RE.search(alltext):
            r["flags"].append("scope:api")
        wrong = [o for o in q["options"] if not o["correct"]]
        right = opt(q, q["answer"])
        topical = {"aousd", "member", "membership"} if q["objectiveId"] == "4.8" else set()  # 과제 4.8은 AOUSD 오해가 주제
        hits = sorted({k.strip() for o in wrong for k in IMPLAUSIBLE if k in o["text"].lower()} - topical)
        if hits:
            r["flags"].append("cue:implausible(" + ",".join(hits) + ")")
        L = sorted((len(o["text"]) for o in q["options"]), reverse=True)
        if len(right["text"]) == L[0] and len(right["text"]) > 1.10 * L[1]:
            r["flags"].append("cue:longest")
        sw = words(q["stem"])
        rw = words(right["text"]) & sw
        ow = set().union(*(words(o["text"]) & sw for o in wrong))
        if len(rw - ow) >= 2:
            r["flags"].append("cue:overlap(" + ",".join(sorted(rw - ow)) + ")")
        if all(ABS_RE.search(o["text"]) for o in wrong) and not ABS_RE.search(right["text"]):
            r["flags"].append("cue:absolute")
        if q["difficulty"] == "Beginner" and skill == "기억" and hits:
            r["flags"].append("easy")
        rows.append(r)
        stems.append((q["id"], set() if "scope:code" in r["flags"] else words(q["stem"] + " " + right["text"])))

# duplicates (token Jaccard on stem+answer)
for i in range(len(stems)):
    a = stems[i][1]
    for j in range(i + 1, len(stems)):
        b = stems[j][1]
        if not a or not b:
            continue
        jac = len(a & b) / len(a | b)
        if jac >= 0.8:
            rows[i]["flags"].append(f"dup:{stems[j][0]}")
            rows[j]["flags"].append(f"dup:{stems[i][0]}")

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "audit-850.json").write_text(json.dumps({"compareRef": REF, "items": rows}, ensure_ascii=False, indent=1), encoding="utf-8")

def kind(f):
    return f.split("(")[0].split(":")[0] + (":" + f.split(":")[1].split("(")[0].split("?")[0] if ":" in f else "")

summary = defaultdict(Counter)
for r in rows:
    key = r["pack"] if r["pack"] != "mock" else r["set"]
    for f in set(kind(x) for x in r["flags"]):
        summary[f][key] += 1
cols = ["practice", "extra"] + [f"M{i}" for i in range(1, 11)]
lines = ["# 850문항 자동 감사 결과", "",
         "생성: `python3 content/improvement/tools/audit_850.py . --compare-ref <#41 ref>`. 수동 판정은 `FINAL_AUDIT_REPORT.md`에 정리했습니다.", "",
         f"총 문항: {len(rows)} (연습 {sum(r['pack']=='practice' for r in rows)}, 추가 연습 {sum(r['pack']=='extra' for r in rows)}, 모의고사 {sum(r['pack']=='mock' for r in rows)})", "",
         "| 플래그 | " + " | ".join(cols) + " | 합계 |", "|" + "---|" * (len(cols) + 2)]
for f in sorted(summary):
    c = summary[f]
    lines.append(f"| {f} | " + " | ".join(str(c.get(k, 0)) for k in cols) + f" | {sum(c.values())} |")
if ref_lessons is not None:
    bad = [r for r in rows if r.get("revisitRef", "ok") != "ok"]
    lines += ["", f"비교 기준({REF}) 레슨에서 '다시 볼 곳' 단계 이름을 찾지 못한 문항: {len(bad)}"]
    cnt = Counter(r["set"] or r["pack"] for r in bad)
    lines.append("- " + ", ".join(f"{k} {v}" for k, v in sorted(cnt.items())))
lines += ["", "## 플래그가 있는 문항", "", "| ID | 난이도 | 기능 | 플래그 |", "|---|---|---|---|"]
for r in rows:
    if r["flags"]:
        lines.append(f"| {r['id']} | {r['difficulty']} | {r['skill']} | {'; '.join(r['flags'])} |")
(OUT / "AUDIT_850.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("\n".join(lines[:30]))
