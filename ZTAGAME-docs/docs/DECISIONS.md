# Decision log

Append new decisions at the bottom. Never delete; if reversed, add a new entry that supersedes it.
Format: **ID, date, status.** Decision. Reason. Alternatives.

---

**D-001, 2026-12-09, Accepted.** Next.js (App Router) + TypeScript.
Reason: single codebase, broad ecosystem and good AI-assisted development. The original Vercel hosting assumption was later superseded by D-021.

**D-002, 2026-12-09, Accepted.** Pure TypeScript game engine in `src/engine/`, separate from UI.
Reason: testable, portable, simple UI. Alternatives: logic in components (hard to test and balance).

**D-003, 2026-12-09, Accepted.** Zustand with persist middleware for client state.
Reason: minimal boilerplate, works with game loops, easy local persistence.

**D-004, 2026-12-09, Accepted.** Supabase for auth and cloud saves (Phase 10).
Reason: Postgres, auth, RLS, generous free tier. Alternative: Firebase.

**D-005, 2026-12-09, Superseded by D-012.** Time model: real-time ticks with ~60s days.

**D-006, 2026-12-09, Historical default; currency superseded by D-029.** Fictional setting, generic currency ("coins"), minimal UI/emoji until art direction decided. The fictional setting remains a provisional default; generic coins are no longer canonical.

**D-007, 2026-12-09, Accepted.** Rename project to **ZTA (Zero to Alpha)**.
Reason: owner's direction; communicates the journey and ambition.

**D-008, 2026-12-09, Accepted.** The **Path Line** is the core navigation/progression structure (nodes: milestone, gate, fork, side, rest, pivot, boss), with a universal 6-tier ladder (Zero → Starter → Rising → Established → Elite → Alpha).
Reason: always-visible goals drive motivation and give the game a distinctive identity.

**D-009, 2026-12-09, Accepted.** **Musician** is the first career and reference implementation; Street Vendor is demoted to a shared "Zero Job".
Reason: owner request; rich, relatable simulation (signing, producing, touring) that exercises most systems.

**D-010, 2026-12-09, Accepted.** Careers are data-driven plug-ins; the engine is career-agnostic. Career change via Pivot Points with transferable skills and resumable career lines.
Reason: scale to many careers with content, not new engine code.

**D-011, 2026-12-09, Accepted.** Ethical design: no pay-to-win, no loot boxes, no fake scarcity, no punitive streaks; failure always yields learning and a next step; gambling-like mechanics gated and low-stakes.
Reason: the game's purpose includes building real-life confidence and motivation.

**D-012, 2026-12-09, Historical model; superseded by D-028.** Earlier time model: 16 usable hours, real-time progress bars, approximately 90-second active days, 12 days per year and offline efficiency. This history is retained; none of these personal-calendar assumptions override the 24-hour model in D-028.
Reason: hours create meaningful trade-offs across career, relationships, and hustles.

**D-013, 2026-12-09, Accepted.** Side challenges (racing, fighting) are optional hustles with real risk (heat, injury) and consequence-focused, teen-safe framing; legal alternatives provided.
Reason: adds variety and extra income without glorifying real-world harm.

**D-014, 2026-12-09, Accepted.** The engine is **archetype-based**, not career-specific. Eleven mechanic archetypes (A1 to A11) are defined in `CONTENT_CATALOG.md`. Musician, racing, and fighting are examples built on them.
Reason: owner wants many careers and side challenges; archetypes make adding content cheap and keep the engine generic.
Alternatives: bespoke code per career (does not scale).

**D-015, 2026-12-09, Accepted.** Careers and hustles are **content packs** registered in `src/content/registry.ts`, validated on build, with a documented definition of done. Players can start with a chosen dream career or in **explore mode** ("I don't know yet").
Reason: scalable content pipeline, easy for any AI to extend, and supports players who are unsure of their direction (confidence mission).

**D-016, 2026-12-09, Accepted.** The Path Line **guides, it does not cage**: soft gates (stretch attempts, OR-requirements, shortcuts, retroactive credit, personal nodes) and modes (Guided / Free Roam / Challenge).
Reason: owner wants the game engaging and not too restricted; freedom increases ownership and replay.

**D-017, 2026-12-09, Accepted.** **Readiness** is a universal, computed 0 to 1 score (skills, energy, health, confidence, gear, allies, preparation, status) used by Path Line nodes and scenes, always shown with a plain-language breakdown.
Reason: makes preparation feel powerful and teaches planning, a core confidence mechanic.

**D-018, 2026-12-09, Accepted.** **Scenes and mini-games** (see `MINIGAMES.md`): short interactive moments whose difficulty parameters come from readiness; skill can beat the odds; outcomes are tiered (Flawless, Success, Scraped by, Setback) and never a dead end; engine owns consequences, UI reports only a performance score. A proof-of-concept (Rhythm Timing + Tap Dodge) is built in Phase 4; the full library in Phase 8.
Reason: owner wants engaging interactive events (e.g. robbed on the way home, cooking rush); keeps logic testable.

**D-019, 2026-12-09, Accepted.** Every mini-game is skippable via **auto-resolve**, supports accessibility assists, and respects a **content level** setting (Standard / Gentle). Scene frequency is capped by a pacing director with a mercy rule.
Reason: inclusivity, comfort, and healthy engagement (D-011).

**D-020, 2026-12-09, Accepted.** Roadmap renumbered: new **Phase 8 (Scenes & mini-game library)**; former Phases 8 to 12 are now 9 to 13 (14 phases total, 0 to 13).
Reason: mini-games are large enough to deserve their own phase.


**D-021, 2026-12-09, Accepted.** Initial hosting is **Firebase Hosting on the no-cost Spark plan**, using a static Next.js export (`output: "export"`) and the free `*.web.app` / `*.firebaseapp.com` hostname. Firebase App Hosting is not selected.
Reason: owner prefers Firebase and requires $0 recurring spend with no payment card. Classic Firebase Hosting supports static sites on Spark without linking a billing account. Alternatives: Firebase App Hosting (requires Blaze billing), Vercel Hobby (personal/non-commercial restriction), Cloudflare Pages Free (valid alternative, not selected).

**D-022, 2026-12-09, Accepted.** Retain Supabase Free for PostgreSQL, Auth, RLS and cloud saves, subject to its published free quotas and pause behaviour.
Reason: preserves the planned relational data model and existing Supabase decision D-004 without adding a paid backend. The game must remain local-first when Supabase is unavailable. Free-plan pauses, missing automatic backups and quota limits are accepted operational constraints for the initial release.

**D-023 (original entry; consolidated into canonical D-023 below), 2026-12-09, Historical draft.** ZTA's initial infrastructure budget is strictly $0/month and no payment card may be added to hosting, database or deployment providers. No pay-as-you-go billing, paid trials, automatic upgrades, paid domains or paid add-ons.
Reason: explicit owner instruction. If a provider requires a card or paid billing activation, stop and request a new decision. If free quotas are reached, degrade safely rather than incur charges.

**D-024 (draft entry; detail consolidated into D-027), 2026-12-09, Historical.** Initial Next.js deployment must be static-export compatible; trusted persistent game operations are enforced through Supabase RLS and validated database functions/RPCs, not client-trusted values.
Reason: Firebase Hosting Spark serves static assets and does not provide request-time Next.js execution. This keeps the initial deployment free while protecting currency, progression and save integrity. Runtime SSR, Server Actions, middleware, Next.js Route Handlers and always-on workers require a future explicit architecture review.


**D-023, 2026-12-09, Accepted.** Strict zero-cost infrastructure: $0 monthly subscription, no payment card, no billing activation, no automatic paid upgrade and no pay-as-you-go service.
Reason: explicit owner requirement. If any selected service requires a card or billing activation, stop and request a new decision.

**D-024, 2026-12-09, Accepted.** Firebase Hosting Spark is the approved frontend host; Firebase App Hosting and Blaze are excluded.
Reason: classic Firebase Hosting can serve the static export on the Spark plan and provides a Firebase hostname without purchasing a domain.

**D-025, 2026-12-09, Accepted.** Supabase Free is the approved PostgreSQL, Auth, RLS and cloud-save service, subject to published quotas, inactivity pause behaviour and lack of automatic backups.
Reason: preserves the relational data architecture within the zero-cost requirement.

**D-026, 2026-12-09, Accepted.** One independent Cloudflare Workers Free Worker with one Cron Trigger attempts a restricted Supabase heartbeat three times daily at 00:05, 08:05 and 16:05 UTC. This mitigates inactivity risk but does not guarantee against pausing or restore an already paused project.
Reason: owner requested independent infrastructure activity; the Worker must not affect player simulation state.

**D-027, 2026-12-09, Accepted.** Initial Next.js deployment uses static export (`output: "export"`) to `out/` and Firebase Hosting serves that directory. Runtime SSR, Server Actions, middleware and runtime Route Handlers are excluded unless a future owner-approved architecture change is made.
Reason: selected hosting is static and must not require a paid server runtime. It also incorporates the earlier draft requirement that critical persistent operations be validated by Supabase RLS and restricted database functions rather than trusting client-submitted values.

**D-028, 2026-12-09, Accepted; supersedes D-012 time details.** Each personal in-game day is exactly 24 hours (1,440 minutes), with sleep included. Player actions consume explicit time; only a validated end-of-day transition advances the personal calendar. Real-world elapsed time and infrastructure jobs never advance personal days. Offline catch-up is bounded to low-impact world state only.
Reason: deeper, sustainable life simulation and clear separation of game time from infrastructure time.

**D-029, 2026-12-09, Accepted; supersedes D-006 currency detail.** Canonical currency is USD, displayed as `$1,250.00` and stored internally as integer cents.
Reason: one consistent, auditable financial model across work, business, housing, loans, investments and inheritance. Fictional geography remains independent of currency choice.

**D-030, 2026-12-09, Accepted.** Health is multidimensional: physical health, mental wellbeing, energy, fatigue, sleep duration/quality, sleep debt, stress, burnout, illness and injury remain distinct.
Reason: meaningful sustainable progression without reducing wellbeing to one stat or stigmatising mental health.

**D-031, 2026-12-09, Accepted.** The world model is hybrid: player-controlled personal calendar plus persistent deterministic/event-driven world state; offline catch-up cannot make major irreversible decisions for the player.
Reason: the world should feel alive without taking control of the player's life.

**D-032, 2026-12-09, Accepted.** Event content is data-driven and extensible; the initial catalogue contains 344 event concepts across 17 life domains, each mapped to MG-01..MG-12 and equipped with triggers, safe options, outcomes, pacing and follow-up hooks.
Reason: breadth and versatility should come from reusable mechanics and contextual content, not one-off hard-coded scenes.


**D-033, 2026-12-09, Accepted.** ZTA is a lived-life simulation first; career advancement and mini-games are supporting systems, not the sole purpose or definition of Alpha. The player may pursue creative, family, health, education, community, business, exploratory or balanced lives.
Reason: owner explicitly prioritises user experience, versatility and the purpose of simulating living and becoming great.

**D-034, 2026-12-09, Accepted.** Events are contextual and may launch a mini-game, dialogue, exploration, schedule decision or reflective choice; not every event must become a mini-game. The mechanic must fit the narrative and current player/world context.
Reason: preserves variety and prevents repetitive forced gameplay.

**D-035, 2026-12-09, Accepted.** The player has a persistent, customisable avatar and wardrobe with appearance, clothing, hair, accessories and saved looks. Cosmetic choices do not gate opportunities or determine competence; functional gear is clearly separated.
Reason: character identity and expression are core to the player's attachment to the simulated life.

**D-036, 2026-12-09, Accepted.** Active gameplay uses immersive, scene-specific screens; life hub and management screens remain focused and responsive across phone, tablet and desktop. The UI must not default to a generic card dashboard.
Reason: the game should look and feel playable, with the event and character at the centre of the experience.


**D-037, 2026-12-09, Accepted.** Character creation offers a Male or Female avatar base, with equivalent customisation, content and gameplay access. Optional pronouns are separate; avatar base and appearance never affect ability, career access, income or relationships.
Reason: owner wants a clear male/female character choice while retaining player expression and fair system behaviour.

**D-038, 2026-12-09, Accepted.** ZTA includes optional simulated investing as one of several wealth-building paths, alongside work, gigs, creative income, business, savings and assets. Investments are fictional, risk-labelled, ledger-backed and never guarantee returns or require real money.
Reason: owner wants players to earn, manage and grow money through more than wages, while preserving honest risk and no pay-to-win design.

**D-039, 2026-12-09, Accepted.** Visual screens use moderate information density and illustrated, scene-specific gameplay layouts. Scene art, characters, objective and core controls take priority; secondary metrics are progressively disclosed.
Reason: owner wants the PDF to communicate what playing ZTA actually looks like without overcrowded screens or generic dashboard layouts.


**D-040, 2026-12-09, Accepted.** Long-term financial progression must support wealth well beyond $1,000, with separate cash, savings, assets, liabilities and net worth views; no artificial sub-$1,000 ceiling.
Reason: owner wants the player to build substantial wealth over time through multiple routes while preserving balanced costs, risk and non-financial life goals.

**D-041, 2026-12-09, Accepted.** `ZTA Game Experience - Current Visual Direction.pdf` is the sole canonical visual handoff and replaces earlier seven-screen and interim expanded PDF mockups as active references.
Reason: owner prefers the newer illustrated gameplay, character and money/investing direction and wants outdated screens removed rather than appended.



**D-042, 2026-12-09, Accepted.** The documented mini-game library contains 26 types across seven reusable families. The first 12 remain the initial engine-oriented coverage; the additional 14 expand the authored content universe and are implemented incrementally through shared family engines.
Reason: the owner wants event variety across work, creative performance, relationships, sport, business, learning and everyday life without building 26 unrelated systems.

**D-043, 2026-12-09, Accepted.** Preserve two complementary event catalogues: 344 primary engine-oriented patterns in `src/content/event_catalog.json` and 344 supplemental authored entries in `docs/data/expanded-event-catalog.json`, with 64 supplemental entries flagged core. Treat 688 as a planning inventory, not a launch commitment; semantic deduplication and domain/trigger normalization are required before runtime integration.
Reason: the Claude handoff adds broader event coverage and detailed authored approaches; preserving both sources avoids losing prior work while preventing an unsafe blind merge.

**D-044, 2026-12-09, Accepted.** The Purpose Charter, Purpose Test, Event Completeness Rule, Event Director pacing constraints and Care Protocol are mandatory content quality gates.
Reason: event variety must serve ZTA's purpose of building capability, agency and a fulfilling life, while preventing repetitive, coercive, humiliating or unsafe gameplay.


**D-045, 2026-12-10, Accepted.** Phase 1 application scaffold uses Next.js App Router with TypeScript strict mode, Tailwind CSS v4, Zustand for UI-facing state, Framer Motion for accessible motion, Vitest, ESLint and Prettier. The app is configured for static export to `out/` and Firebase Hosting Spark. Cloud services beyond Firebase project creation are deferred until their roadmap phases. Reason: establish a reproducible local-first foundation while preserving the strict $0/no-card deployment constraint.


**D-046, 2026-12-10, Accepted.** The player's home is a first-class gameplay location and must be included in the first playable life-simulation slice, not deferred until after the career-first prototype. The home must support meaningful object interactions, contextual actions, visible character presence, local persistence and a satisfying home-only play session. Housing upgrades and furnishing progression grow from this foundation. The first slice is intentionally constrained to one starter room and a small set of functional objects; free-form construction, large properties and full household simulation remain later increments. The detailed contract is in `HOME_SIMULATION.md`.
Reason: the owner wants the personal ownership, everyday activity and home progression that make a life simulation feel lived-in, rather than a career simulator with a static home menu. Alternatives: defer housing to Phase 6 (rejected for first-slice experience), or build a full 3D house editor immediately (rejected as disproportionate to the first playable scope).


**D-047, 2026-12-10, Accepted.** Local game saves use explicit forward migrations; schema version 2 migrates version-one payloads by preserving all existing state and adding the canonical starter home only when missing. Newer unsupported versions are rejected rather than downgraded.
Reason: introducing home state must not invalidate existing player progress; migration behaviour must be deterministic and testable.

**D-048, 2026-12-10, Accepted.** Both Male and Female avatar bases can equip the same two starter hoodie cosmetics. Avatar base determines the default starter look, not exclusive wardrobe access. These are starter options only; a full owned-item catalogue, slot compatibility and saved outfit presets remain later implementation work.
Reason: wardrobe parity is a core character requirement and cosmetic choice must not restrict expression or content access.


**D-049, 2026-12-10, Accepted.** ZTA's 2D scene renderer will use PixiJS 8.23.x (MIT) alongside the existing Next.js/React interface and pure TypeScript simulation engine. Krita is the primary free/open-source 2D authoring tool; Blender is optional for 2.5D asset production. No paid asset, hosted rendering or cloud service is required. React owns accessible interface controls; PixiJS owns scene presentation; engine state remains authoritative. Dependency installation, lockfile update and runtime integration must be verified before this decision is marked implemented.

Reason: the current CSS/SVG room prototype cannot reach the approved illustrated visual quality or provide a sustainable sprite/scene workflow. Alternatives: continue expanding CSS geometry (rejected), or replace the application with a full 3D engine (rejected as unnecessary cost and scope for the current 2D/2.5D target). See ART_PIPELINE.md.


### D-050 — One shared whole-game asset library
**Decision:** ZTA uses one canonical reusable asset catalogue and manifest for all characters, clothing, furniture, props, environments, animations, effects and UI. Each asset receives a stable ID and is reused across home, locations, careers, events and mini-games. New screens must not duplicate existing art. Asset IDs are saved as data; saves never persist file paths or remote URLs.

**Rationale:** consistent character identity, coherent art direction, smaller runtime footprint and cheaper expansion across the documented career/world universe.

**Status:** catalogue and manifest created. Binary art production, renderer integration and visual acceptance remain outstanding. See `ART_ASSET_CATALOG.md` and `ART_PIPELINE.md`.


**D-051, 2026-12-10, Accepted.** The first playable home scene resolves presentation assets through a typed registry keyed by stable home-object instance IDs; pure simulation/save state must not persist asset URLs. The starter room uses existing player-base and furniture assets, while unsupported objects retain a documented fallback. Reason: reuse the generated art without coupling engine state to public paths. Alternatives: hardcode paths in components (rejected), introduce PixiJS now (deferred; current architecture remains DOM/CSS/SVG/Canvas until justified).


**D-052, 2026-12-10, Accepted.** D-049 remains the authoritative renderer decision: PixiJS 8.23.x owns scene presentation while React owns accessible controls and the pure TypeScript engine owns simulation state. D-051 defines the first incremental DOM-based asset-registry integration only; its phrase deferring PixiJS does not supersede D-049. No PixiJS runtime completion may be claimed until the dependency, lockfile, renderer component, fallback, tests and browser acceptance are complete.
Reason: remove ambiguity between the accepted renderer architecture and the deliberately limited first asset-integration commit.
## Interface recovery — 2026-12-20
- Dedicated branch: feature/fix-zta-interface, from visual integration HEAD 0ed5e896e147f7b60ce3d423656aa04c9817f94f. PR #1 stays untouched. Earlier landing branches contain no engine; do not replace the playable route with them.
- Source findings: the higher-z-index Pixi host intercepted fallback interaction; hidden keyboard controls were clipped and depended on renderer initialization; selection glows were not synchronized from external React selection; onboarding used letter placeholders despite registered avatar art.
- Changes: client-only dynamic renderer import; hide and disable renderer input until ready; visible React object picker with 44px targets, independent of Pixi; synchronize selection; ignore late cancelled initialization errors; real avatar previews; accurate day label. Engine and save format unchanged.
- Alpha Design Intelligence UI/UX skill consulted: keyboard, touch, contrast, progressive disclosure, responsive layout. ZTA VISUALS.md remains authoritative. No design search executed, no new paid assets or hosting.
- Browser connector unavailable (originating browser context required). Source findings are not a reproduced browser failure. Browser QA, visual calibration, WebGL/context loss, save reload, and owner acceptance remain open. Unimplemented navigation destinations remain disabled, not claimed complete.

## Canonical PDF fidelity pass — 2026-12-20
- Owner supplied the current four-page PDF again. Page 2: contextual scenes; page 3: illustrated life hub, open mic, gym and wardrobe; page 4: character identity, wardrobe, money/career and simulated investing. Reference art/sample figures are not runtime state.
- Corrected prior CI lint error (unescaped apostrophe in life-panel). Applied canonical palette and teal primary controls; portrait-based avatar selection, player portrait HUD, daily-plan summary and illustrated day/career/profile headers, real wallet balance. Existing engine and assets retained.
- These are initial fidelity changes, not pixel-matched screenshots. Full character appearance, wardrobe saved looks, contextual minigames, investing and browser visual acceptance remain outstanding. No simulated metrics fabricated. New CI pending; no deployment or merge.

### 2026-12-20 — Local-first connected gameplay checkpoint
- Add optional life progress to existing v2 saves; older saves retain wallet and skills and start a ledger at their current balance. Avoid fabricated historical transactions.
- Implement explicit daily settlement and safe/untimed encounter adaptations before full timing/reaction archetypes. Record original supplemental event IDs and test provenance. All currency is fictional integer cents. No cloud infrastructure or phase-completion claim.
- New scene images are original generated game art; four optimized WebP plates are scoped to the illustrated hub, not a replacement for the reusable asset catalog or the long-term PixiJS renderer decision.

### Phase 3 review decision (2026-12-23)
Record Path Line proof only when genuine requirements are met. Stretch practice uses ordinary time and skill XP, not a fabricated successful gate. Preserve the save schema and visual baseline. Review branch only; manual acceptance is open.

### 2026-12-23 — Review stack, not production release
The owner requested continued implementation on separate branches. Stack the review increments in roadmap order from the later illustrated interface branch, not main or an earlier incomplete visual prototype. Retain zero-cost infrastructure guardrails. Keep local scorecards explicitly unverified; no trusted public rankings or cloud sync are claimed until an authoritative service is configured and tested. Browser/device/human acceptance and owner merge/deploy approval remain mandatory.

### 2026-12-29 — Review-only daily recovery decision

Keep the 1,440-minute personal clock authoritative. Before an explicit end-day confirmation, show the day's real activities and a non-mutating sleep projection including known prepaid-housing recovery. Do not preview deterministic market movements or royalties, add automatic time, or change save schema. Keep the final day transition and voluntary unfinished-day choice with the player. Show the last completed day's existing persisted summary rather than inventing data. Owner acceptance remains open.

### 2026-12-29 — Game-first presentation (owner direction)

The game should feel like entering a life, not filling an administrative interface. The home room, player, actual in-world interactions, meaningful narrative choices and consequence feedback come first. Keep optional detailed records in secondary menus. For a local job, offer a simple playable three-task moment and a direct completion route; neither adds time or changes the reward until the same authoritative engine action is committed. Preserve all existing phase branches, original assets, 24-hour day, and offline persistence. This is a tested local review slice, not an assertion that the entire open world is complete.
