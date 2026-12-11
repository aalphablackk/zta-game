# ZTA Art Production & Rendering Pipeline

Status: PixiJS 8.23.0 is installed and the client-side starter-room renderer is committed. CI is green; browser acceptance remains pending.

## 1. Purpose

The starter room must read as an illustrated life-simulation environment, not CSS furniture arranged inside a web dashboard. The art pipeline separates environment plates and parallax layers, independent furniture/prop sprites, player and NPC character sprites, animation states and outfit layers, and React interface overlays with engine-owned interactions.

Generated concept art is not automatically production-ready. Review every asset for anatomy, perspective, cropping, legibility, consistency and provenance before shipping.

## 2. Zero-cost toolchain

| Concern | Tool | Decision |
|---|---|---|
| 2D rendering | PixiJS 8.23.x | MIT-licensed renderer for scene composition, sprites, hit areas, pointer/touch input and animation |
| Interface | Next.js + React | Keep HUD, contextual action panel, navigation, dialogs and accessible semantic controls in React |
| Simulation | Existing pure TypeScript engine | Remains authoritative for time, money, needs, skills, object actions and save state |
| UI state | Existing Zustand/React state | Bridge engine snapshots to scene presentation; never let Pixi mutate game state directly |
| Painting and asset cleanup | Krita | Free/open-source artwork authoring and cleanup |
| Optional 2.5D modelling | Blender | Free/open-source room/prop/pose rendering when useful; not required for first pass |
| Persistence | Existing versioned local save | No new cloud service or paid infrastructure |

No paid plugins, subscriptions, API calls, hosted asset pipelines, cloud rendering or billing accounts are required.

## 3. Runtime boundaries

1. React owns the application shell and accessible controls.
2. PixiJS owns the visual scene canvas and presentation-only sprite transforms.
3. Pixi pointer events emit typed intent such as select-home-object(objectId).
4. React routes that intent to existing engine interaction/query functions.
5. Engine results are validated and persisted through the existing save serializer.
6. React passes the updated state snapshot back to the scene renderer.
7. No Pixi ticker, browser timer or wall-clock callback may advance the game clock.

The scene must degrade gracefully if WebGL/WebGPU is unavailable or a texture fails to load. Provide an accessible fallback state and retain a working React interaction route.

## 4. Asset structure and naming

Use stable content IDs and local assets. Do not persist arbitrary remote URLs.

```text
public/
  assets/
    world/
      starter-room-background.webp
    characters/
      player/
        male/
        female/
    furniture/
      bed/
      wardrobe/
      desk/
      computer/
      sofa/
    props/
    ui/
```

Asset names should describe content and state, for example avatar-male-idle-front-v01.webp, avatar-female-idle-front-v01.webp, avatar-male-walk-cycle-v01.png, furniture-bed-starter-v01.webp and furniture-sofa-starter-v01.webp.

A sprite atlas must include a machine-readable manifest with frame bounds, anchor points, scale reference and animation frame timing. Keep hit areas independent from transparent sprite bounds.

## 5. Art direction rules

- Match the canonical ZTA Game Experience - Current Visual Direction.pdf.
- Stylised 2D/2.5D illustration, expressive characters, cinematic but readable lighting, coherent perspective and material treatment.
- Character artwork must preserve identity across room, wardrobe and gameplay scenes.
- Male and Female avatar bases must have equal visual quality, customisation depth and gameplay access.
- Character artwork is separate from environment art; no character should be baked into the reusable room background.
- Interactive furniture is separate from the environment plate.
- Never bake labels, HUD, player balances, action buttons or illustrative fake gameplay values into a reusable scene asset.
- Avoid emoji as essential interface icons.
- Generated images are starting artwork; review and revise before calling them production assets.

## 6. First art milestones

### A0 — Starter environment plate
- One original, empty starter-room background at 16:9.
- No avatar or interactive furniture baked into the background.
- Local WebP asset, responsive cover/crop behaviour and a non-broken fallback.
- Record provenance and review at desktop/mobile aspect ratios.

### A1 — Furniture sprite set
- Bed, wardrobe, desk, computer and sofa as separate transparent sprites.
- Shared perspective, floor plane, scale and light direction.
- Independent hit targets and selection feedback.
- No CSS geometric furniture as the final art.

### A2 — Character base set
- Male and Female idle full-body sprites with comparable detail and silhouette quality.
- Transparent background, stable anchor/foot baseline and consistent camera angle.
- Neutral, happy and tired expression variants where feasible.
- At least one basic walk cycle and object-use pose before claiming movement/interaction animation.

### A3 — Scene composition
- PixiJS stage with responsive scaling and clear object depth ordering.
- Scene coordinates mapped to responsive hit regions.
- Furniture selection connected to existing engine object IDs.
- Avatar positioning/animation driven by presentation state; simulation state remains engine-owned.

### A4 — Polish and acceptance
- Lighting/time-of-day treatment, subtle ambient motion, sound only if authored and optional.
- Reduced-motion support, keyboard-equivalent controls, touch targets and low-power fallback.
- Visual owner approval at 320, 390, 768, 1024 and 1440 CSS px.
- Lint, typecheck, full tests, production build and manual browser QA.

## 7. Performance and accessibility

- Prefer WebP/AVIF for static plates; transparent WebP or PNG for sprites depending on alpha/quality.
- Avoid oversized source textures and unnecessary duplicate texture loads.
- Cap device pixel ratio for the scene renderer on high-density mobile displays.
- Resize with the canvas container, not the full browser window, when the scene is in a panel.
- Respect prefers-reduced-motion; no essential information is animation-only.
- Keep semantic React controls available for every important scene action.
- Ensure object selection is possible by keyboard and touch, not hover alone.
- Do not let the Pixi scene create horizontal overflow or block mobile scrolling.

## 8. Current asset status

### 2026-12-10 interior-first batch
- 16 independent transparent furniture sprites: four beds, four sofas, four desks/workstations and four wardrobes.
- 20 independent transparent home-object sprites: kitchen appliances/cabinetry, bathroom fixtures, entertainment, bookcase/storage, floor lamp, potted plant, rug and curtains.
- One 16:9 empty starter-room environment plate.
- Delivery manifest records stable IDs, file paths, dimensions, alpha, anchors, provenance, reuse and `generated-unintegrated` status.
- The supplied `ZTA-Game-Experience-Visual-Direction-Updated.pdf` is the visual reference for this batch; the life-hub composition and furnishing/upgrade board guide interior priorities.
- This batch is not yet merged into the runtime `src/content/assets/manifest.json`, wired to engine object IDs, or reviewed in Pixi/React. The generated package's manifest is a delivery manifest and must be merged deliberately.
- Character/NPC base art and rigging, outfit layers, character animation atlases, full world environments, minigame-specific frame atlases, production UI icons and effects remain outstanding.

## 8A. Asset acceptance gates
1. Inspect alpha edges, object perspective, scale and style consistency.
2. Verify all paths and stable IDs against the canonical catalogue; no duplicate IDs.
3. Define scene anchor, footprint, depth order, hit area and placement compatibility separately from transparent sprite bounds.
4. Connect only to existing engine object/action IDs; visual assets must not invent simulation effects.
5. Add texture-load fallback, keyboard/touch-equivalent selection, reduced-motion handling and responsive QA at 320, 390, 768, 1024 and 1440 CSS px.
6. Run lint, typecheck, unit tests and production build after integration.

## 8. Current asset status

- Original empty starter-room environment plate prepared at 1600×900 and compressed to WebP.
- A separate generated life-hub image exists as a visual concept reference only; its embedded text and sample numbers are not live UI content.
- The asset pack is delivered separately for the owner to extract into the repository. It is not yet committed as a binary Git asset.
- The current CSS/vector furniture and SVG avatar remain prototypes until replaced by independent production-quality art assets.
- PixiJS is selected, but package installation and runtime integration are not yet complete. Do not claim PixiJS is installed or rendering until dependency lockfile, component, tests and browser QA are verified.


## 9. Whole-game asset inventory

The whole-game asset scope is now catalogued in `ART_ASSET_CATALOG.md`, with a machine-readable planning manifest at `src/content/assets/manifest.json`. These are the source of truth for stable asset IDs, reuse families, animation vocabulary, career archetypes, scene families, metadata and production status. Add new asset IDs there before producing artwork. Do not create screen-specific duplicates of existing assets.

The manifest is a planning catalogue. It deliberately does not pretend that ungenerated artwork files exist. The first complete production pack must establish the shared character rig and Male/Female parity, starter wardrobe, environment plate, five independent furniture sprites, atlas metadata and runtime validation. Subsequent packs reuse the same art bible and rig.


## 10. Verified runtime status — 2026-12-10

The current feature branch has the starter-room background, four furniture sprite paths, and male/female base sprite paths registered in `src/content/assets.ts`; the React scene renders these through DOM `img` elements and CSS positioning in `src/app/game-client.tsx`. This is a useful first visual slice, but it is not the A3 PixiJS scene milestone.

The repository pins `pixi.js` at `8.23.0` in `package.json` and the npm-generated lockfile. `src/components/scene/pixi-home-scene.tsx` creates the client-side PixiJS canvas, loads the room plate and registered object/avatar textures, applies responsive scene scaling and independent rectangular hit regions, and emits object-selection intents to React. The existing DOM scene remains underneath as a fallback. React still owns actions, engine state and persistence. Renderer CI and browser acceptance remain outstanding.

The full public asset library is present in the repository, but generated/unreviewed assets must remain labelled as such until their visual quality, metadata, anchors, hit areas and gameplay wiring are accepted. Refer to `PHASE_TRACKER.md` and `VISUAL_QA_REPORT.md` for the evidence-based status.

## 11. First PixiJS runtime slice

- PixiJS 8.23.0 initializes client-side only, preserving the Next.js static-export boundary.
- Scene uses a 1600×900 logical coordinate space, container-fit scaling, device-pixel-ratio cap of 2, local texture loading, depth ordering and independent rectangular pointer hit areas.
- Pixi emits stable home-object IDs only. React remains responsible for selection state; the pure engine remains authoritative for simulation and actions.
- Existing DOM room remains behind the Pixi canvas as fallback if initialization or texture loading fails.
- This is an initial placement pass. Furniture anchors/footprints, mobile crop, WebGL-unavailable behavior and browser screenshots still require QA.


## 10A. Renderer follow-up — 2026-12-11

- Latest GitHub Actions validation passed lint, typecheck, tests, coverage and production build.
- The computer object is rendered with Pixi Graphics primitives until a dedicated production computer sprite is approved and registered. This avoids silently leaving an invisible selectable object when the DOM fallback is hidden.
- Selection state is sampled after asynchronous texture loading so a selection made during startup is not lost.
- The current renderer requests WebGL; when initialization or texture loading fails, the React/DOM scene remains the fallback. Actual WebGL-disabled/browser fallback behaviour still requires manual QA.
- No browser screenshot or responsive visual acceptance is claimed from CI.
