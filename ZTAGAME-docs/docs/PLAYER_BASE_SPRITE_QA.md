# Player Base Sprite Batch — QA Report

Date: 2026-12-10
Branch: `feature/phase-2-core-engine`
Status: generated-unintegrated; not runtime-integrated.

## Batch
- Eight static full-body player base illustrations: four male-presenting and four female-presenting presets.
- Individual exports: 512×768 transparent RGBA PNG.
- Anchor: bottom-centre (0.5, 1.0).
- Stable IDs are registered in `src/content/assets/manifest.json`.
- Working package contains the source sheet, per-asset manifest and contact sheet.

## Automated checks performed
- All eight exports have the expected 512×768 canvas.
- All four canvas corners are fully transparent.
- Every sprite has a non-empty alpha bounding box.
- The first background-removal pass was rejected due to background contamination; the retained pass uses a refined foreground mask.

## Known limitations / acceptance gates
- Native-size manual review is still required around hair curls, hands, shoes and clothing edges.
- The casual outfits are baked into each sprite; these are not modular wardrobe layers.
- These are static illustrations, not skeletal rigs, directional views or animation atlases.
- The batch does not complete the character creator: skin-tone range, face parts, hair assets, accessories, expressions and body customisation still need separate production.
- No NPC identity set, renderer loader, character schema mapping or in-game visual review is complete.
- Binary PNGs are prepared in the working asset package and are not yet committed to this repository.

Do not mark these assets production-approved until the manual visual review, repository placement, runtime loading, fallback and responsive scene checks pass.

## Derived portraits
- Eight 256×256 transparent portrait crops were created from the eight full-body bases for character-selector, profile-card and social-list reuse.
- Each portrait records its source base through `derivedFrom` in the canonical asset manifest. These crops are not additional identities.
- Automated checks also confirmed the expected portrait dimensions, non-empty alpha bounds and fully transparent canvas corners.
