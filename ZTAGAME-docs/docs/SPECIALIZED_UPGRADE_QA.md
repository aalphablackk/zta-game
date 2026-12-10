# Specialized Home Upgrade Sprites — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Twelve editable 512×512 SVG upgrade sprites provide three visible tiers for four specialized families: music studio, creator equipment, fitness equipment and business premises. Stable IDs, tier order, paths and reuse metadata are in `public/assets/home/upgrades/specialized/manifest.json`.

## Automated checks
All twelve SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
Validate footprint, placement, depth order, installed-state change, upgrade-family links and engine-owned functional modifiers before production approval. Prices and effects must not be embedded in artwork.
