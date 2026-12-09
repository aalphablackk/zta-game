# World Systems & NPC Simulation

**Status:** Approved design baseline; implementation not started.  
**Related:** `SIMULATION_SPEC.md`, `EVENTS.md`, `LIFE_SYSTEMS.md`, `CONTENT_CATALOG.md`.

## 1. World design

The world should feel inhabited and responsive without requiring a huge open-world simulation. Start with one compact fictional city divided into neighbourhoods and clear points of interest. Expand vertically through richer interactions before expanding the map horizontally.

World locations include homes, workplaces, schools, studios, shops, markets, hospitals/clinics, parks, gyms, transport hubs, entertainment venues, community spaces, public offices and event venues. Each location has tags, opening schedule, service availability, access requirements, travel cost/time and relevant scene packs.

## 2. NPC model

NPCs are authored or generated from bounded templates. Each important NPC may have: stable ID, name, age band, role, occupation, personality traits, values, goals, daily schedule, home/work locations, financial band, skills, relationship links, memories, availability, current activity, story flags and career progression. Avoid generating excessive detailed data for every background citizen.

NPCs have their own agendas and availability, but they do not independently make major irreversible decisions about the player. Their behaviour is deterministic/event-driven and can run without generative AI. Ordinary dialogue uses authored variants and structured choice responses.

## 3. Relationship and memory system

Relationship state includes affinity, trust, boundaries, current status, shared history, promises, unresolved conflict and recent interaction. Memory entries are event-linked and summarised; avoid unbounded raw logs. NPC callbacks must be grounded in recorded in-game events, not fabricated memories.

Consent and boundaries are first-class. Romance is optional and never coercive. NPCs can decline, change goals or need space. Players can end relationships respectfully. Family, friendship, mentorship, rivalry, colleague and community relationships all have different needs and effects.

## 4. Daily schedules and availability

NPC schedules are expressed as in-game time blocks and location IDs. The engine evaluates availability against the player's game clock. Schedules advance at explicit game-day transitions, not continuously on wall-clock time. An NPC who is unavailable should have alternative contact or rescheduling options where sensible.

## 5. City and world calendar

World calendar includes recurring market days, school terms, festivals, competitions, seasonal weather, community events and business cycles. Keep the initial world calendar small, deterministic and data-driven. Weather may modify travel, outdoor work and event availability but must not randomly destroy valuable player assets.

## 6. Businesses and services

Businesses have operating hours, stock/service categories, quality, reputation, staffing and price bands. Player-owned businesses use the economy ledger. NPC-owned businesses may change availability or stock through bounded scheduled updates. Avoid simulating every item in every shop; model only what affects player choices.

## 7. Transportation and geography

Represent travel between named locations using a simple graph with time/cost and accessibility metadata. The initial city does not need free-roaming 3D navigation. Travel consumes game time and can trigger relevant scenes, but avoid threat spam. Offer safe, accessible and affordable routes when possible.

## 8. Offline world catch-up

Offline catch-up is limited to low-risk world facts. It may advance a shop schedule, public event availability or non-critical NPC schedule summary within a strict cap. It must not advance player personal day, sleep, age, job attendance, rent deadlines, debt penalties, relationship breakups or irreversible NPC decisions. Store last world simulation checkpoint and deterministic seed; apply catch-up once with idempotency. Show a welcome-back summary.

## 9. Scope control

Start with 1 city, 4–6 neighbourhoods, 20–30 important NPCs, a modest set of essential service locations and reusable business templates. Populate the world by content packs as gameplay proves demand. Do not build a massive map, complex traffic simulation or autonomous AI agents before the core life loop is fun.

## 10. Tests

Test NPC schedule determinism, availability, relationship boundary handling, memory callbacks, event calendar, business opening times, travel-time costs, location access, offline catch-up cap and the prohibition on automatic personal-calendar advancement.


## 8. Character and money-facing world experiences

World locations should support contextual scenes such as clothing shops, barbers/salons, workplaces, studios, gyms, banks, business premises, property viewings and investment/financial education spaces. These are not static menu destinations only: the player should meet NPCs, receive offers, compare options and experience consequences. Access to opportunities must be based on relevant requirements and context, never avatar gender or cosmetic appearance.
