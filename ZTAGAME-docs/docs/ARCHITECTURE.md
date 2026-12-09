# Architecture

Status: planned (no code yet). Initial deployment is designed for a strict $0/month, no-payment-card setup. Update when reality diverges.

## 1. Principles
- **Engine/UI separation.** `src/engine/` is pure TypeScript: deterministic, serializable, no React, no `window`, no `Date.now()` inside logic (time is passed in).
- **Data-driven content.** Actions, upgrades, events, NPCs, and Path Line nodes live in `src/content/` as typed data, per career.
- **Single serializable state tree** (`GameState`) so saving, syncing, and testing are simple.
- **Versioned saves** with migrations.
- **Reusable career pattern:** Musician is built as a plug-in using generic engine features, so other careers need content, not new engine code.

## 2. Folder structure (create in Phase 1)
```
/
├─ HANDOFF.md  AGENTS.md  CLAUDE.md  README.md  firebase.json
├─ docs/
├─ src/
│  ├─ app/                    # Next.js routes
│  ├─ components/
│  │  ├─ ui/                  # buttons, cards, bars
│  │  ├─ path/                # PathLine, NodeSheet, ReadinessMeter
│  │  ├─ game/                # StatsBar, ActionList, LogFeed, ProofWall
│  │  ├─ life/                # Relationships, Home, Health
│  │  └─ minigames/           # racing, fighting, performance
│  ├─ engine/                 # pure game logic
│  │  ├─ types.ts
│  │  ├─ state.ts             # initial state factory
│  │  ├─ calendar.ts          # personal day, age and in-game schedule
│  │  ├─ activity.ts          # validate/resolve minute-cost activities
│  │  ├─ dayTransition.ts     # explicit, atomic endDay transition
│  │  ├─ sleepRecovery.ts     # sleep duration/quality, debt and fatigue
│  │  ├─ health.ts            # health, stress, burnout, illness, injury
│  │  ├─ actions.ts           # validate/perform actions
│  │  ├─ path.ts              # node status, completeNode, readiness
│  │  ├─ careers.ts           # tier logic, pivot logic, transferable skills
│  │  ├─ relationships.ts
│  │  ├─ hustles.ts           # racing/fighting resolution
│  │  ├─ events.ts            # event selection/resolution
│  │  ├─ economy.ts           # USD-cent ledger, income, expenses, contracts
│  │  ├─ transactions.ts      # idempotent settlement and transaction guards
│  │  ├─ offlineCatchUp.ts    # bounded world-only offline update
│  │  ├─ npcSchedule.ts       # deterministic NPC daily schedules
│  │  ├─ worldEvents.ts       # world calendar and low-risk events
│  │  ├─ readiness.ts         # computeReadiness(state, scene|node)
│  │  ├─ scenes.ts            # pickScene, resolveScene, auto-resolve, pacing director
│  │  ├─ rng.ts               # seeded RNG
│  │  └─ save.ts              # serialize/migrate
│  ├─ engine/archetypes/      # generic modules A1..A11 (craft-release, performance-stage, competition-ladder, enterprise, ...)
│  ├─ content/
│  │  ├─ registry.ts          # registers all packs
│  │  ├─ packs/<pack-id>/     # one folder per career or hustle (musician, entrepreneur, racing, fighting, ...)
│  │  ├─ life/                # npcs, housing, zero jobs, life lanes
│  │  ├─ scenes/              # shared life scenes (street, home, work); packs add their own
│  │  └─ mentors.ts           # shared mentor line helpers (confidence system)
│  ├─ store/                  # Zustand stores wrapping engine
│  ├─ lib/                    # Supabase browser client, utils
│  └─ hooks/                  # UI integration hooks; no always-running world simulation
├─ tests/                     # vitest specs
└─ .github/workflows/ci.yml
```

## 3. Core types (sketch; finalize in Phase 2)
```ts
type Stats = {
  moneyCents: number;
  physicalHealth: number; mentalWellbeing: number; mood: number;
  energy: number; fatigue: number; sleepDebtMinutes: number;
  stress: number; burnout: number; confidence: number;
  reputation: number; discipline: number;
};

interface GameState {
  version: number; seed: number;
  time: { day: number; minuteOfDay: number; minutesRemaining: number; ageYears: number; personalCalendarVersion: number };
  sleep: { lastSleepMinutes: number; lastSleepQuality: number; sleepLog: SleepRecord[] };
  conditions: Record<string, ActiveCondition>;
  player: { name: string; careerId: string; tier: 0|1|2|3|4|5; stats: Stats;
            skills: Record<string, number>; flags: Record<string, boolean | number> };
  careers: Record<string, CareerProgress>;     // supports pivots and resuming
  path: { completed: string[]; inProgress: string[]; available: string[] };
  assets: { items: string[]; songs: Song[]; cars: Car[]; housingId: string };
  relationships: Record<string, Relationship>;
  hustles: { racing?: RacingState; fighting?: FightingState; [k: string]: unknown };
  activeActions: { actionId: string; startMinuteOfDay: number; durationMinutes: number; reserved: boolean }[];
  cooldowns: Record<string, number>;
  proofWall: { nodeId: string; t: number; note: string }[];
  log: { gameDay: number; gameMinute: number; realTimestamp?: number; text: string }[];
  legacy: { generation: number; points: number };
  meta: { createdAtUtc: string; lastSavedAtUtc: string; schemaVersion: number; contentVersion: number };
}
interface Song { id: string; title: string; quality: number; genre: string; status: 'draft'|'demo'|'recorded'|'released'; streams: number }
interface Relationship { npcId: string; affinity: number; trust: number; status: string; memory: string[] }
```

## 4. Data flow
UI event → store action → pure engine command → validated state transition → UI re-renders.
The game is day-based: each personal day is exactly 1,440 minutes including sleep. Player actions consume in-game minutes and the engine advances the personal calendar only through an explicit, validated end-of-day transition. Do not run a continuous 10-times-per-second world simulation. Real-world timestamps are used only for save metadata, synchronization and explicitly bounded offline-world catch-up.
Path completion: after each authoritative state transition, `engine.path.evaluate(state)` refreshes node statuses and readiness.

## 5. Persistence
- Early phases: local-first saves using Zustand persist and versioned browser storage. The game must remain playable without an account or network connection.
- Phase 10: Supabase Free for PostgreSQL, Auth and cloud saves. Use owner-scoped Row Level Security (RLS), versioned save records and conflict detection.
- Keep authoritative economic/progression records separate from a client-submitted save snapshot. Use narrowly scoped PostgreSQL RPC functions/transactions with server-side validation and RLS for valuable state changes. Never expose a Supabase service-role key in browser code.
- Supabase Free currently includes 500 MB database storage, 1 GB file storage, 5 GB egress and 50,000 monthly active users; free projects can pause after a week of low activity and do not include automatic backups. Treat quotas and provider terms as changeable; keep exportable local backups and explain possible pause/restore behaviour to the owner.
- Do not require a paid always-on server for the core daily simulation. Do not rely on scheduled server jobs for the player's personal day progression.

## 6. Zero-cost deployment architecture

The owner requires a strict $0 monthly infrastructure budget and does not want to add a payment card. The initial deployment target is **Firebase Hosting (Spark) + Supabase Free + Cloudflare Workers Free + GitHub Free**.

### Frontend hosting
- Deploy the Next.js application as a static export to Firebase Hosting on the no-cost Spark plan.
- Configure Next.js with `output: "export"`; the build output directory is `out/`.
- Firebase Hosting serves the static `out/` directory. Use Firebase CLI for the first deployment; GitHub Actions can automate deployment later using a restricted deployment credential.
- Use the free `*.web.app` or `*.firebaseapp.com` hostname initially. Do not purchase a domain or add paid DNS, email, analytics, image or storage products.
- Firebase Spark does not require payment information for no-cost products. Firebase Hosting currently includes up to 10 GB of stored hosting content and 10 GB/month of data transfer; on Spark, exceeding the no-cost quota disables further hosting until the quota resets rather than automatically billing an overage.

### Static-export constraints
- No Next.js Server Actions, runtime Route Handlers, middleware, request-time SSR, ISR, or server-only secrets in the initial Pages deployment.
- Use client-side game interactions and Supabase browser APIs protected by RLS. Any route or feature that requires server execution must be designed as an explicitly reviewed future addition, not silently introduced into the static build.
- Use `next/image` only with a compatible static configuration (for example, `images.unoptimized: true`) unless an approved free image service is separately documented.
- Validate every dynamic route and deep-link fallback during the deployment proof-of-concept.

### Backend and trusted operations
- Keep Supabase Free for PostgreSQL, Auth and cloud saves. A public/publishable key may be used in the browser only with correct RLS; never expose the service-role key.
- Put critical transactions behind validated database functions/RPCs and restrictive grants/RLS. Do not trust browser-submitted balances, rewards, inventory, day transitions or leaderboard scores.
- Keep the simulation engine pure TypeScript and local-first. The client may calculate previews, but database functions validate persistent high-value changes.
- No Firebase App Hosting/Blaze, Cloudflare Workers Paid plan, Vercel Pro, Supabase Pro, paid SMTP, paid AI API, or paid observability service is part of the initial architecture.

### No-billing guardrails
- Do not add a payment method or enable pay-as-you-go billing to any provider.
- If a dashboard requires a card, billing activation or paid trial to continue, stop and report the blocker; do not accept it on the owner's behalf.
- Do not upgrade automatically when a free quota is reached. Allow the relevant feature to pause/fail safely, reduce usage, or ask the owner for a new decision.
- Use manual database exports and version-controlled migration files because Supabase Free does not include automatic backups.
- Review provider quotas and terms before launch; free-tier limits can change. The no-cost target is a design constraint, not a guarantee of unlimited uptime or capacity.

See `DEPLOYMENT.md` for the deployment runbook and current provider limits.

## 7. Scenes, events and mini-games
Full design in `MINIGAMES.md`; event lifecycle and dual 344-record catalogues in `EVENTS.md` and `../src/content/event_catalog.json`. Architecture rules:
- The **engine** computes readiness, picks scenes, derives mini-game parameters, and resolves outcomes (`engine/readiness.ts`, `engine/scenes.ts`). The **UI** mini-game component only reports a `performance` score (0 to 1).
- Each mini-game is a lazy-loaded React component under `components/minigames/<type>/` that follows the `MiniGameProps` contract (params, assists, seed, onComplete, onSkip).
- Mini-games are deterministic from a seed and expose a headless bot mode for balance tests.
- Scenes are typed data (`SceneDef`), never hard-coded in components.
- Start with DOM/CSS/Canvas timing games; consider Phaser/PixiJS only for heavy cases like racing.

## 8. Testing
- Vitest for engine; seeded RNG for determinism.
- **Bot simulations:** scripted bots play N in-game days for balance and invariant checks (no NaN, no negative energy, no unreachable nodes, every node completable).
- **Path validator:** test that every Path Line node is reachable and requirements are satisfiable.
- Playwright e2e for the main loop (Phase 13).

## 9. Conventions
- TypeScript strict. Named exports. Content IDs kebab-case.
- Commit format: `phase-N: description`.

## 10. Archetypes and content packs (important)
- The engine implements **archetypes** (see `CONTENT_CATALOG.md` Section 1) once. A career or hustle is a **pack** (typed data) that declares which archetypes it uses and supplies skills, actions, items, NPCs, events, and Path Line nodes.
- Adding a career or hustle must require **no engine changes** unless a new archetype is genuinely needed (then add it to the catalog and log a decision).
- `registry.ts` loads packs; a validator checks every pack on build (tier names present, path reachable, requirements satisfiable, IDs unique, pivots reference existing packs).
- Core types to add in Phase 2: `CareerPack`, `HustlePack`, `Archetype`, `PackRegistry`, `SceneDef`, `Readiness`, `MiniGameResult`.


## 11. Simulation, health, economy and persistence specifications

The following documents are authoritative detailed contracts: `SIMULATION_SPEC.md` (24-hour personal day, hybrid world and transition boundaries), `HEALTH_SYSTEM.md` (sleep, fatigue, health and burnout), `ECONOMY_SPEC.md` (USD cents and ledger), `WORLD_SYSTEMS.md` (NPCs, schedules and city), `PERSISTENCE_SPEC.md` (local/cloud saves and trust boundaries), `TESTING_STRATEGY.md`, `INFRASTRUCTURE.md`, `KEEP_ALIVE.md`, `DEPLOYMENT.md` and `ENVIRONMENT_SETUP.md`. Do not duplicate their rules in components.

## 12. Engine boundaries

The pure TypeScript engine owns all game rules and state transitions. Zustand owns UI-facing state and dispatches commands; it is not a second game engine. React components render state and collect input. Supabase validates trusted persistent operations. Cloudflare handles only infrastructure heartbeat. Firebase serves static assets. No service may advance the player's game clock except the engine's explicit day-transition command.


## Character and scene presentation boundary

The content layer supplies character appearance catalogues, clothing/gear definitions, NPC visual profiles, scene art references and contextual event content. The pure TypeScript engine owns appearance configuration validation, inventory ownership, equip-slot rules, event eligibility, readiness, outcomes and all state changes. The UI renders the selected avatar and scene, previews wardrobe changes locally, and submits explicit player actions; it must not decide item prices, grant ownership or resolve financial/progression consequences. Character appearance remains separate from skill and health attributes.


## 12. Character, event and economy modules

Planned domain boundaries should include `character` (appearance, avatar base, wardrobe), `scene` (event orchestration and interaction mode), `content` (event/minigame definitions), and `economy` (accounts, immutable ledger, assets, liabilities, businesses and simulated investments). The pure TypeScript engine owns validation and authoritative transitions. UI components render state and dispatch typed player actions; they must not calculate authoritative balances or award investment returns independently. Character asset selection is data-driven and versioned. Economy arithmetic uses integer cents or an explicitly safe large-integer representation.

The scene renderer is a responsive presentation layer: event content selects a scene composition and mechanic; the same underlying event resolution must work with touch, keyboard, accessibility controls and auto-resolve.


## Expanded event and mini-game content boundary

Keep event content data-driven and provenance-aware. The primary engine-oriented set lives in `src/content/event_catalog.json`; the supplemental authored set lives in `docs/data/expanded-event-catalog.json` until Phase 2 normalization. Both are validated against a shared registry of 26 mini-game IDs. Runtime event selection must use canonical IDs, eligibility and pacing rules; no event should be duplicated or loaded merely because it exists in a planning catalogue. Implement mini-games through seven shared family engines, with configuration per type.
