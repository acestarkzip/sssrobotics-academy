# v4.0 stage 6 — rationale and question-to-lesson cross-check (2026-12-15)

## Findings and changes

- Canonical active set: 850 questions, 3,400 options, 30 lessons. All active question links resolve to a lesson that contains its objective. Every lesson has linked questions. The legacy lesson.questionIds array lists 200 curated baseline practice references; all still point to the correct lesson. It is not an exhaustive reverse index. Runtime question selection uses question.lessonIds; do not change the curated lists merely to inflate coverage.
- Explicit API-name screening: regex in tools/check-content-expansion.mjs checks stem, correct choice and code.code against linked lesson Korean/English body, key points and example code. 18 items matched this screening; 4 lacked one or more literal names (Q-D2-052 Traverse, QM-01-001 GetRootLayer, QM-01-028 LoadNone, QM-02-027 LoadNone). Appended bilingual explanations to L-D1-01, L-D2-07 and L-D2-06; added a worked floating-vector and default fallback explanation to L-D1-06. Readback finds zero remaining literal gaps in this specific screen. Literal matching is not proof of educational prerequisite coverage.
- Revised 20 option rationales across 16 practice questions, including 19 short English rationales, plus the main rationale of Q-D3-056 to avoid incorrectly generalizing conservative ASCII naming rules to all OpenUSD versions.
- Short English rationales (<=7 whitespace-delimited words, triage only): 219 initial -> 201 after stage 5 -> 182 after stage 6. Zero remaining in practice; remaining 182 in mock items. Concise does not necessarily mean incorrect. Do not claim semantic certification.
- Stage 6 changes explanations only; no question identity/answers/order, timed rules or state schema changed. Lesson append-only changes preserve prior text prefixes, but actual highlight restoration and browser regression require CI.

## Remaining semantic concerns

Q-D1-041 (schema fallback assumption), Q-D1-075 (interpolatable vector type assumption) need explicit stem revisions with existing revision-archive protection. QM-01-014 wording about active=false should distinguish the inactive prim being excluded from default traversal from descendants not being composed; inspect and revise canonical and shard copies with archive safeguards if stem changes. No claim of independent per-item semantic validation across all 850 or measured novice comprehension.

Official references for technical distinctions:
- https://openusd.org/release/api/class_usd_attribute.html
- https://openusd.org/release/api/class_usd_stage.html
- https://openusd.org/release/glossary.html
- https://docs.nvidia.com/learn-openusd/latest/composition-basics/strength-ordering.html

## Canonical question-to-lesson mapping

All IDs below were checked for existing lesson and matching objective; semantic review remains separate.

### L-D1-01 — Stages, Layers, Prims and Properties (36)

Q-D1-001, Q-D1-002, Q-D1-003, Q-D1-004, Q-D1-005, Q-D1-006, Q-D1-007, Q-D1-008, Q-D1-055, Q-D1-056, Q-D1-057, Q-D1-058, QM-01-001, QM-01-002, QM-02-001, QM-02-002, QM-03-001, QM-03-002, QM-04-001, QM-04-002, QM-05-001, QM-05-002, QM-05-003, QM-06-001, QM-06-002, QM-07-001, QM-07-002, QM-08-001, QM-08-002, QM-08-003, QM-09-001, QM-09-002, QM-09-003, QM-10-001, QM-10-002, QM-10-003

### L-D1-02 — Attributes and Relationships (34)

Q-D1-009, Q-D1-010, Q-D1-011, Q-D1-012, Q-D1-013, Q-D1-014, Q-D1-015, Q-D1-016, Q-D1-059, Q-D1-060, Q-D1-061, Q-D1-062, QM-01-003, QM-01-004, QM-02-003, QM-02-004, QM-03-003, QM-03-004, QM-03-005, QM-04-003, QM-04-004, QM-05-004, QM-05-005, QM-06-003, QM-06-004, QM-06-005, QM-07-003, QM-07-004, QM-08-004, QM-08-005, QM-09-004, QM-09-005, QM-10-004, QM-10-005

### L-D1-03 — USD File Formats: usda, usdc, usd, usdz (29)

Q-D1-017, Q-D1-018, Q-D1-019, Q-D1-020, Q-D1-021, Q-D1-022, Q-D1-023, Q-D1-063, Q-D1-064, Q-D1-065, Q-D1-066, QM-01-005, QM-02-005, QM-02-006, QM-03-006, QM-03-007, QM-04-005, QM-05-006, QM-05-007, QM-06-006, QM-06-007, QM-07-005, QM-07-006, QM-08-006, QM-08-007, QM-09-006, QM-09-007, QM-10-006, QM-10-007

### L-D1-04 — Representable Domains: Description vs Behavior (30)

Q-D1-024, Q-D1-025, Q-D1-026, Q-D1-027, Q-D1-028, Q-D1-029, Q-D1-030, Q-D1-067, Q-D1-068, Q-D1-069, QM-01-006, QM-01-007, QM-02-007, QM-02-008, QM-03-008, QM-03-009, QM-04-006, QM-04-007, QM-05-008, QM-05-009, QM-06-008, QM-06-009, QM-07-007, QM-07-008, QM-08-008, QM-08-009, QM-09-008, QM-09-009, QM-10-008, QM-10-009

### L-D1-05 — Schemas: Typed (IsA) and API Schemas (33)

Q-D1-031, Q-D1-032, Q-D1-033, Q-D1-034, Q-D1-035, Q-D1-036, Q-D1-037, Q-D1-038, Q-D1-070, Q-D1-071, Q-D1-072, Q-D1-073, QM-01-008, QM-01-009, QM-01-010, QM-02-009, QM-02-010, QM-03-010, QM-03-011, QM-04-008, QM-04-009, QM-05-010, QM-05-011, QM-06-010, QM-06-011, QM-07-009, QM-07-010, QM-08-010, QM-08-011, QM-09-010, QM-09-011, QM-10-010, QM-10-011

### L-D1-06 — Default Values, Time Codes and Time Samples (35)

Q-D1-039, Q-D1-040, Q-D1-041, Q-D1-042, Q-D1-043, Q-D1-044, Q-D1-045, Q-D1-046, Q-D1-074, Q-D1-075, Q-D1-076, Q-D1-077, QM-01-011, QM-01-012, QM-01-013, QM-02-011, QM-02-012, QM-02-013, QM-03-012, QM-03-013, QM-04-010, QM-04-011, QM-04-012, QM-05-012, QM-06-012, QM-06-013, QM-07-011, QM-07-012, QM-07-013, QM-08-012, QM-08-013, QM-09-012, QM-09-013, QM-10-012, QM-10-013

### L-D1-07 — Metadata (34)

Q-D1-047, Q-D1-048, Q-D1-049, Q-D1-050, Q-D1-051, Q-D1-052, Q-D1-053, Q-D1-054, Q-D1-078, Q-D1-079, Q-D1-080, Q-D1-081, QM-01-014, QM-01-015, QM-02-014, QM-02-015, QM-03-014, QM-03-015, QM-04-013, QM-04-014, QM-04-015, QM-05-013, QM-05-014, QM-05-015, QM-06-014, QM-06-015, QM-07-014, QM-07-015, QM-08-014, QM-08-015, QM-09-014, QM-09-015, QM-10-014, QM-10-015

### L-D2-01 — Composition Mechanisms Overview (30)

Q-D2-001, Q-D2-002, Q-D2-003, Q-D2-004, Q-D2-005, Q-D2-006, Q-D2-007, Q-D2-008, Q-D2-053, Q-D2-054, Q-D2-055, Q-D2-056, QM-01-016, QM-02-016, QM-02-017, QM-03-016, QM-04-016, QM-04-017, QM-05-016, QM-05-017, QM-06-016, QM-06-017, QM-07-016, QM-07-017, QM-08-016, QM-08-017, QM-09-016, QM-09-017, QM-10-016, QM-10-017

### L-D2-03 — Choosing the Right Arc for a Requirement (30)

Q-D2-017, Q-D2-018, Q-D2-019, Q-D2-020, Q-D2-021, Q-D2-022, Q-D2-023, Q-D2-061, Q-D2-062, Q-D2-063, Q-D2-064, QM-01-020, QM-02-020, QM-02-021, QM-03-020, QM-04-021, QM-04-022, QM-05-021, QM-05-022, QM-06-020, QM-06-021, QM-07-021, QM-07-022, QM-08-021, QM-08-022, QM-09-021, QM-09-022, QM-09-023, QM-10-021, QM-10-022

### L-D2-04 — References and Payloads (31)

Q-D2-024, Q-D2-025, Q-D2-026, Q-D2-027, Q-D2-028, Q-D2-029, Q-D2-030, Q-D2-031, Q-D2-065, Q-D2-066, Q-D2-067, Q-D2-068, QM-01-021, QM-01-022, QM-02-022, QM-02-023, QM-03-021, QM-03-022, QM-04-023, QM-04-024, QM-05-023, QM-06-022, QM-06-023, QM-07-023, QM-07-024, QM-08-023, QM-08-024, QM-09-024, QM-09-025, QM-10-023, QM-10-024

### L-D2-02 — Strength Ordering: LIVRPS and LIVERPS (40)

Q-D2-009, Q-D2-010, Q-D2-011, Q-D2-012, Q-D2-013, Q-D2-014, Q-D2-015, Q-D2-016, Q-D2-057, Q-D2-058, Q-D2-059, Q-D2-060, QM-01-017, QM-01-018, QM-01-019, QM-02-018, QM-02-019, QM-03-017, QM-03-018, QM-03-019, QM-04-018, QM-04-019, QM-04-020, QM-05-018, QM-05-019, QM-05-020, QM-06-018, QM-06-019, QM-07-018, QM-07-019, QM-07-020, QM-08-018, QM-08-019, QM-08-020, QM-09-018, QM-09-019, QM-09-020, QM-10-018, QM-10-019, QM-10-020

### L-D2-07 — Diagnosing a Missing or Unexpected Opinion (29)

Q-D2-046, Q-D2-047, Q-D2-048, Q-D2-049, Q-D2-050, Q-D2-051, Q-D2-052, Q-D2-076, Q-D2-077, Q-D2-078, QM-01-027, QM-01-028, QM-01-029, QM-02-028, QM-02-029, QM-03-027, QM-03-028, QM-03-029, QM-04-028, QM-04-029, QM-05-028, QM-05-029, QM-06-028, QM-06-029, QM-07-028, QM-07-029, QM-08-029, QM-09-029, QM-10-029

### L-D2-05 — Non-Destructive Collaboration (27)

Q-D2-032, Q-D2-033, Q-D2-034, Q-D2-035, Q-D2-036, Q-D2-037, Q-D2-038, Q-D2-069, Q-D2-070, Q-D2-071, QM-01-023, QM-02-024, QM-02-025, QM-03-023, QM-03-024, QM-04-025, QM-05-024, QM-05-025, QM-06-024, QM-06-025, QM-07-025, QM-08-025, QM-08-026, QM-09-026, QM-09-027, QM-10-025, QM-10-026

### L-D2-06 — Variant Sets (31)

Q-D2-039, Q-D2-040, Q-D2-041, Q-D2-042, Q-D2-043, Q-D2-044, Q-D2-045, Q-D2-072, Q-D2-073, Q-D2-074, Q-D2-075, QM-01-024, QM-01-025, QM-01-026, QM-02-026, QM-02-027, QM-03-025, QM-03-026, QM-04-026, QM-04-027, QM-05-026, QM-05-027, QM-06-026, QM-06-027, QM-07-026, QM-07-027, QM-08-027, QM-08-028, QM-09-028, QM-10-027, QM-10-028

### L-D3-01 — Modeling Workstreams with Layer Stacks (26)

Q-D3-001, Q-D3-002, Q-D3-003, Q-D3-004, Q-D3-005, Q-D3-006, Q-D3-049, Q-D3-050, Q-D3-051, QM-01-030, QM-01-031, QM-02-030, QM-02-031, QM-03-030, QM-03-031, QM-04-030, QM-04-031, QM-05-030, QM-06-030, QM-06-031, QM-07-030, QM-07-031, QM-08-030, QM-09-030, QM-09-031, QM-10-030

### L-D3-02 — Workflow Diagrams (27)

Q-D3-007, Q-D3-008, Q-D3-009, Q-D3-010, Q-D3-011, Q-D3-012, Q-D3-052, Q-D3-053, Q-D3-054, QM-01-032, QM-01-033, QM-02-032, QM-03-032, QM-03-033, QM-04-032, QM-04-033, QM-05-031, QM-05-032, QM-06-032, QM-06-033, QM-07-032, QM-07-033, QM-08-031, QM-08-032, QM-09-032, QM-09-033, QM-10-031

### L-D3-03 — Naming Conventions and the Asset Interface (25)

Q-D3-013, Q-D3-014, Q-D3-015, Q-D3-016, Q-D3-017, Q-D3-018, Q-D3-055, Q-D3-056, Q-D3-057, QM-01-034, QM-02-033, QM-03-034, QM-04-034, QM-05-033, QM-05-034, QM-06-034, QM-06-035, QM-07-034, QM-07-035, QM-08-033, QM-08-034, QM-09-034, QM-09-035, QM-10-032, QM-10-033

### L-D3-04 — Versioning and Reproducibility (27)

Q-D3-019, Q-D3-020, Q-D3-021, Q-D3-022, Q-D3-023, Q-D3-024, Q-D3-058, Q-D3-059, Q-D3-060, QM-01-035, QM-01-036, QM-02-034, QM-02-035, QM-03-035, QM-03-036, QM-04-035, QM-05-035, QM-05-036, QM-06-036, QM-06-037, QM-07-036, QM-07-037, QM-08-035, QM-08-036, QM-09-036, QM-09-037, QM-10-034

### L-D3-05 — Extension Decisions: Custom Properties vs Custom Schemas (24)

Q-D3-025, Q-D3-026, Q-D3-027, Q-D3-028, Q-D3-029, Q-D3-030, Q-D3-061, Q-D3-062, Q-D3-063, QM-01-037, QM-02-036, QM-03-037, QM-03-038, QM-04-036, QM-05-037, QM-06-038, QM-06-039, QM-07-038, QM-08-037, QM-08-038, QM-09-038, QM-09-039, QM-10-035, QM-10-036

### L-D3-06 — Dependencies and Handoffs (25)

Q-D3-031, Q-D3-032, Q-D3-033, Q-D3-034, Q-D3-035, Q-D3-036, Q-D3-064, Q-D3-065, Q-D3-066, QM-01-038, QM-02-037, QM-02-038, QM-03-039, QM-03-040, QM-04-037, QM-04-038, QM-05-038, QM-05-039, QM-06-040, QM-07-039, QM-07-040, QM-08-039, QM-09-040, QM-10-037, QM-10-038

### L-D3-07 — Asset Guidelines as a Contract (25)

Q-D3-037, Q-D3-038, Q-D3-039, Q-D3-040, Q-D3-041, Q-D3-042, Q-D3-067, Q-D3-068, Q-D3-069, QM-01-039, QM-01-040, QM-02-039, QM-02-040, QM-03-041, QM-04-039, QM-04-040, QM-05-040, QM-05-041, QM-06-041, QM-07-041, QM-08-040, QM-08-041, QM-09-041, QM-10-039, QM-10-040

### L-D3-08 — Matching Features to Measured Bottlenecks (23)

Q-D3-043, Q-D3-044, Q-D3-045, Q-D3-046, Q-D3-047, Q-D3-048, Q-D3-070, Q-D3-071, Q-D3-072, QM-01-041, QM-01-042, QM-02-041, QM-02-042, QM-03-042, QM-04-041, QM-04-042, QM-05-042, QM-06-042, QM-07-042, QM-08-042, QM-09-042, QM-10-041, QM-10-042

### L-D4-01 — Stakeholder Benefits (25)

Q-D4-001, Q-D4-002, Q-D4-003, Q-D4-004, Q-D4-005, Q-D4-006, Q-D4-047, Q-D4-048, Q-D4-049, QM-01-043, QM-01-044, QM-02-043, QM-03-043, QM-04-043, QM-05-043, QM-05-044, QM-06-043, QM-06-044, QM-07-043, QM-07-044, QM-08-043, QM-09-043, QM-09-044, QM-10-043, QM-10-044

### L-D4-02 — Hydra Architecture (29)

Q-D4-007, Q-D4-008, Q-D4-009, Q-D4-010, Q-D4-011, Q-D4-012, Q-D4-050, Q-D4-051, Q-D4-052, QM-01-045, QM-01-046, QM-02-044, QM-02-045, QM-03-044, QM-04-044, QM-04-045, QM-05-045, QM-05-046, QM-06-045, QM-06-046, QM-06-047, QM-07-045, QM-07-046, QM-08-044, QM-08-045, QM-09-045, QM-09-046, QM-10-045, QM-10-046

### L-D4-03 — Visualization Strategy (27)

Q-D4-013, Q-D4-014, Q-D4-015, Q-D4-016, Q-D4-017, Q-D4-018, Q-D4-053, Q-D4-054, Q-D4-055, QM-01-047, QM-01-048, QM-02-046, QM-03-045, QM-03-046, QM-04-046, QM-04-047, QM-05-047, QM-05-048, QM-06-048, QM-06-049, QM-07-047, QM-08-046, QM-08-047, QM-09-047, QM-09-048, QM-10-047, QM-10-048

### L-D4-04 — Tool Compatibility: Beyond 'Supports USD' (29)

Q-D4-019, Q-D4-020, Q-D4-021, Q-D4-022, Q-D4-023, Q-D4-024, Q-D4-056, Q-D4-057, Q-D4-058, QM-01-049, QM-01-050, QM-02-047, QM-02-048, QM-03-047, QM-03-048, QM-04-048, QM-04-049, QM-05-049, QM-05-050, QM-06-050, QM-06-051, QM-07-048, QM-07-049, QM-08-048, QM-08-049, QM-09-049, QM-09-050, QM-10-049, QM-10-050

### L-D4-05 — Interoperability and Data Exchange (25)

Q-D4-025, Q-D4-026, Q-D4-027, Q-D4-028, Q-D4-029, Q-D4-030, Q-D4-059, Q-D4-060, Q-D4-061, QM-01-051, QM-02-049, QM-02-050, QM-03-049, QM-03-050, QM-04-050, QM-05-051, QM-06-052, QM-07-050, QM-07-051, QM-08-050, QM-08-051, QM-09-051, QM-09-052, QM-10-051, QM-10-052

### L-D4-06 — Large-Scene Scalability: Payloads and Instancing (24)

Q-D4-031, Q-D4-032, Q-D4-033, Q-D4-034, Q-D4-035, Q-D4-036, Q-D4-062, Q-D4-063, Q-D4-064, QM-01-052, QM-01-053, QM-02-051, QM-03-051, QM-03-052, QM-04-051, QM-05-052, QM-05-053, QM-06-053, QM-07-052, QM-07-053, QM-08-052, QM-08-053, QM-09-053, QM-10-053

### L-D4-07 — Building a Credible Adoption Case (20)

Q-D4-037, Q-D4-038, Q-D4-039, Q-D4-040, Q-D4-041, Q-D4-065, Q-D4-066, Q-D4-067, QM-01-054, QM-02-052, QM-02-053, QM-03-053, QM-04-052, QM-04-053, QM-05-054, QM-06-054, QM-07-054, QM-08-054, QM-09-054, QM-10-054

### L-D4-08 — AOUSD and the OpenUSD Community (20)

Q-D4-042, Q-D4-043, Q-D4-044, Q-D4-045, Q-D4-046, Q-D4-068, Q-D4-069, QM-01-055, QM-02-054, QM-02-055, QM-03-054, QM-03-055, QM-04-054, QM-04-055, QM-05-055, QM-06-055, QM-07-055, QM-08-055, QM-09-055, QM-10-055


## Remaining concise mock rationale triage

| Domain | Question | Choice | Words |
| --- | --- | --- | ---: |
| D1 | QM-01-004 | C | 6 |
| D1 | QM-01-006 | B | 6 |
| D1 | QM-01-006 | C | 6 |
| D1 | QM-01-012 | A | 7 |
| D1 | QM-01-014 | C | 7 |
| D2 | QM-01-016 | B | 6 |
| D2 | QM-01-016 | D | 7 |
| D2 | QM-01-017 | A | 7 |
| D2 | QM-01-017 | C | 4 |
| D2 | QM-01-018 | A | 7 |
| D2 | QM-01-018 | B | 7 |
| D2 | QM-01-018 | C | 7 |
| D2 | QM-01-019 | C | 6 |
| D2 | QM-01-022 | A | 4 |
| D2 | QM-01-024 | A | 5 |
| D2 | QM-01-026 | B | 7 |
| D2 | QM-01-029 | A | 7 |
| D3 | QM-01-032 | C | 6 |
| D3 | QM-01-032 | D | 6 |
| D3 | QM-01-034 | A | 6 |
| D3 | QM-01-034 | B | 5 |
| D3 | QM-01-034 | C | 4 |
| D3 | QM-01-034 | D | 7 |
| D3 | QM-01-037 | A | 6 |
| D3 | QM-01-039 | A | 6 |
| D3 | QM-01-039 | B | 7 |
| D3 | QM-01-039 | C | 5 |
| D3 | QM-01-042 | C | 7 |
| D4 | QM-01-045 | B | 6 |
| D4 | QM-01-049 | B | 7 |
| D4 | QM-01-050 | A | 7 |
| D4 | QM-01-051 | A | 6 |
| D4 | QM-01-051 | B | 7 |
| D4 | QM-01-054 | B | 7 |
| D4 | QM-01-054 | D | 7 |
| D1 | QM-02-004 | D | 7 |
| D1 | QM-02-006 | A | 7 |
| D4 | QM-02-044 | B | 7 |
| D4 | QM-02-048 | C | 7 |
| D4 | QM-02-051 | A | 7 |
| D4 | QM-02-052 | B | 7 |
| D1 | QM-03-003 | A | 6 |
| D1 | QM-03-006 | A | 6 |
| D1 | QM-03-006 | B | 6 |
| D1 | QM-03-008 | A | 7 |
| D1 | QM-03-014 | B | 6 |
| D2 | QM-03-017 | C | 7 |
| D2 | QM-03-018 | B | 6 |
| D3 | QM-03-030 | D | 7 |
| D3 | QM-03-039 | A | 4 |
| D3 | QM-03-039 | B | 6 |
| D1 | QM-04-001 | C | 7 |
| D1 | QM-04-008 | C | 7 |
| D1 | QM-04-013 | B | 7 |
| D1 | QM-04-014 | A | 7 |
| D1 | QM-04-014 | C | 6 |
| D2 | QM-04-017 | A | 5 |
| D2 | QM-04-020 | C | 6 |
| D2 | QM-04-024 | C | 7 |
| D2 | QM-04-028 | B | 7 |
| D3 | QM-04-032 | B | 5 |
| D1 | QM-05-005 | A | 7 |
| D1 | QM-05-009 | C | 6 |
| D1 | QM-05-013 | B | 7 |
| D1 | QM-05-014 | C | 7 |
| D1 | QM-05-015 | D | 7 |
| D2 | QM-05-018 | A | 6 |
| D2 | QM-05-028 | B | 7 |
| D4 | QM-05-053 | D | 7 |
| D1 | QM-06-002 | B | 6 |
| D1 | QM-06-002 | C | 7 |
| D1 | QM-06-003 | B | 6 |
| D1 | QM-06-004 | C | 6 |
| D1 | QM-06-006 | A | 6 |
| D1 | QM-06-006 | B | 7 |
| D1 | QM-06-008 | A | 3 |
| D1 | QM-06-008 | B | 7 |
| D1 | QM-06-014 | A | 7 |
| D1 | QM-06-015 | C | 6 |
| D2 | QM-06-017 | A | 7 |
| D2 | QM-06-017 | D | 6 |
| D2 | QM-06-018 | B | 7 |
| D2 | QM-06-018 | D | 7 |
| D2 | QM-06-024 | A | 6 |
| D2 | QM-06-025 | B | 7 |
| D2 | QM-06-027 | C | 7 |
| D3 | QM-06-031 | A | 6 |
| D3 | QM-06-031 | B | 7 |
| D3 | QM-06-034 | D | 7 |
| D4 | QM-06-043 | B | 6 |
| D4 | QM-06-045 | B | 6 |
| D4 | QM-06-054 | B | 6 |
| D4 | QM-06-055 | A | 7 |
| D1 | QM-07-001 | D | 7 |
| D1 | QM-07-007 | B | 5 |
| D1 | QM-07-007 | C | 3 |
| D1 | QM-07-007 | D | 5 |
| D1 | QM-07-008 | A | 7 |
| D1 | QM-07-010 | D | 7 |
| D2 | QM-07-016 | D | 7 |
| D2 | QM-07-018 | D | 7 |
| D2 | QM-07-022 | A | 6 |
| D2 | QM-07-025 | C | 7 |
| D2 | QM-07-027 | D | 6 |
| D2 | QM-07-028 | D | 7 |
| D3 | QM-07-031 | C | 5 |
| D3 | QM-07-032 | A | 7 |
| D3 | QM-07-033 | C | 6 |
| D4 | QM-07-043 | C | 7 |
| D4 | QM-07-047 | B | 5 |
| D4 | QM-07-055 | A | 6 |
| D4 | QM-07-055 | C | 7 |
| D1 | QM-08-002 | D | 6 |
| D1 | QM-08-003 | B | 6 |
| D1 | QM-08-009 | C | 7 |
| D1 | QM-08-011 | B | 5 |
| D1 | QM-08-012 | B | 7 |
| D1 | QM-08-012 | D | 7 |
| D2 | QM-08-016 | A | 7 |
| D2 | QM-08-016 | B | 7 |
| D2 | QM-08-017 | C | 7 |
| D2 | QM-08-018 | D | 7 |
| D2 | QM-08-020 | C | 5 |
| D2 | QM-08-027 | A | 6 |
| D2 | QM-08-029 | A | 7 |
| D3 | QM-08-033 | C | 6 |
| D3 | QM-08-039 | B | 7 |
| D3 | QM-08-041 | C | 7 |
| D4 | QM-08-043 | C | 6 |
| D4 | QM-08-044 | A | 7 |
| D4 | QM-08-044 | C | 6 |
| D4 | QM-08-046 | C | 7 |
| D4 | QM-08-048 | B | 5 |
| D4 | QM-08-052 | B | 7 |
| D4 | QM-08-054 | B | 6 |
| D4 | QM-08-054 | C | 6 |
| D4 | QM-08-055 | A | 7 |
| D1 | QM-09-002 | C | 7 |
| D1 | QM-09-003 | C | 7 |
| D1 | QM-09-003 | D | 6 |
| D1 | QM-09-004 | C | 7 |
| D1 | QM-09-004 | D | 7 |
| D1 | QM-09-005 | A | 7 |
| D1 | QM-09-005 | C | 6 |
| D1 | QM-09-007 | C | 7 |
| D1 | QM-09-007 | D | 7 |
| D1 | QM-09-008 | B | 4 |
| D1 | QM-09-008 | C | 5 |
| D1 | QM-09-014 | C | 4 |
| D2 | QM-09-016 | B | 7 |
| D2 | QM-09-018 | B | 6 |
| D2 | QM-09-023 | D | 6 |
| D2 | QM-09-024 | D | 6 |
| D2 | QM-09-025 | A | 5 |
| D2 | QM-09-029 | B | 7 |
| D3 | QM-09-032 | D | 6 |
| D3 | QM-09-041 | B | 7 |
| D4 | QM-09-046 | A | 7 |
| D4 | QM-09-046 | C | 3 |
| D4 | QM-09-050 | D | 7 |
| D1 | QM-10-004 | C | 5 |
| D1 | QM-10-005 | A | 6 |
| D1 | QM-10-005 | C | 5 |
| D1 | QM-10-008 | A | 6 |
| D1 | QM-10-008 | C | 5 |
| D1 | QM-10-009 | D | 7 |
| D1 | QM-10-014 | A | 6 |
| D2 | QM-10-018 | B | 7 |
| D2 | QM-10-018 | D | 7 |
| D2 | QM-10-020 | C | 6 |
| D2 | QM-10-023 | A | 5 |
| D2 | QM-10-023 | B | 7 |
| D2 | QM-10-025 | A | 7 |
| D2 | QM-10-028 | A | 5 |
| D3 | QM-10-030 | C | 7 |
| D3 | QM-10-032 | C | 7 |
| D3 | QM-10-032 | D | 7 |
| D3 | QM-10-036 | D | 7 |
| D3 | QM-10-037 | C | 7 |
| D4 | QM-10-045 | A | 6 |
| D4 | QM-10-050 | C | 7 |
| D4 | QM-10-053 | C | 7 |

## Release gate

Do not merge or deploy before fresh automated checks and reconciliation of remaining semantic concerns. The stage 5 candidate 3dd8928 passed all four CI workflows; stage 6 modifies that candidate and requires new checks.
