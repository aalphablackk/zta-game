# Gameplay completion review — 25 December 2026

**Review branch:** `feature/gameplay-completion`, based on phase 13 at `92609f9`. No prior phase branch rewritten, no merge, no deployment or paid service. This is a deeper playable local slice, not a production-scale game.

## Direction

Earlier phases provide a 24-hour time budget, illustrated rooms and avatar, careers, scene families, relationships and voluntary successors. The key gap was connecting these into a meaningful routine: a new player should know what to do without following a prescribed path.

Benchmarks (reviewed for design principles, not copied): [The Sims 4](https://www.ea.com/games/the-sims/the-sims-4) (needs, relationships, housing), [BitLife](https://play.google.com/store/apps/details?id=com.candywriter.bitlife) (consequential life choices), [Lagos Life](https://lagoslifegame.com/lagos-life-simulator) (work, local destinations, living expenses), [Life Simulator](https://lifesimulator.app/) (education/career, household progression). Alpha Design Intelligence principles inform the existing visual identity, touch targets, clear state, focus and reduced-motion behavior. Original ZTA art and existing component system are preserved. 

## Connected gameplay

| Area | Implemented |
|---|---|
| Start a life | Home guidance, three optional daily goals, sleep reserve, direct navigation to work/town/day, limited zero-cost community meal. |
| Work/learn | Local earning from zero, energy-gated shifts, actual active career progress and skill on Home, existing distinct career packs. |
| Town | Five illustrated destinations, personal-clock visit windows, upfront time/cost, persistent local NPCs, role-specific dialogue and preferred actions. Atomic round trip; a rejected visit does not spend time or money. |
| Relationships | Repeat greeting, trust/affinity, daily boundary, encouragement at high trust; existing consent-gated partnership and direct contacts remain. |
| Housing | Actual selected tier, existing housing shell preview and installed furniture thumbnails. Three functional upgrades: bed changes recovery, desk changes skill gain, sofa changes recovery. Half-price resale restores basic item; net worth reflects resale. Prepaid rent retains existing bonus rules. |
| Mini-games | Existing seven family controls and accessible alternatives, with new round scores and control-specific feedback: timing, sequence, allocation, precision and decisions. Completed scenes persist performance, time, earnings and XP. |
| Later life | Age increments every 365 completed personal days. A voluntary successor becomes available after 30 days, with bounded cash derived from net worth, skills and connections; old life may be exported before confirmation. |
| Offline | Eight existing town/furniture images added to the bounded, versioned offline worker. |

## Verification on reconstructed source

- TypeScript passed; ESLint zero errors with one existing image warning.
- 106/106 Vitest tests in 26 suites. Three new tests cover free meal/day boundaries with save/restore; NPC visit windows and transactional contact; and 30 real personal days using actual earning, furniture, social contact, housing, Engineer preparation/qualification, safe scene, financial holding, wallet ledger, daily save/load and successor transition without injected cash/XP.
- Next.js static build passed, with 52 offline resources totaling 4.40 MiB.
- Actual Chromium smoke passed on this exact reconstructed code: six views at 320/390/768/1024/1440px; character creation, genuine earned cents, path milestone, Engineer selection, safe scene, day transition, backup export/reload and controlled offline reload. Zero page errors.
- Actual Chromium life journey passed: home → two shifts → buy/use comfort bed → free meal → NPC conversation → daily contact boundary → reload → sell → end day. Town width checks at 320/390/1440px, zero page errors. Human enjoyment and long-term balance still require player testing.

## What remains

This is not Sims-scale or a full open-world simulator. Town is a set of authored scenes, not a walkable map or independently moving NPCs. Furniture is fixed-slot, not drag/drop interior editing. Existing housing is prepaid, not a debt/loan/tax simulation. Relationship depth does not include parenting, marriage ceremonies or autonomous NPC stories. Scene control families differ but still need richer animations and human playtesting. Succession is voluntary, not automatic death/retirement. More career content, advanced financial systems, long-term balance, real-device PWA install and cloud/social validation remain open. No billing or external deployment was needed.

## Owner acceptance

From a clean checkout, export your game backup before switching:

```sh
git fetch origin
git switch --track origin/feature/gameplay-completion
npm ci
npm run dev
```

If the branch already exists locally: `git switch feature/gameplay-completion && git pull --ff-only`. Open the displayed localhost address.

1. Create a character. Follow Home's first-day guidance: earn from a shift and collect a meal.
2. World → Community square → Offer practical help. Observe travel, time, trust and dialogue. Reload; revisit today and verify the daily boundary.
3. Work another shift. Day → Furnish your home → Buy comfort bed. Home → Select comfort bed → Take a nap. Later sell it and inspect basic bed restoration.
4. Prepay housing when affordable, then review its tier and term on Home and Day.
5. Choose Engineer on Career and train, complete assessed projects, then certify. Verify active-career status. World → play a scene using its own controls and inspect round/result feedback.
6. Day → Rest for tomorrow → explicitly End day. Continue the life. After 30 personal days, More → Generational legacy; export a backup, preview inheritance, choose whether to start a successor.
7. Try phone and desktop, navigation, focus, touch, reload and offline after production build. Tell us whether the loop feels enjoyable, not merely functional.

Run `npm test`, `npm run typecheck`, `npm run lint`, `npm run build` from the repository root. Browser scripts: `python scripts/browser-smoke.py out qa-artifacts` and `python scripts/browser-life-journey.py out qa-artifacts` with Python Playwright/Chromium installed; custom free Chromium binary may be passed via `ZTA_BROWSER`. No merge until reviewed by Alpha.
