# Character Hair and Expression Layers — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Sixteen editable 512×512 SVG character layers:
- Hair/headwear: short curls, rounded afro, long braids, medium locs, high bun, low fade, medium waves and patterned headwrap.
- Expression overlays: neutral, happy, sad, angry, surprised, thinking, tired and excited.

Per-family manifests include stable IDs, source paths, anchors, provenance and reuse. Contact sheets are included.

## Automated checks
All 16 SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews.

## Acceptance gates
These are modular visual overlays, not fitted character rigs. Calibrate face geometry, anchor/scale, occlusion order and parity across base presets; validate dialogue and social-scene expressions in-game before production approval.
