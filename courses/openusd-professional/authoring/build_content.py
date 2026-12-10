#!/usr/bin/env python3
"""Build courses/openusd-professional/content/*.json from the authoring sources.

  python3 build_content.py          # build + run every code example and question check

Steps: lessons (PM01, PM02) -> questions (options shuffled, correct position balanced A-D)
-> run code examples and question checks in isolated interpreters -> write JSON + log.
Requires usd-core. The build fails if any example or check fails."""
import json, os, random, subprocess, sys, datetime
from pxr import Usd

HERE = os.path.dirname(os.path.abspath(__file__))
COURSE = os.path.dirname(HERE)
OUT = os.path.join(COURSE, "content")
sys.path.insert(0, HERE)
import lessons_pm01, lessons_pm02, q_pm01, q_pm02, sources_data

TODAY = "2026-12-10"
USD_VERSION = ".".join(map(str, Usd.GetVersion()))
PRELUDE = "from pxr import Usd, Sdf, UsdGeom, UsdShade, UsdUtils, Vt, Gf, Tf, Sdr, Kind\n"

# Extra end-to-end checks for questions whose answer is a code completion.
EXTRA_CHECKS = {
 "PQ-D8-012": '''from pxr import Usd, UsdGeom, UsdShade, Sdf
stage = Usd.Stage.CreateInMemory()
mat = UsdShade.Material.Define(stage, "/Looks/Team")
surf = UsdShade.Shader.Define(stage, "/Looks/Team/Surface"); surf.CreateIdAttr("UsdPreviewSurface")
reader = UsdShade.Shader.Define(stage, "/Looks/Team/Reader"); reader.CreateIdAttr("UsdPrimvarReader_float3")
result = reader.CreateOutput("result", Sdf.ValueTypeNames.Float3)
reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor')
surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)
mat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), "surface")
src = surf.GetInput("diffuseColor").GetConnectedSources()[0][0]
assert src.source.GetPath() == reader.GetPath() and src.sourceName == "result"
# wrong direction: connecting an output to an input does not make the input connected
s2 = Usd.Stage.CreateInMemory()
sf = UsdShade.Shader.Define(s2, "/M/S"); rd = UsdShade.Shader.Define(s2, "/M/R")
res = rd.CreateOutput("result", Sdf.ValueTypeNames.Float3)
inp = sf.CreateInput("diffuseColor", Sdf.ValueTypeNames.Color3f)
res.ConnectToSource(inp)
assert not inp.HasConnectedSource()
print("CHECK OK")
''',
}


def run_py(code, timeout=120):
    p = subprocess.run([sys.executable, "-I", "-c", code], capture_output=True, text=True, timeout=timeout)
    return p.returncode, p.stdout, p.stderr


def question_check_script(q):
    if q["code"]:
        lang, src = q["code"]
        return (PRELUDE + "import io, contextlib\n_buf = io.StringIO(); err = ''\n"
                f"_src = {src!r}\n"
                "try:\n    with contextlib.redirect_stdout(_buf):\n        exec(_src, globals())\n"
                "except Exception as _e:\n    err = type(_e).__name__ + ': ' + str(_e)\n"
                "out = _buf.getvalue().strip()\n"
                f"assert ({q['check']}), (out, err)\nprint('CHECK OK')\n")
    return PRELUDE + q["check"] + "\nassert ok\nprint('CHECK OK')\n"


def balanced_positions(n, seed=20261210):
    base = [i % 4 for i in range(n)]
    rng = random.Random(seed)
    for _ in range(200):           # avoid runs of 3+ identical answers
        rng.shuffle(base)
        if all(not (base[i] == base[i-1] == base[i-2]) for i in range(2, n)):
            return base
    return base


def build_questions(lesson_ids, log):
    raw = q_pm01.QUESTIONS + q_pm02.QUESTIONS
    ids = [q["id"] for q in raw]
    assert len(ids) == len(set(ids)), "duplicate question id"
    positions = balanced_positions(len(raw))
    out = []
    for q, pos in zip(raw, positions):
        assert q["lesson"] in lesson_ids, q["id"]
        rng = random.Random(q["id"])
        wrong = q["options"][1:]
        rng.shuffle(wrong)
        ordered = wrong[:pos] + [q["options"][0]] + wrong[pos:]
        options = [{"id": "ABCD"[i], "text": t, "textKo": tk, "correct": (o is q["options"][0]), "explanationKo": ex}
                   for i, (o, (t, tk, ex)) in enumerate(zip(ordered, ordered))]
        review = {"reviewedOn": TODAY}
        checks = []
        if q["check"]:
            checks.append(("inline", question_check_script(q)))
        if q["id"] in EXTRA_CHECKS:
            checks.append(("extra", EXTRA_CHECKS[q["id"]]))
        if checks:
            for kind, script in checks:
                rc, so, se = run_py(script)
                ok = rc == 0 and "CHECK OK" in so
                log["questionChecks"].append({"id": q["id"], "kind": kind, "result": "pass" if ok else "fail",
                                              **({} if ok else {"stderr": se[-600:]})})
                if not ok:
                    raise SystemExit(f"question check failed: {q['id']} ({kind})\n{se[-1500:]}")
            review.update(status="code-verified", methods=[f"usd-core-{USD_VERSION}-execution", "official-docs"])
        else:
            review.update(status="doc-verified", methods=["official-docs"])
        if q["noteKo"]:
            review["noteKo"] = q["noteKo"]
        domain = "PD" + q["id"].split("-D")[1].split("-")[0]
        item = {"id": q["id"], "domainId": domain, "taskId": q["task"], "secondaryTaskIds": q["secondary"],
                "lessonIds": [q["lesson"]], "difficulty": q["difficulty"], "type": "single-choice",
                "format": q["qtype"], "stem": q["stem"], "stemKo": q["stemKo"]}
        if q["code"]:
            item["code"] = {"language": q["code"][0], "source": q["code"][1]}
        item.update(options=options, answer=options[pos]["id"], explanationKo=q["explanationKo"],
                    sourceIds=q["sources"], tags=[q["qtype"]], review=review)
        assert options[pos]["correct"]
        out.append(item)
    return out


def build_lessons(log):
    lessons = []
    for module_id, src in (("PM01", lessons_pm01.LESSONS), ("PM02", lessons_pm02.LESSONS)):
        for order, l in enumerate(src, 1):
            l = dict(l)
            l["moduleId"] = module_id
            l["order"] = order
            for cx in l["codeExamples"]:
                if cx["language"] != "python":
                    raise SystemExit("only python examples are expected in this batch")
                rc, so, se = run_py(cx["code"])
                ok = rc == 0
                log["codeExamples"].append({"id": cx["id"], "result": "pass" if ok else "fail",
                                            "stdoutTail": so.strip().splitlines()[-3:], **({} if ok else {"stderr": se[-600:]})})
                if not ok:
                    raise SystemExit(f"code example failed: {cx['id']}\n{se[-1500:]}")
                cx["verification"] = {"status": "code-verified", "usdCore": USD_VERSION, "checkedOn": TODAY}
            lessons.append(l)
    return lessons


def main():
    os.makedirs(OUT, exist_ok=True)
    log = {"runAt": TODAY, "python": sys.version.split()[0], "usdCoreVersion": USD_VERSION,
           "codeExamples": [], "questionChecks": []}
    lessons = build_lessons(log)
    lesson_ids = {l["id"] for l in lessons}
    questions = build_questions(lesson_ids, log)
    by_lesson = {}
    for q in questions:
        by_lesson.setdefault(q["lessonIds"][0], []).append(q["id"])
    key_order = ["id", "moduleId", "taskIds", "order", "title", "titleKo", "difficulty", "estimatedMinutes",
                 "prerequisiteLessonIds", "associateLessonIds", "summaryEn", "keyPointsEn", "explanationKo",
                 "keyTerms", "codeExamples", "roboticsUseCaseKo", "commonMistakesKo", "summaryKo",
                 "confusingTermsKo", "examPhrasesKo", "sourceIds", "labIds", "questionIds"]
    lessons = [{k: ({**l, "questionIds": by_lesson.get(l["id"], [])})[k] for k in key_order} for l in lessons]

    design = json.load(open(os.path.join(COURSE, "curriculum.draft.json"), encoding="utf-8"))
    produced = {l["id"] for l in lessons}
    for l in design["lessons"]:
        l["status"] = "produced" if l["id"] in produced else "planned"
    for d in design["domains"]:
        d["producedQuestionCount"] = sum(1 for q in questions if q["domainId"] == d["id"])
    design["schemaVersion"] = "1.0.0"
    design["status"] = "batch 1 produced (PM01, PM02); remaining lessons planned"
    design["mockExamPlan"].update({
        "selection": "fixed A/B forms extracted from the full 280-item bank after it is complete",
        "rules": ["no item appears in both forms", "per-form domain counts = mockExamQuestionsPerForm",
                  "difficulty mix per form about 20/45/35 (Beginner/Intermediate/Advanced)",
                  "answer letters balanced within each form"],
        "status": "design only: forms are assembled after all modules are produced"})
    design["questionBankPlan"]["produced"] = len(questions)
    design["sourcesFile"] = "content/sources.json"

    sources = {"schemaVersion": "1.0.0", "verifiedAt": sources_data.VERIFIED_AT,
               "note": "Professional course sources. IDs use the PSRC- prefix and never collide with the Associate course.",
               "sources": [{"id": i, "title": t, "url": u, "publisher": p, "type": ty} for i, t, u, p, ty in sources_data.SOURCES]}
    qdoc = {"schemaVersion": "1.0.0", "course": "openusd-professional",
            "language": {"stem": "en", "options": "en", "stemKo": "ko", "optionsTextKo": "ko", "explanations": "ko"},
            "answerFormat": "options[].correct is true for exactly one option; 'answer' repeats that option id. Options are pre-shuffled.",
            "questions": questions}
    ldoc = {"schemaVersion": "1.0.0", "course": "openusd-professional", "language": "en+ko", "lessons": lessons}

    def dump(name, obj):
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            json.dump(obj, f, ensure_ascii=False, indent=2)
            f.write("\n")
    dump("lessons.json", ldoc)
    dump("questions.json", qdoc)
    dump("curriculum.json", design)
    dump("sources.json", sources)
    dump("verification-log.json", log)
    print(f"lessons {len(lessons)}, questions {len(questions)}, code examples {len(log['codeExamples'])} pass, "
          f"question checks {len(log['questionChecks'])} pass (USD {USD_VERSION})")


if __name__ == "__main__":
    main()
