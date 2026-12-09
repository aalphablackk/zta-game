# Careers

> **Musician is just the reference example.** The full universe of careers (40+), the reusable mechanic archetypes, and the guide for adding new ones are in `CONTENT_CATALOG.md`. Build engine features around archetypes, not around Musician specifically.

Each career is a data-driven bundle: tier names, skills, resources, actions, items, events, Path Line, NPC cast, and pivot rules. The **Musician** is the reference implementation. Build it first, then reuse the pattern.

---

## 1. Career template (copy for new careers)
- Tier names (0 to 5)
- Core skills
- Career resources (e.g. Fans, Songs)
- Actions (free, paid, risky, social)
- Items/gear and venues/places
- Branches (Fork nodes)
- Events and scandals
- NPC cast (mentor, rival, gatekeeper, collaborator)
- Path Line nodes
- Pivot options and transferable skills
- Age curve

---

## 2. MUSICIAN (first career)

### Tier names
0 Bedroom Dreamer → 1 Busker → 2 Local Act → 3 Signed Artist → 4 Star → 5 Icon (Alpha)

### Skills
| Skill | Improves |
|---|---|
| Vocals / Instrument | Raw performance quality |
| Songwriting | Song quality and hit chance |
| Production | Track polish; unlocks producing for others |
| Performance (Stage presence) | Live show results, crowd growth |
| Business | Contract outcomes, royalty share, budgeting |
| Networking | Collabs, gig bookings, label interest |
| Marketing / Content | Fan growth, streams, virality |
| Discipline (global) | Consistency, burnout resistance |

### Career resources
- **Songs catalog:** each song has quality (0 to 100), genre, mood, status (draft, demo, recorded, released), and earns streams/royalties.
- **Fans** (followers) and **Buzz** (short-term hype, decays).
- **Streams** and **Royalties** (passive income).
- **Gear:** instrument, mic, laptop, interface, studio monitors, home studio tiers.
- **Team:** manager, agent, producer, band members, publicist, lawyer (hire with money; each has salary and skill).

### Action catalog (starter set; extend over time)
**Practice and learning (free or cheap)**
- Practice instrument/vocals
- Learn songwriting (online lessons, mentor sessions)
- Study music production (tutorials, courses)
- Rehearse set (boosts next show quality)
- Study the industry (Business XP)

**Creating**
- Write a song (quality from songwriting skill, mood, confidence)
- Co-write with someone (relationship + skill mix)
- Record a demo (home or studio)
- Produce a track (self or for others, see below)
- Release a single / EP / album (distribution fee, marketing choice)

**Performing**
- Busk on the street (free, small USD payments, fan trickle, risk: bad weather, police move-on)
- Open mic night
- Play a small bar / café gig
- Support slot, headline show, festival slot
- Tour leg (multi-day action with fatigue, revenue, fan growth)

**Promoting**
- Post content (short clips; viral chance scales with Marketing and Buzz)
- Hire a publicist
- Do interviews / podcasts
- Collab with another artist

**Business**
- Submit demo to labels/playlists
- Network at industry events
- Negotiate contract (see Signing)
- Hire/fire team members
- Buy gear / upgrade home studio / rent studio time

**Survival jobs (always available, any tier)**
- Odd jobs, delivery, café shift, street vendor shift: low pay, guarantees the player is never stuck at $0.00. These cost hours that could have gone to music, so the trade-off is real.

### Signing (contract system)
At Tier 2 to 3 the player gets offers depending on fans, buzz, song quality, and Networking.
Offer types: **Indie label**, **Major label**, **Management deal only**, **Stay independent** (valid long-term choice).
Contract terms (the player negotiates; Business skill and a lawyer improve outcomes):
- Advance (upfront USD)
- Royalty split (player's %)
- Creative control (high/medium/low)
- Term length (number of releases)
- Marketing budget
- Exclusivity and buyout clause
Trade-offs: majors give big reach and money but cut royalties and control; indie keeps control with slower growth. Bad contracts can trap the player, but there is always a way out (buyout, wait it out, lawyer route) as a story arc, not a dead end.

### Producing
Unlocks from the Production skill (Tier 2+). The player can:
- Produce own tracks with higher polish
- Produce for other artists (fee + percentage + reputation as a producer)
- Run a home studio, then a professional studio (rent out hours, hire engineers)
- Discover and develop **NPC artists** (signing talent to your label later)
This is the bridge toward the **Label Mogul** branch and a valid mid-game career.

### Branches (Fork nodes at Tier 2 → 3)
- **Performer/Frontperson:** live shows, tours, fame
- **Songwriter:** write for others, publishing royalties, steady income
- **Producer:** studio, beat-making, producing for others
- **Band Leader:** manage a band and its relationships
Players can later cross-train, but the branch grants bonuses to its skills.

### Tier gates (outline)
- **Gate 0 → 1 (Dreamer → Busker):** learn 3 songs, first busking session, earn first $50.00 from music.
- **Gate 1 → 2 (Busker → Local Act):** 100 fans, 5 gigs, record first demo, form or join a band or build a stage persona.
- **Gate 2 → 3 (Local Act → Signed Artist):** a released single, 1,000 fans, pass Fork, receive and choose a deal (or go independent with equivalent revenue milestone).
- **Gate 3 → 4 (Signed → Star):** released EP/album, first tour, chart entry, handle a scandal/crisis event.
- **Gate 4 → 5 (Star → Icon):** headline a major festival, win an award, mentor a new artist, secure financial independence.
- **Alpha capstone:** legacy project (iconic album, own label, charity concert, or hall-of-fame induction). Then the player may retire, mentor, or continue.

### Sample Path Line nodes (Tier 0 to 2, build first)
| Node | Type | Summary |
|---|---|---|
| Pick up the guitar | Milestone | Tutorial; first practice session; mentor intro |
| First three chords | Milestone | Reach Instrument level 1 |
| First song | Milestone | Write a song |
| Street debut | Milestone | Busk for the first time |
| Rest stop: Proof Wall | Rest | Review wins; mentor message |
| Gate: Busker | Gate | Gate 0 → 1 requirements |
| Open mic | Milestone | Perform; confidence test |
| Side quest: help a friend's band | Side | Relationship + XP |
| First paid gig | Milestone | Book and play a small bar |
| Home demo | Milestone | Record first demo |
| Fork: your sound | Fork | Pick style/genre emphasis |
| Gate: Local Act | Gate | Gate 1 → 2 requirements |

### Musician events (examples)
Rain ruins a busking session; a stranger films you and it goes viral; sound equipment fails mid-gig; a rival steals your song idea; a producer offers a shady deal; your mentor gives honest feedback; stage fright before a big show (confidence check, can be countered by rehearsal and a pre-show ritual); label exec watching in the crowd; band breakup; burnout warning; a fan's message that matters.

### Age curve
Peak creative output 20s to 40s; vocal decline later can be offset by production/mentoring (a natural pivot).

---

## 3. CAREER CHANGE (pivot system)
- **Pivot Points** appear on the Path Line at tier boundaries and after major events (burnout, scandal, injury, new opportunity). The player can also manually trigger a pivot from Tier 1+ with a **Fresh Start** cooldown.
- **Transferable skills** carry over at a percentage (e.g. 50 to 70%): Networking, Business, Discipline, Marketing, Confidence, Fame (partial). Craft skills (e.g. Vocals) carry only into related careers.
- **Adjacent careers** pivot more smoothly: Musician → Music Producer → Label Exec/Entrepreneur → Talent Manager; Musician → Actor/Entertainer; Athlete → Coach/Commentator; Student → Scientist/Professional.
- **Pivot cost:** time (a short "retraining" phase), some money, some reputation reset in the new scene. No permanent penalty. The old career line is saved and can be resumed.
- **Pivot story beats:** a mentor from the new field, a "why now" choice, and a fresh Path Line starting at the appropriate tier (not always Tier 0, based on transferable progress).
- Confidence is protected during pivots: the game highlights what carries over.

---

## 4. Other careers
See `CONTENT_CATALOG.md` Section 2 for the full list, tier ladders, archetypes, signature mechanics, and pivots, and Section 5 for the content-pack format and definition of done. Build order proposal is in Section 6 of that file.

---

## 5. Zero Jobs (survival work, shared by all careers)
Street vendor, delivery rider, café worker, handyman, tutor, content moderator, etc. Low pay, low risk, available from day one. They guarantee a recovery path, teach Business/Discipline, and can unlock their own mini Path Line (e.g. Street Vendor → Stall Owner → pivot into Entrepreneur).


## Cross-career quality requirements

Career packs must model work hours, rest needs, skill development, income/expenses in USD cents, relationships, opportunity events, setbacks and pivot paths. A career is not complete if it is only a sequence of income buttons. It must have distinctive activities, meaningful choices, social context, at least one signature event chain, safe/accessible scene options and a route to recover from setbacks. Career-specific performance expectations must respect the Health and Simulation specifications.
