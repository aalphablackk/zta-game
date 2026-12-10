# VFX and Weather Overlay Starters — QA

Date: 2026-12-10
Status: generated-unintegrated; not runtime-integrated.

## Contents
Fourteen editable SVG overlays:
- Eight 512×512 feedback/reward sprites: sparkle burst, reward coin burst, XP star, heart pulse, energy lightning, confetti celebration, smoke puff and success ring.
- Six 1600×900 transparent weather/lighting overlays: rain, snow, fog, sunbeams, night stars and cloud shadows.

Per-family manifests include stable IDs, dimensions, anchors, reuse, provenance and fallback behavior.

## Automated checks
All 14 SVGs parse as XML and render successfully to PNG previews.

## Acceptance gates
These are static vector overlays. Runtime timing, animation, blend modes, layering, reduced-motion/accessibility behavior and scene compositing must be implemented and validated in-game before production approval.
