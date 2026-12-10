# Visual System, UX & Responsive Game Screens

Status: v2 design direction. The canonical visual handoff is `ZTA Game Experience - Current Visual Direction.pdf`. It replaces the earlier seven-screen mockup PDF and interim appended-screen versions; do not use those superseded PDFs as the current visual target. These are design references, not production UI or game code.

## 1. Product experience goal

ZTA should feel like entering a living, expressive world—not opening an admin dashboard. The interface must make the player eager to see what happens next, while keeping time, health, money, choices and consequences understandable. The player should spend most of their attention in the scene or activity itself, not navigating stacks of cards.

The core experience is a continuous loop: **live your day → encounter an opportunity or event → choose how to respond → play or resolve the moment → see believable consequences → continue your life.**

## 2. Art direction

- **Mood:** cinematic, hopeful, personal and energetic; moments can be tense, funny, intimate, triumphant or quiet without losing warmth.
- **World style:** stylised 2D/2.5D illustrated environments and expressive characters, with layered lighting and restrained depth. Use original art direction; reference images are inspiration only and must not be copied.
- **Interface:** dark charcoal/navy surfaces, luminous teal for positive/active states, amber for opportunity/action, violet for identity/creative moments, blue for information and restrained coral/red for warnings. Avoid the flat stack-of-identical-cards look.
- **Typography:** Space Grotesk or a legible system fallback; strong hierarchy, short labels and readable body text.
- **Characters:** expressive, recognisable player avatar and NPCs. Appearance is customisable and cosmetic choices never determine personal worth or lock content. See `CHARACTER_CUSTOMIZATION.md`.
- **No emoji as primary UI icons:** use a consistent SVG/icon set. Decorative symbols may appear in art but must not carry essential meaning.

## 3.1 Visual density: moderate by default

The owner wants screens that illustrate actual gameplay, but remain comfortable to read. Use a **moderate information density**: enough HUD information to understand the scene, never every statistic at once. On a typical phone scene, prioritise (1) scene art and characters, (2) objective/current moment, (3) one primary interaction, (4) two or three relevant meters, and (5) a safe/alternate action. Move secondary details into expandable panels or post-scene summaries. Avoid tiny labels, tightly packed rows, excessive gradients, repeated cards and decorative controls that compete with the scene.

The visual handoff must show the intended playable screen composition—not just a blank wireframe, text-only event list or generic dashboard. Each scene board should show the environment, the player avatar, relevant NPCs, the mechanic's actual controls and a small, readable HUD. Generated art is a visual reference; all UI copy and sample numbers must be reviewed and treated as illustrative.

## 3. Design tokens

| Token | Value | Use |
|---|---|---|
| Background | `#0F1220` | App ground |
| Surface | `#1A1F36` | Panels and navigation |
| Surface raised | `#252C45` | Selected/interactive surfaces |
| Text | `#F2F4FF` | Primary text |
| Muted | `#A9B0CF` | Secondary text |
| Amber | `#FFB547` | Current node, opportunity, primary emphasis |
| Teal | `#3DD6B0` | Success, active state, health |
| Violet | `#8B7CFF` | Confidence, creative scenes |
| Blue | `#65A8FF` | Information, focus |
| Alert | `#FF8A7A` | Warning and bounded risk |
| Font | Space Grotesk / system-ui | All text |

Contrast target is at least 4.5:1 for normal text. Do not rely on colour alone. Touch targets should be at least 44×44 CSS px.

## 4. Screen families

### A. Life hub / daily dashboard
Show the character in their current environment, in-game date and time, remaining daily minutes, energy/fatigue/sleep context, available money and one clear next action. Show the 24-hour plan as a timeline, including sleep. Avoid filling the first screen with every statistic. The player should understand “where am I, what is happening today, and what can I do next?” in seconds.

### B. Event arrival / scene intro
Use a full-screen illustrated scene with a concise narrative hook, location/time, involved NPCs, why the event appeared and a transparent readiness breakdown. Offer meaningful approaches, a safe option and defer/skip where safe. Do not immediately dump the player into a mini-game without context.

### C. Active gameplay
The game should occupy the screen. Use a scene-specific background, visible character/NPC action, focused HUD, readable instruction, thumb-zone controls and short feedback. Avoid dashboard navigation during an active challenge unless pause/exit is explicitly supported. Show readiness perks in plain language (e.g. “Rehearsal widens the timing window”).

### D. Results and aftermath
Show what happened, outcome tier, actual changes to time/energy/health/skills/relationships/money/reputation, the reason for the result, a lesson and next choices. Include a callback or follow-up only when supported by event state. Never use generic praise detached from what the player did.

### E. Character creation / wardrobe
Character creation offers equally supported Male and Female avatar bases, followed by appearance, hair and outfit customisation. Large avatar preview with responsive outfit slots, owned/locked items, colour variants, saved looks and visible prices. Preview before confirming; cosmetic items are not pay-to-win.

### F. Money hub and investing
The Money hub summarises available cash, upcoming obligations, savings goal and recent income/expenses. A separate Investing screen shows portfolio value, contributions, holdings, risk labels, time horizon, available cash and realised/unrealised performance. Provide an optional learning panel and visible risk warning. Keep detailed ledgers, charts and transaction history one level deeper rather than crowding the home screen.

### G. Life systems
Separate focused views for career, people, health, finances, housing, inventory, learning, world map and Proof Wall. Use progressive disclosure and clear summaries.

## 5. Navigation and responsive layout

Primary destinations: **Home, Day, Career, People, Inventory, World, Profile/More**. On phones, use a compact bottom navigation with labels and a clear selected state; active scenes and mini-games take over the full screen. On tablets use a rail or compact bar; on desktop use a side navigation plus wider content canvas. Do not force the mobile bottom bar onto every active gameplay scene.

Breakpoints are implementation-tunable, but verify at 320, 360, 390, 768, 1024 and 1440 CSS px. Use fluid layout, safe-area insets, dynamic viewport height and responsive type. No horizontal scrolling for core actions; long catalogues may scroll vertically with filters. Avoid text clipping, tiny HUDs and controls under browser chrome.

## 6. Event-to-gameplay UX

1. The event director selects only events whose context, conditions and pacing rules match the current player/world state.
2. The player receives a teaser or direct scene entry appropriate to urgency.
3. The intro explains the situation and who is involved.
4. Readiness shows helpful and limiting factors, including sleep, fatigue, skill, preparation, equipment and allies where relevant.
5. The player chooses an approach. Each option discloses meaningful risk/cost; at least one safe route is available.
6. If a mini-game fits the moment, it starts with a brief instruction and a 15–60 second challenge. If not, use dialogue, exploration, schedule planning or a direct choice.
7. Results explain performance and apply engine-owned consequences.
8. The world remembers appropriate flags, relationship changes, opportunities, lessons and follow-up hooks.

## 7. Character expression

Character creation, wardrobe, hair, accessories, saved outfits and NPC presentation are first-class parts of the experience. The avatar should appear consistently across home, scenes, work, performances and social moments. Outfit presets may include everyday, work, performance, exercise and formal looks. Appearance is not a proxy for skill, morality or social worth. See `CHARACTER_CUSTOMIZATION.md`.

## 8. Motion, audio and feedback

Feedback should be immediate, but animation must never delay the next action. Use purposeful transitions, subtle parallax and responsive micro-interactions. Respect `prefers-reduced-motion`; offer audio, music, sound effects and haptics controls independently. No essential information is audio-only. Avoid constant motion behind text.

## 9. Accessibility and recovery states

Every major screen needs loading, empty, error, offline, success and recovery states. Support keyboard, touch, visible focus, screen readers, text scaling, high contrast, reduced motion, colour-blind-safe cues, one-switch support where practical, adjustable timers and no-timer alternatives. Every mini-game can be skipped/auto-resolved. Every scene has a safe option. Never trap the player in a modal, scene or challenge.

## 10. Screen inventory

| Screen | Purpose | Phase |
|---|---|---|
| Life hub / daily plan | Character, 24-hour schedule, current context and next action | 3–4 |
| Path Line | Flexible milestones and life direction | 3 |
| Character creation | Male/Female avatar base, identity and initial appearance | 4 |
| Wardrobe / saved looks | Outfit slots, previews and cosmetics | 4 / 6 |
| Event intro | Context, readiness and approaches | 4 / 8 |
| Active mini-game | Focused scene gameplay | 4 / 8 |
| Scene results | Outcomes, lessons and aftermath | 4 / 8 |
| Open mic / rap battle | Rhythm and performance gameplay | 4 / 8 |
| Boxing / sparring | Stylised dodge, guard and counter | 7 / 8 |
| Work shift / service rush | Prioritisation and task sequence | 4 / 8 |
| Relationship moment | Dialogue and boundary choices | 6 / 8 |
| Racing opportunity | Fictionalised lane steering with safe alternatives | 7 / 8 |
| Health and sleep | Recovery, fatigue, care and wellbeing | 6 |
| Career and pivot | Opportunities, skill transfer and choices | 5 |
| World map | Neighbourhoods, travel and locations | 9 |
| People / NPC profile | Relationship history, availability and boundaries | 6 |
| Inventory / shops | Owned items, gear and purchases | 6 |
| Money hub | USD cash, income, expenses, obligations and savings goals | 6 |
| Investing | Simulated portfolio, holdings, risk, learning and transactions | 6 / 11 |
| Proof Wall / recap | Evidence of growth and lessons | 3 / 9 |
| Welcome back | World-only offline summary and sync status | 10 |
| Settings | Accessibility, content level, audio and privacy | 8 |

## 11. Visual acceptance criteria

- The app looks and behaves like a game, not a generic admin dashboard.
- Character and scene art are prominent where narrative context matters.
- Active mini-games occupy the main viewport and have obvious controls.
- The home screen communicates the next meaningful action without overcrowding.
- Every major flow is usable at 320 px and 390 px, tablet and desktop.
- No essential interaction depends on hover, sound, colour alone or precise fast tapping.
- The same character, UI language and resource indicators remain coherent across scenes.
- Male and Female avatar creation paths are both represented and supported without gameplay differences.
- Money-making and investing screens explain risk and separate cash, savings, debt and invested assets.
- Screen density is moderate: scene art remains dominant and only context-relevant HUD information is visible.
- Earlier mockups are superseded; the canonical visual PDF contains only the current approved gameplay and management direction.


## 12. Canonical visual handoff and superseded references

Use **`ZTA Game Experience - Current Visual Direction.pdf`** as the sole current visual handoff. It contains only the approved current direction: illustrated event gameplay, the life hub, character creation/wardrobe, money/career management and simulated investing. Earlier mockups are retained only in project history if needed for provenance; they must not be mixed into the current handoff or treated as active UI requirements.

The target is **moderate visual density**, not maximum information density. Each screen should have one clear focal point and a small number of contextual controls. In scene gameplay, environment and characters occupy the main visual area; objective and interaction controls remain prominent; secondary metrics are reduced or progressively disclosed. In management screens, show the most decision-relevant information first, with drill-down for detailed ledgers, schedules and statistics.

The reference boards are concept art, not pixel-perfect implementation specs. All sample dates, balances, portfolio values, percentages, job pay and performance figures are illustrative only and must be replaced by balanced game data. The UI must reflow rather than shrink into unreadable text on narrow screens.


## 13. First-room visual implementation QA — 2026-12-10

The first browser screenshot has been compared with the canonical PDF. The current room is a functional prototype, not yet an accepted visual implementation.

Observed visual defects to guard against:
- Avatar must be a recognisable, expressive character illustration with clear face, hair silhouette, clothing construction and consistent body proportions—not a minimal icon.
- Furniture must sit on a coherent perspective/floor plane, use believable scale and shadows, and visually relate to the avatar and room architecture.
- Room art must carry the visual richness and lighting of the PDF; CSS gradients and primitive geometric furniture are acceptable only as temporary scaffolding.
- HUD meters must have visible full-width tracks/fills; text must remain comfortably readable at real browser scale.
- Object hit targets and labels must remain aligned to their illustrated object as the viewport changes.

### Visual acceptance gate before further gameplay expansion
1. Owner approves the room composition at desktop and phone widths.
2. Male and Female avatars use distinct, polished illustrations with parity of visual quality; the selected avatar and outfit persist.
3. Furniture/environment art is consistent in perspective, scale, lighting and material treatment.
4. The character is the focal point, with objects clearly placed around the room and labels/actions readable.
5. No object overlaps another object, character, caption or navigation; all hit areas match visible art.
6. HUD bars, time and wallet values visibly reflect engine state.
7. The existing five object actions still dispatch to the pure engine and save/reload correctly.
8. Reduced-motion, keyboard focus, touch interaction and responsive layout remain supported.

Do not mark the first-room visual slice accepted based solely on lint/build or because the controls function. Visual owner review is a separate required gate.


## 13. Art pipeline and current implementation gate

The owner rejected further attempts to achieve final game art by accumulating CSS geometry and primitive SVG shapes. Use the zero-cost pipeline in `ART_PIPELINE.md`: PixiJS 8.23.x for 2D scene rendering, Krita for painting/cleanup, and optional Blender for 2.5D asset production. Keep Next.js/React for semantic HUD, menus and accessible controls; keep the pure TypeScript engine authoritative for all simulation state.

A first original empty 16:9 starter-room environment plate has been prepared and delivered in `zta-art-direction-pack.zip` for extraction into `public/assets/world/starter-room-background.webp`. The current CSS scene now references that local path and hides its fake CSS window/posters/plants/floor/rug overlays when the image is present. The pack is not yet committed as a binary repository asset; until it is copied into the repository, the room background falls back to its existing colour treatment.

This is only the environment-plate milestone. The avatar and furniture are still prototype vector/CSS artwork. PixiJS has been selected but is not yet installed or integrated. Do not mark the art slice accepted until independent furniture sprites, consistent Male/Female character sprites, responsive Pixi composition, engine-connected hit targets and owner visual approval are complete.


## 13. Whole-game asset reuse gate

The canonical asset inventory is `ART_ASSET_CATALOG.md`; the machine-readable manifest is `src/content/assets/manifest.json`. All new screens, careers, events and locations must reference the shared asset IDs. Do not commission or generate duplicate character, clothing, furniture, prop or UI artwork for individual screens. A new asset is justified only when the catalogue has no suitable reusable asset or variant. Asset creation is not complete until binary artwork, metadata, renderer integration, fallbacks and owner review are present.
