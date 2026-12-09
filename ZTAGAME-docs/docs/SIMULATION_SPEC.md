# Simulation Specification

> This specification supersedes the earlier 16-usable-hour / real-time-day model.

**Status:** Approved design baseline; implementation not started.  
**Authority:** This document defines the authoritative game-time and simulation rules. If older docs conflict, this specification and the latest accepted decision log entries win.

## 1. Simulation philosophy

ZTA is a deep, interconnected, day-based life simulation. The player controls their personal progression by choosing activities and explicitly ending each day. The wider world has persistent state and scheduled events, but it must not take control of the player's personal calendar. The simulation should be rich in consequence without running a needless real-time loop.

## 2. Two clocks, never conflated

- **Game clock:** the player's in-game date, day number, age and hour. It advances only through validated player actions and explicit day transition.
- **Infrastructure clock:** real UTC timestamps used for saves, sync, provider heartbeats, logs and bounded world catch-up. It never advances player age, sleep, personal day or career schedule by itself.

No timer, browser tab, Cloudflare Cron, Firebase request, server wake-up or elapsed real-world time may silently consume player hours or begin a new personal day.

## 3. Twenty-four-hour day

Each in-game day contains exactly 24 hours. Sleep is part of the 24 hours, not an additional allowance. Activities consume explicit in-game time. The activity scheduler must prevent overlapping commitments and reject any action whose cost exceeds the remaining available time. A short UI animation may show resolution, but wall-clock seconds never determine the amount of in-game time consumed.

Time ledger example: 8 hours sleep + 8 hours work + 2 hours commute + 1 hour meals/personal care + 2 hours learning + 1 hour relationship time + 2 hours free/rest = 24 hours.

- Player may end the day early after resolving or cancelling active activities.
- The end-day panel first offers sleep/rest as an explicit use of remaining time. If the player chooses to end immediately, unused minutes are recorded as unallocated downtime and expire at transition: they do not carry forward, generate rewards or count as sleep.
- The engine never silently converts unused time into work, travel, social commitments or risky activity. Only minutes explicitly assigned to sleep count toward sleep duration and sleep debt.
- The next day begins only after `endDay` validates that no blocking activity or scene remains unresolved.
- A player can plan tomorrow's schedule, but no scheduled activity executes without a valid day transition.
- Travel time, meals, hygiene, care duties and recovery are represented as activities or explicitly budgeted time, not hidden deductions.

## 4. Activity contract

Every activity definition includes: ID, title, category, duration in integer minutes, energy/fatigue effects, money cost/reward in integer cents, requirements, skill effects, risk class, location, scheduling constraints, interruption policy, outcome resolver and source pack. Engine time uses integer minutes; UI may display hours/minutes. This avoids fractional-hour drift.

Activity start is a validated transaction: verify state version, remaining time, requirements, location, inventory, health constraints and affordability; reserve time/resources; resolve; then persist exactly once. A failed validation has no partial effects.

## 5. Day transition

`endDay(state, command)` must be idempotent and atomic. It validates the current day and state version, closes or safely cancels eligible activities, applies recurring obligations once, updates fatigue/sleep debt and health, advances NPC/world schedules for the next in-game day, evaluates due events, increments day and creates a new 24-hour budget. It must never be invoked twice for the same day-transition ID.

Recommended ordered stages:
1. Validate day and unresolved scene/action state.
2. Settle completed activity outcomes.
3. Apply scheduled expenses/income and contract obligations once.
4. Resolve sleep/rest actually chosen or forced; update sleep debt and recovery.
5. Apply health, stress, burnout and relationship maintenance rules.
6. Advance NPC daily schedules and deterministic world calendar events.
7. Evaluate event eligibility without forcing an event immediately.
8. Increment day and initialize exactly 1,440 minutes.
9. Append a concise day summary and persist the new version.

## 6. Hybrid world model

The world has persistent state: NPC availability and goals, business status, market conditions, city calendar, weather/season flags, events and locations. During active play, it updates at deterministic simulation boundaries and in response to player actions. During offline periods, only a bounded subset of low-risk world state may catch up using elapsed real time. Offline catch-up:

- must be capped and documented;
- must be deterministic from saved timestamp + seed;
- may update low-impact world facts (e.g. a shop's generic stock rotation or NPC public schedule);
- must not advance the player's personal day, age, sleep debt, employment attendance, debt penalties or relationship breakups;
- must not make major irreversible decisions for the player;
- must not duplicate a previously settled event after reload;
- must show a welcome-back summary with an option to inspect changes.

## 7. Simulation boundaries

Keep separate pure modules for `activity`, `calendar`, `dayTransition`, `sleepRecovery`, `health`, `npcSchedule`, `worldEvents`, `economySettlement`, `eventDirector`, `offlineCatchUp` and `saveMigration`. Each module receives immutable state and explicit commands/seed values, then returns a validated transition and event log. No `Date.now()`, browser APIs, network calls or Zustand access inside the pure engine.

## 8. Determinism and random events

Use a seeded PRNG. Persist the seed and deterministic event sequence or event-specific seeds. A replay of the same state + command + seed must produce the same result. Randomness selects among eligible events; it must not secretly decide player skill performance. Readiness changes mini-game parameters; actual player performance contributes to outcomes.

## 9. Invariants

- Day budget is always 0–1,440 minutes and initialized to 1,440 at day start.
- Total committed activity duration cannot exceed the daily budget.
- Personal calendar only advances via `endDay`.
- No activity resolves after day transition.
- Sleep is included in the 24 hours.
- No duplicate daily settlement, reward, cost, injury, or event consequence.
- Health, energy, confidence and other bounded stats remain within documented ranges.
- Money is integer cents; no NaN, Infinity or floating-point currency arithmetic.
- All consequential transitions are versioned and auditable.

## 10. Acceptance tests

Test 24-hour budget arithmetic, action overbooking rejection, early end-day handling, duplicate end-day idempotency, unresolved scene blocking, sleep included in day, offline catch-up cap, no personal calendar advancement while offline, deterministic NPC/world updates, event cooldowns, seeded reproducibility, reload during forced rest, and transaction rollback on invalid commands.
