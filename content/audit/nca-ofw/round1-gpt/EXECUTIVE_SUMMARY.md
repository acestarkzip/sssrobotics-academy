# GPT Round 1 — Independent NCA-OFW audit

Baseline: 704b6b13fdd92c765cb21c54493a403c1a7944a6 (beta-2026.12.12.10), 2026-12-12. Pages workflow: success. This is an audit snapshot, not release approval.

## Sources
- Official exam page: https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/
- Official study guide v0.4, 24 Nov 2026: https://developer.download.nvidia.com/Omniverse/learning/OpenUSD/nca-openusd-foundations-and-workflows-study-guide-v0.4.pdf (pp. 3, 41–42 for scope and mappings).
- Certification path: https://docs.nvidia.com/learn-openusd/latest/certification-paths.html
- Technical references: https://openusd.org/25.11/glossary.html, https://openusd.org/25.11/api/class_usd_stage.html, https://openusd.org/release/api/class_usd_attribute.html. Guide uses usd-core 25.11 for technical review; actual exam release not selected in guide. No runtime verification performed here.

## Scope and findings
- 30/30 task IDs mapped, 850/850 active question IDs with matching lesson objectives and valid answer structure. Active mock M1/M2 precedence matches loadBank; duplicate storage is excluded.
- Distribution: D1 231; D2 218; D3 202; D4 199. Each of 10 forms follows 15/14/13/13.
- 30 stem keyword candidates (includes false positives; not an out-of-scope count). 13 scope:advanced tags remain; tag is not itself an error.
- 800 location pointers using step/paragraph references require validation; this is not a count of proven broken links.
- 15 targeted item findings and 5 targeted lesson findings. Remaining inventory rows are explicitly UNVERIFIED, not passed semantically.
- Seven item findings are scope-priority replacements (GPT-001–007). Other findings concern ambiguity, technical caveats, or educational depth. Issue severity and scope are proposed for independent review.
- Existing review tags 666 doc-verified, 118 code-verified, 66 guide-aligned are historical metadata, not fresh GPT verification.

## Mock distribution
- M1: 15/14/13/13
- M2: 15/14/13/13
- M3: 15/14/13/13
- M4: 15/14/13/13
- M5: 15/14/13/13
- M6: 15/14/13/13
- M7: 15/14/13/13
- M8: 15/14/13/13
- M9: 15/14/13/13
- M10: 15/14/13/13

## Release gate
HOLD. Do not merge audit into production as a content release. Full semantic and bilingual review, glossary/diagram and supplement checks, mock item quality, runtime tests and Antigravity cross-check are pending. No operational content changed in this branch. Proposed replacements in issue register are conceptual specifications, not validated final questions. Any change to stems/options must preserve previous revision restoration; existing archive has 125 revisions and must not be overwritten. No actual exam bank or leaked materials used.
