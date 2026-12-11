# Phase 2.5 — Visual integration tracker

Last verified: 2026-12-11
Active branch: `feature/phase-2-visual-asset-integration`  
Verified starting HEAD: d2384fbacf990f8a281f92fb10168e7d1d5b832d

This tracker separates asset delivery from runtime integration and acceptance. A checkbox is complete only when evidence exists in the repository or a recorded QA run.

## A. Asset foundation

- [x] Shared asset library is present under `public/assets/` (repository tree inspection; 569 asset files were present at the last inventory).
- [x] Typed starter-room asset paths exist in `src/content/assets.ts`.
- [x] Starter-room background, four furniture sprites and two avatar base paths are referenced by the current React scene.
- [ ] Review the full asset catalogue for production quality, anchors, transparent bounds, scale, provenance and reuse before wiring more assets.
- [ ] Merge the generated delivery manifest into the canonical runtime manifest deliberately; do not assume the planning/delivery manifests are interchangeable.

## B. PixiJS scene runtime

- [x] Install PixiJS 8.23.0 using npm in GitHub Actions on Node 22.13+.
- [x] Commit the npm-generated `package-lock.json`; never hand-author lockfile entries.
- [x] Add a client-only Pixi scene component with init/destroy lifecycle and ResizeObserver sizing.
- [x] Load the room plate, furniture sprites and avatar bases through Pixi Assets.
- [x] Implement responsive logical-coordinate scaling, depth ordering, sprite anchors and independent rectangular hit regions (initial calibration).
- [x] Cap renderer resolution/device pixel ratio at 2.
- [ ] Provide a graceful fallback when WebGL/WebGPU or texture loading fails.

## C. Gameplay and state boundary

- [x] Emit stable home-object instance IDs from Pixi hit targets; React handles selection.
- [ ] Route intents through existing React handlers and the existing engine APIs.
- [ ] Preserve `zta.local-save.v2`, `loadGame`, `serializeGame`, game state schema and current action IDs.
- [ ] Keep all simulation, clock, money, needs and progression changes in the pure TypeScript engine.
- [ ] Keep HUD, dialogs, contextual actions and accessible semantic controls in React.

## D. Character and scene polish

- [ ] Establish consistent foot anchors and character/furniture scale.
- [ ] Add character idle/interaction poses only where the source atlas and frame manifest support them.
- [ ] Do not imply a complete walk cycle or female animation parity until both are actually produced and reviewed.
- [ ] Add selection feedback and subtle scene transitions without making essential information animation-only.

## E. Acceptance

- [ ] Unit tests for scene intent mapping, asset resolution and renderer fallback.
- [ ] Lint, typecheck, full tests, coverage and production build pass on the final commit.
- [ ] Browser QA at 320, 390, 768, 1024 and 1440 CSS px.
- [ ] Keyboard and touch selection verified; hover is never the only interaction.
- [ ] `prefers-reduced-motion` behavior verified.
- [ ] Confirm no horizontal overflow, broken textures, console errors or save regressions.
- [ ] Record screenshots/results in `VISUAL_QA_REPORT.md`.
- [ ] Update handoff, changelog and this tracker in the same implementation commits.

## Current gate

PixiJS 8.23.0 is installed and the first client-side renderer is implemented. The existing DOM scene remains behind the canvas as fallback. The dependency commit passed lint, typecheck, tests, coverage and production build. Renderer CI and browser QA are pending; do not mark Phase 2.5 complete yet.

## Latest renderer integration checkpoint — 2026-12-11

- Latest Pixi renderer commit passed GitHub Actions: lint, typecheck, unit tests, coverage and production build.
- The computer/workstation object now has a Pixi-drawn monitor, stand and keyboard because the current asset map has no dedicated computer sprite. It remains mapped to the existing `computer-01` engine object and hit target.
- Selection state is read from a ref at texture-load completion, avoiding a stale initial selection if a player selects an object while the renderer is loading.
- Browser visual calibration, touch/keyboard QA and renderer-failure testing remain open; CI success is not browser QA evidence.
