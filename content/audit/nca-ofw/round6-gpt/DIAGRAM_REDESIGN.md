# GPT R6 — concept diagram redesign

Base b91f89681692ee9c51f7529cc84980a247ba8dfc (PR #61). Replaced all 30 lesson SVG sources at their existing registered paths. Each has a 600 × 450 vector canvas, Korean headline, English technical terms, concept-specific geometry, labeled relationships, descriptive title/desc, white high-contrast background, no external resources or JavaScript. Preserved filenames, app registry and existing offline cache manifest; no deployment/cache-version bump in this draft. All quantities are illustrative, not real performance claims. Checked registry coverage 30/30, unique paths, required SVG structure and absence of scripts/NaN. Real browser visual rendering, mobile legibility, XML lint and CI still require verification. Prior PRs #60/#61 showed no workflow runs as of preflight. Independent Antigravity review and integration with Claude remain necessary.

Sources: https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html ; https://docs.nvidia.com/learn-openusd/latest/composition-basics/strength-ordering.html ; https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html ; https://openusd.org/25.11/glossary.html ; https://openusd.org/release/glossary.html .

## Diagram inventory
- L-D1-01 — L-D1-01-layers-to-stage.svg
- L-D1-02 — L-D1-02-concept.svg
- L-D1-03 — L-D1-03-concept.svg
- L-D1-04 — L-D1-04-concept.svg
- L-D1-05 — L-D1-05-concept.svg
- L-D1-06 — L-D1-06-concept.svg
- L-D1-07 — L-D1-07-concept.svg
- L-D2-01 — L-D2-01-concept.svg
- L-D2-02 — L-D2-02-strength-ladder.svg
- L-D2-03 — L-D2-03-concept.svg
- L-D2-04 — L-D2-04-concept.svg
- L-D2-05 — L-D2-05-concept.svg
- L-D2-06 — L-D2-06-concept.svg
- L-D2-07 — L-D2-07-concept.svg
- L-D3-01 — L-D3-01-concept.svg
- L-D3-02 — L-D3-02-concept.svg
- L-D3-03 — L-D3-03-concept.svg
- L-D3-04 — L-D3-04-concept.svg
- L-D3-05 — L-D3-05-concept.svg
- L-D3-06 — L-D3-06-concept.svg
- L-D3-07 — L-D3-07-concept.svg
- L-D3-08 — L-D3-08-concept.svg
- L-D4-01 — L-D4-01-concept.svg
- L-D4-02 — L-D4-02-hydra-flow.svg
- L-D4-03 — L-D4-03-concept.svg
- L-D4-04 — L-D4-04-concept.svg
- L-D4-05 — L-D4-05-concept.svg
- L-D4-06 — L-D4-06-concept.svg
- L-D4-07 — L-D4-07-concept.svg
- L-D4-08 — L-D4-08-concept.svg

Follow-up source inspection: reordered the diagnostic flow (1→2→3→4), routed instance links below rack illustrations and labeled loaded/unloaded zones, differentiated the variant tool silhouettes, clarified delegate labels, and adjusted strength ladder spacing. No device or browser render claimed.
