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
