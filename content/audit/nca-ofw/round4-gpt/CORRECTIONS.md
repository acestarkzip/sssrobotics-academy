# GPT R4 — scenario questions and revision preservation

Stacked on PR #58 (40fa62bf484ab02599edcfc4e4e41ea014ea191d). No main merge, no release. Rewrites GPT-001–007 to scenario/decision questions using official study guide objectives. Seven IDs and answer letters unchanged; question text and option text intentionally changed. Fresh review metadata records document review, not historical code execution. Existing 125-entry archive unchanged; separate 7-entry archive preserves previous revision fingerprints. Restoration uses composite question ID + revision across both archives; exact revision still required, fail closed if missing. New preview tests cover mixed generations and duplicate IDs across archives. Cache optional list includes new archive; release cache/version coordination deferred until integration. Inactive duplicate M1/M2 copy unchanged because app uses original pack. Static assertions verified 850 distinct active IDs, seven changed fingerprints and prior lookups. Browser/real-device and full CI not yet verified. Main moved during R3/R4; rebase/integration review before merge. Sources: https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html ; https://openusd.org/25.11/glossary.html ; https://openusd.org/25.11/api/class_usd_stage.html ; https://openusd.org/25.11/api/class_usd_attribute.html ; https://docs.nvidia.com/learn-openusd/latest/beyond-basics/custom-properties.html .

| ID | old revision | new revision |
|---|---|---|
| Q-D2-026 | a6be0aa2 | 87eaa575 |
| Q-D2-028 | 7333a9e5 | 2172634a |
| Q-D2-047 | f3113489 | 5949cf0d |
| Q-D3-023 | c591ed66 | 4eb44465 |
| Q-D3-028 | c75ab5c6 | 9a8a5070 |
| Q-D2-076 | 61858fba | e2efbffe |
| QM-01-010 | 74f4d36c | 99176a2f |
