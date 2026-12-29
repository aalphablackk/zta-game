# Player day-loop review (29 December 2026)

This is an incremental, review-only branch based on `feature/gameplay-completion` at `a337f72`, not a new phase or release. It improves the actual player journey without changing engine rules or saved-game compatibility.

## What changed

- Home has a direct "Review day & rest" action. The Day view places the rest decision near the start, above detailed activity, wellbeing, furnishing and life-system panels.
- The daily review shows actual elapsed and remaining time, activity earnings/spending, per-category activity minutes, and a 24-hour time budget with sleep and unused time clearly separated. Activity totals do not imply full wallet cashflow.
- Sleep presets (6, 8 and 10 hours when available, or all time remaining) and minute input update the genuine sleep projection. Projected energy includes prepaid-housing recovery from the exact helper used by end-day settlement. The preview does not run overnight market, royalty or relationship settlement.
- Preview and cancellation do not mutate or advance the game. Only a confirmed end-day action advances the calendar. Short sleep warns about the specific debt added; unused time does not carry over. Short days and fully-used budgets can still be ended.
- After sleep, Home shows the persisted previous day recap at the start of the new day. Closing balance is labelled before overnight settlement, rather than treated as current wallet. Old saves and the existing backup/restore format are unchanged.

## Verification

- Lint: zero errors, one pre-existing image warning in life-panel.
- TypeScript: pass.
- Vitest: 110/110 tests, 27 suites; tests exercise real activities, pure preview, correct explicit transition, save reload, zero/fractional/non-finite/out-of-range sleep, and paid/expired housing parity.
- Production static build: pass, 52 offline resources (~4.41 MiB).
- Real Chromium (portable test binary, no project dependency): new day review script passed beginning a life, earning, collecting a meal, navigation, selecting sleep, review-only state, cancellation, confirmed transition, restored previous-day recap, fresh sleep default, and 320/390/768/1440 widths. No browser page errors.
- Original browser smoke passed all six views at 320/390/768/1024/1440, avatar creation, real earnings, Path proof, career selection, safe scene, day transition, backup export/reload and controlled offline reload.
- Original browser life-journey passed home/work/furniture/free meal/town contact boundary/reload/resale/end-day including three widths. No browser page errors.

## Owner review

Export a backup of any life first. From the ZTA repository:

```sh
git fetch origin
git switch --track origin/feature/player-day-review
npm ci
npm run dev
```

If already local, `git switch feature/player-day-review && git pull --ff-only`.

Open the displayed local URL and create or restore a character. Work a shift, meet someone, and collect a meal. Home → Review day & rest. Try 6h and 8h, inspect expected time/recovery, cancel one transition, continue playing, then explicitly end the day. Reload and check the next-day recap. Test a phone-sized viewport and decide whether progression feels natural.

Test via `npm run lint && npm run typecheck && npm test && npm run build`. Optional browser verification after build: run `python scripts/browser-day-review.py out`, and the existing smoke/journey scripts (Python Playwright/Chromium required; set `ZTA_BROWSER` to a free test binary if needed).

This checkpoint does not establish production release, traversable open world, autonomous NPC schedules/stories, fuller parenting or marriage, richer game art/animation, a larger economy or cloud/social persistence. Those remain scoped separately in the previous gameplay review. Human enjoyment and longer-term balance still require the owner's playtest. No production deployment/merge or paid service.
