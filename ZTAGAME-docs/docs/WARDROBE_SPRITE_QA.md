# Wardrobe Starter Sprite Batch — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Sixteen independent transparent PNG sprites, each 512×512:
- Tops: mustard zip hoodie; cream oversized T-shirt.
- Outerwear: charcoal bomber; purple varsity jacket.
- Bottoms: blue denim jeans; olive cargo trousers; black stripe joggers; burgundy pleated skirt.
- Footwear: white low-top sneakers; black high-tops; brown work boots; red running shoes.
- Accessories: black baseball cap; mustard beanie; black/gold glasses; gold chain.

Stable IDs, slot assignments, paths, anchors, reuse guidance and provenance are recorded in `public/assets/characters/wardrobe/manifest.json` and the canonical `src/content/assets/manifest.json`.

## Automated checks
- All 16 files decode as 512×512 RGBA PNGs.
- All four canvas corners are fully transparent.
- Each sprite has a non-empty alpha bounding box.
- A source sheet and contact sheet are retained.

## Acceptance gates
These are individual visual cutouts, not yet rig-fitted clothing layers. The avatar system must validate body fit, anchor alignment, occlusion order, slot compatibility, gender/body preset parity, outfit composition and mobile scene rendering. Manual native-size edge review remains required around white garments and shoes. Do not mark production-approved until integrated and visually accepted in-game.
