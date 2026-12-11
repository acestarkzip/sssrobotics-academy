"""Reproduce the API-level statements added to content/glossary.json (schema 1.1.0) with usd-core.

Run: python3 content/improvement/tools/verify_glossary_claims.py
"""
import os, sys, tempfile
from pxr import Usd, UsdGeom, Sdf, UsdUtils, UsdPhysics, UsdShade

R = []
def claim(name, ok):
    R.append((name, bool(ok))); print(('OK  ' if ok else 'FAIL'), name)

st = Usd.Stage.CreateInMemory()
claim('G-120 Scope is not Xformable', not UsdGeom.Xformable(UsdGeom.Scope.Define(st, '/Looks').GetPrim()))
claim('G-119 Xform is Xformable', bool(UsdGeom.Xformable(UsdGeom.Xform.Define(st, '/W').GetPrim())))
img = UsdGeom.Imageable(UsdGeom.Cube.Define(st, '/W/C').GetPrim())
claim('G-123 purpose tokens default/render/proxy/guide',
      set(img.GetPurposeAttr().GetMetadata('allowedTokens')) == {'default', 'render', 'proxy', 'guide'})
claim('G-124 visibility tokens inherited/invisible',
      set(img.GetVisibilityAttr().GetMetadata('allowedTokens')) == {'inherited', 'invisible'})
img.GetVisibilityAttr().Set('invisible', 10)
claim('G-124 visibility can be time-sampled; prim stays on stage',
      img.GetVisibilityAttr().GetNumTimeSamples() == 1 and st.GetPrimAtPath('/W/C').IsValid())
p = st.GetPrimAtPath('/W')
Usd.CollectionAPI.Apply(p, 'lidar'); Usd.CollectionAPI.Apply(p, 'visible')
claim('G-128 CollectionAPI is multiple-apply (two instances on one prim)',
      set(p.GetAppliedSchemas()) >= {'CollectionAPI:lidar', 'CollectionAPI:visible'})
UsdShade.MaterialBindingAPI.Apply(st.GetPrimAtPath('/W/C')).Bind(UsdShade.Material.Define(st, '/Looks/M'))
rel = st.GetPrimAtPath('/W/C').GetRelationship('material:binding')
claim('G-126 material binding is the material:binding relationship', rel.IsValid() and rel.GetTargets() == [Sdf.Path('/Looks/M')])
j = UsdPhysics.RevoluteJoint.Define(st, '/W/J')
claim('G-131 joint is its own prim with body0/body1 relationships',
      j.GetBody0Rel().GetName() == 'physics:body0' and j.GetBody1Rel().GetName() == 'physics:body1')
claim('G-129/130 RigidBodyAPI and CollisionAPI are API schemas', bool(UsdPhysics.RigidBodyAPI.Apply(p)) and bool(UsdPhysics.CollisionAPI.Apply(st.GetPrimAtPath('/W/C'))))
cls = st.CreateClassPrim('/_Base')
claim('G-135 Traverse skips class prims', cls.GetPath() not in [x.GetPath() for x in st.Traverse()])
claim('G-132 timeCodesPerSecond fallback 24', st.GetTimeCodesPerSecond() == 24)
st.SetEndTimeCode(10)
a = UsdGeom.Cube.Get(st, '/W/C').GetSizeAttr(); a.Set(1.0, 0); a.Set(3.0, 10)
claim('G-133 query outside end time returns boundary value, no error', a.Get(100) == 3.0)

d = tempfile.mkdtemp()
with open(os.path.join(d, 'sub.usda'), 'w') as f: f.write('#usda 1.0\ndef "S" {}\n')
with open(os.path.join(d, 'asset.usda'), 'w') as f: f.write('#usda 1.0\n(defaultPrim = "A")\ndef "A" {}\n')
with open(os.path.join(d, 'root.usda'), 'w') as f:
    f.write('#usda 1.0\n(subLayers = [@./sub.usda@])\ndef "R" (references = @./asset.usda@) {}\ndef "M" (references = @./missing.usda@) {}\n')
layers, assets, unresolved = UsdUtils.ComputeAllDependencies(os.path.join(d, 'root.usda'))
claim('G-139 ComputeAllDependencies returns (layers, assets, unresolved)',
      len(layers) == 3 and any('missing.usda' in u for u in unresolved))
st2 = Usd.Stage.Open(os.path.join(d, 'root.usda'))
flat = UsdUtils.FlattenLayerStack(st2)
claim('G-138 FlattenLayerStack merges sublayers and keeps references',
      not flat.subLayerPaths and flat.GetPrimAtPath('/S') and flat.GetPrimAtPath("/R").hasReferences)
claim('G-134 ./ asset path resolves relative to the authoring layer', st2.GetPrimAtPath('/R').GetPrimStack()[-1].layer.identifier.endswith('asset.usda'))

ok = sum(1 for _, x in R if x); print('glossary claims %d/%d' % (ok, len(R)))
sys.exit(0 if ok == len(R) else 1)
