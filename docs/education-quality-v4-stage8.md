# v4.0 stage 8 — bilingual meaning and exception screening (2026-12-15)

Baseline: 96522a9c81ae7dbba0810a1b6384a78924cbc76a (PR #146). Stage 8 is a targeted semantic pass, not independent certification of every item.

## Readback evidence
- Active canonical set (M1/M2 authoritative over expansion duplicates): 850 questions, 3,400 options; 0 missing bilingual stems/options/main rationales/option rationales; 0 invalid single-choice answer keys.
- All 550 mock shard question objects exactly equal their canonical records after edits; no identity mismatch.
- All changed records differ only in Korean main and/or correct-choice rationale. Stems, choices, answer keys, IDs and prior revisions remain unchanged. No runtime or storage changes.
- No English option rationale of seven words or fewer remains at this revision (screen only, not proof of quality).
- At baseline, leading explicit answer letters had no mismatch. Numeric-token screen (digit matching, excluding ASCII identifier prefixes) flagged 50 pairs, mostly digit vs spelled-number translations. QM-06-024 option D omits Robot_04 in Korean; flag for identity-aware correction. Correct choices with English absolute terms (always, never, only, all, every, guarantee, must) flagged 78 for triage, not necessarily errors.

## Targeted Korean explanation corrections
| ID | Distinction |
| --- | --- |
| QM-02-010 | Shared schema requires support by consuming tool; no universal runtime compatibility |
| QM-02-014 | Stage-level linear units; arbitrary sublayer does not determine stage units; no automatic numeric conversion |
| QM-03-015 | Cube edge calculation assumes no scale transform; world-space metric |
| QM-03-037 | Custom attributes can have a declared type; shared registered fallback contract is different |
| QM-05-015 | Inactive prim remains on stage but is excluded from default traversal; descendants not composed; session-layer visibility rather than session-layer deactivation |
| QM-05-046, QM-06-046 | Renderer switch itself does not author layer data; host may save settings or other edits; classic Hydra vs scene index architecture |
| QM-06-029 | Property-stack absence only identifies lack of contribution to the property; cannot establish absence of layer across whole stage |

Updated canonical mock files (including corresponding shadow records where present) and M2/M3/M5/M6 shards. Re-read and compared actual stored records. Earlier explicit fixes Q-D1-041 (no authored default or fallback), Q-D1-075 (double3 linear interpolation), QM-01-014 (deactivation) are present and consistent with official references.

## Release blockers
- QM-02-010, QM-02-014, QM-03-015, QM-05-015, QM-05-046, QM-06-046 and QM-06-029 still have broad or ambiguous stem/choice wording; rationale clarification is not sufficient to certify the item. Correct using existing revision archive and regenerate shards, or document justified disposition. QM-06-024 option D translation omits Robot_04; identity-aware correction required.
- Full independent bilingual semantic audit, especially 78 absolute-language candidates and every other item, is not complete. Numeric/field checks cannot establish equivalence.
- Fresh CI, lesson/API runtime execution, browser tests in all modes, saved exam/review continuity and production cache verification are not performed by this pass. Do not merge/deploy as final semantic certification.

## Official references
- https://openusd.org/release/api/class_usd_attribute.html
- https://openusd.org/release/glossary.html
- https://openusd.org/release/api/group___usd_geom_linear_units__group.html
- https://openusd.org/release/api/class_usd_prim.html
- https://openusd.org/release/api/class_usd_property.html
- https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html
