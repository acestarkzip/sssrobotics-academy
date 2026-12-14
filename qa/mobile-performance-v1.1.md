# Academy mobile performance v1.1 — diagnosis (stage 15)

Baseline runtime beta-2026.12.14.13, repository main cea457df35ad1b900c8a8e6f8e53406f69058a4e.
Source: https://github.com/acestarkzip/sssrobotics-academy/actions/runs/49240565305 , artifact 16728169242 (lighthouse-mobile.json). Lighthouse 12.8.2 on uncompressed Python test server, simulated mobile, not production field metrics.

- Performance 81; accessibility, best practices, SEO 100.
- FCP 3.0 s, LCP 3937.99 ms, TBT 142 ms, CLS 0.
- LCP node: body > main > section#pwaUpdate > p#pwaUpdateText. Legacy LCP phase estimate: TTFB 450.75 ms (11%), element render delay 3487.25 ms (89%), no image load phases.
- Root document transfer 449671 B / total 547732 B. Unused JS estimated 234408 B; unused CSS 94766 B. These are home-only estimates, not safe deletion targets. No external font requests or render-blocking resource opportunity. This does not establish production transfer size or field INP.
- Code inspection: updateNotice() unconditionally rewrites identical title and message when asynchronous version checks settle; refresh() also repeatedly writes hidden state and hint. This is a testable candidate mechanism, not proof that it causes all LCP delay.
- Stage 16 first intervention: write only changed text/hidden values, preserve exact notice content, placement, version checks, dismissal, installation and study protection. Tests require stable text node and no redundant writes. Compare against same Lighthouse configuration before claiming speedup.
- Later stages: analyze image/asset priority with evidence, improve cold lesson entry without eagerly fetching on home, review slow network/offline, final repeated comparison and live verification. Preserve learning records, content, design, authentication and other services. No guaranteed 90-point score.
