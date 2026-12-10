# Testing Strategy

**Status:** Active. The pure TypeScript engine has a CI-enforced 80% coverage gate; broader integration, accessibility and visual-regression layers remain planned for their respective phases.

## 1. Testing principles

Test the pure TypeScript engine independently from React, Next.js, browser storage and Supabase. Prefer deterministic fixtures and seeded randomness. Every important game rule needs both happy-path and failure-path tests. Content data must be validated as rigorously as engine code.

## 2. Test layers

1. **Unit tests (Vitest):** time ledger, stats, readiness, activities, day transitions, sleep debt, health, economy, event eligibility, mini-game scoring, NPC schedules, persistence migration.
2. **Property/invariant tests:** bounded stats, non-negative duration, no overbooking, integer cents, no duplicate settlement, deterministic replay, no impossible Path Line lock, no invalid state transition.
3. **Content validation:** unique IDs, valid references, known mini-game IDs, every event has a safe option, all outcomes/lessons present, valid trigger conditions, pack registry integrity, no missing localisation keys.
4. **Simulation bots:** scripted personas across low/high resources, different careers, sleep patterns, risk profiles and accessibility modes; run many seeded in-game days and inspect economy/health progression.
5. **Integration tests:** local persistence, Supabase RLS/RPC, sync conflicts, idempotent ledger, Cloudflare heartbeat RPC contract.
6. **End-to-end (Playwright, later):** onboarding, local save, activity scheduling, day end, event scene, mini-game skip, career pivot, export/import, authentication and cloud save.
7. **Accessibility tests:** keyboard, touch, focus order, screen reader labels, contrast, reduced motion, audio-off, no colour-only signals, timer alternatives.
8. **Visual regression/manual UX review:** mobile-first at 390px and small Android widths, tablet and desktop, loading/error/empty/offline states.

## 3. Critical invariants to encode

- Exactly 1,440 minutes per newly started in-game day.
- Sleep is budgeted inside those 1,440 minutes.
- Personal day advances only via one valid `endDay` transaction.
- No activity may exceed remaining time.
- Offline wall time never advances the player's personal calendar.
- Forced rest survives reloads.
- Currency is integer cents and all ledger changes are atomic/idempotent.
- Every primary event maps to MG-01..MG-12; supplemental authored approaches resolve against MG-01..MG-26. Both sets have safe routes and recoverable outcomes.
- Readiness affects mini-game parameters; skill performance still matters.
- Accessibility assists and auto-resolve never reduce a player's core progression eligibility.
- No single random event can permanently end a career, relationship or life.
- NPC/world simulation is seeded and does not mutate player state unexpectedly.
- Cloud save and financial operations enforce player ownership server-side.

## 4. Test personas

- New explorer with no selected career.
- Low-cash player using free survival work.
- Highly ambitious player who under-sleeps.
- Caregiver with competing family obligations.
- Disabled/accessibility-assisted player.
- Career switcher with transferable skills.
- Business owner managing cash flow.
- Socially focused player who deprioritises career.
- Offline-first player who rarely signs in.
- Player who chooses Gentle content and auto-resolve.

## 5. Simulation balance checks

Track distribution, not one ideal playthrough: time use, income/expense, cash runway, health/fatigue, skill growth, event frequency, setback recovery time, NPC contact, career progression and player agency. Detect degenerate strategies (repeat one action, exploit refunds, skip sleep forever, farm one mini-game, trigger same event repeatedly). Balance changes require before/after seeded runs and a short written rationale.

## 6. UX acceptance checklist

A first-time player should understand the goal, next action, remaining hours, sleep needs, safe options and why an event occurred. Each screen should expose a clear primary action without hiding alternatives. Provide undo/confirmation for costly irreversible choices where feasible. Use plain language, meaningful feedback, responsive layouts, readable type, reduced-motion support and clear empty/loading/error states.

## 7. Release gates

No phase is complete because code compiles alone. Require unit tests, content validation, manual mobile walkthrough, accessibility pass, save/reload test, error-state test and updated HANDOFF/CHANGELOG. Phase 1 remains NOT STARTED until its own acceptance criteria pass.


## 8. Character, responsive UX and long-horizon economy tests

- Verify Male and Female avatar bases have equivalent tutorial, career, relationship, event and wardrobe access.
- Verify appearance changes never mutate stats, income, skills, NPC relationship values or opportunity eligibility.
- Test scene layouts and controls at narrow phone, larger phone, tablet and desktop breakpoints; check touch target size, keyboard navigation, text scaling, reduced motion and screen-reader labels.
- Test economy values above $1,000, $100,000 and $1,000,000, including integer-cent precision, safe formatting, overflow protection and asset/liability/net-worth reconciliation.
- Test multiple income sources, recurring expenses, business costs, fees, investment gains/losses, stale valuation snapshots and duplicate settlement prevention.
- Confirm investing is optional and that a player who never invests can still complete all core progression.
- Confirm visual sample values in concept art are not hard-coded as balance targets.


## Expanded content validation

- Validate 344 primary records and 344 supplemental authored entries independently.
- Assert stable unique IDs within each catalogue and no accidental ID collisions after canonical normalization.
- Assert all approach references resolve to MG-01..MG-26.
- Assert every supplemental entry has a trigger, at least one approach, readiness inputs, safe option and lesson seed.
- Assert 64 supplemental `core` flags and 21 domain definitions match the generated statistics.
- Test generator reproducibility: rebuilding `EVENT_CATALOG_EXPANSION.md` and `expanded-event-catalog.json` from `events_data.py` must produce no unexplained diff.
- Run semantic duplicate review as a content QA task; automated title uniqueness is not sufficient.
- Test accessibility alternatives, auto-resolve, content-level swaps, care-scene no-grading, event pacing caps and consequence bounds across each mini-game family.


## Phase 2 engine coverage gate — verified 2026-12-10

- CI command: `npm run test:coverage`.
- Coverage provider: `@vitest/coverage-v8@4.0.15` (pinned in the CI installation step).
- Scope: `src/engine/**/*.ts`, excluding type-only `src/engine/types.ts`.
- Minimum thresholds: 80% statements, branches, functions and lines.
- Latest verified: 97.27% statements, 96.59% branches, 100% functions and 96.82% lines.
- Local command sequence: `npm install --no-save @vitest/coverage-v8@4.0.15`, then `npm run test:coverage`.
- The deterministic 30-day simulation begins at zero confidence, applies setbacks and periodic successes, checks the day clock and money/skill progression, and asserts bounded health/confidence.
