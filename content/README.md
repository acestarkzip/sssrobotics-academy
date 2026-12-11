# SSS Robotics Academy – OpenUSD content pack

Course content for the first Academy track: preparation for the **NVIDIA-Certified Associate: OpenUSD Foundations and Workflows (NCA-OFW)** exam.

> This is independently produced study material. It is **not** an official NVIDIA training service, the questions are **original practice items** (not real exam questions), and it does **not** guarantee a passing result.

| File | Contents |
|---|---|
| `curriculum.json` | Exam facts, 4 domains with weights, 30 objectives, 10 modules (learning order + prerequisites), scheduling hints, mock-exam config |
| `lessons.json` | 30 lessons (one per official objective): English concepts, Korean explanations, key terms, 53 code examples, robotics use cases, common mistakes, Korean key-point summaries, confusing-term comparisons, exam phrases |
| `questions.json` | 200 original multiple-choice questions (English + Korean translation `stemKo` / `options[].textKo`) with a Korean explanation for the answer **and for every option**, plus a per-question `review` record |
| `sources.json` | 49 official reference URLs (NVIDIA exam page, Learn OpenUSD, openusd.org, AOUSD) |
| `glossary.json` | 144 exam terms (schema 1.1.0): English term, standard Korean form, definition, spellings to avoid, linked lessons/sources, plus optional detail, practice use case, exam phrases and comparisons |
| `CONTENT_REVIEW.md` | Quality review report (round 2): changed questions with before/after, verification methods, limitations |
| `tools/validate_content.py` | Data integrity + Korean coverage validator (standard library only) |
| `tools/run_code_examples.py` | Runs every Python example and parses every USDA example (needs `usd-core`) |
| `tools/verify_usd_behaviors.py` | Reproduces the USD behaviours that 49 answers depend on (needs `usd-core`) |

## Exam scope used (verified 2026-12-10)

- Source of truth: [official exam page](https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/) and the [NVIDIA study guide](https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html) (v0.4, which calls itself a *provisional* blueprint).
- 60 min, 50–60 MCQ, English, USD 125, Pass/Fail, valid 2 years.
- Domains: D1 Fundamentals 27% · D2 Composition 26% · D3 Workflow architecture 24% · D4 Value & ecosystem 23%.
- Objective IDs (`1.1` … `4.8`) follow the study guide's 30 tasks.

## Question distribution

| Domain | Questions | Beginner | Intermediate | Advanced |
|---|---|---|---|---|
| D1 | 54 | 20 | 22 | 12 |
| D2 | 52 | 16 | 22 | 14 |
| D3 | 48 | 16 | 24 | 8 |
| D4 | 46 | 17 | 21 | 8 |
| **Total** | **200** | **69** | **89** | **42** |

Correct answers are spread evenly over A–D (50/51/50/49).

## Schema (lessons/questions v1.1.0, others v1.0.0)

v1.1.0 only **adds** fields (`summaryKo`, `confusingTermsKo`, `examPhrasesKo` on lessons; `stemKo`, `options[].textKo`, `review` on questions). Every v1.0.0 field and ID is unchanged, so an app that reads v1.0.0 keeps working.

All files have a top-level `schemaVersion`. IDs are stable; the app should store progress by ID.

### ID conventions

| Kind | Format | Example |
|---|---|---|
| Domain | `D{n}` | `D2` |
| Objective | `{domain}.{n}` | `2.4` |
| Module | `M{nn}` | `M04` |
| Lesson | `L-D{domain}-{objective nn}` | `L-D2-04` (objective 2.4) |
| Question | `Q-D{domain}-{nnn}` | `Q-D2-031` |
| Code example | `CX-D{d}-{nn}-{a}` | `CX-D2-04-a` |
| Source | `R{nn}` (official reading number) or `SRC-*` | `R10`, `SRC-EXAM` |

### `lessons.json`

```jsonc
{
  "id": "L-D2-04", "domainId": "D2", "objectiveIds": ["2.4"], "order": 9,
  "title": "References and Payloads", "titleKo": "레퍼런스와 페이로드",
  "difficulty": "Intermediate", "estimatedMinutes": 35,
  "prerequisiteLessonIds": ["L-D2-03"],
  "summaryEn": "...", "keyPointsEn": ["..."],
  "explanationKo": "multi-paragraph Korean text (\n\n separated)",
  "keyTerms": [{ "term": "Payload", "ko": "페이로드", "definitionKo": "..." }],
  "codeExamples": [{ "id": "CX-D2-04-a", "language": "python|usda|shell|text", "title": "...", "code": "...", "explanationKo": "..." }],
  "roboticsUseCaseKo": { "title": "...", "description": "..." },
  "commonMistakesKo": ["..."],
  "summaryKo": ["한국어 핵심 요약 (4개 내외)"],
  "confusingTermsKo": [{ "terms": ["Reference", "Payload"], "differenceKo": "..." }],
  "examPhrasesKo": [{ "en": "strongest opinion wins", "ko": "가장 강한 오피니언이 이긴다" }],
  "sourceIds": ["R09", "R10"],
  "questionIds": ["Q-D2-022", "..."]
}
```

### `questions.json`

```jsonc
{
  "id": "Q-D2-031", "domainId": "D2", "objectiveId": "2.4", "lessonIds": ["L-D2-04"],
  "difficulty": "Advanced", "type": "single-choice",
  "stem": "English question",
  "stemKo": "한국어 문제 (핵심 용어는 '레이어(Layer)'처럼 영어 병기)",
  "code": { "language": "python", "source": "..." },      // optional
  "options": [
    { "id": "A", "text": "...", "textKo": "한국어 선택지 (코드만 있는 선택지는 원문 그대로)", "correct": false, "explanationKo": "why this option is wrong" },
    { "id": "B", "text": "...", "correct": true,  "explanationKo": "why this option is right" }
    // always exactly 4 options A-D, exactly one correct
  ],
  "answer": "B",
  "explanationKo": "overall takeaway",
  "sourceIds": ["R10"],
  "tags": [],
  "review": { "status": "code-verified | doc-verified | guide-aligned", "methods": ["usd-core-26.11-execution", "official-docs"], "reviewedOn": "2026-12-10", "noteKo": "optional limitation note" }
}
```

Options are already shuffled (answer letters are balanced). If the app shuffles again, keep each option's `explanationKo` attached to it.

### `curriculum.json`

`exam` (facts + `verifiedAt`), `domains[].objectives[]` (with `lessonIds` and `targetQuestionCount`), `modules[]` (`order`, `lessonIds`, `prerequisiteModuleIds`, `estimatedMinutes`), `supplementalTopics` (S1–S3 from the study guide), `scheduling` (per-lesson minutes; no fixed duration), `mockExam` (55 questions / 60 min, per-domain counts), `difficultyLevels`.

### `glossary.json`

`{ policyKo, terms: [{ id: "G-001", term, ko, displayKo, definitionKo, avoidKo[], domainIds, lessonIds, sourceIds }] }`. `displayKo` is the "한국어(English)" form used on first mention. `avoidKo` lists spellings the validator rejects in Korean text.

Schema 1.1.0 (2026-12-11) adds **optional** fields; every 1.0.0 field and ID is unchanged, so existing readers keep working:

- `detailKo`: a longer beginner explanation.
- `useCaseKo`: a practice or robotics example.
- `examPhrases[]`: `{ en, ko }` exam-style English phrases with Korean meaning.
- `compareWith[]`: `{ term, differenceKo }` — a commonly confused term and how it differs (`term` is display text, not an ID).

Terms `G-113`…`G-144` were added in 1.1.0. Source: `/mnt/project-files/associate-improvement-build/glossary_ext.py` (do not hand-edit). A readable preview is in `content/improvement/glossary/GLOSSARY_PREVIEW.md`.

### `sources.json`

`{ id, title, url, publisher, type, readingId, domainIds }`. Every `sourceIds` entry in lessons and questions resolves here.

## Scheduling (no fixed study period)

The app builds the plan from the user's target date:

1. Walk `modules` by `order`, respecting `prerequisiteModuleIds`.
2. Spread lessons over the available days using `scheduling.lessonEstimatedMinutes`.
3. After each lesson, serve the questions listed in its `questionIds`.
4. Reserve about `recommendedReviewShare` (20%) of the period for wrong-answer review and the mock exam (`mockExam.domainQuestionCounts`).

## Mapping to the current `data.js` shape

The prototype `data.js` uses `{ title, en, ko, q, opts }` with the correct answer at `opts[0]`. An adapter could be:

```js
const byId = Object.fromEntries(questions.map(q => [q.id, q]));
const legacy = lessons.map(l => {
  const q = byId[l.questionIds[0]];
  const right = q.options.find(o => o.correct);
  return { title: l.title, en: l.summaryEn, ko: l.explanationKo.split("\n\n")[0],
           q: q.stem, opts: [right.text, ...q.options.filter(o => !o.correct).map(o => o.text)] };
});
```

## Quality checks

```bash
python3 content/tools/validate_content.py content   # standard library only
pip install usd-core
python3 content/tools/run_code_examples.py           # 61 examples, 0 failures expected
python3 content/tools/verify_usd_behaviors.py        # 39 behaviour checks
```

`validate_content.py` checks IDs and cross-references, exactly one correct option per question, per-objective counts against `curriculum.json`, exact and near-duplicate stems, disallowed claims, missing Korean text (questions, options, lesson Korean fields), code identifiers preserved verbatim in Korean text, core exam terms present in `stemKo`, glossary integrity, forbidden Korean spellings, and the `review` record.

Questions whose `review.status` is `code-verified` have answers confirmed by running `verify_usd_behaviors.py`. See `CONTENT_REVIEW.md` for the full review. Shell examples (usdcat, usdzip, usdchecker, usdview, usdtree, usdresolve) were not executed; flags may vary by USD version.

## Known limitations

- The NVIDIA study guide is labelled provisional; re-check the official exam page before each cohort.
- Some docs.nvidia.com pages could not be fetched directly from the build environment; their URLs come from the official exam page's reading list.
- Hydra scene-index internals are intentionally covered only at a high level, matching the study guide's stated depth.
- Answer-length bias was reduced in round 3: the correct option is clearly longest (>10% over every distractor) in 19/200 English and 9/200 Korean questions, down from 142/143 (see `CONTENT_REVIEW.md` §8). `validate_content.py` now fails if that share exceeds 15% and lists the remaining IDs as warnings.
