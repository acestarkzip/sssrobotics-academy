# 01. NCP-OUSD 공식 자격증 정밀 분석 (TASK 01)

- 조사일: **2026-12-10** (모든 출처 동일)
- 상태: 설계 단계 조사 결과. 시험 페이지와 Study Guide는 예고 없이 바뀔 수 있으므로 콘텐츠 제작 착수 직전에 다시 확인합니다.
- 본 과정은 S급로봇연구소의 자체 교육 과정이며 NVIDIA 공식 교육이 아닙니다.

## 1. 시험 개요 (공식 시험 페이지 기준)

| 항목 | 내용 | 출처 |
|---|---|---|
| 정식 명칭 | NVIDIA-Certified Professional: OpenUSD Development | [S1] |
| 코드 | NCP-OUSD | [S1], [S3] |
| 시험 시간 | 120분 | [S1] |
| 문항 수 | 60–70문항 | [S1] |
| 응시료 | USD 200 | [S1] |
| 언어 | 영어만 | [S1] |
| 응시 방식 | 온라인 원격 감독, Certiverse 계정 필요 | [S1] |
| 유효 기간 | 발급일로부터 2년, 재응시로 갱신 | [S1] |
| 권장 경력 | OpenUSD 실무 2–3년 + Python 또는 C++ 프로그래밍. 또는 Study Guide 자료 학습 완료 | [S1], [S4] |
| 응시 자격 제한 | 별도 필수 선행 자격 없음. "Neither exam is a prerequisite for the other." (Associate가 Professional의 선수 조건이 아님) | [S4] |
| 대상 직무 | OpenUSD 개발자, 시스템 통합 담당, 파이프라인 엔지니어, 데이터 엔지니어, 데이터 아키텍트 | [S1] |
| 문항 형식 | 공식 페이지에 명시 없음 (객관식/복수 선택 여부 미확인) | — |
| 불합격 시 재응시 정책 | 공식 페이지에 명시 없음 | — |

권장 역량(시험 페이지 요약): 3D 콘텐츠 생성, 기술적 문제 해결, 협업 환경에서의 버전 관리, 렌더링 시스템 이해, 성능 최적화.

## 2. 영역별 가중치

| 영역 | 가중치 | 과제 수 | 비고 |
|---|---:|---:|---|
| PD1 Composition (컴포지션) | 23% | 11 | 최대 비중 |
| PD4 Data Exchange (데이터 교환) | 15% | 8 | |
| PD7 Pipeline Development (파이프라인 개발) | 14% | 8 | 데이터 교환과 과제 4개 공유 |
| PD5 Data Modeling (데이터 모델링) | 13% | 6 | |
| PD6 Debugging and Troubleshooting (디버깅) | 11% | 5 | |
| PD2 Content Aggregation (콘텐츠 집계) | 10% | 5 | 인스턴싱 중심 |
| PD8 Visualization (시각화) | 8% | 4 | UsdPreviewSurface 중심 |
| PD3 Customizing USD (커스터마이징) | 6% | 8 | 과제 수는 많지만 비중은 최저 |
| 합계 | 100% | 55 | 중복 제거 시 고유 과제 44개 |

영역 번호(PD1–PD8)와 과제 번호(P1.1 등)는 Study Guide의 영역 나열 순서를 따라 본 과정이 붙인 것입니다. Associate 과정의 목표 ID(1.1 등)와 겹치지 않도록 `P` 접두사를 붙였습니다.

## 3. Study Guide 분석 (v1.1.0, 2025년 10월판)

### 3.1 과제 목록 (원문)

**PD1 Composition (컴포지션) — 23%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P1.1 | Change the strength of an opinion. |  |
| P1.2 | Choose an appropriate instancing style for data at different scales. |  |
| P1.3 | Compare between referencing, payloads, and sublayers, and identify their use cases. |  |
| P1.4 | Create a scene with multiple elements referencing the same animation at different time-offset. |  |
| P1.5 | Design potential scene layering strategies to facilitate multi-user workflows. |  |
| P1.6 | Explain LIVERPS in simple terms. |  |
| P1.7 | Identify situations where variants are/are not appropriate for structuring assets. |  |
| P1.8 | Identify why opinions from one layer do not take effect in a composed stage. |  |
| P1.9 | Prepare an internal asset to be delivered to external parties. |  |
| P1.10 | Remove properties from instanced component prims in an assembly stage. |  |
| P1.11 | Split a monolithic asset to model multiple collaborative workstreams. |  |

**PD2 Content Aggregation (콘텐츠 집계) — 10%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P2.1 | Add a new prototype to a pointInstancer. |  |
| P2.2 | Edit the color of an instanceProxy mesh without changing its instancing status. |  |
| P2.3 | Hide instances of a pointInstancer efficiently. |  |
| P2.4 | Implement and manage USD instances for efficient asset reuse in large-scale scenes. |  |
| P2.5 | Remove properties from instanced component prims in an assembly stage. | = P1.10 와 동일 |

**PD3 Customizing USD (USD 커스터마이징) — 6%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P3.1 | Build a USD plug-in against a given version of USD. |  |
| P3.2 | Build USD from scratch with custom dependencies. |  |
| P3.3 | Create custom model kinds when appropriate. |  |
| P3.4 | Create custom schemas for proprietary data models. |  |
| P3.5 | Integrate a custom resolver to manage asset paths dynamically. |  |
| P3.6 | Use USD schemas to support nonstandard attributes/structures during import/export. |  |
| P3.7 | Write a SceneIndex plug-in to generate renderable geometry directly as Hydra prims. |  |
| P3.8 | Write an AssetResolver that generates in-memory renderable primitives. |  |

**PD4 Data Exchange (데이터 교환) — 15%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P4.1 | Convert OpenUSD assets to common 3D formats (such as glTF), and ensure fidelity. |  |
| P4.2 | Document conceptual mappings between USD and another data model (e.g., materialX). |  |
| P4.3 | Explain the trade-offs between USDC and USDA formats (performance, readability, archival, etc.). |  |
| P4.4 | Implement a "round-trip" pipeline in a DCC to and from USD. |  |
| P4.5 | Use USD schemas to support nonstandard attributes/structures during import/export. | = P3.6 와 동일 |
| P4.6 | Write a validator for ensuring integrity of an OpenUSD asset exported from a DCC. |  |
| P4.7 | Write an exporter or converter to USD. |  |
| P4.8 | Write or extend a USD importer in a DCC. |  |

**PD5 Data Modeling (데이터 모델링) — 13%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P5.1 | Add a primvar to a mesh. |  |
| P5.2 | Choose the appropriate value types to store attribute data. |  |
| P5.3 | Represent custom metadata. |  |
| P5.4 | Retrieve properties of a prim. |  |
| P5.5 | Understand what causes unexpected visual results. |  |
| P5.6 | Update the extent attribute of a mesh after having updated its points. |  |

**PD6 Debugging and Troubleshooting (디버깅과 문제 해결) — 11%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P6.1 | Identify when using SdfChangeBlocks can alleviate performance bottlenecks. |  |
| P6.2 | Identify why opinions from one layer do not take effect in a composed stage. | = P1.8 와 동일 |
| P6.3 | Resolve issues related to asset management. |  |
| P6.4 | Understand what causes unexpected visual results. | = P5.5 와 동일 |
| P6.5 | Work with diagnostics for debugging and profiling (TfDebug, diagnostic delegates, Trace, TfMallocTag, ...). |  |

**PD7 Pipeline Development (파이프라인 개발) — 14%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P7.1 | Convert OpenUSD assets to common 3D formats (such as glTF), and ensure fidelity. | = P4.1 와 동일 |
| P7.2 | Document asset structure guidelines. |  |
| P7.3 | Explain trade-offs between USDC and USDA formats (performance, readability, archival, etc.). | = P4.3 와 동일 |
| P7.4 | Implement "round-trip" pipelines between a DCC and USD. | = P4.4 와 동일 |
| P7.5 | Integrate custom resolvers to manage asset paths dynamically. | = P3.5 와 동일 |
| P7.6 | Represent custom metadata. | = P5.3 와 동일 |
| P7.7 | Validate asset paths are formatted correctly. |  |
| P7.8 | Write or extend a USD importer in a DCC. | = P4.8 와 동일 |

**PD8 Visualization (시각화) — 8%**

| ID | 과제 (원문) | 비고 |
|---|---|---|
| P8.1 | Add a primvar to a mesh. | = P5.1 와 동일 |
| P8.2 | Assign UsdPreviewSurface materials for asset visualization. |  |
| P8.3 | Bind materials to a mesh. |  |
| P8.4 | Create a UsdPreviewSurface shading network to read diffuse colors from a primvar. |  |

### 3.2 분석 결과

1. **중복 과제 11개.** 같은 문장이 두 영역에 동시에 등장합니다 (예: P1.8 = P6.2, P5.1 = P8.1, P4.1 = P7.1). 고유 과제는 44개입니다. 중복 과제는 두 영역의 가중치를 함께 받으므로 실질 비중이 높습니다. 특히 "오피니언이 반영되지 않는 이유"(Composition+Debugging, 합계 34% 영역에 걸침), "예상과 다른 시각 결과"(Data Modeling+Debugging), "glTF 변환·USDA/USDC·라운드트립·임포터"(Data Exchange+Pipeline)가 핵심입니다.
2. **동사 수준이 Associate보다 높습니다.** Associate는 "식별·설명·선택" 중심이었지만 Professional은 "Write / Implement / Build / Create" 과제가 다수입니다 (예: P4.6 검증기 작성, P4.7 컨버터 작성, P3.7 SceneIndex 플러그인 작성). 객관식 시험에서는 코드 읽기, API 선택, 결과 예측, 오류 원인 판단 형태로 출제될 가능성이 높다고 판단합니다 (추정이며 공식 확인 아님).
3. **Python API 지식이 전제입니다.** Usd, Sdf, UsdGeom, UsdShade, Ar, Kind, Tf, Trace 모듈 API를 직접 다뤄야 하는 과제가 대부분입니다.
4. **C++ 전용 과제가 있습니다.** P3.1, P3.2(빌드), P3.5/P7.5(커스텀 리졸버), P3.7(SceneIndex), P3.8(인메모리 AssetResolver)는 C++과 소스 빌드 환경이 필요합니다. 비중은 6%(+파이프라인 일부)지만 교육 환경 준비 부담이 큽니다.
5. **DCC 의존 과제가 있습니다.** P4.4/P7.4 라운드트립, P4.8/P7.8 임포터는 특정 DCC(Maya, Houdini, Blender 등)를 지정하지 않습니다. 본 과정은 DCC 비의존 원리(데이터 매핑, 손실 지점, 검증) 중심으로 가르치고, 실습은 usd-core만으로 가능한 OBJ 컨버터로 대체합니다.

### 3.3 Study Guide 권장 학습 자료 (제목 기준)

- Learn OpenUSD 모듈: Setting the Stage, Scene Description Blueprints, Beyond the Basics, Composition Basics, Creating Composition Arcs, Asset Structure Principles and Content Aggregation, Asset Modularity and Instancing, Understanding Model Kinds, Developing Data Exchange Pipelines [S2], [S5]
- 튜토리얼: Referencing Layers, Authoring Variants, Traversing a Stage, Inspecting and Authoring Properties, Converting Between Layer Formats, Transformations/Time-Sampled Animation/Layer Offsets, Generating New Schema Classes [S2]
- 사용자 가이드: Rendering With USD, Working With Primvars [S2]
- 기술 레퍼런스: Maximizing USD Performance, USD FAQ, Principles of Scalable Asset Structure, ASWF Asset Structure Guidelines, Conceptual Data Mapping, USDZ 사양, usdchecker/usdcat/usdzip [S2]
- API 문서: Scenegraph Instancing, Sdf 기본 데이터 타입, UsdGeomMesh, UsdShadeMaterial, UsdLux, UsdStage::Flatten(), Ar, PlugRegistry, TfDiagnosticMgr [S2]
- 영상: USD Composition (SIGGRAPH 2019), USD in Production, Custom Schemas, "What Are OpenUSD Schemas?" [S2]

Study Guide PDF에는 위 자료의 URL이 없습니다. 레슨 제작 시 openusd.org와 docs.nvidia.com/learn-openusd에서 각 자료의 현재 URL을 확인해 `sources.json`에 기록합니다.

## 4. Associate와 Professional의 차이

| 구분 | Associate (NCA-OFW) | Professional (NCP-OUSD) |
|---|---|---|
| 대상 | "workflow planners who define requirements and coordinate tools, data, and teams" | "pipeline builders who write software to connect tools, move data, and automate workflows" |
| 시험 | 60분, 50–60문항, USD 125 | 120분, 60–70문항, USD 200 |
| 프로그래밍 | 불필요 (Python 실습 생략 가능) | Python 또는 C++ 필수 수준 |
| 영역 수 | 4개 (기초·컴포지션·워크플로 아키텍처·가치/생태계) | 8개 |
| 중심 동사 | 식별, 설명, 선택, 계획 | 작성, 구현, 빌드, 진단 |
| 선후 관계 | 서로 선수 조건 아님 [S4] | |

Associate 시험 정보는 프로젝트의 기존 조사(2026-12 확인)와 [S4], [S6]을 기준으로 했습니다. 참고로 2026-12-10 확인한 NVIDIA 자격증 목록 페이지 [S7] 요약에는 Associate OpenUSD 항목이 보이지 않았지만, 개별 시험 페이지 [S6]는 검색됩니다. 목록 페이지 표시 문제인지 Technical Lead 검토 때 함께 확인이 필요합니다.

## 5. 출처 목록 (확인일 2026-12-10)

| ID | 자료 | URL |
|---|---|---|
| S1 | NCP-OUSD 공식 시험 페이지 | https://www.nvidia.com/en-us/learn/certification/openusd-development-professional/ |
| S2 | NCP-OUSD Exam Study Guide v1.1.0 (PDF) | https://dam-cdn.nvd.orangelogic.com/AssetLink/sjrg2vjhic7285sph487x53f5e54erf7.pdf |
| S3 | NVIDIA 자격증 개요 (Get Certified) | https://www.nvidia.com/en-us/learn/certification/ |
| S4 | Learn OpenUSD: Choose Your OpenUSD Certification Path | https://docs.nvidia.com/learn-openusd/latest/certification-paths.html |
| S5 | Learn OpenUSD 목차 | https://docs.nvidia.com/learn-openusd/latest/index.html |
| S6 | NCA OpenUSD Foundations and Workflows 시험 페이지 | https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/ |
| S7 | NVIDIA Training and Certification Learning Paths (2026년 10월, PDF) | https://dam-cdn.nvd.orangelogic.com/AssetLink/e3d6dnl072557c05146bwe4gfu2ykw7o.pdf |

조사 방법 메모: 공식 페이지는 웹 조회 도구로 읽었습니다. 작업 환경의 네트워크 정책상 Study Guide PDF를 직접 내려받지는 못했고, 조회 도구가 추출한 본문으로 과제 원문 55개를 확인했습니다. 원문 대조는 Technical Lead 검토 때 PDF와 한 번 더 비교하기를 권장합니다. 비공식 문제집·덤프 사이트는 참고하지 않았습니다.
