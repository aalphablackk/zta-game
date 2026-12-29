# Zero to Alpha: game-first experience review

**Branch:** `feature/game-first-experience`, stacked on `feature/player-day-review` at `01845df`. Owner direction: ZTA is a game, not a technical dashboard. The canonical visual PDF page 3 (life hub, open mic, gym and wardrobe) and VISUALS.md were reviewed to guide this implementation. The exact visual art is existing ZTA art, not copied from another game.

## What the player sees

- **Home:** The illustrated room and player avatar occupy the main stage. Select room objects directly, or choose the equivalent accessible buttons. An action deck is attached to the scene; secondary history and home records remain in the journal drawer. Short chapter/story cues and illustrated work/town destination cards make the next move clear. The HUD and navigation use consistent SVG icons.
- **Work:** The illustrated job scene includes an optional three-step playable task sequence for errands, cleaning and event setup, with immediate choice feedback. Direct completion remains possible. Neither choice sequence nor preview spends time or changes XP or wallet by itself; the real engine resolves the shift once on explicit completion.
- **Town:** An illustrated neighborhood and location cards show where people can be met. Selecting a location opens a scene with the protagonist and NPC, actual in-world dialogue, available conversation choices and actual relationship/time/energy consequences. The actual NPC reply replaces their introductory speech after an encounter.
- **Moments:** The existing scene catalogue and mini-game families remain; scene art, challenge prompts and round progress come before tips and optional advice. Safe/practice/exit choices remain. Existing scenes and career progression remain reachable.
- **Feedback:** Scene outcomes report only actual state changes, such as time passed, earnings, energy, skill XP or confidence. No fake rewards, progress meters or automatically advancing calendar. Rest comes from the earlier day-review mechanic; the player sees sleep options before opening detailed day records. The game explicitly confirms advancing to tomorrow.

## Actual verification

- The same existing game engine and save schema are unchanged.
- ESLint: no errors; one pre-existing native-image warning.
- TypeScript: passed.
- Vitest: 111/111 tests, 28 suites. Feedback is checked against real engine work and day transitions; all existing simulation, save, money and gameplay tests still pass.
- Static Next.js production build: passed; 53 explicitly bounded offline resources, approximately 4.71 MiB.
- Actual Chromium game-first script: illustrated home, computer/music sequence (+6 XP), actual three-choice work sequence (+$18), town, Maya dialogue, playable wallet encounter, explicit new day, reload. Captured mobile and desktop screenshots. Tested 320, 390, 768, 1440px; fixed a tablet scene overflow discovered in test, no final page errors.
- Prior smoke: all six views at 320/390/768/1024/1440px, onboarding, earnings, Path proof, career, safe scene, backup/reload and controlled offline reload.
- Prior life journey: actual shifts, furniture purchase/use, free meal, NPC boundary and reload, furniture resale, sleep.
- Day-review acceptance: actual preview, cancellation, end-day, recap and reload at four widths. All four Chromium scripts passed the same final exported source.

## Owner review

From an existing local checkout, export any save backup first, then:

```sh
git fetch origin
git switch --track origin/feature/game-first-experience
npm ci
npm run dev
```

If previously checked out: `git switch feature/game-first-experience && git pull --ff-only && npm ci && npm run dev`.

Open the localhost address, start fresh or load your save. Tap the computer, play the sequence, explore the work and local job stories, visit Maya, and choose a life encounter. Compare mobile and desktop experience against the visual direction. The existing testing commands remain `npm run lint && npm run typecheck && npm test && npm run build`. After building, `python scripts/browser-game-first.py out qa-artifacts` recreates the actual screenshots/verification (Python Playwright with Chromium installed; optional `ZTA_BROWSER` path).

## Scope limits

This is a stronger illustrated interactive life-game presentation, not yet a fully navigable animated open world. Characters are layered sprites/portraits, selected actions and scenes rather than autonomous walking rigs. Some district art is still stylized basic SVG placeholder art; career and life management are still detailed secondary panels. The job moment uses a short choice sequence, not a physics-based mini-game. Full appearance customization, richer autonomous NPC and long-term life/career content, human enjoyment/balance and real-device PWA/social/cloud acceptance remain open. Existing phases are preserved. No production merge, deployment, paid infrastructure or owner acceptance is claimed.
