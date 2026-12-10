# SSS Robotics Academy – OpenUSD content pack

Course content for the first Academy track: preparation for the **NVIDIA-Certified Associate: OpenUSD Foundations and Workflows (NCA-OFW)** exam.

> This is independently produced study material. It is **not** an official NVIDIA training service, the questions are **original practice items** (not real exam questions), and it does **not** guarantee a passing result.

| File | Contents |
|---|---|
| `curriculum.json` | Exam facts, 4 domains with weights, 30 objectives, 10 modules (learning order + prerequisites), scheduling hints, mock-exam config |
| `lessons.json` | 30 lessons (one per official objective): English concepts, Korean explanations, key terms, 53 code examples, robotics use cases, common mistakes |
| `questions.json` | 200 original multiple-choice questions (English) with a Korean explanation for the answer **and for every option** |
| `sources.json` | 49 official reference URLs (NVIDIA exam page, Learn OpenUSD, openusd.org, AOUSD) |
| `tools/validate_content.py` | Validation script (standard library only) |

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

## Schema (v1.0.0)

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
  "code": { "language": "python", "source": "..." },      // optional
  "options": [
    { "id": "A", "text": "...", "correct": false, "explanationKo": "why this option is wrong" },
    { "id": "B", "text": "...", "correct": true,  "explanationKo": "why this option is right" }
    // always exactly 4 options A-D, exactly one correct
  ],
  "answer": "B",
  "explanationKo": "overall takeaway",
  "sourceIds": ["R10"],
  "tags": []
}
```

Options are already shuffled (answer letters are balanced). If the app shuffles again, keep each option's `explanationKo` attached to it.

### `curriculum.json`

`exam` (facts + `verifiedAt`), `domains[].objectives[]` (with `lessonIds` and `targetQuestionCount`), `modules[]` (`order`, `lessonIds`, `prerequisiteModuleIds`, `estimatedMinutes`), `supplementalTopics` (S1–S3 from the study guide), `scheduling` (per-lesson minutes; no fixed duration), `mockExam` (55 questions / 60 min, per-domain counts), `difficultyLevels`.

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
python3 content/tools/validate_content.py content
```

Checks IDs and cross-references, exactly one correct option per question, per-objective counts against `curriculum.json`, exact and near-duplicate stems, and disallowed claims.

In addition, while writing this pack every `python` code example (lessons and questions) was executed and every `usda` example was parsed with `usd-core` 26.11 (PyPI). Questions marked "실행 검증됨" in their explanation have answers confirmed by running the code. Shell examples (usdcat, usdzip, usdchecker, usdview, usdtree, usdresolve) were not executed; flags may vary by USD version.

## Known limitations

- The NVIDIA study guide is labelled provisional; re-check the official exam page before each cohort.
- Some docs.nvidia.com pages could not be fetched directly from the build environment; their URLs come from the official exam page's reading list.
- Hydra scene-index internals are intentionally covered only at a high level, matching the study guide's stated depth.
