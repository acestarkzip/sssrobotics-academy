# v7.2 technical precision and integration reconciliation — HOLD

Starting 4cc912b2a30c45f61f775ab77db861407cf72b61, report 7759951242. All five exact-head runs completed before this update. Release, runtime, guards, comparison success; E2E 49723693203 313 pass/3 fail/8 skip (Chromium 107/1/0, Firefox and WebKit 103/1/4 each). The one repeated failure is actual duplicate second split 404 (expected split:1/full:1, received split:2/full:1) after pointerdown warm request rejects before click. First bootstrap/second split normal path, invalid bootstrap fallback passed all engines. Chromium real offline context both new prior questions restored (new test passed), existing offline current practice passed; Firefox/WebKit offline skipped. Synthetic three-engine 154 archive recovery from earlier evidence retained.

Comparison 49723693193 success: mobile baseline→candidate home 1667.71→1480.02, LCP 1536→1388, list 144.06→144.37, first 316.78→305.58 (-3.54%), combined 1978.16→1785.50 (-9.74%), exam 4463.16→905.71, practice 4466.14→1920.43, CLS .37→0, 60fps. Desktop home 149.13→155.69 (+4.40%), combined 253.66→256.76 (+1.22%); portrait combined 257.25→248.12. Preserve measured first bootstrap. Laboratory only, not physical device evidence.

## Runtime fix
Selected lesson requests now coalesce over the complete split→canonical fallback operation, not only the split fetch. Pointerdown uses the selected loader; automatic initial list warm remains split-only (first embedded data normally zero network). If immediate 404 occurs, click joins the pending fallback or uses the canonical result. Actual existing strict split:1/full:1 E2E expectation retained; no weakened tests. On total fallback failure, pending state clears so intentional retry remains possible. Actual new-head result pending.

## Lesson precision
Official sources checked 2026-12-16:
- https://openusd.org/release/api/_page__hydra__getting__started__guide.html — Hydra 2 scene indexes/renderer interface and legacy delegate adapters.
- https://github.com/PixarAnimationStudios/OpenUSD/blob/dev/cmake/defaults/Options.cmake — PXR_BUILD_EMBREE_PLUGIN optional (default OFF on inspected dev source).
- https://github.com/PixarAnimationStudios/OpenUSD/blob/dev/BUILDING.md — optional rendering backend build.
- https://openusd.org/release/api/class_usd_stage.html — Stage.Export flattened result.
- https://openusd.org/dev/api/class_sdf_layer.html — layer representation export.
- https://openusd.org/dev/spec_usdz.html — USDZ package alignment and no compression/encryption.
- https://openusd.org/release/api/dependencies_8h.html — layer/asset/unresolved dependencies outputs.
- https://openusd.org/dev/api/_sdf__page__file_format_plugin.html — plugin layer access and read/write capability.
- https://aousd.org/news/core-spec-announcement/ — Core Specification 1.0 announced December 17, 2025.

| Lesson | Targeted disposition |
|---|---|
| L-D1-03 | Add supported encoding conversion, USDZ 64-byte data alignment and Stage.Export vs Layer.Export in bilingual guided core. |
| L-D3-02 | Add concrete CAD handoff producer/consumer/units/axes/joints acceptance example. |
| L-D3-04 | Define dependency report root-count convention and separate unresolved paths; not a pinned manifest. |
| L-D4-02 | Correct EN summary/points, KO body, quick concept, primer, guided core, terms, example use case, common mistakes, summary and exam phrase. Hydra 1 conceptual roles vs Hydra 2 scene indexes/adapters; Storm commonly used not guaranteed, HdEmbree/HdTiny availability version/build dependent, switching itself not authoring; application may separately save settings. Keep code examples/diagram (already classical and conditional) unchanged. |
| L-D4-03 | Add lens, visibility/purpose, sampling, resolution, display transforms in bilingual guided core. |
| L-D4-05 | Add Sdf format plugin read/write and semantic preservation implementation caveats. |
| L-D4-08 | Add verified dated AOUSD announcement and standards vs implementation vs product support. |

Source lesson blob 947c2c7ea49e1d2e126269d21ba36ed2e1374be1. Exactly seven canonical lesson objects changed. Regenerate all 30 split payloads and split index for new source blob. First lesson object unchanged, embedded bootstrap source marker synchronized; HOME_LESSON_INDEX unchanged. Dense cue exact source synchronized (one D4-02 dense block, total count preserved). 184 linked question ledger rows updated in lesson fingerprint column only; all 850 pre-change lesson digests checked; question and help digests, semantic records, 154 archives, stems/options/answers untouched. Candidate SW v141 only. Generator now also writes/verifies runtime source marker.

## PR reconciliation
Retain v7.1 inventory 74 changed field occurrences (62 #135, 12 #140). Seven targeted lesson gaps addressed; five base-equal dispositions retained. Remaining 52 differently changed occurrences and all semantic equivalence not independently closed; #140 L-D4-02 code example was already conditional and classic/2 distinction retained, no wholesale old import. #139 original and current maps compared: 300/300 keys each, no missing/extra/stale stems, 198 differing hint entries, 189 differing concept entries after subsequent revisions. Prior 187 bilingual and 198 targeted disposition records remain; not a claim that new changes are byte-identical. #143 prior Stage29/30 and original usability document evidence retained; original tests' implementation-level assertions differ, complete functional equivalence remains open. All four PR heads unchanged/open/unmerged. Existing 46 original archive occurrence and 95 duplicate rationale records preserved.

Actual physical mobile, live translation provider, consented staging login/RLS/analytics and production cache remain unavailable. New CI, remaining field semantic equivalence and manual gates required. No merge/deployment/cache invalidation.
