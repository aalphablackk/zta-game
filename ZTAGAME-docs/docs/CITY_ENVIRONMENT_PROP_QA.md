# City Environment Prop Starter Pack — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Twenty editable 512×512 SVG modular props: street lamp, bus stop, bench, tree planter, traffic light, signpost, mailbox, fire hydrant, cafe table, market stall, office desk, school lockers, hospital bed, park swing, gym bench, stage speaker, ATM, city bus, taxi and park bin. Stable IDs, paths, anchors and reuse metadata are in `public/assets/environments/props/manifest.json`.

## Automated checks
All twenty SVGs parse as XML, declare 512×512 viewBoxes and render to PNG previews. A contact sheet is included.

## Acceptance gates
Validate scene scale, anchors, occlusion, local location IDs, interaction hit areas and placement across neighbourhoods/interiors before production approval. These are modular props, not complete location scenes or functional services.
