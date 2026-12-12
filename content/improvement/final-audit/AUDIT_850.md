# 850문항 자동 감사 결과

생성: `python3 content/improvement/tools/audit_850.py . --compare-ref <#41 ref>`. 수동 판정은 `FINAL_AUDIT_REPORT.md`에 정리했습니다.

총 문항: 850 (연습 200, 추가 연습 100, 모의고사 550)

| 플래그 | practice | extra | M1 | M2 | M3 | M4 | M5 | M6 | M7 | M8 | M9 | M10 | 합계 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| cue:absolute | 7 | 1 | 1 | 2 | 0 | 2 | 0 | 0 | 1 | 0 | 1 | 0 | 15 |
| cue:implausible | 12 | 0 | 2 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 17 |
| cue:overlap | 5 | 2 | 10 | 5 | 1 | 8 | 4 | 5 | 5 | 3 | 2 | 6 | 56 |
| easy | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4 |
| scope:api | 6 | 1 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 |
| scope:code | 15 | 13 | 3 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 33 |

비교 기준(origin/feature/content-850-app-integration-20261212) 레슨에서 '다시 볼 곳' 단계 이름을 찾지 못한 문항: 732
- M1 49, M10 47, M2 48, M3 49, M4 44, M5 44, M6 48, M7 48, M8 47, M9 47, extra 89, practice 172

## 플래그가 있는 문항

| ID | 난이도 | 기능 | 플래그 |
|---|---|---|---|
| Q-D1-004 | Intermediate | 적용 | cue:overlap(layout,lighting) |
| Q-D1-006 | Intermediate | 적용 | scope:code |
| Q-D1-011 | Beginner | 이해 | scope:code |
| Q-D1-015 | Intermediate | 적용 | cue:overlap(joint,physics) |
| Q-D1-016 | Advanced | 분석 | scope:code |
| Q-D1-034 | Intermediate | 적용 | scope:code |
| Q-D1-038 | Advanced | 적용 | scope:code |
| Q-D1-041 | Intermediate | 적용 | scope:api |
| Q-D2-004 | Intermediate | 이해 | cue:absolute |
| Q-D2-014 | Intermediate | 이해 | cue:implausible(alphabetical) |
| Q-D2-015 | Advanced | 분석 | cue:overlap(inherits,sets) |
| Q-D2-025 | Beginner | 기억 | scope:code |
| Q-D2-026 | Intermediate | 적용 | scope:code |
| Q-D2-028 | Intermediate | 적용 | scope:code; cue:overlap(cell,robot) |
| Q-D2-031 | Advanced | 분석 | scope:code |
| Q-D2-034 | Intermediate | 적용 | scope:api |
| Q-D2-038 | Advanced | 분석 | scope:code |
| Q-D2-042 | Intermediate | 이해 | cue:absolute |
| Q-D2-044 | Advanced | 분석 | scope:api |
| Q-D2-045 | Advanced | 적용 | scope:code |
| Q-D2-047 | Beginner | 기억 | scope:code |
| Q-D2-048 | Intermediate | 적용 | cue:overlap(variant,widelens) |
| Q-D2-050 | Intermediate | 적용 | scope:api |
| Q-D2-052 | Advanced | 분석 | scope:api |
| Q-D3-007 | Beginner | 기억 | cue:absolute |
| Q-D3-009 | Intermediate | 분석 | cue:implausible(logo) |
| Q-D3-014 | Beginner | 이해 | cue:implausible(alphabetical) |
| Q-D3-023 | Intermediate | 기억 | scope:code |
| Q-D3-028 | Intermediate | 적용 | scope:code |
| Q-D3-032 | Beginner | 기억 | cue:implausible(email); cue:absolute; easy |
| Q-D3-041 | Intermediate | 적용 | cue:implausible(office) |
| Q-D4-001 | Beginner | 이해 | cue:implausible(alphabetical) |
| Q-D4-005 | Intermediate | 기억 | cue:implausible(marketing) |
| Q-D4-006 | Intermediate | 분석 | cue:implausible(member) |
| Q-D4-008 | Beginner | 기억 | cue:implausible(member); easy |
| Q-D4-013 | Beginner | 이해 | cue:implausible(random) |
| Q-D4-014 | Beginner | 기억 | cue:implausible(monitor); cue:absolute; easy |
| Q-D4-020 | Beginner | 기억 | scope:api |
| Q-D4-021 | Advanced | 이해 | scope:code |
| Q-D4-025 | Beginner | 기억 | cue:implausible(alphabetical,office); easy |
| Q-D4-030 | Advanced | 분석 | cue:absolute |
| Q-D4-035 | Intermediate | 이해 | cue:absolute |
| Q-D1-057 | Intermediate | 분석 | scope:api |
| Q-D1-058 | Advanced | 분석 | scope:code |
| Q-D1-062 | Advanced | 적용 | scope:code |
| Q-D1-072 | Intermediate | 분석 | scope:code |
| Q-D1-075 | Intermediate | 적용 | scope:code |
| Q-D1-077 | Advanced | 분석 | scope:code |
| Q-D2-058 | Intermediate | 적용 | scope:code |
| Q-D2-060 | Advanced | 분석 | scope:code |
| Q-D2-066 | Intermediate | 적용 | scope:code |
| Q-D2-076 | Beginner | 기억 | scope:code |
| Q-D3-053 | Intermediate | 적용 | cue:overlap(check,owner) |
| Q-D3-056 | Intermediate | 적용 | scope:code |
| Q-D3-060 | Advanced | 적용 | scope:code |
| Q-D3-065 | Intermediate | 분석 | cue:absolute |
| Q-D4-058 | Advanced | 적용 | scope:code |
| Q-D4-063 | Intermediate | 분석 | scope:code |
| Q-D4-068 | Beginner | 기억 | cue:overlap(learn,openusd) |
| QM-01-001 | Intermediate | 이해 | scope:api; cue:overlap(cell,stage) |
| QM-01-008 | Intermediate | 이해 | scope:api |
| QM-01-009 | Advanced | 적용 | scope:code |
| QM-01-010 | Intermediate | 이해 | scope:code |
| QM-01-013 | Advanced | 분석 | scope:code |
| QM-01-018 | Intermediate | 적용 | cue:overlap(blue,shot) |
| QM-01-025 | Intermediate | 적용 | cue:overlap(robot,scene) |
| QM-01-026 | Advanced | 분석 | cue:overlap(body,variants) |
| QM-01-029 | Advanced | 분석 | cue:overlap(move,over) |
| QM-01-032 | Beginner | 이해 | cue:implausible(office) |
| QM-01-033 | Intermediate | 분석 | cue:overlap(lighting,team) |
| QM-01-045 | Beginner | 기억 | cue:overlap(hydra,scene) |
| QM-01-046 | Intermediate | 적용 | cue:overlap(hydra,render) |
| QM-01-047 | Intermediate | 적용 | cue:overlap(layout,same) |
| QM-01-049 | Intermediate | 적용 | cue:implausible(aousd,member) |
| QM-01-055 | Beginner | 기억 | cue:overlap(membership,openusd); cue:absolute |
| QM-02-003 | Beginner | 기억 | cue:absolute |
| QM-02-004 | Advanced | 적용 | scope:code |
| QM-02-006 | Intermediate | 적용 | cue:overlap(layer,text) |
| QM-02-013 | Advanced | 분석 | scope:api |
| QM-02-019 | Intermediate | 적용 | cue:overlap(inherits,references) |
| QM-02-020 | Intermediate | 적용 | cue:overlap(path,remaps) |
| QM-02-027 | Intermediate | 이해 | scope:code |
| QM-02-028 | Intermediate | 분석 | scope:api |
| QM-02-032 | Beginner | 이해 | cue:implausible(member) |
| QM-02-033 | Intermediate | 이해 | cue:overlap(cell,robot) |
| QM-02-038 | Advanced | 분석 | cue:overlap(dependency,list) |
| QM-02-043 | Advanced | 분석 | cue:implausible(aousd,member) |
| QM-02-047 | Beginner | 기억 | cue:absolute |
| QM-02-048 | Intermediate | 이해 | cue:implausible(marketing) |
| QM-03-026 | Advanced | 분석 | cue:overlap(color,gripper) |
| QM-04-002 | Intermediate | 이해 | cue:overlap(layers,stage) |
| QM-04-018 | Beginner | 이해 | cue:absolute |
| QM-04-019 | Intermediate | 적용 | cue:overlap(references,specializes) |
| QM-04-027 | Intermediate | 적용 | cue:overlap(cell,robot) |
| QM-04-029 | Advanced | 분석 | cue:overlap(default,lighting) |
| QM-04-038 | Advanced | 분석 | cue:overlap(offsets,only) |
| QM-04-042 | Advanced | 분석 | cue:absolute |
| QM-04-043 | Intermediate | 적용 | cue:overlap(layers,per-team) |
| QM-04-049 | Intermediate | 분석 | cue:overlap(schema,version) |
| QM-04-055 | Advanced | 분석 | cue:overlap(schemas,standard) |
| QM-05-017 | Intermediate | 이해 | cue:overlap(holds,opinions,shared) |
| QM-05-026 | Beginner | 이해 | cue:overlap(choice,layer) |
| QM-05-032 | Advanced | 분석 | cue:overlap(check,owner,package) |
| QM-05-054 | Intermediate | 분석 | cue:overlap(baseline,changing) |
| QM-06-005 | Advanced | 분석 | cue:overlap(fixture,tool) |
| QM-06-018 | Intermediate | 적용 | cue:overlap(inherits,references) |
| QM-06-020 | Beginner | 이해 | cue:overlap(summer,winter) |
| QM-06-028 | Intermediate | 분석 | cue:overlap(cell,over) |
| QM-06-033 | Intermediate | 적용 | cue:overlap(check,owner) |
| QM-07-002 | Intermediate | 이해 | cue:overlap(color,position,shape) |
| QM-07-019 | Intermediate | 적용 | cue:overlap(sets,variant) |
| QM-07-025 | Intermediate | 분석 | cue:absolute |
| QM-07-029 | Intermediate | 분석 | cue:overlap(loaded,payload) |
| QM-07-051 | Advanced | 분석 | cue:overlap(every,follow,must) |
| QM-07-055 | Beginner | 기억 | cue:overlap(open,source) |
| QM-08-004 | Beginner | 기억 | cue:overlap(cell,targets) |
| QM-08-026 | Intermediate | 적용 | cue:overlap(improved,meshes) |
| QM-08-027 | Intermediate | 적용 | cue:overlap(fast,selection,stronger) |
| QM-09-015 | Advanced | 분석 | cue:absolute |
| QM-09-035 | Advanced | 분석 | cue:overlap(looks,robot,steel) |
| QM-09-050 | Intermediate | 적용 | cue:overlap(bodies,joints,rigid) |
| QM-10-019 | Intermediate | 적용 | cue:overlap(inherits,orange) |
| QM-10-028 | Advanced | 분석 | cue:overlap(default,selection) |
| QM-10-044 | Intermediate | 적용 | cue:overlap(between,tools) |
| QM-10-046 | Advanced | 분석 | cue:overlap(changed,opinions) |
| QM-10-047 | Intermediate | 분석 | cue:overlap(renderer,resolution) |
| QM-10-050 | Advanced | 분석 | cue:overlap(schema,tool) |
