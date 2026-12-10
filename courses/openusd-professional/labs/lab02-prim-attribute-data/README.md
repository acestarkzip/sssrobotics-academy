# LAB02 Prim·Attribute 데이터 처리

연계: PL-M01-02(Sdf 직접 작성·에디트 타깃), PL-M01-03(값 타입), PL-M01-04(커스텀 메타데이터) · 시험 과제 P5.2, P5.3/P7.6, P5.4, P1.1

## 학습 목표
- 데이터 계약(어트리뷰트 이름·타입)을 코드로 검사한다.
- 원본 에셋을 건드리지 않고 더 강한 레이어에 over로 값을 덮어쓴다.
- 변경 이력을 customData에 남긴다.

## 과제
1. `collect_parts(stage)`: `sss:massKg`가 있는 프림만 모아 질량, 재질, 값이 작성된 레이어를 기록. 없는 어트리뷰트는 무효 객체(False)로 걸러낸다.
2. `type_issues(stage)`: `sss:massKg`는 double, `sss:material`은 token이어야 한다. 어긋난 어트리뷰트 목록.
3. `apply_mass_overrides(stage, layer, updates, author)`: `Sdf.ChangeBlock` 안에서 `Sdf.CreatePrimInLayer` + `Sdf.AttributeSpec`으로 over 스펙 작성. 레이어가 스테이지 레이어 스택에 없으면 `ValueError`.
4. `to_csv(parts)`: 보고서 출력.

## 결과물과 성공 기준
- `python3 test_lab02.py` → `LAB02 OK`.
- 원본 에셋 레이어 값(2.0)은 그대로이고 합성 결과는 2.2.
- 타입 위반 2건 검출(float 질량, string 재질).
- CSV에서 float로 저장된 0.4가 `0.4000000059604645`로 보이는 이유를 설명할 수 있다(단정밀도).

## 주의 (실행하며 발견한 점)
Sdf 레벨에서 `customData`에 `"sss:massOverride"`처럼 콜론이 들어간 키를 직접 넣으면 "not a valid identifier" 오류가 납니다. `Usd.Prim.SetCustomDataByKey("sss:massOverride:by", ...)`는 콜론을 중첩 사전으로 바꿔 주지만, Sdf 스펙에서는 직접 중첩 사전을 만들어야 합니다.

## 도전 과제
- 업데이트 전 값을 함께 기록하는 변경 리포트.
- 질량 합계가 설계값과 5% 이상 차이나면 경고.
