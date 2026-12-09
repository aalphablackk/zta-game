# Instructions for AI coding agents working on ZTA

1. Read `HANDOFF.md` first, then the documents listed in its reading order.
2. Treat `docs/GAME_DESIGN.md` as the purpose/experience source and `docs/SIMULATION_SPEC.md` as authoritative for game time.
3. Preserve the owner's core purpose: a versatile, confidence-building life simulation, not a narrow career grinder. Career is one lane among many.
4. The personal day is exactly 24 hours (1,440 minutes), sleep included. Only explicit validated `endDay` advances the personal calendar. Infrastructure time never advances game time.
5. Use USD, displayed with two decimals and stored as integer cents. Never use floating-point currency.
6. Keep the game engine pure TypeScript and independent of React, Zustand, browser APIs and network calls. Zustand is UI-facing state only.
7. Use event definitions from `src/content/event_catalog.json`; do not hard-code events in UI components. Validate IDs, triggers, safe options and MG-01..MG-26 references across both catalogues.
8. Every scene needs a safe option, accessible controls, auto-resolve, bounded consequences, a lesson and a next step. Never create dead ends.
9. Preserve local-first play. Supabase cloud persistence is optional and protected by RLS and validated database functions. Never trust client-submitted balances, rewards or progression.
10. Strict zero-cost infrastructure only: Firebase Hosting Spark, Supabase Free, Cloudflare Workers Free, GitHub Free. No card, billing activation, pay-as-you-go or automatic upgrade. If a provider asks for a card, stop.
11. Initial deployment is Next.js static export to `out/`; do not introduce runtime SSR, Server Actions, middleware or runtime Route Handlers.
12. Cloudflare heartbeat is infrastructure-only. It must not change player state or personal calendar and cannot guarantee Supabase will never pause.
13. Do not mark a roadmap item DONE until acceptance criteria and tests pass. Update HANDOFF, CHANGELOG and DECISIONS.
14. Never overwrite or delete historical decisions. Append superseding decisions. Do not start Phase 1 without explicit owner instruction.
15. Prefer user experience, versatility, accessibility, security and coherent systems over feature count. Challenge assumptions and document trade-offs.


10. Use `ZTA Game Experience - Current Visual Direction.pdf` as the sole current visual reference. Earlier seven-screen and interim expanded PDFs are superseded and must not be restored as current mockups.
11. Character creation must offer Male and Female avatar bases with equivalent gameplay access; pronouns remain optional and separate. Appearance must never determine skills, income or opportunity access.
12. Financial progression must not be capped below $1,000. Distinguish wallet cash, bank savings, income/expenses, assets, liabilities and net worth; investments are optional, simulated, risk-labelled and ledger-backed. Use integer-cent arithmetic and test balances/net worth above $1,000,000.
13. Use moderate visual density. Scene art, characters, objective and primary controls take priority; expose only relevant meters and move secondary information into details.
14. Keep scene interaction contextual: mini-game, dialogue, choice, exploration, schedule or reflection. Do not force every life event into a mini-game.


16. The primary event patterns and supplemental authored event catalogue are separate sources. Read `docs/EVENTS.md` and `docs/EVENT_CATALOG_EXPANSION.md`; preserve provenance and do not blindly concatenate them. Validate both catalogues and semantically deduplicate before runtime integration.
17. The documented mini-game library has 26 types in seven families. Build reusable family engines incrementally; do not interpret the catalogue as 26 independent engine implementations.
18. Apply the Purpose Charter in `docs/GAME_DESIGN.md` and the Purpose Test/Care Protocol in `docs/EVENT_CATALOG_EXPANSION.md` to every new content item.
