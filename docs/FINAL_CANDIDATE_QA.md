# Final beta candidate QA handoff

Integrate PWA PR #11 and resource fixes into PR #9. No production deploy. Cache v9, existing learning key unchanged.
- RES-001: scroll reset preserved; explicit anchor jumps only when following a link.
- RES-002: limited Markdown parser supports headings, tables, code, emphasis, lists, separators, HTTPS links, same/cross-document links. Reject other protocols and escape source HTML. Not a general Markdown engine.
- RES-003: resource button spans both grid columns.
- PWA: platform detection, native prompt when supported, QR, waiting update notice and no automatic reload. Test active quiz guard and real devices.
- Run node tools/check-release.mjs, node tools/check-preview.mjs, node tools/check-pwa.mjs. Browser QA and PM production approval still required.
