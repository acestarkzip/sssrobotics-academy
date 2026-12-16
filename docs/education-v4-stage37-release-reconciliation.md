# Stage 37 — reconciliation and manual release gates

Baseline: afeb6afae2c667b32e4fa4e2de32e757b2f948d1. All three browser jobs and structural/runtime/performance guard workflows passed. Do not infer real device/account verification from Playwright.

## PR reconciliation
- #135: 28 changed paths, 1 identical, 4 absent, 23 different. Standalone quality workflow/scripts superseded in part by current release/runtime guards; 24 historical revisions covered in current/archive packs (stage 34). Restore selected missing supplementary educational notes and same-fixture controlled performance comparison, retaining manual trigger; run this separately before claiming parity. Other content/code differences need explicit disposition.
- #139: 4 paths, all different. Concept map differences 187, first-hint map differences 198; all 187 are included in 198. Stage 37 inspected the 11 additional hint-only differences (Q-D1-008/054, Q-D2-008/030/044/074, Q-D3-029/032/035, Q-D4-022/036) against bilingual stems, English options, answer IDs and both maps. Current cues appropriately avoid giving the choice verbatim; no change required. Both maps contain all 300 IDs. This is cross-comparison, not exhaustive independent source/distractor validation.
- #140: 12 paths, 1 absent archive (22 historical revisions covered per stage 34), 11 different; all 850 IDs and answer IDs retained per stage 36; text differences remain.
- #143: 6 paths, 1 identical, 5 different. Old test names for beginner pre-intro/dense cues/related bridge and repeat A/full M1 timed language are superseded by current Stage29/30 and selection recovery coverage; not a proof of total patch equivalence.
- Totals are PR-path occurrences, not unique files: 50 (2 identical, 5 absent, 43 different).

## Manual gates — not yet passed
Use a consented dedicated test account and a staging build of the exact candidate. Never copy personal records into GitHub, reset a real learner's storage, or merge for testing.
1. Record anonymized counts for progress, wrong answers, vocabulary, highlights, saved exam and revision IDs. Export a test-account backup using supported tooling if available; verify account isolation and read-only baseline first.
2. On actual Android Samsung Internet/Chrome and iOS Safari/PWA, select an English word and sentence, verify live translation with a known text, save to vocabulary, mark highlight, reload and switch ko/both/en. Record OS/browser/build, provider success/error, and expected/actual results without tokens or personal data.
3. Resume the test account's saved exam on the candidate. Compare original revision, answer IDs, shuffled order, timer deadline, flags, position and completed history. Verify cross-device sync on the test account, error handling and no destructive reset. Verify timed mode suppresses hints/translation.
4. If all required gates pass, document authorization and exact CI SHA, then merge/deploy. Verify deployed release identity and service worker/cache update using a test account; confirm old draft and persisted state remain intact. Otherwise HOLD.

No actual mobile device, consented learner account, staging session or live provider test was available in this review. No merge or deployment authorized.
