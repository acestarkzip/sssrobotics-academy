# Associate learning engine — isolated follow-up

Base c5e5cf1 (PR #14 remains untouched for QA). No Professional integration; no deployment. Cache v13.

## Navigation
History states contain view, arguments, depth and saved scroll/plan choice. Browser and in-app back restore immediate previous views; brand/home resets to root. Root double-back still depends on browser/OS. Historical quiz routes only restore matching saved session or safe exam menu. Legacy 12-question practice is not auto-saved.

## Saved practice and mock exam
Single local draft in existing sss-academy-v1 state. Stores question IDs and content revision, option order, answer IDs, current position, flags, start and absolute deadline, source and mock form. New session explicitly replaces old draft. Navigation and reload save; timer continues while closed; expired exam submits on resume. Results rendering separated from score recording. Content changes invalidate affected saved sessions instead of silently changing answers. Backup includes draft. No cross-device sync or multi-tab concurrency guarantee. No server authentication yet.

## QA
Test 55-question A/B/C/random start, answer, flag, move, browser back, reload, resume with same question/option order and deadline; expire and submit exactly once; reject corrupt draft and content revisions. Test nested plan/lesson/quiz, resources, settings/install, glossary; home reset and root exit on physical devices. Existing PR14 defects and content quality gate still apply.
