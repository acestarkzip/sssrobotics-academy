# Independent semantic review — D1 first batch (2026-12-14 KST)

Scope: Q-D1-001 through Q-D1-008, read from the education QA branch after commit 2eac160ed5738580126923ed67c53ee5303c3245. Reviewed the English/Korean stem, keyed answer, four choices and both languages of each explanation. This is a manual source-based review of eight items, not a full-bank certification or a runtime test.

Primary references:
- https://openusd.org/release/glossary.html (stage, layer, prim, property, layer stack)
- https://openusd.org/release/api/class_usd_stage.html (session layer is optional, Save/SaveSessionLayers, default traversal)
- https://openusd.org/release/tut_traversing_stage.html
- https://openusd.org/release/api/class_usd_property.html (property stack)
- https://openusd.org/release/api/class_usd_attribute.html (time-specific resolve info)

| Item | Key | Verdict | Technical review / follow-up |
|---|---|---|---|
| Q-D1-001 | B | Pass with wording follow-up | Stage is composed scene; A, C, D confuse layer, renderer, prim. Korean B explanation should not imply every root layer is an on-disk file or that stage requires a viewer. |
| Q-D1-002 | D | Pass | Anonymous layers are explicitly covered. A/B/C describe other concepts; Korean C can distinguish an attribute from its typed value. |
| Q-D1-003 | A | Pass | Attributes and relationships are the two property kinds; B/C/D are not property kinds. Metadata can be associated with properties too. |
| Q-D1-004 | C | Pass with condition | All four can contribute when reference resolves/maps as assumed. A/B/D incorrectly restrict authoring. The stem asks what can contribute, not what necessarily does. |
| Q-D1-005 | B | Wording fix needed | Session layer is optional, not unconditionally created one per stage. Normal Stage.Save excludes session layers; explicit SaveSessionLayers exists for file-backed session layers. Key B remains uniquely best. Korean question explanation and B option explanation should avoid absolutes; do not change option wording/revision without archival migration. |
| Q-D1-006 | A | Pass with condition | Under ordinary loaded, non-abstract, defined active prim assumptions, all three are visited before save; other choices confuse serialization, geometry, or layers. Explicitly stating loaded/non-abstract in stem would sharpen assumptions. |
| Q-D1-007 | A | Pass | File count does not determine prim count; B/C/D are invalid reasons. Korean wording should distinguish prim count from physical object count. |
| Q-D1-008 | D | Pass | Property stack is diagnostic, not synonymous with resolved value source; existing bilingual corrected explanation correctly requests time-specific value and resolve info. A/B/C do not reliably identify source. |

Result: 8/8 keyed choices retained, 1 substantive precision follow-up (Q-D1-005), several minor pedagogy wording notes. No bank data modified in this review commit, no claim that the remaining 842 items have been independently reviewed. Next batch Q-D1-009 onward; preserve question revisions, saved drafts, source mappings and canonical/shard synchronization before modifying content.

## CI diagnosis

Original head controlled-performance run 49293397262 failed on full answer markup parity, while education, release, E2E, guards and final Lighthouse workflows passed. Logs show unchanged fully expanded DOM node totals (3162 result and 4314 wrong notes), but differing hashes, consistent with intentional question/explanation changes. Commit bf2262d8004b12cf6d9fcec2ede26aa215d1bc40 aligns four question fixtures in the historical baseline worktree with candidate content, without altering historical renderer or relaxing hash, DOM or timing assertions. New CI must complete before release. This establishes same-content renderer comparison, not byte equality with old educational copy.

Release remains HOLD pending independent review, regression checks and production validation.
