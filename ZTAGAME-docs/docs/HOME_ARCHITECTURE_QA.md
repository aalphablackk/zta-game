# Home Interior Architecture Modules — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Eight editable 512×512 SVG modules: wood door, modern door, glass sliding door, single window, double window, sliding balcony window, staircase and room divider. Stable IDs, paths, anchors and reuse metadata are in `public/assets/home/architecture/manifest.json`.

## Automated checks
All eight SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
Validate room shell fit, scale, collision geometry, navigation, anchors, depth order and property-tier compatibility before production approval.
