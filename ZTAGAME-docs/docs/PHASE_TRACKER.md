# Phase 2.5 — Visual integration tracker

Last verified: 2026-12-10  
Active branch: `feature/phase-2-visual-asset-integration`  
Verified starting HEAD: `612e8e5b87cd16cb5391e5394bf8001498db0a09`

This tracker separates asset delivery from runtime integration and acceptance. A checkbox is complete only when evidence exists in the repository or a recorded QA run.

## A. Asset foundation

- [x] Shared asset library is present under `public/assets/` (repository tree inspection; 569 asset files were present at the last inventory).
- [x] Typed starter-room asset paths exist in `src/content/assets.ts`.
- [x] Starter-room background, four furniture sprites and two avatar base paths are referenced by the current React scene.
- [ ] Review the full asset catalogue for production quality, anchors, transparent bounds, scale, provenance and reuse before wiring more assets.
- [ ] Merge the generated delivery manifest into the canonical runtime manifest deliberately; do not assume the planning/delivery manifests are interchangeable.

## B. PixiJS scene runtime

- [ ] Install PixiJS 8.23.x using npm in a real Node 22.13+ checkout.
- [ ] Commit the npm-generated `package-lock.json`; never hand-author lockfile entries.
- [ ] Add a client-only reusable Pixi scene component with lifecycle-safe init/destroy and resize handling.
- [ ] Load the room plate and registered sprite assets through one shared asset-loading path.
- [ ] Implement scene coordinate scaling, stable depth ordering, anchors and independent hit regions.
- [ ] Cap renderer resolution/device pixel ratio for mobile performance.
- [ ] Provide a graceful fallback when WebGL/WebGPU or texture loading fails.

## C. Gameplay and state boundary

- [ ] Emit typed presentation intents from scene hit targets (for example, select a stable home-object instance ID).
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

The current scene is still DOM/React-based. PixiJS is absent from both `package.json` and `package-lock.json`. The next code gate is a real npm installation and generated lockfile in a connected Node environment. The latest recorded CI success belongs to the starting HEAD above and must not be represented as verification of later commits.