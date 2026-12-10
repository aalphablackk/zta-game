# ZTA Whole-Game Art & Asset Catalogue

Status: master inventory defined; binary artwork production and runtime integration remain outstanding. This is the single planning source for reusable visual assets across the complete ZTA game, not only the starter room.

## 1. Permanent reuse rule

Create each reusable asset once, assign a stable ID, and reference it from every scene that needs it. Never redraw a character, garment, prop, icon, effect or environment element merely because a new screen or career is added.

- Characters use shared base/body/face/hair/outfit/accessory layers and reusable animation sets.
- NPCs use the same character rig and animation vocabulary as the player, with authored identity/configuration differences.
- Clothing and gear are catalogue items shared by character creator, wardrobe and gameplay scenes.
- Furniture and props are independent sprites with shared scale, perspective, anchors, hit areas and lighting direction.
- Locations compose reusable environment plates, modular architecture, furniture, props, lighting and ambient effects.
- UI elements are reusable components/assets and are never baked into environment artwork.
- Simulation data owns outcomes. Artwork and animation are presentation only.
- Saves store stable catalogue IDs, never arbitrary URLs or file paths. Missing assets use documented fallbacks.

## 2. Whole-game coverage

This catalogue covers the documented game universe:
1. Player identity, character creator, wardrobe, saved looks and NPC cast.
2. Starter home and future housing tiers: couch, shared room, rented room, apartment, house and mansion.
3. One compact fictional city with 4–6 neighbourhoods and its essential places.
4. Documented careers and hustles built on 11 reusable mechanic archetypes.
5. The 26 mini-game types across reusable families, event intros, active scenes and aftermath.
6. Relationships, family, health, sleep, education, money, investing, inventory, shopping, travel, community and legacy.
7. HUD, navigation, dialogs, feedback, accessibility and system states.

A catalogue entry is a planned asset slot, not proof that its binary artwork exists.

## 3. Character construction and shared animations

Character layers:
- Male/Female base models with equivalent visual quality and customisation depth.
- Body/build presets and skin-tone palette.
- Face shape, eyes, brows, nose, mouth and expression variants.
- Hair styles/textures/colours and supported facial-hair variants.
- Tops, bottoms, footwear, outerwear and accessories.
- Career gear with functional metadata separated from cosmetic appearance.

Male/Female are presentation/base-model choices, not gameplay classes. Pronouns remain independent identity data. Appearance never changes skill, pay, opportunity access, relationship eligibility or event probability.

Shared animation vocabulary:
- idle-front, idle-three-quarter, idle-side
- walk-front, walk-side, walk-back
- sit-down, sit-idle, stand-up
- sleep-enter, sleep-idle, sleep-exit
- interact-reach, interact-use, interact-finish
- talk-idle, talk-gesture, listen
- work-loop, study-loop, create-loop
- celebrate, disappointed, tired, injured-recover

Every atlas needs frame bounds, pivots/anchors, scale reference, animation labels and timing. Missing clips use a safe documented fallback. The initial city needs 20–30 important NPC configurations, using shared rigs and animation sets; background citizens use cheaper variants. NPC schedules and memories are simulation records, not artwork.

## 4. Wardrobe, belongings and gear

Shared catalogue families:
- Everyday streetwear, casual, smart-casual, formal, workwear, performance, exercise and weather layers.
- Tops, bottoms, footwear, outerwear, headwear, bags, jewellery and accessories.
- Hairstyles and supported facial-hair variants.
- Music instruments, microphones, audio interfaces, headphones, laptops and studio equipment.
- Sports clothing, protective equipment and training gear.
- Racing clothing, helmets, vehicle parts and garage tools.
- Professional uniforms and occupation-specific tools.
- Student bags, books, stationery, computers and learning equipment.
- Home appliances, furniture, decoration, storage and functional upgrades.

Each item is authored once with slot, compatibility, variant, ownership, unlock, price, condition and effect metadata. Variants must not duplicate item logic. The engine validates ownership, purchases and equipped slots.

## 5. Home, housing and interiors

Shared furniture families:
- Sleep: bed frames, mattresses, pillows, blankets, bedside tables and lamps.
- Seating: sofa, armchair, dining chair, stool and bench.
- Work/learning: desk, chair, bookshelf, computer, laptop, monitor, keyboard and instrument stand.
- Food: refrigerator, cooker, oven, microwave, sink, counter, table, dishes and food props.
- Personal care: wardrobe, mirror, shower, basin, towel rack and laundry.
- Entertainment: television, speakers, console, plants, wall art, rugs and curtains.
- Storage/decor: drawers, shelves, boxes, lighting, wall/floor materials.

Environment modules:
- Room shells, walls, floors, corners, doors, windows, stairs and transitions.
- Plaster, brick, wood, tile, concrete, fabric, glass and metal materials.
- Daylight, sunrise/sunset, night, lamps, ambient bounce and shadows.
- Skyline, street view, gardens, balconies, weather and modular decorations.

Environment plates must not contain the player, interactive furniture, labels or HUD. Interactive pieces remain independent layers. Furniture quality/effects belong to item data, not duplicated artwork.

## 6. City and location library

The initial city has 4–6 neighbourhoods. Reuse modular building fronts, interiors, street furniture, signs, vegetation, transport props, lighting and crowds.

Location families from WORLD_SYSTEMS:
- Homes and residential streets.
- Workplaces and offices.
- Schools, colleges, libraries and study spaces.
- Music studios, rehearsal rooms, stages, bars, cafes and entertainment venues.
- Shops, clothing stores, barbers/salons, markets and service counters.
- Clinics, hospitals, gyms, parks and wellness spaces.
- Transport hubs, bus stops, roads, garages and fictional race circuits.
- Community centres, public offices and event venues.
- Banks, business premises, property viewings and financial education spaces.

The world map is a separate stylised map family: neighbourhood shapes, routes, pins, labels and travel-state overlays. No massive 3D open world is required.

## 7. Career and hustle visual kits

Careers are content packs assembled from 11 shared archetypes. Build each archetype's visual kit once; career packs configure those shared assets and add only genuinely distinctive items.

| ID | Archetype | Shared visual kit examples |
|---|---|---|
| A1 | Craft & Release | studio/workbench, instruments/tools, creation props, release/portfolio visuals |
| A2 | Performance & Stage | stage, audience, microphones, lights, backstage |
| A3 | Competition Ladder | training venues, arenas, tracks, equipment, scoreboard |
| A4 | Enterprise | shopfront, inventory, counters, staff stations, business visuals |
| A5 | Client & Service | client spaces, service tools, appointment/quality props |
| A6 | Study & Certification | classrooms, library, lab, exam props, certificates |
| A7 | Research & Discovery | lab, newsroom, fieldwork, evidence board, research props |
| A8 | Campaign & Influence | community hall, campaign stage, public meeting, media props |
| A9 | Rank & Mission | training grounds, station, response vehicles, uniforms and gear |
| A10 | Market & Portfolio | bank/office, charts, portfolio and property visuals |
| A11 | Audience & Platform | creator room, camera, lights, microphone, streaming overlays |

This covers the documented examples including Musician, Actor, Filmmaker, Author, Visual Artist, Fashion Designer, Comedian, Dancer, Chef, Game Developer, Streamer/Creator, Entrepreneur, Real Estate, Investor, Freelancer, Footballer, Boxer/MMA, Racing Driver, Doctor, Lawyer, Software Engineer, Engineer, Teacher, Scientist, Architect, Pilot, Journalist, Politician, Activist, Military, Police, Firefighter, Paramedic, Mechanic, Electrician, Barber and other catalogue careers. Do not make one duplicate environment for every career.

## 8. Event and mini-game visuals

Shared scene assets:
- Scene intro, location/time treatment, cast staging and objective panel.
- Active scene HUD, pause/assist controls, focus states and timer variants.
- Results/aftermath, outcome tiers, rewards and consequence indicators.
- Dialogue portraits, speech bubbles, choice states and relationship feedback.
- Safe/skip/auto-resolve, Gentle/Standard and accessibility overlays.

The documented mini-game families include:
- Tap Dodge/lane runner: lanes, obstacles, chaser and route cues.
- Rhythm Timing: beat markers, timing lane, stage and performance cues.
- Sweet-Spot Meter: target zones, moving marker and task prop.
- Sequence Memory: pattern tiles, repeat cues and progress feedback.
- Dialogue Duel: portraits, tone/tension meter and response states.
- Lane Steering: track, lanes, vehicle, obstacles and safe-route cues.
- Swipe & Parry: opponent tells, guard/strike poses and impact feedback.
- Rush Management: order tickets, queue, stations and task feedback.
- Repair Puzzle: connectors, tools and fault states.
- Hold & Release: charge meter, target zone and action pose.
- Spot & Pick: scene clues, selectable objects and evidence highlights.
- Choice Scene: character/environment staging and consequence preview.

MINIGAMES.md establishes 26 types across seven reusable families; its canonical list must be reconciled before creating the remaining IDs. Do not invent the unnamed types.

## 9. Life systems and UI assets

Create shared visual families for:
- Relationships: portraits, status markers, conversation and memory callbacks.
- Health/sleep: needs indicators, rest scenes, recovery and care visuals.
- Learning: books, course spaces, skill icons and progress.
- Money: cash, ledger, income/expense categories, savings and obligations.
- Investing: fictional asset classes, portfolio charts, risk labels and market states.
- Inventory/shops: item preview, ownership, price, locked/equipped/condition states.
- Housing: property tiers, floorplans, viewings and upgrade previews.
- Path Line/Proof Wall: nodes, forks, gates, milestones, evidence and celebrations.
- World map/travel: neighbourhoods, routes, transport and accessibility.
- Settings: audio, motion, timer, contrast, text-size and input-mode controls.

Reusable UI artwork includes icons, navigation, panels, typography treatments, focus/disabled/error/success states, loading placeholders and empty/recovery states. Prefer scalable vector assets for UI icons.

## 10. IDs, files and metadata

IDs are lowercase kebab-case and never reused for a different meaning. Filenames include the descriptive ID and version. Example: character-player-male-idle-front-v01.webp.

Every asset record must include:
- ID, category, source file, format, dimensions and alpha requirement.
- Anchor/pivot, scale class, animation metadata where applicable.
- Provenance, licence, intended reuse, production status and fallback.
- Atlas frame rectangles and timing where applicable.

Suggested repository structure:

    public/assets/
      characters/{bases,faces,hair,expressions,animations,npc}
      clothing/{tops,bottoms,footwear,outerwear,accessories,career-gear}
      furniture/{sleep,seating,work,food,personal-care,entertainment,storage}
      props/{music,sports,racing,education,medical,trade,business,public-service}
      environments/{rooms,homes,streets,venues,interiors,neighbourhoods,world-map}
      minigames/{runner,rhythm,meter,memory,dialogue,racing,combat,rush,repair,precision,search,choice}
      effects/{lighting,weather,feedback,celebration}
      ui/{icons,navigation,controls,states}
    src/content/assets/{manifest.json,registry.ts}

## 11. Production packs and quality gates

The whole catalogue is planned now, but binary artwork is produced in coherent packs. A single giant atlas would be difficult to edit, validate, load selectively, animate and reuse. Packs share one art bible, rig, camera, perspective, scale, palette and lighting specification.

1. Foundation: male/female character design, rig/anchors, starter wardrobe, starter-home environment and five furniture sprites.
2. Character/NPC: expressions, core animation cycles, initial 20–30 NPC configurations and shared wardrobe.
3. World: modular interiors/exteriors, neighbourhood kit, essential city locations and transport.
4. Archetypes: 11 shared kits used by all career/hustle packs.
5. Scenes/minigames: shared scene shell and canonical mini-game family assets.
6. Life/UI: relationships, health, learning, money, investing, inventory, housing, Path Line, map and accessibility.
7. Expansion: unique assets only where the content catalogue requires them.

Each pack must pass style/perspective/lighting consistency, Male/Female parity, clean transparent edges, correct frame metadata and hit areas, optimised file sizes, provenance/licence records, runtime/cache/fallback tests and owner review at phone/tablet/desktop.

## 12. Current truth

The starter-room environment plate is the only separately prepared scene artwork. The current avatar/furniture remain prototypes. This master catalogue is a production plan, not proof that the whole game's art has been generated. PixiJS is selected but not installed or integrated. No pack is complete until binary files, metadata, runtime integration, tests and owner visual approval exist.


## 13. Upgrade asset coverage — required, not optional

Every upgradeable asset family needs a visible progression set. The game must not show a purchase button that changes a number while leaving the world visually unchanged. A successful upgrade swaps the relevant asset variant or applies a visible modular layer; the simulation stores the stable item/upgrade ID and the renderer resolves the correct artwork.

### 13.1 Housing and room tiers
- Couch / temporary stay: borrowed bedding, bags, minimal personal belongings.
- Shared room: bunk/compact bed, shared storage, small desk, common-room props.
- Rented room: personal bed, wardrobe, desk, lamp, limited decor and storage.
- Starter apartment: complete bedroom/living area, kitchen essentials, bathroom and entryway.
- Improved apartment: better finishes, upgraded kitchen/bathroom, more storage, entertainment and workspace.
- House: multiple rooms, dining/living spaces, outdoor/yard elements and expanded furnishing layouts.
- Mansion: premium materials, large room variants, luxury lighting, office/studio, entertainment and outdoor features.

### 13.2 Furniture upgrade families
Each family must have at least three visibly distinct quality tiers (starter, improved, premium) and appropriate footprint variants:
- Bed/mattress: frame, mattress, pillow/linen sets, headboard, bedside lighting.
- Desk/workstation: desk, chair, monitor/computer, storage, task lighting and cable/prop dressing.
- Wardrobe/storage: wardrobe, drawers, shelves, mirror and organisation modules.
- Sofa/seating: sofa, chair, cushions, side tables and seating configurations.
- Kitchen: refrigerator, cooker/oven, microwave, sink, counter, cabinets and dining set.
- Bathroom: shower, basin, mirror, fixtures, towel storage and tile/material variants.
- Entertainment: television, speakers, console, media stand and lighting.
- Decor: rugs, curtains, wall art, plants, lamps, wall/floor finishes and accent objects.

### 13.3 Functional technology and career upgrades
- Computer tiers: basic laptop/desktop → capable workstation → high-performance creative/gaming workstation.
- Music: entry instrument/mic → home recording setup → treated studio and professional gear.
- Fitness: basic home equipment → full training kit → specialist gym/venue equipment.
- Creator kit: phone/basic camera → camera, lighting and microphone → multi-camera/streaming setup.
- Business: stall kit → shop fit-out → multi-site/enterprise visual kit.
- Education/research: basic study tools → specialist lab/studio equipment → advanced research facility.
- Vehicle/garage: starter transport and tools → improved vehicle/repair kit → specialist performance/track kit.

### 13.4 Visual upgrade states
For every upgradeable catalogue item, define:
- Base asset ID and ordered upgrade IDs.
- Preview asset, installed asset/layer and optional before/after composition.
- Footprint, anchor, depth order and placement compatibility.
- Visible quality/material differences; never communicate tier only through a badge.
- Engine-owned cost, prerequisites, ownership and functional modifiers (not embedded in artwork).
- Revert/sell/replace state where the game design permits it.
- Missing-asset fallback to the previous safe tier.

### 13.5 Upgrade asset naming examples
- `furniture-bed-starter-01`, `furniture-bed-improved-01`, `furniture-bed-premium-01`
- `furniture-computer-basic-01`, `furniture-computer-workstation-01`, `furniture-computer-studio-01`
- `environment-room-rented-01`, `environment-room-apartment-01`, `environment-room-house-01`
- `environment-kitchen-starter-01`, `environment-kitchen-upgraded-01`
- `environment-bathroom-basic-01`, `environment-bathroom-premium-01`

These are ID patterns, not claims that the image files already exist. The asset manifest must enumerate each approved upgrade family and track production status.
