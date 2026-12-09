# ZTA — Zero to Alpha

A browser-based, deep life-simulation game about becoming a more capable and fulfilled version of yourself. The player begins at Zero and follows a flexible Path Line toward Alpha through career, health, relationships, family, education, housing, business, community, creativity, leisure and legacy.

## Project status

**Documentation and design only. Phase 1 is NOT STARTED. No application code, cloud resources or deployments exist.** See `HANDOFF.md` for the source of truth.

## Start here

1. `HANDOFF.md` — project status, decisions, next actions and session log.
2. `docs/GAME_DESIGN.md` — purpose, player experience and design pillars.
3. `docs/SIMULATION_SPEC.md` — authoritative 24-hour day and hybrid simulation rules.
4. `docs/PATH_SYSTEM.md` and `docs/CAREERS.md` — progression and career packs.
5. `docs/LIFE_SYSTEMS.md`, `docs/HEALTH_SYSTEM.md`, `docs/ECONOMY_SPEC.md` — life, wellbeing and USD economy.
6. `docs/EVENTS.md`, `docs/EVENT_CATALOG_EXPANSION.md`, `docs/MINIGAMES.md`, `src/content/event_catalog.json`, `docs/data/expanded-event-catalog.json` — two complementary 344-record catalogues and 26 mini-game types (64 supplemental core candidates).
7. `docs/WORLD_SYSTEMS.md`, `docs/PERSISTENCE_SPEC.md` — NPC/world and save architecture.
8. `docs/ARCHITECTURE.md`, `docs/TESTING_STRATEGY.md` — engine boundaries and quality gates.
9. `docs/INFRASTRUCTURE.md`, `docs/DEPLOYMENT.md`, `docs/KEEP_ALIVE.md`, `docs/ENVIRONMENT_SETUP.md`, `docs/CHARACTER_CUSTOMIZATION.md` — strict zero-cost deployment and operations.
10. `docs/ROADMAP.md`, `docs/DECISIONS.md` — phases and decision history.

## Core decisions

- Exactly 24 in-game hours per personal day; sleep is included.
- The player advances their personal calendar only by explicitly ending the day.
- Deep, interconnected life simulation with a hybrid persistent world.
- Canonical currency USD, internally integer cents.
- Pure TypeScript engine, separate from React and Zustand UI state.
- Twenty-six documented mini-game types across seven families; 688 event-planning records in two complementary catalogues (344 primary patterns and 344 supplemental authored entries, including 64 proposed core events).
- Failure teaches and remains recoverable; no pay-to-win or manipulative retention.
- Strict $0 infrastructure: Firebase Hosting Spark, Supabase Free, Cloudflare Workers Free and GitHub Free; no card or billing activation.

## Design package

`ZTA Game Experience - Current Visual Direction.pdf` is the sole current visual handoff and replaces the earlier seven-screen and interim expanded PDFs. `src/content/event_catalog.json` is the machine-readable event catalogue.

## License and monetisation

No final commercial/licensing decision has been made. Do not add monetisation, paid services or third-party assets without owner approval.


## Latest experience decisions

- Character creation supports a Male or Female avatar base with equal content and gameplay access; pronouns are optional and separate.
- Players can earn through work, gigs, creative work and business, save, own assets and optionally invest in a fictional risk-labelled market. No real-money trading or guaranteed returns.
- The visual direction uses moderate information density and scene-specific illustrated gameplay screens.
- See `docs/CHARACTER_CUSTOMIZATION.md`, `docs/ECONOMY_SPEC.md`, `docs/VISUALS.md` and `docs/HANDOFF.md` for the current approved direction.


## Current visual handoff

The only current visual reference is **`ZTA Game Experience - Current Visual Direction.pdf`**. It replaces the earlier seven-screen mockup and interim expanded PDFs; those should not be used as active design references. The current PDF shows illustrated, playable event scenes, character creation and wardrobe, money/career management and investing at moderate visual density.

The game supports Male/Female avatar-base selection with equivalent access and optional pronouns, plus multiple paths to long-term wealth. The economy is not capped below $1,000; it distinguishes cash, savings, assets, liabilities and net worth. See `docs/CHARACTER_CUSTOMIZATION.md` and `docs/ECONOMY_SPEC.md`.


The supplemental authored event set is maintained in `docs/data/expanded-event-catalog.json`; regenerate its documentation with `python3 build_events_doc.py` from `docs/data/tools/`. The earlier Claude PDF and mockups are not canonical; use only `ZTA Game Experience - Current Visual Direction.pdf`.
