# v4.0 stage 9 — explicit question assumptions and regression screening
Baseline: PR #147 head 6e824b6eb6de02283fc468c6bf9882fe20939cb9. No main merge or release.

## Revised active items
- QM-02-010: same-schema tool support rather than universal interpretation.
- QM-02-014: resolved stage metersPerUnit; world-space length; no automatic geometry conversion.
- QM-03-015: explicitly no scale transform on cube or ancestors; edge length.
- QM-05-015: visibility rather than deactivation; session-layer visibility specifically.
- QM-05-046, QM-06-046, QM-08-045: renderer switch itself versus host application saves/settings; supported delegates.
- QM-06-029: property-level contribution diagnosis, not proof of whole-stage layer absence.
- QM-06-024: restore omitted Robot_04 identifier in Korean choice D.
- QM-02-038: missing/unresolved textures as a candidate diagnosis, verify resolution on farm.
- QM-03-024, QM-07-025: shared source changes can affect dependent shots without overriding transforms; writable and saved source explicitly in QM-07-025.
- QM-06-022: LoadAll with reachable active payloads, resolvable assets and no population restriction.

## Readback results
850 canonical questions, 3400 choices, 30 lessons: zero missing bilingual stems/options/rationales, incorrect answer keys, objective/lesson link mismatches or leading answer letter mismatches. All ten 55-question shards match the corresponding canonical mock records exactly (550/550). Exactly 13 canonical mock records changed relative to stage 8; prior records archived byte-for-byte at JSON object level. Archive now 19 records (previous 6 + 13); all 19 yield distinct current/previous revision hashes with unchanged correct choice IDs and ordering. index.html changes only the archive reader expected count. Existing service worker already includes the same archive path. No state schema, timed rules, lesson content or cache version change. Regression assertions added to tools/check-content-expansion.mjs; full CI and browser tests not yet established by these readback checks.

## Remaining gates
78 correct-choice absolute-expression candidates were listed in stage 8; candidate screening is not proof of errors or full independent semantic audit. Targeted corrections above do not certify all candidates or all 850 questions. Review other candidates and all items independently; verify hints/related concepts and lesson prerequisites, run full CI, actual saved-draft restoration, language-mode browser tests and runtime examples, then verify deployed cache. Hold production. No production deployment requested in this stage.

## References
- https://openusd.org/release/api/group___usd_geom_linear_units__group.html
- https://openusd.org/release/glossary.html
- https://openusd.org/release/api/class_usd_stage.html
- https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html
- https://docs.nvidia.com/learn-openusd/latest/scene-description-blueprints/schemas.html
