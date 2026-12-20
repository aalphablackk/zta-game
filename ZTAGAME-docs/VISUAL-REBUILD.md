# Visual rebuild — December 20, 2026

Branch: `feature/fix-zta-interface` (draft PR #2).
Reference: **ZTA Game Experience - Current Visual Direction.pdf**, pages 2–4.

## Rebuild 1: illustrated life hub and existing destinations

The owner previewed the earlier branch in Edge at localhost:3000 and rejected
the visual quality. Functional CI was green, but the oversized room, floating
furniture, small character and dashboard styling did not match the concept.

- Added original cohesive room art and full-body male/female sprites; each
  character has two visually distinct starter outfits. Optimized WebP assets
  live in public/assets/zta-hub.
- The room is one composed background, not detached furniture sprites. The
  character is proportionate and visible; image-aligned HTML hotspots and
  accessible object tabs share real engine action selection.
- Rebuilt onboarding, HUD, daily activity timeline, music progress, home
  actions, career/wallet, wardrobe and profile with bottom game navigation.
- Added dedicated illustrated music-practice and local-work screens; the
  short beat-pattern exercise gates completion of the existing music activity,
  and a job scene confirms its original engine-defined reward/time costs.
  Both offer step-back without cost.
- Existing `zta.local-save.v2` state, game clock, jobs, time/energy/fatigue,
  activity and skill logic remain intact. No save migration required.
- Existing Pixi implementation remains available in source but is not mounted
  by the new scene. Avoid two conflicting visual renderers.
- Wardrobe selection maps the existing two starter-top IDs to image variants.
  It does not affect stats or access. Other wardrobe categories are not yet
  rendered.
- The document's illustrative date, $420 balance, path levels and planned
  activities are not hardcoded. The hub uses the player's actual state.

## Verification

Local partial repository reconstruction: npm lint (one pre-existing image
warning in the old LifePanel), typecheck, two new asset/engine regression tests
and Next.js static production build passed. An isolated Chromium browser smoke test passed onboarding, activity selection,
wardrobe art switching, career earnings, save persistence and mobile horizontal
overflow checks. Full repository CI is required
on the actual pushed branch. Owner visual acceptance remains pending.

## Preview

From your existing checkout, stop dev if necessary, then:

```sh
git switch feature/fix-zta-interface
git pull --ff-only origin feature/fix-zta-interface
npm run dev
```

Open http://localhost:3000 and keep your existing local save. Review the home,
day, career, style, and more views at desktop and mobile dimensions. Do not
reset the save just to view the redesigned game.

## Remaining concept scope

Full wardrobe categories and appearance presets, distinct career path
progression, open-mic/rap rhythm challenges, gym challenge, relationship
dialogues, racing and simulated investing require further engine/content work.
Do not represent placeholder controls, static artwork, or CI success as
completed gameplay or visual sign-off. Keep the PR unmerged until the owner
approves the visual direction.
