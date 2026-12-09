# Game design: ZTA (Zero to Alpha)

Status: v0.4 (Purpose Charter and expanded event/mini-game content). Update as mechanics are implemented and tuned.
Related: `PATH_SYSTEM.md`, `CAREERS.md`, `LIFE_SYSTEMS.md`.

 
## 0. Purpose Charter (mandatory test for every feature)

**Mission:** ZTA helps players feel more capable, confident and fulfilled. A player should finish a session feeling that effort can compound, that they can respond to life's challenges, and that they have a meaningful next step. Fun is the delivery mechanism, not a substitute for this purpose.

**Guardrails**
1. Progress is visible: players understand where they are, what comes next and what they have achieved.
2. Preparation and effort matter; readiness is explained rather than hidden.
3. Skill can overcome a poor starting position; readiness never predetermines the result.
4. Failure is survivable, specific and followed by a useful lesson and next step.
5. The Path Line guides without trapping; safe choices, decline routes and free exploration remain available.
6. Career, money, health, sleep, relationships, family, community, learning and leisure all matter.
7. Content treats people with dignity. Sensitive scenes use the Care Protocol in `EVENT_CATALOG_EXPANSION.md`; care scenes are skippable and never graded.
8. Healthy engagement only: no pay-to-win, loot boxes, fake scarcity, punitive streaks, shame or manipulative return pressure.

**Anti-goals:** ZTA must not become a gambling simulator, shame machine, harm-glorification system, coercive time sink, or stereotype generator.

Every new career, event, hustle and mini-game must pass the Purpose Test and Event Completeness Rule in `EVENT_CATALOG_EXPANSION.md`. The owner-facing purpose and versatility requirements in this document remain authoritative.


## 1. Vision
Start at **Zero**. Follow the **Path Line**. Become an **Alpha**.
"Alpha" here means the best, most capable, most fulfilled version of your character: top of your career, strong relationships, healthy, and confident. It does not mean dominating others.

## 2. Universal tier ladder (every career uses it)
| Tier | Name | Feeling |
|---|---|---|
| 0 | **Zero** | Nothing but a dream and a bed |
| 1 | **Starter** | First income, first wins |
| 2 | **Rising** | Noticed locally, building a team |
| 3 | **Established** | Professional, stable, respected |
| 4 | **Elite** | Famous/influential, high stakes |
| 5 | **Alpha** | Peak: legacy and mentorship |

Each career renames the tiers (Musician: Bedroom Dreamer → Busker → Local Act → Signed Artist → Star → Icon).

## 3. Core loop
**Plan** (spend hours on actions) → **Act** (instant, visible reward) → **Reinvest** (skills, gear, housing, relationships) → **Hit a milestone** on the Path Line → **Face a challenge/choice** → **Unlock the next stretch of road**.

Three nested loops (plus **Scenes**: short interactive moments that break up the loop; see `MINIGAMES.md`):
- **Seconds:** click an action, see progress and rewards.
- **Minutes:** complete a Path Line node (gig, demo, race, fight, date).
- **Sessions:** clear a tier gate; unlock a new area, story beat, or career option.

## 4. Stats and resources
| Stat | Range | Role |
|---|---|---|
| Money (USD cents) | Integer cents; debt only through explicit contracts | Gear, rent, fees, investments |
| Physical health | 0 to 100 | Physical condition and recovery capacity |
| Mental wellbeing | 0 to 100 | Fictional wellbeing state; never a moral score or diagnosis |
| Energy | 0 to 100 | Short-term capacity during the current day |
| Fatigue | 0 to 100 | Current accumulated tiredness |
| Sleep debt | Integer minutes | Accumulated unmet sleep need across days |
| Stress / Burnout | Separate 0 to 100 values | Pressure and sustained overload; recover at different rates |
| Mood | 0 to 100 | Short-term emotional state; not a proxy for mental health |
| Confidence | 0 to 100 | Self-belief; affects opportunities and performance options |
| Reputation | 0+ | Public standing in a relevant community or scene |
| Fame / Fans | 0+ | Career-specific reach (e.g. Musician) |
| Discipline | 0 to 100 | Consistency and follow-through; not punitive streak tracking |
| Skills | levels per skill | Practice-based growth |
| Relationships | per NPC relationship | Trust, affinity, boundaries and shared memory; see LIFE_SYSTEMS |

**Interactions (examples)**
- Energy < 20: demanding activities show a clear readiness warning and reduced stamina; critical exhaustion blocks them until recovery.
- Mood remains low for several days: supportive social and recovery options become more visible; do not automatically label or diagnose the player.
- Confidence high: more dialogue options and stretch attempts may become available; it does not secretly replace player performance.
- Confidence low: shaky performance, but coaching events and small wins are surfaced to rebuild it (never a death spiral).
- Physical health at a critical threshold: offer a clear care/recovery scene and time-costed support; never trigger a hidden game-over or arbitrary calendar skip.

## 5. Confidence and motivation system (core differentiator)
Goal: players feel more capable in real life because the game consistently shows them that effort compounds.

**Mechanics**
1. **Confidence meter.** Rises from small wins, completed practice, streaks, honest effort, helping others. Falls from repeated failure, neglect, and burnout, but with a floor and a recovery path.
2. **"Lessons, not losses."** Every failure grants *Insight XP* and a short, specific takeaway ("Your timing slipped in the second chorus. Practice rhythm."). Failure always points to a concrete next step.
3. **Comeback boost.** After 2 consecutive failures, the next attempt gets a bonus and a mentor hint.
4. **Proof Wall.** A personal gallery of milestones: first gig, first fan, first signed deal, first win. Players can review "how far I've come" with a Then vs Now comparison.
5. **Mentor voice.** A mentor NPC (changes with career) gives short, warm, practical messages at key moments. Evidence-based, not hollow hype. Reference what the player actually did.
6. **Progress visibility.** Path Line, tier progress ring, skill bars, weekly recap ("This week you practiced 6 hours, gained 2 levels, earned $340.00").
7. **Growth framing.** Skills show "level up in X more practices", not "you are bad". Difficulty labels are "Stretch", "Comfortable", "Big leap".
8. **Real-life nudges (optional, off by default).** End-of-session reflection: "What's one thing you could try in real life this week?" Break reminders. Gentle, never preachy.
9. **No manipulation (D-011).** No pay-to-win, no loot boxes, no fake scarcity, no guilt streaks. Streaks give bonuses but missing a day never punishes; "streak freeze" is free.

## 6. Time model (supersedes the earlier D-012 timing details; see SIMULATION_SPEC.md)
- Each in-game day contains exactly **24 hours**, represented internally as 1,440 integer minutes. Sleep is inside the 24 hours.
- All activities (work, sleep, meals, travel, study, socialising, care, exercise, business and leisure) consume explicit time. The engine rejects overbooking.
- The player controls day progression and explicitly ends the day. No 90-second wall-clock day and no automatic personal-calendar advancement.
- Day transition applies validated settlement, sleep/recovery, NPC/world schedule updates and next-day initialisation exactly once.
- Aging pace remains a tuning decision; do not assume 1 year = 12 days until playtesting approves it.
- Offline catch-up is bounded to low-impact world state only. It must not consume player hours, age the player, create missed shifts or apply major irreversible consequences.

## 7. Actions
Data-driven. Each action: id, name, hours, energy cost, money cost, requirements, rewards (money, XP, reputation, confidence), cooldown, risk, unlock conditions, tags. See CAREERS for career actions and LIFE_SYSTEMS for life actions.

## 8. Events and decisions
Weighted random events plus scripted story beats attached to Path Line nodes. Many events open an interactive **Scene** with a mini-game whose difficulty depends on the player's **Readiness** (see `MINIGAMES.md`). Types: opportunity, crisis, social, moral, career fork. Choices show trade-offs and set **flags** that influence later events and endings. No event may soft-lock the game.

## 9. Careers and career change
See `CAREERS.md`. Player can **pivot** at defined Pivot Points with transferable skills carried over. Pivoting is a story beat, not a punishment.

## 10. Generations and legacy
Retirement or death triggers a life summary and legacy score. Next character inherits a share of wealth, one or two reduced skills, connections, and legacy points for permanent perks. Children come from the relationship system.

## 11. Retention mechanics (healthy)
Visible next milestone, daily quests, achievements, weekly recap, offline summary, leaderboards (later), seasonal events, collection (songs, cars, outfits), story arcs. All designed to be satisfying, not coercive.

## 12. Balance principles
- First reward within 1 second; first upgrade within 60 seconds; first Path Line node within 3 minutes; first tier gate within 15 minutes.
- Costs scale about 1.15x per tier; income scales slightly faster early, slower late.
- No dead ends: at $0.00 the player can always do a free action (practice, busk, odd job).
- Tune with simulation bots (Phase 13).

## 13. Tone
Warm, encouraging, a little humorous, respectful of real hardship. Show dignity and growth. Underground side activities are portrayed with consequences and no gore.

## 14. Readiness (universal concept)
Readiness is a **computed 0 to 1 score** of how prepared the player is for something: a Path Line node, a scene, a fight, a gig, an interview. Inputs: relevant skills, energy, health, confidence, gear, allies, preparation actions, status effects. It is always shown with a plain-language breakdown ("tired: less stamina"). Readiness **helps but never decides alone**: in mini-games, skillful play can beat low readiness ("Against the odds"), and high readiness makes mistakes more forgiving. Players can raise readiness on purpose (rest, rehearse, scout, eat, ask a friend), which makes planning feel powerful. Details: `MINIGAMES.md` Section 3, `PATH_SYSTEM.md`.

## 15. Freedom and agency (not rails)
The Path Line **guides, it does not cage**.
- **Modes:** *Guided* (default: Next Up is prominent), *Free Roam* (the line is a quiet map; just live), *Challenge* (tighter rules and bigger rewards).
- **Multiple ways in:** requirements can often be met by alternatives (skill or connection or money or favor).
- **Stretch attempts:** try a node while under-ready at a risk; high rewards for "Against the odds".
- **Shortcuts:** call in favors, hire help, spend resources to skip steps (in-game resources only).
- **Retroactive credit:** if you did something first (played a gig), the node completes when you reach it.
- **Personal goals:** the player can add their own nodes ("Save $1,000.00 by Day 30").
- **Life choices anytime:** quit, move, travel, start a business, change career (Pivot), without waiting for a gate.
- **Open-ended systems:** relationships, hustles, homes, collections, and scenes produce stories no script planned.
- **No game over:** setbacks are recoverable; only age ends a character (and legacy continues).

## 16. Engagement toolkit (healthy)
Variety (mini-games, hustles, careers) · Surprise (scenes, lucky breaks, events) · Mastery (mini-game ranks, skill levels) · Collection (songs, cars, outfits, items, NPCs, achievements) · Story (arcs, rivalries, romance, callbacks) · Customization (home, avatar, style) · Visible progress (Path Line, recaps, Proof Wall) · Micro-goals (always something achievable within 5 minutes) · Anticipation (scene teasers, "tomorrow's opportunity" board) · Social (async visits, leaderboards later). All consistent with D-011: no manipulation, no pay-to-win, no punitive streaks.


## 17. Experience quality and versatility (owner priority)

ZTA's defining quality is the player's experience: clear, welcoming, responsive, expressive and versatile. The player must be able to live many valid versions of a life, not merely optimise one career ladder.

- **Life-first, career-supported:** career progress is one meaningful lane among health, relationships, family, learning, housing, community, creativity, leisure and legacy. No single lane is the only definition of Alpha.
- **Agency:** show choices, likely trade-offs and safe alternatives. Never hide the cost of an action or make a major irreversible choice for the player.
- **Contextual variety:** events reflect the player's actual schedule, location, skills, relationships, resources and recent experiences. Do not throw unrelated random scenes at the player.
- **Flexible pace:** support short sessions and long sessions, Guided / Free Roam / Challenge modes, auto-resolve, deferral and quiet days.
- **Accessible by default:** responsive mobile-first layouts, keyboard/touch support, readable contrast, reduced motion, audio-off, no colour-only cues and adjustable challenge.
- **Meaningful feedback:** explain what changed, why it changed and what the player can do next. Avoid meaningless confetti or generic praise.
- **No manipulative retention:** no guilt streaks, fake scarcity, coercive notifications, pay-to-win or FOMO.
- **Recovery and dignity:** setbacks create insight and routes forward. Never frame poverty, disability, illness, caregiving or a career pivot as personal failure.

## 18. Event universe

The initial event catalogue contains 344 primary engine-oriented event patterns across 17 domains, complemented by 344 supplemental authored entries across 21 domains, each mapped to one of the 26 documented mini-game types across seven reusable families, with safe routes, outcome tiers, triggers, cooldowns and follow-up hooks. See `EVENTS.md` and `../src/content/event_catalog.json`. The catalogue is an expandable foundation, not a finite list of all possible life experiences.


## 19. The lived-life experience (owner priority)

ZTA's primary promise is to simulate living and becoming great in a way the player defines. The game must not reduce life to career levels, money accumulation or a chain of mini-games. A fulfilling session may be a successful performance, a calm day with good sleep, a repaired friendship, learning a new skill, caring for family, exploring a neighbourhood, improving a home or deciding to change direction. The Path Line is a supportive guide, never the only valid route.

### 19.1 One character, many lives

The player creates and customises a persistent avatar, including appearance and clothing. The same character appears across the home hub, work, performances, social events, travel and life milestones. Wardrobe, hair and accessories allow self-expression; cosmetic choices never gate opportunities or imply personal worth. See `CHARACTER_CUSTOMIZATION.md`.

### 19.2 Events become playable moments

Events arise from what the player is doing and who they know. An open-mic invitation can lead to a rhythm performance; a rap cypher can become a round-based timing challenge; a boxing opportunity can become stylised defensive gameplay; a work shift can become task prioritisation; a relationship moment can become dialogue; and a racing opportunity can become closed-course steering. The mechanic must serve the story. Quiet, emotional, health, family and moral moments may use choices or conversations rather than mini-games.

### 19.3 The player's life remains connected

Preparation, sleep, health, money, equipment, skills, allies and prior decisions shape available choices and challenge parameters. Outcomes feed back into the world: an NPC remembers the conversation, a manager may call back, a customer may return, a relationship may deepen or need repair, a skill may improve, or the player may need rest. Effects must be explainable and proportionate.

### 19.4 The game must feel playable on every screen

The design target is a responsive game experience across narrow phones, larger phones, tablets and desktop. The home hub is a compact orientation point; active scenes and mini-games are immersive full-screen experiences; the wardrobe is visual and interactive; and life-system screens are focused rather than card-heavy dashboards. See `VISUALS.md` for screen and accessibility standards.


## 20. Character choice and wealth-building versatility

At creation, the player chooses a Male or Female avatar base, then customises appearance and wardrobe. The avatar base is cosmetic/expressive only: it does not affect ability, career eligibility, income, relationships or event access. Optional pronouns remain independent. The game also supports several money-building routes—employment, gigs, creative work, business, assets, savings and simulated investing—without making investment returns necessary for progression. See `CHARACTER_CUSTOMIZATION.md` and `ECONOMY_SPEC.md`.


## Player expression, character identity and wealth

Players choose a Male or Female avatar base and customise an expressive character whose wardrobe and appearance can evolve over time. This is a presentation choice, never a stat class or gate. ZTA also supports many ways to earn and manage money: employment, gigs, creative income, business ownership, assets, savings and optional simulated investing. The economy must support long-term wealth beyond the first $1,000 without turning wealth into the only definition of Alpha. The player may become financially successful, pursue other forms of fulfilment, or combine both.
