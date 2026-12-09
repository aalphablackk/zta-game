# Content catalog and expansion guide

**Musician, street racing and fighting are only examples.** ZTA is a general life-sim engine; careers, hustles, and life lanes are *content packs*. This file lists the planned universe, the reusable mechanic archetypes that make it cheap to add more, and the checklist for adding new content. Add freely: anything listed here is a candidate, and new ideas are welcome (log them in the "Ideas parking lot" at the bottom).

---

## 1. Mechanic archetypes (build the engine around these, not around single careers)

Every career/hustle is assembled from one or more archetypes. The engine implements archetypes once; content packs configure them.

| ID | Archetype | Core loop | Used by (examples) |
|---|---|---|---|
| A1 | **Craft & Release** | Create works (quality) → release → audience → royalties/sales | Musician, Author, Filmmaker, Game Dev, Visual Artist, Fashion Designer, Chef (cookbook/menu) |
| A2 | **Performance & Stage** | Book a show → perform (skill + confidence check) → crowd growth | Musician (live), Comedian, Dancer, Actor, Magician |
| A3 | **Competition Ladder** | Train → fixtures/ranks/tournaments → injuries, contracts, sponsors | Footballer, Boxer/MMA, Esports pro, Racing driver, Track athlete |
| A4 | **Enterprise** | Inventory/product → staff → locations → cash flow → scale | Entrepreneur, Restaurateur, Retail brand, Farmer/agribusiness, Real-estate developer |
| A5 | **Client & Service** | Win clients → schedule → deliver quality → reputation | Freelancer, Lawyer, Barber/Stylist, Architect, Mechanic, Electrician, Private doctor |
| A6 | **Study & Certification** | Learn → exams → apprenticeship/residency → licensed practice | Doctor, Engineer, Teacher, Pilot, Lawyer, Nurse |
| A7 | **Research & Discovery** | Lead/hypothesis → evidence → breakthrough/publication | Scientist, Investigative Journalist, Detective, Archaeologist |
| A8 | **Campaign & Influence** | Build support → coalitions → crises → policy/outcomes | Politician, Activist/NGO, Diplomat, Union leader |
| A9 | **Rank & Mission** | Training → missions (risk/duty) → promotions | Military, Police, Firefighter, Paramedic, Pilot |
| A10 | **Market & Portfolio** | Allocate capital → market cycles → risk management | Investor/Trader, Real-estate flipper, Crypto-style sim |
| A11 | **Audience & Platform** | Post cadence → algorithm luck → sponsorships | Streamer, Creator, Influencer, Podcaster |

**Rule:** if a new idea does not fit any archetype, design it as a new archetype (document it here and in DECISIONS) rather than special-casing it in a career.

---

## 2. Careers (planned universe)

Tier ladder shows Tier 0 → 5 (5 = Alpha). Pivots lists natural neighbours; any career can still pivot to any other with a longer Fresh Start.

### Creative & Entertainment
| Career | Tier ladder | Archetypes | Signature mechanic | Adjacent pivots |
|---|---|---|---|---|
| **Musician** (reference) | Dreamer → Busker → Local Act → Signed → Star → Icon | A1, A2 | Songs, contracts, touring | Producer, Label exec, Actor |
| Actor / Film | Extra → Bit-part → Supporting → Lead → A-lister → Legend | A2, A1 | Auditions, roles, typecasting, awards | Director, Musician, Influencer |
| Filmmaker / Director | Hobbyist → Shorts → Indie → Studio → Auteur → Master | A1 | Budgets, crews, festivals | Actor, Writer, Entrepreneur |
| Author / Writer | Scribbler → Blogger → Published → Bestseller → Literary Star → Laureate | A1 | Drafts, editors, publishers, reviews | Journalist, Screenwriter, Teacher |
| Visual Artist | Sketcher → Street Artist → Exhibitor → Gallery Name → Collected → Master | A1 | Commissions, galleries, collectors | Designer, Illustrator, Teacher |
| Fashion Designer | Sewer → Stylist → Label Founder → Runway → House → Icon | A1, A4 | Collections, seasons, models, retail | Entrepreneur, Influencer |
| Comedian | Open-mic → Regular → Opener → Headliner → Special → Legend | A2 | Material tested live, bits, crowd reading | Actor, Writer, Podcaster |
| Dancer / Choreographer | Student → Crew → Pro → Lead → Choreographer → Icon | A2, A3 | Routines, auditions, injuries | Fitness coach, Actor |
| Chef | Dishwasher → Line Cook → Sous → Head Chef → Restaurateur → Michelin Icon | A5, A4 | Menu design, service rushes, ratings | Restaurateur, Author, TV host |
| Game Developer | Tinkerer → Jam Dev → Indie → Studio → AAA Lead → Legend | A1 | Prototypes, scope control, launches | Software dev, Entrepreneur |
| Streamer / Creator | Lurker → Small Channel → Partner → Full-time → Network → Platform Icon | A11 | Cadence, community, sponsors | Entrepreneur, Actor, Podcaster |
| Photographer | Hobbyist → Second-shooter → Freelance → Studio → Published → Master | A5, A1 | Shoots, clients, portfolio | Filmmaker, Journalist |

### Business & Money
| Career | Tier ladder | Archetypes | Signature mechanic | Adjacent pivots |
|---|---|---|---|---|
| **Entrepreneur** | Hawker → Stall Owner → Shop Owner → Multi-site → Company → Tycoon | A4 | Cash flow, staff, loans, investors | Investor, Real estate, Politician |
| Real-estate Developer | Renter → Landlord → Flipper → Developer → Portfolio → Mogul | A4, A10 | Properties, renovation, tenants, market | Investor, Architect |
| Investor / Trader | Saver → Retail Investor → Trader → Fund Analyst → Fund Manager → Legend | A10 | Risk tiers, cycles, discipline | Entrepreneur, Advisor |
| Freelancer / Consultant | Gig-taker → Regular → Specialist → Agency → Firm → Authority | A5 | Clients, pricing, utilisation | Entrepreneur, Teacher |
| Restaurateur | Stall → Cafe → Restaurant → Group → Brand → Empire | A4, A5 | Locations, ratings, supply chain | Chef, Entrepreneur |
| Farmer / Agribusiness | Smallholder → Grower → Commercial → Cooperative → Exporter → Agri-baron | A4 | Seasons, weather, markets, land | Entrepreneur, Scientist |

### Sports & Competition
| Career | Tier ladder | Archetypes | Signature mechanic | Adjacent pivots |
|---|---|---|---|---|
| Footballer (team sport) | Street Kid → Academy → Reserve → First Team → Star → Legend | A3 | Matches, transfers, injuries, age curve | Coach, Pundit, Entrepreneur |
| Boxer / MMA | Gym Rookie → Amateur → Pro → Contender → Champion → GOAT | A3 | Camps, weight class, fights, purses | Trainer, Actor, Pundit |
| Track & Field Athlete | Club Runner → Regional → National → Pro → Olympian → Record Holder | A3 | Training load, meets, sponsorship | Coach, Personal trainer |
| Racing Driver | Karter → Junior Series → Pro Series → Works Driver → Champion → Legend | A3 | Car setups, sponsors, team politics | Engineer, Team owner |
| Esports Pro | Ranked Grinder → Amateur Team → Semi-pro → Pro → World Finalist → Champion | A3, A11 | Scrims, roster, burnout, streaming | Streamer, Game Dev, Coach |
| Personal Trainer / Coach | Gym Rat → Certified → Gym Trainer → Studio Owner → Brand → Authority | A5, A4 | Client results, programs | Athlete, Entrepreneur |

### Professional & Knowledge
| Career | Tier ladder | Archetypes | Signature mechanic | Adjacent pivots |
|---|---|---|---|---|
| Doctor | Pre-med → Med Student → Resident → Specialist → Consultant → Chief | A6, A5 | Exams, residency hours, cases, burnout | Scientist, Entrepreneur, Politician |
| Lawyer | Law Student → Clerk → Associate → Partner → Silk/Senior → Judge | A6, A5 | Cases, billable hours, ethics | Politician, Judge, Consultant |
| Software Engineer | Self-taught → Junior → Mid → Senior → Staff/Founder → CTO | A5, A6 | Projects, skills stack, interviews | Game Dev, Entrepreneur, Researcher |
| Engineer (civil/mech/elec) | Student → Trainee → Engineer → Senior → Principal → Chief | A6, A5 | Projects, safety, licensing | Entrepreneur, Architect |
| Teacher / Professor | Tutor → Trainee → Teacher → Head → Professor → Education Leader | A6, A5 | Class outcomes, mentoring | Author, Politician, Scientist |
| Scientist | Student → Lab Assistant → Researcher → PI → Lead Lab → Nobel-level | A7 | Hypotheses, grants, papers | Teacher, Entrepreneur, Doctor |
| Architect | Draftsperson → Intern → Licensed → Associate → Principal → Starchitect | A5, A1 | Designs, clients, build outcomes | Developer, Artist |
| Pilot | Cadet → Student Pilot → First Officer → Captain → Senior Captain → Chief Pilot | A6, A9 | Hours, licences, incident handling | Engineer, Instructor |
| Journalist | Intern → Reporter → Correspondent → Editor → Chief → Pulitzer-level | A7 | Leads, sources, ethics, deadlines | Author, Politician, Podcaster |

### Public Service & Duty
| Career | Tier ladder | Archetypes | Signature mechanic | Adjacent pivots |
|---|---|---|---|---|
| Politician | Volunteer → Councillor → Legislator → Minister → Governor/Leader → Statesperson | A8 | Campaigns, coalitions, scandals | Diplomat, Activist, Lawyer |
| Activist / NGO Leader | Volunteer → Organizer → Founder → Movement Leader → Global Voice → Changemaker | A8 | Causes, funding, public pressure | Politician, Journalist |
| Military Officer | Recruit → Private → NCO → Officer → Commander → General | A9 | Missions, rank, deployments, morale | Politician, Security consultant |
| Police / Detective | Cadet → Patrol → Detective → Sergeant → Captain → Chief | A9, A7 | Cases, community trust, ethics | Lawyer, Investigator |
| Firefighter / Paramedic | Trainee → Probationary → Firefighter → Lieutenant → Captain → Chief | A9 | Calls, risk, teamwork | Doctor, Coach |

### Trades & Skilled Crafts
| Career | Tier ladder | Archetypes | Signature mechanic | Adjacent pivots |
|---|---|---|---|---|
| Mechanic | Apprentice → Mechanic → Specialist → Shop Owner → Chain → Tuning Legend | A5, A4 | Diagnostics, repairs, parts | Racing driver, Entrepreneur, Engineer |
| Electrician / Builder | Labourer → Apprentice → Journeyman → Contractor → Firm → Master Builder | A5, A4 | Jobs, safety, bids | Developer, Entrepreneur |
| Barber / Stylist | Sweeper → Junior → Barber → Chair Owner → Shop → Brand | A5, A4 | Clients, chair time, loyalty | Influencer, Entrepreneur |
| Tailor / Craftsperson | Learner → Maker → Atelier → Brand → Heritage House → Master | A5, A1 | Custom orders, materials | Fashion Designer |

### Zero Jobs (every career can use them)
Street vendor, delivery rider, cafe worker, tutor, handyman, cleaner, security guard, call centre agent, market trader, event staff. Each can host a tiny Path Line that leads to a pivot.

> **Starting a game:** the player picks a **starting life** (background, location flavour, one or two seed skills) and a **dream career** *or* "I don't know yet" (explore mode: try Zero Jobs and taster nodes, then a Pivot Point lets you commit). Not knowing yet is valid and supported, which also supports the confidence mission.

---

## 3. Side hustles / challenges (planned universe)

Hustles are optional lanes with entry cost, risk meter, and variable rewards. Racing and fighting are two of many.

| Family | Examples | Risk type | Notes |
|---|---|---|---|
| Racing | Street races, drift contests, karting, rally, bike racing, drag strip | Crash costs, police heat, wagers | Cars shared across all racing; legal track days available |
| Combat | Boxing, MMA, wrestling, kickboxing, martial-arts tournaments, sparring leagues | Injury, losing streaks | Legal amateur circuits available |
| Battles & talent | Rap battles, dance battles, talent shows, comedy competitions, karaoke leagues | Public embarrassment (confidence) | Great confidence-building arcs |
| Skill contests | Chess, esports brackets, trivia, hackathons, cooking contests, pitch competitions, robotics | Entry fees, burnout | Tie into career skills |
| Markets | Flipping (sneakers, cars, electronics), thrift resale, auctions, dropshipping/print-on-demand, crypto-style volatile sim | Price swings, scams | Simple supply/demand model |
| Property micro | Room rentals, car rental, vacation rental, house flipping | Vacancies, repairs | Leads to Real-estate career |
| Gig work | Delivery, ride-hail, tutoring, bartending, event staffing, modelling, photo gigs | Low pay, fatigue | Reliable baseline income |
| Micro-business | Food stall, pop-up shop, app side project, online store, repair service | Cash flow | Leads to Entrepreneur pivot |
| Adventure | Treasure hunts, fishing tournaments, hiking/climbing challenges, geocaching, car-boot finds | Weather, injury | Variety and exploration |
| Community & charity | Charity runs, fundraisers, community garden, mentoring youths | Time cost | Boosts reputation, relationships, happiness |
| Risk games | Low-stakes card/poker-style games | Addiction-aware design: caps, cooldowns, no real money, no dark patterns | Gated; may be disabled via settings |

**Hustle design rules**
- Always optional. Never strictly better than the main career.
- Each has a named risk meter (heat, injury, debt, burnout, embarrassment).
- Each has a legal/safe alternative where relevant.
- Each feeds at least one other system (skills transfer, items, NPCs, confidence).

---

## 4. Life lanes (parallel lines on the Path screen)

Beyond career and hustles, players can invest in lanes that also have Path Lines and mentors:
Education (courses, degrees, languages), Travel (cities, cultures, trips that give perks), Hobbies (gardening, chess, photography, cooking), Home (housing ladder, decor), Family (partner, children, parents), Community (volunteering, local politics), Wellness (fitness, sleep, therapy, meditation, faith/spirituality as a respectful optional lane), Finance (savings, investing, debt freedom).

---

## 5. Content pack format (how to add a new career or hustle)

Content lives in `src/content/packs/<pack-id>/` and registers itself in `src/content/registry.ts`.

```ts
// src/content/packs/actor/index.ts (example shape)
export const actorPack: CareerPack = {
  id: 'actor',
  name: 'Actor',
  archetypes: ['performance-stage', 'craft-release'],
  tierNames: ['Extra','Bit-part','Supporting','Lead','A-lister','Legend'],
  skills: [...], resources: [...], actions: [...], items: [...],
  npcs: [...], mentor: {...}, events: [...],
  path: [...],                       // PathNode[]
  scenes: [...],                     // SceneDef[] (see MINIGAMES.md)
  pivots: { adjacent: ['director','musician','influencer'], transferable: ['networking','confidence','discipline'] },
  ageCurve: {...},
};
```

**Definition of done for a new career pack**
- [ ] Tier names and 5 gates defined
- [ ] At least 12 Path Line nodes up to Gate 2 (including one Fork and one Rest Stop)
- [ ] At least 20 actions (free, paid, risky, social) and 3 survival-compatible actions
- [ ] A mentor with at least 10 context-aware lines (tied to real player events)
- [ ] At least 8 career events (opportunity, crisis, moral)
- [ ] At least 3 scenes using at least 2 mini-game types, each with a safe option and a lesson
- [ ] Pivots and transferable skills declared
- [ ] Passes the Path validator (all nodes reachable, requirements satisfiable)
- [ ] Passes the bot simulation (reaches Gate 2 within target time, no invalid state)
- [ ] Docs updated (this catalog row + HANDOFF)

**Definition of done for a new hustle pack**
- [ ] Entry cost, risk meter, rewards, cooldowns
- [ ] Legal/safe alternative (if applicable)
- [ ] At least 6 events and a 5-node ladder
- [ ] At least 1 signature mini-game (or a configured existing one) with assists and auto-resolve
- [ ] Cross-system effects defined (what it gives/costs other systems)
- [ ] Passes validator and bot simulation

---

## 6. Content priority order (proposal; owner may change)
1. Musician (reference, Phase 4 to 5)
2. Zero Jobs + Entrepreneur (proves A4 and pivots)
3. Footballer or Boxer (proves A3)
4. Student → Doctor/Engineer (proves A6)
5. Streamer/Creator (proves A11)
6. Actor, Author, Politician, Scientist, Mechanic (prove A1/A2, A8, A7, A5)
7. Everything else, in any order the owner wants

Hustles: Racing and Fighting first (Phase 7), then Flipping, Gig work, Skill contests, Battles & talent, then the rest.

---

## 7. Ideas parking lot (append only)
- Cultural/regional content packs (local music genres, foods, holidays, slang) so players see themselves in the game.
- Mentor "personalities" the player can choose (calm coach, funny uncle, strict teacher).
- Seasonal world events (festivals, recessions, tech booms) that shift opportunities across careers.
- Co-op: two players run a band/company together (late phase).
- Life-stage mini-eras: school years, early career, parenthood, retirement mentoring.

---

## 8. Scene library
Starter scenes and the mini-game catalog are in `MINIGAMES.md` (Sections 4 and 5). Every new career or hustle should contribute scenes so each feels playable, not just menu-driven.


## 8. Event content packs and cross-life event universe

Events are also data-driven content. The initial catalogue is `../src/content/event_catalog.json` and contains 344 primary event patterns across 17 life domains; a separate supplemental authored set adds 344 entries across 21 domains, for 688 planning candidates. See `EVENTS.md` for the universal lifecycle, trigger taxonomy, pacing, safe options, outcome tiers, accessibility, and definition of done. Career/hustle packs may add context-specific scenes, but must reuse MG-01..MG-12 unless a genuinely new interaction mechanic is justified and approved.

A career pack must not monopolise the player's event feed. The event director should mix career, social, health, home, learning, community, leisure and world events based on relevance, player settings and recent variety.


## Content presentation and event gameplay

Career packs provide scene context, characters, locations, skill names, props, visual themes and event triggers. They do not each need bespoke mini-game code. They select and configure the shared twelve mechanics where appropriate. A pack's definition of done now includes at least: a playable-looking scene intro, one complete event-to-result loop, contextual NPC reactions, safe/skip paths, mobile and desktop controls, a Gentle variant for sensitive material, and evidence that the mechanic feels distinct in that career context. Character outfits and career gear use the shared wardrobe/inventory catalogue; packs may add themed items without creating separate equipment systems.


## Character and financial content coverage

- Character content must provide parity across Male and Female avatar bases, including face, hair, body/build, clothing fit and starter looks. Optional pronouns are independent of avatar base.
- Money content should include entry-level work, career income, gigs, royalties, contracts, entrepreneurship, asset ownership, savings and optional simulated investments.
- Investment products and market events are fictional content packs with risk, liquidity, fee, horizon and volatility metadata. They must not connect to real-money trading.
- Visual content packs must include actual scene illustrations and gameplay controls for the representative event types, not just event names.


## 10. Financial-life content packs

The content catalogue should include income and wealth activities as optional life lanes: employment progression, freelance/contract work, creative royalties, small business operations, entrepreneurship, property/asset ownership, personal budgeting, savings goals and simulated investing. Each pack uses the shared economy ledger and event director. Investment products and business opportunities are fictional and disclose risk, liquidity, fees and possible loss. The player can ignore investing and still progress fully through the game.

Content scale must support early-life cash constraints and later-life wealth, including high-value businesses and assets. Avoid designing every reward, salary and purchase around a sub-$1,000 economy. All values are tunable and tested against recurring costs, progression pace and player choice.


## 11. Expanded event inventory and reusable interactions

The documentation package contains two complementary event sets: 344 engine-oriented patterns in `src/content/event_catalog.json` and 344 supplemental authored event entries in `docs/data/expanded-event-catalog.json`. Together they form 688 planning candidates, not 688 launch commitments. The supplemental set covers 21 life domains, flags 64 core candidates, and maps approaches to the 26-type mini-game library. See `EVENTS.md`, `EVENT_CATALOG_EXPANSION.md` and `MINIGAMES.md`.

Before importing supplemental content into runtime data, perform semantic deduplication, canonical domain mapping, trigger normalization, safety review and approach validation. Content must be released in coherent packs and vertical slices rather than all at once.
