# Events: the full catalog of what can happen in ZTA

Status: v1 (Session 5). **344 events across 21 domains**, every one playable through at least one of the **26 mini-game types** in `MINIGAMES.md`. 64 are flagged **core** (the proposed first authored-content rollout, not a promise to ship them all in the first prototype).
Machine-readable copy: `docs/data/expanded-event-catalog.json` (keep both in sync; the tables below are generated from it).
Related: `MINIGAMES.md` (how scenes play), `GAME_DESIGN.md` Section 0 (Purpose Charter) and Section 8 (events), `PATH_SYSTEM.md` (events on the Path Line), `LIFE_SYSTEMS.md`.

## 1. What an event is
An **event** is anything that happens *to* the player or that the player runs into: a moment at home, on the street, at work, in a relationship, on stage, in the world. Every event is delivered as a **scene** (see `MINIGAMES.md`): intro, readiness check, approaches, a short mini-game or a choice, a result with a lesson, and an aftermath. Events are the content; scenes are the container; mini-games are the playable layer.

**Event sources** (what can trigger one):

| Source | Meaning | Example |
|---|---|---|
| `scheduled` | Calendar or timers | Rent day, exam day, birthday, festival, tier-gate celebration |
| `state` | The player's stats cross a line | Burnout high → Burnout warning; Health 0 → Hospital stay; low Energy → Slept through the alarm |
| `career` | Career, tier or path activity | Open mic night, Interview, Investor pitch |
| `relationship` | An NPC meter or memory | Birthday forgotten, Friend in need late at night |
| `chain` | The aftermath of an earlier event | Bag stolen → rent short → Landlord at the door |
| `world` | Season, weather, economy | Rainy season, Recession announced, Festival season |
| `path` | A Path Line node attaches a scene | Boss node = headline-show scene |
| `random` | Weighted dice, filtered by the pacing director | Found a wallet, Pickpocket at the market |

## 2. The rules every event must follow
### 2.1 Event Completeness Rule
**No event ships without all of these:**
1. **At least one playable approach**: a mini-game (any of the 26) *or* a Choice Scene (MG-12). Nothing is text-only.
2. **A safe option** that costs something small but avoids the risk (hand it over, take the taxi, ask for help, reschedule).
3. **A lesson seed**: a specific, kind takeaway with a next step. The engine turns it into the final Lesson using the player's weakest readiness input.
4. **Readiness inputs** (what helps and hurts), shown to the player in plain language.
5. **All four outcome tiers** (Flawless, Success, Scraped by, Setback). A Setback is capped (see `MINIGAMES.md` Section 3) and never ends the run.
6. **Auto-resolve and assist support**, inherited from the mini-game shell.

### 2.2 The Purpose Test (run it on every new event, career, and mini-game)
The game exists to help people feel more capable (see `GAME_DESIGN.md` Section 0). An event passes only if the answer to every question is yes:

| # | Question |
|---|---|
| P1 | Does effort or preparation visibly matter (readiness, practice, choices)? |
| P2 | Can skill beat the odds ("Against the odds")? |
| P3 | Is failure survivable, specific, and followed by a next step? |
| P4 | Is there a safe option so the player is never forced into risk? |
| P5 | Does the lesson feel kind and true, never humiliating or identity-based? |
| P6 | Does it respect the player's time (under about 60 s, skippable, caps respected)? |
| P7 | Does it connect to something the player cares about (a Path Line node, a life lane, a relationship, a flag)? |
| P8 | Is it free of dark patterns (no pay-to-win, fake scarcity, guilt, or manipulation)? |
| P9 | If it touches a sensitive topic, does it follow the Care Protocol (Section 5)? |
| P10 | Would it still feel fair and fun on the fifth play? |

### 2.3 Variety rules
- No mini-game is the **primary play** of more than 40% of a domain's events (exceptions: Moral & community and Life stages, which are choice-led by design).
- A career pack uses at least **3 different mini-game types**.
- The same scene has a cooldown (default 6 in-game days) so repeats feel fresh; the pacing director rotates mini-game types.

## 3. Event model (data)
```ts
type Tone = 'threat'|'opportunity'|'social'|'moral'|'everyday'|'crisis'|'milestone';
type EventSource = 'scheduled'|'state'|'career'|'relationship'|'chain'|'world'|'path'|'random';
interface EventDef {
  id: string;                         // kebab-case slug, e.g. 'cm-trouble-on-the-way-home'
  catalogId: string;                  // e.g. 'CM-01' (see tables below)
  domain: string; title: string; tone: Tone; core: boolean;
  trigger: {
    source: EventSource; tags: string[]; conditions: Requirement[];
    weight: number; cooldownDays: number; minTier?: number;
    lifeStages?: ('youth'|'young-adult'|'adult'|'mid-life'|'senior')[];
    seasons?: string[]; settings?: string[]; careers?: string[];
  };
  teaser?: string;                    // one-beat anticipation line ("Something feels off...")
  scene: SceneDef;                    // approaches, readiness, outcomes, lessons (MINIGAMES.md Section 6)
  chain?: { next: { eventId: string; delayDays: number; if?: Requirement[] }[] };
  contentLevel?: { gentleSwapId?: string };   // required for violence-themed events
  care?: { note: string; skippable: true; noGrading: boolean };  // required for sensitive events
}
```
Content lives in `src/content/events/<domain>/<slug>.ts` (shared) or `src/content/packs/<id>/events/` (career/hustle-specific). Engine functions stay pure: `pickEvent(state, rng, now, director)`, `resolveScene(...)`, `applyAftermath(state, event, outcome)`.

## 4. The Event Director (pacing and fairness)
The director decides *what appears and when*, so the game feels alive but never overwhelming.
**Priority order:** scheduled → state-driven → chain follow-ups → career/relationship → world → random.
**Budget:** at most 2 scenes per in-game day (default; the player can lower it). At most 1 Threat or Crisis per day. After any Threat or Crisis, the next scene must be Everyday, Opportunity or Social (a **breather**).
**Rolling mix (per 10 scenes):** 2 to 3 Opportunity, about 2 Social, 2 to 3 Everyday, 0 to 1 Moral, **at most 2 Threat plus Crisis combined**, Milestones as scheduled. The authored catalog already leans this way (Section 6).
**Agency over threat:** safe habits (resting before a late walk, taking a taxi, walking with an ally, a safer neighbourhood, insurance, savings) reduce threat weights by up to half, and the readiness card says so ("Safer routine: fewer late-night scares"). Players can plan their way out of trouble.
**Teasers and the Opportunity Board:** each scene shows a one-beat teaser first. Opportunities (and some scheduled events) appear on the **Opportunity Board** a day ahead so the player can prepare (rehearse, scout, rest, eat, ask a friend). Preparation actions raise readiness for that scene.
**Tier scaling:** conditions and `minTier` keep events relevant (no investor pitch at Tier 0, no street scare once you have a driver and a team).
**Mercy and breathers:** the mercy rule from `MINIGAMES.md` applies. After a heavy scene (Crisis with the Care tag), the director schedules a gentle scene or a Rest Stop.
**Content level:** under *Gentle*, violence-themed events swap to their non-violent versions (see the notes under each table). Under *Standard*, scenes are stylised and non-graphic.
**Life stage gating:** `lifeStages` filters events (First apartment is young-adult; Midlife review is mid-life; Retirement speech is senior). Seasons and settings filter the rest.

### 4.1 Event chains (consequences ripple)
Aftermath creates flags and follow-ups so the world feels connected. Examples (all are optional branches, never traps):

| Chain | What happens |
|---|---|
| One rough night | Trouble on the way home → lost bag → rent short → Rent due, landlord at the door → payment plan → mentor line about resting and routines |
| Lucky break | Stage fright (success) → Scout in the crowd → label call → Contract negotiation → Shady producer deal or Offer negotiation |
| Going viral | A clip takes off → Sponsorship offer **or** Online backlash → Fame vs privacy → Content burnout → Reset |
| Ignored warning | Sleepless week → Burnout warning (ignored) → Hospital stay → Rest Stop on the Path Line → Mental-health day |
| Love story | Meet someone → First date → Meeting the parents → Moving in together → Proposal moment → Wedding planning |
| Rival arc | Rival steals your idea → Show the proof → Rival's public challenge → Reconcile with a rival (or an alliance) |
| Injury pivot | Gym injury or Sports injury recovery → Injury comeback → Career pivot crisis → Fresh Start interview |
| Money spiral and recovery | Unexpected bill → Cash-flow gap → Layoff or contract ends → Regroup → First paycheck |

## 5. Care Protocol (sensitive topics) and excluded content
16 events carry a **Care note** (tag C) and 11 carry a **Gentle swap** (tag G). Rules:
- **Content note first.** A sensitive scene opens with a short, calm content note and a **Skip** option. Skipping never costs anything.
- **No grading for emotional scenes.** Bereavement, break-up, health scares, and mental-health scenes have no pass/fail tier. The result card says *how you showed up* and offers a next step and a supportive NPC.
- **Grief and reflection are not mini-games.** They use Choice Scene (MG-12) or Calm Reset (MG-26) only.
- **Kind mentors, no diagnosing.** Mentor lines reflect what the player did; they never diagnose or lecture. Settings has a plain-language **Support** page pointing to real-world help in general terms.
- **Threats are stylised and optional.** Every threat has a safe option that always works and a Gentle version. No gore, no victim-blaming ("Your lesson is about planning, not about fault").
- **Substances and gambling-style games** stay abstract, gated, off by default, never instructional, never with real money (D-011).
**Never built** (excluded from every pack): self-harm or suicide scenes, sexual violence or abuse depicted on screen, instructions for weapons, hard-drug use or other harm, real-money gambling, content that targets people for who they are, and real-world partisan politics (political events use fictional towns and parties).

## 6. The catalog
**Reading the tables.** ID = domain code plus number. A star (★) marks a **core** launch event. *Plays* lists each approach and the mini-game(s) it uses (`+` means played in sequence). Every row has a safe option and a lesson seed. Domain-level pacing and tone rules are in Section 4.

### 6.1 At a glance

| Domain | Code | Events | Core |
|---|---|---|---|
| Home & daily life | HM | 16 | 4 |
| Commute, street & transport | CM | 17 | 3 |
| Work & Zero Jobs | JB | 18 | 4 |
| Money & housing | MN | 18 | 4 |
| Health & wellbeing | HL | 19 | 5 |
| Family | FM | 15 | 2 |
| Friends & community | FR | 11 | 1 |
| Romance | RM | 16 | 4 |
| Rivals & mentors | RV | 10 | 2 |
| Career (any path) | CR | 19 | 5 |
| Performance & creative | PF | 23 | 8 |
| Business & enterprise | BZ | 18 | 2 |
| Sports & competition | SP | 17 | 3 |
| Study & professional | ST | 20 | 3 |
| Public service & campaigns | PS | 15 | 0 |
| Online & fame | ON | 16 | 3 |
| Side hustles & contests | HU | 21 | 5 |
| World, weather & seasons | WD | 15 | 2 |
| Travel & adventure | TR | 12 | 1 |
| Moral & community | MR | 14 | 1 |
| Life stages & legacy | LG | 14 | 2 |
| **Total** | | **344** | **64** |

**Tone mix of the catalog:** Opportunity 96 (28%), Everyday 85 (25%), Social 58 (17%), Crisis 46 (13%), Milestone 26 (8%), Moral 20 (6%), Threat 13 (4%). Threat plus Crisis together are 17%, under the 25% ceiling.

### 6.2 Home & daily life (HM)
Small moments at home that teach resourcefulness. Mostly Everyday tone.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| HM-01 | ★ Slept through the alarm | Wake up late before something important | Everyday | Sprint there → MG-01; Call ahead → MG-05 | Energy, Discipline, Allies | Message them and reschedule | Backup alarm and an earlier night before big days |
| HM-02 | ★ Kitchen disaster | Cooking at home goes wrong | Everyday | Rescue the dish → MG-03+MG-04 | Cooking, Calm | Order cheap takeaway | Slow down on the steps you rush |
| HM-03 | Fire in the kitchen | Pan fire when focus is low | Crisis | Contain it → MG-04; Get out and call → MG-12 | Calm, Cooking, Gear | Leave and call emergency services | Lid on, heat off, leave if unsure |
| HM-04 | ★ Power cut at home | Lights go out in the evening | Everyday | Fix the fuse → MG-09; Make the best of it → MG-12 | Tech, Gear, Calm | Candle plus a call to a friend | Know where the fuse box is |
| HM-05 | Leaking pipe | Water on the floor | Crisis | Stop the leak → MG-09; Mop and report → MG-08 | Handy, Gear, Money | Call the landlord | Learn the stopcock and report early |
| HM-06 | Cracked phone before a call | Screen breaks before a key call | Everyday | Quick fix → MG-17; Borrow one → MG-05 | Tech, Money, Allies | Borrow a phone | Back things up; small repairs are learnable |
| HM-07 | Locked out at night | Keys missing at the door | Everyday | Retrace your steps → MG-11; Call a friend → MG-05 | Attention, Allies | Wait at a cafe for the spare | Leave a spare with someone you trust |
| HM-08 | Noisy neighbours | Party next door before a big day | Social | Knock politely → MG-05; Earplugs and rest → MG-26 | Confidence, Energy, Reputation | Earplugs and an early night | Say what you need, kindly and early |
| HM-09 | Laundry disaster | Colours bleed before an interview | Everyday | Treat the stain → MG-20 | Handy, Calm | Wear your second-best outfit | Sort first, panic never |
| HM-10 | Moving day | You move to a new place | Everyday | Pack the van → MG-18; Plan the route → MG-19 | Fitness, Allies, Money | Hire movers | Ask friends early and pack smart |
| HM-11 | Hosting dinner | Friends or family come over | Social | Time the courses → MG-24; Keep it simple → MG-12 | Cooking, Calm | Order in and enjoy the company | Simple done well beats fancy done rushed |
| HM-12 | ★ Grocery budget stretch | Money is tight this week | Everyday | Plan the basket → MG-16 | Money, Discipline | Cheap staples and leftovers | Planning saves more than coupons |
| HM-13 | Suspicious text message | A link says you won a prize | Threat | Spot the fake → MG-11 | Street smarts, Attention | Delete and report it | Urgent plus too good to be true means pause |
| HM-14 | Garden in bloom | A hobby plant finally flowers | Opportunity | Tend it right → MG-03 | Patience, Hobby skill | Enjoy it and take a photo | Slow effort compounds quietly |
| HM-15 | Surprise visitor | Someone drops by and the home is messy | Everyday | Tidy sprint → MG-08 | Energy, Allies | Take them out for coffee | A few minutes of prep beats a week of dread |
| HM-16 | Wi-Fi dies at a deadline | Connection drops with work due | Everyday | Troubleshoot → MG-09; Hotspot plan → MG-19 | Tech, Calm | Work offline and email an update | Communicate early when tools fail |

### 6.3 Commute, street & transport (CM)
Getting from A to B. Threat scenes are capped (see pacing), and every one has a safe option and a non-violent Gentle version.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| CM-01 | ★ Trouble on the way home (G) | Late walk home in a rough area | Threat | Run → MG-01; Talk it out → MG-05; Stand firm → MG-07 | Energy, Street smarts, Confidence, Allies | Hand it over (lose about 40 coins) | Rest first, take a taxi, or walk with a friend |
| CM-02 | ★ Missed the bus | Late for an interview or a gig | Everyday | Shortcut run → MG-01; Plan another route → MG-19 | Energy, Fitness, Money | Pay for a cab | Leave 10 minutes earlier for important things |
| CM-03 | ★ Pickpocket at the market (G) | Crowded market stall area | Threat | Spot them → MG-11 | Street smarts, Attention | Keep valuables zipped inside | Awareness beats speed |
| CM-04 | Packed train, your stop is next | Rush hour on public transport | Everyday | Push through politely → MG-01; Ask for room → MG-05 | Fitness, Confidence | Get off one stop early | Polite words open more doors than elbows |
| CM-05 | Flat tyre on the way | Bike or car trouble before a gig | Everyday | Change it → MG-09; Call for help → MG-05 | Handy, Gear, Money | Call roadside help | Check tyres before long trips |
| CM-06 | Lost in a new neighbourhood | Wrong turn in an unfamiliar area | Everyday | Find the route → MG-19; Ask a local → MG-13 | Attention, Confidence | Use a paid map app or taxi | Asking is a skill, not a weakness |
| CM-07 | Taxi overcharge | A driver quotes a price that feels off | Everyday | Haggle → MG-15 | Street smarts, Confidence | Ask the fare up front next time | Agree the price before you ride |
| CM-08 | Heavy rain on the commute | Storm before something important | Everyday | Dash → MG-01; Plan shelter stops → MG-19 | Energy, Gear | Wait it out and message ahead | A spare layer is cheap insurance |
| CM-09 | Last bus is gone | Stranded late at night | Everyday | Plan the route → MG-19; Call a friend → MG-05 | Allies, Money | Share a cab with a friend | Know your options before you need them |
| CM-10 | Bike courier dash | A rush delivery weaves through traffic | Opportunity | Weave through → MG-06 | Driving, Nerve, Gear | Take the slower safe route | Speed only counts if you arrive safely |
| CM-11 | Road rage (G) | A driver confronts you on the road | Threat | De-escalate → MG-05; Pull away → MG-06 | Calm, Confidence | Drive on and avoid eye contact | You never have to win this one |
| CM-12 | Fare inspector | You are caught without a ticket | Everyday | Explain → MG-05 | Confidence, Reputation | Pay the fine | Small honest mistakes are fixable |
| CM-13 | Loose dog on the path | A dog charges toward you | Threat | Stay calm and back away → MG-01; Calm it down → MG-26 | Calm, Fitness | Step behind a gate or car | Slow, calm movement beats sprinting |
| CM-14 | Feeling followed (C) | Someone seems to follow you at night | Threat | Reach a busy place → MG-11; Call someone → MG-05 | Street smarts, Allies | Walk into a busy shop and call a friend | Trust your instincts and go where people are |
| CM-15 | Breakdown on the road | Car stops on a quiet road | Crisis | Diagnose it → MG-09; Call it in → MG-05 | Mechanics, Gear | Call roadside help | Prepare a small car kit |
| CM-16 | Parking dispute | Someone blocks you in | Social | Negotiate → MG-05 | Confidence, Calm | Ask a neighbour or wait | Calm requests work better than demands |
| CM-17 | Help a stranger with directions | A lost visitor asks for help | Opportunity | Give clear directions → MG-13 | Attention, Empathy | Point them to a map | Small kindness builds the community you live in |

Notes: **CM-01 (G)**: Replace with a lost bag or a pickpocket on the main road. **CM-03 (G)**: Replace with a hawker overcharging you. **CM-11 (G)**: Replace with a parking dispute. **CM-14 (C)**: Never graded as failure; the safe option always works; no violence is shown.

### 6.4 Work & Zero Jobs (JB)
Survival work and everyday workplaces. These scenes teach Business and Discipline and keep the player from ever being stuck.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| JB-01 | ★ Dinner rush | Food job or stall shift | Everyday | Cook and serve → MG-08+MG-03 | Cooking, Energy, Gear, Discipline | Ask a coworker to cover plating | Prep ahead and keep stations tidy |
| JB-02 | ★ Delivery rush hour | Many orders at once | Everyday | Plan the route → MG-19; Dash → MG-06 | Driving, Energy, Gear | Decline the last order | Batch nearby drops to save time |
| JB-03 | ★ Wrong order, angry customer | A mix-up at the counter | Social | Calm them → MG-13; Fix it fast → MG-08 | Calm, Cooking, Confidence | Offer a refund | Listen first, fix second |
| JB-04 | ★ Unfair boss | You are blamed for something you did not do | Moral | Speak up → MG-05; Document it → MG-12 | Confidence, Reputation | Write it down and talk to HR | Facts stay calm when feelings run hot |
| JB-05 | Till does not balance | Cash is off at close | Everyday | Find the error → MG-11 | Attention, Business | Report it honestly | Count twice, report fast |
| JB-06 | Heavy lifting shift | A warehouse or moving job | Everyday | Pace yourself → MG-22; Lift smart → MG-18 | Fitness, Energy | Ask for a trolley or a teammate | Technique beats strength |
| JB-07 | Night shift fatigue | Long hours with falling focus | Everyday | Stay sharp → MG-22; Power nap → MG-26 | Energy, Discipline | Take your break | Rest is part of performance |
| JB-08 | Abusive caller | Call-centre customer lashes out | Social | De-escalate → MG-13 | Calm, Confidence | Escalate to a supervisor | You are not a punching bag; boundaries are skills |
| JB-09 | Night patrol | Security guard round | Everyday | Spot the issue → MG-11; Radio it in → MG-05 | Attention, Calm | Call a supervisor | Report, do not chase |
| JB-10 | Event staff chaos | Doors open and the crowd arrives | Everyday | Juggle the tasks → MG-24; Triage the queue → MG-08 | Energy, Discipline | Ask a lead for help | Prioritise out loud |
| JB-11 | Found something valuable at work | A cleaner finds an item | Moral | Hand it in or keep it → MG-12 | Values | Hand it in and note it | Integrity is reputation that compounds |
| JB-12 | Credit stolen | A coworker presents your idea | Social | Speak up → MG-05; Show the record → MG-21 | Confidence, Reputation | Raise it privately | Keep a record of your work |
| JB-13 | Shift swap request | A coworker asks you to cover | Social | Decide → MG-12 | Energy, Relationships | Offer a different day | Say yes only when you can mean it |
| JB-14 | Trial day | First day at a new job | Opportunity | Show your skills → MG-03+MG-08 | Skills, Confidence, Preparation | Ask questions early | Curiosity reads as competence |
| JB-15 | Tutoring a struggling student | A learner is stuck | Opportunity | Explain it → MG-13; Quiz it → MG-14 | Patience, Subject skill | Break it into smaller steps | Teaching is the fastest way to learn |
| JB-16 | Overtime offer | Extra shift for extra pay | Everyday | Weigh it up → MG-16 | Energy, Money | Decline politely | Money is not worth burnout |
| JB-17 | Wiring a small job | Handyman job with a fault | Everyday | Trace the fault → MG-09 | Handy, Gear | Call a licensed colleague | Safety first, pride second |
| JB-18 | Pay dispute | Wages are late or short | Crisis | Make your case → MG-05 | Confidence, Business | File a formal complaint | Keep records and use proper channels |

### 6.5 Money & housing (MN)
Rent, bills, debt, windfalls and big purchases. Financial literacy is taught in plain language, never preached.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| MN-01 | ★ Rent due, landlord at the door | Rent is unpaid | Crisis | Negotiate → MG-05 | Reputation, Relationships, Confidence | Pay part and agree a plan | Talk early and bring a plan |
| MN-02 | ★ Unexpected bill | A repair or fee lands | Crisis | Rebalance → MG-16 | Money, Discipline | Use the emergency fund | Small buffers prevent big stress |
| MN-03 | Bank loan meeting | You ask for a loan | Opportunity | Make your case → MG-05+MG-16 | Business, Reputation | Start with a smaller loan | Know the numbers before you ask |
| MN-04 | ★ Prize-call scam | A caller says you won money | Threat | Spot the tricks → MG-11 | Street smarts | Hang up and block | Real prizes never ask for fees |
| MN-05 | Lucky windfall | Unexpected money arrives | Opportunity | Decide → MG-12; Split it → MG-16 | Discipline, Values | Save half first | Decide before the excitement fades |
| MN-06 | Debt collector call (C) | An overdue account follows up | Crisis | Negotiate a plan → MG-05 | Confidence, Business | Ask for terms in writing | Calm facts beat avoidance |
| MN-07 | ★ Buying a car | A seller sets a price | Opportunity | Haggle → MG-15; Check it over → MG-11 | Business, Mechanics | Walk away | The best leverage is the willingness to leave |
| MN-08 | Flatmate misses rent | Shared bills strain | Social | Talk it through → MG-13 | Empathy, Confidence | Agree a short written plan | Ask clearly, listen fully |
| MN-09 | Eviction notice (C) | You must move soon | Crisis | Find a place → MG-19; Negotiate time → MG-05 | Money, Allies | Stay with family or a friend | A setback with a plan is still progress |
| MN-10 | Insurance claim | You file a claim | Everyday | File it right → MG-04 | Attention, Discipline | Ask the insurer to review | Keep copies of everything |
| MN-11 | Savings goal reached | You hit a personal target | Milestone | Celebrate and choose → MG-12 | Discipline | Bank it and set a new goal | Progress that is visible feels real |
| MN-12 | Investment tip | A friend promises easy returns | Moral | Check the evidence → MG-21 | Business, Attention | Invest only what you can afford to lose | If it sounds easy, check twice |
| MN-13 | Market crash | Prices fall fast | Crisis | Rebalance → MG-16 | Discipline, Business | Hold and wait | Plans beat panic |
| MN-14 | Flash sale temptation | A sale pressures you to buy now | Everyday | Breathe and decide → MG-10; Decide → MG-12 | Discipline, Confidence | Sleep on it | Urgency is often marketing |
| MN-15 | Crowdfunding campaign | You launch a funding page | Opportunity | Build the pitch → MG-20; Tell the story → MG-05 | Marketing, Confidence | Start with friends and family | Clear stories beat loud ones |
| MN-16 | Pawn shop deal | You sell an item for cash | Everyday | Haggle → MG-15 | Business, Confidence | Keep the item | Know the item's value before you walk in |
| MN-17 | Viewing an apartment | A landlord shows a flat | Opportunity | Spot the problems → MG-11; Negotiate → MG-15 | Attention, Business | Ask for a second visit | Look for what the photos hide |
| MN-18 | Tax time | Forms are due | Everyday | File correctly → MG-04+MG-16 | Business, Discipline | Ask a trusted friend or an accountant | Keep receipts as you go |

Notes: **MN-06 (C)**: No threats or shame; mentor tone stays kind. **MN-09 (C)**: Never a game over; housing ladder always has a free fallback.

### 6.6 Health & wellbeing (HL)
Body and mind. Mental health is treated respectfully and practically; no diagnosis, no shame. Outcomes here use 'how you showed up' language instead of pass/fail.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| HL-01 | ★ Burnout warning | Burnout meter is high | Crisis | Reset → MG-26; Plan a rest stop → MG-12 | Discipline, Happiness | Take the day off | Rest is a strategy, not a reward |
| HL-02 | ★ Hospital stay (C) | Health reaches 0 | Crisis | Recovery plan → MG-12+MG-16 | Money, Relationships | Accept care and rest | Health is the base of every other goal |
| HL-03 | Gym injury | You overdid it in training | Crisis | Rehab routine → MG-04 | Fitness, Discipline | See a physio and rest | Progress needs recovery |
| HL-04 | Food poisoning | A bad meal knocks you out | Everyday | Recover well → MG-26 | Health, Allies | Ask a friend to help | Rest, fluids, ask for help |
| HL-05 | Flu season | Everyone around you is sick | Everyday | Prepare and decide → MG-12 | Health, Discipline | Stay home when ill | Rest early, stop it spreading |
| HL-06 | Doctor visit | A check-up or a symptom | Everyday | Explain clearly → MG-05 | Confidence, Preparation | Bring notes | Clear notes get clear answers |
| HL-07 | ★ Mental-health day (C) | You feel overwhelmed | Everyday | Reset → MG-26; Reach out → MG-12 | Happiness, Relationships | Call a trusted person | Asking for support is strength |
| HL-08 | ★ Panic before the big thing | Heart racing before a performance | Crisis | Breathe → MG-10 | Confidence, Preparation | Step out and take a short pause | Slow breath, slow mind |
| HL-09 | Sleepless week | Stress keeps you awake | Everyday | Wind down → MG-26 | Discipline, Happiness | Pause screens and rest | Sleep is a performance skill |
| HL-10 | Sports injury recovery | Slow return to play | Everyday | Rehab pace → MG-22 | Discipline, Fitness | Do the plan, not the highlight | Patience protects the long game |
| HL-11 | Allergy flare | A reaction starts | Everyday | Find the trigger → MG-11 | Attention, Health | Move away and take medicine | Notice patterns early |
| HL-12 | Healthy cooking challenge | A friend dares you to cook well | Opportunity | Balance the plate → MG-20 | Cooking, Health | Pick a familiar recipe | Variety, colour, simple prep |
| HL-13 | Morning run | A steady jog challenge | Opportunity | Keep your pace → MG-22 | Fitness, Discipline | Walk-run mix | Consistency beats intensity |
| HL-14 | Therapy or counselling session (C) | You choose to talk to someone | Everyday | Open up → MG-13 | Happiness, Confidence | Shorten the session | Support is a skill you can build |
| HL-15 | Bad news at a check-up (C) | A result needs follow-up | Crisis | Ask good questions → MG-13 | Calm, Relationships | Bring a friend | One step at a time |
| HL-16 | ★ Someone collapses nearby | A stranger falls ill | Crisis | Call and help → MG-08 | Calm, First aid skill | Call emergency services first | Calling for help is the first act of help |
| HL-17 | Craving at the party (C) | Temptation in a social setting | Social | Hold your ground → MG-10; Decide → MG-12 | Discipline, Confidence | Leave early with a friend | You can say no without a speech |
| HL-18 | Heat wave | Hot days drain you | Everyday | Pace your day → MG-22 | Health, Energy | Rest in shade | Plan around the weather |
| HL-19 | Dentist visit | Anxiety about a routine visit | Everyday | Reset → MG-26 | Calm | Bring music | Small fears shrink when faced |

Notes: **HL-02 (C)**: Never game over; costs are capped and care is always available. **HL-07 (C)**: Mentor line points to real-world support in settings; no diagnosing. **HL-14 (C)**: No scoring; reflect and grow only. **HL-15 (C)**: Reflective scene; no pass/fail. **HL-17 (C)**: Substance themes stay abstract and never instructional.

### 6.7 Family (FM)
Family helps early and creates obligations later. Bereavement is a reflective scene with no mini-game and no grading.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| FM-01 | Parent needs a loan | A parent asks for money | Moral | Weigh it up → MG-16; Talk it through → MG-13 | Money, Relationships | Offer smaller help and time | Support can take many forms |
| FM-02 | Graduation clashes with a gig | Two big dates collide | Social | Plan it → MG-19; Decide → MG-12 | Relationships, Discipline | Attend and record the gig later | Some moments only happen once |
| FM-03 | ★ Family dinner argument | Tension at the table | Social | Keep the peace → MG-13 | Empathy, Calm | Take a short walk | Seek to understand before you reply |
| FM-04 | Grandparent's recipe | An elder teaches you a family dish | Opportunity | Copy the steps → MG-04 | Cooking, Patience | Write it down together | Traditions are shared skills |
| FM-05 | Parents worry about your dream | They question your path | Social | Explain your plan → MG-05; Listen first → MG-13 | Confidence, Preparation | Invite them to a show | Show progress with evidence |
| FM-06 | Little sibling needs homework help | A child asks for help | Opportunity | Make it clear → MG-14 | Patience, Subject skill | Look it up together | Teaching builds confidence both ways |
| FM-07 | Family emergency call | A relative needs you now | Crisis | Get there fast → MG-19; Decide → MG-12 | Money, Allies | Send help while you arrange travel | Presence is a priority; plans can flex |
| FM-08 | Birthday forgotten | You missed a loved one's day | Social | Apologise well → MG-13 | Empathy, Relationships | Make a plan to celebrate | A real apology names the harm |
| FM-09 | Family business offer | A relative offers you a role | Opportunity | Negotiate → MG-05 | Business, Relationships | Ask for a trial | Mix love and clear terms |
| FM-10 | Holiday gathering | The whole family comes together | Social | Keep it flowing → MG-24 | Cooking, Calm | Share tasks | Hosting is teamwork |
| FM-11 | ★ Bereavement (C) | A relative passes away | Crisis | Reflect → MG-12 | Relationships, Happiness | Take time and lean on others | Grief is love with nowhere to go |
| FM-12 | New baby arrives | Parenting begins | Milestone | Survive the first night → MG-24 | Energy, Relationships | Ask for help | Support teams make sleep possible |
| FM-13 | Toddler tantrum | A small child melts down | Social | Calm them → MG-13 | Patience, Calm | Take a breather | Name the feeling, then the plan |
| FM-14 | Teen conflict | An older child pushes back | Social | Listen first → MG-13; Set the boundary → MG-05 | Empathy, Confidence | Take a pause | Boundaries and listening can coexist |
| FM-15 | Lost pet | A pet is missing | Crisis | Search the area → MG-11; Post and ask → MG-19 | Attention, Allies | Ask neighbours | Systematic search beats panic |

Notes: **FM-11 (C)**: No mini-game, no grading; skip allowed; mentor offers quiet support.

### 6.8 Friends & community (FR)
Loyalty, fun and growth with friends and neighbours. These scenes keep life from being all work.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| FR-01 | Friend's band needs a drummer | A pal asks you to fill in | Opportunity | Keep the beat → MG-02 | Rhythm, Confidence | Offer one song only | Say yes to small stretches |
| FR-02 | Friend in need late at night | A friend calls upset | Social | Listen well → MG-13 | Empathy, Energy | Offer to meet tomorrow | Presence beats solutions |
| FR-03 | Friend borrows money | A pal asks to borrow | Moral | Decide → MG-12; Set terms → MG-05 | Money, Relationships | Offer a smaller gift | Clear terms protect both |
| FR-04 | Old friend reunion | You meet someone from your past | Social | Reconnect → MG-13 | Empathy, Confidence | Keep it short | Things change; so can you |
| FR-05 | Surprise party planning | You plan a party for a friend | Opportunity | Run it → MG-24 | Planning, Allies | Keep it small | A shared plan makes it fun |
| FR-06 | Group chat drama | Misreading tone causes a fight | Social | Calm it → MG-13 | Empathy, Confidence | Call instead of typing | Voices carry more than text |
| FR-07 | ★ Peer pressure on a big night | Friends push you to go out before an important day | Social | Say no kindly → MG-05; Decide → MG-12 | Discipline, Confidence | Join for one hour | Good friends respect your goals |
| FR-08 | Neighbourhood clean-up | A community day | Opportunity | Tackle tasks → MG-08 | Energy, Allies | Bring snacks | Helping makes you known and liked |
| FR-09 | Community talent night | A local stage | Opportunity | Perform → MG-02+MG-10 | Performance, Confidence | Bring a friend | First stages build later ones |
| FR-10 | Introduce two friends | You connect two people | Opportunity | Match them → MG-12 | Networking, Empathy | Invite both to a casual meal | Being a connector pays back |
| FR-11 | Friend moves away | A close friend leaves | Social | Say goodbye well → MG-13 | Empathy | Plan a call date | Distance changes things, not love |

### 6.9 Romance (RM)
Healthy relationship modelling: boundaries, consent and communication. No coercive mechanics; break-ups are handled with care.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| RM-01 | ★ Meet someone | A spark at a place you love | Social | Start a chat → MG-13 | Confidence, Empathy | Say hi and leave a number | Interest shows in listening |
| RM-02 | First date plan | You choose where to go | Opportunity | Plan it → MG-19; Choose → MG-12 | Money, Empathy | Pick somewhere comfortable | Plan for them, not to impress |
| RM-03 | ★ First date conversation | You sit down together | Social | Find common ground → MG-05 | Confidence, Empathy | Ask open questions | Curiosity is charming |
| RM-04 | Date night on a budget | Money is tight | Everyday | Be creative → MG-16 | Money, Empathy | Cook at home | Thoughtful beats expensive |
| RM-05 | Cooking for a date | You cook dinner | Opportunity | Time it → MG-03+MG-08 | Cooking, Calm | Choose a simple menu | Calm hosts make guests relax |
| RM-06 | Meeting the parents | An important introduction | Social | Charm and be honest → MG-05 | Confidence, Empathy | Bring a small gift | Be yourself, prepared |
| RM-07 | Jealous moment | A misunderstanding stirs jealousy | Social | Talk it out → MG-13 | Empathy, Calm | Take a pause first | Name feelings without blame |
| RM-08 | ★ Argument and make-up | A real disagreement | Social | Repair it → MG-13 | Empathy, Confidence | Take a break and come back | Repair beats being right |
| RM-09 | Anniversary | A milestone to mark | Opportunity | Plan a surprise → MG-19 | Planning, Money | A simple heartfelt gesture | Effort shows care |
| RM-10 | Long-distance strain | Time apart wears on you | Social | Stay close → MG-13 | Discipline, Empathy | Schedule regular calls | Consistency builds trust |
| RM-11 | Asking someone out | You gather courage | Social | Breathe → MG-10; Ask → MG-05 | Confidence, Calm | Start as a friend | Courage is acting while nervous |
| RM-12 | Moving in together | A shared home | Milestone | Merge the homes → MG-18; Share the budget → MG-16 | Relationships, Money | Try a trial month | Discuss money and space early |
| RM-13 | Partner's dream vs yours | Two goals compete | Moral | Find a plan → MG-05 | Empathy, Business | Alternate priorities | Support is a two-way road |
| RM-14 | ★ Break-up (C) | A relationship ends | Crisis | Reflect → MG-12; Talk it out → MG-13 | Relationships, Happiness | Lean on friends and family | Endings can be kind |
| RM-15 | Proposal moment | You choose to commit | Milestone | Choose → MG-12 | Relationships | Take your time | Commitment is a choice made daily |
| RM-16 | Wedding planning | A big shared event | Milestone | Plan the day → MG-16+MG-24 | Planning, Money | Keep it small | Keep the point: the marriage |

Notes: **RM-14 (C)**: No scoring; mentor and friends appear; no rival-blame framing.

### 6.10 Rivals & mentors (RV)
People who push you or guide you. Rivals can become allies; mentors deliver honest, evidence-based encouragement.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| RV-01 | ★ Rival steals your idea | Someone copies your work | Social | Show the proof → MG-21; Confront calmly → MG-05 | Reputation, Confidence | Speak with the mentor first | Keep drafts and dates |
| RV-02 | Rival's public challenge | A rival calls you out | Social | Answer calmly → MG-05 | Confidence, Preparation | Decline kindly | You choose when to compete |
| RV-03 | Rival needs help | A rival is in trouble | Moral | Decide → MG-12 | Values, Reputation | Offer a small kindness | Character shows when no one is watching |
| RV-04 | ★ Mentor's honest critique | A mentor gives blunt feedback | Social | Hear it out → MG-13 | Confidence, Humility | Ask for examples | Good feedback is a gift |
| RV-05 | Mentor masterclass | A mentor teaches you something rare | Opportunity | Absorb it → MG-04+MG-14 | Preparation, Skill | Take notes | Learning compounds when you teach it back |
| RV-06 | Mentor's test | A mentor sets a skill check | Opportunity | Skill check → MG-14 | Skill, Confidence | Ask to try again later | Failing a test shows what to practise |
| RV-07 | Mentor introduces you | A mentor opens a door | Opportunity | Make an impression → MG-05 | Preparation, Networking | Thank them in writing | Credibility transfers; honour it |
| RV-08 | Rival's sabotage | Something goes wrong and looks planned | Threat | Trace it → MG-21; Fix it → MG-09 | Attention, Tech | Report it calmly | Evidence first, accusation later |
| RV-09 | Reconcile with a rival | Rivalry cools | Social | Find common ground → MG-13 | Empathy, Confidence | Share credit publicly | Rivals can become allies |
| RV-10 | Mentee asks for help | A newcomer looks up to you | Opportunity | Teach clearly → MG-13; Quiz them → MG-14 | Patience, Skill | Point them to resources | Teaching reflects your growth |

### 6.11 Career (any path) (CR)
Scenes any career can use: interviews, pitches, reviews, deadlines, networking. Career packs reuse these and add their own.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| CR-01 | ★ Interview | A job or pivot interview | Opportunity | Answer well → MG-05 | Skills, Confidence, Preparation | Reschedule if sick | Prepare three stories |
| CR-02 | Offer negotiation | A job offer arrives | Opportunity | Negotiate terms → MG-05+MG-15 | Business, Confidence | Ask for time | Everything is negotiable, politely |
| CR-03 | Elevator pitch | A chance meeting with a decision maker | Opportunity | Pitch → MG-10+MG-05 | Confidence, Preparation | Ask for a card | Lead with the value |
| CR-04 | Performance review | Your boss reviews your work | Social | Respond → MG-13; Present proof → MG-05 | Reputation, Confidence | Ask for a follow-up | Keep a win log |
| CR-05 | Promotion chance | A higher role opens | Opportunity | Make your case → MG-05+MG-14 | Skills, Reputation | Apply next cycle | Ask for feedback either way |
| CR-06 | ★ Layoff or contract ends (C) | A role disappears | Crisis | Regroup → MG-12+MG-16 | Money, Allies | Use savings and apply widely | A setback is a pivot point |
| CR-07 | ★ Networking event | A room full of strangers | Opportunity | Work the room → MG-05; Spot the right person → MG-11 | Confidence, Networking | Meet one person only | Ask good questions |
| CR-08 | ★ Deadline crunch | Many tasks and little time | Everyday | Juggle → MG-24; Triage → MG-08 | Discipline, Energy | Ask for an extension early | Say so early; options narrow later |
| CR-09 | Team presentation | You present to colleagues | Everyday | Deliver it → MG-10+MG-05 | Confidence, Preparation | Present a shorter version | Practice out loud |
| CR-10 | Cold outreach | You message a stranger for help | Opportunity | Write it well → MG-20 | Networking, Confidence | Send fewer, better notes | Short, specific, warm |
| CR-11 | Skill assessment | A test of your craft | Everyday | Test → MG-14 | Skill, Preparation | Reschedule | Practice reveals gaps |
| CR-12 | Client wants a refund | A customer is unhappy | Social | Listen and fix → MG-13; Negotiate → MG-05 | Calm, Business | Offer a partial credit | Fix the problem, keep the relationship |
| CR-13 | Team conflict | Two colleagues clash | Social | Mediate → MG-13 | Empathy, Confidence | Ask a manager to help | Focus on the work, not the person |
| CR-14 | Industry conference | A busy event | Opportunity | Plan the day → MG-19; Meet people → MG-05 | Networking, Energy | Pick three sessions | Quality over quantity |
| CR-15 | Gatekeeper says no | A door closes | Social | Reframe it → MG-13; Try another door → MG-12 | Confidence, Networking | Ask for feedback | No is information, not identity |
| CR-16 | ★ Imposter moment | You doubt you belong | Social | Reset → MG-26; Review the Proof Wall → MG-12 | Confidence, Proof Wall | Talk to your mentor | Facts beat feelings; look at what you did |
| CR-17 | Award nomination | Recognition is near | Milestone | Accept with grace → MG-10 | Confidence | Thank people first | Gratitude travels |
| CR-18 | Fresh Start interview | A pivot into a new field | Opportunity | Show what carries over → MG-05 | Transferable skills, Confidence | Ask for a taster project | Highlight what carries over |
| CR-19 | Side project goes public | A hobby gets attention | Opportunity | Launch it → MG-20 | Skill, Marketing | Share with friends first | Ship small, learn fast |

Notes: **CR-06 (C)**: Mentor focuses on what carries over; never game over.

### 6.12 Performance & creative (PF)
Stage, studio and studio-like creative work. The Musician pack (first career) is drawn largely from here.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| PF-01 | ★ Stage fright | Before a big show | Crisis | Breathe then play → MG-10+MG-02 | Confidence, Rehearsal, Performance | Step aside for a minute | Rehearse and ritual calm nerves |
| PF-02 | ★ Open mic night | First live performance | Opportunity | Perform → MG-02 | Performance, Songs, Rehearsal | Play one song only | Feedback is data, not a verdict |
| PF-03 | ★ Scout in the crowd | Someone from the industry is watching | Opportunity | Play your best → MG-02 | Performance, Songs quality, Rehearsal | Play your most familiar song | Luck favours the prepared |
| PF-04 | ★ Power cut mid-gig | The sound dies on stage | Crisis | Fix the board → MG-09; Go acoustic → MG-02 | Tech, Gear, Calm | Improvise a short acoustic set | Stay calm and keep the audience with you |
| PF-05 | Rain ruins the busking session | Weather turns | Everyday | Move under shelter → MG-19; Play through it → MG-02 | Gear, Discipline | Pack up and try tomorrow | Always have a plan B spot |
| PF-06 | Move-on order | A police officer or manager asks you to leave | Everyday | Explain politely → MG-05 | Confidence, Reputation | Move and return later | Know the local rules |
| PF-07 | Equipment fails mid-song | An amp or string breaks | Everyday | Swap and tune → MG-25; Quick fix → MG-09 | Tech, Gear | Switch to a vocal-only bit | Carry spares |
| PF-08 | ★ Songwriting block | Ideas dry up | Everyday | Mix ideas → MG-20 | Songwriting, Calm | Take a walk | Constraints help creativity |
| PF-09 | Co-write session | You write with another artist | Social | Blend ideas → MG-13+MG-20 | Songwriting, Empathy | Co-write one verse | Listening makes better songs |
| PF-10 | ★ Studio time ticking | Paid hours are running out | Everyday | Record the take → MG-03+MG-25 | Performance, Production, Money | Book another day | Rehearse before you pay |
| PF-11 | ★ Mixing the demo | Balance the tracks | Everyday | Tune it → MG-25 | Production, Gear | Ask for a friend's ears | Take breaks to keep your ears fresh |
| PF-12 | ★ Shady producer deal | A producer offers unclear terms | Moral | Read the clauses → MG-11; Negotiate → MG-05 | Business, Reputation | Ask for a lawyer | Read everything, ask questions |
| PF-13 | Fan meet-and-greet | A fan shares a story | Social | Listen → MG-13 | Empathy, Confidence | Keep it short and warm | Your work matters to people |
| PF-14 | Soundcheck crisis | Monitors are wrong before doors | Everyday | Fix and tune → MG-09+MG-25 | Tech, Calm | Ask the venue tech | Check sound early |
| PF-15 | Dance routine blackout | You forget a step mid-routine | Everyday | Recall → MG-04; Improvise → MG-12 | Memory, Calm | Smile and recover | Recovery is part of performance |
| PF-16 | Audition tape | A recorded audition | Opportunity | Record it → MG-02+MG-13 | Performance, Preparation | Record another take | Natural beats perfect |
| PF-17 | Heckler | A crowd member disrupts your set | Social | Reply with humour → MG-05 | Confidence, Wit | Ignore and continue | Stay in command of the room |
| PF-18 | Joke bombs | A bit gets silence | Social | Recover → MG-26; Pivot → MG-12 | Confidence, Calm | Move on to the next bit | Failing live is how you learn timing |
| PF-19 | Commission negotiation | A client wants a custom piece | Opportunity | Agree the scope → MG-05+MG-15 | Business, Confidence | Quote a deposit | Define the scope |
| PF-20 | Gallery opening | Your first public show | Milestone | Meet guests → MG-05+MG-13 | Confidence, Preparation | Bring a friend | Talk about the work, not just the price |
| PF-21 | Photo shoot light shift | Light changes in the middle of a shoot | Everyday | Adjust → MG-25 | Photography, Calm | Reschedule | Learn to read light |
| PF-22 | Costume tear | A wardrobe issue before the show | Everyday | Stitch it → MG-17 | Handy, Calm | Ask for a spare | Pin it and carry on |
| PF-23 | Festival slot | A big stage appears | Milestone | Perform → MG-02; Manage the set → MG-24 | Performance, Stamina | Play a shorter set | Pacing is a skill |

### 6.13 Business & enterprise (BZ)
Stalls, shops, restaurants and companies. These scenes teach cash flow and people skills.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| BZ-01 | ★ Stall opening day | First day of your stall | Opportunity | Set up → MG-18; Serve → MG-08 | Business, Energy | Open for half a day | Small starts teach big lessons |
| BZ-02 | Supplier raises prices | Costs go up | Everyday | Negotiate → MG-15 | Business, Reputation | Find an alternative supplier | Relationships are leverage |
| BZ-03 | Staff member quits | A team member resigns | Social | Talk it through → MG-13 | Empathy, Business | Offer a trial schedule change | Exit talks teach culture |
| BZ-04 | Choosing your first hire | You pick between candidates | Opportunity | Weigh the evidence → MG-21 | Business, Attention | Start with a trial | Hire for attitude and skill |
| BZ-05 | Customer review blast | A viral review appears | Social | Reply with care → MG-05; Learn from it → MG-13 | Reputation, Calm | Thank and fix | Respond with calm and facts |
| BZ-06 | ★ Cash-flow gap | Money is out before money is in | Crisis | Rebalance → MG-16 | Business, Discipline | Delay a payment by agreement | Cash is oxygen |
| BZ-07 | Investor pitch | You pitch a funder | Milestone | Present → MG-10+MG-05 | Business, Confidence, Preparation | Request a smaller amount | Know your numbers |
| BZ-08 | Health inspection | An inspector visits | Everyday | Spot the issues → MG-11; Rush the fixes → MG-08 | Attention, Discipline | Close for a short clean | Clean habits are cheap |
| BZ-09 | Equipment breakdown | A key machine fails | Crisis | Repair it → MG-09 | Mechanics, Gear | Call a repairer | Maintain before it fails |
| BZ-10 | Order surge | A viral boost doubles demand | Opportunity | Keep up → MG-24 | Business, Energy | Close orders early | Scale carefully |
| BZ-11 | Competitor opens next door | A rival opens nearby | Social | Read the market → MG-21; Differentiate → MG-12 | Business, Confidence | Hold your prices and improve service | Competition clarifies your edge |
| BZ-12 | Expansion decision | A second site is offered | Opportunity | Plan and fund → MG-16+MG-19 | Business, Money | Test with a pop-up | Grow when stable, not when excited |
| BZ-13 | Stock count mismatch | Inventory is off | Everyday | Find the leak → MG-11 | Attention, Discipline | Count again | Small leaks sink ships |
| BZ-14 | Setting your price | You set a product price | Everyday | Find the sweet spot → MG-15 | Business, Marketing | Test two prices | Price tells a story |
| BZ-15 | Franchise or licence deal | A bigger partner approaches | Opportunity | Negotiate → MG-05 | Business, Reputation | Ask a lawyer | Brand is an asset |
| BZ-16 | Delivery delays | Suppliers are late | Everyday | Re-plan → MG-19 | Business, Calm | Offer a substitute | Communicate early |
| BZ-17 | Legal threat | A dispute turns formal | Crisis | Respond calmly → MG-05; Gather evidence → MG-21 | Business, Calm | Hire a lawyer | Stay calm and keep records |
| BZ-18 | Rush season hiring | Seasonal demand | Opportunity | Hire well → MG-08 | Business, Energy | Use fewer hours | Plan the peak early |

### 6.14 Sports & competition (SP)
Training, fixtures and big matches across many sports. Injury and age-curve scenes are included.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| SP-01 | ★ Match day | A key fixture | Opportunity | Take your chance → MG-23; Support the play → MG-24 | Technique, Stamina, Confidence | Play a simpler role | Trust training and teammates |
| SP-02 | ★ Penalty or decisive shot | A pressure moment | Opportunity | Aim → MG-23+MG-10 | Technique, Confidence | Pass to a teammate | Routine calms nerves |
| SP-03 | ★ Training camp | Intense training block | Everyday | Pace the week → MG-22 | Fitness, Discipline | Take a recovery day | Plan intensity, then recover |
| SP-04 | Injury comeback | Return to play after injury | Everyday | Rehab steps → MG-04; Pace it → MG-22 | Health, Discipline | Follow the physio plan | Patience protects careers |
| SP-05 | Academy trial | Selectors watch you | Opportunity | Show your best → MG-22+MG-23 | Technique, Confidence | Ask for another trial | Show consistency |
| SP-06 | Transfer or team offer | A new club makes an offer | Opportunity | Negotiate → MG-05 | Business, Confidence | Ask for a trial period | Compare the full package |
| SP-07 | Sponsor meeting | A brand wants you | Opportunity | Pitch yourself → MG-05 | Reputation, Confidence | Start with a small deal | Fit matters more than money |
| SP-08 | Final lap | The last seconds of a race | Opportunity | Sprint → MG-22+MG-06 | Fitness, Nerve | Hold a steady pace | Save a bit for the end |
| SP-09 | Sparring session (G) | Controlled practice with a partner | Everyday | Spar → MG-07 | Technique, Stamina | Light drills | Practice is where mistakes are cheap |
| SP-10 | Playoff pressure | A big crowd and a close score | Opportunity | Steady up → MG-10; Make the play → MG-23 | Confidence, Nerve | Ask for a timeout | Breathe, trust, play |
| SP-11 | Banned shortcut offered | Someone offers a prohibited edge | Moral | Decide → MG-12 | Values, Reputation | Refuse and report | Shortcuts steal future you |
| SP-12 | Referee's bad call | A call goes against you | Social | Keep your head → MG-13 | Calm, Confidence | Take a breath and play on | Control what you can |
| SP-13 | Marathon wall | Late race fatigue | Everyday | Manage your pace → MG-22 | Fitness, Discipline | Slow down and finish | Walk-run is still running |
| SP-14 | Ranked clutch | Last round in an esports match | Opportunity | Clutch it → MG-24; Read the plays → MG-04 | Skill, Confidence | Play it safe | Review games, not just win |
| SP-15 | Scrim review | Team reviews footage | Everyday | Spot the patterns → MG-21 | Attention, Discipline | Keep notes | Reviews make wins repeatable |
| SP-16 | Team captain vote | Teammates pick a leader | Social | Speak well → MG-05 | Reputation, Confidence | Back someone else | Leading is serving |
| SP-17 | Retirement decision | An athlete weighs a final season | Milestone | Choose → MG-12 | Health, Relationships | Take a transition role | Careers end; you continue |

Notes: **SP-09 (G)**: Swap for pad work or a rhythm drill.

### 6.15 Study & professional (ST)
Exams, clinics, courts, labs, cockpits and workshops: the scenes of licensed and knowledge careers.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| ST-01 | ★ Exam day | A big test | Everyday | Answer fast and right → MG-14 | Study, Confidence, Preparation | Ask for a retake | Revise in short, steady sessions |
| ST-02 | Cramming night | Little time before an exam | Everyday | Focus sprint → MG-04+MG-14 | Energy, Discipline | Sleep and review in the morning | Sleep helps memory |
| ST-03 | ★ Group project clash | Team members disagree | Social | Mediate → MG-13; Split the work → MG-24 | Empathy, Discipline | Set roles in writing | Clarity prevents conflict |
| ST-04 | Lab experiment goes wrong | A result is odd | Everyday | Isolate the cause → MG-21; Steady hands → MG-17 | Science skill, Attention | Repeat it carefully | Errors are clues |
| ST-05 | Thesis or project defence | You defend your work | Milestone | Present and answer → MG-05+MG-14 | Preparation, Confidence | Ask to clarify | Prepare for the toughest question |
| ST-06 | Scholarship interview | A panel asks about your goals | Opportunity | Tell your story → MG-05 | Confidence, Preparation | Bring a mentor's letter | Be specific about your why |
| ST-07 | Pop quiz | An unexpected test | Everyday | Answer fast → MG-14 | Study, Calm | Show your working | Revisit weak topics |
| ST-08 | Residency night shift | A long hospital shift | Crisis | Triage → MG-08+MG-22 | Medical skill, Energy | Call a senior | Ask for help early |
| ST-09 | Case puzzle | A patient or client case is unclear | Opportunity | Piece the clues → MG-21 | Attention, Study | Consult a mentor | Look for what does not fit |
| ST-10 | ★ Surgery simulation | A steady-hands training scenario | Everyday | Trace the path → MG-17 | Steady skill, Calm | Pause and reset | Slow is smooth, smooth is fast |
| ST-11 | Cross-examination | You question a witness | Opportunity | Press the point → MG-05+MG-21 | Law skill, Confidence | Ask for a recess | Ask simple, specific questions |
| ST-12 | Case file overload | Mountains of documents | Everyday | Sort what matters → MG-21; Triage → MG-08 | Discipline, Attention | Delegate parts | Start with the key facts |
| ST-13 | Flight check | A pre-flight routine | Everyday | Run the checklist → MG-04+MG-14 | Discipline, Attention | Call the tower | Checklists save lives |
| ST-14 | Simulator emergency | Training for a crisis | Crisis | Handle it → MG-24; Fix the fault → MG-09 | Calm, Technical skill | Follow the checklist | Practise failures in safe places |
| ST-15 | Bug before launch | Code breaks at the last minute | Crisis | Trace the bug → MG-09; Find the cause → MG-21 | Tech, Calm | Roll back | Small commits, quick tests |
| ST-16 | Site inspection | A building site check | Everyday | Spot the hazards → MG-11 | Attention, Study | Stop work | Safety stops work, not the other way around |
| ST-17 | Safety shortcut spotted | A colleague cuts a corner | Moral | Decide → MG-12 | Values, Reputation | Report it | Standards protect everyone |
| ST-18 | Teaching a class | You lead a lesson | Opportunity | Keep them engaged → MG-13; Juggle → MG-24 | Patience, Preparation | Use a simpler plan | Questions are the lesson |
| ST-19 | Grant application | You write a funding bid | Opportunity | Build the proposal → MG-20+MG-16 | Science skill, Business | Apply for a smaller grant | Clear aims beat length |
| ST-20 | Discovery moment | A pattern becomes clear | Milestone | Connect the dots → MG-21 | Study, Attention | Share it with a mentor | Curiosity pays in surprising ways |

### 6.16 Public service & campaigns (PS)
Politics, activism, emergency services and duty careers. Tone is respectful; no partisan content is baked into events.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| PS-01 | Campaign rally | You speak to a crowd | Opportunity | Rally them → MG-10+MG-05 | Confidence, Preparation | Keep it short | Speak to one person at a time |
| PS-02 | Town hall heckler | A tough question from the floor | Social | Answer calmly → MG-05; Read the crowd → MG-13 | Calm, Confidence | Ask to follow up | Calm builds trust |
| PS-03 | Door-knocking | You meet voters or neighbours | Social | Listen → MG-13 | Empathy, Confidence | Leave a note | Listening is the campaign |
| PS-04 | Budget vote | A trade-off with limited funds | Moral | Allocate → MG-16 | Business, Values | Delay and consult | Every budget is a value statement |
| PS-05 | Scandal leak | A story breaks about you or a colleague | Crisis | Respond → MG-05; Gather facts → MG-21 | Reputation, Calm | Pause and prepare | Truth and timing matter |
| PS-06 | Coalition talks | You negotiate with others | Opportunity | Haggle → MG-15; Find common ground → MG-13 | Negotiation, Empathy | Walk away | Understand interests, not just positions |
| PS-07 | March safety | A big demonstration needs coordination | Opportunity | Keep it orderly → MG-08 | Planning, Calm | Reduce the scale | Safety enables voices |
| PS-08 | Charity fundraiser | A giving event | Opportunity | Run the night → MG-24; Count → MG-16 | Planning, Empathy | Keep it small | Impact beats size |
| PS-09 | Flood response | A disaster hits | Crisis | Route help → MG-19; Triage → MG-08 | Planning, Calm | Follow the plan | Prepare first, respond second |
| PS-10 | Fire call (G) | A fire crew is dispatched | Crisis | Respond → MG-08+MG-22 | Fitness, Teamwork | Call for backup | Safety first, then speed |
| PS-11 | Paramedic call | An ambulance response | Crisis | Assess and act → MG-08; Steady hands → MG-17 | Medical skill, Calm | Call for support | Calm hands save time |
| PS-12 | Patrol: suspicious activity | You notice something odd | Everyday | Spot it → MG-11; Report it → MG-05 | Attention, Calm | Radio for help | Observe, report, do not chase |
| PS-13 | Witness interview | You speak with a witness | Opportunity | Ask well → MG-13+MG-21 | Empathy, Attention | Ask again later | Good questions come from listening |
| PS-14 | Diplomatic dinner | A formal event | Social | Mind the manners → MG-05+MG-13 | Etiquette, Calm | Keep it light | Respect opens doors |
| PS-15 | Drill | Military or emergency training | Everyday | Run the course → MG-22 | Fitness, Discipline | Rest and repeat | Repetition builds trust |

Notes: **PS-10 (G)**: Keep it to rescue logistics and training.

### 6.17 Online & fame (ON)
Creators, public figures and anyone with an audience. Healthy-boundaries scenes are as common as growth scenes.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| ON-01 | ★ A clip takes off | A short video goes viral | Opportunity | Ride the wave → MG-24; Stay low → MG-12 | Marketing, Energy | Reply to the top comments | Plan the follow-up before the wave ends |
| ON-02 | ★ Online backlash | Criticism spreads | Crisis | Reply well → MG-05; Pause and reflect → MG-26 | Calm, Reputation | Step away for a day | You do not owe the internet an instant reply |
| ON-03 | Troll comment | A cruel remark appears | Social | Handle it → MG-13; Decide → MG-12 | Confidence, Calm | Mute or block | Protect your energy |
| ON-04 | Sponsorship offer | A brand wants to pay you | Opportunity | Haggle → MG-15 | Business, Reputation | Say no to a poor fit | Align with your values |
| ON-05 | Livestream glitch | Your stream breaks | Everyday | Fix it fast → MG-09 | Tech, Calm | Switch to a backup | Backups are friends |
| ON-06 | Algorithm change | Reach drops suddenly | Everyday | Read the signals → MG-21 | Marketing, Discipline | Diversify channels | Own your audience |
| ON-07 | Collab request | A creator asks to team up | Opportunity | Agree the plan → MG-05 | Networking, Business | Try one small collab | Match values and goals |
| ON-08 | Content burnout | Making things feels heavy | Crisis | Reset → MG-26 | Discipline, Happiness | Take a planned break | Rest keeps work good |
| ON-09 | False rumour | A rumour spreads | Crisis | Trace the source → MG-21; Respond → MG-05 | Reputation, Calm | State the facts once | Do not feed the fire |
| ON-10 | Fan over-attachment (C) | A fan crosses a boundary | Crisis | Set a boundary → MG-05 | Confidence, Calm | Ask a manager to respond | You can be kind and clear |
| ON-11 | Paparazzi | Cameras in your face | Social | Slip past → MG-01; Calm statement → MG-05 | Calm, Reputation | Duck into a cafe | You decide what to share |
| ON-12 | Autograph line | A long queue of fans | Opportunity | Move the line → MG-08 | Energy, Empathy | Shorten the session | Care is a rhythm |
| ON-13 | Fame vs privacy | You weigh sharing something personal | Moral | Decide → MG-12 | Values, Confidence | Share less | Private lives are allowed |
| ON-14 | Podcast interview | A guest slot | Opportunity | Tell your story → MG-05 | Confidence, Preparation | Send notes in advance | Stories connect |
| ON-15 | Awards night | You stand on a big stage | Milestone | Accept and speak → MG-10+MG-05 | Confidence | Keep it short | Thank people first |
| ON-16 | ★ Fan message that matters | A fan writes something personal | Opportunity | Read and reply → MG-13 | Empathy | Save it to the Proof Wall | Your work reaches real people |

Notes: **ON-10 (C)**: Boundary-setting scene; never frightening; safe option always works.

### 6.18 Side hustles & contests (HU)
Racing, fighting, markets, battles and contests. Hustles are always optional, with named risk meters and legal alternatives.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| HU-01 | ★ Street race (G) | A wagered race | Threat | Race → MG-06 | Driving, Car stats, Nerve | Skip the wager and run a track day | Heat and crashes cost more than prizes |
| HU-02 | Drift contest | A skill competition | Opportunity | Slide the corners → MG-03+MG-06 | Driving, Car stats | Run a practice session | Smooth beats fast |
| HU-03 | Pink-slip boss race (G) | High-stakes boss race | Threat | Final race → MG-06 | Driving, Car stats, Nerve | Decline and race for cash | Only risk what you can afford to lose |
| HU-04 | Police heat (G) | A patrol notices you after a race | Threat | Slip away → MG-01; Pull over → MG-05 | Calm, Driving | Pull over and accept the fine | Consequences are real and fair |
| HU-05 | ★ Car tuning | Your engine setup | Opportunity | Dial it in → MG-25+MG-03 | Mechanics, Gear | Ask the garage | Balance power and grip |
| HU-06 | Garage deal | A mechanic offers a part | Social | Haggle → MG-15 | Business, Mechanics | Walk away | Know the market price |
| HU-07 | ★ Fight round (G) | A sparring or ring bout | Threat | Fight → MG-07 | Technique, Stamina, Fight IQ, Gear | Throw in the towel and rest | Defence wins fights |
| HU-08 | Corner advice | Your coach speaks between rounds | Social | Listen and adapt → MG-13 | Trust, Technique | Ask for water and a plan | Listen, adjust, return |
| HU-09 | ★ Rap battle (G) | You face a verbal opponent | Threat | Flow → MG-02+MG-05 | Wit, Confidence, Rehearsal | Pass and judge | Mix rhythm and ideas |
| HU-10 | Dance battle | You face a dance opponent | Opportunity | Match the beat → MG-02 | Performance, Confidence | Perform a short set | Style plus timing |
| HU-11 | Talent show | You enter a local show | Opportunity | Perform → MG-02+MG-10 | Performance, Confidence | Perform a shorter act | First stages are practice |
| HU-12 | Cook-off | A cooking contest | Opportunity | Cook → MG-03+MG-08 | Cooking, Calm | Make a simpler dish | Mise en place saves minutes |
| HU-13 | Chess match | A strategic game | Opportunity | Plan and play → MG-04+MG-21 | Strategy, Calm | Offer a draw | Calm and patterns beat panic |
| HU-14 | Pitch competition | A business contest | Opportunity | Present → MG-10+MG-05 | Business, Confidence | Present a shorter pitch | Clear story, clear ask |
| HU-15 | Hackathon | A coding contest | Opportunity | Build fast → MG-14+MG-09 | Tech, Teamwork | Scope down | Finish a small thing |
| HU-16 | ★ Sneaker auction flip | A resale auction | Opportunity | Haggle → MG-15 | Business, Attention | Skip it | Price before passion |
| HU-17 | Thrift store find | A hidden gem in a second-hand shop | Opportunity | Spot it → MG-11 | Attention, Business | Buy it later | Look closely |
| HU-18 | Online store surge | Orders spike | Opportunity | Pack and ship → MG-24 | Business, Energy | Pause new orders | Ship what you promised |
| HU-19 | Low-stakes game night (C) | A card or strategy game among friends | Social | Read the tells → MG-21 | Attention, Calm | Skip or leave early | Gated, off by default, no real money, capped |
| HU-20 | Car-boot sale | A weekend sale | Everyday | Haggle → MG-15; Spot bargains → MG-11 | Business, Attention | Set a budget | Plan the budget |
| HU-21 | Fishing tournament | A relaxing contest | Opportunity | Cast and wait → MG-10+MG-03 | Patience, Gear | Fish for fun | Calm beats rush |

Notes: **HU-01 (G)**: Swap for a licensed track day with a timed lap. **HU-03 (G)**: Swap for a time trial with a trophy. **HU-04 (G)**: Swap for a parking-lot cone drill. **HU-07 (G)**: Swap for a pad-work rhythm drill or a mixed-martial-arts form. **HU-09 (G)**: Swap for a friendly cypher. **HU-19 (C)**: Gambling-style mechanics gated, capped and optional (D-011).

### 6.19 World, weather & seasons (WD)
The shared world: seasons, weather, economy and citywide events shift opportunities for everyone.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| WD-01 | ★ Festival season | A city celebration | Opportunity | Handle the crowds → MG-24 | Performance, Energy | Join as an attendee | Big stages are made of small steps |
| WD-02 | ★ Rainy season | Weeks of rain | Everyday | Plan around it → MG-19 | Planning, Gear | Indoor options | Seasons shape plans |
| WD-03 | Power outage in the city | The grid goes down | Crisis | Keep things running → MG-09; Decide → MG-12 | Tech, Calm | Wait with neighbours | Community is infrastructure |
| WD-04 | Flood warning | Water levels rise | Crisis | Plan the route → MG-19 | Planning, Allies | Move to higher ground | Prepare early |
| WD-05 | Recession announced | Economy tightens | Crisis | Rebalance → MG-16 | Business, Discipline | Cut costs and save | Resilience beats speed |
| WD-06 | Tech boom | New opportunities appear | Opportunity | Read the signals → MG-21; Decide → MG-12 | Business, Attention | Try a small bet | Learn before you leap |
| WD-07 | Exam season | Students are stressed | Everyday | Focus → MG-04 | Discipline, Energy | Stay calm | Routine reduces stress |
| WD-08 | Holiday rush | Busy shops and gigs | Opportunity | Rush → MG-08 | Energy, Business | Work fewer hours | Seasons repeat |
| WD-09 | New Year resolutions | A fresh start | Opportunity | Set goals → MG-16+MG-12 | Discipline, Confidence | Choose one habit | Small changes stick |
| WD-10 | Local election day (C) | Your area votes | Social | Decide → MG-12 | Values | Skip | Participation is a choice |
| WD-11 | Neighbourhood fire (G) | A building burns nearby | Crisis | Help safely → MG-08; Call for help → MG-12 | Calm, Allies | Call emergency services | Call for help first |
| WD-12 | Cultural festival | A local celebration | Opportunity | Join the rhythm → MG-02; Learn the dance → MG-04 | Performance, Curiosity | Watch and enjoy | Curiosity makes friends |
| WD-13 | Big storm | A storm threatens the stall | Crisis | Secure it → MG-18+MG-19 | Planning, Fitness | Close for the day | Prepare for the worst |
| WD-14 | Transport strike | Transport stops | Everyday | Re-route → MG-19 | Planning, Money | Work from home | Plan alternatives |
| WD-15 | Outbreak in the city (C) | A health scare spreads | Crisis | Plan and protect → MG-19; Decide → MG-12 | Calm, Health | Stay home and check in | Calm, facts, community |

Notes: **WD-11 (G)**: Show it as a smoke alarm scare. **WD-10 (C)**: Fictional town and fictional parties; no real-world politics. **WD-15 (C)**: Fictional illness; no real pathogen details.

### 6.20 Travel & adventure (TR)
Trips give perks, cultures and stories. Adventure scenes reward preparation and curiosity.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| TR-01 | ★ Missed flight | You arrive too late | Crisis | Rebook → MG-05; Run to the gate → MG-01 | Energy, Money | Take the next flight | Arrive early for big trips |
| TR-02 | Passport problem | Documents are missing | Crisis | Check the list → MG-04; Ask for help → MG-05 | Discipline, Calm | Visit the consulate | Keep copies |
| TR-03 | Lost luggage | Your bag has not arrived | Everyday | Trace it → MG-11; Claim it → MG-05 | Calm, Patience | Buy essentials | Label your bags |
| TR-04 | Visa interview | You answer border questions | Everyday | Answer honestly → MG-05 | Preparation, Calm | Bring documents | Be clear and brief |
| TR-05 | Tricky hiking trail | The path gets hard | Opportunity | Pace and plan → MG-22+MG-19 | Fitness, Gear | Turn back | Know when to turn back |
| TR-06 | Treasure hunt | A clue-based adventure | Opportunity | Follow the clues → MG-11+MG-19 | Attention, Curiosity | Ask a local | Slow down and notice |
| TR-07 | Language barrier | You cannot understand the signs | Everyday | Read the room → MG-13; Learn the phrase → MG-04 | Curiosity, Calm | Use a translator | Gestures and patience help |
| TR-08 | Roadside breakdown abroad | Trouble in a new country | Crisis | Diagnose it → MG-09; Call for help → MG-05 | Mechanics, Calm | Call the rental company | Know the emergency number |
| TR-09 | Local festival invite | You are invited to join | Opportunity | Join in → MG-02 | Curiosity, Confidence | Watch first | Say yes to small adventures |
| TR-10 | Culture shock | Everything feels different | Social | Adapt → MG-13 | Empathy, Curiosity | Take a quiet break | Differences teach |
| TR-11 | Hostel mix-up | Your booking vanishes | Everyday | Sort it out → MG-05 | Confidence, Calm | Find another place | Screenshots are proof |
| TR-12 | Mountain summit push | A tough climb | Opportunity | Pace the climb → MG-22+MG-17 | Fitness, Gear | Turn back safely | The summit is optional, return is not |

### 6.21 Moral & community (MR)
Values scenes: the choice itself is the play. They shape reputation, relationships and flags without a right or wrong badge.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| MR-01 | ★ Found a wallet | Wallet on the pavement | Moral | Choose → MG-12 | Values (flags) | Hand it to a shop or police | Integrity is a muscle |
| MR-02 | Witnessing a mistake | You see a colleague err | Moral | Choose → MG-12 | Values, Reputation | Tell them privately | Kind honesty helps teams |
| MR-03 | Cheat offered on an exam | A classmate slides you answers | Moral | Choose → MG-12 | Values, Study | Refuse and study | Honest results are yours |
| MR-04 | Friend asks you to lie | A friend wants cover | Moral | Choose → MG-12; Talk it through → MG-05 | Values, Relationships | Offer another help | Support does not mean deceit |
| MR-05 | Volunteer day | A community project | Opportunity | Tackle tasks → MG-08 | Energy, Empathy | Bring a friend | Time given returns in meaning |
| MR-06 | Charity run | A fundraising race | Opportunity | Pace it → MG-22 | Fitness, Empathy | Walk the route | Showing up counts |
| MR-07 | Community garden plot | You help grow a garden | Opportunity | Tend it → MG-03 | Patience, Empathy | Water once a week | Slow work feeds everyone |
| MR-08 | Mentoring youth | A teen wants guidance | Opportunity | Guide them → MG-13; Quiz them → MG-14 | Patience, Skill | Share a book | Guidance beats lectures |
| MR-09 | Whistleblowing dilemma (C) | You discover wrongdoing | Moral | Gather evidence → MG-21; Decide → MG-12 | Values, Reputation | Report to the right channel | Evidence, then action |
| MR-10 | Fair pay stand | You push for fairness | Moral | Make your case → MG-05 | Confidence, Values | Join others | Fairness works best together |
| MR-11 | Unfair rule | A rule seems unjust | Moral | Decide → MG-12 | Values, Confidence | Ask why | Ask before you judge |
| MR-12 | Extra change returned | You receive too much change | Moral | Choose → MG-12 | Values | Return it | Small honesty adds up |
| MR-13 | Coaching a youth team | You coach kids | Opportunity | Keep it running → MG-24 | Patience, Sports skill | Keep it fun | Fun is the best coaching |
| MR-14 | Stranger shows kindness | A small gift or help | Social | Pay it forward → MG-12 | Empathy | Say thank you | Kindness spreads |

Notes: **MR-09 (C)**: Fictional institutions; supportive framing; no vigilante options.

### 6.22 Life stages & legacy (LG)
Milestones from coming of age to legacy and generation hand-offs. Most are celebrations or reflections, never punishments.

| ID | Event | Trigger | Tone | Plays | Readiness inputs | Safe option | Lesson seed |
|---|---|---|---|---|---|---|---|
| LG-01 | Coming of age | You become an adult | Milestone | Choose → MG-12 | Values | Take a quiet moment | Adulthood is a series of choices |
| LG-02 | First apartment | Your own place | Milestone | Budget it → MG-16; Furnish it → MG-18 | Money, Discipline | Keep it simple | Start small, grow stable |
| LG-03 | ★ First paycheck | Your first real pay | Milestone | Split it → MG-16 | Discipline, Money | Save a slice | Pay yourself first |
| LG-04 | ★ Tier gate celebration | You pass a tier gate | Milestone | Choose a reward → MG-12 | Confidence | Share the win with someone | Celebrate evidence |
| LG-05 | Graduation | You finish a programme | Milestone | Give a speech → MG-10 | Confidence, Preparation | Say thank you | Gratitude is memorable |
| LG-06 | Wedding day | Your big day | Milestone | Run the day → MG-24 | Planning, Relationships | Keep it small | The day is for the people |
| LG-07 | Midlife review | You reflect on your path | Milestone | Reflect → MG-26; Rebalance → MG-16 | Happiness, Relationships | Take a week to plan | Change is possible at any age |
| LG-08 | Career pivot crisis | You question your path | Crisis | Decide → MG-12; Explain it → MG-05 | Confidence, Money | Talk to a mentor | Pivots are strength |
| LG-09 | Retirement speech | You step back | Milestone | Speak → MG-10+MG-13 | Confidence, Relationships | Keep it brief | Say thanks and look ahead |
| LG-10 | Mentoring a successor | You train your replacement | Milestone | Guide → MG-13; Quiz → MG-14 | Patience, Skill | Share notes | Legacy is what others carry on |
| LG-11 | Handing over the legacy | You decide what to pass on | Milestone | Choose → MG-12 | Values, Money | Include time as well as money | Give what you wish you had |
| LG-12 | Generation switch | A new character begins | Milestone | Choose → MG-12 | Legacy | Review the Proof Wall | Start where the last one grew |
| LG-13 | Reunion: Then vs Now | You review your journey | Milestone | Reflect → MG-12 | Proof Wall | Share a story | Look how far you have come |
| LG-14 | Hall-of-fame ceremony | You are honoured | Milestone | Speak → MG-10 | Confidence | Share credit | Honour the people who helped |

## 7. Coverage: every event is playable
All 344 events map to at least one of the 26 mini-game types, and **no mini-game type is unused**. The **core set** (64 events) alone touches **26 of 26** types, so a launch build can prove the whole system before the long tail is added.

| Mini-game | Name | Family | Events using it | As primary play | In core set |
|---|---|---|---|---|---|
| MG-01 | Tap Dodge | Motion & Pace | 9 | 8 | yes |
| MG-02 | Rhythm Timing | Timing | 14 | 11 | yes |
| MG-03 | Sweet-Spot Meter | Timing | 11 | 8 | yes |
| MG-04 | Sequence Memory | Puzzle & Planning | 17 | 13 | yes |
| MG-05 | Dialogue Duel | Conversation & Choice | 84 | 48 | yes |
| MG-06 | Lane Steering | Motion & Pace | 7 | 3 | yes |
| MG-07 | Swipe & Parry | Reaction | 3 | 2 | yes |
| MG-08 | Rush Management | Management | 24 | 13 | yes |
| MG-09 | Repair Puzzle | Puzzle & Planning | 17 | 13 | yes |
| MG-10 | Hold & Release | Timing | 20 | 17 | yes |
| MG-11 | Spot & Pick | Puzzle & Planning | 21 | 18 | yes |
| MG-12 | Choice Scene | Conversation & Choice | 56 | 31 | yes |
| MG-13 | Read the Room | Conversation & Choice | 52 | 41 | yes |
| MG-14 | Quiz Sprint | Puzzle & Planning | 15 | 6 | yes |
| MG-15 | Trade & Haggle | Conversation & Choice | 13 | 10 | yes |
| MG-16 | Budget Balancer | Puzzle & Planning | 23 | 14 | yes |
| MG-17 | Steady Trace | Puzzle & Planning | 6 | 3 | yes |
| MG-18 | Balance Stack | Puzzle & Planning | 6 | 4 | yes |
| MG-19 | Route Planner | Puzzle & Planning | 25 | 16 | yes |
| MG-20 | Mix Lab | Puzzle & Planning | 8 | 7 | yes |
| MG-21 | Clue Board | Puzzle & Planning | 22 | 15 | yes |
| MG-22 | Pace Meter | Motion & Pace | 16 | 13 | yes |
| MG-23 | Aim & Shoot | Timing | 4 | 2 | yes |
| MG-24 | Plate Spinner | Management | 20 | 15 | yes |
| MG-25 | Tune Dial | Timing | 6 | 4 | yes |
| MG-26 | Calm Reset | Restore | 13 | 9 | yes |

**Families (build once, configure many):** Motion & Pace: MG-01, MG-06, MG-22; Timing: MG-02, MG-03, MG-10, MG-23, MG-25; Puzzle & Planning: MG-04, MG-09, MG-11, MG-14, MG-16, MG-17, MG-18, MG-19, MG-20, MG-21; Conversation & Choice: MG-05, MG-12, MG-13, MG-15; Reaction: MG-07; Management: MG-08, MG-24; Restore: MG-26. Building one engine per family and configuring it per mini-game keeps the library affordable (see `MINIGAMES.md` Section 12).

## 8. Coverage by life lane

| Life lane / system | Where its events live |
|---|---|
| Career (any) and Path Line | CR, PF, BZ, SP, ST, PS, ON plus each pack's own |
| Zero Jobs and income | JB, MN |
| Home lane | HM, MN, LG |
| Family lane | FM, LG |
| Relationships (friends, romance, rivals, mentors) | FR, RM, RV |
| Wellness and health | HL |
| Hustles | HU (plus SP and MN for markets) |
| Travel and adventure | TR, CM, WD |
| Community and values | MR, FR, PS |
| Education | ST, RV |
| Finance | MN, BZ, LG |
| Legacy and generations | LG |

## 9. How to add an event
1. Pick a domain and ID (next free number). Fill every column in the catalog and in `event-catalog.json`.
2. Choose approaches and mini-games. Reuse an existing mini-game first; only design a new one if none fits (then add it to `MINIGAMES.md` and log a decision).
3. Write the `SceneDef` (readiness weights, outcomes, lessons) and the `EventDef` wrapper.
4. Run the **Purpose Test** (Section 2.2) and the **Care Protocol** if sensitive.
5. Validator rules (build fails on any):
   - unique ids and slugs; at least one approach; every approach references a real mini-game id
   - safe option, lesson seed, and readiness inputs present
   - violence-themed events have a Gentle swap; sensitive events have a Care note, are skippable, and are not graded
   - catalog Threat plus Crisis share is 25% or lower; no domain's primary play exceeds 40% on one mini-game (exceptions: MR, LG)
   - every chain `next` points to an existing event; every Path Line node's `scenes` exist
6. Add a bot run: skill-distribution bots play the scene across the readiness range (`MINIGAMES.md` Section 11).
7. Update `HANDOFF.md`, `CHANGELOG.md`, and the table here.

## 10. Ideas parking lot (append only)
- Player-created events (a small editor for personal goals that spawn scenes).
- Regional event packs (local holidays, foods, music, slang).
- "Retell" mode: replay a past scene at a different readiness to see how preparation changes it.
- Co-op scenes (two players handle one event together).
- Seasonal storylines that span several weeks and several careers.

## Integration note for the canonical ZTA package

This is a supplemental authored content set alongside the primary engine-oriented catalogue in `src/content/event_catalog.json`. Together they provide 688 candidate records (344 primary patterns plus 344 supplemental authored entries), not a commitment to ship all at launch. The two taxonomies are not one-to-one and may contain semantic overlaps.

The 64 `core` flags identify a proposed first content rollout from this supplemental set. Before runtime integration, review semantic duplicates, map the 21 domain codes into the canonical runtime taxonomy, normalize triggers and approaches, and preserve provenance. Do not activate all 688 records at once.

The supplemental set uses MG-01..MG-26. The primary engine-oriented set currently references MG-01..MG-12. Both catalogues must be validated against the shared 26-type registry.
