# Scenes & mini-games

Status: design v2 — 26 documented mini-game types in seven reusable families. Mockups: see `VISUALS.md` (screens 4 to 7: scene intro, street escape, cooking rush, result).

## 1. Purpose
Life is not only menus. **Scenes** are short, interactive moments (15 to 60 seconds) that pull the player out of the dashboard into a place: the street at night, a kitchen at rush hour, a stage, a garage, a ring, an office. They make the game feel alive, give variety, and let the player **earn outcomes with skill and preparation**.

Core promise: **Readiness helps, skill can beat the odds, and nothing is ever a dead end.**

Example: you are walking home from work, tired. Someone steps out of an alley and demands your bag. The game opens a *scene*: you see your readiness, pick an approach (run, talk, hand it over, stand firm), play a short mini-game, and get an outcome plus a lesson.

## 2. Scene flow
1. **Trigger:** from an event, a Path Line node, a hustle, a job, or a random roll (see pacing). The game teases it first ("Something feels off...") for a beat of anticipation.
2. **Scene intro card:** place, time, a simple illustration, 1 to 2 lines of story.
3. **Readiness check:** shows a readiness score and the breakdown (what is helping, what is hurting). No hidden math.
4. **Approach choice:** 2 to 4 approaches. Each maps to a mini-game type, a risk level, and a different baseline. Always includes a **safe option** that costs something but avoids the mini-game.
5. **Mini-game:** 15 to 60 s. Difficulty parameters come from readiness.
6. **Result:** outcome tier, rewards/costs, a specific **Lesson** and next step, optional "Add to Proof Wall".
7. **Aftermath:** consequences ripple (a flag, an NPC reacts, a follow-up scene, a rumor, a new Path Line option).

## 3. Readiness (the shared idea)
Readiness is a 0 to 1 score computed **per scene** from weighted inputs. The same concept drives Path Line node readiness (see `PATH_SYSTEM.md`).

| Input | Examples | Typical effect in a mini-game |
|---|---|---|
| Relevant skills | Street smarts, Cooking, Performance, Driving, Negotiation | Wider timing windows, more options |
| Energy | Tired vs rested | Stamina/time budget |
| Health | Injured vs fit | Number of "lives"/mistakes allowed |
| Confidence | High vs shaky | Steadier controls, better starting combo, more dialogue options |
| Gear | Good shoes, better pan, tuned car, mic | Special moves, extra time, bigger margins |
| Allies | Friend nearby, crew, mentor tip | A helper appears, a hint, a second chance |
| Preparation | Rehearsed, scouted, warmed up, ate | Temporary readiness buff (expires) |
| Status effects | Injured, inspired, stressed, lucky | Modifiers |

`readiness = clamp(Σ weight_i × input_i + preparation + allies − penalties, 0, 1)`, with each scene defining its weights.

**Preparation is a real choice.** "Rest 1 hr before a late walk", "rehearse before the gig", "stretch before the fight", "scout the venue" are actions that visibly raise readiness for the next scene.

### Readiness × performance
- The mini-game outputs `performance` (0 to 1).
- `effective = clamp(performance + (readiness − 0.5) × 0.2, 0, 1)`: high readiness forgives mistakes; low readiness is harsher but not hopeless.
- **Outcome tiers:** Flawless (≥ 0.85), Success (≥ 0.60), Scraped by (≥ 0.35), Setback (< 0.35).
- **Against the odds:** readiness < 0.40 and performance ≥ 0.80 gives bonus confidence and a Proof Wall highlight. Skilled play beats a bad starting position.
- **Mercy rule:** after two consecutive Setbacks, the next scene gets a pity buff and gentler consequences.
- **Setback never ends the run:** at worst you lose a capped amount of money (≤ 25% of the relevant liquid balance, expressed in USD cents), take a minor injury that heals in hours or days, or lose some time. A lesson and a next step always appear.

## 4. Mini-game library (types)
Each type is one reusable component configured by scene data.

| ID | Type | How it plays | Used for |
|---|---|---|---|
| MG-01 | **Tap Dodge** (lane runner) | Tap/swipe to dodge obstacles in 3 lanes, keep the gap to a chaser | Escaping, chases, late-for-the-bus sprint, parkour, delivery dash |
| MG-02 | **Rhythm Timing** | Hit beats in time | Gigs, open mic, dance, combo strikes |
| MG-03 | **Sweet-Spot Meter** | Stop a moving marker in the green zone | Cooking (flip, season), crafting, tuning, free throws, pitching, hammering |
| MG-04 | **Sequence Memory** | Watch then repeat a pattern | Recipe steps, chords, codes, lock combos, medical checklist |
| MG-05 | **Dialogue Duel** | Choose lines; a tone/tension meter reacts; options are gated by confidence and skills | De-escalation, negotiation, contracts, interviews, dates, pitches |
| MG-06 | **Lane Steering** | Steer and boost through traffic or a track | Racing, delivery, getaway, rally |
| MG-07 | **Swipe & Parry** | Read an opponent's tell, swipe to block/strike | Fights, sparring, sword-play (stylized) |
| MG-08 | **Rush Management** | Prioritise a stream of orders/tasks before timers expire | Restaurant/stall rush, ER triage, market stall, call centre |
| MG-09 | **Repair Puzzle** | Connect, route, or fix to restore something | Power cut mid-gig, debugging, wiring, jammed engine |
| MG-10 | **Hold & Release** | Charge a power meter and release at the right moment | Serves, throws, jumps, steady-hand moments, stage-fright breathing |
| MG-11 | **Spot & Pick** | Find the odd one out in a scene | Detective, journalist, pickpocket at the market, quality inspection |
| MG-12 | **Choice Scene** (no real-time) | Pure moral/story choice with consequences | Found wallet, loyalty tests, family dilemmas |

New mini-games must fit the shell (Section 7) and the rules (Section 9).

## 5. Starter scene library
| Scene | Trigger | Approaches → type | Key readiness inputs | Outcome notes |
|---|---|---|---|---|
| **Trouble on the way home** | Late walk home, rough area | Run → MG-01; Talk → MG-05; Hand over (no game, lose a small, clearly disclosed amount in USD); Stand firm → MG-07 | Energy, Street smarts, Confidence, Allies | Setback = a bounded loss of an item or small USD amount, or a minor temporary condition; lesson about rest, route choice or seeking support |
| **Dinner rush** | Food job / stall shift | MG-08 + MG-03 | Cooking, Energy, Gear, Discipline | Rewards tips, rating, a regular customer; cooking XP |
| **Kitchen disaster** | Cooking at home/work | MG-03 + MG-04 | Cooking, Calm | Save the dish or learn from it |
| **Stage fright** | Before a big show | MG-10 (breathing) then MG-02 | Confidence, Rehearsal, Performance | Success boosts fans; failure gives a lesson and mentor line |
| **Scout in the crowd** | Gig with enough buzz | MG-02 | Performance, Songs quality, Rehearsal | Lucky break: label interest or a manager call |
| **Contract negotiation** | Offer received | MG-05 | Business, Lawyer, Confidence, Research | Terms (advance, royalties, control) shift by tier |
| **Power cut mid-gig** | Random at live shows | MG-09 | Tech skill, Gear, Calm | Save the show or improvise acoustic |
| **Missed the bus** | Before interview/gig | MG-01 (shortcut run) or pay for a cab | Energy, Fitness, Money | Arrive on time, late, or very late |
| **Street race** | Racing hustle | MG-06 | Driving, Car stats, Nerve | Wager outcome, heat |
| **Fight round** | Fighting hustle | MG-07 | Technique, Stamina, Fight IQ, Gear | Purse, injury risk |
| **Pickpocket at the market** | Market scene | MG-11 | Street smarts, Attention | Catch them or lose a small, clearly disclosed amount in USD |
| **Rent due, landlord at the door** | Rent unpaid | MG-05 | Reputation, Relationship, Confidence | Extension, deal, or payment plan |
| **Found a wallet** | Random | MG-12 | Values (flags) | Reputation/ethics consequences |
| **Interview** | Job/pivot node | MG-05 | Skills, Confidence, Preparation | Offer tier changes |
| **Fire in the kitchen** | Cooking, low focus | MG-04 | Calm, Cooking | Contain it or learn first-aid |

Add more continually; each career/hustle pack contributes its own (see `CONTENT_CATALOG.md`).

## 6. Scene data and engine contract
Scenes are typed data in `src/content/scenes/` (shared) and `src/content/packs/<id>/scenes/`.

```ts
interface SceneDef {
  id: string; title: string; setting: 'street'|'kitchen'|'stage'|'garage'|'ring'|'office'|'home'|string;
  trigger: { tags: string[]; conditions: Requirement[]; weight: number; cooldownDays: number };
  intro: string;
  readiness: { inputs: { source: string; weight: number }[]; prepActions?: string[] };
  approaches: {
    id: string; label: string; hint: string; risk: 'none'|'low'|'medium'|'high';
    minigame?: { type: string; params: Record<string, number> };   // omit for no-game choices
    baseline?: number;                                            // used when no mini-game / auto-resolve
    outcomes: Record<'flawless'|'success'|'scraped'|'setback', Outcome>;
  }[];
  lessons: Record<string, string>;                                // keyed by weakest readiness input
}
interface MiniGameResult { performance: number; detail?: Record<string, number>; durationMs: number }
```
Engine (pure TypeScript, no UI):
- `computeReadiness(state, sceneDef) → { score, breakdown[] }`
- `getMiniGameParams(readiness, approach) → params` (window sizes, lives, time, assists)
- `resolveScene(state, sceneDef, approachId, result | 'auto') → { tier, stateChanges, lesson, flags }`
- `pickScene(state, rng, now) → SceneDef | null` (pacing director)

The UI's mini-game component only reports `performance`. The engine owns all consequences, which keeps tests and balance simple.

## 7. Mini-game shell (UI contract)
```ts
interface MiniGameProps {
  params: Record<string, number>;      // from readiness
  assists: AssistSettings;             // accessibility
  seed: number;                        // deterministic
  onComplete: (r: MiniGameResult) => void;
  onSkip: () => void;                  // triggers auto-resolve
}
```
Every mini-game lazy-loads (`dynamic import`), runs at 60 fps on mid-range phones, is under about 150 KB, and supports touch, mouse, and keyboard.

## 8. Choice, freedom, and "safe options"
- Every scene has a **safe option** (hand over, take the taxi, call a friend) that costs something but avoids risk.
- Preparation lets players *plan to avoid trouble* (take the taxi, walk with a friend, rest first).
- Players can choose approaches that fit their build: a charismatic player talks their way out, a fit player runs, a fighter stands firm.
- Some scenes are **opportunities** (scout, lucky break), not threats. Readiness decides whether you can seize them.

## 9. Rules for all mini-games
1. 15 to 60 seconds. Clear in 5 seconds. Tutorial overlay only the first time.
2. Never a hard fail. Setback gives a lesson and a next step (D-011).
3. Readiness changes parameters (windows, lives, time, help), not hidden dice.
4. Always skippable with **auto-resolve** (uses readiness only; capped at Success unless accessibility mode is on).
5. Accessibility assists: wider windows, slow motion, no timers, one-switch control, high contrast, color-blind-safe cues, reduced-motion turn-based alternative, audio and haptic cues.
6. **Content level setting:** *Standard* (stylized, non-graphic) or *Gentle* (violence-themed scenes are swapped for non-violent equivalents: lost bag, pickpocket, angry landlord). Never gore. Never real-world instructional content for harm.
7. Frequency caps: max 2 scenes per in-game day by default; cooldown per scene; pacing director avoids back-to-back threats.
8. Deterministic from a seed so they can be tested; a headless "bot" mode returns a performance score from a skill distribution for balance simulations.
9. Juice: instant feedback within 100 ms, satisfying sound and haptics (mutable), no screen-shake unless motion is enabled.
10. Results always explain *why* ("Tired legs cost you two dodges") in plain language.

## 10. Making scenes addictive (healthily)
- **Mastery:** per-mini-game ranks (Bronze to Gold) with small permanent perks (e.g. "Quick Feet: dodge window +5%").
- **Practice rooms:** replay mini-games at Home/Gym/Studio to rehearse. Practice grants skill XP and a readiness buff, never real stakes.
- **Personal bests and ghosts:** compare with your previous runs.
- **Highlights:** best moments go to the Proof Wall (confidence loop).
- **Variety:** tags and a pacing director rotate types so the same scene does not repeat.
- **Narrative payoff:** outcomes create flags, rivalries, rumors, and callbacks days later.
- **Daily/weekly challenge variants** with fair rewards (cosmetics, small perks), no pay-to-win, no FOMO punishment.

## 11. Testing
- Unit tests for `computeReadiness`, `getMiniGameParams`, `resolveScene` (tiers, mercy rule, caps).
- Per-mini-game scoring function tests with fixed seeds.
- Bot simulations: skill-distribution bots play every scene across the readiness range; verify win rates by tier, no softlocks, no negative states, and that "Against the odds" is attainable.
- Playtest checklist: fun, understandable in 5 s, fair, not frustrating after 2 failures.


## 12. Expanded event coverage

`EVENTS.md` defines the event lifecycle and the initial 344-event catalogue. `../src/content/event_catalog.json` is the canonical machine-readable mapping. Each event uses one of MG-01 through MG-12 and includes a safe option, trigger conditions, readiness inputs, outcome tiers, follow-up hooks and a pacing rule. Every event can be deferred where safe or auto-resolved; MG-12 is the preferred pattern when the meaningful challenge is a values-based choice rather than reflex skill.

### 12.1 Mini-game versatility rules

- Reuse the 26 documented mechanics through seven family engines with content-specific skins, prompts, difficulty parameters and outcome data; do not create a new bespoke mini-game for every career.
- The same mechanic must feel contextually different: MG-08 can be a kitchen rush, event check-in desk, clinic queue or shop counter; MG-09 can be home repair, audio setup, software debugging or equipment troubleshooting.
- A scene may have a short sequence of two mechanics only where the narrative has two distinct phases. Keep total play under 60 seconds by default and provide skip/auto-resolve at every stage.
- Never use MG-07 or MG-06 as real-world instruction for violence or dangerous driving. Keep the interaction stylised, fictional and consequence-aware.
- Do not turn health emergencies into reflex spectacle. MG-10/MG-12 or MG-04 may represent calm decision-making, checklist use or seeking qualified help.

### 12.2 New scene examples

| Scene | Main mechanic | Safe route | Purpose / consequence |
|---|---|---|---|
| Job interview curveball | MG-05 Dialogue Duel | Ask for clarification or reschedule | Confidence, preparation, career opportunity |
| Exam day disruption | MG-04 Sequence Memory | Request approved accommodation or deferral | Learning, stress, qualification |
| Client deadline crisis | MG-08 Rush Management | Negotiate scope/deadline | Quality, reputation, income |
| Rent conversation | MG-05 Dialogue Duel | Request a written payment plan | Housing stability, trust, money |
| Water leak at home | MG-09 Repair Puzzle | Shut off water and call qualified help | Property condition, time, expense |
| Lost child in a public place | MG-11 Spot & Pick | Alert staff/security and stay in safe public area | Community trust, safety, empathy |
| Relationship repair | MG-05 Dialogue Duel | Pause and agree to talk later | Trust, boundaries, emotional wellbeing |
| Caregiving schedule clash | MG-12 Choice Scene | Ask for support or reschedule a non-urgent task | Family, time, values |
| Vehicle breakdown | MG-09 Repair Puzzle | Move to safety and call roadside support | Transport, cost, time |
| Community festival rush | MG-08 Rush Management | Reduce scope and recruit help | Community, reputation, teamwork |
| Digital account warning | MG-11 Spot & Pick | Stop and verify through official channel | Privacy, security, trust |
| Training overreach | MG-10 Hold & Release | Choose recovery session | Health, stamina, long-term performance |
| Public performance equipment failure | MG-09 Repair Puzzle | Switch to unplugged/alternate set | Creativity, confidence, audience |
| Small business supplier delay | MG-08 Rush Management | Notify customers and offer alternatives | Cash flow, trust, inventory |
| Weather-disrupted commute | MG-01 Tap Dodge | Choose sheltered route or delay travel | Time, safety, energy |
| Legacy conversation | MG-12 Choice Scene | Set boundaries and choose what to share | Family, memory, identity, legacy |


## 13. Event-driven gameplay: the scene is the reason, the mini-game is the interaction

The mini-game must be chosen because it expresses the event—not because the catalogue needs a game attached. The narrative and player context decide whether the moment becomes a timed challenge, a conversation, a multi-step activity, an exploration beat or a quiet choice. Some events should not use a mini-game at all. The 12 mechanics are reusable interaction patterns, not 12 separate careers and not a requirement that every event becomes a reflex test.

### 13.1 Contextual scene-to-mechanic examples

| Life moment | Gameplay expression | Mechanic | Context and consequences |
|---|---|---|---|
| Open-mic performance | Hit beat windows, maintain flow and respond to crowd energy | MG-02 Rhythm Timing + optional MG-10 warm-up | Performance skill, rehearsal, confidence, breath and energy influence timing support; audience response, confidence and contacts can change |
| Rap battle / cypher | Choose a line, land rhythm cues and manage composure across rounds | MG-02 Rhythm Timing with MG-05 dialogue choices | Lyrics are fictional prompts; outcome reflects timing, preparation and confidence, not copyrighted lyrics or real-person imitation |
| Boxing gym / sanctioned bout | Read tells, defend, evade and counter in stylised rounds | MG-07 Swipe & Parry; optional MG-10 stamina control | Fitness, technique, stamina, coaching and recovery matter; injury risk is disclosed; no real-world fighting instruction or graphic violence |
| First day at a café / work shift | Complete a short sequence of orders and prioritise changing requests | MG-08 Rush Management + MG-03 Sweet-Spot Meter | Job skill, focus, energy, sleep and teamwork influence task windows; quality, tips, trust and fatigue change |
| Relationship conversation | Choose tone and response; listen, clarify and respect boundaries | MG-05 Dialogue Duel or MG-12 Choice Scene | Trust, history, empathy and emotional regulation shape options; no relationship score is forced by one answer |
| Racing opportunity | Steer through a fictional closed circuit and manage boosts | MG-06 Lane Steering | Vehicle condition, driving skill, focus and event rules matter; safe alternatives include spectating, practice or declining |
| Equipment fails before a show | Diagnose the issue and choose a safe workaround | MG-09 Repair Puzzle | Gear, technical skill and team support matter; safe pause/reschedule route |
| Cooking a meal / busy kitchen | Follow a recipe sequence or time multiple orders | MG-04 Sequence Memory + MG-03 Sweet-Spot Meter / MG-08 Rush Management | Cooking skill, equipment, energy and preparation influence quality and time |
| Job interview / contract | Navigate a short, contextual conversation | MG-05 Dialogue Duel | Preparation and relevant skills open options; ask for clarification or reschedule remains valid |
| Travel disruption | Choose a route and manage a short navigation challenge | MG-01 Tap Dodge only for safe stylised movement; otherwise MG-12 | Never reward dangerous real-world movement; delay or safer transport is a valid option |
| Home repair issue | Identify the correct component/sequence and decide whether to call a professional | MG-09 Repair Puzzle or MG-12 | The game must not teach hazardous repair; qualified help is a supported route |
| Family or caregiving decision | Balance commitments and communicate constraints | MG-12 Choice Scene | Values, time and relationships matter; no reflex timer or punitive outcome |

### 13.2 Event gameplay pipeline

`World/player context → event eligibility → pacing and urgency → scene intro → readiness explanation → approach choice → optional mini-game → result tier → engine-owned consequences → NPC/world callbacks → next player choice`.

Event eligibility must consider schedule, location, current activity, career pack, skills, resources, NPC availability, relationship history, recent flags, cooldowns and safety/content settings. The director should prefer relevant events over arbitrary random scenes. It should not interrupt sleep, an active scene, a critical player decision or an explicitly protected time block. Urgent events can use a clear interruption warning and a defer/ignore consequence only when the consequence is disclosed.

### 13.3 Mini-game presentation rules

- Give each mechanic a distinct visual language and controls, while sharing a consistent ZTA HUD and accessibility layer.
- Use character animation, location art, opponent/NPC reactions, contextual sound and environmental feedback to make the activity feel like the event.
- Keep instructions to one clear objective and one control explanation; first-time tutorial can be replayed.
- Show current round/task, timer only when needed, stamina/energy only when relevant, and progress feedback. Do not show unrelated life stats during play.
- Offer pause, quit/skip and safe exit according to the event; do not punish accessibility use.
- On touch devices, controls must sit in the thumb zone and work without hover. Keyboard alternatives are required on desktop.
- The same mini-game can be reskinned across many contexts, but each skin must use appropriate prompts, pacing, art and consequences so it does not feel like the same task with a different title.

### 13.4 Event classes and interaction fit

| Event class | Preferred interaction |
|---|---|
| Opportunity | Skill challenge, audition, negotiation, creative performance or preparation choice |
| Work / routine | Task flow, schedule decision, quality challenge or no-game resolution |
| Relationship / social | Dialogue, empathy, boundary-setting or reflective choice |
| Health / recovery | Supportive decision, pacing, care-seeking or gentle sequence; never a spectacle |
| Emergency / safety | Clear safe actions and help-seeking; no dangerous skill tutorial or reflex pressure |
| Moral / values | Choice Scene with transparent trade-offs; no hidden morality meter |
| Exploration / discovery | Observation, map/navigation or open-ended exploration |
| Celebration / milestone | Performance, collection, conversation or reflection; not every celebration needs a score |

### 13.5 Quality gate for adding an event

A new event is not ready merely because it has an ID and mini-game ID. It must have a credible trigger, narrative context, relevant player/NPC state, at least one meaningful approach, safe route, readiness inputs with an explanation, fair outcome tiers, bounded costs, follow-up hooks, accessibility/skip behaviour, content-level variant where relevant, and tests for pacing and consequence integrity. The event's chosen mechanic must fit the fiction. If no mechanic fits, use a direct choice or activity instead of forcing a mini-game.


## 12. Gameplay-screen presentation standard

Mini-games must be presented as playable scenes, not generic dashboard cards. A scene should show the player avatar and relevant NPCs in a location, then expose only the controls required by that mechanic. Examples include:
- Rap battle / open mic: timing lane, next-line choice, confidence and breath; player can perform, choose a safer verse or step back.
- Work shift: visible orders/tasks, process sequence, shift timer and focus/energy; player can complete, ask for help or slow the queue.
- Boxing / sparring: opponent telegraphs, round state and dodge/guard/counter controls; player can train, spectate or stop.
- Relationship moment: expressive NPC dialogue, context-sensitive responses and trust/respect/boundary effects; player can pause or leave.
- Racing opportunity: track view, lap/position, vehicle condition and steering/braking controls; player can spectate or withdraw.
- Wardrobe/customisation: full-body avatar preview and category-based equipment controls; cosmetic choices do not grant hidden competence.

Not every scene should use the same HUD or all player stats. Only show meters that matter to the current activity. Keep controls large enough for touch, keyboard and assistive input. If a scene has no safe physical option, include a non-punitive exit or decline route.

## 13. Event-to-gameplay orchestration

The event director selects an interaction mode based on narrative fit and context: `mini_game`, `dialogue`, `choice`, `exploration`, `schedule`, or `reflection`. Each event's content definition should specify the mode and a fallback. A mini-game must be launched only when it improves the moment; repetitive event loops should be avoided with pacing caps, variety scoring and cooldowns. Scene completion returns to the life simulation with a concise outcome summary and explicit changes to time, energy, money, relationships, skills, reputation, inventory or opportunities.


## 14. Expanded mini-game library: MG-01 to MG-26

The initial twelve mechanics remain the first implementation foundation. The supplemental event catalogue adds fourteen more reusable interactions, bringing the documented library to **26 mini-game types across seven families**. These are content configurations, not 26 separate game engines; implement shared family engines and add types incrementally.

### 14.1 Additional types (MG-13 to MG-26)

| ID | Type | How it plays | Used for |
|---|---|---|---|
| MG-13 | **Read the Room** | Read emotion cues (face, tone, body language), then pick the response that fits; an empathy meter rises with good reads | Heart-to-hearts, apologies, dates, customer calm-down, mentoring, grief support |
| MG-14 | **Quiz Sprint** | Answer a rapid set of questions; confidence unlocks hints (remove two options) | Exams, interviews with skill checks, certifications, hackathons, teaching |
| MG-15 | **Trade & Haggle** | Slide an offer against a counter-offer; read the other side's patience | Flipping, car or flat buying, supplier prices, sponsorships, coalition deals |
| MG-16 | **Budget Balancer** | Drag coins across needs (rent, food, savings, fun) to keep every meter alive | Bills, rent, taxes, loans, grants, campaign and event budgets |
| MG-17 | **Steady Trace** | Trace a path with a steady touch without leaving the lane | Surgery simulation, stitching, delicate repairs, lab work, painting |
| MG-18 | **Balance Stack** | Place items so the stack does not topple | Packing, moving, setting up a stall, building, securing a storm-hit stall |
| MG-19 | **Route Planner** | Connect stops in the best order under time, money and rain constraints | Delivery, travel, tour logistics, evacuation, conference day, errands |
| MG-20 | **Mix Lab** | Combine ingredients or ideas with sliders to reach a target profile | Songwriting, recipes, colour matching, product design, pitches, resume workshops |
| MG-21 | **Clue Board** | Link evidence to conclusions; a confidence meter shows how sure you are | Investigations, journalism, science, rival proof, market reading, hiring |
| MG-22 | **Pace Meter** | Manage effort over a long stretch so you do not hit the wall | Marathons, hikes, long shifts, study marathons, training weeks, rehab |
| MG-23 | **Aim & Shoot** | Choose a direction, set power, release | Penalty kicks, darts, archery, basketball, pitching, bowling |
| MG-24 | **Plate Spinner** | Keep several meters in the green by tapping the one that is slipping | Hosting, crowds, parenting nights, live production, deadline juggling, viral waves |
| MG-25 | **Tune Dial** | Turn a dial and lock onto the signal | Sound mixing, car tuning, camera focus, instrument tuning, radio |
| MG-26 | **Calm Reset** | Guided breathing/tap rhythm with no fail state; completing it restores readiness | Burnout, panic, rest stops, imposter moments, therapy, wind-down. Cannot be failed |

### 14.2 Family architecture

| Family | Types | Shared interaction pattern |
|---|---|---|
| Timing | MG-02, MG-03, MG-10, MG-23, MG-25 | Timing windows, power/aim release, rhythm and signal locking |
| Motion & Pace | MG-01, MG-06, MG-22 | Steering, movement, stamina and pacing |
| Reaction | MG-07 | Read a tell and respond; use turn-based alternatives |
| Conversation & Choice | MG-05, MG-12, MG-13, MG-15 | Dialogue, empathy, moral choices and negotiation |
| Puzzle & Planning | MG-04, MG-09, MG-11, MG-14, MG-16, MG-17, MG-18, MG-19, MG-20, MG-21 | Sequence, repair, observation, quiz, allocation, routing and composition |
| Management | MG-08, MG-24 | Prioritisation across concurrent tasks or meters |
| Restore | MG-26 | Guided recovery; no fail state |

### 14.3 Accessibility alternatives for the additional types

| Type | Accessible alternative |
|---|---|
| MG-13 Read the Room | Describe emotional cues in text; allow untimed response |
| MG-14 Quiz Sprint | Untimed questions, read-aloud and optional hints |
| MG-15 Trade & Haggle | Select from clear fixed offers; no rapid input |
| MG-16 Budget Balancer | Preset budget plans and keyboard-accessible allocation |
| MG-17 Steady Trace | Wider path, no timer and guided step mode |
| MG-18 Balance Stack | Auto-snap, undo and piece-placement hints |
| MG-19 Route Planner | Suggested route with editable stops |
| MG-20 Mix Lab | Guided sliders with preview and reset |
| MG-21 Clue Board | Highlight relevant clues and provide a text list |
| MG-22 Pace Meter | Preset pacing plans and no-time-pressure mode |
| MG-23 Aim & Shoot | Auto-aim; player selects power or direction only |
| MG-24 Plate Spinner | Slower meter drift and fewer simultaneous meters |
| MG-25 Tune Dial | Snap-to-signal and wider lock tolerance |
| MG-26 Calm Reset | Always accessible; cannot fail and is never graded |

All types must support touch, mouse, keyboard and assistive input where applicable. No type may require sound, colour perception, rapid repeated tapping or precise dragging as the only way to progress.

### 14.4 Implementation order and content coverage

Build one shared engine per family, not 26 bespoke implementations. Prioritise the first playable vertical slice (scene shell + Rhythm Timing + one movement mechanic), then Conversation & Choice, Management, Puzzle & Planning, remaining Timing/Motion types, Reaction and Restore. The exact phase order is tracked in `ROADMAP.md`.

The supplemental event catalogue in `docs/EVENT_CATALOG_EXPANSION.md` references all 26 types. The original engine-oriented catalogue in `src/content/event_catalog.json` currently references MG-01..MG-12. Both references must be validated, and all 26 types must be represented in the final coverage report before the expanded library is considered complete.
