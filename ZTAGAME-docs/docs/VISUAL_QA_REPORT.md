# Visual QA report — Phase 2.5

Last reviewed: 2026-12-11

## Scope

Starter-home visual integration on `feature/phase-2-visual-asset-integration`.

## Repository evidence

- Scene integration entry point: `src/app/game-client.tsx`.
- Typed asset registry: `src/content/assets.ts`.
- Renderer: PixiJS 8.23.0 client-side scene in `src/components/scene/pixi-home-scene.tsx`, using a 1600×900 logical scene and WebGL rendering.
- Loaded visual assets include the room plate, registered furniture sprites and Male/Female player-base sprites. The computer workstation is drawn with Pixi Graphics because no dedicated computer sprite is registered.
- Selection outlines are layered above sprites; object labels are rendered in Pixi so they remain visible after the DOM fallback is hidden. Label regions are included in object hit areas.
- React remains responsible for the HUD, accessible controls, actions and persistence; the pure TypeScript engine remains authoritative for simulation. The DOM scene remains the initialization/texture-failure fallback.
- GitHub Actions run `48755026123` for HEAD `92fc038e96904fc945a80460eb8ae2e6225d1451` passed install, lint, typecheck, tests, coverage and production build. PR validation run `48755036315` also passed all those steps.

## Manual QA matrix

| Check | Status | Evidence / next action |
|---|---|---|
| 320 CSS px | Not run | Inspect scene crop, HUD stacking and horizontal overflow in a real browser |
| 390 CSS px | Not run | Inspect common mobile viewport and touch targets |
| 768 CSS px | Not run | Inspect tablet composition and scene scaling |
| 1024 CSS px | Not run | Inspect intermediate desktop layout |
| 1440 CSS px | Not run | Inspect full desktop composition |
| Keyboard object selection | Not run | Verify every important object can be selected without a pointer |
| Touch object selection | Not run | Verify hit regions on a touch device/emulator |
| Reduced motion | Not run | Verify `prefers-reduced-motion` disables nonessential motion |
| Texture/load failure | Not run | Verify accessible DOM fallback and retained React interaction route |
| WebGL unavailable | Not run | Force/observe unsupported WebGL and verify fallback remains usable |
| Save regression | Not run | Verify `zta.local-save.v2` remains readable and updates after actions |
| Console/network errors | Not run | Inspect a running browser session |

## Current conclusion

The PixiJS renderer and the latest selection/label corrections are present in the repository, and both the push and PR GitHub Actions validations pass. This establishes automated code/build validation only. No browser session or screenshot evidence was available during this review. The responsive composition, interaction, fallback and persistence matrix remains unverified; the scene is **not visually accepted**, and Phase 2.5 is **not complete**.

## Environment limitation

This review used the GitHub repository connector only. It did not have a checked-out working tree, Node/npm shell or browser session. No local dependency installation, screenshot capture or manual browser QA was performed.

## 2026-12-11 — Pixi scene review follow-up

- Fixed selection outlines being inserted beneath sprites; outlines now render above the object artwork.
- Added object-name labels directly to the Pixi scene, because the DOM fallback is hidden after successful Pixi initialization. Label regions are included in hit areas.
- Automated CI verifies compilation and existing tests, not visual quality or browser behavior. Owner/browser confirmation remains required at the listed viewport sizes.
