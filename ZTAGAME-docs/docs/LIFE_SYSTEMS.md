# Life systems

Careers happen inside a life. These systems create tension, richness, and story. Hours are limited, so every choice has an opportunity cost.

---

## 1. Relationships

### NPC types
- **Family:** parents, siblings, later partner and children
- **Friends:** loyalty-based, can open doors or drift away
- **Romance:** dating → partner → marriage → kids
- **Mentors:** career-specific; unlock advice, shortcuts, and confidence boosts
- **Rivals:** push the player; can become allies
- **Colleagues/Team:** band, crew, employees
- **Fans/Community:** collective relationship with a scene or city

### Relationship meter
Each NPC has: `affinity` (−100 to 100), `trust`, `memory` (list of notable shared events), and `status` (stranger, acquaintance, friend, close, partner, estranged).

### Actions
Chat, call, hang out, share a win, help with a problem, gift, date, apologize, support their dream, introduce to your network, argue/make up.

### Systems
- **Time cost:** relationships need hours. Neglect causes slow decay and events ("You missed their birthday").
- **Memory and callbacks:** NPCs remember choices (you helped, you lied, you ghosted).
- **Support effects:** strong relationships give happiness, confidence, stability, and unique opportunities. Toxic ones drain energy and can sabotage.
- **Romance arc:** meet → connection events → dates → commitment choice → life decisions (move in, marry, kids). Partners have their own goals; supporting them is a Path Line side lane.
- **Family:** helps in early game (a place to stay, a loan), creates obligations (money requests, emergencies), and forms the generational link.
- **Conflict resolution:** conversations use a small choice system with consequences, not a single correct answer. Honesty and empathy are generally rewarded long term.

### Tone and safety
Healthy-relationship modeling: boundaries, consent, communication. No coercive romance mechanics. Break-ups are handled with care.

---

## 2. Side challenges ("Hustles")
> Street racing and fighting below are **examples**. The full planned list of hustle families is in `CONTENT_CATALOG.md` Section 3, along with hustle design rules and the definition of done for a new hustle. The hustle framework in the engine must be generic.

Optional, risk/reward activities to earn extra money, skills, and stories. They run on their own Path Line lane and compete for hours with the career.

### Street Racing
- **Resources:** car (tiers: beater → tuned hatch → sports → supercar), parts, garage, crew, rep in the scene.
- **Skills:** Driving, Mechanics (tuning), Nerve.
- **Mechanics:** choose a race (circuit, sprint, drift), set a wager, tune the car (power, grip, weight, tires), then run a short mini-game (timing/lane-based or simple tap sequence; skill + car stats decide the result). Pink-slip races are the high-stakes boss nodes.
- **Risks:** crashes (repair costs), police heat (fines, car impound), losing a wager, rivals. Heat decays over time.
- **Rewards:** prize money, parts, rep, crew, unique cars. Cars also help the main career (transport to gigs).
- **Safety framing:** consequences are real and shown; no glorification of reckless real-world driving. Mention legal "track day" and "licensed circuit" routes as safe alternatives with lower rewards.

### Underground Fighting / Combat Sports
- **Resources:** gym membership, trainer, gear, weight class, record (W/L), fight rep.
- **Skills:** Strength, Technique, Stamina, Fight IQ, Toughness.
- **Mechanics:** train (hours + energy), spar, take fights. Fight resolution is a short, readable system (stance/strategy choices per round + stat check + a small timing mini-game later). Tournament ladders form the Path Line (amateur → regional → title).
- **Risks:** injuries (recovery time, health costs), losing, overtraining. Health matters: reckless players pay for it.
- **Rewards:** purses, sponsorship, respect, trainer relationship, confidence.
- **Safety framing:** no gore, injuries are abstracted; legal gym/amateur circuit route available.

### Other hustles
See `CONTENT_CATALOG.md` Section 3 (markets, gig work, battles and talent, skill contests, property micro, micro-business, adventure, community and charity, gated risk games).

### Hustle rules
- Always optional; the main career line can be finished without them.
- Each has an entry cost and a "heat/injury/risk" meter that forces trade-offs.
- Rewards are lucrative but variable; reliability favors the career.
- Some hustle skills transfer: Nerve to Stage confidence, Technique to Discipline, Mechanics to Entrepreneur.

---

## 3. Home and lifestyle
Housing tiers: couch → shared room → rented room → apartment → house → mansion. Each adds energy restore, happiness, and storage/studio slots, but costs rent and upkeep. Neighbourhood affects events and opportunities. Visual progression: the room/house visibly changes with the player's journey.

## 4. Health and wellness
- Sleep, food, exercise, stress, injuries, illness.
- **Burnout meter:** rises with overwork, falls with rest, relationships, and fun. High burnout cuts rewards and triggers an event: take a break (rest stop on the Path Line) or push through (risk).
- Healthcare costs scale with tier; insurance as an upgrade.
- Mental wellbeing is modeled gently and respectfully: therapy/counselling and talking to friends are valid actions with real benefits.

## 5. Money and economy
- Canonical currency is USD, displayed to two decimals and stored as integer cents; see `ECONOMY_SPEC.md`.
- Income streams: wages, gig pay, royalties, side-hustle winnings, business profit.
- Expenses: food, rent, transport, gear, fees, team salaries, taxes (later tiers), debt interest.
- Tools: budgets, savings goal, loans (with interest and consequences), investments (simple risk tiers).
- Financial literacy as a quiet theme: tooltips and mentor lines explain concepts (royalties, advances, interest) in plain language.

## 6. Weekly rhythm
Each in-game week the player sees a recap: hours spent by category, money in/out, relationship changes, confidence trend, and a suggestion for next week. This teaches planning and balance.

## 7. Interactions between systems (examples)
- Late nights racing → low energy → weak gig → confidence drop → mentor events surface.
- Partner supports your tour → happiness up → better show quality.
- Neglected friend → drifts away → loses a free studio session opportunity.
- Fight injury → can't play guitar for a week → pivot idea: produce from the bedroom.
- Strong crew from racing → boosts your touring logistics.

## 8. Scenes in daily life
Everyday life generates scenes (a late walk home, a kitchen rush, a rent conversation, a missed bus). Hustle resolution (races, fights, contests) also uses the mini-game system. Preparation actions (rest, eat, rehearse, stretch, ask a friend to walk with you) raise readiness. Full design and starter scene list: `MINIGAMES.md`.


## 9. Health, sleep and sustainable life balance

Health is multidimensional. Track physical health, mental wellbeing, energy, fatigue, sleep duration/quality, sleep debt, stress, burnout, illness and injury separately. Sleep is mandatory for sustainable progression and consumes time inside the 24-hour day. Sleep debt accumulates across repeated short nights and recovers gradually; one good night does not erase it. See `HEALTH_SYSTEM.md` and `SIMULATION_SPEC.md`.

## 10. Education, skills and personal development

Education includes formal study, university, short courses, certifications, apprenticeships, mentorship, self-directed learning and practical portfolios. Each route has time, cost, access requirements, progress evidence and transferable outcomes. A qualification can open career options but should not be the only path where experience, portfolio or apprenticeship can reasonably substitute.

## 11. Family, children and generations

Family life can include caregiving, parenting, shared household responsibilities, family events, aging relatives, long-term partnerships and generational legacy. Children and dependants introduce scheduling and financial obligations that must be planned, not randomly weaponised. Parenting choices should be respectful, non-judgemental and optional.

## 12. Housing, inventory and assets

Housing ranges from temporary accommodation and shared housing to rental homes and owned property. Inventory covers consumables, clothing, equipment, tools, vehicles, collectibles and career-specific assets. Every asset has ownership, condition, location, use and maintenance rules. Purchases and sales use the USD-cent economy ledger.

## 13. Versatility and life choice

A player may prioritise friendship, family, health, education, community, travel, hobbies or stability over career rank. The game must continue to offer meaningful progress and a satisfying Path Line for these choices. The Path Line is a guide, not a compulsory productivity checklist.


## Character identity, wardrobe and personal space

The player avatar is a persistent expression of the life being simulated. Character appearance and clothing are customisable through creation, wardrobe, shops and selected life events. Outfit slots and saved looks support everyday, work, performance, exercise and formal contexts. Clothing is primarily cosmetic; functional career gear is explicitly identified and balanced separately. No appearance choice gates careers, relationships or safe options. See `CHARACTER_CUSTOMIZATION.md` and `VISUALS.md`.
