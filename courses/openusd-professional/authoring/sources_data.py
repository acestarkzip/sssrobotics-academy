"""Official sources for the Professional course. IDs use the PSRC- prefix so they never
collide with the Associate course (SRC-/R##). Every URL was opened on VERIFIED_AT."""
VERIFIED_AT = "2026-12-10"
LO = "https://docs.nvidia.com/learn-openusd/latest/"
API = "https://openusd.org/release/api/"
SOURCES = [
 ("PSRC-EXAM", "NVIDIA-Certified Professional: OpenUSD Development (NCP-OUSD) - official exam page", "https://www.nvidia.com/en-us/learn/certification/openusd-development-professional/", "NVIDIA", "exam-page"),
 ("PSRC-GUIDE", "NCP: OpenUSD Development Exam Study Guide 1.1.0 (Oct 2025, PDF)", "https://dam-cdn.nvd.orangelogic.com/AssetLink/sjrg2vjhic7285sph487x53f5e54erf7.pdf", "NVIDIA", "study-guide"),
 ("PSRC-CERT-PATHS", "Learn OpenUSD - Choose Your OpenUSD Certification Path", LO + "certification-paths.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-MODULES", "Learn OpenUSD - OpenUSD Modules", LO + "stage-setting/usd-modules.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-TRAVERSAL", "Learn OpenUSD - Stage Traversal", LO + "beyond-basics/stage-traversal.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-EDITTARGET", "Learn OpenUSD - Edit Targets and Layer Muting", LO + "beyond-basics/edit-targets-layer-muting.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-VALUERES", "Learn OpenUSD - Value Resolution", LO + "beyond-basics/value-resolution.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-ATTRIBUTES", "Learn OpenUSD - Attributes", LO + "stage-setting/properties/attributes.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-METADATA", "Learn OpenUSD - Metadata", LO + "stage-setting/metadata.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-ASSETINFO", "Learn OpenUSD - Asset Info", LO + "beyond-basics/asset-info.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-CUSTOMPROPS", "Learn OpenUSD - Custom Properties", LO + "beyond-basics/custom-properties.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-PRIMVARS", "Learn OpenUSD - Primvars", LO + "beyond-basics/primvars.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-UNITS", "Learn OpenUSD - Units in OpenUSD", LO + "beyond-basics/units.html", "NVIDIA", "learn-openusd"),
 ("PSRC-USDVIEW", "Learn OpenUSD - Installing usdview and Setting Up Python", LO + "usdview-install-instructions.html", "NVIDIA", "learn-openusd"),
 ("PSRC-API-STAGE", "UsdStage Class Reference", API + "class_usd_stage.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-PRIM", "UsdPrim Class Reference", API + "class_usd_prim.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-ATTRIBUTE", "UsdAttribute Class Reference", API + "class_usd_attribute.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-EDITTARGET", "UsdEditTarget Class Reference", API + "class_usd_edit_target.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-SDF-TYPES", "Basic Datatypes for Scene Description Provided by Sdf", API + "_usd__page__datatypes.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-TUT-PROPS", "Tutorial: Inspecting and Authoring Properties", "https://openusd.org/release/tut_inspect_and_author_props.html", "Pixar / OpenUSD", "tutorial"),
 ("PSRC-API-PRIMVAR", "UsdGeomPrimvar Class Reference", API + "class_usd_geom_primvar.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-PRIMVARSAPI", "UsdGeomPrimvarsAPI Class Reference", API + "class_usd_geom_primvars_a_p_i.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-UG-PRIMVARS", "User Guide: Primvars", "https://openusd.org/release/user_guides/primvars.html", "Pixar / OpenUSD", "user-guide"),
 ("PSRC-API-MESH", "UsdGeomMesh Class Reference", API + "class_usd_geom_mesh.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-BOUNDABLE", "UsdGeomBoundable Class Reference", API + "class_usd_geom_boundable.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-BBOXCACHE", "UsdGeomBBoxCache Class Reference", API + "class_usd_geom_b_box_cache.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-IMAGEABLE", "UsdGeomImageable Class Reference", API + "class_usd_geom_imageable.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-SPEC-PREVIEWSURFACE", "UsdPreviewSurface Specification", "https://openusd.org/release/spec_usdpreviewsurface.html", "Pixar / OpenUSD", "specification"),
 ("PSRC-API-MATBINDING", "UsdShadeMaterialBindingAPI Class Reference", API + "class_usd_shade_material_binding_a_p_i.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-MATERIAL", "UsdShadeMaterial Class Reference", API + "class_usd_shade_material.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-UG-RENDERING", "User Guide: Rendering with USD", "https://openusd.org/release/user_guides/render_user_guide.html", "Pixar / OpenUSD", "user-guide"),
]

# ---- batch 2 (PM03-PM05), opened 2026-12-11 ----
CA = LO + "creating-composition-arcs/"
AMI = LO + "asset-modularity-instancing/"
AS = LO + "asset-structure/"
SOURCES += [
 ("PSRC-LO-LIVERPS", "Learn OpenUSD - What Is LIVERPS?", CA + "strength-ordering/what-is-liverps.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-LIVERPS-TRACE", "Learn OpenUSD - Tracing Through LIVERPS", CA + "strength-ordering/tracing-through-liverps.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SUBLAYERS", "Learn OpenUSD - What Are Sublayers?", CA + "sublayers/what-are-sublayers.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-REFERENCES", "Learn OpenUSD - What Are References?", CA + "references-payloads/what-are-references.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-PAYLOADS", "Learn OpenUSD - What Are Payloads?", CA + "references-payloads/what-are-payloads.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-VARIANTS", "Learn OpenUSD - What Are Variant Sets?", CA + "variant-sets/what-are-variant-sets.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-INHERITS", "Learn OpenUSD - What Is Inherits?", CA + "inherits-specializes/what-is-inherits.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SPECIALIZES", "Learn OpenUSD - What Is Specializes?", CA + "inherits-specializes/what-is-specializes.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-TIMECODES", "Learn OpenUSD - Time Codes and Time Samples", LO + "stage-setting/timecodes-timesamples.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-INSTANCING", "Learn OpenUSD - What Is Instancing?", AMI + "what-is-instancing.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SG-INSTANCING", "Learn OpenUSD - Introduction to Scenegraph Instancing", AMI + "authoring-scenegraph-instancing/scenegraph-instancing-intro.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SG-REFINE", "Learn OpenUSD - Introduction to Scenegraph Instance Refinement", AMI + "refining-scenegraph-instances/scenegraph-instance-refinement.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SG-DEINSTANCE", "Learn OpenUSD - Deinstancing Refinement", AMI + "refining-scenegraph-instances/scenegraph-deinstance-refinement.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SG-VARIANT", "Learn OpenUSD - Refinement Using Variant Sets", AMI + "refining-scenegraph-instances/scenegraph-variant-set-refinement.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SG-HIER", "Learn OpenUSD - Hierarchical Refinement", AMI + "refining-scenegraph-instances/scenegraph-hierarchical-refinement.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-SG-BROADCAST", "Learn OpenUSD - Broadcasted Refinement", AMI + "refining-scenegraph-instances/scenegraph-broadcasted-refinement.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-PI-INTRO", "Learn OpenUSD - Introduction to Point Instancing", AMI + "authoring-point-instancing/point-instancing-intro.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-PI-REFINE", "Learn OpenUSD - Refining Point Instances", AMI + "refining-point-instances.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-INSTANCING-FAQ", "Learn OpenUSD - Instancing FAQ", AMI + "instancing-faq.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-ASSET-WHY", "Learn OpenUSD - Why Is an Asset Structure Necessary?", AS + "asset-structure-principles/why-necessary.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-ASSET-IFACE", "Learn OpenUSD - What Is an Asset Interface?", AS + "asset-structure-principles/asset-interface-pt1.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-WORKSTREAMS", "Learn OpenUSD - Modeling Workstreams With Layer Stacks", AS + "workstreams/modeling-workstreams.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-PARAM", "Learn OpenUSD - What Is Asset Parameterization?", AS + "asset-parameterization/what-is-asset-parameterization.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-REFPAYLOAD", "Learn OpenUSD - What Is Reference/Payload Pattern?", AS + "reference-payload-pattern/what-is-ref-payload-pattern.html", "NVIDIA", "learn-openusd"),
 ("PSRC-LO-KINDS", "Learn OpenUSD - What Are Model Kinds?", AS + "model-hierarchy/what-are-model-kinds.html", "NVIDIA", "learn-openusd"),
 ("PSRC-GLOSSARY", "USD Terms and Concepts (Glossary)", "https://openusd.org/release/glossary.html", "Pixar / OpenUSD", "glossary"),
 ("PSRC-API-POINTINSTANCER", "UsdGeomPointInstancer Class Reference", API + "class_usd_geom_point_instancer.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-COMPQUERY", "UsdPrimCompositionQuery Class Reference", API + "class_usd_prim_composition_query.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-LAYEROFFSET", "SdfLayerOffset Class Reference", API + "class_sdf_layer_offset.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-VARIANTSET", "UsdVariantSet Class Reference", API + "class_usd_variant_set.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-API-REFERENCES", "UsdReferences Class Reference", API + "class_usd_references.html", "Pixar / OpenUSD", "api-reference"),
 ("PSRC-SPEC-USDZ", "Usdz File Format Specification", "https://openusd.org/release/spec_usdz.html", "Pixar / OpenUSD", "specification"),
]
VERIFIED_AT_BATCH2 = "2026-12-11"
