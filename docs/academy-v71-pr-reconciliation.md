# v7.1 performance evidence and integration reconciliation — HOLD

Starting 38c1ef353f58588126912ed335bf0fc7820f21c5, report 7759857732. All five previous workflows completed before the next ref update. Release, runtime, guards and performance passed, E2E failed. E2E 49722961689: Chromium 104 pass/2 fail, Firefox 101 pass/2 fail/3 skip, WebKit 101 pass/2 fail/3 skip. Two identical failing assertions per engine: v6.6 cold library expects one first split; v5.5 missing split test selects first bootstrap instead of a network-dependent lesson. New first-bootstrap/second-split, stale navigation, Stage29/30, integrated search, all 149 Stage33 archived revisions, two v5.7, one v6.5 and two v7.0 archived revisions passed all engines (154 original revision objects with synthetic state; v6.5/v7.0 resume path rather than fresh reload in these two cases). Chromium real browser-context offline current practice/draft passed, Firefox/WebKit offline skipped. Release checks pass 154 archived revisions, 850/300 fingerprints, simulated translator, mock OTP/API and SQL security structure; live auth/RLS not tested.

## Performance (same-run controlled lab 49722961892)
Mobile baseline→candidate home 1611.01→1432.79ms, LCP 1516→1344, list 121.75→123.95, first lesson 264.48→251.42 (-4.94%), combined 1881.39→1684.21 (-10.48%), exam 4438.52→899.72, practice 4452.59→1905.32, CLS .37→0, 60 fps. No candidate first lesson resource entry in all three mobile samples, click-to-reader 4.98–7.04ms. Previous v6.9 candidate click-to-reader 145–152ms and first lesson +15.35% against its own baseline. Across-run comparison is diagnostic only. HTML encoded 170625 bytes vs prior candidate 162376 bytes (+5.08% across runs); same-run original baseline 118250 bytes. Desktop home 110.68→121.00 (+9.32%), combined 204.40→214.03 (+4.71%), portrait home 107.62→112.34 (+4.39%), combined 203.24→203.90 (+0.32%). Preserve first bootstrap pending fresh CI; no runtime changes, no threshold relaxation.

## Test changes
Preserve first zero-fetch assertions, second split exactly one request, full library deferred until search, 30 rows and note/language preservation. Exercise actual second split 404 → canonical pack once; independently invalidate first bootstrap via test-local JSON.parse double → first split once. Add Chromium offline restoration of both v7.0 archived questions after cache readiness, real context.setOffline and reload, verifying complete old objects and serialized draft. Fresh CI required; not claimed passed yet.

## New three-way lesson field inventory
Compared actual PR base, PR head and current candidate for every lesson field changed by #135 and #140. This is a structural comparison, not all-field semantic equivalence.
#135: 30 lessons, 62 changed fields; 0 exact, 21 equal to base, 41 changed differently.
#140: 5 lessons, 12 changed fields; 0 exact, 1 equal to base, 11 changed differently.

| PR | Lesson | Field | Current vs original PR |
|---|---|---|---|
| #135 | L-D1-01 | summaryEn | changed differently |
| #135 | L-D1-01 | explanationKo | changed differently |
| #135 | L-D1-02 | summaryEn | changed differently |
| #135 | L-D1-02 | explanationKo | changed differently |
| #135 | L-D1-03 | summaryEn | equal to PR base |
| #135 | L-D1-03 | explanationKo | equal to PR base |
| #135 | L-D1-04 | summaryEn | changed differently |
| #135 | L-D1-04 | explanationKo | changed differently |
| #135 | L-D1-05 | summaryEn | changed differently |
| #135 | L-D1-05 | explanationKo | changed differently |
| #135 | L-D1-06 | summaryEn | changed differently |
| #135 | L-D1-06 | explanationKo | changed differently |
| #135 | L-D1-07 | summaryEn | changed differently |
| #135 | L-D1-07 | explanationKo | changed differently |
| #135 | L-D2-01 | summaryEn | changed differently |
| #135 | L-D2-01 | explanationKo | changed differently |
| #135 | L-D2-03 | summaryEn | changed differently |
| #135 | L-D2-03 | explanationKo | changed differently |
| #135 | L-D2-04 | summaryEn | changed differently |
| #135 | L-D2-04 | explanationKo | changed differently |
| #135 | L-D2-02 | summaryEn | equal to PR base |
| #135 | L-D2-02 | explanationKo | equal to PR base |
| #135 | L-D2-07 | summaryEn | changed differently |
| #135 | L-D2-07 | explanationKo | changed differently |
| #135 | L-D2-05 | summaryEn | changed differently |
| #135 | L-D2-05 | explanationKo | changed differently |
| #135 | L-D2-06 | summaryEn | changed differently |
| #135 | L-D2-06 | keyPointsEn | changed differently |
| #135 | L-D2-06 | explanationKo | changed differently |
| #135 | L-D3-01 | summaryEn | changed differently |
| #135 | L-D3-01 | explanationKo | changed differently |
| #135 | L-D3-02 | summaryEn | equal to PR base |
| #135 | L-D3-02 | explanationKo | equal to PR base |
| #135 | L-D3-03 | summaryEn | changed differently |
| #135 | L-D3-03 | explanationKo | changed differently |
| #135 | L-D3-04 | summaryEn | equal to PR base |
| #135 | L-D3-04 | explanationKo | changed differently |
| #135 | L-D3-05 | summaryEn | changed differently |
| #135 | L-D3-05 | explanationKo | changed differently |
| #135 | L-D3-06 | summaryEn | changed differently |
| #135 | L-D3-06 | explanationKo | changed differently |
| #135 | L-D3-07 | summaryEn | equal to PR base |
| #135 | L-D3-07 | explanationKo | equal to PR base |
| #135 | L-D3-08 | summaryEn | equal to PR base |
| #135 | L-D3-08 | explanationKo | equal to PR base |
| #135 | L-D4-01 | summaryEn | equal to PR base |
| #135 | L-D4-01 | explanationKo | equal to PR base |
| #135 | L-D4-02 | summaryEn | changed differently |
| #135 | L-D4-02 | keyPointsEn | changed differently |
| #135 | L-D4-02 | explanationKo | equal to PR base |
| #135 | L-D4-03 | summaryEn | equal to PR base |
| #135 | L-D4-03 | explanationKo | changed differently |
| #135 | L-D4-04 | summaryEn | changed differently |
| #135 | L-D4-04 | explanationKo | changed differently |
| #135 | L-D4-05 | summaryEn | equal to PR base |
| #135 | L-D4-05 | explanationKo | equal to PR base |
| #135 | L-D4-06 | summaryEn | changed differently |
| #135 | L-D4-06 | explanationKo | changed differently |
| #135 | L-D4-07 | summaryEn | equal to PR base |
| #135 | L-D4-07 | explanationKo | equal to PR base |
| #135 | L-D4-08 | summaryEn | equal to PR base |
| #135 | L-D4-08 | explanationKo | equal to PR base |
| #140 | L-D1-01 | keyPointsEn | changed differently |
| #140 | L-D1-01 | explanationKo | changed differently |
| #140 | L-D2-06 | summaryEn | changed differently |
| #140 | L-D2-06 | keyPointsEn | changed differently |
| #140 | L-D2-06 | explanationKo | changed differently |
| #140 | L-D3-03 | keyPointsEn | changed differently |
| #140 | L-D3-03 | explanationKo | changed differently |
| #140 | L-D3-07 | keyPointsEn | changed differently |
| #140 | L-D4-02 | summaryEn | changed differently |
| #140 | L-D4-02 | keyPointsEn | changed differently |
| #140 | L-D4-02 | explanationKo | equal to PR base |
| #140 | L-D4-02 | codeExamples | changed differently |

## Targeted semantic dispositions of base-equal fields (#135)
- L-D1-03: current summary/points/guided core retain purpose-based encoding and uncompressed USDZ; original explicit alignment and Stage.Export vs Layer.Export distinction not fully reconciled here.
- L-D2-02: current guided core/points explicitly include session/root/earlier sibling, simple scalar conflict, LIVERPS/LIVRPS and nested/list/dictionary qualification. Retain current.
- L-D3-02: current summary/guided core identify owner, artifact, validation, delivery vs composition direction; specific CAD unit/axis/joint boundary example remains a targeted comparison item.
- L-D3-04: retained pinned revision, dependency identifiers, resolver/tool configuration and inventory-vs-manifest distinction; exact root/unresolved counting convention still needs cross-check.
- L-D3-07: guided core explicitly limits validator scope, contract and clean consumer tests. Retain.
- L-D3-08: current guided core/points retain measured bottleneck, representative comparison, payload/instancing/approval separation and population mask. Retain.
- L-D4-01: current guided core/points retain stakeholder-specific measurable outcome, assumptions and costs, pilot hypothesis. Retain.
- L-D4-02: actionable discrepancy: KO explanation still says HdEmbree/HdTiny are included and Q2 says delegate only reads; EN keyPoints also makes example availability unconditional. Original #135 explicitly qualifies version/build and distinguishes app saving settings from renderer switch. Current guided core covers classical/new architecture and authoring distinction, but body/keyPoints require precision revision and regenerated splits, canonical bootstrap/ledger/dense source checks. Do not certify #135/#140 equivalence.
- L-D4-03: current summary/points retain camera, lighting, time, variant/load, session and color/renderer settings; specific lens/sampling/resolution/display-transform details require review.
- L-D4-05: current guided core/points preserve faithful extraction, consumer transform, optional two-phase and units; explicit file-format plugin semantic-coverage caveat needs cross-check.
- L-D4-07: guided core/points retain predefined baseline, costs, acceptance/fallback, honest missed-target reporting and activity/outcome distinction. Retain.
- L-D4-08: current guided core/points retain specification vs implementation vs exact product acceptance and membership limits; original dated Core Specification claim not independently verified here.

#140: original 5 lessons, 12 fields compared; L-D4-02 KO base-equal discrepancy above. Remaining differing fields need semantic disposition including code examples. Existing 46 original archive occurrence, 95 duplicate disposition guards remain. #139 198 targeted comparisons and 300 help records retained; #143 Stage29/30 passed all three engines. No blanket equivalence or merge.

## Preservation and release gate
No runtime, content, archive, service worker, question ledger or learner storage changes in this candidate. Preserve 850/300/187/198/95 recorded dispositions and 154 prior revisions. Physical iOS/Android, actual translation provider, consented staging authentication/RLS/analytics and production cache remain untested; existing Chromium offline lab evidence is not device proof. HOLD until new exact-head CI, remaining education/integration discrepancies and manual gates pass. No deployment/cache invalidation.
