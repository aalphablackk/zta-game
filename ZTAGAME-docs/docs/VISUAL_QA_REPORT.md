# Visual QA report — Phase 2.5

Last reviewed: 2026-12-10

## Scope

Starter-home visual integration on `feature/phase-2-visual-asset-integration`.

## Repository evidence

- Current scene component: `src/app/game-client.tsx`.
- Current asset registry: `src/content/assets.ts`.
- Current renderer implementation: DOM/React elements and CSS, including an environment background image, furniture image elements and an avatar image element.
- PixiJS: not present in `package.json` or `package-lock.json` at the verified starting HEAD.
- Existing CI: GitHub Actions run `48660482792` for starting HEAD `612e8e5b87cd16cb5391e5394bf8001498db0a09` reported success for install, lint, typecheck, tests, coverage and production build.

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
| Texture/load failure | Not run | Verify accessible fallback and retained React interaction route |
| Save regression | Not run | Verify `zta.local-save.v2` remains readable and updates after actions |
| Console/network errors | Not run | Inspect a running browser session |

## Current conclusion

The repository contains an initial functional DOM-based starter-room art integration. The available CI result validates the starting commit's automated checks, not visual quality or responsive behavior. No browser session or screenshot evidence was available during this review. Therefore the scene is **not visually accepted**, and Phase 2.5 is **not complete**.

## Environment limitation

This review used the GitHub repository connector only. It did not have a checked-out working tree, Node/npm shell or browser session. No dependency installation, local test run, production build, screenshot capture or manual browser QA was performed as part of this review.

## 2026-12-11 — Pixi scene review follow-up

- Code review identified that selection outlines were inserted beneath sprites, which could hide the highlight, and the hidden DOM fallback also meant object-name labels were not visible after Pixi became ready.
- The renderer now places the selection outline above each object sprite and renders object-name labels directly in Pixi, with the label included in the hit region.
- Automated CI verifies compilation and existing tests only. These fixes still require owner/browser confirmation at the listed viewport sizes; this report does not mark visual QA complete.
