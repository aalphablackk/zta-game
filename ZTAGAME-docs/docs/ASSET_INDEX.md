# ZTA Asset Library Index

This index links the reusable asset families, family manifests and QA records. Stable IDs and exact source paths are authoritative in `src/content/assets/manifest.json` and the corresponding per-family manifests.

## Characters and wardrobe
- Player bases: `public/assets/characters/player-bases/` — `PLAYER_BASE_SPRITE_QA.md`
- NPC portraits/cast: `public/assets/characters/npc-portraits/`, `npc-cast/`, `npc-roster.json` — `NPC_PORTRAIT_QA.md`, `NPC_CAST_EXPANSION_QA.md`, `NPC_ROSTER_STATUS.md`
- Hair, expressions, facial hair and face features: `public/assets/characters/hair/`, `expressions/`, `facial-hair/`, `face-features/` — related character-part QA reports
- Wardrobe and career gear: `public/assets/characters/wardrobe/` — `CAREER_WARDROBE_GEAR_QA.md`
- Accessories: `public/assets/characters/wardrobe/accessories/` — `WARDROBE_ACCESSORY_QA.md`

## Home and housing
- Furniture, objects, decor, materials, architecture and room shells: `public/assets/home/`
- Home upgrades: `public/assets/home/upgrades/`
- Placement catalogue: `public/assets/home/placement-catalogue.json`
- QA: `HOME_LIVING_PROP_QA.md`, `HOME_DECOR_AND_PLACEMENT_QA.md`, `HOME_MATERIALS_QA.md`, `HOME_ARCHITECTURE_QA.md`, `HOME_UPGRADE_SPRITE_QA.md`, `SPECIALIZED_UPGRADE_QA.md`

## World and locations
- World map, location scenes, interiors, facades and city props: `public/assets/environments/`
- QA: `WORLD_MAP_QA.md`, `CITY_LOCATION_QA.md`, `LOCATION_INTERIOR_QA.md`, `BUILDING_FACADE_QA.md`, `CITY_ENVIRONMENT_PROP_QA.md`

## Careers and mini-games
- Career scene props: `public/assets/careers/props/` — `CAREER_SCENE_PROP_QA.md`
- Mini-game backgrounds and props: `public/assets/minigames/` — `MINIGAME_PROP_QA.md`, `MINIGAME_MG13_26_QA.md`
- All 26 documented mini-game mechanics have a background plate and foreground prop visual. These do not implement playable mechanics or the seven shared family engines.

## UI, effects and audio
- UI frames, scene-flow skins, state indicators, life-system icons and general icons: `public/assets/ui/`, `public/assets/items/`
- VFX/weather: `public/assets/effects/` — `VFX_WEATHER_QA.md`
- Audio: `public/assets/audio/` — `AUDIO_ASSET_QA.md`, `BGM_ASSET_QA.md`, `AUDIO_TECHNICAL_QA.md`

## Package records
- `ASSET_LIBRARY_VALIDATION_REPORT.md` — automated validation and limitations.
- `ASSET_PROVENANCE_AND_LICENSES.md` — provenance and distribution guardrails.
- The supplied visual-direction PDF remains the canonical art reference.

All assets remain generated-unintegrated until manual visual/audio review, runtime loading, engine mapping and owner acceptance are complete.
