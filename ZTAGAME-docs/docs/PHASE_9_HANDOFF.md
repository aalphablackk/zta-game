# Phase 9 review increment: event director and coaching

Built on the phase-eight scene library review, retaining the same hub art, calendar and local saves.

## Delivered
- The authored scene library now exposes 54 runtime events, each validated against the supplemental canonical catalogue. The 25 additional scenes span work, budgets, creative work, friendships, recovery, home, study, business and travel. The new additions are compact, fictional and untimed narrative approaches, not claims of 54 bespoke games.
- A deterministic optional event director weights genuine current direction, recovery needs, and recent family diversity. It rejects scenes without time, within a two-day recommendation cooldown, explicitly deferred today, or above the two-scene daily cap. It never advances time or opens an interruptive modal without input.
- The World screen shows a consequence preview (full/safe time cost and maximum fictional reward), open/defer choices, persistent Gentle preference, supportive recent-lesson coaching and a private local reflection field. Reflection never grants money or effects; it is stored in the existing save flags.
- Gentle mode filters selected higher-pressure scenes from both suggestions and browsing; changing this preference does not remove progress. Progression remains optional and non-punitive.

## Verification
- 69 unit/regression tests and TypeScript check passed in isolated checkout on the phase 8 baseline; lint passed with the baseline life-panel image warning.
- Tests exercise all 54 source mappings and resolution paths, seeded recommendations, daily cap, deferral without time cost, depleted-player recovery, Gentle preference, save/reload, reflection length and supportive outcome feedback.
- Use the SceneLibrary import in game-client's World navigation (as recorded in phase 8 handoff). The integrated checkout must verify production build and actual browser display. An isolated Next build with linked dependencies failed Turbopack root resolution; this is not a source typecheck failure.

## Still open
The catalogue's additional hundreds of concepts need semantic review. Per-family bespoke interactions, audio/haptic feedback, comprehensive adaptive pacing and healthy-play settings remain further work. Human accessibility and fun tests, balance, visual QA and owner acceptance are outstanding. Do not mark the entire phase complete on automated tests alone.
