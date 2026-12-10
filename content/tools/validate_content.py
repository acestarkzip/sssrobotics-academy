#!/usr/bin/env python3
"""Validate SSS Robotics Academy content JSON files.

Usage:  python3 content/tools/validate_content.py [content_dir]

Checks (standard library only):
  * required fields and allowed values
  * unique ids; every cross-reference (lesson/objective/source/question) resolves
  * exactly one correct option per question and 'answer' matches it
  * question counts per domain/objective match curriculum targets
  * exact and near-duplicate question stems
  * disallowed claims (pass guarantees, "official NVIDIA training")
  * Korean coverage: stemKo / options[].textKo present and Hangul-bearing; lesson
    summaryKo / confusingTermsKo / examPhrasesKo / commonMistakesKo present
  * code identifiers in English stems/options are preserved verbatim in the Korean text
  * core exam terms in an English stem appear in stemKo as English or as the glossary
    Korean form (warning if the Korean form appears without the English term)
  * glossary.json integrity and forbidden Korean spellings (glossary avoidKo)
  * optional per-question review record (status / methods)
  * answer-length bias: share of questions whose correct option is clearly the longest
    (more than 10% longer than every distractor), in English and Korean
Exit code 0 = OK, 1 = errors found.
"""
import difflib
import json
import os
import re
import sys
from collections import Counter

DIFFICULTIES = {"Beginner", "Intermediate", "Advanced"}
BANNED = [r"guarantee[sd]? (a )?pass", r"합격(을)? 보장(합니다|됩니다)", r"official NVIDIA training", r"NVIDIA 공식 교육(입니다| 과정입니다)"]
NEAR_DUP_RATIO = 0.90
LENGTH_CLEAR_MARGIN = 1.10      # "clearly longest" = correct > 110% of the longest distractor
LENGTH_CLEAR_MAX_SHARE = 0.15   # error if more questions than this are clearly longest
HANGUL = re.compile(r"[\uac00-\ud7a3]")
REVIEW_STATUS = {"code-verified", "doc-verified", "guide-aligned", "unverified"}
# code identifiers that must survive translation unchanged
CODE_TOKEN = re.compile(r"[A-Za-z_]\w*(?:[.:][A-Za-z_]\w*)+(?:\(\))?|\b[a-z]+[A-Z]\w*\b|@[^@\s]+@|</[^>]+>|\b\w+\.usd[acz]?\b|/[A-Z]\w*(?:/\w+)*")
CODE_TOKEN_IGNORE = {"e.g", "i.e"}
# core exam terms: English pattern -> accepted Korean forms
CORE_TERMS = {
    "stage": ("Stage", ["스테이지"]), "layer": ("Layers?", ["레이어"]), "prim": ("Prims?", ["프림"]),
    "composition": ("Composition", ["컴포지션"]), "payload": ("Payloads?", ["페이로드"]),
    "variant set": ("Variant sets?", ["배리언트 세트"]), "reference": ("References?|Referenced|Referencing", ["레퍼런스"]),
    "sublayer": ("Sublayers?", ["서브레이어"]), "relationship": ("Relationships?", ["릴레이션십"]),
    "attribute": ("Attributes?", ["어트리뷰트"]), "opinion": ("Opinions?", ["오피니언"]),
    "metadata": ("Metadata", ["메타데이터"]), "schema": ("Schemas?", ["스키마"]),
    "render delegate": ("Render delegates?", ["렌더 델리게이트"]), "prototype": ("Prototypes?", ["프로토타입"]),
}
# English uses where the word is not the USD concept (robotics "payload" = 가반하중)
CORE_TERM_EXCEPTIONS = {("Q-D3-027", "payload"), ("Q-D3-030", "payload")}


def en_word(pattern):
    return re.compile(r"(?<![A-Za-z])(?:" + pattern + r")(?![A-Za-z])", re.I)


def load(d, name):
    with open(os.path.join(d, name), encoding="utf-8") as f:
        return json.load(f)


def main():
    d = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
    cur, les, qs, src = (load(d, n) for n in ("curriculum.json", "lessons.json", "questions.json", "sources.json"))
    glossary = load(d, "glossary.json") if os.path.exists(os.path.join(d, "glossary.json")) else None
    errors, warnings = [], []
    err = errors.append

    source_ids = [s["id"] for s in src["sources"]]
    for k, v in Counter(source_ids).items():
        if v > 1:
            err(f"duplicate source id {k}")
    for s in src["sources"]:
        if not s.get("url", "").startswith("https://"):
            err(f"source {s['id']} has no https url")
    source_ids = set(source_ids)

    objectives = {o["id"]: (dm["id"], o) for dm in cur["domains"] for o in dm["objectives"]}
    if sum(dm["weightPercent"] for dm in cur["domains"]) != 100:
        err("domain weights do not sum to 100")

    lessons = {l["id"]: l for l in les["lessons"]}
    if len(lessons) != len(les["lessons"]):
        err("duplicate lesson ids")
    for l in les["lessons"]:
        for f in ("title", "titleKo", "summaryEn", "explanationKo", "codeExamples", "sourceIds", "roboticsUseCaseKo",
                  "summaryKo", "confusingTermsKo", "examPhrasesKo", "commonMistakesKo", "keyTerms"):
            if not l.get(f):
                err(f"{l['id']}: missing {f}")
        if l["difficulty"] not in DIFFICULTIES:
            err(f"{l['id']}: bad difficulty")
        for k, item in enumerate(l.get("summaryKo", [])):
            if not HANGUL.search(item):
                err(f"{l['id']}: summaryKo[{k}] has no Korean text")
        for k, c in enumerate(l.get("confusingTermsKo", [])):
            if len(c.get("terms", [])) < 2 or not HANGUL.search(c.get("differenceKo", "")):
                err(f"{l['id']}: confusingTermsKo[{k}] needs >=2 terms and a Korean differenceKo")
        for k, ph in enumerate(l.get("examPhrasesKo", [])):
            if not ph.get("en") or not HANGUL.search(ph.get("ko", "")):
                err(f"{l['id']}: examPhrasesKo[{k}] needs en and Korean ko")
        for t in l.get("keyTerms", []):
            if not t.get("ko") or not t.get("definitionKo"):
                err(f"{l['id']}: keyTerm {t.get('term')} missing ko/definitionKo")
        for o in l["objectiveIds"]:
            if o not in objectives:
                err(f"{l['id']}: unknown objective {o}")
            elif objectives[o][0] != l["domainId"]:
                err(f"{l['id']}: objective {o} not in {l['domainId']}")
        for s in l["sourceIds"]:
            if s not in source_ids:
                err(f"{l['id']}: unknown source {s}")
    for m in cur["modules"]:
        for lid in m["lessonIds"]:
            if lid not in lessons:
                err(f"module {m['id']}: unknown lesson {lid}")

    qids = [q["id"] for q in qs["questions"]]
    for k, v in Counter(qids).items():
        if v > 1:
            err(f"duplicate question id {k}")
    qset = set(qids)
    per_obj, per_dom = Counter(), Counter()
    ko_copied, review_counts = [], Counter()
    for q in qs["questions"]:
        i = q["id"]
        if q["difficulty"] not in DIFFICULTIES:
            err(f"{i}: bad difficulty")
        if q["objectiveId"] not in objectives:
            err(f"{i}: unknown objective")
        elif objectives[q["objectiveId"]][0] != q["domainId"]:
            err(f"{i}: objective/domain mismatch")
        for lid in q["lessonIds"]:
            if lid not in lessons:
                err(f"{i}: unknown lesson {lid}")
            elif i not in lessons[lid]["questionIds"]:
                err(f"{i}: not listed in {lid}.questionIds")
        for s in q["sourceIds"]:
            if s not in source_ids:
                err(f"{i}: unknown source {s}")
        opts = q["options"]
        if len(opts) != 4 or [o["id"] for o in opts] != ["A", "B", "C", "D"]:
            err(f"{i}: options must be A-D")
        correct = [o["id"] for o in opts if o["correct"]]
        if len(correct) != 1 or correct[0] != q["answer"]:
            err(f"{i}: answer mismatch {correct} vs {q['answer']}")
        texts = [o["text"].strip().lower() for o in opts]
        if len(set(texts)) != 4:
            err(f"{i}: duplicate option texts")
        for o in opts:
            if not o.get("explanationKo"):
                err(f"{i}: option {o['id']} missing explanationKo")
        if not q.get("explanationKo"):
            err(f"{i}: missing explanationKo")
        # Korean question bank
        if not q.get("stemKo") or not HANGUL.search(q["stemKo"]):
            err(f"{i}: missing Korean stemKo")
        for o in opts:
            if not o.get("textKo"):
                err(f"{i}: option {o['id']} missing textKo")
            elif not HANGUL.search(o["textKo"]):
                ko_copied.append(f"{i}{o['id']}")
                if o["textKo"] != o["text"]:
                    err(f"{i}: option {o['id']} textKo has no Korean and differs from text")
        pairs = [(q["stem"], q.get("stemKo", ""), "stem")] + [(o["text"], o.get("textKo", ""), o["id"]) for o in opts]
        for en, ko, where in pairs:
            for tok in set(CODE_TOKEN.findall(en)) - CODE_TOKEN_IGNORE:
                if tok not in ko:
                    err(f"{i} {where}: code token '{tok}' not preserved in Korean text")
        for key, (pat, kos) in CORE_TERMS.items():
            if (i, key) in CORE_TERM_EXCEPTIONS or not en_word(pat).search(q["stem"]):
                continue
            stem_ko = q.get("stemKo", "")
            if en_word(pat).search(stem_ko):
                continue
            if any(k in stem_ko for k in kos):
                warnings.append(f"{i}: '{key}' appears in Korean without the English term")
            else:
                err(f"{i}: core term '{key}' in stem but missing from stemKo")
        rv = q.get("review")
        if rv is not None:
            if rv.get("status") not in REVIEW_STATUS or not rv.get("methods"):
                err(f"{i}: bad review record")
            review_counts[rv.get("status")] += 1
        per_obj[q["objectiveId"]] += 1
        per_dom[q["domainId"]] += 1

    for l in les["lessons"]:
        for qid in l["questionIds"]:
            if qid not in qset:
                err(f"{l['id']}: unknown question {qid}")

    for dm in cur["domains"]:
        if per_dom[dm["id"]] != dm["targetQuestionCount"]:
            err(f"{dm['id']}: {per_dom[dm['id']]} questions, target {dm['targetQuestionCount']}")
        for o in dm["objectives"]:
            if per_obj[o["id"]] != o["targetQuestionCount"]:
                err(f"objective {o['id']}: {per_obj[o['id']]} questions, target {o['targetQuestionCount']}")

    # duplicates: exact stem+code, then near-duplicate stems (excluding code-reading prompts)
    seen = {}
    for q in qs["questions"]:
        key = (q["stem"].strip().lower(), (q.get("code") or {}).get("source", ""))
        if key in seen:
            err(f"{q['id']}: duplicate of {seen[key]}")
        seen[key] = q["id"]
    stems = [(q["id"], re.sub(r"\W+", " ", q["stem"].lower()).strip()) for q in qs["questions"] if not q.get("code")]
    for a in range(len(stems)):
        for b in range(a + 1, len(stems)):
            r = difflib.SequenceMatcher(None, stems[a][1], stems[b][1]).ratio()
            if r >= NEAR_DUP_RATIO:
                warnings.append(f"near-duplicate stems {stems[a][0]} / {stems[b][0]} ({r:.2f})")

    # glossary integrity and forbidden Korean spellings
    if glossary is None:
        err("glossary.json missing")
    else:
        gids = [g["id"] for g in glossary["terms"]]
        if len(gids) != len(set(gids)):
            err("duplicate glossary ids")
        if len({g["term"].lower() for g in glossary["terms"]}) != len(gids):
            err("duplicate glossary terms")
        for g in glossary["terms"]:
            if not g.get("ko") or not g.get("definitionKo") or not g.get("displayKo"):
                err(f"glossary {g['id']}: missing ko/displayKo/definitionKo")
            for lid in g.get("lessonIds", []):
                if lid not in lessons:
                    err(f"glossary {g['id']}: unknown lesson {lid}")
            for sid in g.get("sourceIds", []):
                if sid not in source_ids:
                    err(f"glossary {g['id']}: unknown source {sid}")
        ko_texts = []
        for q in qs["questions"]:
            ko_texts += [(q["id"], q.get("stemKo", "")), (q["id"], q["explanationKo"])]
            ko_texts += [(q["id"], o.get("textKo", "") + " " + o["explanationKo"]) for o in q["options"]]
        for l in les["lessons"]:
            ko_texts += [(l["id"], json.dumps([l["explanationKo"], l.get("summaryKo"), l.get("confusingTermsKo"),
                                                l.get("examPhrasesKo"), l["commonMistakesKo"], l["roboticsUseCaseKo"]],
                                               ensure_ascii=False))]
        for g in glossary["terms"]:
            for bad in g.get("avoidKo", []):
                for owner, t in ko_texts:
                    # "오피니언(의견)" style glosses in parentheses are allowed
                    if bad in t.replace(f"({bad})", ""):
                        err(f"{owner}: uses '{bad}' (glossary {g['id']} prefers '{g['ko']}')")

    blob = json.dumps([les, qs, cur], ensure_ascii=False)
    for pat in BANNED:
        for m in re.finditer(pat, blob, flags=re.I):
            ctx = blob[max(0, m.start() - 40): m.end() + 10]
            if "않" not in ctx and "not" not in ctx.lower():
                err(f"disallowed claim matched '{pat}': ...{ctx}...")

    diff = Counter(q["difficulty"] for q in qs["questions"])
    ans = Counter(q["answer"] for q in qs["questions"])
    print(f"lessons={len(lessons)} questions={len(qids)} sources={len(source_ids)}")
    print("per domain:", dict(sorted(per_dom.items())))
    print("difficulty:", dict(diff), "| answer letters:", dict(sorted(ans.items())))
    # answer-length bias
    for lang, field in (("en", "text"), ("ko", "textKo")):
        clear, rank = [], Counter()
        for q in qs["questions"]:
            lens = {o["id"]: len(o.get(field, "")) for o in q["options"]}
            c = lens[q["answer"]]
            w = [v for k, v in lens.items() if k != q["answer"]]
            rank[1 + sum(v > c for v in w)] += 1
            if c > LENGTH_CLEAR_MARGIN * max(w):
                clear.append(q["id"])
        share = len(clear) / len(qs["questions"])
        print(f"length bias [{lang}]: correct clearly longest in {len(clear)} ({share:.0%}); "
              f"length rank of correct option 1..4 = {[rank[r] for r in (1, 2, 3, 4)]}")
        if share > LENGTH_CLEAR_MAX_SHARE:
            err(f"answer-length bias [{lang}]: {len(clear)} questions have a clearly longest correct option")
        elif clear:
            warnings.append(f"[{lang}] correct option clearly longest: {', '.join(clear)}")
    n_opts = sum(len(q["options"]) for q in qs["questions"])
    n_stem_ko = sum(1 for q in qs["questions"] if q.get("stemKo"))
    n_text_ko = sum(1 for q in qs["questions"] for o in q["options"] if o.get("textKo"))
    print(f"korean: stemKo {n_stem_ko}/{len(qids)}, textKo {n_text_ko}/{n_opts} "
          f"({len(ko_copied)} options kept verbatim because they are code/identifiers only)")
    if review_counts:
        print("review:", dict(sorted(review_counts.items())))
    if glossary:
        print(f"glossary terms={len(glossary['terms'])}")
    for w in warnings:
        print("WARN", w)
    for e in errors:
        print("ERROR", e)
    print("OK" if not errors else f"{len(errors)} error(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
