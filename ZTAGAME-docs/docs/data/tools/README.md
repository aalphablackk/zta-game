# Event catalog tools (interim)

Python scripts that validate `events_data.py` (the source lines) and regenerate `docs/EVENT_CATALOG_EXPANSION.md` and `docs/data/expanded-event-catalog.json`.
Run from this folder: `python3 build_events_doc.py` (paths are relative to this folder). It fails on any rule violation (duplicate ids, unknown mini-game, missing safe option or lesson).
Phase 2 replaces these with TypeScript scripts in `scripts/` (see `docs/ROADMAP.md`). Until then, edit the source lines here, regenerate, and commit all three outputs together.
