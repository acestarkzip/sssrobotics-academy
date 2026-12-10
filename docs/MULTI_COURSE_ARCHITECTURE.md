# Multi-course architecture (proposal only; post-Associate beta)

## Goal
Keep Associate stable while adding OpenUSD Professional as independent content. Isaac Sim is a later course. No schema migration in this preview.

## Proposed contracts
- Catalog: courseId, title, locale, status (draft/published), contentVersion, paths, exam policy. Publish only validated courses; no invented official exam specs.
- Stable course IDs: openusd-associate, openusd-professional. Scope lesson/question IDs by courseId; do not infer identity from overlapping IDs.
- Shared engine: course loader, lesson reader, practice sessions, exam policy, bookmarks, review, analytics, resources, PWA shell.
- Course-specific rules: question counts, timing, weights, prerequisites, grading and source references from verified content manifest, not hard-coded Associate defaults.
- Storage: retain sss-academy-v1; future sss-academy-v2 contains schemaVersion and courses keyed by courseId. Migrate a validated copy into openusd-associate, never overwrite v1, verify round-trip and provide rollback. Backups carry schema and course IDs; v1 import maps to Associate only. No accounts/cloud sync in current scope.
- Cache: versioned application shell and course assets; lazy-load course packs; scope cleanup to owned cache keys. Optional pack download status explicit.

## Sequence
1. Release and validate Associate.
2. Review Claude Professional curriculum and agree manifest/schema plus references.
3. Extract existing shared engine without changing behavior; add automated regression tests.
4. Introduce course catalog and migration behind test branch; verify old backups, independent question IDs, history, offline, and rollback.
5. Add validated Professional content, exam policy and UI; QA and PM approve before publish.

Acceptance: switching courses never resets or mixes progress; Associate statistics remain unchanged; missing/corrupt pack fails safely; unsupported certification claims absent. This is a design proposal, not implemented functionality.
