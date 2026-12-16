# v6.7 reconciliation / HOLD

Starting fe03750: completed 4/5 workflows, release failed only overbroad sentinel test at tools/check-product-dashboard.mjs:349. E2E 49718558641 309 pass/6 skip, all TC-07 and retry/selection/language/draft tests pass; Chromium offline practice restores, Firefox/WebKit offline skipped. Comparison 49718558658 mobile home 1636.73→1399.01, LCP 1520→1312, list 131.07→109.39, lesson 273.81→297.13, combined 1910.54→1696.13, exam 4451.26→902.75, practice 4477.17→1921.06ms; CLS .37→0. Previous candidate lesson 452.38ms vs 297.13ms across runs; click→reader 278.11→139.29ms across runs. First lesson isolated still +8.5% vs same-run baseline; no new runtime changes to reader in this candidate; preserve verified warm structure. Lab only.

Fix #140 guard: visible text excludes Korean sentinel in English mode, non-timed data-ko preserved for translation, Korean/both visible parity and timed empty all modes asserted. #143 Stage29 adds submit, exact once history, draft removal and menu return in A/M1; Stage30 adds 30 terminology and ordering assertions from original, retaining current 20 dense previews vs older 18. #135/#140 archived 24/22 restoration mapping retained; canonical duplicate policy intentionally keeps reviewed precedence instead of old raw full equality, existing 95-difference reconciliation preserved. No wholesale merge. Final CI of these additions pending.

#139 additional 20 bilingual comparisons: 14 retain, six concept reasoning revisions to avoid literal answer cues. No question stem, options or answer change. Existing 94 records remain, cumulative 114/198, 84 open. 850 rows, six help fingerprints updated, 152 archives untouched. Candidate SW version bumped for public updated shard. Prior 850/300/187/95 records preserved.

| ID | Disposition | Reason |
|---|---|---|
| Q-D3-036 | revised | Pinned shot versus new material interface; remove step-by-step answer cue. |
| Q-D3-037 | retain | Explicit axis/unit contract; site-specific fallback caution. |
| Q-D3-038 | retain | Checker rules vs project-specific and consumer behavior tests. |
| Q-D3-039 | retain | Representative clean setup includes declared dependencies. |
| Q-D3-040 | retain | Leaf model vs ordinary child prims, not all children forbidden. |
| Q-D3-041 | revised | Path anchor and relocation; avoid naming relative path verbatim. |
| Q-D3-042 | retain | Missing unit/axis contract violation, actual coordinate conversion required. |
| Q-D3-043 | retain | Measure bottleneck category and compare under same conditions. |
| Q-D3-044 | revised | Avoid giving instance/prototype wording before answer; compare memory sharing. |
| Q-D3-045 | retain | Required working set and when data participates in composition. |
| Q-D3-046 | retain | Edit target separation does not resolve all opinion conflicts. |
| Q-D3-047 | retain | 60% specific to pilot; representative same-condition remeasure. |
| Q-D3-048 | retain | Distinguish human approval waiting from data loading. |
| Q-D3-049 | revised | Avoid repeating exact paths/properties ownership option; compare conflict prevention. |
| Q-D3-050 | retain | Standard schema names stay unchanged; namespace only custom properties. |
| Q-D3-051 | retain | 41 layers not inherently wrong; responsibility vs history. |
| Q-D3-052 | retain | Producer, artifact, consumer and check roles classified. |
| Q-D3-053 | revised | Avoid directly prescribing owner/dependency check; compare validation evidence. |
| Q-D3-054 | revised | Trace impact through links without repeating first consumer answer. |
| Q-D3-055 | retain | Identity, placement and release are different. |

No production merge or deployment/cache mutation. Remaining #139 comparisons, exact-head CI, physical devices and live translation/consented staging auth/RLS/analytics remain open.
