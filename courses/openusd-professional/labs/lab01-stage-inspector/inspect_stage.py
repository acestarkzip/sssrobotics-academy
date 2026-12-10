#!/usr/bin/env python3
"""LAB01 Stage Inspector (solution).

Usage:
  python3 inspect_stage.py STAGE.usda                 # prim tree with type/specifier/kind
  python3 inspect_stage.py STAGE.usda --all           # include overs, classes, inactive prims
  python3 inspect_stage.py STAGE.usda --prim /Robot   # properties of one prim
  python3 inspect_stage.py STAGE.usda --attr /Robot.sss:massKg   # where does the value come from?
"""
import argparse
import sys
from pxr import Sdf, Usd


def prim_rows(stage, include_all=False):
    """Yield (depth, prim) for the stage, optionally ignoring the default predicate."""
    pred = Usd.PrimAllPrimsPredicate if include_all else Usd.PrimDefaultPredicate
    root = stage.GetPseudoRoot()
    for prim in Usd.PrimRange(root, pred):
        if prim == root:
            continue
        yield prim.GetPath().pathElementCount - 1, prim


def describe_prim(prim):
    spec = {Sdf.SpecifierDef: "def", Sdf.SpecifierOver: "over", Sdf.SpecifierClass: "class"}[prim.GetSpecifier()]
    flags = []
    if not prim.IsActive():
        flags.append("inactive")
    if prim.IsInstance():
        flags.append("instance")
    kind = Usd.ModelAPI(prim).GetKind()
    return f"{prim.GetName()} [{spec} {prim.GetTypeName() or '-'}]" + (f" kind={kind}" if kind else "") + \
        (f" ({', '.join(flags)})" if flags else "")


def property_rows(prim):
    """Return dicts describing every property: authored ones and schema-defined ones."""
    rows = []
    for prop in prim.GetProperties():
        if isinstance(prop, Usd.Attribute):
            rows.append({
                "name": prop.GetName(), "kind": "attribute",
                "type": str(prop.GetTypeName()),
                "authored": prop.HasAuthoredValue(),
                "value": prop.Get(),
                "timeSamples": len(prop.GetTimeSamples()),
            })
        else:
            rows.append({"name": prop.GetName(), "kind": "relationship", "type": "rel",
                         "authored": prop.HasAuthoredTargets(), "value": [str(t) for t in prop.GetTargets()],
                         "timeSamples": 0})
    return rows


def opinion_sources(attr):
    """Strongest-first list of (layer identifier, spec path) contributing to an attribute."""
    return [(spec.layer.identifier, str(spec.path)) for spec in attr.GetPropertyStack(Usd.TimeCode.Default())]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("stage")
    ap.add_argument("--all", action="store_true", help="ignore the default traversal predicate")
    ap.add_argument("--prim")
    ap.add_argument("--attr")
    args = ap.parse_args(argv)
    stage = Usd.Stage.Open(args.stage)
    if stage is None:
        print(f"cannot open {args.stage}", file=sys.stderr)
        return 2
    if args.attr:
        path = Sdf.Path(args.attr)
        attr = stage.GetAttributeAtPath(path)
        if not attr:
            print(f"no attribute {path}", file=sys.stderr)
            return 1
        print(f"{path} = {attr.Get()!r} ({attr.GetTypeName()})")
        stack = opinion_sources(attr)
        if not stack:
            print("  no authored opinion (schema fallback or no value)")
        for i, (layer, spec_path) in enumerate(stack):
            print(f"  {'WINS ' if i == 0 else '     '}{layer} {spec_path}")
        return 0
    if args.prim:
        prim = stage.GetPrimAtPath(args.prim)
        if not prim:
            print(f"no prim {args.prim}", file=sys.stderr)
            return 1
        print(describe_prim(prim))
        for row in property_rows(prim):
            mark = "*" if row["authored"] else " "
            ts = f" [{row['timeSamples']} samples]" if row["timeSamples"] else ""
            print(f" {mark} {row['name']:28s} {row['type']:14s} {row['value']!r}{ts}")
        print("(* = authored, blank = schema fallback/unauthored)")
        return 0
    for depth, prim in prim_rows(stage, args.all):
        print("  " * depth + describe_prim(prim))
    return 0


if __name__ == "__main__":
    sys.exit(main())
