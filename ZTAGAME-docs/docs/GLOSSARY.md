# Glossary

| Term | Meaning |
|---|---|
| **ZTA** | Zero to Alpha, the game |
| **Zero / Alpha** | Start of the journey / peak of a career and life (Tier 0 / Tier 5) |
| **Tier** | Universal ladder: Zero, Starter, Rising, Established, Elite, Alpha |
| **Path Line** | Visible road of nodes from Zero to Alpha |
| **Node** | A point on the Path Line: milestone, gate, fork, side, rest, pivot, boss |
| **Gate** | Node that unlocks the next tier |
| **Fork** | Node where the player chooses a branch |
| **Soft gate** | A requirement that can be attempted under-ready at a risk or met in different ways |
| **Readiness** | 0 to 1 preparation score from skills, energy, health, confidence, gear, allies, preparation |
| **Scene** | Short interactive moment (15 to 60 s) with approaches and a mini-game |
| **Mini-game** | Reusable interactive component (Tap Dodge, Rhythm Timing, etc.) |
| **Approach** | A way to handle a scene (run, talk, hand over, stand firm) |
| **Outcome tier** | Flawless, Success, Scraped by, Setback |
| **Against the odds** | Bonus for high performance despite low readiness |
| **Mercy rule** | After two Setbacks, the next scene is gentler |
| **Confidence** | Self-belief meter that affects performance and opportunities |
| **Insight XP** | XP earned from failures, with a specific lesson |
| **Proof Wall** | Gallery of milestones and wins |
| **Mentor** | NPC voice giving evidence-based encouragement |
| **Hours** | Daily time budget spent on actions |
| **Career pack / Hustle pack** | Content bundle for a career or side challenge |
| **Archetype** | Reusable mechanic pattern (A1 to A11) a pack is built from |
| **Pivot** | Changing career, carrying transferable skills |
| **Zero Job** | Always-available survival work |
| **Hustle** | Optional side challenge (racing, fighting, flipping, etc.) |
| **Legacy** | What passes to the next generation |
| **Explore mode** | Starting without a chosen career |
| **Guided / Free Roam** | Path Line emphasis modes (see GAME_DESIGN) |
| **Content level** | Standard or Gentle setting for scene themes |


| Term | Meaning |
|---|---|
| Personal calendar | The player's in-game day and age; advances only through an explicit day transition. |
| Infrastructure clock | Real-world UTC time used for saves, sync and service monitoring; never advances game time. |
| Sleep debt | Accumulated unmet sleep need across multiple in-game days. |
| Fatigue | Current accumulated tiredness that affects capacity and readiness. |
| Burnout | Sustained overload requiring gradual recovery, distinct from ordinary fatigue. |
| USD cents | Canonical internal money unit; 100 cents = $1.00. |
| Event director | Deterministic system that filters, ranks and paces contextual event candidates. |
| Safe option | A disclosed lower-risk route through an event, with a meaningful but bounded trade-off. |
| Auto-resolve | A skippable event/mini-game resolution that does not require real-time player input. |
| Hybrid world | Persistent NPC/world state combined with player-controlled personal day progression. |
| Infrastructure heartbeat | A database health request that records service activity without changing player/game state. |


| **Avatar base** | Male or Female starting character presentation model; not a gameplay class |
| **Wardrobe** | Owned/equipped cosmetic and functional clothing/accessory slots |
| **Net worth** | Assets minus liabilities; distinct from cash or wallet balance |
| **Liquidity** | How readily an asset can be converted into spendable money |
| **Portfolio** | The player's collection of simulated investment positions |
| **Investment risk** | Disclosed possibility of losing value, varying by product and horizon |
| **Scene interaction mode** | Mini-game, dialogue, choice, exploration, schedule or reflection |
| **Moderate visual density** | One clear focal point with only contextually necessary HUD and controls |


- **Core event:** An authored event flagged for the proposed first content rollout; not a promise that it is part of the first prototype.
- **Event Director:** The deterministic, context-aware pacing and eligibility layer that selects scenes while respecting frequency, threat and breather limits.
- **Care scene:** A sensitive scene that is skippable, ungraded and designed around dignity and support rather than performance.
- **Mini-game family engine:** A reusable interaction engine that powers multiple configured mini-game types.
- **Supplemental event catalogue:** The 344-entry authored content set in `docs/data/expanded-event-catalog.json`, maintained separately from the primary engine-oriented catalogue until normalization.
