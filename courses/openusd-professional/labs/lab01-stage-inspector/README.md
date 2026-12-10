# LAB01 Stage Inspector

연계: PL-M01-01(모듈·순회), PL-M01-02(에디트 타깃·프로퍼티 스택), PL-M01-03(프로퍼티 조회) · 시험 과제 P5.4, P1.8 준비

## 학습 목표
- 기본 순회 조건과 전체 순회의 차이를 코드로 보여 준다.
- 프로퍼티를 작성됨/fallback으로 구분해 출력한다.
- 어트리뷰트 값이 어느 레이어에서 왔는지(프로퍼티 스택) 추적한다.

## 과제
1. `prim_rows(stage, include_all)`: `Usd.PrimRange`와 predicate로 프림 트리를 만든다. 기본은 `Usd.PrimDefaultPredicate`, `--all`이면 `Usd.PrimAllPrimsPredicate`.
2. `describe_prim(prim)`: specifier(def/over/class), 타입, kind, inactive·instance 표시.
3. `property_rows(prim)`: 이름, 타입, 작성 여부, 값, 타임 샘플 수.
4. `opinion_sources(attr)`: `GetPropertyStack()`으로 강한 순서의 (레이어, 스펙 경로) 목록.
5. CLI: `--prim`, `--attr`, `--all` 옵션.

## 결과물
`inspect_stage.py` (CLI) — 샘플은 `make_samples.py OUTDIR`로 생성 (robot.usda, tuning.usda, cell.usda).

## 성공 기준
- `python3 test_lab01.py`가 `LAB01 OK` 출력.
- 기본 순회는 `/Robot`, `/Robot/Base`만, `--all`은 `SpareGripper`(inactive), `_class_Robot`(class), `Experimental`(over)까지 표시.
- `sss:massKg`의 값 13.1이 `tuning.usda`에서 이겼다고 표시(WINS).
- `subdivisionScheme`이 작성되지 않은 fallback(catmullClark)으로 표시.

## 도전 과제
- 관계(relationship) 타깃이 존재하지 않는 프림을 가리키면 경고 표시.
- `--json` 옵션으로 기계 판독 출력.
- 타임 샘플이 있는 어트리뷰트에 `--time` 옵션 추가.
