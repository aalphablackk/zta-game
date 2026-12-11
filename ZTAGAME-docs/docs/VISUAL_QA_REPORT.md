# Visual QA report — Phase 2.5

Last reviewed: 2026-12-11

## Scope

Starter-home visual integration on `feature/phase-2-visual-asset-integration`.

## Repository evidence

- Scene integration entry point: `src/app/game-client.tsx`.
- Typed asset registry: `src/content/assets.ts`.
- Renderer: PixiJS 8.23.0 client-side scene in `src/components/scene/pixi-home-scene.tsx`.
- The renderer loads the starter-room plate, registered furniture sprites and Male/Female player-base sprites. The computer workstation is drawn with Pixi Graphics because no dedicated computer sprite is registered.
- A teardown guard prevents Pixi Application destruction before asynchronous initialization completes and prevents duplicate destruction.
- The composition now has separate landscape and portrait logical layouts, larger object/player bounds, floor-contact selection glows instead of large rectangular selection boxes, and responsive workstation positioning.
- React remains responsible for the HUD, accessible controls, actions and persistence; the pure TypeScript engine remains authoritative for simulation. The DOM scene remains the initialization/texture-failure fallback.
- Lifecycle fix commit `589baa3611a1f801c5399f2d307b83001ce62e36`: push run `48756816654` and PR run `48756824672` passed install, lint, typecheck, tests, coverage and production build.
- Latest visual composition HEAD: `7f2e6dca53cab7c1d23b5696b82aa3088dffacef`. CI validation is pending.

## Owner screenshot review — 2026-12-11

The owner supplied a desktop browser screenshot showing the room plate filling the scene, but the bed, wardrobe, desk, sofa and avatar appeared too small relative to the room. The wardrobe selection rectangle was visually oversized compared with the visible prop. The scene was not accepted.

Changes made in response:
- Increased logical furniture and avatar dimensions.
- Replaced the rectangular selection outline with a floor-contact glow.
- Added a portrait composition for narrow viewports rather than scaling the landscape layout into a tall viewport.
- Matched the landscape logical scene ratio to the actual room viewport to reduce letterboxing/cropping.
- Kept the workstation graphic aligned as the viewport switches between compositions.

These are implementation changes, not proof of visual acceptance. The owner must inspect the latest branch build in a real browser.

## Manual QA matrix

| Check | Status | Evidence / next action |
|---|---|---|
| Desktop screenshot / object proportions | Pending owner retest | Compare furniture and avatar size, floor placement, depth and selection feedback |
| 320 CSS px | Not run | Inspect portrait composition, crop, HUD stacking and horizontal overflow |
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

The renderer lifecycle fix has passed CI. The responsive composition and sizing changes are committed, but the latest CI is pending and no browser screenshot exists for the revised scene. Do not mark the scene visually accepted or Phase 2.5 complete until CI passes and the owner confirms the updated desktop and mobile browser views.

## Environment limitation

Repository edits and CI were performed through GitHub. No connected local browser/Node shell is available in this session. No browser screenshot, responsive manual QA or visual acceptance is claimed.
