# Academy v5.0 comprehensive QA ledger — stage 1 / HOLD

Snapshot: Stage40 report 7756931031, starting head 88acf342210467e3f201cc21e399198ee529b767. This ledger tracks evidence, not an assertion that all defects were found. P0 = release blocker; P1 = high priority; P2 = further quality improvement. PASS applies only to the cited prior SHA, FIXED-PENDING requires fresh CI; OPEN = unresolved; MANUAL = requires physical device/staging/consented account.

## System ledger

| ID | Area | Priority | Status | Evidence / next acceptance test |
|---|---|---|---|---|
| EDU-01 | 850 question semantic evidence | P0 | OPEN | 850/850 targeted records; independent reconciliation remains, not independent full approval. Preserve ledger fingerprints and IDs. |
| EDU-02 | 300 adaptive help and 187 bilingual reviews | P0 | OPEN | 300/300 help records, Stage39/40 preserve 187 recorded comparisons; #139 unique text dispositions not fully established. |
| EDU-03 | #140 stems and rationales | P0 | OPEN | Stage40 29/104 changed stems inspected, 75 mock stems remain; Q-D2-021 LIVRPS/LIVERPS, Q-D2-045 print/narrative need source review, archive before any semantic edit. |
| EDU-04 | 30 lessons, code, links | P1 | PASS (prior SHA) | 49701301832 runtime and 49701301857 release passed; verify official scope, actual example semantics and diagrams separately. |
| INT-01 | #135/#139/#140/#143 | P0 | OPEN | Stage37 reconciliation 50 PR-path occurrences: 2 identical, 5 absent, 43 different. No bulk imports; disposition remaining unique changes. |
| FUNC-01 | Practice, mock, wrong answers, bookmarks | P1 | PASS (prior SHA) | Three-browser E2E 49701301819, canonical result/wrong parity 49701301833; check all new head tests. |
| FUNC-02 | Selection, translation, vocabulary, highlights | P0 | MANUAL | E2E selection/three languages synthetic; live provider and device gestures need staging. |
| UX-01 | Navigation, responsive layouts, reading hierarchy | P1 | PASS (prior SHA) | TC-01/02/03/10 and beginner v3 cases, widths 320–1280; physical touch, keyboard focus, contrast and screen reader audits remain. |
| UX-02 | Actual home/reader visual usability | P2 | OPEN | Inspect rendered mobile/desktop screens, no blanket redesign; user task completion and readability checks. |
| PERF-01 | Mobile home/first lesson | P0 | OPEN | Latest medians 1646.52→1804.4 home; 259.44→925.81 lesson; combined 1903.85→2732.47 ms. Guard passed but regression remains. Add resource TTFB/download/size and list→reader interval diagnostics in aceb0cd; do not relax speed gates. Consider indexed/per-lesson payload only after profiling. |
| PERF-02 | Menu/exam, practice, review, lifecycle | P1 | PASS (prior SHA) | Mobile 4452.36→903.11 menu/exam; 4462.43→1908.85 practice; 25 cycles after 5 warmups; canonical bilingual result/100 wrong-note fields equal. Raw full DOM differs; no field metrics claim. |
| ANALYTICS-01 | Readiness and reports | P1 | OPEN | index.html productReadiness checks valid integer totals/correct, >=5 coverage; guide distinguishes recent 7-day weighted score, >=10 per area, repeat attempts and no official pass prediction. TC Phase4 and tools/check-product-dashboard.mjs provide automated coverage; verify sparse/repeated data, weighting and time zones end-to-end. |
| ANALYTICS-02 | Smart review and readiness explainability | P1 | OPEN | Review selection and sparse-domain fallback on synthetic datasets; test no duplicates, no answer leakage and clear sample counts. |
| PWA-01 | Install & update | P0 | MANUAL | pwa.js native prompt/fallback and version checks; Samsung test simulated only; physical Chrome/Samsung/iOS Safari and interrupted offline update needed. |
| PWA-02 | Service worker public-cache policy | P1 | FIXED-PENDING | sw.js previously cached any successful same-scope GET except release.json. 194a607 restricts to existing CORE/OPTIONAL and ten known round files; excludes auth/range/no-store, private/no-store responses, redirects; cache namespace v132 (candidate only). 4793d2f adds policy tests. Verify real offline assets, archive restoration, update and no private response cache. No evidence of prior actual exposure. |
| SEC-01 | Auth, API, privacy, dependencies | P0 | OPEN | account-sync.js POST, no-store, omit credentials, redirect error; cloud-config.js cloud enabled:false; server translation requires opt-in, POST/no-store. No live endpoint, server authorization, secret scan, dependency or CSP/header audit completed. Do not enable cloud or access live accounts. |
| DATA-01 | Existing question revisions | P0 | PASS (prior SHA) | Archive 149 questions; ledger SHA b1004353b055fd54ba531f3077fa1b8381dfb04e; no question/lesson edits in v5.0 stage1. Preserve serialized draft and IDs. |
| DATA-02 | Learner data, backup, cross-device recovery | P0 | MANUAL | TC-09, archived M1–M10 and Phase6 tests use synthetic data. Dedicated consented test account, exact staging build and baseline/after record counts required. Never reset real user storage. |
| OPS-01 | Deployment, release and cache | P0 | HOLD | Exact head CI, all remaining P0 and manual gates must pass; verify build ID and cache using staging/test account before release. No merge/deploy/invalidation. |

## CI evidence at starting SHA
- All five workflows passed: release 49701301857, static guard 49701301862, runtime 49701301832, E2E 49701301819 (Chromium/Firefox/WebKit), comparison 49701301833 (artifact 16955099543).
- Stage40 original full DOM failure retained; revised canonical-content gate passed. No speed threshold changes in v5.0.
- New changes: service worker policy + regression test + benchmark instrumentation. Fresh CI mandatory. Cache namespace changes take effect only after authorized deploy; localStorage, account code and content packs unchanged.

## Release rule
HOLD until independent content reconciliation, actual mobile performance correction, offline update with real devices, live translation with consent, isolated learner recovery, security audit and exact-head CI succeed. No production changes in this stage.
