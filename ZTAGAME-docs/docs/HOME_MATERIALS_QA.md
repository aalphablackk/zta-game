# Home Wall and Floor Material Tiles — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Twelve editable 512×512 SVG material tiles: six wall finishes (plaster, painted, brick, concrete, wallpaper and wood panel) and six floor finishes (hardwood, ceramic tile, carpet, concrete, marble and stone). Stable IDs and paths are in `public/assets/home/materials/manifest.json`.

## Automated checks
All twelve SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
Check seamless repetition at multiple scales, room lighting/shadows, perspective and material-to-upgrade mapping. These are surface tiles only; they do not implement room geometry or property upgrade behavior.
