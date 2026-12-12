# GPT R5 — D3/D4 teaching-depth improvement

Base 3b4ed05bf6bbbd4d5e35b54841bfc3001faef534 (PR #60). All 16 lessons for objectives 3.1–3.8 and 4.1–4.8 expanded with original applied cases, decision steps, contrasting concepts, formative Q/A and English terms. Existing lesson IDs, objective IDs, question IDs, code examples, diagrams and active question files are preserved. Existing paragraph positions were retained except targeted text corrections; append-only additions avoid unnecessary position shifts, but highlights after corrected passages and paragraph pointers require device/semantic testing. Claude's staged lesson draft has longer body text in most cases; this independent branch does not replace it wholesale and must be reconciled at integration. Corrected modern identifier grammar, configurable up-axis fallback, classic Hydra framing, reference versus instancing outcomes, and selective-load memory language. All examples are hypothetical. No actual exam item or passing guarantee. Official guide itself is provisional; Python optional for associate. Sources: https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html ; https://docs.nvidia.com/learn-openusd/latest/asset-structure/asset-structure-principles/asset-interface-pt1.html ; https://docs.nvidia.com/learn-openusd/latest/data-exchange/asset-validation/what-is-asset-validation.html ; https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html ; https://docs.nvidia.com/learn-openusd/latest/data-exchange/index.html ; https://openusd.org/25.11/glossary.html ; https://openusd.org/25.11/api/_usd__page__u_t_f_8.html ; https://openusd.org/25.11/api/group___usd_geom_up_axis__group.html .

| Lesson | Before Korean body UTF-16 length | After |
|---|---:|---:|
| L-D3-01 | 1401 | 2064 |
| L-D3-02 | 1155 | 1736 |
| L-D3-03 | 1263 | 1936 |
| L-D3-04 | 1380 | 1941 |
| L-D3-05 | 1296 | 1886 |
| L-D3-06 | 1341 | 1913 |
| L-D3-07 | 1437 | 2082 |
| L-D3-08 | 1127 | 1741 |
| L-D4-01 | 1223 | 1808 |
| L-D4-02 | 2201 | 2904 |
| L-D4-03 | 1067 | 1657 |
| L-D4-04 | 1646 | 2297 |
| L-D4-05 | 1619 | 2246 |
| L-D4-06 | 1305 | 1976 |
| L-D4-07 | 1245 | 1833 |
| L-D4-08 | 1064 | 1671 |

Checks performed before commit: 30 lessons, 16 changed, all IDs/objectives/question links/code examples preserved, no D1/D2 edits. Not performed: full CI/device review, all 259 paragraph references, independent semantic review of the 1550 bank, concept images or deployment. PR #60 has no visible workflow runs as of this check; R5 remains draft stacked on #60. Do not merge before integration and cross-review.
