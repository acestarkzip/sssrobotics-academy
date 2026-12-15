# Intensive stage 13 — D2 review continuation (HOLD)

Base 4d9b604e4baff6c59dc116abc80b6bcc0b6a71bd. Ledger update de272f0a3e2b9a70e0beff31a738a93e9f2c7be8.
At the base, all four GitHub Actions workflows completed successfully (performance, release, lesson runtime, E2E). This is not evidence of the new head passing.

## Recorded author-level reviews
18 D2 practice questions and their corresponding hints, concepts and elaborations were recorded after inspecting bilingual question content, answer/distractor reasoning, the corresponding help maps and linked lesson explanations. No learner-facing question revision or help map was changed in this batch.
IDs: Q-D2-047,051,052,053,056,057,058,059,062,064,065,067,068,069,073,076,077,078.
Totals: 215/850 semantic, 166/300 help; D2 67/78 for both. D1 81/81 both; D3 semantic 14/72, help 11/72; D4 semantic 9/69, help 7/69; mocks 44/550 semantic.
Independent second review remains outstanding.

## Eleven deferred D2 records with actionable repair notes
- Q-D2-048: distinguish contribution from visibility; selecting wideLens makes its opinions eligible, but stronger opinions may still mask the result. Keep C.
- Q-D2-049: replace unconditional Korean Set() wording with successful authoring through a valid writable edit target; verify GetEditTarget().GetLayer(), mapping and Set() success. Keep A.
- Q-D2-050: numeric Get(t) resolves the appropriate value at t and can return a stronger default, a sample/interpolated value, a fallback or no value. It is not a separate sample-only slot. Default query does not read numeric samples. Keep D.
- Q-D2-054: internal references omit the external asset identifier and refer to a prim in the authoring layer stack, not necessarily the same physical file. Avoid the same-file-only mnemonic; ensure no cycle. Keep A.
- Q-D2-055: qualify relocates as remapping eligible composed prims introduced from a remote layer stack subject to namespace restrictions, not arbitrary local-prim rename. Keep B.
- Q-D2-060: explicitly state resolved reach=2.0 in Korean explanation, under the given direct scalar conflict, valid arcs and no stronger relevant opinion. Avoid treating arbitrary nested composition as one simple ranking. Keep B.
- Q-D2-061: shared class color changes propagate through inherits only where no stronger applicable opinion masks them. Keep A.
- Q-D2-063: qualify specializes as a weak baseline in the stated direct property conflict, not a universal guarantee that any nested opinion wins; revise hint and elaboration accordingly. Keep C.
- Q-D2-066: specify independent locally defined R1/R2 payload roots, one child supplied exclusively by each payload, no other contributing child opinions, valid loaded assets; after unloading R2, the root remains and child counts are 0/1. Keep A.
- Q-D2-070: source updates must be available to the stage (reload/reopen where needed), compatible paths and transform stack, no stronger masking opinions on mesh/color; preserve layout translation in this case. Keep D.
- Q-D2-072: ask maximum simultaneous valid selections; at most one per set, not exactly one always (empty/no applicable fallback possible). Rewrite hint to prompt reasoning instead of directly supplying the count. Keep C.

Do not mark these 11 complete before applying and reviewing both language versions, every option explanation, hints, concept and elaboration, and corresponding beginner lesson evidence. For changes affecting questionRevision, archive the exact old question and extend the archive loader and regression checks in the same atomic commit; verify prior draft restore, answer, flag, option order and position. Recompute applicable fingerprints only for reviewed content. Preserve existing IDs, choice IDs and answer keys.

## Sources consulted
- https://docs.nvidia.com/learn-openusd/latest/composition-basics/strength-ordering.html
- https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/strength-ordering/what-is-liverps.html
- https://docs.nvidia.com/learn-openusd/latest/glossary.html
- https://openusd.org/release/api/class_usd_attribute.html

No D3/D4 or mock semantic records added in this batch. No production merge/deploy, storage migrations, user records, or runtime code changes. Independent review, current-head CI and actual learner recovery remain release gates.
