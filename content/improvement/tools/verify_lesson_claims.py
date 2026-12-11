#!/usr/bin/env python3
"""Run the technical claims made in the improved lessons against usd-core (야간 TASK 01).

Each check names the lesson statement it reproduces. Requires `pip install usd-core`.
"""
import os
import sys
import tempfile

from pxr import Sdf, Usd, UsdGeom, UsdUtils

results = []


def check(lesson, claim, cond):
    results.append((lesson, claim, bool(cond)))


def stage_from(text):
    lay = Sdf.Layer.CreateAnonymous(".usda")
    lay.ImportFromString(text)
    return Usd.Stage.Open(lay)


# --- 스키마 / 메타데이터 / 시간 ---
s = Usd.Stage.CreateInMemory()
cube = UsdGeom.Cube.Define(s, "/Box")
check("스키마", "Cube size 폴백 값은 2", cube.GetSizeAttr().Get() == 2.0)
check("스키마", "Define()은 그 경로에 그 타입의 프림을 만든다", s.GetPrimAtPath("/Box").GetTypeName() == "Cube")
check("스키마", "Sphere radius 폴백 값은 1", UsdGeom.Sphere.Define(s, "/Ball").GetRadiusAttr().Get() == 1.0)
from pxr import UsdPhysics
UsdPhysics.RigidBodyAPI.Apply(cube.GetPrim()); UsdPhysics.CollisionAPI.Apply(cube.GetPrim())
check("스키마", "API 스키마를 적용해도 타입 이름은 그대로", cube.GetPrim().GetTypeName() == "Cube"
      and list(cube.GetPrim().GetAppliedSchemas()) == ["PhysicsRigidBodyAPI", "PhysicsCollisionAPI"])
e = Usd.Stage.CreateInMemory()
check("메타데이터", "metersPerUnit을 작성하지 않으면 0.01", UsdGeom.GetStageMetersPerUnit(e) == 0.01)
check("에셋 가이드라인", "upAxis를 작성하지 않으면 Y", UsdGeom.GetStageUpAxis(e) == "Y")
check("시간", "timeCodesPerSecond 기본값은 24", e.GetTimeCodesPerSecond() == 24.0)
t = stage_from('#usda 1.0\ndef "P" {\n double a.timeSamples = { 0: 0.4, 24: 0.8 }\n string s.timeSamples = { 0: "x", 24: "y" }\n double d = 2.0\n}\n')
p = t.GetPrimAtPath("/P")
a, st, d = p.GetAttribute("a"), p.GetAttribute("s"), p.GetAttribute("d")
check("시간", "double은 선형 보간 (Get(12) = 0.6)", abs(a.Get(12) - 0.6) < 1e-9)
check("시간", "범위 밖은 경계 값 유지", a.Get(-10) == 0.4 and a.Get(100) == 0.8)
check("시간", "string은 이전 값 유지(held)", st.Get(12) == "x")
check("시간", "샘플만 있으면 기본 시간 Get()은 None", a.Get() is None)
check("시간", "기본값만 있으면 모든 시간에 기본값", d.Get() == d.Get(0) == d.Get(100) == 2.0)
t.SetInterpolationType(Usd.InterpolationTypeHeld)
check("시간", "스테이지 보간을 Held로 바꾸면 실수도 계단식", a.Get(12) == 0.4)

# --- 릴레이션십 ---
r = stage_from('#usda 1.0\ndef "C" {\n rel targets = [</C/A>, </C/B>]\n}\n')
check("어트리뷰트와 릴레이션십", "릴레이션십 하나가 여러 타깃을 가진다",
      [str(x) for x in r.GetPrimAtPath("/C").GetRelationship("targets").GetTargets()] == ["/C/A", "/C/B"])
bad = Sdf.Layer.CreateAnonymous(".usda")
try:
    ok = bad.ImportFromString('#usda 1.0\ndef "C" {\n rel t.timeSamples = { 0: </A> }\n}\n')
except Exception:
    ok = False
check("어트리뷰트와 릴레이션십", "릴레이션십은 타임 샘플을 가질 수 없다(USDA 파싱 거부)", not ok)

# --- 레퍼런스 / 페이로드 / 배리언트 / 인스턴싱 ---
tmp = tempfile.mkdtemp()
def write(name, text):
    path = os.path.join(tmp, name)
    with open(path, "w") as f:
        f.write(text)
    return path
write("nodefault.usda", '#usda 1.0\ndef "Robot" {\n double x = 1\n}\n')
write("heavy.usda", '#usda 1.0\n(\n defaultPrim = "R"\n)\ndef "R" {\n def "Mesh" {\n }\n}\n')
write("asset.usda", '#usda 1.0\n(\n defaultPrim = "Robot"\n)\ndef "Robot" (\n variantSets = "gripper"\n) {\n variantSet "gripper" = {\n  "suction" {\n   def "Cup" {\n   }\n  }\n  "finger" {\n   def "FingerL" {\n   }\n  }\n }\n}\n')
shot = write("shot.usda", '#usda 1.0\ndef "A" (\n prepend references = @./nodefault.usda@\n) {\n}\ndef "B" (\n prepend payload = @./heavy.usda@\n) {\n}\ndef "V" (\n prepend references = @./asset.usda@\n) {\n}\n')
s = Usd.Stage.Open(shot)
check("레퍼런스와 페이로드", "defaultPrim이 없는 파일을 경로 없이 레퍼런스하면 아무것도 합성되지 않는다",
      s.GetPrimAtPath("/A").GetAttribute("x").Get() is None)
check("레퍼런스와 페이로드", "기본 Open은 페이로드를 로드한다", s.GetPrimAtPath("/B/Mesh").IsValid())
s.Unload("/B")
check("레퍼런스와 페이로드", "Unload하면 페이로드 자식만 사라지고 프림은 남는다",
      not s.GetPrimAtPath("/B/Mesh").IsValid() and s.GetPrimAtPath("/B").IsValid())
n = Usd.Stage.Open(shot, Usd.Stage.LoadNone)
check("레퍼런스와 페이로드", "LoadNone으로 열면 페이로드 안의 자식이 없다", not n.GetPrimAtPath("/B/Mesh").IsValid())
n.Load("/B")
check("레퍼런스와 페이로드", "Load 후 자식이 나타난다", n.GetPrimAtPath("/B/Mesh").IsValid())
check("배리언트 세트", "선택이 없으면 어떤 배리언트도 적용되지 않는다",
      [str(x.GetPath()) for x in s.GetPrimAtPath("/V").GetChildren()] == [])
vs = s.GetPrimAtPath("/V").GetVariantSets().GetVariantSet("gripper")
vs.SetVariantSelection("suction")
check("배리언트 세트", "선택을 바꾸면 자식 프림 구성이 바뀐다(suction → Cup)", s.GetPrimAtPath("/V/Cup").IsValid())
flat = s.Flatten().ExportToString()
check("도구 호환성", "Stage.Flatten()은 배리언트 세트를 없애고 선택된 내용만 남긴다",
      "variantSet" not in flat and "Cup" in flat and "FingerL" not in flat)
ls = UsdUtils.FlattenLayerStack(s).ExportToString()
check("도구 호환성", "FlattenLayerStack()은 레퍼런스를 유지한다", "references" in ls)
inst = stage_from('#usda 1.0\ndef "Cls" {\n def "Kid" {\n }\n}\ndef "R1" (\n instanceable = true\n prepend references = </Cls>\n) {\n}\n')
check("대규모 씬", "인스턴스 아래 자식은 인스턴스 프록시이고 기본 Traverse()에 없다",
      inst.GetPrimAtPath("/R1/Kid").IsInstanceProxy() and "/R1/Kid" not in [str(x.GetPath()) for x in inst.Traverse()])
try:
    inst.GetPrimAtPath("/R1/Kid").CreateAttribute("x", Sdf.ValueTypeNames.Double).Set(1.0)
    edited = True
except Exception:
    edited = False
check("대규모 씬", "인스턴스 프록시는 편집할 수 없다", not edited)

# --- 강도 / 진단 / 협업 ---
base = Sdf.Layer.CreateAnonymous(".usda"); base.ImportFromString('#usda 1.0\ndef "Cell" {\n def "Robot_01" {\n  double x = 1\n }\n}\n')
lay = Sdf.Layer.CreateAnonymous(".usda"); lay.ImportFromString('#usda 1.0\nover "Cell" {\n over "Robot01" {\n  double x = 9\n }\n}\n')
top = Sdf.Layer.CreateAnonymous(".usda"); top.subLayerPaths.append(lay.identifier); top.subLayerPaths.append(base.identifier)
o = Usd.Stage.Open(top)
check("오피니언 진단", "경로를 잘못 적은 over는 정의되지 않은 새 프림을 만들 뿐이다",
      o.GetPrimAtPath("/Cell/Robot_01").GetAttribute("x").Get() == 1 and not o.GetPrimAtPath("/Cell/Robot01").IsDefined())
act = stage_from('#usda 1.0\ndef "R" (\n active = false\n) {\n def "Kid" {\n }\n}\n')
names = [str(x.GetPath()) for x in act.Traverse()]
act.GetPrimAtPath("/R").SetActive(True)
check("메타데이터", "active = false는 자식까지 빼지만 오피니언은 남아 다시 켜면 돌아온다",
      names == [] and act.GetPrimAtPath("/R/Kid").IsValid())
sp = stage_from('#usda 1.0\ndef "Base" {\n double x = 9\n}\ndef "Ref" {\n double x = 8\n}\ndef "Q" (\n prepend specializes = </Base>\n prepend references = </Ref>\n) {\n}\n')
check("아크 선택", "스페셜라이즈는 가장 약하다(레퍼런스가 이김)", sp.GetPrimAtPath("/Q").GetAttribute("x").Get() == 8)
cls = stage_from('#usda 1.0\nclass "_RobotDefaults" {\n double x = 1\n}\ndef "R" (\n prepend inherits = </_RobotDefaults>\n) {\n}\n')
check("컴포지션 개요", "class 프림은 기본 Traverse()에 나오지 않고 인헤릿으로 값을 전파한다",
      [str(x.GetPath()) for x in cls.Traverse()] == ["/R"] and cls.GetPrimAtPath("/R").GetAttribute("x").Get() == 1)
root = Sdf.Layer.CreateAnonymous(".usda"); sub = Sdf.Layer.CreateAnonymous(".usda")
root.subLayerPaths.append(sub.identifier)
es = Usd.Stage.Open(root)
es.SetEditTarget(Usd.EditTarget(sub))
es.DefinePrim("/X").CreateAttribute("y", Sdf.ValueTypeNames.Double).Set(3.0)
check("비파괴 협업", "SetEditTarget으로 정한 레이어에만 기록된다", sub.GetPrimAtPath("/X") and not root.GetPrimAtPath("/X"))
cs = Usd.Stage.CreateInMemory()
cs.DefinePrim("/P").CreateAttribute("sss:maxPayloadKg", Sdf.ValueTypeNames.Double, custom=True).Set(5.0)
check("확장 결정", "스키마에 없는 프로퍼티는 USDA에 custom으로 기록된다", "custom double sss:maxPayloadKg" in cs.GetRootLayer().ExportToString())
dep = UsdUtils.ComputeAllDependencies(shot)
check("버전 관리", "ComputeAllDependencies는 연결된 레이어를 모은다",
      {os.path.basename(x.identifier) for x in dep[0]} >= {"shot.usda", "heavy.usda", "asset.usda", "nodefault.usda"})
txt = write("robot.usd", '#usda 1.0\ndef "R" {\n}\n')
ts = Usd.Stage.Open(txt)
check("파일 포맷", ".usd 확장자에 텍스트 내용도 열린다", ts.GetPrimAtPath("/R").IsValid())
mm = write("mm.usda", '#usda 1.0\n(\n defaultPrim = "P"\n metersPerUnit = 0.001\n)\ndef Cube "P" {\n double size = 500\n}\n')
mst = write("m.usda", '#usda 1.0\n(\n metersPerUnit = 1\n)\ndef "W" (\n prepend references = @./mm.usda@\n) {\n}\n')
ms = Usd.Stage.Open(mst)
check("상호운용성", "레퍼런스해도 단위는 자동으로 바뀌지 않는다(500 그대로)", ms.GetPrimAtPath("/W").GetAttribute("size").Get() == 500)

bad = [r for r in results if not r[2]]
for lesson, claim, ok in results:
    print(("OK  " if ok else "FAIL"), f"[{lesson}] {claim}")
print(f"lesson claims: {len(results) - len(bad)}/{len(results)} reproduced")
sys.exit(1 if bad else 0)
