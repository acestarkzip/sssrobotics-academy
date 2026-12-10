# PM preview (not production)

Source: UI PR #7 b5ebcbe + resource PR #8 89ddfd9. A separate integration branch preserves QA snapshots and main. Cache v7. No production DNS, Pages or website changes.

## Mac preview
```sh
git clone --single-branch --branch release/beta-preview https://github.com/acestarkzip/sssrobotics-academy.git ~/Downloads/sss-academy-preview
cd ~/Downloads/sss-academy-preview
python3 -m http.server 8765 --bind 127.0.0.1
```
Open http://127.0.0.1:8765/ in a browser. Stop with Ctrl+C. Preview localStorage is separate from academy.sssrobotics.com. Do not import production backups unless explicitly testing with a copy.

## Signoff
1. PM reviews actual home, lessons, quiz, results, exam and resources; use browser mobile emulation as needed.
2. QA verifies exact integrated SHA and checks scroll reset, source-aware back, same-question retry, 30 lessons, 200 questions, 55-question timed exam, five resource files, offline/cache upgrade and existing backup.
3. Run node tools/check-release.mjs and node tools/check-preview.mjs.
4. Merge only after explicit PM approval. Do not deploy if UI or data regression is unresolved; resources are optional, so UI-only PR can ship separately.
5. Verify HTTPS, redirect, live version, old data, Android/iOS installation and offline mode before sharing with trainees.

Rollback: revert production merge via new reviewed PR; preserve CNAME and localStorage, bump SW cache version for rollback if necessary. Never force-push main. Do not clear browser data as a normal update step.
