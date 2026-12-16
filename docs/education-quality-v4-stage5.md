# v4.0 stage 5 — answer rationale audit (2026-12-15)

Scope: 850 active canonical questions, 3,400 choices. M1/M2 authoritative records take precedence over shadowed expansion entries. Structural coverage is not semantic certification.

| Domain | Questions | Choices | Short English rationales before | After |
| --- | ---: | ---: | ---: | ---: |
| D1 | 231 | 924 | 85 | 73 |
| D2 | 218 | 872 | 55 | 53 |
| D3 | 202 | 808 | 42 | 39 |
| D4 | 199 | 796 | 37 | 36 |
| Total | 850 | 3400 | 219 | 201 |

No missing Korean/English question or option rationales, mismatched correct option keys, missing lesson links, or identical option rationales within a question (normalized text). All practice question identity inputs remain unchanged. Seven main rationales and thirty option rationales across sixteen practice items were revised. No mock records, lesson content, answer keys, study state, or service worker changed in this stage.

## Targeted review

- Q-D1-006: traversal eligibility, parent prims, in-memory stage.
- Q-D1-011/012/016: relationship syntax, internal target mapping vs plain strings; external targets can fail.
- Q-D1-018/020: encoding vs extension, package not guaranteed compression savings.
- Q-D1-041: default-time query and schema fallback; stem still does not explicitly exclude schema fallback. Treat this as a remaining ambiguity before semantic certification.
- Q-D1-045/075: stronger default masking samples and per-component floating-point interpolation; Q-D1-075 stem does not specify numeric vector type, so the rationale states the intended assumption. Consider explicit stem revisions with archival protection.
- Q-D2-058/065: direct arc comparison, LIVERPS, loading versus strength.
- Q-D3-020/023/044: mutable path vs immutable inputs, manifest verification, customData not automatic optimization.
- Q-D4-032/051: loading vs structural sharing; traditional Hydra architecture vs newer scene-index architecture.

References checked:
- https://openusd.org/release/api/class_usd_stage.html
- https://openusd.org/release/api/class_usd_attribute.html
- https://openusd.org/24.08/api/class_usd_relationship.html
- https://docs.nvidia.com/learn-openusd/latest/stage-setting/usd-file-formats.html
- https://openusd.org/release/spec_usdz.html
- https://docs.nvidia.com/learn-openusd/latest/composition-basics/strength-ordering.html
- https://docs.nvidia.com/learn-openusd/latest/beyond-basics/value-resolution.html
- https://openusd.org/release/api/ar_page_front.html
- https://openusd.org/release/api/_usd__page__scenegraph_instancing.html
- https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html

## Remaining triage

The following 201 English option rationales are seven whitespace-delimited words or fewer. This is a screening heuristic, not evidence of an error: some concise rationales are sufficient. Longer rationales also require independent technical and educational review. In a later review, verify source, explain why the option does or does not meet the stem conditions, clarify prerequisites, and record a disposition for each entry. Do not claim actual novice comprehension without participant evidence.

| Domain | Question | Choice | Role | Words |
| --- | --- | --- | --- | ---: |
| D1 | Q-D1-008 | A | distractor | 7 |
| D1 | Q-D1-010 | A | distractor | 6 |
| D1 | Q-D1-013 | A | distractor | 6 |
| D1 | Q-D1-013 | D | distractor | 6 |
| D1 | Q-D1-014 | A | distractor | 6 |
| D1 | Q-D1-017 | B | distractor | 5 |
| D1 | Q-D1-017 | D | correct | 6 |
| D1 | Q-D1-026 | B | distractor | 7 |
| D3 | Q-D3-018 | A | correct | 7 |
| D3 | Q-D3-021 | D | correct | 6 |
| D3 | Q-D3-022 | A | distractor | 7 |
| D3 | Q-D3-024 | B | distractor | 7 |
| D3 | Q-D3-046 | D | distractor | 7 |
| D1 | Q-D1-067 | B | correct | 7 |
| D1 | Q-D1-067 | D | distractor | 7 |
| D3 | Q-D3-055 | B | distractor | 7 |
| D3 | Q-D3-056 | D | distractor | 7 |
| D3 | Q-D3-070 | D | distractor | 7 |
| D4 | Q-D4-057 | A | distractor | 7 |
| D1 | QM-01-004 | C | correct | 6 |
| D1 | QM-01-006 | B | distractor | 6 |
| D1 | QM-01-006 | C | distractor | 6 |
| D1 | QM-01-012 | A | correct | 7 |
| D1 | QM-01-014 | C | distractor | 7 |
| D2 | QM-01-016 | B | distractor | 6 |
| D2 | QM-01-016 | D | distractor | 7 |
| D2 | QM-01-017 | A | distractor | 7 |
| D2 | QM-01-017 | C | distractor | 4 |
| D2 | QM-01-018 | A | correct | 7 |
| D2 | QM-01-018 | B | distractor | 7 |
| D2 | QM-01-018 | C | distractor | 7 |
| D2 | QM-01-019 | C | distractor | 6 |
| D2 | QM-01-022 | A | correct | 4 |
| D2 | QM-01-024 | A | distractor | 5 |
| D2 | QM-01-026 | B | distractor | 7 |
| D2 | QM-01-029 | A | distractor | 7 |
| D3 | QM-01-032 | C | distractor | 6 |
| D3 | QM-01-032 | D | correct | 6 |
| D3 | QM-01-034 | A | correct | 6 |
| D3 | QM-01-034 | B | distractor | 5 |
| D3 | QM-01-034 | C | distractor | 4 |
| D3 | QM-01-034 | D | distractor | 7 |
| D3 | QM-01-037 | A | distractor | 6 |
| D3 | QM-01-039 | A | distractor | 6 |
| D3 | QM-01-039 | B | distractor | 7 |
| D3 | QM-01-039 | C | distractor | 5 |
| D3 | QM-01-042 | C | correct | 7 |
| D4 | QM-01-045 | B | distractor | 6 |
| D4 | QM-01-049 | B | distractor | 7 |
| D4 | QM-01-050 | A | distractor | 7 |
| D4 | QM-01-051 | A | distractor | 6 |
| D4 | QM-01-051 | B | correct | 7 |
| D4 | QM-01-054 | B | distractor | 7 |
| D4 | QM-01-054 | D | distractor | 7 |
| D1 | QM-02-004 | D | distractor | 7 |
| D1 | QM-02-006 | A | distractor | 7 |
| D4 | QM-02-044 | B | distractor | 7 |
| D4 | QM-02-048 | C | distractor | 7 |
| D4 | QM-02-051 | A | distractor | 7 |
| D4 | QM-02-052 | B | distractor | 7 |
| D1 | QM-03-003 | A | distractor | 6 |
| D1 | QM-03-006 | A | correct | 6 |
| D1 | QM-03-006 | B | distractor | 6 |
| D1 | QM-03-008 | A | distractor | 7 |
| D1 | QM-03-014 | B | correct | 6 |
| D2 | QM-03-017 | C | distractor | 7 |
| D2 | QM-03-018 | B | distractor | 6 |
| D3 | QM-03-030 | D | distractor | 7 |
| D3 | QM-03-039 | A | distractor | 4 |
| D3 | QM-03-039 | B | distractor | 6 |
| D1 | QM-04-001 | C | correct | 7 |
| D1 | QM-04-008 | C | distractor | 7 |
| D1 | QM-04-013 | B | distractor | 7 |
| D1 | QM-04-014 | A | distractor | 7 |
| D1 | QM-04-014 | C | distractor | 6 |
| D2 | QM-04-017 | A | distractor | 5 |
| D2 | QM-04-020 | C | distractor | 6 |
| D2 | QM-04-024 | C | distractor | 7 |
| D2 | QM-04-028 | B | distractor | 7 |
| D3 | QM-04-032 | B | distractor | 5 |
| D1 | QM-05-005 | A | distractor | 7 |
| D1 | QM-05-009 | C | distractor | 6 |
| D1 | QM-05-013 | B | distractor | 7 |
| D1 | QM-05-014 | C | correct | 7 |
| D1 | QM-05-015 | D | distractor | 7 |
| D2 | QM-05-018 | A | correct | 6 |
| D2 | QM-05-028 | B | distractor | 7 |
| D4 | QM-05-053 | D | distractor | 7 |
| D1 | QM-06-002 | B | distractor | 6 |
| D1 | QM-06-002 | C | distractor | 7 |
| D1 | QM-06-003 | B | distractor | 6 |
| D1 | QM-06-004 | C | distractor | 6 |
| D1 | QM-06-006 | A | distractor | 6 |
| D1 | QM-06-006 | B | distractor | 7 |
| D1 | QM-06-008 | A | distractor | 3 |
| D1 | QM-06-008 | B | distractor | 7 |
| D1 | QM-06-014 | A | distractor | 7 |
| D1 | QM-06-015 | C | distractor | 6 |
| D2 | QM-06-017 | A | distractor | 7 |
| D2 | QM-06-017 | D | distractor | 6 |
| D2 | QM-06-018 | B | distractor | 7 |
| D2 | QM-06-018 | D | distractor | 7 |
| D2 | QM-06-024 | A | distractor | 6 |
| D2 | QM-06-025 | B | distractor | 7 |
| D2 | QM-06-027 | C | distractor | 7 |
| D3 | QM-06-031 | A | distractor | 6 |
| D3 | QM-06-031 | B | distractor | 7 |
| D3 | QM-06-034 | D | distractor | 7 |
| D4 | QM-06-043 | B | distractor | 6 |
| D4 | QM-06-045 | B | distractor | 6 |
| D4 | QM-06-054 | B | distractor | 6 |
| D4 | QM-06-055 | A | distractor | 7 |
| D1 | QM-07-001 | D | distractor | 7 |
| D1 | QM-07-007 | B | distractor | 5 |
| D1 | QM-07-007 | C | distractor | 3 |
| D1 | QM-07-007 | D | distractor | 5 |
| D1 | QM-07-008 | A | distractor | 7 |
| D1 | QM-07-010 | D | distractor | 7 |
| D2 | QM-07-016 | D | distractor | 7 |
| D2 | QM-07-018 | D | distractor | 7 |
| D2 | QM-07-022 | A | distractor | 6 |
| D2 | QM-07-025 | C | distractor | 7 |
| D2 | QM-07-027 | D | distractor | 6 |
| D2 | QM-07-028 | D | distractor | 7 |
| D3 | QM-07-031 | C | distractor | 5 |
| D3 | QM-07-032 | A | distractor | 7 |
| D3 | QM-07-033 | C | distractor | 6 |
| D4 | QM-07-043 | C | distractor | 7 |
| D4 | QM-07-047 | B | distractor | 5 |
| D4 | QM-07-055 | A | distractor | 6 |
| D4 | QM-07-055 | C | distractor | 7 |
| D1 | QM-08-002 | D | distractor | 6 |
| D1 | QM-08-003 | B | distractor | 6 |
| D1 | QM-08-009 | C | distractor | 7 |
| D1 | QM-08-011 | B | distractor | 5 |
| D1 | QM-08-012 | B | distractor | 7 |
| D1 | QM-08-012 | D | distractor | 7 |
| D2 | QM-08-016 | A | distractor | 7 |
| D2 | QM-08-016 | B | distractor | 7 |
| D2 | QM-08-017 | C | distractor | 7 |
| D2 | QM-08-018 | D | distractor | 7 |
| D2 | QM-08-020 | C | distractor | 5 |
| D2 | QM-08-027 | A | distractor | 6 |
| D2 | QM-08-029 | A | distractor | 7 |
| D3 | QM-08-033 | C | distractor | 6 |
| D3 | QM-08-039 | B | distractor | 7 |
| D3 | QM-08-041 | C | distractor | 7 |
| D4 | QM-08-043 | C | distractor | 6 |
| D4 | QM-08-044 | A | distractor | 7 |
| D4 | QM-08-044 | C | distractor | 6 |
| D4 | QM-08-046 | C | distractor | 7 |
| D4 | QM-08-048 | B | distractor | 5 |
| D4 | QM-08-052 | B | distractor | 7 |
| D4 | QM-08-054 | B | distractor | 6 |
| D4 | QM-08-054 | C | distractor | 6 |
| D4 | QM-08-055 | A | distractor | 7 |
| D1 | QM-09-002 | C | distractor | 7 |
| D1 | QM-09-003 | C | distractor | 7 |
| D1 | QM-09-003 | D | distractor | 6 |
| D1 | QM-09-004 | C | distractor | 7 |
| D1 | QM-09-004 | D | distractor | 7 |
| D1 | QM-09-005 | A | distractor | 7 |
| D1 | QM-09-005 | C | distractor | 6 |
| D1 | QM-09-007 | C | distractor | 7 |
| D1 | QM-09-007 | D | distractor | 7 |
| D1 | QM-09-008 | B | distractor | 4 |
| D1 | QM-09-008 | C | distractor | 5 |
| D1 | QM-09-014 | C | distractor | 4 |
| D2 | QM-09-016 | B | distractor | 7 |
| D2 | QM-09-018 | B | distractor | 6 |
| D2 | QM-09-023 | D | distractor | 6 |
| D2 | QM-09-024 | D | distractor | 6 |
| D2 | QM-09-025 | A | distractor | 5 |
| D2 | QM-09-029 | B | distractor | 7 |
| D3 | QM-09-032 | D | distractor | 6 |
| D3 | QM-09-041 | B | distractor | 7 |
| D4 | QM-09-046 | A | distractor | 7 |
| D4 | QM-09-046 | C | distractor | 3 |
| D4 | QM-09-050 | D | distractor | 7 |
| D1 | QM-10-004 | C | distractor | 5 |
| D1 | QM-10-005 | A | distractor | 6 |
| D1 | QM-10-005 | C | distractor | 5 |
| D1 | QM-10-008 | A | distractor | 6 |
| D1 | QM-10-008 | C | distractor | 5 |
| D1 | QM-10-009 | D | distractor | 7 |
| D1 | QM-10-014 | A | distractor | 6 |
| D2 | QM-10-018 | B | distractor | 7 |
| D2 | QM-10-018 | D | distractor | 7 |
| D2 | QM-10-020 | C | distractor | 6 |
| D2 | QM-10-023 | A | distractor | 5 |
| D2 | QM-10-023 | B | distractor | 7 |
| D2 | QM-10-025 | A | distractor | 7 |
| D2 | QM-10-028 | A | distractor | 5 |
| D3 | QM-10-030 | C | distractor | 7 |
| D3 | QM-10-032 | C | distractor | 7 |
| D3 | QM-10-032 | D | distractor | 7 |
| D3 | QM-10-036 | D | distractor | 7 |
| D3 | QM-10-037 | C | distractor | 7 |
| D4 | QM-10-045 | A | distractor | 6 |
| D4 | QM-10-050 | C | distractor | 7 |
| D4 | QM-10-053 | C | distractor | 7 |

## Gate

Do not merge/deploy solely on structural checks. Fresh CI and browser regression are required. Independent semantic review of all 850 questions, lesson prerequisite coverage and learner comprehension remain outstanding.
