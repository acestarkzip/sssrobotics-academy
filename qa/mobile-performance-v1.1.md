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

## Stage 16 result and stage 17 experiment

Stage 16 final run 49244070031: mobile performance 75, LCP 4098.93 ms, TBT 303 ms, CLS 0; desktop performance 99, LCP 786.23 ms. All release, regression and controlled comparison gates passed; single-run Lighthouse does not demonstrate a speedup (baseline 81). Keep this adverse observation visible. LCP remains the update notice. Artifact 16730398905 reports document transfer 449671 B; estimated text compression opportunity 354840 B / 1800 ms LCP, not an observed improvement. Existing local scripts are discovered together by the browser; preload only the required PWA script earlier, without changing script execution order or adding requests. Keep logo behavior and fonts unchanged; avoid speculative image rewrites. Add separate gzip mobile audit (same candidate and Lighthouse version) and production compression/header inspection on main; preserve the original uncompressed audit and report distinct results, never compare compressed vs uncompressed as a code-only improvement. 

Stage 17 first experiment run 49245032003: uncompressed mobile 72 / LCP 4137.92 ms / TBT 285 ms; desktop 99. Separate gzip mobile 98 / LCP 2105.55 ms / TBT 49 ms / CLS 0 / document 121790 bytes. No same-environment improvement from script preload established; remove it before release. Keep gzip diagnostics separately; production compression remains to be verified.

## Stage 18 cold lesson list

Extend existing home metadata with exact canonical English titles and estimated minutes; release guard checks all 30 rows/order. Render normal lesson list immediately on explicit cold entry while one canonical full-pack request runs. Disable full-text search only until full pack is validated, retain status filters and clickable lesson rows. Resolve requested lesson by stable ID after load; route token prevents stale render, and retry uses existing error view. Do not publish partial objects into library or change lesson content/cache policy. This improves list availability and overlaps selection with download, not a claim that individual full lesson payload is smaller. Individual shard migration deferred because many synchronous reader, search, term and exam paths depend on complete canonical library. New browser tests hold network and verify 30 rows before data arrival, one fetch, canonical reader, error retry and search parity.

## Stage 19 service worker response path

The old network-first fetch handler awaited cache.put(response.clone()) before delivering the original response. On a slow connection this can wait for the body clone and storage write even when the original response can be streamed. Keep network-first, successful basic-response cache policy, exact offline fallback and release.json exclusion; deliver response first and register cache completion synchronously with FetchEvent.waitUntil. Existing install/activate lists and no forced reload are unchanged. Offline readiness of a newly fetched resource is eventual until its write settles, not guaranteed at response-header time; existing preinstalled cache and canonical fallback remain. Deterministic actual-handler tests simulate stalled writes, write rejection, offline navigation/miss, excluded requests and analytics no-cache. Browser offline regression is still required. No live or device speed gain claimed before measurement.
