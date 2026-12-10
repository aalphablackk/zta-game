# Home Simulation — First Playable Life Slice

Status: owner-approved; starter-home engine, first playable room interface and browser-local save/load wiring implemented on `feature/phase-2-core-engine`; owner-side verification and full acceptance remain outstanding.

## 1. Purpose

The home is a persistent, playable place in the player's life. It is not merely a housing menu, static dashboard background or reward screen. Players should be able to spend a satisfying session at home without pursuing a career objective.

ZTA takes inspiration from the feeling of personal ownership, expression and everyday activity in life-simulation games such as The Sims. It must create its own characters, art, systems and identity; this is a design reference, not a request to copy proprietary content or presentation.

The home belongs to the same simulation as the player's clock, needs, money, inventory, relationships and world. It must not become a disconnected minigame.

## 2. First playable scope

Build one compact starter home/room with a small set of clearly readable, interactive objects. The current feature-branch increment now provides the first room presentation, Male/Female avatar-base choice, five selectable objects, contextual action preview/confirmation and engine-dispatched interactions. The CSS/vector scene is prototype art direction, not final production character artwork. Browser-local persistence is wired through the versioned engine serializer; browser recovery and responsive behaviour still require owner-side verification.

The first slice should prove the complete loop:

1. Create a character and enter their starter home.
2. See the character represented consistently in the room.
3. Select an object and inspect available contextual actions.
4. Choose an action and see its time cost and relevant costs or effects before confirming.
5. Resolve the action through the pure TypeScript engine.
6. See the room/player state update and continue the day.
7. Leave and return to the home without losing state.
8. Reload the browser and recover the saved local game.

The first release does not need a huge floor plan, free-form building editor, multiplayer visitors or dozens of furniture assets. A polished, legible starter room with meaningful interactions is preferable.

## 3. Starter object interaction contracts

| Object | Initial actions | Simulation effects |
|---|---|---|
| Bed | Sleep, nap, rest | Uses explicit in-game minutes; invokes the health/sleep rules and respects the 1,440-minute day |
| Refrigerator / kitchenette | Prepare simple meal, eat, inspect food | Uses food/inventory and money rules when implemented; affects hunger/energy only through defined rules |
| Wardrobe | Change outfit, save look | Changes equipped cosmetic items; no time cost unless a future activity explicitly justifies one |
| Desk | Study, write, plan | Uses time and energy; may improve a relevant skill or produce a tracked outcome |
| Computer | Remote work, create music, research/learn | Context-dependent actions from career/life content packs; uses existing activity contracts |
| Sofa / seating | Relax, read, invite someone to sit (later) | Uses time; can support recovery or social interactions where the relevant systems exist |
| Shower / bathroom fixture | Shower, personal care | Reserved for the needs-system increment; do not invent hygiene penalties before the need is specified |
| TV / entertainment | Watch, listen, follow news | Optional leisure actions; may affect mood/knowledge only through defined content rules |

Do not add every object to the first implementation. Start with bed, wardrobe, desk/computer and one leisure or food interaction. Add objects only when their action is fully connected to engine state and tests.

## 4. Home state model

The engine should eventually represent:

- A stable home/property ID and home tier.
- Room/area definitions and their ordered object placements.
- Owned furniture/decor items and equipped/placed state.
- Object condition or availability only when gameplay requires it.
- Home upgrade level and explicit upgrade costs.
- Functional modifiers (for example, sleep quality or work efficiency) expressed as bounded, explainable engine data.
- A schema-versioned save representation.

Keep catalog definitions separate from player-owned instances. The content catalogue defines what an object is; the player's save records what they own, where it is placed and its state.

Do not store arbitrary remote image URLs as authoritative object identity. Use stable content IDs and versioned asset references.

## 5. Home progression and upgrades

Housing progression remains the documented long-term ladder: couch/shelter situation, shared room, rented room, apartment, house and mansion. The first slice needs only one starter tier and a credible upgrade preview or locked future progression—not a full property market.

Upgrades should be earned through play and balanced against other life priorities. They can improve space, comfort, storage or available object slots. Better furniture may provide modest, explainable functional benefits, but must not create pay-to-win advantages or make basic life actions inaccessible.

The neighbourhood may later influence travel, opportunities, services and social context. Do not make neighbourhood effects a hidden competence modifier.

## 6. Visual and interaction requirements

- Use the approved 2D/2.5D illustrated direction: a readable room, expressive avatar and visible interactable objects.
- Prefer a fixed or gently navigable room composition for the first slice over an expensive free-camera/3D world.
- Every interactive object needs a clear focus/selected state and accessible action list.
- Support mouse, touch and keyboard; do not make hover the only way to discover actions.
- On narrow screens, keep the room legible and actions reachable without horizontal scrolling.
- Respect reduced-motion settings. Room ambience must not obscure controls or text.
- The character's identity and outfit must remain consistent when moving between home and other scenes.
- Keep HUD information modest: current time/day, a few relevant needs/resources and the selected object's actions.

## 7. Engine rules and boundaries

- The pure TypeScript engine owns object interactions, time costs, money changes, inventory ownership, upgrade requirements and effects.
- UI components render the room and dispatch typed commands; they do not directly mutate authoritative game state.
- Every timed action uses the canonical activity/day rules. No browser timer or real-world elapsed time advances the player's day.
- Invalid actions (insufficient time, funds, ownership or requirements) must fail without partial state mutation.
- Deterministic seeded behaviour is used where outcomes involve randomness.
- Core home play must work offline and without an AI provider or network request.
- AI may optionally enrich non-authoritative dialogue or decorative content in a later phase, but it cannot be required for object actions, progression or saves.

## 8. First-slice acceptance criteria

- A new player can enter a visible starter home with their chosen avatar.
- At least four distinct objects expose contextually appropriate interactions.
- At least three actions make tested, visible changes to time or player state.
- The player can change outfit without losing other progress.
- The player can complete a satisfying home-only session without starting a career event.
- A day cannot exceed 1,440 minutes; sleep remains inside that day.
- Insufficient time or money leaves the state unchanged.
- Saving, refreshing and loading preserves the character, home, placed objects and completed actions.
- The room and all core interactions are usable at 320px, 390px, tablet and desktop widths.
- No AI, cloud service, payment method or paid infrastructure is required.

## 9. Deliberately deferred

Free-form house construction, full neighbourhood simulation, visitors/household members, deep cooking recipes, complete hunger/hygiene systems, furniture marketplace, property ownership economy, multiplayer visits and 3D rendering are later increments. They must not block the first playable home slice.


## 10. Visual asset pipeline update — 2026-12-10

The current CSS/SVG room is a functional prototype, not the final visual direction. The owner has requested that the room, character and interface meet the canonical PDF's illustrated game-art quality before expanding gameplay.

A first original empty room environment plate (1600×900 WebP) is prepared and delivered in `zta-art-direction-pack.zip`; extract it into the repository root so the image is available at `public/assets/world/starter-room-background.webp`. The live CSS scene references this path and hides the synthetic CSS wall/window/poster/plant/floor decorations. The art pack also contains a concept-only life-hub reference; do not treat embedded labels or numbers as UI/data.

PixiJS 8.23.x is selected for 2D scene rendering, with React retaining accessible HUD/actions and the TypeScript engine retaining all authoritative state. PixiJS is not yet installed or integrated; lockfile update and scene renderer are still outstanding. See `ART_PIPELINE.md` and decision D-049.
