# v4.0 Stage 15 — targeted semantic evidence and reader navigation
Base: 73e202d4734aa3b32f721bdbd4de727af332a2a0. Candidate remains HOLD; not a completed full-bank audit.

## Targeted review
67 correct-choice absolute-expression matches in the broader regex screen; not confirmed errors. Read D1/D2 flagged stems, keys and general English rationale; closely inspected the following 10 items' bilingual stems/options, general rationale and linked lesson material. The evidence below identifies why the intended key is defensible under its conditions. It is not an independent review of every distractor rationale or proof of learner performance.

| Question / key | Lesson evidence and reasoning | Disposition |
|---|---|---|
| Q-D1-014 D | L-D1-02: relationships store target paths, not numeric time samples; multiple targets supported. Editing targets is distinct from animating them. | Revised general bilingual rationale and B Korean rationale; lesson clarified. |
| Q-D1-054 A | L-D1-07: pressure is a time-dependent typed value; metadata can be edited but has no time-sampling axis. | Revised general bilingual rationale and lesson. Key wording remains broad; explicit option revision requires archived prior version. |
| QM-05-005 D | L-D1-02: target lists are not time-sampled; a consumer may interpret a sampled selector attribute instead. | Lesson strengthened; no mock revision. |
| QM-07-011 C | L-D1-06: if resolved value source is a default of 0.75 without samples, numeric time 250 returns that default; playback range does not clamp queries. | Explicit bilingual lesson evidence added. |
| QM-07-015 C | L-D1-07: kind is metadata without time samples; it is editable, so read-only distractor fails. | Lesson clarified. |
| QM-09-014 B | L-D1-07: customData is metadata; typed sampled attribute represents time-varying pressure. | Lesson clarified. |
| QM-05-017 D | L-D2-01: abstract class prim can provide opinions to concrete prims; class is not deleted or itself a concrete rendered robot. | Lesson clarified. |
| QM-06-022 A | L-D2-04: Stage.Open defaults to LoadAll; all 40 reachable active resolvable payloads in stem meet conditions. | No key change. |
| Q-D2-030 B | L-D2-04: payload controls inclusion; path portability is separate; performance must be measured. | Revised general KO and distractor rationale; lesson clarified. |
| QM-08-023 D | L-D2-04: payload load policy does not automatically repair non-portable identifiers. | Lesson strengthened. |

Sources: https://openusd.org/release/api/class_usd_relationship.html ; https://openusd.org/dev/api/_usd__page__object_model.html ; https://openusd.org/release/api/class_usd_stage.html ; https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/references-payloads/what-are-payloads.html ; https://docs.nvidia.com/learn-openusd/latest/composition-basics/variant-sets.html .

## Integration and verification
Selectively imported #143 reader topic navigation functions, CSS and E2E test, without overwriting current language modes, question data or storage schema. Existing lesson text is not transformed by navigation. All 60 KO/EN detail sources: 268 Korean and 76 English valid ordered offsets, no invalid/out-of-range offsets; browser E2E still required. Remaining #143 enhancements and other PR unique changes are not claimed integrated.

Readback at 1d9d4b57b2afd7795a0eaa21dc1bf51350181bcb using app precedence: 850 unique questions, 3400 options, 30 lessons; zero missing required bilingual data, answer/key errors, objective-to-lesson link errors, or 550 fast-round projection mismatches. Changed practice pack revision signatures unchanged. 300 focused hints and 300 concept entries: no missing fields or stale stems. Targeted hint/concept pairs for Q-D1-014, Q-D1-054 and Q-D2-030 align with reasoning; this is not a full 300-item semantic audit.

Actual application questionRevision/serializeBank/restoreBankDraft functions extracted and executed on 10 synthetic 55-question timed drafts M1-M10: shuffled option IDs, answer selections, flags, position, start/end time and question revision signatures preserved in exact serialized round trip for all 10. This is direct function testing, not browser/account/cloud-sync proof.

## Gate
Full 850-item reasoning and 300-item help semantic review, original 56-expression residual list reconciliation, unique PR integration and final candidate browser CI remain incomplete. No main merge, production deploy or cache purge. Do not represent these targeted checks as complete release approval.
