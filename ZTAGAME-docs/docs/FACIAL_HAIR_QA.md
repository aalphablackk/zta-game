# Facial Hair Layer Starters — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Eight editable 512×512 SVG facial-hair overlays: short beard, full beard, goatee, stubble, classic moustache, curled moustache, chin strap and sideburns. Stable IDs, paths, anchors, reuse and provenance are in `public/assets/characters/facial-hair/manifest.json`.

## Automated checks
All eight SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
Validate face geometry, anchor/scale, skin-tone fit, facial-hair parity, occlusion and animation compatibility before production approval.
