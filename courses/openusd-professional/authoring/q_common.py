"""Helper to declare questions. The FIRST option passed is the correct one; the build
script shuffles options and balances the correct position across A-D."""

def Q(qid, lesson, task, difficulty, qtype, stem, stemKo, options, explanationKo,
      sources, code=None, check=None, secondary=None, noteKo=None):
    assert len(options) == 4 and all(len(o) == 3 for o in options), qid
    return {"id": qid, "lesson": lesson, "task": task, "secondary": secondary or [],
            "difficulty": difficulty, "qtype": qtype, "stem": stem, "stemKo": stemKo,
            "code": code, "options": options, "explanationKo": explanationKo,
            "sources": sources, "check": check, "noteKo": noteKo}
