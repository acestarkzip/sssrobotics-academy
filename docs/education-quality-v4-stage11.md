# v4.0 stage 11 — integrated release checkpoint
Base: stage 10 PR #149 head 984471eb2d1d7161aff858f0129a7256dd4c6a31. Main at d0deff19f8f1dab5298d8af83fdb932e72078e59, stage 10 ahead 62, behind 0. New candidate PR targets main so complete release checks can run without merging stacked drafts.

## Changes
- Q-D1-004 rationale: distinction between possible contributions, actual authored opinions and resolved value.
- Q-D2-057: resaving alone does not change strength; scalar resolution distinguished from list/dictionary composition.
- QM-05-002 and QM-08-003: original per-property provenance not preserved by stage flattening; use original stage and resolve info or independent provenance records. M5/M8 shards updated.
- L-D1-01 matching bilingual provenance clarification. Archive 3 prior question revisions (26 total); no key or choice order changes. No state schema, scoring, cache or build version changes beyond the cumulative candidate.

## Direct readback and execution
850 unique canonical questions, 3400 options, 30 lessons; 0 missing bilingual fields, invalid keys or objective links in checked fields. 19 items with selected API-name patterns, zero tokens missing in linked lesson body (lexical test, not proof of learning sufficiency). 300 focused hints and 300 concept entries, zero stale stems or empty entries. 0 English option rationales <=7 words. 60 correct-choice absolute-language candidates (D1 8/D2 22/D3 16/D4 14), not an error count or fully reviewed list. 43 questions lack the literal Korean "다시 볼 곳:" marker; alternate review labels exist, not proof of broken links. Full question-by-question semantic and lesson-only reasoning evidence remains open.
Actual app recovery functions executed against M5/M8 synthetic 55-item timed drafts with 3/2 prior revisions respectively. Both preserved serialized question revisions, shuffled option IDs, answers, flags, position and original deadline exactly. Both rejected current-only and missing-archive recovery. Added same test to existing content expansion check. This does not test real user accounts, local storage, browser UI or cross-device sync.

## Overlap disposition
- #146–149 sequential ancestry retained (no separate merge needed for candidate). Do not close before verified main merge.
- #139: 300 item concepts already in candidate, 294 exact matches and 6 updated stems/content; retain latest data rather than replace. Full UI diff still needs review.
- #135: 16 shared files; 12 other paths include resources, audit and tests. #140: 11 shared files plus separate archive. #143: 3 shared paths plus tests/docs; reader detail outline, long-block cue and review bridge absent in current candidate. Not blindly merged, not discarded. Reconcile unique improvements at field/function level before calling consolidated release complete.
- Older expansion and Professional work not in this release scope.

## Evidence and gate
Stage 7 cumulative head: release, lesson-runtime, performance and E2E workflows succeeded (runs 49470263709, 49470263705, 49470263704, 49470263696). Stage 10 runtime workflow succeeded (49472755451). New main-target CI must pass, including Chromium/Firefox/WebKit, archive restore, offline and language regressions. Do not treat historical success as candidate pass. Full semantic/learning coverage and non-overwriting overlap reconciliation remain pending; HOLD production. No production changes.

References: https://openusd.org/release/api/class_usd_stage.html ; https://openusd.org/release/api/class_usd_references.html ; https://openusd.org/release/toolset.html ; https://openusd.org/release/api/flatten_utils_8h.html
