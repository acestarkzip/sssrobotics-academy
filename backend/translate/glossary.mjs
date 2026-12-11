// Curated OpenUSD & robotics technical glossary for accurate EN -> KO translation.
// Used both for instant 0ms exact-match lookups and as terminology hints for LLM translation.
export const OPENUSD_GLOSSARY = Object.freeze([
  ['composition arc', '컴포지션 아크(Composition Arc)'],
  ['composition arcs', '컴포지션 아크(Composition Arcs)'],
  ['livrps', 'LIVRPS 강도 순서(Local, Inherits, VariantSets, Relocates, References, Payload, Specializes)'],
  ['layerstack', '레이어스택(LayerStack)'],
  ['layer stack', '레이어스택(LayerStack)'],
  ['root layer', '루트 레이어(Root Layer)'],
  ['session layer', '세션 레이어(Session Layer)'],
  ['sublayer', '서브레이어(SubLayer)'],
  ['sublayers', '서브레이어(SubLayers)'],
  ['edit target', '편집 대상(Edit Target)'],
  ['mute layer', '레이어 뮤트(Mute Layer)'],
  ['prim', '프림(Prim)'],
  ['prims', '프림(Prims)'],
  ['stage', '스테이지(Stage)'],
  ['opinion', '오피니언(Opinion)'],
  ['opinions', '오피니언(Opinions)'],
  ['variantset', '배리언트셋(VariantSet)'],
  ['variant set', '배리언트셋(VariantSet)'],
  ['payload', '페이로드(Payload)'],
  ['payloads', '페이로드(Payloads)'],
  ['reference', '레퍼런스(Reference)'],
  ['references', '레퍼런스(References)'],
  ['inherits', '인헤리츠(Inherits)'],
  ['specializes', '스페셜라이즈(Specializes)'],
  ['relocates', '릴로케이트(Relocates)'],
  ['hydra', '하이드라(Hydra)'],
  ['render delegate', '렌더 델리게이트(Render Delegate)'],
  ['scene delegate', '씬 델리게이트(Scene Delegate)'],
  ['isa schema', 'IsA 스키마(IsA Schema)'],
  ['api schema', 'API 스키마(API Schema)'],
  ['applied api schema', '적용형 API 스키마(Applied API Schema)'],
  ['typed schema', '타입 스키마(Typed Schema)'],
  ['usdgeom', 'UsdGeom(지오메트리 스키마)'],
  ['usdshade', 'UsdShade(셰이딩·머티리얼 스키마)'],
  ['usdphysics', 'UsdPhysics(물리 시뮬레이션 스키마)'],
  ['usdskel', 'UsdSkel(스켈레톤·애니메이션 스키마)'],
  ['timesample', '타임샘플(TimeSample)'],
  ['time sample', '타임샘플(TimeSample)'],
  ['default value', '기본값(Default Value)'],
  ['fallback value', '폴백 값(Fallback Value)'],
  ['primvar', '프림바(Primvar)'],
  ['sdfpath', 'SdfPath(씬 경로 식별자)'],
  ['asset resolver', '에셋 리졸버(Asset Resolver)'],
  ['arresolver', 'ArResolver(에셋 리졸버)'],
  ['pointinstancer', '포인트 인스턴서(PointInstancer)'],
  ['scenegraph instancing', '씬그래프 인스턴싱(Scenegraph Instancing)'],
  ['value clips', '밸류 클립(Value Clips)'],
  ['crate', '크레이트(Crate 바이너리 포맷)'],
  ['usda', 'USDA(텍스트 기반 USD 포맷)'],
  ['usdc', 'USDC(바이너리 Crate USD 포맷)'],
  ['usdz', 'USDZ(비압축 패키지 USD 포맷)'],
  ['flatten', '플래튼(Flatten, 합성 결과 단일 레이어화)'],
  ['attribute', '어트리뷰트(Attribute)'],
  ['relationship', '릴레이션십(Relationship)'],
  ['metadata', '메타데이터(Metadata)'],
  ['kind', '카인드(Kind 모델 계층 분류)'],
  ['purpose', '퍼포즈(Purpose 렌더 표시 용도)'],
  ['collection', '컬렉션(Collection)'],
  ['draw mode', '드로우 모드(Draw Mode)'],
  ['namespace', '네임스페이스(Namespace)'],
  ['def', 'def(프림 정의 지정자)'],
  ['over', 'over(기존 프림 오버라이드 지정자)'],
  ['class', 'class(추상 클래스 프림 지정자)'],
]);

const EXACT_MAP = new Map(OPENUSD_GLOSSARY);

export function normalizeTermKey(text) {
  return String(text || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function lookupExactGlossary(text) {
  const key = normalizeTermKey(text);
  return EXACT_MAP.get(key) || null;
}

export function findGlossaryTerms(text, limit = 8) {
  const lower = normalizeTermKey(text);
  if (!lower) return [];
  const hits = [];
  for (const [term, ko] of OPENUSD_GLOSSARY) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?<![a-z0-9_])${escaped}(?![a-z0-9_])`, 'i');
    if (re.test(lower)) {
      hits.push({ term, ko });
      if (hits.length >= limit) break;
    }
  }
  return hits;
}
