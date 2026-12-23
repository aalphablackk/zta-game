# Phase 4 — Musician vertical-slice increment

Branch from the illustrated-playable baseline at 96eac6a, with the phase-3 path integration stacked by the release coordinator.

The prior gate system already provided rehearsals, busking, first demo, stage persona, paid café gigs and a Tier 0–2 progression test. This incremental implementation adds 13 catalogued actions, bounded track polishing, starter gear, audience growth, a state-derived mentor and readiness meter. All use the existing 1,440-minute integer-cent activity transaction; no additional hosting, models or external assets are needed.

The `MusicianWorkshop` component belongs inside the existing CareerProgress view after the music catalogue. This preserves the illustrated navigation and engine. Song polishing is repeatable but capped at three of each method per draft; gear is owned only once.

Acceptance remains open until the complete branch stack is tested in a browser and the owner confirms the original 30–45-minute pacing target, mobile layout, and true rhythm/dodge scenes. This increment does not claim the entire Phase 4 is complete.
