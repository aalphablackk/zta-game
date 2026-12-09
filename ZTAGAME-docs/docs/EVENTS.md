# ZTA Event & Scene Catalogue

> The primary machine-readable catalogue is `../src/content/event_catalog.json`; keep IDs stable. The supplemental authored set is maintained separately at `data/expanded-event-catalog.json` and documented in `EVENT_CATALOG_EXPANSION.md`.

**Status:** Documentation/content specification v1.0.  
**Primary engine-oriented catalogue:** 344 event patterns across 17 life domains.
**Supplemental authored catalogue:** 344 additional event entries across 21 domains, including 64 marked `core`, with approaches mapped across 26 mini-game types (`docs/EVENT_CATALOG_EXPANSION.md`, `docs/data/expanded-event-catalog.json`).
**Combined planning inventory:** 688 candidate records. This is a content-planning inventory, not a promise that all events ship at launch; semantic overlap must be reviewed before implementation.  
**Machine-readable source:** `../src/content/event_catalog.json`.  
**Related:** `MINIGAMES.md`, `SIMULATION_SPEC.md`, `WORLD_SYSTEMS.md`, `LIFE_SYSTEMS.md`, `CAREERS.md`, `CONTENT_CATALOG.md`.

## 1. Purpose and scope

ZTA should feel like a life being lived, not a menu of career tasks. Events create memorable, contextual moments across work, money, health, relationships, family, home, education, travel, community, digital life, leisure, competition and life transitions. They must reinforce the game's purpose: helping the player experience agency, capability, growth, empathy and confidence while respecting that a fulfilling life is broader than career status or wealth.

This catalogue contains **344 authored event concepts**. It is a broad initial content foundation, not a claim that every possible human event can be enumerated. The event framework must also support procedural combinations and future content packs without adding one-off engine logic.

## 2. Event-domain coverage

| Domain | Event concepts | Default mini-game family |
|---|---:|---|
| Career & workplace | 22 | MG-05 default (scene-specific overrides in JSON) |
| Creative work & public performance | 22 | MG-02 default (scene-specific overrides in JSON) |
| Business, money & trade | 22 | MG-08 default (scene-specific overrides in JSON) |
| Education, learning & qualification | 21 | MG-04 default (scene-specific overrides in JSON) |
| Friendship, romance & social life | 22 | MG-05 default (scene-specific overrides in JSON) |
| Family, caregiving & parenting | 21 | MG-12 default (scene-specific overrides in JSON) |
| Health, rest & wellbeing | 21 | MG-10 default (scene-specific overrides in JSON) |
| Home, housing & neighbourhood | 21 | MG-09 default (scene-specific overrides in JSON) |
| Travel, commuting & transport | 21 | MG-01 default (scene-specific overrides in JSON) |
| Community, volunteering & civic life | 21 | MG-12 default (scene-specific overrides in JSON) |
| Digital life, media & technology | 21 | MG-09 default (scene-specific overrides in JSON) |
| Sport, fitness & competition | 21 | MG-07 default (scene-specific overrides in JSON) |
| Unexpected disruption & personal safety | 21 | MG-11 default (scene-specific overrides in JSON) |
| Legal, paperwork & official processes | 12 | MG-05 default (scene-specific overrides in JSON) |
| Leisure, hobbies & culture | 20 | MG-03 default (scene-specific overrides in JSON) |
| Life milestones, change & legacy | 21 | MG-12 default (scene-specific overrides in JSON) |
| Everyday errands & small moments | 14 | MG-12 default (scene-specific overrides in JSON) |

The JSON is the canonical per-event source for IDs, triggers, mini-game mapping, safe options, outcome hooks, frequency rules and gentle variants. This Markdown file explains the rules and gives a human-readable index; avoid maintaining conflicting duplicate event data here.

## 3. Universal event lifecycle

1. **Eligibility:** evaluate current in-game state, location, day schedule, active career/hustle/education pack, NPC availability, relationship history, health, finances, inventory and world flags.
2. **Pacing:** apply per-event cooldowns, family diversity, no-repeat windows, maximum two interruptive scenes per in-game day by default, and a threat/opportunity balance. Non-interruptive notices do not consume scene slots.
3. **Relevance:** rank eligible events by authored priority, player context, unmet needs and narrative continuity. Randomness may break ties only through seeded RNG.
4. **Preview:** explain why the event is appearing and allow the player to open it now, defer it when safe, or dismiss it where appropriate. Critical safety/health alerts may remain visible but cannot hijack an unrelated mini-game.
5. **Readiness:** calculate transparent readiness from relevant skill, energy, health, sleep/fatigue, confidence, equipment, allies, preparation, context and accessibility modifiers.
6. **Approach:** present 2–4 distinct approaches, including a safe, non-punitive route. Never hide a materially safer choice behind a premium or scarce resource.
7. **Play or resolve:** run the mapped mini-game, choose a narrative option, or auto-resolve. The player can always skip real-time play.
8. **Resolution:** engine validates the result and applies bounded consequences atomically. UI cannot submit balances, rewards or progression as trusted facts.
9. **Lesson and continuity:** show a specific lesson, next step, relevant NPC response, world flag, Path Line update or Proof Wall entry.
10. **Persistence:** record event ID, seed, approach, result, state version, applied effects and idempotency key so retries/reloads cannot duplicate rewards or penalties.

## 4. Mini-game coverage

Every event in the primary engine-oriented catalogue maps to one of its twelve initial reusable mini-game types. The supplemental authored catalogue expands this registry to 26 types. A mapping indicates a suitable interaction pattern, not a mandatory use of reflex play. The player can always choose a safe alternative or auto-resolve. See `MINIGAMES.md` for full mechanics and accessibility contracts.

| ID | Mini-game | Best-fit event patterns |
|---|---|---|
| MG-01 | Tap Dodge | Navigating a crowded route, avoiding obstacles, getting to a safe place |
| MG-02 | Rhythm Timing | Music, dance, public performance, timing and crowd flow |
| MG-03 | Sweet-Spot Meter | Cooking, crafting, tuning, precision work and hobby challenges |
| MG-04 | Sequence Memory | Study, recipe steps, checklists, procedures and rehearsed sequences |
| MG-05 | Dialogue Duel | Negotiation, boundaries, interviews, conflict repair and client conversations |
| MG-06 | Lane Steering | Racing, driving, route control and vehicle handling |
| MG-07 | Swipe & Parry | Stylised sport, sparring, competitive timing and defensive play; never a harm tutorial |
| MG-08 | Rush Management | Service rushes, business queues, urgent workloads and prioritisation |
| MG-09 | Repair Puzzle | Equipment, home maintenance, technical troubleshooting and digital recovery |
| MG-10 | Hold & Release | Composure, breathing, precision under pressure and paced recovery |
| MG-11 | Spot & Pick | Observation, quality control, verification, clue spotting and situational awareness |
| MG-12 | Choice Scene | Values, family dilemmas, legacy, consent, fairness and decisions without reflex skill |

An event may sequence multiple existing mini-games only when the scene genuinely needs distinct phases (for example, triage then repair). Keep a sequence short and skippable; do not chain games merely to increase session length.

## 5. Outcomes and consequence rules

The standard outcome tiers remain Flawless (effective score ≥0.85), Success (≥0.60), Scraped by (≥0.35), and Setback (<0.35). A Setback is not a moral judgement and must not imply the player is incapable. Every outcome must:

- explain the most influential factors in plain language;
- give a specific, achievable next action;
- grant Insight XP for learning, even on a setback;
- cap losses and avoid irreversible destruction from one event;
- preserve access to free survival actions and a route back to stability;
- avoid forcing debt, injury, relationship break-up, job loss or death as a random single-event outcome;
- never punish the player for using accessibility assists, auto-resolve or Gentle content.

Long-term consequences may accumulate from repeated, contextual patterns (for example, repeated missed shifts with prior warnings), but must use transparent thresholds, warnings and recovery opportunities. High-stakes life outcomes require a clear player decision or a documented multi-step chain, not a hidden random roll.

## 6. Trigger taxonomy

Use deterministic condition evaluators for: action completion, scheduled calendar events, threshold crossings, location entry, NPC availability, relationship memory, career/hustle state, inventory/asset condition, deadline proximity, world incidents and life-stage transitions. Trigger evaluation must be pure and testable. Do not use real-world elapsed time to advance personal days.

A candidate event must pass all of these checks: valid state, not already resolved for this trigger instance, not on cooldown, not blocked by accessibility/content settings, no incompatible scene active, and pacing budget available. Use seeded random selection only after filtering eligible candidates.

## 7. Safe choices, accessibility and content tone

- Every event offers a safe option that is meaningful, not a fake button or humiliating penalty.
- Gentle mode swaps violence, intimidation and distress-heavy framing for non-violent equivalents while preserving the decision theme.
- Standard mode remains stylised and non-graphic. No gore, instructional harm, coercive romance or exploitative trauma.
- Players can pause, defer, skip or auto-resolve interruptive scenes, except that urgent state warnings may remain in the dashboard.
- Reflex challenges support touch, mouse, keyboard, reduced motion, high contrast, non-colour-only cues, audio-off, one-switch/assist modes and no-timer alternatives.
- Avoid sensory overload, flashing, punitive streaks, manipulative urgency and forced social disclosure.

## 8. Event diversity and personalisation

The pacing director should consider player-selected career interests, current life goals, NPC bonds, location, available time, financial stress, health, recent event families, prior choices and content-level preferences. Personalisation must not infer sensitive real-world attributes. The game may adapt to in-game preferences and state only.

A healthy default weekly mix should include opportunities, ordinary-life moments, social/relationship events, career/learning events, home/health events and occasional disruptions. Do not turn every low stat into a crisis. Ensure players can have quiet days and self-directed sessions.

## 9. New event definition of done

Every new event requires: unique ID; domain and tags; trigger conditions; eligibility and cooldown; narrative preview; 2–4 meaningful approaches; safe option; mini-game mapping or MG-12; readiness inputs; outcome tiers; bounded state effects; lesson/next step; follow-up flags; Gentle variant when needed; accessibility review; localization-ready text; deterministic tests; and a content review for purpose alignment.

## 10. Full event index

The following is the human-readable index of all 344 event concepts. `../src/content/event_catalog.json` remains the canonical machine-readable source for triggers, approaches, safe options, readiness inputs, outcomes and follow-up hooks. IDs are stable once referenced by saves; never reuse an ID. Deprecate by marking a definition inactive and preserving its history.

| ID | Domain | Event | Mini-game mapping |
|---|---|---|---|
| EV-001 | Career & workplace | An unexpected shift opens up | MG-05 — Dialogue Duel |
| EV-002 | Career & workplace | A colleague calls in sick | MG-05 — Dialogue Duel |
| EV-003 | Career & workplace | A supervisor offers a stretch assignment | MG-04 — Sequence Memory |
| EV-004 | Career & workplace | A customer disputes your work | MG-08 — Rush Management |
| EV-005 | Career & workplace | A deadline moves forward | MG-08 — Rush Management |
| EV-006 | Career & workplace | A team member needs urgent help | MG-07 — Swipe & Parry |
| EV-007 | Career & workplace | A client changes the brief | MG-05 — Dialogue Duel |
| EV-008 | Career & workplace | A performance review is approaching | MG-02 — Rhythm Timing |
| EV-009 | Career & workplace | A new manager changes expectations | MG-05 — Dialogue Duel |
| EV-010 | Career & workplace | A coworker takes credit for your idea | MG-05 — Dialogue Duel |
| EV-011 | Career & workplace | A valuable tool goes missing | MG-11 — Spot & Pick |
| EV-012 | Career & workplace | A workplace system goes down | MG-05 — Dialogue Duel |
| EV-013 | Career & workplace | A difficult customer arrives | MG-08 — Rush Management |
| EV-014 | Career & workplace | A mentor offers a trial task | MG-05 — Dialogue Duel |
| EV-015 | Career & workplace | A promising vacancy appears | MG-05 — Dialogue Duel |
| EV-016 | Career & workplace | A contract is at risk | MG-05 — Dialogue Duel |
| EV-017 | Career & workplace | A team project stalls | MG-04 — Sequence Memory |
| EV-018 | Career & workplace | A workplace rumour spreads | MG-05 — Dialogue Duel |
| EV-019 | Career & workplace | A safety inspection is announced | MG-08 — Rush Management |
| EV-020 | Career & workplace | A new responsibility is offered | MG-05 — Dialogue Duel |
| EV-021 | Career & workplace | A mistake is discovered before delivery | MG-05 — Dialogue Duel |
| EV-022 | Career & workplace | A client praises your work | MG-05 — Dialogue Duel |
| EV-023 | Creative work & public performance | Your first open-mic slot is moved earlier | MG-02 — Rhythm Timing |
| EV-024 | Creative work & public performance | A key performer cancels | MG-02 — Rhythm Timing |
| EV-025 | Creative work & public performance | A crowd is larger than expected | MG-02 — Rhythm Timing |
| EV-026 | Creative work & public performance | A microphone fails mid-performance | MG-02 — Rhythm Timing |
| EV-027 | Creative work & public performance | A critic arrives unexpectedly | MG-02 — Rhythm Timing |
| EV-028 | Creative work & public performance | A collaborator disagrees about the direction | MG-04 — Sequence Memory |
| EV-029 | Creative work & public performance | A creative block interrupts a project | MG-04 — Sequence Memory |
| EV-030 | Creative work & public performance | A fan requests an unusual song | MG-02 — Rhythm Timing |
| EV-031 | Creative work & public performance | A producer offers studio time | MG-02 — Rhythm Timing |
| EV-032 | Creative work & public performance | A venue asks for an encore | MG-02 — Rhythm Timing |
| EV-033 | Creative work & public performance | A livestream chat turns hostile | MG-02 — Rhythm Timing |
| EV-034 | Creative work & public performance | A song draft gets unexpectedly shared | MG-02 — Rhythm Timing |
| EV-035 | Creative work & public performance | A rival releases similar work | MG-02 — Rhythm Timing |
| EV-036 | Creative work & public performance | A showcase judge asks a difficult question | MG-02 — Rhythm Timing |
| EV-037 | Creative work & public performance | A last-minute costume or prop fails | MG-02 — Rhythm Timing |
| EV-038 | Creative work & public performance | A recording session runs behind | MG-02 — Rhythm Timing |
| EV-039 | Creative work & public performance | A street audience starts gathering | MG-02 — Rhythm Timing |
| EV-040 | Creative work & public performance | A sponsor requests a brand change | MG-02 — Rhythm Timing |
| EV-041 | Creative work & public performance | A creative work receives mixed reviews | MG-05 — Dialogue Duel |
| EV-042 | Creative work & public performance | A festival slot becomes available | MG-04 — Sequence Memory |
| EV-043 | Creative work & public performance | A rehearsal space is double-booked | MG-02 — Rhythm Timing |
| EV-044 | Creative work & public performance | A fan asks for a private collaboration | MG-04 — Sequence Memory |
| EV-045 | Business, money & trade | A supplier raises prices | MG-08 — Rush Management |
| EV-046 | Business, money & trade | A customer requests a refund | MG-08 — Rush Management |
| EV-047 | Business, money & trade | A bulk order arrives unexpectedly | MG-08 — Rush Management |
| EV-048 | Business, money & trade | A payment is delayed | MG-08 — Rush Management |
| EV-049 | Business, money & trade | A cash-flow gap appears | MG-08 — Rush Management |
| EV-050 | Business, money & trade | A competitor opens nearby | MG-07 — Swipe & Parry |
| EV-051 | Business, money & trade | A promising partnership is proposed | MG-08 — Rush Management |
| EV-052 | Business, money & trade | A piece of equipment breaks | MG-08 — Rush Management |
| EV-053 | Business, money & trade | A product batch fails inspection | MG-08 — Rush Management |
| EV-054 | Business, money & trade | A customer offers a large order | MG-08 — Rush Management |
| EV-055 | Business, money & trade | A lender requests updated records | MG-09 — Repair Puzzle |
| EV-056 | Business, money & trade | A market price shifts sharply | MG-08 — Rush Management |
| EV-057 | Business, money & trade | A staff member requests a raise | MG-08 — Rush Management |
| EV-058 | Business, money & trade | A shop receives a surprise inspection | MG-08 — Rush Management |
| EV-059 | Business, money & trade | A delivery arrives incomplete | MG-08 — Rush Management |
| EV-060 | Business, money & trade | A new location becomes available | MG-04 — Sequence Memory |
| EV-061 | Business, money & trade | A customer disputes an invoice | MG-08 — Rush Management |
| EV-062 | Business, money & trade | A seasonal rush begins | MG-08 — Rush Management |
| EV-063 | Business, money & trade | A business partner wants to exit | MG-01 — Tap Dodge |
| EV-064 | Business, money & trade | A useful asset can be purchased | MG-08 — Rush Management |
| EV-065 | Business, money & trade | A tax or fee notice arrives | MG-11 — Spot & Pick |
| EV-066 | Business, money & trade | A product receives a viral review | MG-05 — Dialogue Duel |
| EV-067 | Education, learning & qualification | An important exam is rescheduled | MG-04 — Sequence Memory |
| EV-068 | Education, learning & qualification | A scholarship interview is offered | MG-05 — Dialogue Duel |
| EV-069 | Education, learning & qualification | A group assignment falls behind | MG-04 — Sequence Memory |
| EV-070 | Education, learning & qualification | A lecturer challenges your project | MG-04 — Sequence Memory |
| EV-071 | Education, learning & qualification | A practical assessment begins | MG-04 — Sequence Memory |
| EV-072 | Education, learning & qualification | A course fee deadline approaches | MG-08 — Rush Management |
| EV-073 | Education, learning & qualification | A study partner asks for help | MG-04 — Sequence Memory |
| EV-074 | Education, learning & qualification | A certification requires a retake | MG-04 — Sequence Memory |
| EV-075 | Education, learning & qualification | A research result contradicts your hypothesis | MG-04 — Sequence Memory |
| EV-076 | Education, learning & qualification | A lab instrument stops working | MG-04 — Sequence Memory |
| EV-077 | Education, learning & qualification | A placement opportunity opens | MG-04 — Sequence Memory |
| EV-078 | Education, learning & qualification | A presentation slot is moved forward | MG-04 — Sequence Memory |
| EV-079 | Education, learning & qualification | A mentor reviews your portfolio | MG-05 — Dialogue Duel |
| EV-080 | Education, learning & qualification | A required book is unavailable | MG-04 — Sequence Memory |
| EV-081 | Education, learning & qualification | A classmate shares an answer key | MG-04 — Sequence Memory |
| EV-082 | Education, learning & qualification | A project needs an ethical review | MG-04 — Sequence Memory |
| EV-083 | Education, learning & qualification | An apprenticeship task proves difficult | MG-04 — Sequence Memory |
| EV-084 | Education, learning & qualification | A reference letter is requested | MG-04 — Sequence Memory |
| EV-085 | Education, learning & qualification | A competition invites your prototype | MG-04 — Sequence Memory |
| EV-086 | Education, learning & qualification | A course conflicts with a work shift | MG-04 — Sequence Memory |
| EV-087 | Education, learning & qualification | A final project needs a public demo | MG-04 — Sequence Memory |
| EV-088 | Friendship, romance & social life | A friend feels overlooked | MG-05 — Dialogue Duel |
| EV-089 | Friendship, romance & social life | A long-awaited invitation arrives | MG-05 — Dialogue Duel |
| EV-090 | Friendship, romance & social life | A date is running late | MG-05 — Dialogue Duel |
| EV-091 | Friendship, romance & social life | A misunderstanding spreads through a group chat | MG-05 — Dialogue Duel |
| EV-092 | Friendship, romance & social life | A friend asks you to keep a secret | MG-05 — Dialogue Duel |
| EV-093 | Friendship, romance & social life | A neighbour wants to become friends | MG-05 — Dialogue Duel |
| EV-094 | Friendship, romance & social life | A former friend reaches out | MG-05 — Dialogue Duel |
| EV-095 | Friendship, romance & social life | A partner needs support during a hard week | MG-05 — Dialogue Duel |
| EV-096 | Friendship, romance & social life | A boundary needs to be communicated | MG-05 — Dialogue Duel |
| EV-097 | Friendship, romance & social life | A celebration clashes with your work | MG-05 — Dialogue Duel |
| EV-098 | Friendship, romance & social life | A friend asks to borrow money | MG-05 — Dialogue Duel |
| EV-099 | Friendship, romance & social life | A group plans a trip you cannot afford | MG-01 — Tap Dodge |
| EV-100 | Friendship, romance & social life | A social gathering becomes awkward | MG-05 — Dialogue Duel |
| EV-101 | Friendship, romance & social life | A mentor introduces you to someone | MG-05 — Dialogue Duel |
| EV-102 | Friendship, romance & social life | A friend celebrates a major win | MG-05 — Dialogue Duel |
| EV-103 | Friendship, romance & social life | A disagreement needs repair | MG-09 — Repair Puzzle |
| EV-104 | Friendship, romance & social life | Someone misreads your intentions | MG-05 — Dialogue Duel |
| EV-105 | Friendship, romance & social life | A new relationship moves too quickly | MG-05 — Dialogue Duel |
| EV-106 | Friendship, romance & social life | A friend needs help moving | MG-05 — Dialogue Duel |
| EV-107 | Friendship, romance & social life | A community member feels excluded | MG-05 — Dialogue Duel |
| EV-108 | Friendship, romance & social life | An apology is owed | MG-05 — Dialogue Duel |
| EV-109 | Friendship, romance & social life | A trusted person breaks a promise | MG-05 — Dialogue Duel |
| EV-110 | Family, caregiving & parenting | A family member needs a lift | MG-12 — Choice Scene |
| EV-111 | Family, caregiving & parenting | A sibling asks for career advice | MG-12 — Choice Scene |
| EV-112 | Family, caregiving & parenting | A parent needs help with an appointment | MG-10 — Hold & Release |
| EV-113 | Family, caregiving & parenting | A family celebration needs planning | MG-12 — Choice Scene |
| EV-114 | Family, caregiving & parenting | A child has a difficult school day | MG-12 — Choice Scene |
| EV-115 | Family, caregiving & parenting | A childcare plan falls through | MG-12 — Choice Scene |
| EV-116 | Family, caregiving & parenting | A relative asks for emergency support | MG-12 — Choice Scene |
| EV-117 | Family, caregiving & parenting | A family recipe becomes a bonding moment | MG-03 — Sweet-Spot Meter |
| EV-118 | Family, caregiving & parenting | A teenager asks for more independence | MG-12 — Choice Scene |
| EV-119 | Family, caregiving & parenting | A family disagreement resurfaces | MG-05 — Dialogue Duel |
| EV-120 | Family, caregiving & parenting | A loved one needs help with paperwork | MG-12 — Choice Scene |
| EV-121 | Family, caregiving & parenting | A school meeting is scheduled | MG-12 — Choice Scene |
| EV-122 | Family, caregiving & parenting | A family member is moving home | MG-12 — Choice Scene |
| EV-123 | Family, caregiving & parenting | A new baby changes the household routine | MG-12 — Choice Scene |
| EV-124 | Family, caregiving & parenting | An elder shares an important story | MG-12 — Choice Scene |
| EV-125 | Family, caregiving & parenting | A family budget needs revisiting | MG-12 — Choice Scene |
| EV-126 | Family, caregiving & parenting | A child wants to join an activity | MG-12 — Choice Scene |
| EV-127 | Family, caregiving & parenting | A relative feels left out | MG-12 — Choice Scene |
| EV-128 | Family, caregiving & parenting | A family member needs a quiet check-in | MG-12 — Choice Scene |
| EV-129 | Family, caregiving & parenting | A shared responsibility is being neglected | MG-12 — Choice Scene |
| EV-130 | Family, caregiving & parenting | A family keepsake is misplaced | MG-12 — Choice Scene |
| EV-131 | Health, rest & wellbeing | You wake up unusually exhausted | MG-10 — Hold & Release |
| EV-132 | Health, rest & wellbeing | A minor injury interrupts training | MG-01 — Tap Dodge |
| EV-133 | Health, rest & wellbeing | A routine check-up is due | MG-10 — Hold & Release |
| EV-134 | Health, rest & wellbeing | Stress builds before a major event | MG-10 — Hold & Release |
| EV-135 | Health, rest & wellbeing | A meal plan runs out of supplies | MG-03 — Sweet-Spot Meter |
| EV-136 | Health, rest & wellbeing | You notice early signs of burnout | MG-10 — Hold & Release |
| EV-137 | Health, rest & wellbeing | A friend invites you on a walk | MG-10 — Hold & Release |
| EV-138 | Health, rest & wellbeing | A sleep routine is disrupted | MG-10 — Hold & Release |
| EV-139 | Health, rest & wellbeing | A persistent symptom needs attention | MG-10 — Hold & Release |
| EV-140 | Health, rest & wellbeing | A recovery session is available | MG-04 — Sequence Memory |
| EV-141 | Health, rest & wellbeing | You feel overwhelmed by competing tasks | MG-10 — Hold & Release |
| EV-142 | Health, rest & wellbeing | A health appointment conflicts with work | MG-10 — Hold & Release |
| EV-143 | Health, rest & wellbeing | A heatwave makes outdoor work harder | MG-10 — Hold & Release |
| EV-144 | Health, rest & wellbeing | A training plan needs adjustment | MG-01 — Tap Dodge |
| EV-145 | Health, rest & wellbeing | A medication reminder is missed | MG-10 — Hold & Release |
| EV-146 | Health, rest & wellbeing | A mental reset day is needed | MG-10 — Hold & Release |
| EV-147 | Health, rest & wellbeing | A nutritious meal is available to prepare | MG-03 — Sweet-Spot Meter |
| EV-148 | Health, rest & wellbeing | A minor illness spreads at home | MG-10 — Hold & Release |
| EV-149 | Health, rest & wellbeing | A support group meets nearby | MG-10 — Hold & Release |
| EV-150 | Health, rest & wellbeing | A personal best tempts you to overtrain | MG-01 — Tap Dodge |
| EV-151 | Health, rest & wellbeing | A long shift leaves you depleted | MG-10 — Hold & Release |
| EV-152 | Home, housing & neighbourhood | The rent payment is due | MG-09 — Repair Puzzle |
| EV-153 | Home, housing & neighbourhood | A landlord schedules an inspection | MG-08 — Rush Management |
| EV-154 | Home, housing & neighbourhood | A water leak appears overnight | MG-09 — Repair Puzzle |
| EV-155 | Home, housing & neighbourhood | The power goes out during dinner | MG-09 — Repair Puzzle |
| EV-156 | Home, housing & neighbourhood | A neighbour reports loud noise | MG-09 — Repair Puzzle |
| EV-157 | Home, housing & neighbourhood | A repair quote is higher than expected | MG-09 — Repair Puzzle |
| EV-158 | Home, housing & neighbourhood | A roommate leaves shared chores undone | MG-09 — Repair Puzzle |
| EV-159 | Home, housing & neighbourhood | A new apartment becomes available | MG-04 — Sequence Memory |
| EV-160 | Home, housing & neighbourhood | A package is delivered to the wrong door | MG-11 — Spot & Pick |
| EV-161 | Home, housing & neighbourhood | A smoke alarm needs attention | MG-09 — Repair Puzzle |
| EV-162 | Home, housing & neighbourhood | A household appliance stops working | MG-09 — Repair Puzzle |
| EV-163 | Home, housing & neighbourhood | A community clean-up is announced | MG-09 — Repair Puzzle |
| EV-164 | Home, housing & neighbourhood | A roof leak appears during rain | MG-09 — Repair Puzzle |
| EV-165 | Home, housing & neighbourhood | A deposit dispute needs resolution | MG-05 — Dialogue Duel |
| EV-166 | Home, housing & neighbourhood | A moving day becomes complicated | MG-09 — Repair Puzzle |
| EV-167 | Home, housing & neighbourhood | A neighbour asks for help with a repair | MG-09 — Repair Puzzle |
| EV-168 | Home, housing & neighbourhood | A home safety check reveals a hazard | MG-09 — Repair Puzzle |
| EV-169 | Home, housing & neighbourhood | A shared utility bill is disputed | MG-05 — Dialogue Duel |
| EV-170 | Home, housing & neighbourhood | A building access issue occurs | MG-09 — Repair Puzzle |
| EV-171 | Home, housing & neighbourhood | A storage space needs reorganising | MG-09 — Repair Puzzle |
| EV-172 | Home, housing & neighbourhood | A noisy renovation disrupts rest | MG-10 — Hold & Release |
| EV-173 | Travel, commuting & transport | You miss the last bus | MG-01 — Tap Dodge |
| EV-174 | Travel, commuting & transport | A train service is delayed | MG-01 — Tap Dodge |
| EV-175 | Travel, commuting & transport | A rideshare cancels at pickup | MG-01 — Tap Dodge |
| EV-176 | Travel, commuting & transport | A bicycle tyre goes flat | MG-01 — Tap Dodge |
| EV-177 | Travel, commuting & transport | A road closure changes your route | MG-01 — Tap Dodge |
| EV-178 | Travel, commuting & transport | A vehicle warning light appears | MG-06 — Lane Steering |
| EV-179 | Travel, commuting & transport | A travel booking has the wrong date | MG-01 — Tap Dodge |
| EV-180 | Travel, commuting & transport | A friend needs a safe ride home | MG-01 — Tap Dodge |
| EV-181 | Travel, commuting & transport | A delivery route becomes congested | MG-01 — Tap Dodge |
| EV-182 | Travel, commuting & transport | A storm disrupts your commute | MG-01 — Tap Dodge |
| EV-183 | Travel, commuting & transport | A station is unusually crowded | MG-02 — Rhythm Timing |
| EV-184 | Travel, commuting & transport | A travel companion loses a ticket | MG-01 — Tap Dodge |
| EV-185 | Travel, commuting & transport | A rental vehicle has a fault | MG-06 — Lane Steering |
| EV-186 | Travel, commuting & transport | A ferry or flight is delayed | MG-01 — Tap Dodge |
| EV-187 | Travel, commuting & transport | A shortcut passes through an unfamiliar area | MG-01 — Tap Dodge |
| EV-188 | Travel, commuting & transport | A parking space dispute begins | MG-01 — Tap Dodge |
| EV-189 | Travel, commuting & transport | A navigation app loses signal | MG-01 — Tap Dodge |
| EV-190 | Travel, commuting & transport | A long trip needs a rest stop | MG-01 — Tap Dodge |
| EV-191 | Travel, commuting & transport | A public transport card is empty | MG-07 — Swipe & Parry |
| EV-192 | Travel, commuting & transport | A luggage item goes missing | MG-11 — Spot & Pick |
| EV-193 | Travel, commuting & transport | A journey is cheaper if shared | MG-01 — Tap Dodge |
| EV-194 | Community, volunteering & civic life | A neighbourhood event needs volunteers | MG-12 — Choice Scene |
| EV-195 | Community, volunteering & civic life | A local group asks for a spokesperson | MG-12 — Choice Scene |
| EV-196 | Community, volunteering & civic life | A community garden needs urgent watering | MG-12 — Choice Scene |
| EV-197 | Community, volunteering & civic life | A public meeting becomes heated | MG-12 — Choice Scene |
| EV-198 | Community, volunteering & civic life | A charity drive lacks supplies | MG-12 — Choice Scene |
| EV-199 | Community, volunteering & civic life | A local youth team needs a coach | MG-07 — Swipe & Parry |
| EV-200 | Community, volunteering & civic life | A neighbour reports a safety concern | MG-12 — Choice Scene |
| EV-201 | Community, volunteering & civic life | A festival organiser needs a performer | MG-02 — Rhythm Timing |
| EV-202 | Community, volunteering & civic life | A community project loses funding | MG-04 — Sequence Memory |
| EV-203 | Community, volunteering & civic life | A volunteer shift is understaffed | MG-08 — Rush Management |
| EV-204 | Community, volunteering & civic life | A local business sponsors an event | MG-01 — Tap Dodge |
| EV-205 | Community, volunteering & civic life | A public space needs cleaning | MG-12 — Choice Scene |
| EV-206 | Community, volunteering & civic life | A resident asks for help navigating services | MG-12 — Choice Scene |
| EV-207 | Community, volunteering & civic life | A community notice contains an error | MG-11 — Spot & Pick |
| EV-208 | Community, volunteering & civic life | A local debate needs fact-checking | MG-12 — Choice Scene |
| EV-209 | Community, volunteering & civic life | A cultural celebration invites participation | MG-12 — Choice Scene |
| EV-210 | Community, volunteering & civic life | A donation must be distributed fairly | MG-12 — Choice Scene |
| EV-211 | Community, volunteering & civic life | A community conflict needs mediation | MG-12 — Choice Scene |
| EV-212 | Community, volunteering & civic life | A local club needs a treasurer | MG-12 — Choice Scene |
| EV-213 | Community, volunteering & civic life | A public artwork is damaged | MG-12 — Choice Scene |
| EV-214 | Community, volunteering & civic life | A neighbourhood skill-share is organised | MG-12 — Choice Scene |
| EV-215 | Digital life, media & technology | Your device freezes before a deadline | MG-09 — Repair Puzzle |
| EV-216 | Digital life, media & technology | A password reset email looks suspicious | MG-11 — Spot & Pick |
| EV-217 | Digital life, media & technology | A post receives unexpected attention | MG-09 — Repair Puzzle |
| EV-218 | Digital life, media & technology | A private message is shared without consent | MG-09 — Repair Puzzle |
| EV-219 | Digital life, media & technology | A project file becomes corrupted | MG-09 — Repair Puzzle |
| EV-220 | Digital life, media & technology | A livestream connection drops | MG-09 — Repair Puzzle |
| EV-221 | Digital life, media & technology | A client reports a security concern | MG-09 — Repair Puzzle |
| EV-222 | Digital life, media & technology | A social platform changes its format | MG-09 — Repair Puzzle |
| EV-223 | Digital life, media & technology | A fake account impersonates you | MG-11 — Spot & Pick |
| EV-224 | Digital life, media & technology | A device storage warning appears | MG-09 — Repair Puzzle |
| EV-225 | Digital life, media & technology | A website form stops working | MG-09 — Repair Puzzle |
| EV-226 | Digital life, media & technology | A suspicious link arrives from a friend | MG-11 — Spot & Pick |
| EV-227 | Digital life, media & technology | A portfolio needs an accessibility pass | MG-09 — Repair Puzzle |
| EV-228 | Digital life, media & technology | A video export fails near completion | MG-09 — Repair Puzzle |
| EV-229 | Digital life, media & technology | An online review contains misinformation | MG-05 — Dialogue Duel |
| EV-230 | Digital life, media & technology | A backup is older than expected | MG-09 — Repair Puzzle |
| EV-231 | Digital life, media & technology | A digital payment is pending | MG-09 — Repair Puzzle |
| EV-232 | Digital life, media & technology | A creator collaboration goes live | MG-04 — Sequence Memory |
| EV-233 | Digital life, media & technology | A community moderator requests help | MG-09 — Repair Puzzle |
| EV-234 | Digital life, media & technology | A public post needs a correction | MG-09 — Repair Puzzle |
| EV-235 | Digital life, media & technology | A software update changes your workflow | MG-09 — Repair Puzzle |
| EV-236 | Sport, fitness & competition | A race starts earlier than planned | MG-06 — Lane Steering |
| EV-237 | Sport, fitness & competition | A wet track changes the racing line | MG-06 — Lane Steering |
| EV-238 | Sport, fitness & competition | A co-driver calls a route adjustment | MG-06 — Lane Steering |
| EV-239 | Sport, fitness & competition | A qualifying lap begins early | MG-06 — Lane Steering |
| EV-240 | Sport, fitness & competition | A pit crew signals an unexpected stop | MG-06 — Lane Steering |
| EV-241 | Sport, fitness & competition | A vehicle handling test opens | MG-06 — Lane Steering |
| EV-242 | Sport, fitness & competition | A venue surface becomes slippery | MG-07 — Swipe & Parry |
| EV-243 | Sport, fitness & competition | A licensed track-day slot becomes available | MG-06 — Lane Steering |
| EV-244 | Sport, fitness & competition | A rally checkpoint is missed | MG-06 — Lane Steering |
| EV-245 | Sport, fitness & competition | A tyre pressure warning appears before a race | MG-06 — Lane Steering |
| EV-246 | Sport, fitness & competition | A recovery window is shorter than expected | MG-10 — Hold & Release |
| EV-247 | Sport, fitness & competition | A piece of sports gear fails | MG-07 — Swipe & Parry |
| EV-248 | Sport, fitness & competition | A team strategy must change mid-match | MG-07 — Swipe & Parry |
| EV-249 | Sport, fitness & competition | A judging decision is disputed | MG-05 — Dialogue Duel |
| EV-250 | Sport, fitness & competition | A qualifying round is unexpectedly tough | MG-07 — Swipe & Parry |
| EV-251 | Sport, fitness & competition | A new personal best is within reach | MG-07 — Swipe & Parry |
| EV-252 | Sport, fitness & competition | A rival asks to train together | MG-01 — Tap Dodge |
| EV-253 | Sport, fitness & competition | A match is interrupted by weather | MG-07 — Swipe & Parry |
| EV-254 | Sport, fitness & competition | A team captain needs your support | MG-07 — Swipe & Parry |
| EV-255 | Sport, fitness & competition | A final round tests your composure | MG-07 — Swipe & Parry |
| EV-256 | Sport, fitness & competition | A sportsmanship choice affects your reputation | MG-07 — Swipe & Parry |
| EV-257 | Unexpected disruption & personal safety | A stranger demands your belongings | MG-11 — Spot & Pick |
| EV-258 | Unexpected disruption & personal safety | You notice smoke in a public building | MG-09 — Repair Puzzle |
| EV-259 | Unexpected disruption & personal safety | A person collapses nearby | MG-11 — Spot & Pick |
| EV-260 | Unexpected disruption & personal safety | A small kitchen fire starts | MG-09 — Repair Puzzle |
| EV-261 | Unexpected disruption & personal safety | A crowd begins to panic | MG-02 — Rhythm Timing |
| EV-262 | Unexpected disruption & personal safety | A storm warning arrives | MG-11 — Spot & Pick |
| EV-263 | Unexpected disruption & personal safety | A child becomes separated from their guardian | MG-11 — Spot & Pick |
| EV-264 | Unexpected disruption & personal safety | A streetlight fails on your route | MG-01 — Tap Dodge |
| EV-265 | Unexpected disruption & personal safety | A minor collision blocks the road | MG-11 — Spot & Pick |
| EV-266 | Unexpected disruption & personal safety | A shop alarm sounds unexpectedly | MG-09 — Repair Puzzle |
| EV-267 | Unexpected disruption & personal safety | A suspicious package is reported | MG-11 — Spot & Pick |
| EV-268 | Unexpected disruption & personal safety | A power outage affects essential services | MG-09 — Repair Puzzle |
| EV-269 | Unexpected disruption & personal safety | A friend is stranded after dark | MG-11 — Spot & Pick |
| EV-270 | Unexpected disruption & personal safety | A water pipe bursts in a public place | MG-09 — Repair Puzzle |
| EV-271 | Unexpected disruption & personal safety | A nearby event is evacuated | MG-11 — Spot & Pick |
| EV-272 | Unexpected disruption & personal safety | A person is being harassed in public | MG-11 — Spot & Pick |
| EV-273 | Unexpected disruption & personal safety | A severe weather shelter opens | MG-11 — Spot & Pick |
| EV-274 | Unexpected disruption & personal safety | A first-aid kit is needed | MG-11 — Spot & Pick |
| EV-275 | Unexpected disruption & personal safety | A building exit becomes obstructed | MG-11 — Spot & Pick |
| EV-276 | Unexpected disruption & personal safety | A local alert changes travel plans | MG-01 — Tap Dodge |
| EV-277 | Unexpected disruption & personal safety | A lost person asks for directions | MG-11 — Spot & Pick |
| EV-278 | Legal, paperwork & official processes | An official form is returned for correction | MG-05 — Dialogue Duel |
| EV-279 | Legal, paperwork & official processes | A contract clause needs clarification | MG-05 — Dialogue Duel |
| EV-280 | Legal, paperwork & official processes | An identity document is close to expiry | MG-05 — Dialogue Duel |
| EV-281 | Legal, paperwork & official processes | A permit application needs evidence | MG-05 — Dialogue Duel |
| EV-282 | Legal, paperwork & official processes | A dispute requires a written response | MG-05 — Dialogue Duel |
| EV-283 | Legal, paperwork & official processes | An appointment with an adviser is available | MG-04 — Sequence Memory |
| EV-284 | Legal, paperwork & official processes | A late fee can be appealed | MG-05 — Dialogue Duel |
| EV-285 | Legal, paperwork & official processes | A work agreement needs review | MG-05 — Dialogue Duel |
| EV-286 | Legal, paperwork & official processes | A tenancy document is updated | MG-09 — Repair Puzzle |
| EV-287 | Legal, paperwork & official processes | A public record contains an error | MG-11 — Spot & Pick |
| EV-288 | Legal, paperwork & official processes | A claim needs supporting receipts | MG-05 — Dialogue Duel |
| EV-289 | Legal, paperwork & official processes | A deadline is approaching for an application | MG-08 — Rush Management |
| EV-290 | Leisure, hobbies & culture | A local exhibition invites submissions | MG-03 — Sweet-Spot Meter |
| EV-291 | Leisure, hobbies & culture | A community game night needs a host | MG-03 — Sweet-Spot Meter |
| EV-292 | Leisure, hobbies & culture | A hobby club welcomes beginners | MG-03 — Sweet-Spot Meter |
| EV-293 | Leisure, hobbies & culture | A concert ticket becomes available | MG-04 — Sequence Memory |
| EV-294 | Leisure, hobbies & culture | A cooking challenge is announced | MG-03 — Sweet-Spot Meter |
| EV-295 | Leisure, hobbies & culture | A photography walk begins at sunset | MG-03 — Sweet-Spot Meter |
| EV-296 | Leisure, hobbies & culture | A book club debates an ending | MG-03 — Sweet-Spot Meter |
| EV-297 | Leisure, hobbies & culture | A maker fair needs a demonstration | MG-03 — Sweet-Spot Meter |
| EV-298 | Leisure, hobbies & culture | A cultural workshop offers a place | MG-03 — Sweet-Spot Meter |
| EV-299 | Leisure, hobbies & culture | A friendly trivia contest begins | MG-03 — Sweet-Spot Meter |
| EV-300 | Leisure, hobbies & culture | A local theatre needs backstage help | MG-02 — Rhythm Timing |
| EV-301 | Leisure, hobbies & culture | A weekend trip competes with saving goals | MG-01 — Tap Dodge |
| EV-302 | Leisure, hobbies & culture | A collection item is offered for trade | MG-03 — Sweet-Spot Meter |
| EV-303 | Leisure, hobbies & culture | A creative class has one open seat | MG-03 — Sweet-Spot Meter |
| EV-304 | Leisure, hobbies & culture | A festival asks for a short performance | MG-02 — Rhythm Timing |
| EV-305 | Leisure, hobbies & culture | A hobby project reaches a tricky stage | MG-04 — Sequence Memory |
| EV-306 | Leisure, hobbies & culture | A museum scavenger hunt begins | MG-03 — Sweet-Spot Meter |
| EV-307 | Leisure, hobbies & culture | A friend proposes a low-cost day out | MG-03 — Sweet-Spot Meter |
| EV-308 | Leisure, hobbies & culture | A local team needs a mascot designer | MG-07 — Swipe & Parry |
| EV-309 | Leisure, hobbies & culture | A public library hosts a skill exchange | MG-03 — Sweet-Spot Meter |
| EV-310 | Life milestones, change & legacy | A career pivot begins to feel right | MG-12 — Choice Scene |
| EV-311 | Life milestones, change & legacy | A retirement plan needs a first draft | MG-12 — Choice Scene |
| EV-312 | Life milestones, change & legacy | A former colleague asks for mentorship | MG-12 — Choice Scene |
| EV-313 | Life milestones, change & legacy | A child reaches an important milestone | MG-12 — Choice Scene |
| EV-314 | Life milestones, change & legacy | A home must adapt to changing needs | MG-12 — Choice Scene |
| EV-315 | Life milestones, change & legacy | A long-term goal is finally within reach | MG-12 — Choice Scene |
| EV-316 | Life milestones, change & legacy | A family archive needs organising | MG-12 — Choice Scene |
| EV-317 | Life milestones, change & legacy | A legacy project seeks contributors | MG-04 — Sequence Memory |
| EV-318 | Life milestones, change & legacy | A major birthday invites reflection | MG-12 — Choice Scene |
| EV-319 | Life milestones, change & legacy | A trusted mentor announces retirement | MG-12 — Choice Scene |
| EV-320 | Life milestones, change & legacy | A new generation asks about your journey | MG-01 — Tap Dodge |
| EV-321 | Life milestones, change & legacy | A long-held dream deserves a small first step | MG-12 — Choice Scene |
| EV-322 | Life milestones, change & legacy | An old opportunity returns with new terms | MG-12 — Choice Scene |
| EV-323 | Life milestones, change & legacy | A life chapter closes unexpectedly | MG-12 — Choice Scene |
| EV-324 | Life milestones, change & legacy | A successor needs training | MG-01 — Tap Dodge |
| EV-325 | Life milestones, change & legacy | A family tradition needs a new keeper | MG-12 — Choice Scene |
| EV-326 | Life milestones, change & legacy | A community award recognises your work | MG-12 — Choice Scene |
| EV-327 | Life milestones, change & legacy | A long-term partnership needs renewed plans | MG-12 — Choice Scene |
| EV-328 | Life milestones, change & legacy | A will or beneficiary record needs review | MG-05 — Dialogue Duel |
| EV-329 | Life milestones, change & legacy | A personal history project begins | MG-04 — Sequence Memory |
| EV-330 | Life milestones, change & legacy | A new chapter opens after a loss | MG-12 — Choice Scene |
| EV-331 | Everyday errands & small moments | A grocery list must fit a tight budget | MG-12 — Choice Scene |
| EV-332 | Everyday errands & small moments | A parcel needs collecting before closing | MG-12 — Choice Scene |
| EV-333 | Everyday errands & small moments | A neighbour returns a borrowed item | MG-12 — Choice Scene |
| EV-334 | Everyday errands & small moments | A community noticeboard has a useful lead | MG-11 — Spot & Pick |
| EV-335 | Everyday errands & small moments | A household chore takes longer than planned | MG-12 — Choice Scene |
| EV-336 | Everyday errands & small moments | A small act of kindness brightens the day | MG-12 — Choice Scene |
| EV-337 | Everyday errands & small moments | A queue tests your patience | MG-12 — Choice Scene |
| EV-338 | Everyday errands & small moments | A forgotten appointment needs rescheduling | MG-10 — Hold & Release |
| EV-339 | Everyday errands & small moments | A local shop offers a repair instead of replacement | MG-09 — Repair Puzzle |
| EV-340 | Everyday errands & small moments | A personal item is misplaced at home | MG-12 — Choice Scene |
| EV-341 | Everyday errands & small moments | A low-cost meal needs planning | MG-03 — Sweet-Spot Meter |
| EV-342 | Everyday errands & small moments | A shared space needs tidying | MG-12 — Choice Scene |
| EV-343 | Everyday errands & small moments | A free public class is advertised nearby | MG-12 — Choice Scene |
| EV-344 | Everyday errands & small moments | A quiet afternoon creates room for reflection | MG-12 — Choice Scene |

## 11. Purpose-alignment review

Before adding an event, ask: Does this create a meaningful choice? Does it respect the player's time and dignity? Does it support agency, capability, relationships or life balance? Can the player recover? Is the safe option real? Does it fit the character's context? Does the event teach something without lecturing? If the only purpose is to create friction, grind, fear of missing out or artificial monetisation, reject it.


## Event-to-gameplay experience standard

The event catalogue is a content foundation, not a promise that every entry launches a mini-game. The event director first checks player context and eligibility; then the scene author chooses the most fitting interaction. A mini-game is used only when timing, pattern recognition, prioritisation, steering, performance or another mechanic makes the moment more engaging and fair. Dialogue, exploration, schedule planning, reflection and direct choices are equally valid outcomes.

### Context signals

Events should be driven by relevant combinations of: current location, time block, activity, career/hustle pack, player skills, fatigue and sleep, health, money, inventory/gear, NPC availability, relationship flags, previous choices, world state, season/weather where modelled, and player-selected content/accessibility settings. Avoid unrelated random interruptions.

### Scene quality requirements

Every interactive event must explain why it appeared; identify involved NPCs and location; offer readable approaches and their material costs/risks; provide a safe option; disclose whether time will be consumed; map only to a fitting mechanic; provide auto-resolve/defer when safe; and produce explainable, bounded consequences. Major relationship, financial, career or housing changes require player confirmation unless they are the transparent result of an explicitly accepted action.

### Visual examples

The expanded screen PDF now illustrates a daily life hub, open-mic showdown, boxing challenge, wardrobe customisation, rap battle, first work shift, relationship moment and racing opportunity. These are reference compositions for later responsive implementation; they do not add new mechanics beyond the approved twelve.


## 12. Supplemental authored catalogue and expanded mini-game coverage

The Claude-authored handoff contributed a second structured set of **344 authored entries across 21 domains**, with **64 proposed core entries** and references to **26 mini-game types**. It is preserved as a separate source rather than destructively replacing the original 344 engine-oriented patterns.

- Full content and purpose/care rules: `EVENT_CATALOG_EXPANSION.md`.
- Machine-readable data: `data/expanded-event-catalog.json`.
- Source authoring lines and reproducible generator: `data/tools/events_data.py`, `parse_events.py`, `build_events_doc.py`.
- Validation statistics: `data/tools/stats.json`.

The two sets use different IDs and schemas. Do not assume a one-to-one mapping or load both blindly. During Phase 2 content integration, run semantic duplicate review, map the 21 supplemental domain codes into the canonical domain taxonomy, normalize trigger and approach definitions, and preserve provenance. The 64 `core` flags identify a proposed first content rollout from the supplemental set; they do not mean all 64 must be implemented before the first playable vertical slice.

The expanded mini-game library is MG-01 through MG-26 across seven reusable families. The original engine-oriented event catalogue currently references MG-01 through MG-12; the supplemental catalogue broadens coverage to all 26. Both catalogues must pass validation against the shared mini-game registry.
