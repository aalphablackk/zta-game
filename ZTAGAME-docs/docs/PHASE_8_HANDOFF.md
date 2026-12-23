# Phase 8 review increment: scene library

Baseline: approved visual-direction review branch feature/fix-zta-interface at 96eac6a. No visual rebuild, AI art, hosted services or billing changes.

- 15 runtime scenes sourced against the supplemental catalogue, including 8 new safe, contextual variants. Reuses existing illustrated hub assets. All 26 documented mini-game IDs are registered against the seven shared family names; registration is not implementation of 26 individually polished mechanics.
- Shared pure engine in src/engine/scenePlay.ts validates the player's moves rather than accepting a dollar amount, supports real timing windows for timing-family scenes and untimed narrative controls for all available scenes. Readiness, preparation, mercy support, outcomes, Insight XP, personal best, evidence flags, safe routes and deterministic auto-resolution are connected to the existing activity/calendar/currency/save APIs.
- SceneLibrary component is the integration point for the World navigation. The stacked integration must substitute it for WorldPlay in game-client.tsx. No other view or art needs changing.
- Both practice (20 minutes, no reward) and preparation (30 minutes, one per scene/day) consume the normal calendar; the two-scene cap and duplicate-event safeguard remain authoritative. Old saves use existing optional flags and need no migration.
- Tests cover every one of the 15 scenes, exact time accounting, source mapping, scoring validation, preparation, cooldown, safe/auto routes, restoration and save reload.

Remaining acceptance: distinct interactive mechanics for every type, real-world timing calibration, family-specific puzzle/motion/reaction mechanics, non-timed pacing and reduced-motion device review, human playtests, visual mobile/device checks, semantic dedup of entire event catalogue. This is a playable review increment, not full acceptance of Phase 8.
