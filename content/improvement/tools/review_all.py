#!/usr/bin/env python3
"""Whole-pack review flags (야간 TASK 01/02/06): practice v2 200 + mock 275.

Flags (for a human to read, not all are errors):
  num     a number in the English text is missing from the Korean text (or vice versa)
  token   a code token (identifier with . ( ) : / or @path@) in English is missing from Korean
  neg     the English stem asks NOT/EXCEPT/FALSE but the Korean stem has no negative cue
  dupopt  two options in one question have the same English or Korean text
  dup     two practice questions are near duplicates (difflib >= 0.72 on stem)
  abs     the correct option uses an absolute word (always/never/only/all/guarantee)
  where   the '다시 볼 곳' line names a lesson or step that does not exist in the improved lessons
Exit 1 only for num/token/neg/dupopt/dup; abs is informational.
"""
import difflib, json, os, re, sys
root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
imp = os.path.join(root, "content", "improvement")
prac = json.load(open(os.path.join(imp, "v2", "questions.json"), encoding="utf-8"))["questions"]
mock = json.load(open(os.path.join(imp, "mock", "questions.mock.json"), encoding="utf-8"))["questions"]
NUM = re.compile(r"(?<![A-Za-z_])\d+(?:\.\d+)?")
TOK = re.compile(r"@[^@\s]+@|</[^>\s]+>|\b[A-Za-z_][\w]*(?:\.[A-Za-z_]\w*)+\(?\)?|\b[A-Za-z_]\w*\(\)|\b[a-z]+:[A-Za-z_]\w*")
NEG_EN = re.compile(r"\b(NOT|EXCEPT|FALSE|INCORRECT|LEAST)\b")
NEG_KO = re.compile(r"아닌|않은|않는|틀린|잘못|옳지|없는|아니|가장 덜|거리가 먼|못하")
ABS = re.compile(r"\b(always|never|only|all|every|guarantee[sd]?|automatically)\b", re.I)
flags = []
def nums(s): return set(NUM.findall(s or ""))
def chk(qid, where, en, ko):
    if ko is None: return
    if re.search(r"[가-힣]", ko):
        miss = {n for n in nums(en) - nums(ko) if n not in {"1", "2", "3"} or len(nums(en)) < 4}
        if miss: flags.append(("num", qid, where, f"{sorted(miss)} | {en[:70]} | {ko[:70]}"))
        mt = [t for t in TOK.findall(en or "") if t not in ko and not t.lower().startswith(("e.g", "i.e"))]
        if mt: flags.append(("token", qid, where, f"{mt} | {ko[:80]}"))
for q in prac + mock:
    chk(q["id"], "stem", q["stem"], q.get("stemKo"))
    if NEG_EN.search(q["stem"]) and not NEG_KO.search(q.get("stemKo", "")):
        flags.append(("neg", q["id"], "stem", q.get("stemKo", "")[:90]))
    for o in q["options"]:
        chk(q["id"], o["id"], o["text"], o.get("textKo"))
        if o["correct"] and ABS.search(o["text"]):
            flags.append(("abs", q["id"], o["id"], o["text"]))
    for k in ("text", "textKo"):
        vals = [o.get(k) for o in q["options"]]
        if len(set(vals)) < 4: flags.append(("dupopt", q["id"], k, str(vals)))
# same rule as check_mock: near-duplicate when the stem AND the stem + correct answer are both similar
def right(q): return next(o["text"] for o in q["options"] if o["correct"])
key = [(q["id"], (q["stem"] + (q.get("code") or {}).get("source", "")).lower(), (q["stem"] + " " + right(q)).lower()) for q in prac]
for i in range(len(key)):
    for j in range(i + 1, len(key)):
        r1 = difflib.SequenceMatcher(None, key[i][1], key[j][1]).ratio()
        if r1 >= 0.72:
            r2 = difflib.SequenceMatcher(None, key[i][2], key[j][2]).ratio()
            if r2 >= 0.72: flags.append(("dup", key[i][0], key[j][0], f"{r1:.2f}/{r2:.2f}"))
# '다시 볼 곳' must name an existing lesson and existing step titles of the improved lessons
lessons = {l["titleKo"]: l for l in json.load(open(os.path.join(imp, "v2", "lessons.json"), encoding="utf-8"))["lessons"]}
for q in prac + mock:
    m = re.search(r"다시 볼 곳: ([^\n]*)$", q["explanationKo"])
    if not m:
        flags.append(("where", q["id"], "-", "no 다시 볼 곳 line")); continue
    for part in m.group(1).split(" · "):
        t = re.match(r"레슨 「(.+?)」 ?(.*)$", part)
        if not t or t.group(1) not in lessons:
            flags.append(("where", q["id"], "-", part)); continue
        heads = [p.split("\n", 1)[0] for p in lessons[t.group(1)]["explanationKo"].split("\n\n")]
        for k, title in re.findall(r"(\d)단계 '([^']+)'", t.group(2)):
            if f"{k}단계. {title}" not in heads:
                flags.append(("where", q["id"], "-", f"{k}단계 '{title}'"))
from collections import Counter
print("review flags:", dict(Counter(f[0] for f in flags)))
for f in flags: print(" ", *f)
sys.exit(1 if any(f[0] != "abs" for f in flags) else 0)
