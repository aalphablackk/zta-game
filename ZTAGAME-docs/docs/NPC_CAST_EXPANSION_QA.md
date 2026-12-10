# NPC Cast Portrait Expansion — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Twelve distinct editable 512×512 SVG NPC portrait illustrations are added for employer/business owner, teacher, doctor, fitness trainer, landlord, musician, shopkeeper, public service officer, student, journalist/creator, mechanic and career rival roles. Combined with the eight earlier NPC raster portraits, the working library contains twenty NPC portrait assets; this is not twenty fully completed NPC characters.

Stable IDs, role labels, paths, anchors, reuse and provenance are recorded in `public/assets/characters/npc-cast/manifest.json`.

## Automated checks
All twelve SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
The vector portraits differ stylistically from the earlier raster NPC portraits. Visual normalization, canonical identity mapping, names/relationship data, expression/animation variants, full-body sprites and runtime integration remain outstanding. Do not count portrait files as completed NPC characters.
