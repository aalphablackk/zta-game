# Mini-game Foreground Props — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Twelve editable 512×512 SVG props align to MG-01 through MG-12: dodge barrier, rhythm note, sweet-spot target, memory tile board, dialogue choice cards, racing kart, boxing gloves, cooking pan, repair toolkit, tension spring, search magnifier and choice signpost.

## Automated checks
All 12 SVG files parse as XML, declare 512×512 viewBoxes and render successfully to PNG previews. Stable IDs and metadata are in `public/assets/minigames/props/manifest.json`.

## Acceptance gates
These are foreground props only; game-specific controls, hit areas, animation, HUD, result states, responsive layout and engine mappings remain outstanding. Validate contrast, hit regions and reuse in each mechanic family before production approval.
