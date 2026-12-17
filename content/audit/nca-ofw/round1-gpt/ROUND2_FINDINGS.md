# GPT Round 2 — Review pointer and first-lesson audit

Baseline 704b6b13fdd92c765cb21c54493a403c1a7944a6; same pinned snapshot as PR #55. 850 active questions (200+100 practice, 110 original M1/M2 + 440 M3–M10). M1/M2 original bank takes precedence, consistent with index.html expandQuestionPacks/loadBank. No production edits or release approval.

## Findings
- STEP_EXISTS_NOT_SEMANTICALLY_VERIFIED: 114
- NO_EXPLICIT_POINTER: 22
- PARAGRAPH_PENDING: 259
- OTHER_PENDING: 15
- STEP_NOT_FOUND: 440

Explicit step rule: line begins with a number followed by 단계 and punctuation/space in explanationKo; compare requested range against the referenced lesson by exact Korean title. Missing step numbers are structural candidates, not proof of an incorrect answer or broken UI anchor. 114 existing steps are not semantically verified; 259 paragraph pointers and 15 other pointers remain pending. Four cross-lesson references require intent review, not automatic rejection. No-pointer entries may have generic related-lesson guidance. See ROUND2_POINTER_AUDIT.csv for every active ID.

## Additional technical findings (proposed)
- GPT-021 P1 L-D1-01 step 7: property stack is a diagnostic list of contributing specs, not a reliable standalone value-resolution algorithm. Correct Korean explanation and English key points. Source: https://openusd.org/25.11/glossary.html
- GPT-022 P2 L-D1-01 step 3 and Q-D1-006 / QM-09-003 explanations: default traversal visits active, loaded, defined, non-abstract prims; don't claim all active defined prims unconditionally. Preserve question answer where the concrete loaded example makes it correct. Source: https://openusd.org/25.11/api/class_usd_stage.html
- GPT-023 P2 L-D1-01 code explanation: distinguish local root/session layer stacks (GetLayerStack) from used layers across composition (GetUsedLayers); keep API names optional. Same stage API source.
- GPT-024 P1 Q-D1-008: property stack is a useful first diagnostic, not sufficient to establish resolved winning value; revise stem and rationale to include actual resolution source, time and fallback. Source: https://openusd.org/25.11/glossary.html
- GPT-025 P1 cross-cutting review pointer: 440 explicit step number candidates across 27 lessons; replace fragile prose offsets with stable section IDs and validate target existence and meaning; keep numbering consistent in Korean and English. Never label all 440 as technical errors.

## Lesson depth signal
- L-D1-01: Korean explanation 2876 JS UTF-16 units, 2 code examples, 6 terms
- L-D1-02: Korean explanation 1601 JS UTF-16 units, 2 code examples, 4 terms
- L-D1-03: Korean explanation 1630 JS UTF-16 units, 2 code examples, 4 terms
- L-D1-04: Korean explanation 1223 JS UTF-16 units, 2 code examples, 3 terms
- L-D1-05: Korean explanation 1611 JS UTF-16 units, 2 code examples, 4 terms
- L-D1-06: Korean explanation 1616 JS UTF-16 units, 2 code examples, 4 terms
- L-D1-07: Korean explanation 1361 JS UTF-16 units, 2 code examples, 4 terms
- L-D2-01: Korean explanation 1678 JS UTF-16 units, 2 code examples, 5 terms
- L-D2-03: Korean explanation 1029 JS UTF-16 units, 2 code examples, 3 terms
- L-D2-04: Korean explanation 1507 JS UTF-16 units, 2 code examples, 4 terms
- L-D2-02: Korean explanation 2545 JS UTF-16 units, 2 code examples, 5 terms
- L-D2-07: Korean explanation 1293 JS UTF-16 units, 2 code examples, 3 terms
- L-D2-05: Korean explanation 1147 JS UTF-16 units, 2 code examples, 4 terms
- L-D2-06: Korean explanation 1677 JS UTF-16 units, 2 code examples, 4 terms
- L-D3-01: Korean explanation 1401 JS UTF-16 units, 2 code examples, 3 terms
- L-D3-02: Korean explanation 1155 JS UTF-16 units, 1 code examples, 3 terms
- L-D3-03: Korean explanation 1263 JS UTF-16 units, 2 code examples, 3 terms
- L-D3-04: Korean explanation 1380 JS UTF-16 units, 2 code examples, 4 terms
- L-D3-05: Korean explanation 1296 JS UTF-16 units, 2 code examples, 4 terms
- L-D3-06: Korean explanation 1341 JS UTF-16 units, 2 code examples, 3 terms
- L-D3-07: Korean explanation 1437 JS UTF-16 units, 2 code examples, 4 terms
- L-D3-08: Korean explanation 1127 JS UTF-16 units, 2 code examples, 4 terms
- L-D4-01: Korean explanation 1223 JS UTF-16 units, 1 code examples, 3 terms
- L-D4-02: Korean explanation 2201 JS UTF-16 units, 2 code examples, 6 terms
- L-D4-03: Korean explanation 1067 JS UTF-16 units, 1 code examples, 3 terms
- L-D4-04: Korean explanation 1646 JS UTF-16 units, 2 code examples, 4 terms
- L-D4-05: Korean explanation 1619 JS UTF-16 units, 1 code examples, 4 terms
- L-D4-06: Korean explanation 1304 JS UTF-16 units, 1 code examples, 4 terms
- L-D4-07: Korean explanation 1245 JS UTF-16 units, 1 code examples, 3 terms
- L-D4-08: Korean explanation 1064 JS UTF-16 units, 1 code examples, 3 terms
Counts alone do not establish educational quality. Review D3/D4 for worked decisions, diagrams, misconception comparisons and formative checks, without padding.

## Next gate
HOLD: individual semantic/bilingual review, all concept diagrams, paragraph meaning, supplements and cases, runtime/UI checks and Antigravity independent cross-review remain pending. Record each change with official evidence. Preserve original question revisions and in-flight sessions. No changes to main, operational content or deployment.
