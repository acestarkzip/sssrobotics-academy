# Associate stabilization — PM feedback 2026-12-11

Professional expansion paused; PR #13 remains separate and must not be merged. Base production 881bd03. No production deploy.

- Brand button routes to academy home.
- Browser back from subviews returns home, asks before losing unsubmitted quiz. On home first back shows exit hint and second allows browser history to leave. PWA cannot force OS termination. Validate actual Android/iOS behavior. In-app back buttons retain parent routes.
- Default target 2027-01-05 for new/unconfigured learners; preserve explicitly saved dates. Settings may change date.
- Remove automatic install card and persistent footer; explicit settings entry remains. Native installation depends on browser/OS and real device.
- 7/14/30 tabs, collapsible day cards, original document retained. Education rewrite remains.
- Existing local learning record retained; no accounts/cloud sync. Design authenticated server storage, user-specific access controls, consent-based migration, backup and deletion. No credentials in public JS.
- Cache v11 (v10 reserved for Professional prototype).

Next: real-device QA, immediate practice feedback, compact results, saved timed sessions, beginner-friendly Korean lessons and independent audit of 200 questions. No invented official pass threshold. No Professional production integration before Associate quality signoff.
