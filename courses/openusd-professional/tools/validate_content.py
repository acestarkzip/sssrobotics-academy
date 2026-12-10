#!/usr/bin/env python3
"""Data-quality checks for courses/openusd-professional/content (TASK 05).

  python3 tools/validate_content.py            # checks JSON only (fast)
  python3 tools/validate_content.py --run      # also re-runs every lesson code example (needs usd-core)
  python3 tools/validate_content.py --associate path/to/lessons.json   # Associate data from a file

Checks: ID formats and independence from the Associate course, lesson/question/source/lab
cross-references, official task coverage, answer-position balance, option-length bias,
Korean translation completeness and terminology, verification status consistency."""
import collections, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
COURSE = os.path.dirname(HERE)
C = os.path.join(COURSE, "content")
HANGUL = re.compile("[가-힣]")
FORBIDDEN = ["합격 보장", "합격을 보장합니다", "실제 시험 문제", "기출", "NVIDIA 공식 문제", "덤프"]
KO_TERM_RULES = [("의견", "오피니언")]           # Associate terminology standard
LENGTH_EXEMPT = {"PQ-D8-001": "options are the five interpolation token names"}
ERR, WARN = [], []


def load(name):
    with open(os.path.join(C, name), encoding="utf-8") as f:
        return json.load(f)


def git_json(path):
    raw = subprocess.run(["git", "show", f"origin/feature/openusd-content:{path}"], cwd=COURSE,
                         capture_output=True, text=True)
    return json.loads(raw.stdout) if raw.returncode == 0 else None


def main(argv):
    lessons = load("lessons.json")["lessons"]
    questions = load("questions.json")["questions"]
    sources = {s["id"] for s in load("sources.json")["sources"]}
    cur = load("curriculum.json")
    log = load("verification-log.json")
    tasks = {t["id"]: t for t in cur["tasks"]}
    planned = {l["id"]: l for l in cur["lessons"]}
    L = {l["id"]: l for l in lessons}
    Q = {q["id"]: q for q in questions}

    # 1. ID formats
    pats = {"lesson": r"PL-M\d{2}-\d{2}", "question": r"PQ-D[1-8]-\d{3}", "code": r"PCX-M\d{2}-\d{2}-[a-z]",
            "source": r"PSRC-[A-Z0-9-]+", "lab": r"LAB\d{2}"}
    for l in lessons:
        if not re.fullmatch(pats["lesson"], l["id"]): ERR.append(f"bad lesson id {l['id']}")
        if l["id"] not in planned: ERR.append(f"{l['id']} is not in the curriculum plan")
        for cx in l["codeExamples"]:
            if not re.fullmatch(pats["code"], cx["id"]) or not cx["id"].startswith("PCX-" + l["id"][3:]):
                ERR.append(f"bad code example id {cx['id']}")
    for q in questions:
        if not re.fullmatch(pats["question"], q["id"]): ERR.append(f"bad question id {q['id']}")
    for s in sources:
        if not re.fullmatch(pats["source"], s): ERR.append(f"bad source id {s}")
    if len(Q) != len(questions): ERR.append("duplicate question ids")

    # 2. Independence from the Associate course
    if "--associate" in argv:
        a_lessons = json.load(open(argv[argv.index("--associate") + 1], encoding="utf-8"))
        a_q = a_src = None
    else:
        a_lessons, a_q, a_src = (git_json("content/lessons.json"), git_json("content/questions.json"),
                                 git_json("content/sources.json"))
    if a_lessons is None:
        WARN.append("Associate content not available: independence and associateLessonIds checks skipped")
        a_ids = set()
    else:
        a_lesson_ids = {l["id"] for l in a_lessons["lessons"]}
        a_ids = set(a_lesson_ids)
        a_ids |= {cx["id"] for l in a_lessons["lessons"] for cx in l.get("codeExamples", [])}
        if a_q: a_ids |= {q["id"] for q in a_q["questions"]}
        if a_src: a_ids |= {s["id"] for s in a_src["sources"]}
        mine = set(L) | set(Q) | sources | {cx["id"] for l in lessons for cx in l["codeExamples"]}
        if mine & a_ids: ERR.append(f"IDs collide with the Associate course: {sorted(mine & a_ids)}")
        for l in lessons:
            for a in l["associateLessonIds"]:
                if a not in a_lesson_ids: ERR.append(f"{l['id']}: unknown Associate lesson {a}")

    # 3. Cross references
    labs_dir = os.path.join(COURSE, "labs")
    lab_ids = {"LAB" + d[3:5] for d in os.listdir(labs_dir) if re.fullmatch(r"lab\d{2}-.*", d)}
    for l in lessons:
        for p in l["prerequisiteLessonIds"]:
            if p not in planned: ERR.append(f"{l['id']}: unknown prerequisite {p}")
        for s in l["sourceIds"]:
            if s not in sources: ERR.append(f"{l['id']}: unknown source {s}")
        for lab in l["labIds"]:
            if lab not in lab_ids: ERR.append(f"{l['id']}: unknown lab {lab}")
        for t in l["taskIds"]:
            if t not in tasks: ERR.append(f"{l['id']}: unknown task {t}")
        if set(l["taskIds"]) != set(planned[l["id"]]["taskIds"]):
            ERR.append(f"{l['id']}: taskIds differ from the curriculum plan")
        for qid in l["questionIds"]:
            if qid not in Q or l["id"] not in Q[qid]["lessonIds"]:
                ERR.append(f"{l['id']}: question {qid} does not point back")
    listed = collections.Counter(qid for l in lessons for qid in l["questionIds"])
    for q in questions:
        if listed[q["id"]] != 1: ERR.append(f"{q['id']} listed in {listed[q['id']]} lessons")
        for lid in q["lessonIds"]:
            if lid not in L: ERR.append(f"{q['id']}: unknown lesson {lid}")
            elif q["taskId"] not in L[lid]["taskIds"]:
                ERR.append(f"{q['id']}: task {q['taskId']} is not taught in {lid}")
        if q["taskId"] not in tasks: ERR.append(f"{q['id']}: unknown task")
        if tasks.get(q["taskId"], {}).get("domainId") != q["domainId"] or q["domainId"][2:] != q["id"][4]:
            ERR.append(f"{q['id']}: domain does not match task {q['taskId']}")
        for t in q["secondaryTaskIds"]:
            if t not in tasks: ERR.append(f"{q['id']}: unknown secondary task {t}")
        for s in q["sourceIds"]:
            if s not in sources: ERR.append(f"{q['id']}: unknown source {s}")

    # 4. Coverage of official tasks (batch scope = tasks of produced lessons)
    scope = sorted({t for l in lessons for t in l["taskIds"]})
    per_task = collections.Counter(q["taskId"] for q in questions)
    for t in scope:
        if per_task[t] == 0: ERR.append(f"task {t} taught but has no question")
    per_lesson = collections.Counter(q["lessonIds"][0] for q in questions)
    for lid in L:
        if per_lesson[lid] < 5: ERR.append(f"{lid}: only {per_lesson[lid]} questions")

    # 5. Option structure, answer balance, length bias
    for q in questions:
        opts = q["options"]
        if [o["id"] for o in opts] != list("ABCD"): ERR.append(f"{q['id']}: option ids")
        if sum(o["correct"] for o in opts) != 1: ERR.append(f"{q['id']}: correct count")
        if [o["id"] for o in opts if o["correct"]] != [q["answer"]]: ERR.append(f"{q['id']}: answer mismatch")
        if len({o["text"] for o in opts}) != 4: ERR.append(f"{q['id']}: duplicate option text")
    letters = collections.Counter(q["answer"] for q in questions)
    exp = len(questions) / 4
    if any(abs(letters[c] - exp) > max(2, 0.1 * exp) for c in "ABCD"): ERR.append(f"answer letters unbalanced {dict(letters)}")
    seq = [q["answer"] for q in questions]
    if any(seq[i] == seq[i-1] == seq[i-2] for i in range(2, len(seq))): ERR.append("3 identical answers in a row")
    bias = {}
    for key in ("text", "textKo"):
        longest = clear = 0
        for q in questions:
            c = next(o for o in q["options"] if o["correct"])
            w = max(len(o[key]) for o in q["options"] if not o["correct"])
            longest += len(c[key]) > w
            if len(c[key]) >= 1.15 * w and q["id"] not in LENGTH_EXEMPT:
                clear += 1
        bias[key] = (longest, clear)
        if clear > 0.15 * len(questions): ERR.append(f"{key}: correct option clearly longest in {clear} questions (>15%)")
        if longest > 0.30 * len(questions): ERR.append(f"{key}: correct option longest in {longest} questions (>30%)")

    # 6. Translation completeness and wording
    def ko_fields(q):
        yield "stemKo", q["stemKo"]; yield "explanationKo", q["explanationKo"]
        for o in q["options"]:
            yield f"{o['id']}.textKo", o["textKo"]; yield f"{o['id']}.explanationKo", o["explanationKo"]
    for q in questions:
        for name, val in ko_fields(q):
            if not val or not val.strip(): ERR.append(f"{q['id']}: empty {name}")
        if not HANGUL.search(q["stemKo"]): ERR.append(f"{q['id']}: stemKo has no Korean")
        for o in q["options"]:
            if not HANGUL.search(o["explanationKo"]): ERR.append(f"{q['id']}: {o['id']} explanation not Korean")
            if not HANGUL.search(o["textKo"]) and o["textKo"] != o["text"]:
                ERR.append(f"{q['id']}: {o['id']} textKo is neither Korean nor identical code text")
    texts = [(q["id"], v) for q in questions for _, v in ko_fields(q)]
    for l in lessons:
        for k in ("explanationKo", "summaryKo", "commonMistakesKo", "roboticsUseCaseKo", "keyTerms"):
            texts.append((l["id"], json.dumps(l[k], ensure_ascii=False)))
        for k in ("summaryEn", "explanationKo", "roboticsUseCaseKo", "commonMistakesKo", "keyTerms", "codeExamples", "keyPointsEn"):
            if not l.get(k): ERR.append(f"{l['id']}: missing {k}")
    for owner, t in texts:
        for f in FORBIDDEN:
            if f in t: ERR.append(f"{owner}: forbidden phrase '{f}'")
        for bad, good in KO_TERM_RULES:
            if bad in t: ERR.append(f"{owner}: use '{good}' instead of '{bad}'")

    # 7. Verification consistency
    q_log = collections.defaultdict(list)
    for r in log["questionChecks"]: q_log[r["id"]].append(r["result"])
    for q in questions:
        st = q["review"]["status"]
        if "code" in q and st != "code-verified": ERR.append(f"{q['id']}: has code but is not code-verified")
        if st == "code-verified" and (not q_log[q["id"]] or "fail" in q_log[q["id"]]):
            ERR.append(f"{q['id']}: code-verified without a passing check in the log")
    cx_log = {r["id"]: r["result"] for r in log["codeExamples"]}
    for l in lessons:
        for cx in l["codeExamples"]:
            if cx.get("verification", {}).get("status") != "code-verified" or cx_log.get(cx["id"]) != "pass":
                ERR.append(f"{cx['id']}: not verified by execution")
    if "--run" in argv:
        for l in lessons:
            for cx in l["codeExamples"]:
                p = subprocess.run([sys.executable, "-I", "-c", cx["code"]], capture_output=True, text=True)
                if p.returncode: ERR.append(f"{cx['id']}: re-run failed: {p.stderr[-300:]}")

    fmt = collections.Counter(q["format"] for q in questions)
    diff = collections.Counter(q["difficulty"] for q in questions)
    status = collections.Counter(q["review"]["status"] for q in questions)
    print(f"lessons {len(lessons)}, questions {len(questions)}, sources {len(sources)}, labs {len(lab_ids)}")
    print(f"tasks in scope {len(scope)}/{len(tasks)}: " + ", ".join(f"{t}={per_task[t]}" for t in scope))
    print(f"domains {dict(collections.Counter(q['domainId'] for q in questions))}")
    print(f"answers {dict(sorted(letters.items()))}; formats {dict(fmt)}; difficulty {dict(diff)}; review {dict(status)}")
    print(f"length bias (correct longest / clearly longest): EN {bias['text']}, KO {bias['textKo']}; exempt {list(LENGTH_EXEMPT)}")
    for w in WARN: print("WARN:", w)
    for e in ERR: print("ERROR:", e)
    print("OK" if not ERR else f"{len(ERR)} error(s)")
    return 1 if ERR else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
