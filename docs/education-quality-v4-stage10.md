# v4.0 stage 10 — final audit checkpoint (2026-12-15)
Baseline: stage 9 PR #148, fe9ee7774e3fed547541f8f76972a375a857535d. This is a targeted checkpoint, NOT a completed semantic certification. Separate branch because the initially intended stage10 branch already existed.

## Official scope
Public NVIDIA exam page: 60 min, 50–60 multiple choice, English, no hands-on lab; D1/D2/D3/D4 weights 27/26/24/23. The study guide is provisional and Python exercises are optional at associate level. 30 lesson titles correspond to the published 30 topics (7/7/8/8); each has linked questions. Effective bank counts 231/218/202/199 (850 total). Title mapping is not proof of full learning coverage.

## Targeted changes
- Q-D2-025 and L-D2-04: default initial policy LoadAll, distinguish resolvable reachable active payloads from guaranteed load success.
- Q-D3-030, Q-D3-063 and L-D3-05: generic authored attribute readability versus registered definition/fallback and application semantics.
- QM-09-038 and L-D3-05: codeless schema generated resources and plugin metadata; no compiled C++ schema classes, but registration is required. M9 shard synchronized.
- Archive 4 previous question revisions, retain answer IDs and choice order; archive expected count 23. Add archive regression assertions. No version/cache bump, scoring, state schema or workflow changes.

## Readback
850 unique canonical items, 3400 options, 30 lessons and 53 examples. No missing bilingual stems, options, explanations, invalid answer keys or checked objective links. All four modified records have archived prior versions and unchanged correct answer and option ID order. M9 matches canonical records. Remaining shards were not modified in this pass; full fresh parity and CI still required.
Stage 9 baseline: 63 correct-choice absolute-language candidates identified by the regex always|never|only|all|every|guarantee|must (candidate list is not a defect count). Targeted four corrections above are not a full disposition of every candidate or all 850 questions.

## Existing runtime evidence
Stage 9 CI https://github.com/acestarkzip/sssrobotics-academy/actions/runs/49471538793 : Python 3.11, usd-core 25.11, 31 Python examples executed, 16 USDA parsed, 4 shell syntax checks, 2 non-executable teaching examples, 30 SVG XML/field checks, 0 failures. Representative output assertions only. External assets, actual shell execution, visual/semantic accuracy and actual novice outcomes remain unverified. Fresh candidate CI required.

## Hold criteria
Full independent item-by-item bilingual technical audit, question-specific hints and explanation alignment, lesson-only prerequisite/solution evidence, all prior overlapping PRs reconciled, full candidate CI and Chromium/Firefox/WebKit regressions, saved attempts, offline/cache and post-deploy verification. Do not merge or deploy until these gates pass. No production changes by this checkpoint.

## References
https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/
https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html
https://openusd.org/25.11/api/class_usd_stage.html
https://openusd.org/25.11/tut_generating_new_schema.html
