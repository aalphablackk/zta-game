# Roadmap

Update checkboxes as tasks complete. Update the phase tracker in HANDOFF.md at the same time.
A phase is DONE only when **all** tasks are ticked and the **acceptance criteria** are met.

---

## Phase 0: Foundation & documentation ✅
- [x] Concept, stack, design docs
- [x] HANDOFF.md and AI instruction files
- [x] v2: renamed ZTA; Path Line, careers, life systems, confidence system documented

---

## Phase 1: Project scaffold & tooling
- [x] Create Next.js + TypeScript + Tailwind app in repo root (keep docs)
- [x] Install zustand, framer-motion, vitest, prettier
- [x] Create initial app, engine, content and tests folder structure
- [x] npm scripts: `dev`, `build`, `test`, `typecheck`, `lint`, `format`
- [x] TypeScript strict mode
- [x] GitHub Actions CI workflow (latest home-engine increment CI status still to be checked)
- [x] Initial scaffold placeholder page (superseded by the Phase 2.5 playable home interface)
- [x] Configure Next.js static export (`output: "export"`); local production build verified
- [ ] Configure Firebase Hosting Spark with `public: "out"`; deploy static export using Firebase CLI
- [ ] Verify `*.web.app` deployment, refresh/deep links and Supabase connectivity
- [ ] Confirm no provider requires a payment card or paid billing activation

**Acceptance:** `npm run build`, `npm test`, `npm run typecheck` pass; CI green; home page loads locally and as a static export; Firebase Hosting Spark deployment is verified within the no-card/$0 constraint.

---

## Phase 2: Core engine (no UI)
- [x] Initial types: GameState, health/stats, activity, appearance, readiness and outcome contracts (additional requirement/reward/event types remain to be formalised)
- [x] Initial bounded health and confidence state: energy, physical/mental wellbeing, fatigue, sleep debt, stress, burnout, confidence, discipline
- [x] 24-hour day (1,440 minutes including sleep), integer-minute activity accounting and explicit idempotent day transition (aging/calendar rules remain)
- [x] Initial activity transaction: time, integer-cent costs/rewards, energy/fatigue and skill XP (requirements/cooldowns/risk extension remains)
- [x] Outcome tiers adjust confidence and Insight XP; comeback boost policy remains
- [x] Seeded deterministic RNG primitives
- [x] Versioned save serialization and validation (future migrations remain)
- [x] Capped world-only offline catch-up primitive; personal calendar is excluded
- [x] Three free-entry Zero Jobs available as recovery income paths
- [x] Readiness engine (`computeReadiness`) with seven weighted, explainable factors
- [x] Automated integrity tests for both 344-record catalogues, unique primary IDs, safe options, mini-game references, 64 supplemental core flags and 26 mini-game definitions (semantic duplicate review remains)
- [x] Initial typed scene selection, per-scene cooldown and outcome resolution (daily/family caps, mercy rule and auto-resolve remain)
- [x] A1 Craft & Release and A2 Performance & Stage starter mechanics; A3–A11 remain
- [x] Initial CareerPack registry and validator; HustlePack validation remains
- [x] New game starts in explore mode by default
- [x] Unit tests with 80%+ engine coverage (CI enforces 80% minimum across statements, branches, functions and lines; latest run: 97.27%, 96.59%, 100%, 96.82%)

**Acceptance: COMPLETE — verified in GitHub Actions on `feature/phase-2-core-engine`.** A seeded 30-day bot performs work and learning activities, records setbacks and periodic wins, advances exactly one 1,440-minute day per transition, maintains bounded health and confidence, reconciles integer-cent earnings and proves recovery from the confidence floor. All 45 tests pass; engine coverage is 97.27% statements, 96.59% branches, 100% functions and 96.82% lines. Lint, typecheck and production build pass. Later-phase items noted in parentheses above (A3–A11, expanded event/requirement/reward contracts, HustlePack, scene mercy/auto-resolve and semantic event deduplication) remain explicitly deferred to their relevant content/gameplay phases; they are not silently treated as implemented.

---

## Phase 3: Path Line system (engine + map UI)
- [ ] PathNode types, statuses, requirement evaluation, readiness meter
- [ ] Soft gates: OR-requirements, Stretch attempts, shortcuts, retroactive credit, personal nodes
- [ ] Modes: Guided / Free Roam / Challenge
- [ ] `completeNode`, fork handling, gate handling
- [ ] Path validator test (all nodes reachable, requirements satisfiable)
- [ ] PathLine UI: vertical (mobile) / horizontal (desktop), fog of war, avatar marker
- [ ] Node bottom sheet (story, requirements with progress, mentor line, action button)
- [ ] Proof Wall (milestones gallery) and "Then vs Now" view
- [ ] Celebration animations for node and gate completion

**Acceptance:** A dummy 10-node path is fully navigable, including one fork and one gate; readiness meter reflects real state.

---

## Phase 4: Musician vertical slice (Tier 0 to 2)
- [ ] Musician content: skills, about 25 actions, gear, songs system
- [ ] Songwriting (quality formula), demo recording, busking, open mic, small gigs
- [ ] Fans/Buzz/Streams basics
- [ ] Path Line nodes from CAREERS sample table (Gate 0→1, Gate 1→2, Fork: your sound)
- [ ] Mentor NPC with confidence messages tied to real player events
- [ ] **Scene shell + first two mini-games** to prove the concept early: Rhythm Timing (open mic) and Tap Dodge ("Trouble on the way home" street scene) with readiness check, approaches, result and lesson screens
- [ ] Character creation (name, Male/Female avatar base, look, optional pronouns, background) and a starting-life picker
- [ ] Main screen: stats bar, path line, action list, log, songs list
- [ ] localStorage save/load
- [ ] Onboarding (first 2 minutes)

**Acceptance:** A new player reaches "Local Act" in 30 to 45 minutes of play, without bugs; first Path Line node completes within 3 minutes; mobile layout usable at 375px.

---

## Phase 5: Musician full career + career change
- [ ] Signing: offers, contract negotiation UI/engine (advance, royalty split, control, term, buyout)
- [ ] Producing: self-production, producing for others, studio, NPC artists
- [ ] Branch forks (Performer, Songwriter, Producer, Band Leader)
- [ ] Touring, festivals, charts, awards
- [ ] Fame management, scandal/crisis events
- [ ] Label mogul / Alpha capstone
- [ ] Pivot system: Pivot Points, transferable skills, Fresh Start cooldown, resumable career lines
- [ ] Second tiny career stub (Zero Jobs → Stall Owner) to prove the pivot system

**Acceptance:** A full Zero → Alpha musician run is completable; a pivot into the stub career preserves transferable skills and can be resumed back.

---

## Phase 6: Life systems
- [ ] Relationships: NPC model, meters, memory, actions, decay
- [ ] Romance arc, family, friends, rivals, mentors
- [ ] Housing tiers and visual home progression
- [ ] Health, burnout, wellness actions
- [ ] Money hub: income, expenses, savings goals and upcoming obligations
- [ ] Investment foundation: simulated portfolio, diversified fictional products, risk disclosures, learn mode and deterministic market settlement
- [ ] Weekly recap screen
- [ ] Relationship ↔ career interactions (support effects, sabotage, opportunities)

**Acceptance:** At least 3 NPC relationships evolve across 10 in-game days; neglect and care produce visibly different outcomes. Money hub reconciles with the ledger; investment contributions, valuation changes and sales are deterministic, auditable and never required for basic progression.

---

## Phase 7: Side challenges (hustles)
- [ ] Generic hustle framework driven by `HustlePack` (entry cost, named risk meters, rewards, ladders, legal alternatives)
- [ ] Street racing: cars, tuning, wagers, mini-game, police heat, pink-slip boss
- [ ] Fighting: gym, training, fights, tournament ladder, injuries
- [ ] Hustle Path Line lanes
- [ ] Cross-system effects (cars help gigs; injuries affect music)
- [ ] Safe/legal alternatives (track days, amateur circuit)
- [ ] Flipping (simple market) and Gig work as additional hustles (proves the framework is generic)

**Acceptance:** Each hustle is optional, balanced (not strictly better than the career), and playable end to end.

---

## Phase 8: Scenes & mini-game library (26 types across seven reusable families)
Build out the system proven in Phase 4. Design: `docs/MINIGAMES.md`; screens: `docs/VISUALS.md`.
- [ ] Build the first two mini-games for the vertical slice (Rhythm Timing and Tap Dodge); expand all 26 types incrementally through seven family engines, prioritising the 64 supplemental core event candidates after semantic review
- [ ] At least 15 scenes from the starter library (incl. Trouble on the way home, Dinner rush, Stage fright, Missed the bus, Contract negotiation)
- [ ] Preparation actions that raise readiness (rest, rehearse, scout, eat, ask a friend)
- [ ] Assists and accessibility (wider windows, slow-mo, no timers, one-switch, reduced motion alternative), auto-resolve, content level (Standard/Gentle)
- [ ] Practice rooms, mastery ranks, personal bests, Proof Wall highlights
- [ ] Pacing director tuning (no back-to-back threats, rotating types)
- [ ] Skill-distribution bots to balance scenes across the readiness range

**Acceptance:** Every scene plays in 60 s or less and is understandable in 5 s; the same scene is measurably easier at higher readiness; a skilled player can win at low readiness ("Against the odds"); Setbacks never soft-lock; assists work; at least 3 playtesters call the scenes fun rather than frustrating.

---

## Phase 9: Events, decisions, coaching & polish ("juice")
- [ ] Event engine: weighted, conditional, flag-aware
- [ ] About 40 events (opportunity, crisis, moral, social) with trade-offs
- [ ] Decision modal with consequence preview
- [ ] Coaching system: mentor lines library, "lessons" takeaways, reflection prompts
- [ ] Floating numbers, button feedback, sound (mutable), haptics
- [ ] Accessibility pass (keyboard, contrast, reduced motion)
- [ ] Healthy-play features: break reminders, free streak freezes

**Acceptance:** Playtest with at least 3 people; each can explain the loop and reports feeling more capable/motivated; no event soft-locks.

---

## Phase 10: Persistence, auth, offline & generations
- [ ] Supabase Free project, schema, row-level security (no card or paid billing activation)
- [ ] Auth (email + Google)
- [ ] Cloud save/sync with conflict handling; local-first play remains available if Supabase is paused or unavailable
- [ ] "Welcome back" offline summary
- [ ] Retirement/death, legacy points, inheritance, children as next character
- [ ] Daily quests and streaks (no punishment for missing)

**Acceptance:** Save on device A appears on device B; a second generation starts measurably faster.

---

## Phase 11: Career & hustle expansion (content packs)
Build in the order from CONTENT_CATALOG Section 6 (owner may reorder). Each pack must meet its definition of done in CONTENT_CATALOG Section 5.
- [ ] Entrepreneur (proves A4, enterprise)
- [ ] One competition career, e.g. Footballer or Boxer (proves A3)
- [ ] Student → Doctor/Engineer (proves A6)
- [ ] Streamer/Creator (proves A11)
- [ ] Further careers and hustles, repeated per pack
- [ ] Career selection screen and "I don't know yet" explore mode UI
- [ ] Life lanes (Education, Travel, Hobbies, Community, Wellness)

**Acceptance:** At least 4 careers (covering at least 3 different archetypes) and 5 hustles playable with distinct mechanics (not reskins); pivots between adjacent careers work. This phase repeats: new packs can be added any time without engine changes.

---

## Phase 12: Social features
- [ ] Achievements
- [ ] Leaderboards (net worth, tier speed, legacy)
- [ ] Friends / visit-a-town (async)
- [ ] Server-side score validation (anti-cheat basics)

**Acceptance:** Leaderboards show real data; impossible scores are rejected.

---

## Phase 13: Balance, PWA, analytics, launch
- [ ] Simulation-bot balance pass
- [ ] PWA (manifest, offline cache, install prompt)
- [ ] Privacy-respecting analytics (tutorial completion, D1/D7 retention)
- [ ] Lighthouse 90+ (performance, accessibility)
- [ ] Bug bash
- [ ] Landing page and production deploy on Firebase Hosting Spark (`*.web.app`)
- [ ] Custom domain only after a separate owner-approved budget decision (not included in $0 launch)
- [ ] Feedback channel using free, no-card tooling or in-app feedback

**Acceptance:** Public URL live; no known critical bugs; owner signs off.


## Documentation completion gate (before Phase 1)
- [x] 24-hour simulation specification including sleep and bounded offline world catch-up
- [x] Health/sleep/fatigue/burnout specification
- [x] USD integer-cent economy specification
- [x] World/NPC schedule specification
- [x] Local/cloud persistence and recovery specification
- [x] Event lifecycle and 344-event catalogue with mini-game mappings
- [x] Testing strategy and UX/accessibility requirements
- [x] Zero-cost infrastructure, deployment, environment and keep-alive documentation
- [x] Expanded scene mockup PDF (original screens retained)

**Phase 0 documentation status:** expanded documentation package prepared. Phase 1 scaffold is implemented and locally verified; Firebase deployment remains unverified. The owner has directed continued work on the first playable home slice.


## Experience and versatility acceptance gates (apply across phases)

- **Phase 1–3:** establish responsive app shell, character preview foundation, daily hub and Path Line without locking layout to desktop or card-heavy dashboards.
- **Phase 4:** deliver a real playable first vertical slice: create/select avatar, enter the first day, receive a contextual Musician opportunity, open a scene, play Rhythm Timing, view outcome and continue the 24-hour day. Include at least one safe/skip path.
- **Phase 5–7:** add career and hustle packs through shared content definitions; demonstrate distinct contextual scenes (studio, work shift, boxing gym, racing circuit) without duplicating the engine.
- **Phase 8–9:** complete the 26-type mini-game library through seven shared family engines, event pacing, 688-record planning inventory (344 primary patterns + 344 supplemental authored entries; 64 supplemental core candidates), relationship dialogue, work/rush, performance, repair and choice interactions. Prioritise a small number of polished vertical slices over exposing all 344 at once.
- **Phase 10 onward:** persist avatar, wardrobe, event flags, NPC relationships and scene outcomes with versioned saves and secure validation.

A phase is not accepted solely because screens render. Acceptance requires the end-to-end player journey to be usable at phone and desktop widths, explain consequences, preserve agency and recover gracefully from interruption.


## Documentation sign-off additions (before Phase 1)

- [ ] Owner approves the canonical visual PDF and confirms superseded mockups are excluded.
- [ ] Owner approves Male/Female avatar-base choice and wardrobe parity.
- [ ] Economy design review confirms long-term wealth progression beyond $1,000, multiple income paths, assets/liabilities/net worth, and optional risk-labelled investing.
- [ ] Responsive scene layouts reviewed at phone, tablet and desktop breakpoints.
- [ ] All references in README, HANDOFF, AGENTS, CHANGELOG and docs point to the canonical PDF only.

Implementation acceptance in the relevant later phases must include economy tests above $1,000,000 and responsive UI checks; this does not move implementation into Phase 1.


## Expanded content integration gate

- [ ] Validate the 344 primary engine-oriented patterns in `src/content/event_catalog.json`.
- [ ] Validate the 344 supplemental authored entries in `docs/data/expanded-event-catalog.json` using `docs/data/tools/build_events_doc.py`.
- [ ] Confirm 64 supplemental events are flagged core and all 26 mini-game IDs are valid.
- [ ] Review semantic overlap between the two catalogues; merge or retire near-duplicates with provenance recorded.
- [ ] Normalize the 21 supplemental domain codes into the canonical runtime domain taxonomy.
- [ ] Build shared mini-game family engines; do not implement 26 unrelated bespoke systems.
- [ ] Select a small launch subset for the first playable vertical slice; the full inventory is not a launch requirement.


### Phase 1 progress — 2026-12-10
- [x] Create Next.js + TypeScript + Tailwind app in repo root (initial scaffold)
- [x] Install dependencies in manifest: Zustand, Framer Motion, Vitest, Prettier (actual npm installation and lockfile generation pending locally)
- [x] Create initial app and tests folder structure
- [x] npm scripts for dev, build, test, typecheck, lint and format
- [x] TypeScript strict mode
- [x] GitHub Actions CI workflow
- [x] Initial scaffold placeholder page (superseded by the Phase 2.5 playable home interface)
- [x] Configure Next.js static export and Firebase Hosting target directory `out/`
- [ ] Run local npm install, generate package-lock.json, and verify clean reproducible install
- [ ] Run lint, typecheck, tests and production build locally; verify `out/`
- [ ] Initialize Firebase CLI, deploy preview and verify URL/deep links within Spark/no-billing constraint

**Phase 1 status:** scaffold/tooling implemented. Owner verified lint, typecheck, 29 tests and production build on the save-migration baseline. The newer Phase 2.5 UI increment is awaiting owner-side verification. Firebase preview/deployment remains open.


### Phase 2 implementation progress — 2026-12-10
- Core pure TypeScript modules have been added on `feature/phase-2-core-engine`: state/types, character identity/appearance, seeded RNG, 1,440-minute clock, activity resolution, sleep/health, explicit day transition, confidence/Insight XP, readiness, capped world-only catch-up, versioned save validation, scene selection/outcomes, Zero Jobs, A1 Craft & Release, A2 Performance & Stage, and a starter Musician career pack.
- Added tests for core invariants and automated checks against both 344-entry event catalogues.
- Character model follows the approved character specification: Male/Female are equivalent avatar-base choices; pronouns are independent; appearance is structured catalogue IDs (not arbitrary asset URLs); the base switch preserves the player's look and progress while clearing incompatible facial-hair state on the Female base. This is a data foundation, not finished rendered character artwork.
- Phase 2 is **IN PROGRESS pending local verification and remaining acceptance work**. Outstanding: formal event/requirement/reward contracts, robust state migration, full 30-day bot simulation, engine coverage target, complete scene pacing/mercy/auto-resolve, A3–A11 archetypes, HustlePack validator, and semantic event deduplication.


## Phase 2.5: First playable home and everyday-life slice (new priority)
This milestone is the next experience proof after the existing engine foundation. It does not replace the pure-engine Phase 2 work; it introduces a focused, testable life-simulation slice before the musician career is treated as the primary player experience.
- [x] Add initial typed home/property, room and placed-object contracts to the pure engine. Owned-item inventory and furniture ownership contracts remain open.
- [x] Add a starter room with stable object IDs and five initial objects (bed, wardrobe, desk, computer and sofa).
- [ ] Expand typed contextual commands and add explicit ownership, funds and action-requirement validation. Current interactions validate object/action availability and time through the activity engine.
- [x] Connect bed, desk, computer, sofa and wardrobe actions to existing time, health, skill or appearance state.
- [x] Add first visible home scene with avatar presentation and selected-object interactions; original vector/CSS room art is an initial prototype, not final production character art.
- [x] Add engine save/load coverage for home, placed objects, outfit and completed actions, including version-one migration. Browser localStorage save/load wiring is implemented; owner browser verification remains open.
- [ ] Add responsive and accessibility checks for 320px, 390px, tablet and desktop.
- [ ] Verify a complete home-only session in browser without requiring career progression or AI.
- [ ] Add automated UI/component coverage and end-to-end persistence/recovery tests.
- [ ] Add a small upgrade/furnishing progression design hook without implementing a full building editor.

**Current implementation:** first room UI, character-base selection, five selectable objects, contextual action preview/confirmation, engine-dispatched interactions and local save/load wiring are committed. **Verification status:** pending owner-side lint, typecheck, test, production build and manual browser QA.

**Acceptance:** A new player enters a visible starter home, interacts with at least four objects, completes at least three actions with tested state/time effects, changes outfit, saves/reloads, and can spend a complete session at home. All actions preserve the 1,440-minute day and reject invalid transactions atomically. Core play works offline without AI or cloud services.

**Sequencing note:** Home simulation is now a first-slice requirement. The Musician remains the reference career, but the first player-facing prototype must not force a career event as the only meaningful activity. See `HOME_SIMULATION.md` and decision D-046.


## Visual-first gate — 2026-12-10

The owner has explicitly made visual acceptance a prerequisite to expanding gameplay. Phase 2.5 remains open. The current implementation references a newly prepared original painted room environment plate, delivered in the art pack for extraction into `public/assets/world/starter-room-background.webp`. This asset is not yet committed to Git. The room's current character and furniture are still prototype SVG/CSS and do not meet the approved PDF quality bar.

The next sequence is: extract and verify the environment plate; install and lock PixiJS 8.23.x; build the Pixi scene container and responsive scaling; replace CSS furniture with independent sprite assets and accurate hit regions; replace the SVG avatar with consistent Male/Female sprite sets; connect object selection to the existing engine; then complete visual owner review at phone/tablet/desktop sizes. Do not advance to career/event feature expansion until the owner approves the visual slice. See `ART_PIPELINE.md`.

## 2026-12-23 stacked implementation checkpoint
Separate real-code review branches for phases 3–13 have been created on top of the owner-previewed illustrated interface branch. See [stack review](../../docs/reviews/STACKED_REVIEW.md) for the specific implemented features and validation evidence. Existing unchecked items above remain unchecked until the acceptance criteria (including owner review, live cloud where needed, human playtesting and deployment approval) are actually satisfied. The stack does not claim every candidate in the full content inventory is implemented.
