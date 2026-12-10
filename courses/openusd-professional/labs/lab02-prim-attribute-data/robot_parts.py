#!/usr/bin/env python3
"""LAB02 Prim and attribute data processing (solution).

Functions:
  collect_parts(stage)                 -> list of part dicts (path, massKg, material, authored)
  type_issues(stage)                   -> attributes whose value type breaks the data contract
  apply_mass_overrides(stage, layer, updates, author) -> write overrides into a chosen layer with Sdf
  to_csv(parts)                        -> CSV text
"""
import csv
import io
from pxr import Sdf, Usd

MASS = "sss:massKg"
MATERIAL = "sss:material"
CONTRACT = {MASS: Sdf.ValueTypeNames.Double, MATERIAL: Sdf.ValueTypeNames.Token}


def collect_parts(stage):
    parts = []
    for prim in stage.Traverse():
        attr = prim.GetAttribute(MASS)
        if not attr:                      # invalid object -> not a part
            continue
        mat = prim.GetAttribute(MATERIAL)
        parts.append({
            "path": str(prim.GetPath()),
            "massKg": attr.Get(),
            "material": mat.Get() if mat else None,
            "authoredIn": attr.GetPropertyStack()[0].layer.identifier if attr.HasAuthoredValue() else None,
        })
    return parts


def type_issues(stage):
    issues = []
    for prim in stage.TraverseAll():
        for name, expected in CONTRACT.items():
            attr = prim.GetAttribute(name)
            if attr and attr.GetTypeName() != expected:
                issues.append((str(attr.GetPath()), str(attr.GetTypeName()), str(expected)))
    return issues


def apply_mass_overrides(stage, layer, updates, author):
    """Author sss:massKg overrides as 'over' specs directly in `layer` (must be in the
    stage's layer stack) and record provenance in customData."""
    if layer not in stage.GetLayerStack():
        raise ValueError("override layer is not part of the stage's layer stack")
    with Sdf.ChangeBlock():
        for path, mass in updates.items():
            spec = layer.GetPrimAtPath(path) or Sdf.CreatePrimInLayer(layer, path)
            attr = spec.attributes.get(MASS) or Sdf.AttributeSpec(spec, MASS, Sdf.ValueTypeNames.Double)
            attr.default = float(mass)
            # Sdf-level dictionary keys must be identifiers (no ':'), so nest instead.
            # Usd.Prim.SetCustomDataByKey("sss:massOverride:by", ...) builds the same nesting.
            data = dict(spec.customData)
            sss = dict(data.get("sss", {}))
            sss["massOverride"] = {"by": author}
            data["sss"] = sss
            spec.customData = data
    return {p: stage.GetAttributeAtPath(Sdf.Path(p).AppendProperty(MASS)).Get() for p in updates}


def to_csv(parts):
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=["path", "massKg", "material", "authoredIn"], lineterminator="\n")
    w.writeheader()
    for p in parts:
        w.writerow(p)
    return buf.getvalue()
